import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// What the ball lands on: the tone of the ground's own knock, how long the ball's skin may ring on it, how bright the slap comes through
const BODEN = {
  sand: { hz: 0, tau: 0, ring: 0.45, hell: 0.35, grit: 1 },
  boards: { hz: 170, tau: 0.045, ring: 1, hell: 0.8, grit: 0 },
  tiles: { hz: 900, tau: 0.012, ring: 1.15, hell: 1.3, grit: 0 },
} as const;

// Modes of the taut skin of an inflated ball, relative to the lowest one
const MODES = [1, 1.52, 2.27, 3.1];

export const beachBall = defineSound({
  id: "beach-ball", category: "impact",
  title: { de: "Wasserball", en: "Beach ball" },
  description: {
    de: "Ein aufgeblasener Wasserball, der fallen gelassen wird und immer kürzer springt, bis er liegt: ein hohles, dumpfes Plopp aus der straffen Plastikhaut, gedämpft auf Sand, hölzern auf Brettern, hell auf Fliesen am Becken.",
    en: "An inflated beach ball dropped and bouncing ever shorter until it rests: a hollow, dull pop from the taut plastic skin, muffled on sand, woody on boards, bright on tiles by the pool.",
  },
  params: {
    height: { type: "number", min: 0.2, max: 2, step: 0.05, default: 1, unit: "m", label: { de: "Fallhöhe", en: "Drop height" },
      describe: { de: "Aus welcher Höhe der Ball fällt: 0,3 m aus der Hand getippt, 1 m fallen gelassen, 2 m hoch geworfen. Höher heißt lauter und längere Pausen zwischen den Sprüngen.", en: "How high the ball falls from: 0.3 m tapped down from the hand, 1 m dropped, 2 m thrown up high. Higher means louder and longer pauses between the bounces." } },
    bounce: { type: "number", min: 0.3, max: 0.75, step: 0.05, default: 0.4, label: { de: "Sprungkraft", en: "Bounciness" },
      describe: { de: "Welcher Teil der Geschwindigkeit beim Aufprall bleibt: 0,35 auf weichem Sand (zwei, drei Sprünge), 0,6 auf Brettern, 0,7 prall aufgeblasen auf Fliesen (viele Sprünge).", en: "How much of its speed the ball keeps at each impact: 0.35 on soft sand (two or three bounces), 0.6 on boards, 0.7 blown up hard on tiles (many bounces)." } },
    size: { type: "number", min: 0.25, max: 0.6, step: 0.01, default: 0.4, unit: "m", label: { de: "Durchmesser", en: "Diameter" },
      describe: { de: "Durchmesser des Balls: 0,25 m ein kleiner Ball für Kinder, 0,4 m üblich, 0,6 m ein großer Wasserball. Größer klingt tiefer.", en: "Diameter of the ball: 0.25 m a small ball for children, 0.4 m usual, 0.6 m a large beach ball. Larger sounds lower." } },
    ground: { type: "choice", options: ["sand", "boards", "tiles"], default: "sand", label: { de: "Boden", en: "Ground" },
      labels: { sand: { de: "Sand", en: "sand" }, boards: { de: "Bretter", en: "boards" }, tiles: { de: "Fliesen", en: "tiles" } },
      describe: { de: "Worauf der Ball springt: Sand (dumpf, mit leisem Knirschen der Körner), Holzbretter eines Stegs (mit hölzernem Pochen) oder Fliesen am Becken (hell klatschend, der Ball klingt länger).", en: "What the ball bounces on: sand (dull, with a soft crunch of grains), the wooden boards of a boardwalk (with a woody knock) or tiles by the pool (a bright slap, the ball rings longer)." } },
  },
  presets: {
    beach: { label: { de: "Am Strand", en: "On the beach" }, values: { height: 1, bounce: 0.35, size: 0.4, ground: "sand" } },
    boardwalk: { label: { de: "Auf dem Steg", en: "On the boardwalk" }, values: { height: 1.2, bounce: 0.6, size: 0.45, ground: "boards" } },
    pool: { label: { de: "Am Becken", en: "By the pool" }, values: { height: 1.5, bounce: 0.7, size: 0.35, ground: "tiles" } },
  },
  loop: false, maxSeconds: 3.8,
  build(p, seed) {
    const r = rng(seed), b = BODEN[p.ground as keyof typeof BODEN];
    // The bounces: speed at the first impact from the height, every impact keeps "bounce" of it; air time 2 v / g.
    // It stops when the ball is 30 dB quieter than at the first impact or after 3.2 s
    const v0 = Math.sqrt(2 * 9.81 * p.height), treffer: [number, number][] = [];
    for (let t = 0.02, v = v0; v > v0 * 0.03 && t < 3.2;) { treffer.push([t, v / v0]); v *= p.bounce; t += (2 * v) / 9.81; }
    // A larger ball is lower: 180 Hz at 0.4 m; its skin rings 60 ms, less on sand that swallows it
    const f0 = 180 * (0.4 / p.size), tau = 0.06 * b.ring * (0.7 + 0.75 * p.size);
    const s = buffer(treffer[treffer.length - 1][0] + 6 * tau + 0.05);
    for (const [t0, laut] of treffer) {
      const at = Math.round(t0 * RATE), hart = Math.sqrt(laut) * Math.min(1, v0 / 4);
      const osc = MODES.map(() => new Osc("sine", r()));
      const gain = MODES.map((_, m) => (m === 0 ? 1 : 0.35 / m) * (0.85 + 0.3 * r()));
      // The slap of the plastic on the ground: a short burst, brighter for a hard impact and a hard ground
      const slap = new Biquad("bandpass", (900 + 1400 * hart) * b.hell, 1.2), knock = new Osc("sine", r()), sand = new LowPass(), grit = new Biquad("highpass", 1500, 0.7);
      for (let i = 0; i < 6 * tau * RATE && at + i < s.length; i++) {
        const t = i / RATE, bend = 1 + 0.08 * hart * Math.exp(-t / 0.02);
        let ball = 0;
        for (let m = 0; m < MODES.length; m++) ball += osc[m].next(f0 * MODES[m] * bend) * envelope(t, 0.002, tau / (1 + 0.8 * m)) * gain[m];
        let x = ball;
        if (t < 0.03) x += slap.run(white(r)) * envelope(t, 0.0005, 0.003 + 0.002 * (1 - hart)) * 1.4 * b.hell * (0.4 + 0.6 * hart);
        if (b.hz > 0) x += knock.next(b.hz) * envelope(t, 0.001, b.tau) * 0.45;
        // Sand: the grains give way with a soft crunch under the ball
        if (b.grit > 0 && t < 0.08) x += grit.run(sand.run(white(r), 3500)) * envelope(t, 0.003, 0.018) * 0.9 * (0.3 + 0.7 * hart);
        s[at + i] += x * laut;
      }
    }
    return s;
  },
});
