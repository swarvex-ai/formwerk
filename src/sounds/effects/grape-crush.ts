import { Biquad, buffer, grains, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const grapeCrush = defineSound({
  id: "grape-crush", category: "effects",
  title: { de: "Trauben stampfen", en: "Grape crush" },
  description: {
    de: "Trauben werden in einem Bottich zerdrückt: jeder Tritt ein dumpfer, nasser Druck, dabei platzen viele Beeren mit kleinen Knacksern, danach schmatzt und gluckst der Saft. Für Weinberge, Kelterfeste, Bauernhöfe und Kochspiele.",
    en: "Grapes crushed in a vat: each tread a dull wet press while many berries burst with tiny pops, then the juice squelches and gurgles. For vineyards, harvest festivals, farms and cooking games.",
  },
  params: {
    treads: { type: "integer", min: 1, max: 5, default: 3, label: { de: "Tritte", en: "Treads" },
      describe: { de: "Wie oft zugedrückt wird: 1 ein einzelner Druck mit der Hand, 3 üblich, 5 langes Stampfen im Bottich.", en: "How many presses: 1 a single squeeze by hand, 3 usual, 5 a long treading in the vat." } },
    tempo: { type: "number", min: 0.3, max: 0.6, step: 0.05, default: 0.45, unit: "s", label: { de: "Tempo", en: "Tempo" },
      describe: { de: "Zeit von einem Tritt zum nächsten: 0,3 s schnelles Trampeln, 0,45 s üblich, 0,6 s langsame, schwere Schritte.", en: "Time from one tread to the next: 0.3 s quick stomping, 0.45 s usual, 0.6 s slow heavy steps." } },
    berries: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Beeren", en: "Berries" },
      describe: { de: "Wie viele ganze Beeren noch platzen: 0 schon zerdrückte Maische ohne Knackser, 0,6 frische Trauben, 1 ein dichtes Prasseln platzender Beerenhäute.", en: "How many whole berries still burst: 0 crushed mash without pops, 0.6 fresh grapes, 1 a dense crackle of bursting skins." } },
    juice: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Saft", en: "Juice" },
      describe: { de: "Wie viel Saft im Bottich steht: 0 fast trocken, nur der Druck; 1 tiefer Saft: langes Schmatzen und ein Glucksen nach jedem Tritt.", en: "How much juice stands in the vat: 0 nearly dry, only the press; 1 deep juice: a long squelch and a gurgle after each tread." } },
  },
  presets: {
    "foot-treading": { label: { de: "Mit den Füßen", en: "Foot treading" }, values: { treads: 4, tempo: 0.5 } },
    "hand-squeeze": { label: { de: "Mit der Hand", en: "Hand squeeze" }, values: { treads: 1, berries: 0.8, juice: 0.3 } },
    mash: { label: { de: "Maische", en: "Mash" }, values: { berries: 0.1, juice: 0.9 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed);
    // Each tread lasts about 0.4 s with its squelch; the spacing shrinks so that all fits in 2.4 s.
    const tail = 0.25 + p.juice * 0.2, tempo = p.treads > 1 ? Math.min(p.tempo, (2.4 - tail) / (p.treads - 1)) : p.tempo;
    const s = buffer((p.treads - 1) * tempo + tail + 0.02);
    for (let k = 0; k < p.treads; k++) {
      const at = (k + (k > 0 ? (r() - 0.5) * 0.06 : 0)) * tempo + 0.005, start = Math.round(at * RATE);
      // The press: low-passed noise with a soft 20 ms rise, a foot sinking into the fruit.
      const level = 0.8 + r() * 0.2, lp = new Biquad("lowpass", 350 + r() * 250, 0.8), lp2 = new Biquad("lowpass", 500, 0.7);
      const rise = 0.02, hold = 0.05 + r() * 0.02;
      for (let i = 0; i < 0.3 * RATE && start + i < s.length; i++) {
        const t = i / RATE, e = t < rise ? Math.sin((t / rise) * Math.PI / 2) : Math.exp(-(t - rise) / hold);
        s[start + i] += lp2.run(lp.run(white(r))) * e * 2 * level;
      }
      // The berries: short bright pops at 2–3.5 kHz in the first 120 ms, as the skins burst under the weight.
      const pops = Math.round(p.berries * (18 + r() * 10));
      if (pops > 0) grains(s, r, { start: at + 0.01, seconds: 0.12, count: pops, hz: 2000 + r() * 1500, q: 3, gain: 0.5, grain: 0.0006, shape: "front" });
      // The juice: a train of wet grains around 700–1300 Hz after the press, longer in deep juice.
      const wet = Math.round(p.juice * (16 + r() * 8));
      if (wet > 0) grains(s, r, { start: at + 0.05, seconds: 0.06 + p.juice * 0.22, count: wet, hz: 700 + r() * 600, q: 2.5, gain: 0.4, grain: 0.003, shape: "front" });
      // The gurgle: a resonance sliding up from 250 Hz as the juice flows back into the footprint.
      const gStart = start + Math.round((0.12 + r() * 0.04) * RATE), len = 0.08 + p.juice * 0.1, f0 = 220 + r() * 80;
      if (p.juice > 0.2) {
        const bp = new Biquad("bandpass", f0, 6);
        for (let i = 0; i < len * RATE && gStart + i < s.length; i++) {
          const t = i / RATE;
          if (i % 32 === 0) bp.set(f0 * (1 + 1.2 * t / len), 6);
          s[gStart + i] += bp.run(white(r)) * Math.sin(Math.PI * t / len) * p.juice * 1.6;
        }
      }
    }
    return s;
  },
});
