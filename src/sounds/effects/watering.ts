import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Where the drops land: soil is duller, leaves brighter (band of the drops, its Q, grain length, bed low-pass).
const GROUND = {
  soil: { hz: 1100, q: 1.4, grain: 0.0015, bed: 1800 },
  leaves: { hz: 2600, q: 2, grain: 0.001, bed: 4200 },
} as const;
const EIN = 0.08; // fade in of the pour
const AUS = 0.15; // fade out of the pour
const NACH = 0.3; // after the pour, for the last drops

export const watering = defineSound({
  id: "watering", category: "effects",
  title: { de: "Gießkanne", en: "Watering" },
  description: {
    de: "Eine Gießkanne gießt durch die Brause auf ein Beet: das Wasser schwappt in der Kanne, die Tropfen prasseln auf die Erde, dann fallen die letzten Tropfen, für Gärten, Höfe, Gewächshäuser und „gegossen“ in Spielen und Apps.",
    en: "A watering can pours through its rose onto a bed: the water sloshes in the can, the drops patter onto the soil, then the last drops fall, for gardens, farms, greenhouses and \"watered\" feedback in games and apps.",
  },
  params: {
    seconds: { type: "number", min: 0.8, max: 2, step: 0.1, default: 1.4, unit: "s", label: { de: "Dauer", en: "Seconds" },
      describe: { de: "Wie lange die Kanne gießt: 0,8 s ein kurzer Guss auf einen Topf, 2 s eine ganze Reihe im Beet.", en: "How long the can pours: 0.8 s a quick splash on a pot, 2 s a whole row of the bed." } },
    ground: { type: "choice", options: ["soil", "leaves"], default: "soil", label: { de: "Boden", en: "Ground" },
      labels: { soil: { de: "Erde", en: "Soil" }, leaves: { de: "Blätter", en: "Leaves" } },
      describe: { de: "Worauf die Tropfen fallen: Erde klingt dumpfer (um 1100 Hz), Blätter heller (um 2600 Hz).", en: "What the drops land on: soil is duller (around 1100 Hz), leaves brighter (around 2600 Hz)." } },
    flow: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Menge", en: "Flow" },
      describe: { de: "Wie viel Wasser herauskommt: 0 ein dünnes Sprenkeln einzelner Tropfen, 0,5 ein gleichmäßiger Guss, 1 ein voller Schauer.", en: "How much water comes out: 0 a thin sprinkle of single drops, 0.5 an even pour, 1 a full shower." } },
    rose: { type: "boolean", default: true, label: { de: "Brause", en: "Rose" },
      describe: { de: "Der Brausekopf auf dem Ausguss: an ein feiner Tropfenregen, aus der offene Ausguss mit einem plätschernden Strahl.", en: "The sprinkler head on the spout: on a fine rain of drops, off the open spout with one splashing stream." } },
    slosh: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Schwappen", en: "Slosh" },
      describe: { de: "Wie stark das Wasser beim Kippen in der Kanne schwappt: 0 gar nicht, 0,5 ein paar Gluckser, 1 kräftig.", en: "How much the water sloshes in the can as it tips: 0 none, 0.5 a few gulps, 1 strongly." } },
  },
  presets: {
    "watering-can": { label: { de: "Gießkanne", en: "Watering can" }, values: { rose: true } },
    "seed-bed": { label: { de: "Saatbeet", en: "Seed bed" }, values: { flow: 0.2, seconds: 1.8, slosh: 0.2 } },
    "pot-plant": { label: { de: "Topfpflanze", en: "Pot plant" }, values: { rose: false, ground: "leaves", seconds: 0.9, flow: 0.3 } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const r = rng(seed);
    const g = GROUND[p.ground as keyof typeof GROUND] ?? GROUND.soil;
    const s = buffer(p.seconds + NACH);
    const n = s.length;
    const giessen = Math.round(p.seconds * RATE);
    const huelle = (i: number) => i >= giessen ? 0 : Math.min(1, i / (EIN * RATE), (giessen - i) / (AUS * RATE));

    // 1. Drops from the rose (or the splashes of the open stream), under the pour envelope.
    const regen = buffer(p.seconds);
    const dichte = p.rose ? 120 + 480 * p.flow : 40 + 120 * p.flow;
    grains(regen, r, { start: 0, seconds: p.seconds, count: Math.round(p.seconds * dichte), hz: g.hz, q: g.q,
      grain: p.rose ? g.grain : 3 * g.grain, gain: p.rose ? 0.7 : 1 });
    for (let i = 0; i < regen.length && i < n; i++) s[i] += regen[i] * huelle(i);

    // 2. Bed: a soft spray under the rose, or the surging stream of the open spout.
    const wogen = smooth(r, p.seconds + NACH, 0.07);
    const lp = new LowPass();
    const strahl = new Biquad("bandpass", 650, 1.5);
    for (let i = 0; i < giessen && i < n; i++) {
      const w = white(r);
      const bett = p.rose
        ? lp.run(w, g.bed) * 0.12 * (0.5 + p.flow)
        : strahl.run(w) * 0.5 * (0.6 + 0.8 * wogen(i / RATE)) * (0.5 + p.flow);
      s[i] += bett * huelle(i);
    }

    // 3. Slosh: three rising bubbles in the can as it tips, from their own stream.
    if (p.slosh > 0) {
      const d = rng(seed + 1);
      for (let k = 0; k < 3; k++) {
        const at = Math.round((0.02 + 0.09 * k + 0.03 * d()) * RATE);
        const f0 = 220 + 120 * d();
        const osc = new Osc("sine");
        const m = Math.round(0.07 * RATE);
        for (let j = 0; j < m && at + j < n; j++) {
          const t = j / RATE;
          s[at + j] += osc.next(f0 * (1 + 4 * t)) * envelope(t, 0.004, 0.02) * 0.2 * p.slosh;
        }
      }
    }

    // 4. Last drops after the can comes back up, from their own stream.
    const e = rng(seed + 2);
    const tropfen = new Biquad("bandpass", g.hz * 1.3, 4);
    for (let k = 0; k < 3; k++) {
      const at = giessen + Math.round((0.04 + 0.07 * k + 0.03 * e()) * RATE);
      const m = Math.round(0.03 * RATE);
      for (let j = 0; j < m && at + j < n; j++) s[at + j] += tropfen.run(white(e)) * envelope(j / RATE, 0.0005, 0.004) * 0.8;
    }

    return s;
  },
});
