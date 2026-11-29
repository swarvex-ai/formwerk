import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const hedgeShears = defineSound({
  id: "hedge-shears", category: "effects",
  title: { de: "Heckenschere", en: "Hedge shears" },
  description: {
    de: "Eine große Heckenschere mit zwei Griffen schneidet eine Hecke: die langen Klingen gleiten schabend durch Laub und knacken dünne Zweige, dann schlagen sie mit einem metallischen Klacken zusammen und die Griffpuffer stoßen dumpf aneinander. Für Gärten, Parks und Hausmeister.",
    en: "Large two-handed hedge shears trimming a hedge: the long blades slide scraping through leaves and snap thin twigs, then meet with a metallic clack while the handle bumpers knock dully together. For gardens, parks and caretakers.",
  },
  params: {
    cuts: { type: "integer", min: 1, max: 4, default: 3, label: { de: "Schnitte", en: "Cuts" },
      describe: { de: "Schnitte in Folge: 1 ein einzelner Schnitt, 3 ein kurzes Stutzen, 4 zügiges Schneiden.", en: "Cuts in a row: 1 a single cut, 3 a short trim, 4 brisk trimming." } },
    tempo: { type: "number", min: 0.3, max: 0.6, step: 0.01, default: 0.45, unit: "s", label: { de: "Abstand", en: "Spacing" },
      describe: { de: "Zeit von einem Schnitt zum nächsten: 0,3 s schnelles Formschneiden, 0,45 s gemütliches Stutzen, 0,6 s kräftige Schnitte.", en: "Time from one cut to the next: 0.3 s quick shaping, 0.45 s easy trimming, 0.6 s strong cuts." } },
    twigs: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Zweige", en: "Twigs" },
      describe: { de: "Wie viele Zweige die Klingen knacken: 0 nur weiche Triebe, 0,5 eine übliche Hecke, 1 dickes, holziges Geäst mit einem längeren Schnitt.", en: "How many twigs the blades snap: 0 only soft shoots, 0.5 a usual hedge, 1 thick, woody growth with a longer cut." } },
    leaves: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Laub", en: "Leaves" },
      describe: { de: "Wie laut das Laub raschelt, während die Klingen gleiten: 0 kahle Zweige im Winter, 0,6 eine belaubte Hecke, 1 dichtes Blattwerk.", en: "How loudly the leaves rustle while the blades slide: 0 bare winter twigs, 0.6 a hedge in leaf, 1 dense foliage." } },
    ring: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Nachklang", en: "Ring" },
      describe: { de: "Wie lange die Klingen nach dem Zusammenschlagen klingen, zwei Teiltöne um 2–4 kHz: 0 dumpf, 0,4 ein kurzes Klingen, 1 helle, neue Klingen.", en: "How long the blades ring after they meet, two partials around 2–4 kHz: 0 dull, 0.4 a short ring, 1 bright new blades." } },
  },
  presets: {
    trim: { label: { de: "Stutzen", en: "Trim" }, values: { cuts: 3 } },
    woody: { label: { de: "Holziger Rückschnitt", en: "Woody cut-back" }, values: { cuts: 2, tempo: 0.6, twigs: 1, leaves: 0.3 } },
    topiary: { label: { de: "Formschnitt", en: "Topiary" }, values: { cuts: 4, tempo: 0.3, twigs: 0.15, leaves: 0.8, ring: 0.6 } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const r = rng(seed), n = p.cuts;
    // Each cut: the blades slide for 70–120 ms (longer through woody growth), level ±1.5 dB, spacing ±8 %
    const lang = Array.from({ length: n }, () => (0.07 + 0.05 * p.twigs) * (0.9 + 0.2 * r()));
    const laut = Array.from({ length: n }, () => 10 ** ((r() * 3 - 1.5) / 20));
    const start = [0.01];
    for (let k = 1; k < n; k++) start.push(start[k - 1] + p.tempo * (0.92 + 0.16 * r()));
    const s = buffer(start[n - 1] + lang[n - 1] + 0.26);
    for (let k = 0; k < n; k++) {
      const i0 = Math.round(start[k] * RATE), m = Math.round(lang[k] * RATE), g = laut[k];
      // Scrape: the blades sliding over each other, band noise around 2.6 kHz rising to the close
      const sb = new Biquad("bandpass", 2400 + 400 * r(), 2.2);
      // Leaves: a broad rustle around 4.5 kHz over the whole slide, swelling and fading
      const lb = new Biquad("bandpass", 4200 + 600 * r(), 0.9);
      for (let i = 0; i < m; i++) {
        const u = i / m;
        s[i0 + i] += (sb.run(white(r)) * 0.22 * u + lb.run(white(r)) * 0.5 * p.leaves * Math.sin(Math.PI * u)) * g;
      }
      // Twigs: short cracks between 15 % and 95 % of the slide, from their own stream per cut
      const q = rng(seed + 1 + k), zweige = Math.round(1 + 7 * p.twigs);
      for (let j = 0; j < zweige; j++) {
        const at = i0 + Math.round((0.15 + 0.8 * q()) * m), tb = new Biquad("bandpass", 1200 + 2600 * q(), 1.2);
        const a = (0.5 + 0.5 * q()) * (0.6 + 0.6 * p.twigs), d = 0.0015 + 0.002 * q();
        for (let i = 0; i < Math.round(0.015 * RATE); i++) s[at + i] += tb.run(white(q)) * envelope(i / RATE, 0.0002, d) * a * g;
      }
      // The close: a metallic clack around 1.9 kHz, the blades ringing on two partials, the handle bumpers knocking at 170 Hz
      const c0 = i0 + m, kb = new Biquad("bandpass", 1800 + 300 * r(), 1.5), f1 = 2200 + 300 * r(), f2 = 3500 + 400 * r();
      const tau = 0.02 + 0.08 * p.ring, a1 = new Osc("sine", r()), a2 = new Osc("sine", r()), puffer = new Osc("sine", 0);
      for (let i = 0; i < Math.round(0.26 * RATE) && c0 + i < s.length; i++) {
        const t = i / RATE, rest = (1 - t / 0.26) ** 2;
        let x = kb.run(white(r)) * 2.6 * envelope(t, 0.0003, 0.004);
        x += (a1.next(f1) * 0.18 + a2.next(f2) * 0.1) * p.ring * envelope(t, 0.0005, tau);
        x += puffer.next(170 - 40 * t) * 0.8 * envelope(t - 0.004, 0.001, 0.014);
        s[c0 + i] += x * rest * g;
      }
    }
    return s;
  },
});
