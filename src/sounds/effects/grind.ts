import { Biquad, buffer, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const grind = defineSound({
  id: "grind", category: "effects",
  title: { de: "Im Mörser mahlen", en: "Grind in a mortar" },
  description: {
    de: "Ein Stößel mahlt Kräuter, Gewürze oder Salz im Mörser: zwei bis fünf kreisende Schabstriche von Stein auf Stein (oder Holz auf Holz), darunter kleine Knirscher brechender Körner. Für Küchen, Apotheken, Alchemie und Handwerksmenüs.",
    en: "A pestle grinding herbs, spices or salt in a mortar: two to five circling scrapes of stone on stone (or wood on wood) with small crunches of grains breaking under them. For kitchens, apothecaries, alchemy and crafting menus.",
  },
  params: {
    strokes: { type: "integer", min: 2, max: 5, default: 3, label: { de: "Kreise", en: "Strokes" },
      describe: { de: "Wie viele Kreise der Stößel zieht: 2 ein kurzes Anstoßen, 3 üblich, 5 gründliches Mahlen. Bei langsamem Tempo werden die Kreise verkürzt, damit alles in 2,5 s passt.", en: "How many circles the pestle makes: 2 a quick go, 3 usual, 5 thorough grinding. At slow tempos the strokes are shortened so everything fits in 2.5 s." } },
    tempo: { type: "number", min: 1, max: 3, step: 0.1, default: 1.8, label: { de: "Tempo", en: "Tempo" },
      describe: { de: "Kreise pro Sekunde: 1 langsam und schwer, 1,8 gleichmäßig, 3 flink.", en: "Strokes per second: 1 slow and heavy, 1.8 steady, 3 quick." } },
    mortar: { type: "choice", options: ["stone", "wood"], default: "stone", label: { de: "Mörser", en: "Mortar" },
      labels: { stone: { de: "Stein", en: "Stone" }, wood: { de: "Holz", en: "Wood" } },
      describe: { de: "Stein schabt höher und härter (Band um 2,5-4 kHz), Holz dumpfer und tiefer (um 0,8-1,6 kHz).", en: "Stone scrapes higher and harder (band around 2.5-4 kHz), wood duller and lower (around 0.8-1.6 kHz)." } },
    grit: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Körnigkeit", en: "Grit" },
      describe: { de: "Wie viele Körner knirschen: 0 ein glatter Brei, 0,6 Gewürze, 1 grobes Salz oder Pfefferkörner.", en: "How many grains crunch: 0 a smooth paste, 0.6 spices, 1 coarse salt or peppercorns." } },
    pressure: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Druck", en: "Pressure" },
      describe: { de: "Wie fest der Stößel drückt: 0 leicht, 0,5 üblich, 1 mit ganzem Gewicht, mit mehr tiefem Grollen und längeren Kreisen.", en: "How hard the pestle presses: 0 light, 0.5 usual, 1 with full weight, with more low rumble and longer strokes." } },
  },
  presets: {
    spices: { label: { de: "Gewürze", en: "Spices" }, values: { mortar: "stone" } },
    herbs: { label: { de: "Kräuter", en: "Herbs" }, values: { mortar: "wood", grit: 0.15, tempo: 1.4 } },
    salt: { label: { de: "Salz", en: "Salt" }, values: { grit: 1, pressure: 0.8, strokes: 4 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), stone = p.mortar === "stone";
    // Strokes start `per` apart (at most 2.3 / (strokes + 0.25), so 5 strokes at tempo 1 still fit) and overlap, so there is no silence between them.
    const per = Math.min(1 / p.tempo, 2.3 / (p.strokes + 0.25)), len = per * (1.05 + 0.2 * p.pressure);
    const end = (p.strokes - 1) * per + len, tail = 0.08;
    const s = buffer(end + tail), n = s.length;
    const lo = stone ? 2500 : 800, hi = stone ? 4000 : 1600;
    const bp = new Biquad("bandpass", lo, 1.4), rumble = new LowPass(), rl = new LowPass();
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      // Sum of the stroke windows; the pestle sweeps up the wall and back down once per stroke.
      let env = 0, sweep = 0;
      for (let k = 0; k < p.strokes; k++) {
        const u = (t - k * per) / len;
        if (u < 0 || u >= 1) continue;
        const w = Math.sin(Math.PI * u) * (k % 2 ? 0.9 : 1);
        env += w; sweep += w * Math.sin(Math.PI * u);
      }
      if (t > end) env = 0.15 * Math.exp(-(t - end) / 0.03);
      const f = lo + (hi - lo) * (env > 0 && t <= end ? Math.min(1, sweep / env) : 0);
      const w = white(r);
      const scrape = bp.set(f, 1.4).run(w) * (0.5 + 0.5 * (stone ? 1 : 0.8));
      const low = rl.run(rumble.run(w, 400), 250);
      s[i] = (scrape * 1.6 + low * (0.3 + 4 * p.pressure) * 1.0) * env;
    }
    let peak = 0;
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(s[i]));
    // Crunches: short bright clicks on their own stream, each peaking 6 to 9 dB below the stroke peak; fewer per stroke as the grains turn to powder.
    const c = rng(seed + 1), hp = new Biquad("highpass", stone ? 4500 : 2500, 0.8);
    for (let k = 0; k < p.strokes; k++) {
      const left = p.strokes > 1 ? k / (p.strokes - 1) : 0;
      const count = Math.round(p.grit * 14 * (1 - 0.75 * left));
      for (let g = 0; g < count; g++) {
        const at = Math.round((k * per + c() * len * 0.95) * RATE), ms = 0.001 + 0.003 * c(), m = Math.max(2, Math.round(ms * RATE * 0.4));
        const amp = peak * 0.5 * (0.7 + 0.3 * c());
        const click = new Float32Array(Math.round(ms * RATE)).map((_, j) => hp.run(white(c)) * Math.exp(-j / m));
        let cp = 0;
        for (const v of click) cp = Math.max(cp, Math.abs(v));
        for (let j = 0; j < click.length && at + j < n; j++) s[at + j] += (click[j] / (cp || 1)) * amp;
      }
    }
    return s;
  },
});
