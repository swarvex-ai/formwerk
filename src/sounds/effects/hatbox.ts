import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white, type Samples } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The pause between taking the lid off and putting it back (s), and the ring after the lid lands (s)
const PAUSE = 0.15, NACH = 0.28;

// Lengths of the parts (s): the lid sliding, the tissue, the air
const gleiten = (fit: number, auf: boolean) => (auf ? 0.12 + 0.4 * fit : 0.08 + 0.22 * fit);
const papier = (tissue: number, auf: boolean) => (auf ? 0.1 + 0.45 * tissue : 0.06 + 0.3 * tissue);
const laenge = (fit: number, tissue: number, auf: boolean) => (auf ? gleiten(fit, true) + 0.06 + papier(tissue, true) + 0.05 : papier(tissue, false) + gleiten(fit, false) + NACH);

export const hatbox = defineSound({
  id: "hatbox", category: "effects",
  title: { de: "Hutschachtel", en: "Hatbox" },
  description: {
    de: "Der Deckel einer runden Hutschachtel aus Pappe: er schabt am Rand, löst sich mit einem weichen Plopp von der eingeschlossenen Luft, und Seidenpapier knistert; oder das Papier wird angedrückt, der Deckel gleitet auf einem Luftpolster hinunter und setzt hohl auf. Für Hutläden, Boutiquen, Dachböden, Geschenke und „ausgepackt“.",
    en: "The lid of a round cardboard hatbox: it scrapes along the rim, comes free with a soft pop of the trapped air, and tissue paper crinkles; or the paper is pressed down, the lid slides down on a cushion of air and lands with a hollow thump. For hat shops, boutiques, attics, presents and \"unboxed\" feedback.",
  },
  params: {
    action: { type: "choice", options: ["open", "close", "both"], default: "open", label: { de: "Vorgang", en: "Action" },
      labels: { open: { de: "Öffnen", en: "Open" }, close: { de: "Schließen", en: "Close" }, both: { de: "Öffnen und schließen", en: "Open and close" } },
      describe: { de: "Was mit dem Deckel geschieht: öffnen (abziehen, Plopp, Papier), schließen (Papier, Deckel aufsetzen) oder beides nacheinander.", en: "What the lid does: open (pulled off, pop, paper), close (paper, lid set on) or both one after the other." } },
    size: { type: "number", min: 0.2, max: 0.6, step: 0.01, default: 0.4, unit: "m", label: { de: "Durchmesser", en: "Diameter" },
      describe: { de: "Der Durchmesser der Schachtel, der den hohlen Klang setzt: 0,25 m für eine Kappe, 0,4 m für einen Herrenhut, 0,55 m für einen breiten Damenhut.", en: "The box's diameter, which sets its hollow tone: 0.25 m for a cap, 0.4 m for a man's hat, 0.55 m for a wide lady's hat." } },
    fit: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Passung", en: "Fit" },
      describe: { de: "Wie stramm der Deckel sitzt: 0 locker, er gleitet kurz und ploppt kaum; 0,5 üblich; 1 sehr stramm, langes Schaben und ein deutliches Plopp.", en: "How snug the lid is: 0 loose, a short slide and hardly a pop; 0.5 usual; 1 very snug, a long scrape and a clear pop." } },
    tissue: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Seidenpapier", en: "Tissue" },
      describe: { de: "Wie viel Seidenpapier knistert: 0 kaum, ein Hauch; 0,5 ein Bogen um den Hut; 1 die Schachtel voll Papier.", en: "How much tissue paper crinkles: 0 hardly, a breath; 0.5 one sheet round the hat; 1 the box full of paper." } },
  },
  presets: {
    "new-hat": { label: { de: "Neuer Hut", en: "New hat" }, values: { tissue: 0.8, fit: 0.6 } },
    "put-away": { label: { de: "Weglegen", en: "Put away" }, values: { action: "close", tissue: 0.4 } },
    unboxing: { label: { de: "Auspacken und zurück", en: "Unboxing" }, values: { action: "both", size: 0.5, fit: 0.35 } },
    "tight-lid": { label: { de: "Strammer Deckel", en: "Tight lid" }, values: { fit: 1, tissue: 0.1, size: 0.3 } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const auf = p.action !== "close", zu = p.action !== "open";
    const lAuf = auf ? laenge(p.fit, p.tissue, true) : 0, lZu = zu ? laenge(p.fit, p.tissue, false) : 0;
    const s = buffer(lAuf + (auf && zu ? PAUSE : 0) + lZu);
    // The box's hollow tone: 130 Hz at 0.4 m, higher for a smaller box
    const f0 = 52 / p.size, reib = 1500 * (0.4 / p.size) ** 0.3;

    // The lid's rim rubbing on the box wall: a cardboard scrape with stick and slip jolts, rising (off) or easing (on)
    const schaben = (at: number, d: number, auf: boolean, r: () => number, laut: number) => {
      const band = new Biquad("bandpass", reib, 1.2), ruck = new Biquad("bandpass", f0 * 4, 3), a = Math.round(at * RATE);
      let phase = 0, j = 0;
      for (let i = 0; i < d * RATE && a + i < s.length; i++) {
        const x = i / (d * RATE), bogen = Math.sin(Math.PI * Math.min(1, auf ? 0.15 + 0.85 * x : 0.2 + 0.8 * x)) ** 0.5;
        phase += (35 + 50 * (auf ? x : 1 - x)) * (1 + (r() - 0.5) * 0.3) / RATE;
        let stoss = 0;
        if (phase >= 1) { phase -= 1; stoss = 0.5 + 0.5 * r(); }
        // Each jolt makes the scrape grate a little louder for a few milliseconds
        j = Math.max(j * Math.exp(-1 / (0.006 * RATE)), stoss);
        s[a + i] += (band.run(white(r)) * 0.4 * (0.5 + 0.9 * j) + ruck.run(stoss * 30) * 0.08) * bogen * laut * (0.4 + 0.6 * p.fit);
      }
    };

    // Tissue paper: a soft swell of rustle with crinkles over it
    const knistern = (at: number, d: number, r: () => number, laut: number) => {
      const band = new Biquad("bandpass", 2600, 0.6), a = Math.round(at * RATE), g = (0.15 + 0.85 * p.tissue) * laut;
      for (let i = 0; i < d * RATE && a + i < s.length; i++) {
        const t = i / RATE, bogen = Math.sin((Math.PI * t) / d) ** 2;
        s[a + i] += band.run(white(r)) * bogen * 0.18 * g;
      }
      grains(s, r, { start: at, seconds: d, count: Math.round(d * (40 + 260 * p.tissue)), hz: 4200, q: 0.8, gain: 0.55 * g, grain: 0.0025, shape: "bell" });
    };

    let t0 = 0;
    if (auf) {
      // Off: scrape, then the seal breaks; the air rushing in is a low puff and a short upward chirp of the box's tone
      const r = rng(seed), d = gleiten(p.fit, true);
      schaben(0, d, true, r, 1);
      const r1 = rng(seed + 1), a = Math.round(d * RATE), lp = new LowPass(), osc = new Osc("sine"), kraft = 0.08 + 0.92 * p.fit;
      for (let i = 0; i < 0.2 * RATE && a + i < s.length; i++) {
        const t = i / RATE, f = f0 * 1.4 * 2 ** Math.min(1, t / 0.03);
        s[a + i] += (lp.run(white(r1), 500) * 2.2 * envelope(t, 0.003, 0.025) + osc.next(f) * 0.55 * envelope(t, 0.004, 0.035)) * kraft;
      }
      knistern(d + 0.06, papier(p.tissue, true), rng(seed + 2), 1);
      t0 = lAuf + (zu ? PAUSE : 0);
    }
    if (zu) {
      // On: the paper is pressed down, the lid slides on a cushion of air pushed out, then lands hollow
      const r = rng(seed + 3), dp = papier(p.tissue, false), d = gleiten(p.fit, false);
      knistern(t0, dp, rng(seed + 4), 0.8);
      schaben(t0 + dp, d, false, r, 0.7);
      const a = Math.round((t0 + dp) * RATE), lp = new LowPass();
      for (let i = 0; i < d * RATE && a + i < s.length; i++) {
        const x = i / (d * RATE);
        s[a + i] += lp.run(white(r), 350 + 400 * x) * 1.6 * x * x * (0.5 + 0.5 * p.fit);
      }
      // The landing: the box's tone and its second mode, ringing NACH s, over a dull click of the rim
      const b = Math.round((t0 + dp + d) * RATE), o1 = new Osc("sine"), o2 = new Osc("sine"), klick = new Biquad("lowpass", 1800, 0.7);
      for (let i = 0; i < NACH * RATE && b + i < s.length; i++) {
        const t = i / RATE;
        s[b + i] += o1.next(f0) * 0.8 * envelope(t, 0.002, 0.045) + o2.next(f0 * 2.3) * 0.35 * envelope(t, 0.001, 0.02) + klick.run(white(r)) * 1.4 * envelope(t, 0.0005, 0.006);
      }
    }
    return s as Samples;
  },
});
