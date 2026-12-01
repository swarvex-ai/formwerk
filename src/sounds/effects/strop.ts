import { Biquad, buffer, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The strop: centre of the swish band, its Q and the share of grainy rasp (leather is smooth, canvas rough).
const RIEMEN = {
  leather: { hz: 1800, q: 0.9, rasp: 0 },
  canvas: { hz: 3000, q: 1.1, rasp: 0.5 },
} as const;

export const strop = defineSound({
  id: "strop", category: "effects",
  title: { de: "Abziehen", en: "Strop" },
  description: {
    de: "Ein Rasiermesser auf dem Streichriemen abziehen: die Klinge flach über das gespannte Leder gezogen, Zug um Zug hin und her, jeder ein weiches, ledriges Wischen, und an jeder Wende ein leises Klicken, wenn der Rücken des Messers auf dem Riemen umkippt. Für Barbiere, Friseurstuben, Rasur und alte Zeiten.",
    en: "Stropping a straight razor: the blade drawn flat along the taut leather, stroke after stroke back and forth, each a soft, leathery swish, and at every turn a quiet click as the razor's spine rolls over on the strop. For barbers, barber shops, shaving and olden days.",
  },
  params: {
    strokes: { type: "integer", min: 1, max: 10, default: 6, label: { de: "Züge", en: "Strokes" },
      describe: { de: "Wie viele Züge, einer hin oder einer zurück: 1 ein einzelner Zug, 6 ein kurzes Abziehen, 10 ein gründliches.", en: "How many strokes, one away or one back: 1 a single stroke, 6 a short stropping, 10 a thorough one." } },
    tempo: { type: "number", min: 1.5, max: 5, step: 0.1, default: 3, label: { de: "Tempo", en: "Tempo" },
      describe: { de: "Züge pro Sekunde: 1,5 langsam und ruhig, 3 wie ein geübter Barbier, 5 flink. Passen die Züge nicht, rücken sie zusammen, bis der letzte bei 2,2 s endet.", en: "Strokes per second: 1.5 slow and calm, 3 like a practised barber, 5 brisk. If the strokes do not fit, they move closer so the last one ends by 2.2 s." } },
    strop: { type: "choice", options: ["leather", "canvas"], default: "leather", label: { de: "Riemen", en: "Strop" },
      labels: { leather: { de: "Leder", en: "Leather" }, canvas: { de: "Leinen", en: "Canvas" } },
      describe: { de: "Die Seite des Riemens: Leder ein glattes, weiches Wischen um 1,8 kHz, Leinen ein raueres, körniges Streichen um 3 kHz.", en: "The side of the strop: leather a smooth, soft swish around 1.8 kHz, canvas a rougher, grainy stroke around 3 kHz." } },
    pressure: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Druck", en: "Pressure" },
      describe: { de: "Wie fest die Klinge aufliegt: 0,2 kaum, 0,4 üblich, 0,9 kräftig; mehr Druck macht das Wischen lauter und gibt einen dumpfen Unterton unter 500 Hz, wie ein durchhängender Riemen.", en: "How firmly the blade lies on it: 0.2 barely, 0.4 usual, 0.9 hard; more pressure makes the swish louder and adds a dull body below 500 Hz, like a sagging strop." } },
    flip: { type: "boolean", default: true, label: { de: "Wende-Klick", en: "Flip click" },
      describe: { de: "Ob an jeder Wende ein leises, helles Klicken (um 4 kHz, etwa 10 ms) zu hören ist, wenn das Messer über den Rücken umgedreht wird.", en: "Whether a quiet, bright click (around 4 kHz, about 10 ms) sounds at every turn as the razor is rolled over on its spine." } },
  },
  presets: {
    "barber": { label: { de: "Barbier", en: "Barber" }, values: { strokes: 8, tempo: 4 } },
    "slow-hone": { label: { de: "Langsam abziehen", en: "Slow hone" }, values: { strokes: 4, tempo: 1.8, pressure: 0.6 } },
    "canvas-side": { label: { de: "Leinenseite", en: "Canvas side" }, values: { strop: "canvas", pressure: 0.6 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), riemen = RIEMEN[p.strop as keyof typeof RIEMEN];
    // The stroke spacing shrinks so the last stroke ends by 2.2 s.
    const per = Math.min(1 / p.tempo, 2.2 / (p.strokes - 0.15)), dur = 0.85 * per;
    const end = (p.strokes - 1) * per + dur;
    const s = buffer(Math.min(2.5, end + 0.1));
    const loud = 0.5 + 0.7 * p.pressure, len = Math.round(dur * RATE);
    for (let k = 0; k < p.strokes; k++) {
      // Strokes away from the barber are a touch brighter, strokes back a touch quieter.
      const back = k % 2 === 1, amp = loud * (back ? 10 ** (-1.5 / 20) : 1), hz = riemen.hz * (back ? 0.93 : 1);
      const i0 = Math.round(k * per * RATE);
      const bp = new Biquad("bandpass", hz, riemen.q), pair = new Biquad("bandpass", hz, riemen.q);
      const hi = new Biquad("bandpass", hz * 1.8, 2), body = new LowPass(), body2 = new LowPass();
      for (let i = 0; i < len && i0 + i < s.length; i++) {
        // A swell: the blade lands softly, draws evenly and lifts off (sine-squared rise over 30 %, cosine fall over 35 %).
        const t = i / len;
        const edge = t < 0.3 ? Math.sin((Math.PI / 2) * (t / 0.3)) ** 2 : t > 0.65 ? Math.cos((Math.PI / 2) * ((t - 0.65) / 0.35)) ** 2 : 1;
        const n = white(r), rasp = riemen.rasp * hi.run(n) * (r() < 0.25 ? 1.6 : 0.4);
        const low = body2.run(body.run(white(r), 450), 450) * 0.5 * p.pressure;
        s[i0 + i] += (bp.run(pair.run(n)) * 0.6 + rasp + low) * edge * amp;
      }
    }
    // The click of the spine rolling over at each turn, from its own stream.
    if (p.flip) {
      const d = rng(seed + 1), n = Math.round(0.01 * RATE);
      for (let k = 1; k < p.strokes; k++) {
        const a = Math.round((k * per - 0.012 + 0.006 * d()) * RATE), cz = 3800 + 600 * d();
        const bp = new Biquad("bandpass", cz, 4), pair = new Biquad("bandpass", cz, 4);
        for (let i = 0; i < n && a + i < s.length; i++) s[a + i] += pair.run(bp.run(white(d))) * Math.exp(-i / (0.0025 * RATE)) * 1.4;
      }
    }
    return s;
  },
});
