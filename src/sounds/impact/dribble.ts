import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the impact category (tests/core/sounds.test.ts). */
const MAX = 4;

// The floor: the boom of the boards under the ball, how long it rings, how gritty the bounce is, how loud the slap
const BODEN = {
  hardwood: { hz: 78, tau: 0.05, boom: 0.9, grit: 0, slap: 1 },
  asphalt: { hz: 0, tau: 0, boom: 0, grit: 1, slap: 0.75 },
} as const;

export const dribble = defineSound({
  id: "dribble", category: "impact",
  title: { de: "Dribbeln", en: "Dribble" },
  description: {
    de: "Ein Basketball wird gedribbelt: das hohle, klingende Pong des prallen Balls auf dem Boden im gleichmäßigen Takt, leise Klatscher in der Hand, auf dem Hallenparkett mit Quietschen der Schuhsohlen und Hall, auf dem Asphalt eines Freiplatzes trockener. Am Ende wird der Ball gefangen oder springt aus. Für Sport- und Schulspiele, Turnhallen und Hinterhöfe.",
    en: "A basketball being dribbled: the hollow, ringing pong of the hard ball on the floor in a steady beat, soft pats in the hand, on the parquet of a sports hall with squeaking soles and echo, drier on the asphalt of an outdoor court. At the end the ball is caught or bounces away. For sports and school games, gyms and backyards.",
  },
  params: {
    bounces: { type: "integer", min: 2, max: 10, default: 5, label: { de: "Aufpralle", en: "Bounces" },
      describe: { de: "Wie oft der Ball auf den Boden geprellt wird: 2 ein kurzes Antippen, 5 ein Dribbling über das halbe Feld, 10 ein langes Dribbeln auf der Stelle.", en: "How often the ball is bounced on the floor: 2 a quick touch, 5 a dribble across half the court, 10 a long dribble on the spot." } },
    pace: { type: "number", min: 0.3, max: 0.8, step: 0.05, default: 0.5, unit: "s", label: { de: "Takt", en: "Pace" },
      describe: { de: "Zeit von Aufprall zu Aufprall: 0,3 s ein schnelles, tiefes Dribbling, 0,5 s üblich im Laufen, 0,8 s ein hohes, langsames Prellen. Bei vielen Aufprallen wird es gekürzt, damit alles in 4 s passt.", en: "Time from bounce to bounce: 0.3 s a quick, low dribble, 0.5 s usual on the run, 0.8 s a high, slow bounce. With many bounces it is shortened so that everything fits into 4 s." } },
    floor: { type: "choice", options: ["hardwood", "asphalt"], default: "hardwood", label: { de: "Boden", en: "Floor" },
      labels: { hardwood: { de: "Hallenparkett", en: "hall parquet" }, asphalt: { de: "Asphalt", en: "asphalt" } },
      describe: { de: "Worauf der Ball springt: Parkett in einer Halle (mit einem tiefen Dröhnen der Dielen) oder Asphalt draußen (trocken, mit einem leisen Kratzen).", en: "What the ball bounces on: parquet in a hall (with a deep boom of the boards) or asphalt outside (dry, with a faint scratch)." } },
    pressure: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Luftdruck", en: "Pressure" },
      describe: { de: "Wie prall der Ball aufgepumpt ist: 0 halb platt (ein dumpfes Plopp ohne Klang), 0,7 ein normaler Spielball, 1 sehr prall (ein heller, lang klingender Ton).", en: "How hard the ball is pumped up: 0 half flat (a dull plop without ring), 0.7 a normal game ball, 1 very hard (a bright, long ringing tone)." } },
    room: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Hall", en: "Echo" },
      describe: { de: "Wie stark der Raum nachhallt: 0 trocken wie im Freien, 0,6 eine Turnhalle, 1 eine große, leere Sporthalle.", en: "How much the room echoes: 0 dry as outdoors, 0.6 a school gym, 1 a big, empty sports hall." } },
    finish: { type: "choice", options: ["catch", "drop"], default: "catch", label: { de: "Ende", en: "Finish" },
      labels: { catch: { de: "gefangen", en: "caught" }, drop: { de: "springt aus", en: "bounces away" } },
      describe: { de: "Wie das Dribbling endet: der Ball wird mit beiden Händen gefangen (ein Klatschen), oder er wird losgelassen und springt immer niedriger und schneller aus.", en: "How the dribble ends: the ball is caught with both hands (a slap), or it is let go and bounces ever lower and faster until it rests." } },
    squeak: { type: "boolean", default: true, label: { de: "Quietschen", en: "Squeaks" },
      describe: { de: "Ob dazwischen Schuhsohlen auf dem Parkett quietschen (zwei kurze Quietscher); auf Asphalt quietscht nichts.", en: "Whether soles squeak on the parquet in between (two short squeaks); nothing squeaks on asphalt." } },
  },
  presets: {
    gym: { label: { de: "Turnhalle", en: "Gym" }, values: { bounces: 5, floor: "hardwood", room: 0.6 } },
    streetball: { label: { de: "Freiplatz", en: "Streetball" }, values: { bounces: 6, pace: 0.4, floor: "asphalt", room: 0.1, squeak: false } },
    "fast-break": { label: { de: "Schneller Angriff", en: "Fast break" }, values: { bounces: 8, pace: 0.3, pressure: 0.85, room: 0.8 } },
    "flat-ball": { label: { de: "Platter Ball", en: "Flat ball" }, values: { bounces: 3, pace: 0.65, pressure: 0.1, finish: "drop", squeak: false } },
    "free-throw": { label: { de: "Freiwurf", en: "Free throw" }, values: { bounces: 3, pace: 0.7, room: 1, squeak: false } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), b = BODEN[p.floor as keyof typeof BODEN], drop = p.finish === "drop", start = 0.03;
    // The dropped ball keeps 72 % of its speed at every bounce: six more bounces, each gap 0.72 of the one before
    const E = 0.72, NACH = 6, k = drop ? 0.9 * (1 - E ** NACH) / (1 - E) : 0.5;
    const hall = 0.3 + 0.6 * p.room;
    // Bounces closer together where the ending and the echo would not fit into the budget otherwise
    const pace = Math.min(p.pace, (MAX - 0.05 - start - 0.15 - hall) / (p.bounces - 1 + k));
    const s = buffer(start + (p.bounces - 1 + k) * pace + 0.15 + hall);

    const add = (t0: number, dauer: number, f: (t: number) => number) => {
      const i0 = Math.round(t0 * RATE);
      for (let i = 0; i < dauer * RATE && i0 + i < s.length; i++) s[i0 + i] += f(i / RATE);
    };
    // A bounce: the rubber slaps the floor (a short bright burst), the air inside the ball rings near 950 Hz with its
    // second mode above (longer and brighter the harder it is pumped), the shell thumps, and the floor booms or grits
    const aufprall = (t0: number, laut: number) => {
      const ring = 950 * (0.97 + 0.06 * p.pressure) * (0.99 + 0.02 * r()), tau = 0.012 + 0.07 * p.pressure ** 1.5;
      const o1 = new Osc("sine", r()), o2 = new Osc("sine", r()), schale = new Osc("sine", 0), boom = new Osc("sine", 0);
      const slap = new Biquad("bandpass", 1600 + 1400 * p.pressure, 1.1), grit = new Biquad("bandpass", 4200, 0.8), lp = new LowPass();
      add(t0, 0.4, (t) => laut * (
        (0.5 + 0.5 * p.pressure) * (o1.next(ring) * envelope(t, 0.0008, tau) + 0.35 * o2.next(ring * 1.59) * envelope(t, 0.0008, tau * 0.6))
        + (1.1 - 0.4 * p.pressure) * lp.run(schale.next(170 + 60 * p.pressure) * envelope(t, 0.0006, 0.018 - 0.006 * p.pressure), 1200)
        + 1.2 * b.slap * slap.run(white(r)) * envelope(t, 0.0002, 0.0025)
        + (b.boom > 0 ? b.boom * boom.next(b.hz) * envelope(t, 0.002, b.tau) : 0)
        + 0.35 * b.grit * grit.run(white(r)) * envelope(t, 0.0005, 0.012)));
    };
    // A pat of the hand on the rising ball: a soft, low smack
    const klaps = (t0: number, laut: number, tau: number) => {
      const bp = new Biquad("bandpass", 1100, 0.9), o = new Osc("sine", 0);
      add(t0, 0.12, (t) => laut * (bp.run(white(r)) * envelope(t, 0.0006, tau) + 0.5 * o.next(130) * envelope(t, 0.001, 0.012)));
    };

    let t = start;
    for (let n = 0; n < p.bounces; n++, t += pace) {
      aufprall(t + (n > 0 ? (r() * 2 - 1) * 0.01 * pace : 0), n === 0 ? 1 : 0.85 + 0.15 * r());
      if (n < p.bounces - 1 || !drop) klaps(t + 0.5 * pace * (0.95 + 0.1 * r()), n < p.bounces - 1 ? 0.22 : 0.9, n < p.bounces - 1 ? 0.004 : 0.008);
    }
    if (drop) {
      // Let go: ever lower, ever closer bounces until the ball rests
      let b0 = t - pace, dt = 0.9 * pace, laut = 0.8;
      for (let j = 0; j < NACH; j++) { b0 += dt; aufprall(b0, laut); dt *= E; laut *= E; }
    }
    // Squeaks of soles on the parquet, from their own stream so that switching them on moves nothing else
    if (p.squeak && b.boom > 0) {
      const q = rng(seed + 1), ende = start + (p.bounces - 1) * pace;
      for (let j = 0; j < 2; j++) {
        const t0 = start + (0.2 + 0.6 * ((j + q()) / 2)) * Math.max(pace, ende - start), f0 = 1700 + 900 * q(), d = 0.06 + 0.06 * q();
        const o = new Osc("square", 0), bp = new Biquad("bandpass", 2 * f0, 2), vib = new Osc("sine", q());
        add(t0, d, (u) => 0.14 * Math.sin((Math.PI * u) / d) ** 2 * bp.run(o.next(f0 * (1 + 0.12 * u / d) + 60 * vib.next(38))));
      }
    }

    // The hall: two damped echoes feeding back on themselves, nothing when outdoors
    if (p.room > 0) {
      const g = 0.2 + 0.4 * p.room, d1 = Math.round((0.061 + 0.04 * p.room) * RATE), d2 = Math.round((0.089 + 0.055 * p.room) * RATE);
      const y = Float32Array.from(s), l1 = new LowPass(), l2 = new LowPass();
      for (let i = 0; i < s.length; i++) {
        const e = (i >= d1 ? l1.run(y[i - d1], 3000) : 0) * g + (i >= d2 ? l2.run(y[i - d2], 2400) : 0) * g * 0.8;
        y[i] = s[i] + 0.5 * e;
        s[i] += e;
      }
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
