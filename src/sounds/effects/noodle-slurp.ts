import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the effects category (tests/core/sounds.test.ts), less a little room for the tail. */
const MAX = 2.4;
// The breath between two slurps, and what follows the last one
const PAUSE = 0.16, SIGH = 0.45;
const TAIL = { none: 0.08, smack: 0.16, sigh: 0.07 + SIGH } as const;

export const noodleSlurp = defineSound({
  id: "noodle-slurp", category: "effects",
  title: { de: "Nudeln schlürfen", en: "Noodle slurp" },
  description: {
    de: "Jemand schlürft Nudeln aus der Suppe: ein zischender Luftzug durch die gespitzten Lippen, der flattert, wenn die Nudeln hindurchrutschen, dazu kleine glucksende Blasen und nasse Klatscher der Brühe; zum Schluss ein Schmatzen der Lippen oder ein zufriedenes Ausatmen. Für Nudelbars, Küchen, Imbisse und Kochspiele.",
    en: "Someone slurps noodles from the soup: a hissing draw of air through pursed lips that flutters as the noodles slip through, with little gurgling bubbles and wet slaps of broth; at the end a smack of the lips or a contented sigh. For noodle bars, kitchens, food stalls and cooking games.",
  },
  params: {
    slurps: { type: "number", min: 1, max: 4, step: 1, default: 1, label: { de: "Züge", en: "Slurps" },
      describe: { de: "Wie oft geschlürft wird: 1 ein einzelner Zug, 2 bis 4 mehrere hintereinander mit kurzem Atemholen; was nicht in 2,4 s passt, entfällt.", en: "How many slurps: 1 a single draw, 2 to 4 several in a row with a short breath between; whatever does not fit into 2.4 s is left out." } },
    seconds: { type: "number", min: 0.3, max: 1.2, step: 0.05, default: 0.7, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange ein Zug dauert: 0,3 s ein kurzes Nippen an der Brühe, 0,7 s eine Gabel Nudeln, 1,2 s eine lange Nudel, die ganz hineingezogen wird.", en: "How long one slurp lasts: 0.3 s a short sip of broth, 0.7 s a forkful of noodles, 1.2 s one long noodle drawn all the way in." } },
    strength: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Kraft", en: "Strength" },
      describe: { de: "Wie kräftig gezogen wird: 0 ein leises, höfliches Schlürfen, 0,6 ein herzhafter Zug, 1 ein lautes, helles Zischen wie in einer Ramenbar.", en: "How hard the draw is: 0 a quiet, polite slurp, 0.6 a hearty draw, 1 a loud, bright hiss like in a ramen bar." } },
    wet: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Brühe", en: "Broth" },
      describe: { de: "Wie viel Brühe mitkommt: 0 trockene Nudeln, nur der Luftzug; 0,6 einige glucksende Blasen und Klatscher; 1 eine sehr nasse, blubbernde Suppe.", en: "How much broth comes along: 0 dry noodles, only the draw of air; 0.6 a few gurgling bubbles and slaps; 1 a very wet, bubbling soup." } },
    end: { type: "choice", options: ["none", "smack", "sigh"], default: "smack", label: { de: "Schluss", en: "Ending" },
      labels: { none: { de: "Ohne", en: "none" }, smack: { de: "Schmatzen", en: "lip smack" }, sigh: { de: "Ausatmen", en: "sigh" } },
      describe: { de: "Was nach dem letzten Zug kommt: nichts, ein kurzes Schmatzen der Lippen oder ein zufriedenes, hauchiges Ausatmen von knapp einer halben Sekunde.", en: "What follows the last slurp: nothing, a short smack of the lips or a contented, breathy sigh of almost half a second." } },
  },
  presets: {
    "ramen-bar": { label: { de: "Ramenbar", en: "Ramen bar" }, values: { slurps: 2, seconds: 0.6, strength: 0.85, wet: 0.7 } },
    "polite-sip": { label: { de: "Höfliches Nippen", en: "Polite sip" }, values: { seconds: 0.35, strength: 0.2, wet: 0.3, end: "none" } },
    "long-noodle": { label: { de: "Lange Nudel", en: "Long noodle" }, values: { seconds: 1.2, strength: 1, wet: 0.9, end: "sigh" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), lang = p.seconds, nach = TAIL[p.end as keyof typeof TAIL];
    const n = Math.max(1, Math.min(Math.round(p.slurps), Math.floor((MAX - nach + PAUSE) / (lang + PAUSE))));
    const s = buffer(n * lang + (n - 1) * PAUSE + nach);
    const kraft = 0.4 + 0.6 * p.strength;
    for (let k = 0; k < n; k++) {
      const start = k * (lang + PAUSE), a = Math.round(start * RATE), m = Math.round(lang * RATE);
      // 1. The draw of air through pursed lips: a band of hiss that narrows and rises as the mouth closes on the noodles,
      // torn into a flutter where the noodles slip through
      const flatter = smooth(rng(seed + 10 + k), lang, 0.018), luft = new Biquad("bandpass", 1800, 1.2), zisch = new Biquad("highpass", 4500, 0.7);
      const f0 = 1500 + 1500 * p.strength;
      for (let j = 0; j < m && a + j < s.length; j++) {
        const t = j / RATE, x = t / lang, w = white(r);
        luft.set(f0 * (0.85 + 0.35 * x), 1.2 + 1.3 * x);
        const huelle = Math.min(1, t / 0.04) * Math.min(1, (lang - t) / 0.06);
        const g = flatter(t), zerren = 0.2 + 0.8 * g * g * g;
        s[a + j] += (luft.run(w) * 1.6 + zisch.run(w) * 0.15 * p.strength) * huelle * zerren * kraft * 0.7;
      }
      // 2. The noodles flap wetly against the lips: dull slaps around 1 kHz spread over the draw
      if (p.wet > 0) grains(s, r, { start: start + 0.03, seconds: lang - 0.08, count: Math.round((8 + 26 * p.wet) * lang), hz: 900 + 400 * r(), q: 2, gain: 1.1 * p.wet * kraft, grain: 0.002 });
      // 3. Bubbles of broth gurgle in the mouth: short sine chirps that rise as each bubble closes
      const blasen = Math.round((3 + 18 * p.wet) * lang);
      for (let b = 0; b < blasen; b++) {
        const at = a + Math.round((0.04 + (lang - 0.1) * r()) * RATE), hz = 700 + 1300 * r(), tau = 0.005 + 0.008 * r(), o = new Osc("sine", 0);
        for (let j = 0; j < tau * 6 * RATE && at + j < s.length; j++) {
          const t = j / RATE;
          s[at + j] += o.next(hz * (1 + 3 * t / tau / 6)) * envelope(t, 0.0005, tau) * 0.22 * p.wet * (0.5 + 0.5 * r());
        }
      }
    }
    const ende = n * lang + (n - 1) * PAUSE, e = Math.round(ende * RATE);
    // 4. The lips part with a smack: a short wet click and a low blip
    if (p.end === "smack") {
      const bp = new Biquad("bandpass", 1300, 1.5), o = new Osc("sine", 0.25), z = e + Math.round(0.012 * RATE);
      for (let j = 0; j < 0.04 * RATE && z + j < s.length; j++) {
        const t = j / RATE;
        s[z + j] += (bp.run(white(r)) * envelope(t, 0.0003, 0.004) * 1.1 + o.next(320 * (1 - 2 * t)) * envelope(t, 0.0008, 0.008) * 0.5) * kraft;
      }
    }
    // 5. A contented sigh: breath through an open mouth, a soft "ah" of two broad formants, swelling and fading
    if (p.end === "sigh") {
      const f1 = new Biquad("bandpass", 750, 3), f2 = new Biquad("bandpass", 1250, 3), lp = new LowPass(), z = e + Math.round(0.04 * RATE), l = SIGH * RATE;
      for (let j = 0; j < l && z + j < s.length; j++) {
        const x = j / l, w = white(r);
        s[z + j] += (f1.run(w) * 1.2 + f2.run(w) * 0.8 + lp.run(w, 500) * 0.4) * Math.sin(Math.PI * Math.sqrt(x)) ** 2 * 0.35;
      }
    }
    return s;
  },
});
