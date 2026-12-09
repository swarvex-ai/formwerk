import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 4;

// The court: the tone of a bounce, how long it rings, how dull it is (top cut), how much it scuffs and how loud it is
const PLATZ = {
  hard: { hz: 330, tau: 0.012, oben: 6000, schleif: 0, laut: 1 },
  clay: { hz: 240, tau: 0.009, oben: 2600, schleif: 1, laut: 0.8 },
  grass: { hz: 180, tau: 0.007, oben: 1200, schleif: 0, laut: 0.55 },
} as const;

export const tennisRally = defineSound({
  id: "tennis-rally", category: "impact",
  title: { de: "Tennisballwechsel", en: "Tennis rally" },
  description: {
    de: "Ein kurzer Ballwechsel beim Tennis: das hohle Plopp des Balls auf der Bespannung, der Aufprall auf Hartplatz, Sand oder Rasen, Schläge abwechselnd von nah und vom anderen Ende des Platzes, am Ende springt der Ball aus oder landet im Netz. Für Tennis- und Sportspiele, Parks und Vereinsanlagen.",
    en: "A short tennis rally: the hollow pock of the ball on the strings, the bounce on a hard court, clay or grass, shots in turn from near and from the far end of the court, and at the end the ball bounces away or goes into the net. For tennis and sports games, parks and club grounds.",
  },
  params: {
    shots: { type: "integer", min: 1, max: 4, default: 3, label: { de: "Schläge", en: "Shots" },
      describe: { de: "Wie viele Schläge der Ballwechsel hat: 1 ein einzelner Aufschlag, 3 ein kurzer Ballwechsel, 4 hin und her zweimal.", en: "How many shots the rally has: 1 a single serve, 3 a short rally, 4 back and forth twice." } },
    pace: { type: "number", min: 0.6, max: 1, step: 0.05, default: 0.85, unit: "s", label: { de: "Takt", en: "Pace" },
      describe: { de: "Zeit von Schlag zu Schlag: 0,6 s ein schneller Wechsel am Netz, 0,85 s üblich von der Grundlinie, 1 s ein gemütliches Einspielen. Bei vier Schlägen wird es gekürzt, damit alles in 4 s passt.", en: "Time from shot to shot: 0.6 s a quick exchange at the net, 0.85 s usual from the baseline, 1 s an easy warm-up. With four shots it is shortened so that everything fits into 4 s." } },
    surface: { type: "choice", options: ["hard", "clay", "grass"], default: "hard", label: { de: "Belag", en: "Surface" },
      labels: { hard: { de: "Hartplatz", en: "hard court" }, clay: { de: "Sand", en: "clay" }, grass: { de: "Rasen", en: "grass" } },
      describe: { de: "Worauf der Ball springt: Hartplatz (ein heller, klarer Aufprall), Sand (dumpfer, mit einem kurzen Rutschen) oder Rasen (ein leises, weiches Tupfen).", en: "What the ball bounces on: a hard court (a bright, clear bounce), clay (duller, with a short slide) or grass (a quiet, soft thud)." } },
    power: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Wucht", en: "Power" },
      describe: { de: "Wie hart geschlagen wird: 0 ein lockerer Schlag mit einem weichen Plopp, 0,5 ein normaler Grundlinienschlag, 1 ein harter Aufschlag mit einem scharfen Knall.", en: "How hard the shots are: 0 an easy stroke with a soft pock, 0.5 a normal baseline shot, 1 a hard serve with a sharp crack." } },
    finish: { type: "choice", options: ["bounce", "net"], default: "bounce", label: { de: "Ende", en: "Finish" },
      labels: { bounce: { de: "springt aus", en: "bounces away" }, net: { de: "ins Netz", en: "into the net" } },
      describe: { de: "Wie der letzte Ball endet: er springt noch zweimal kleiner auf und rollt aus, oder er landet dumpf raschelnd im Netz.", en: "How the last ball ends: it bounces twice more, ever lower, and rolls out, or it lands with a dull rustle in the net." } },
  },
  presets: {
    serve: { label: { de: "Aufschlag", en: "Serve" }, values: { shots: 1, power: 1 } },
    baseline: { label: { de: "Grundlinie", en: "Baseline" }, values: { shots: 4, power: 0.65 } },
    "clay-court": { label: { de: "Sandplatz", en: "Clay court" }, values: { surface: "clay", power: 0.4 } },
    "net-cord": { label: { de: "Netzball", en: "Into the net" }, values: { shots: 2, pace: 0.7, power: 0.7, surface: "grass", finish: "net" } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), c = PLATZ[p.surface as keyof typeof PLATZ], netz = p.finish === "net";
    const start = 0.02, tail = netz ? 0.5 : 0.75;
    // Shot to shot, shortened so that the last bounce and the tail still fit into the length budget
    const gap = Math.min(p.pace, (MAX - 0.1 - start - tail) / Math.max(1, p.shots - 0.45));
    const s = buffer(Math.min(MAX, start + (p.shots - 1) * gap + 0.55 * gap + tail));
    // Everything at the far end of the court comes in quieter and duller
    const fern = (far: boolean) => ({ laut: far ? 0.45 : 1, oben: far ? 2200 : 12000 });
    const ton = (t0: number, dauer: number, far: boolean, f: (t: number) => number) => {
      const at0 = Math.round(t0 * RATE), lp = new LowPass(), d = fern(far);
      for (let i = 0; i < dauer * RATE && at0 + i < s.length; i++) s[at0 + i] += lp.run(f(i / RATE), d.oben) * d.laut;
    };
    // A shot: the hollow pock of the ball on the strings (a short resonance near 1 kHz, higher the harder), a brief ring
    // of the string bed and a bright burst of noise
    const schlag = (t0: number, far: boolean) => {
      const pock = new Osc("sine", 0), saite = new Osc("sine", r()), bp = new Biquad("bandpass", 1500 + 1500 * p.power, 1.4);
      const fp = 900 + 350 * p.power + 60 * r(), fs = 520 + 40 * r();
      ton(t0, 0.09, far, (t) => pock.next(fp * (1 - 0.15 * Math.min(1, t / 0.01))) * envelope(t, 0.0004, 0.006 - 0.002 * p.power)
        + 0.25 * saite.next(fs) * envelope(t, 0.001, 0.014) + (0.8 + 0.8 * p.power) * bp.run(white(r)) * envelope(t, 0.0002, 0.0025));
    };
    // A bounce on the court: a dull knock in the court's tone, as loud as the court and the shot, clay adds a short slide
    const aufprall = (t0: number, far: boolean, laut: number) => {
      const o = new Osc("sine", 0), k = new Biquad("bandpass", 1100, 1), lp = new LowPass(), sl = new Biquad("bandpass", 1800, 0.7);
      ton(t0, 0.12, far, (t) => laut * c.laut * (lp.run(o.next(c.hz) * envelope(t, 0.0006, c.tau) + 0.6 * k.run(white(r)) * envelope(t, 0.0003, 0.003), c.oben)
        + c.schleif * 0.25 * sl.run(white(r)) * envelope(t, 0.004, 0.025)));
    };
    // The rally: the near player hits first, then the far one; each ball bounces on the receiver's side
    let t = start;
    for (let k = 0; k < p.shots; k++, t += gap) {
      const far = k % 2 === 1, last = k === p.shots - 1;
      schlag(t, far);
      if (last && netz) continue;
      aufprall(t + 0.55 * gap * (0.95 + 0.1 * r()), !far, 0.45 + 0.25 * p.power);
    }
    t -= gap;
    if (netz) {
      // Into the net: a soft thump in the middle of the court and the mesh rustling as it settles
      const o = new Osc("sine", 0), ra = new Biquad("bandpass", 3200, 0.9);
      ton(t + 0.3 * gap, 0.35, false, (u) => 0.35 * o.next(150) * envelope(u, 0.004, 0.03) + 0.15 * ra.run(white(r)) * envelope(u, 0.01, 0.07));
    } else {
      // The last ball bounces twice more, ever lower and closer together, then rolls out
      const far = (p.shots - 1) % 2 === 0;
      let b = t + 0.55 * gap, dt = 0.32, laut = 0.3;
      for (let j = 0; j < 2; j++) { b += dt; aufprall(b, far, laut); dt *= 0.6; laut *= 0.5; }
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
