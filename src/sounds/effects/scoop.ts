import { Biquad, buffer, envelope, grains, LowPass, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const scoop = defineSound({
  id: "scoop", category: "effects",
  title: { de: "Eiskugel", en: "Ice cream scoop" },
  description: {
    de: "Ein Eisportionierer zieht eine Kugel aus der Eiswanne: das Metall schabt in ein bis drei Zügen über das gefrorene Eis, klopft am Wannenrand ab und drückt die Kugel dumpf auf die Waffel.",
    en: "An ice cream scoop takes a ball from the tub: the metal scrapes over the frozen ice cream in one to three strokes, knocks on the rim of the tub and presses the ball onto the cone with a soft thud.",
  },
  params: {
    hardness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Härte", en: "Hardness" },
      describe: { de: "Wie hart das Eis gefroren ist: 0 weiches Softeis (ein leises, dumpfes Rauschen), 0,5 Eis aus der Theke, 1 steinhart aus der Tiefkühltruhe (hell, knirschend).", en: "How hard the ice cream is frozen: 0 soft serve (a quiet, dull hiss), 0.5 ice cream from the counter, 1 rock hard from the freezer (bright and crunchy)." } },
    strokes: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Züge", en: "Strokes" },
      describe: { de: "Wie oft der Portionierer über das Eis zieht, bis die Kugel rund ist: 1 bei weichem Eis, 2 üblich, 3 bei hartem Eis.", en: "How many times the scoop is dragged over the ice cream until the ball is round: 1 with soft ice cream, 2 usual, 3 with hard ice cream." } },
    drag: { type: "number", min: 0.2, max: 0.5, step: 0.01, default: 0.35, unit: "s", label: { de: "Zug", en: "Drag" },
      describe: { de: "Wie lange ein Zug über das Eis dauert: 0,2 s ein schneller Schwung, 0,35 s üblich, 0,5 s ein langsamer, kräftiger Zug.", en: "How long one stroke over the ice cream takes: 0.2 s a quick flick, 0.35 s usual, 0.5 s a slow, firm pull." } },
    tap: { type: "boolean", default: true, label: { de: "Abklopfen", en: "Tap" },
      describe: { de: "Der Portionierer klopft danach einmal hell am Metallrand der Wanne ab.", en: "The scoop then knocks once on the metal rim of the tub with a bright clink." } },
    press: { type: "boolean", default: true, label: { de: "Aufdrücken", en: "Press" },
      describe: { de: "Zum Schluss wird die Kugel mit einem dumpfen, weichen Stoß auf die Waffel gedrückt.", en: "Last, the ball is pressed onto the cone with a dull, soft thud." } },
  },
  presets: {
    parlour: { label: { de: "Eisdiele", en: "Parlour" }, values: { hardness: 0.5 } },
    "soft-serve": { label: { de: "Softeis", en: "Soft serve" }, values: { hardness: 0, strokes: 1, drag: 0.3, tap: false } },
    "from-the-freezer": { label: { de: "Aus der Tiefkühltruhe", en: "From the freezer" }, values: { hardness: 1, strokes: 3, drag: 0.45 } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const r = rng(seed), h = p.hardness, n = p.strokes, pause = 0.1;
    const ende = 0.02 + n * (p.drag + pause);
    const klopf = ende, druck = ende + (p.tap ? 0.2 : 0);
    const s = buffer(druck + (p.press ? 0.35 : 0.1));
    // Each stroke: the scoop's edge scrapes over the ice cream, a rough band that rises as the curl grows and sits higher
    // in harder ice cream; hard ice cream adds a crunch of small crystals
    for (let k = 0; k < n; k++) {
      const t0 = 0.02 + k * (p.drag + pause), a = Math.round(t0 * RATE), m = Math.round(p.drag * RATE);
      const bp = new Biquad("bandpass", 1000, 1.1), rau = smooth(r, p.drag + 0.05, 0.015);
      for (let i = 0; i < m + 0.04 * RATE && a + i < s.length; i++) {
        const u = Math.min(1, i / m), t = i / RATE;
        bp.set((700 + 1300 * h) * (0.85 + 0.35 * u), 1.1);
        const pegel = (i < m ? Math.min(1, t / 0.03) * (1 - 0.3 * u) : 0.7 * Math.exp(-(i - m) / RATE / 0.012)) * (0.5 + 0.5 * rau(t));
        s[a + i] += bp.run(white(r)) * pegel * (0.5 + 0.2 * h);
      }
      if (h > 0) grains(s, r, { start: t0, seconds: p.drag, count: Math.round(p.drag * 160 * h), hz: 2200 + 1800 * h, q: 1.6, gain: 0.45 * h, grain: 0.001 });
    }
    // The knock on the tub's metal rim: two inharmonic partials that ring briefly, with a click on the hit
    if (p.tap) {
      const a = Math.round(klopf * RATE);
      for (let i = 0; i < 0.2 * RATE && a + i < s.length; i++) {
        const t = i / RATE;
        s[a + i] += (Math.sin(2 * Math.PI * 2150 * t) * 0.5 + Math.sin(2 * Math.PI * 5380 * t) * 0.3) * envelope(t, 0.0005, 0.05);
        s[a + i] += white(r) * envelope(t, 0.0003, 0.002) * 0.4;
      }
    }
    // The ball pressed onto the cone: a dull, soft thud (own stream, so it shifts nothing above)
    if (p.press) {
      const a = Math.round(druck * RATE), lp = new LowPass(), r2 = rng(seed + 1);
      for (let i = 0; i < 0.3 * RATE && a + i < s.length; i++) {
        s[a + i] += lp.run(white(r2), 200) * envelope(i / RATE, 0.008, 0.05) * 2.2;
      }
      grains(s, r2, { start: druck, seconds: 0.06, count: 8, hz: 900, q: 1, gain: 0.25, grain: 0.002 });
    }
    // The last 20 ms fade out with a raised cosine
    const aus = Math.min(s.length, Math.round(0.02 * RATE));
    for (let i = 0; i < aus; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / aus);
    return s;
  },
});
