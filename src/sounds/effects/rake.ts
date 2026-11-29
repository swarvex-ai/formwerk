import { Biquad, buffer, envelope, grains, LowPass, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The ground: centre and low-pass of the scrape band, crumbs (count per second, Hz, Q, grain length) and how hard the rake sets down
const BODEN = {
  soil: { hz: 1300, lp: 2200, krumen: 140, khz: 1700, kq: 1.2, korn: 0.0015, dumpf: 1 },
  gravel: { hz: 2600, lp: 6000, krumen: 320, khz: 3200, kq: 2.5, korn: 0.0012, dumpf: 0.7 },
  leaves: { hz: 3600, lp: 9000, krumen: 380, khz: 4600, kq: 0.8, korn: 0.003, dumpf: 0.4 },
} as const;

export const rake = defineSound({
  id: "rake", category: "effects",
  title: { de: "Rechen", en: "Rake" },
  description: {
    de: "Ein Gartenrechen, der in Zügen über den Boden gezogen wird: das Aufsetzen der Zinken, das Kratzen über Erde, Kies oder Laub, dann wird der Rechen angehoben und zurückgesetzt.",
    en: "A garden rake pulled over the ground in strokes: the tines set down, scrape over soil, gravel or leaves, then the rake is lifted and set back.",
  },
  params: {
    strokes: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Züge", en: "Strokes" },
      describe: { de: "Wie oft der Rechen gezogen wird: 1 ein einzelner Zug, 2 üblich, 3 gleichmäßiges Harken.", en: "How many times the rake is pulled: 1 a single stroke, 2 usual, 3 steady raking." } },
    pull: { type: "number", min: 0.25, max: 0.5, step: 0.01, default: 0.38, unit: "s", label: { de: "Zug", en: "Pull" },
      describe: { de: "Wie lange ein Zug dauert: 0,25 s ein kurzer, schneller Zug, 0,38 s üblich, 0,5 s ein langer, ruhiger Zug.", en: "How long one stroke lasts: 0.25 s a short, quick pull, 0.38 s usual, 0.5 s a long, calm pull." } },
    ground: { type: "choice", options: ["soil", "gravel", "leaves"], default: "soil", label: { de: "Boden", en: "Ground" },
      labels: { soil: { de: "Erde", en: "Soil" }, gravel: { de: "Kies", en: "Gravel" }, leaves: { de: "Laub", en: "Leaves" } },
      describe: { de: "Worüber der Rechen kratzt: lockere Erde (dumpf und krümelig), Kies (hell und rasselnd) oder trockenes Laub (raschelnd).", en: "What the rake scrapes over: loose soil (dull and crumbly), gravel (bright and rattling) or dry leaves (rustling)." } },
    tines: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Zinken", en: "Tines" },
      describe: { de: "Wie hell die Stahlzinken dabei klicken: 0 gar nicht (ein Holz- oder Kunststoffrechen), 0,4 ein paar Klicks, 1 ein klappernder Stahlrechen.", en: "How brightly the steel tines click: 0 not at all (a wooden or plastic rake), 0.4 a few clicks, 1 a rattling steel rake." } },
  },
  presets: {
    "garden-bed": { label: { de: "Beet", en: "Garden bed" }, values: { ground: "soil" } },
    path: { label: { de: "Kiesweg", en: "Gravel path" }, values: { ground: "gravel", tines: 0.7 } },
    autumn: { label: { de: "Herbstlaub", en: "Autumn leaves" }, values: { ground: "leaves", strokes: 3, pull: 0.45, tines: 0.1 } },
  },
  loop: false, maxSeconds: 2.2,
  build(p, seed) {
    const r = rng(seed), b = BODEN[p.ground], pause = 0.17;
    const s = buffer(0.02 + p.strokes * p.pull + (p.strokes - 1) * pause + 0.08);
    // Each stroke: a soft knock as the tines set down, then a scrape that swells and fades with crumbs and tine clicks
    for (let k = 0; k < p.strokes; k++) {
      const t0 = 0.02 + k * (p.pull + pause), a = Math.round(t0 * RATE), n = Math.round(p.pull * RATE);
      // Knock: low-passed noise at the set-down, loudest for soil, softest for leaves
      const lp = new LowPass();
      for (let i = 0; i < 0.12 * RATE && a + i < s.length; i++)
        s[a + i] += lp.run(white(r), 320) * envelope(i / RATE, 0.002, 0.025) * 1.8 * b.dumpf;
      // Scrape: a band that wanders down the pull, swelled by the rough ground and fading toward the end
      const bp = new Biquad("bandpass", b.hz, 0.8), dunkel = new LowPass(), rough = smooth(r, p.pull + 0.05, 0.03);
      const rate = 26 + 10 * r();
      for (let i = 0; i < n && a + i < s.length; i++) {
        const u = i / n, t = i / RATE;
        bp.set(b.hz * (1.08 - 0.16 * u), 0.8);
        const level = Math.sin(Math.PI * u) ** 0.6 * (0.6 + 0.4 * rough(t)) * (0.8 + 0.2 * Math.sin(2 * Math.PI * rate * t));
        s[a + i] += dunkel.run(bp.run(white(r)), b.lp) * level * 0.6;
      }
      // Crumbs, pebbles or leaves rattling under the scrape
      grains(s, r, { start: t0 + 0.02, seconds: p.pull - 0.04, count: Math.round(p.pull * b.krumen), hz: b.khz, q: b.kq, gain: 0.45, grain: b.korn, shape: "bell" });
      // Bright clicks of the steel tines, from their own stream per stroke so changing tines shifts nothing else
      if (p.tines > 0) {
        const r2 = rng(seed + 1 + k);
        grains(s, r2, { start: t0, seconds: p.pull, count: Math.round(p.tines * 18), hz: 5200, q: 10, gain: 0.9, grain: 0.004 });
      }
    }
    // The last 20 ms fade out with a raised cosine
    const ende = Math.min(s.length, Math.round(0.02 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
