import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 4;

// The course: the band the roll hisses in and where its top is cut, how loud it rolls, how gritty it is and the tone of a
// knock on its border
const BELAG = {
  felt: { hz: 520, q: 0.8, oben: 1400, laut: 1, griess: 0, rand: 380 },
  grass: { hz: 2200, q: 0.6, oben: 7000, laut: 0.25, griess: 0, rand: 300 },
  concrete: { hz: 900, q: 0.9, oben: 4000, laut: 1.6, griess: 1, rand: 560 },
} as const;

// How fast the ball still rolls when it reaches the cup (1 at the putt): a ball that drops, one too fast that lips out,
// and one that stops just short
const ANKUNFT = { in: 0.3, "lip-out": 0.55, short: 0 } as const;

export const golfPutt = defineSound({
  id: "golf-putt", category: "impact",
  title: { de: "Golfputt", en: "Golf putt" },
  description: {
    de: "Ein Putt beim Minigolf oder auf dem Grün: das helle Tick des Schlägers, der Ball rollt leiser werdend über Filz, Rasen oder Beton, prallt auf Wunsch an der Bande ab und fällt klappernd ins Loch, springt über den Rand wieder heraus oder bleibt kurz davor liegen. Für Minigolf, Golfspiele und Geschicklichkeitsspiele.",
    en: "A putt in mini golf or on the green: the bright tick of the putter, the ball rolls ever quieter over felt, grass or concrete, bounces off the border if you like, and drops rattling into the cup, lips out over the rim or stops just short. For mini golf, golf games and games of skill.",
  },
  params: {
    distance: { type: "number", min: 0.5, max: 8, step: 0.1, default: 2.5, unit: "m", label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit der Ball zum Loch rollt: 0,5 m ein kurzer Putt (gut 1 s), 2,5 m üblich auf einer Minigolfbahn, 8 m ein langer Putt quer übers Grün (fast 3 s).", en: "How far the ball rolls to the cup: 0.5 m a short putt (just over 1 s), 2.5 m usual on a mini golf lane, 8 m a long putt across the green (almost 3 s)." } },
    surface: { type: "choice", options: ["felt", "grass", "concrete"], default: "felt", label: { de: "Belag", en: "Surface" },
      labels: { felt: { de: "Filz", en: "felt" }, grass: { de: "Rasen", en: "grass" }, concrete: { de: "Beton", en: "concrete" } },
      describe: { de: "Worauf der Ball rollt: Filz einer Minigolfbahn (ein weiches Rauschen), der kurze Rasen eines Grüns (ein leises, helles Wispern) oder eine Betonbahn (lauter und körnig).", en: "What the ball rolls on: the felt of a mini golf lane (a soft rush), the short grass of a green (a quiet, bright whisper) or a concrete lane (louder and gritty)." } },
    finish: { type: "choice", options: ["in", "lip-out", "short"], default: "in", label: { de: "Ausgang", en: "Finish" },
      labels: { in: { de: "eingelocht", en: "in the cup" }, "lip-out": { de: "über den Rand", en: "lip-out" }, short: { de: "zu kurz", en: "short" } },
      describe: { de: "Wie der Putt endet: eingelocht (der Ball fällt klappernd in den Becher), über den Rand (er tickt an den Lochrand, kreiselt darum und rollt weiter) oder zu kurz (er bleibt vor dem Loch liegen).", en: "How the putt ends: in the cup (the ball drops rattling into it), lip-out (it ticks the rim, circles it and rolls on) or short (it stops before the cup)." } },
    bounces: { type: "integer", min: 0, max: 3, default: 0, label: { de: "Banden", en: "Bounces" },
      describe: { de: "Wie oft der Ball unterwegs an die Bande prallt: 0 ein gerader Putt, 1 über eine Bande wie oft beim Minigolf, 3 ein Zickzack durch ein Hindernis.", en: "How often the ball bounces off the border on its way: 0 a straight putt, 1 off one border as often in mini golf, 3 a zigzag through an obstacle." } },
  },
  presets: {
    "hole-in-one": { label: { de: "Ass", en: "Hole in one" }, values: { distance: 4, bounces: 1 } },
    green: { label: { de: "Grün", en: "Green" }, values: { distance: 6, surface: "grass" } },
    "lip-out": { label: { de: "Lochrand", en: "Lip-out" }, values: { distance: 2, finish: "lip-out" } },
    "concrete-lane": { label: { de: "Betonbahn", en: "Concrete lane" }, values: { distance: 3, surface: "concrete", bounces: 2 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), b = BELAG[p.surface as keyof typeof BELAG], fin = p.finish as keyof typeof ANKUNFT;
    const start = 0.02, T = Math.min(3, 0.45 + 0.85 * Math.sqrt(p.distance)), an = start + T;
    const tail = fin === "in" ? 0.55 : fin === "lip-out" ? 0.75 : 0.12;
    const s = buffer(Math.min(MAX, an + tail));
    // The putt: the putter face ticks the ball (a bright click and a short ping of the hard cover over a soft thud)
    const ping = new Osc("sine", 0), thud = new Osc("sine", 0), klick = new Biquad("bandpass", 4200, 1.2);
    for (let i = 0; i < 0.12 * RATE; i++) {
      const t = i / RATE;
      s[i + Math.round(0.005 * RATE)] += klick.run(white(r)) * envelope(t, 0.0002, 0.0025) * 3 + ping.next(2600) * envelope(t, 0.0003, 0.012) * 0.5
        + thud.next(190) * envelope(t, 0.001, 0.012) * 0.5;
    }
    // The roll: the ball slows evenly from the putt to its speed at the cup (v), the course hisses in its band, louder and
    // a little higher the faster it rolls, with a faint wobble per turn; concrete adds grit
    const vEnd = ANKUNFT[fin], band = new Biquad("bandpass", b.hz, b.q), weich = new LowPass(), tief = new LowPass(), dreh = new Osc("sine", r());
    const nachlauf = fin === "lip-out" ? 0.65 : fin === "in" ? 0.01 : 0;
    const a0 = Math.round(start * RATE), nRoll = Math.round((T + nachlauf) * RATE);
    for (let i = 0; i < nRoll && a0 + i < s.length; i++) {
      const t = i / RATE;
      // After a lip-out the ball rolls on from v and stops within the tail
      const v = t < T ? 1 - (1 - vEnd) * (t / T) : vEnd * Math.max(0, 1 - (t - T) / nachlauf);
      // Circling the rim right after the lip-out: a quick whirr
      const kreis = fin === "lip-out" && t > T && t < T + 0.25 ? 1 + 0.6 * Math.max(0, dreh.next(28)) : 1 + 0.25 * dreh.next(4 + 8 * v);
      band.set(b.hz * (0.75 + 0.35 * v), b.q);
      const korn = b.griess && r() < 0.004 * v ? 6 * white(r) : 0;
      s[a0 + i] += (weich.run(band.run(white(r)), b.oben) * 0.4 * b.laut + tief.run(white(r), 160) * 0.5 * b.laut + korn * 0.05) * v ** 1.5 * kreis * Math.min(1, t / 0.01);
    }
    // A knock with a few partials: on the border, on the rim and in the cup
    const knock = (t0: number, laut: number, f: number, tau: number, hell: number) => {
      const o1 = new Osc("sine", 0), o2 = new Osc("sine", r()), o3 = new Osc("sine", r()), k = new Biquad("bandpass", 3000 + 1500 * r(), 2);
      const at0 = Math.round(t0 * RATE);
      for (let i = 0; i < 6 * tau * RATE && at0 + i < s.length; i++) {
        const t = i / RATE;
        s[at0 + i] += laut * (o1.next(f) * envelope(t, 0.0005, tau) + 0.45 * o2.next(f * 2.76) * envelope(t, 0.0003, tau * 0.6)
          + 0.25 * o3.next(f * 5.4) * envelope(t, 0.0003, tau * 0.35) + hell * k.run(white(r)) * envelope(t, 0.0002, 0.003));
      }
    };
    // Off the border: a dull knock, as loud as the ball is fast at that point
    for (let k = 0; k < p.bounces; k++) {
      const x = (k + 0.7 + 0.3 * r()) / (p.bounces + 1) * 0.85, v = 1 - (1 - vEnd) * x;
      knock(start + x * T, 0.55 * v, b.rand * (0.9 + 0.2 * r()), 0.03, 1.5);
    }
    if (fin === "in") {
      // Into the cup: a hollow knock as the ball hits the bottom, then ever shorter, softer bounces and a short rattle
      // as it settles
      let t = an + 0.04, laut = 0.75, dt = 0.085;
      for (let j = 0; j < 5; j++) { knock(t, laut, 1150 * (0.97 + 0.06 * r()), 0.05, 2); t += dt; dt *= 0.62; laut *= 0.55; }
      const rassel = new Biquad("bandpass", 2400, 1.5);
      for (let i = 0; i < 0.18 * RATE && Math.round(t * RATE) + i < s.length; i++) {
        const u = i / RATE;
        s[Math.round(t * RATE) + i] += rassel.run(white(r)) * 0.25 * envelope(u, 0.01, 0.05) * (1 + Math.sin(2 * Math.PI * 34 * u));
      }
    } else if (fin === "lip-out") {
      // Off the rim: a light tick on the cup edge
      knock(an, 0.5, 1150, 0.02, 1.5);
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
