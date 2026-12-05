import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Modes of a struck round membrane (Bessel zeros relative to the lowest one)
const MODES = [1, 1.59, 2.14, 2.3, 2.65];
// Partials of a crash cymbal: inharmonic, so it shimmers instead of sounding a note
const CYMBAL = [421, 593, 811, 1123, 1537, 2209, 3011, 4127];

export const drumroll = defineSound({
  id: "drumroll", category: "effects",
  title: { de: "Trommelwirbel", en: "Drumroll" },
  description: {
    de: "Ein Trommelwirbel, der anschwillt und mit einem Beckenschlag oder einem kräftigen Schlag endet: für die große Ansage im Zirkus, eine Preisverleihung oder ein Ergebnis in einem Spiel.",
    en: "A drumroll that swells and ends with a cymbal crash or one strong hit: for the big announcement in the circus ring, an award or a result in a game.",
  },
  params: {
    length: { type: "number", min: 0.6, max: 1.6, step: 0.05, default: 1.2, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange der Wirbel dauert, ohne den Schluss: 0,6 s kurz vor einer Punktzahl, 1,2 s üblich, 1,6 s lange Spannung vor der Ansage.", en: "How long the roll lasts, without the ending: 0.6 s short before a score, 1.2 s usual, 1.6 s long suspense before the announcement." } },
    speed: { type: "number", min: 12, max: 30, step: 1, default: 22, label: { de: "Schläge pro Sekunde", en: "Strokes per second" },
      describe: { de: "Wie dicht die Schläge kommen: 12 einzelne Schläge noch hörbar, 22 ein dichter Wirbel, 30 ein gleichmäßiges Rauschen.", en: "How dense the strokes are: 12 single strokes still audible, 22 a dense roll, 30 an even rush." } },
    swell: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Anschwellen", en: "Swell" },
      describe: { de: "Wie sehr der Wirbel lauter wird: 0 gleich laut, 0,7 von leise zu laut, 1 aus dem Nichts bis ganz laut.", en: "How much the roll grows louder: 0 even, 0.7 from soft to loud, 1 from nothing to full." } },
    drum: { type: "choice", options: ["snare", "tom"], default: "snare", label: { de: "Trommel", en: "Drum" },
      labels: { snare: { de: "Kleine Trommel", en: "Snare drum" }, tom: { de: "Tom", en: "Tom" } },
      describe: { de: "Worauf gewirbelt wird: die Kleine Trommel rasselt hell mit ihren Schnarrsaiten, die Tom grollt tief um 110 Hz ohne Rasseln.", en: "What the roll is played on: the snare drum rattles brightly with its wires, the tom rumbles low around 110 Hz without a rattle." } },
    ending: { type: "choice", options: ["crash", "hit", "none"], default: "crash", label: { de: "Schluss", en: "Ending" },
      labels: { crash: { de: "Beckenschlag", en: "Cymbal crash" }, hit: { de: "Schlag", en: "Hit" }, none: { de: "Keiner", en: "None" } },
      describe: { de: "Womit der Wirbel endet: Beckenschlag mit Großer Trommel (Tusch), ein kräftiger Schlag auf Trommel und Große Trommel, oder er bricht einfach ab.", en: "How the roll ends: a cymbal crash with the bass drum (ta-da), one strong hit on the drum and the bass drum, or it simply stops." } },
  },
  presets: {
    circus: { label: { de: "Zirkus", en: "Circus" }, values: { length: 1.4, swell: 0.8, ending: "crash" } },
    "score-reveal": { label: { de: "Punktzahl", en: "Score reveal" }, values: { length: 0.7, speed: 26, swell: 0.5, ending: "hit" } },
    rumble: { label: { de: "Grollen", en: "Rumble" }, values: { length: 1.2, speed: 18, swell: 0.6, drum: "tom", ending: "crash" } },
    suspense: { label: { de: "Spannung", en: "Suspense" }, values: { length: 1.6, speed: 28, swell: 1, ending: "none" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), snare = p.drum === "snare", L = p.length;
    const tail = p.ending === "crash" ? 0.85 : p.ending === "hit" ? 0.5 : 0.15, s = buffer(L + tail);
    const f0 = snare ? 190 : 110, tau = snare ? 0.05 : 0.09;
    // One stroke: the head's modes, the stick's click and, on a snare, the wires that rattle along
    const stroke = (at: number, laut: number, ring: number) => {
      const osc = MODES.map(() => new Osc("sine", r()));
      const gain = MODES.map((_, m) => (m === 0 ? 1 : 0.55 / (1 + 0.4 * m)) * (0.85 + 0.3 * r()));
      const click = new Biquad("bandpass", 4000 + 1500 * r(), 0.9), wire = new Biquad("bandpass", 4200 + 1500 * r(), 0.8), wireLow = new Biquad("highpass", 1800, 0.7);
      const start = Math.round(at * RATE);
      for (let i = 0; i < ring * RATE && start + i < s.length; i++) {
        const t = i / RATE, bend = 1 + 0.12 * Math.exp(-t / 0.02);
        let x = 0;
        for (let m = 0; m < MODES.length; m++) x += osc[m].next(f0 * MODES[m] * bend) * envelope(t, 0.001, tau / (1 + 0.6 * m)) * gain[m];
        if (t < 0.02) x += click.run(white(r)) * envelope(t, 0.0003, 0.002) * 0.9;
        if (snare) x += wire.run(wireLow.run(white(r))) * envelope(t, 0.002, 0.09) * 1.3;
        s[start + i] += x * laut;
      }
    };
    // 1. The roll: hand to hand, the second hand a little weaker, the timing a little loose, swelling to the end
    const gap = 1 / p.speed, n = Math.floor(L / gap);
    for (let k = 0; k < n; k++) {
      const x = k / Math.max(1, n - 1), at = k * gap + (k > 0 ? (r() - 0.5) * 0.16 * gap : 0);
      const lauter = 1 - 0.95 * p.swell * (1 - x) ** 1.6, hand = k % 2 === 0 ? 1 : 0.82;
      stroke(at, 0.6 * lauter * hand * (0.9 + 0.2 * r()), 0.25);
    }
    // 2. The ending: a strong last stroke with the bass drum under it, and for a crash the cymbal
    if (p.ending !== "none") {
      stroke(L, 1.3, tail);
      const at = Math.round(L * RATE), bum = new Osc("sine"), puff = new LowPass();
      for (let i = 0; at + i < s.length && i < 0.5 * RATE; i++) {
        const t = i / RATE;
        s[at + i] += (bum.next(55 * (1 + 0.6 * Math.exp(-t / 0.015))) * 1.4 + puff.run(white(r), 400) * 0.8) * envelope(t, 0.002, 0.11);
      }
      if (p.ending === "crash") {
        const teile = CYMBAL.map(() => new Osc("sine", r())), hiss = new Biquad("bandpass", 6500, 0.7), zisch = new Biquad("highpass", 3000, 0.7);
        for (let i = 0; at + i < s.length; i++) {
          const t = i / RATE;
          let ton = 0;
          for (let m = 0; m < CYMBAL.length; m++) ton += teile[m].next(CYMBAL[m] * (1 + 0.004 * Math.sin(2 * Math.PI * 5 * t + m))) * (0.25 / (1 + 0.15 * m));
          // The bright wash lasts with the partials; the first splash of the stick is louder and short
          const n = white(r);
          s[at + i] += (ton + hiss.run(n) * 1.6) * envelope(t, 0.002, 0.2) + zisch.run(n) * 0.8 * envelope(t, 0.001, 0.02);
        }
      }
    }
    // Ends on its own decay: a raised-cosine fade over the last 20 ms
    const e = Math.round(0.02 * RATE);
    for (let i = 0; i < e; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / e);
    return s;
  },
});
