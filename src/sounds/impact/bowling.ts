import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 4;

// The lane: how low the roll rumbles, how bright its surface hisses and how long the boards ring under the ball
const BAHN = {
  wood: { hz: 95, zisch: 900, tau: 0.09 },
  synthetic: { hz: 130, zisch: 1500, tau: 0.05 },
} as const;

export const bowling = defineSound({
  id: "bowling", category: "impact",
  title: { de: "Bowling", en: "Bowling" },
  description: {
    de: "Eine Bowlingkugel wird abgelegt, rollt grollend die Bahn hinunter und schlägt in die Pins: ein heller, hölzerner Krach, die Pins klappern gegeneinander, fallen aufs Deck und in die Grube. Mit null Pins rollt sie in die Rinne und plumpst hinten in den Schacht. Für Bowlingcenter, Kegelbahnen und Minispiele.",
    en: "A bowling ball is laid down, rumbles down the lane and smashes into the pins: a bright wooden crash, the pins clatter against each other, fall onto the deck and into the pit. With no pins it rolls into the gutter and drops into the pit at the back. For bowling alleys, skittle lanes and mini games.",
  },
  params: {
    roll: { type: "number", min: 0.3, max: 2.5, step: 0.05, default: 1.4, unit: "s", label: { de: "Rollzeit", en: "Roll" },
      describe: { de: "Wie lange die Kugel rollt, bevor sie die Pins trifft: 0,4 s nur das Ende der Bahn, 1,4 s ein ganzer Wurf über 18 m bei 13 m/s, 2,5 s ein langsamer Kinderwurf.", en: "How long the ball rolls before it hits the pins: 0.4 s only the end of the lane, 1.4 s a whole throw over 18 m at 13 m/s, 2.5 s a slow throw by a child." } },
    pins: { type: "integer", min: 0, max: 10, default: 10, label: { de: "Pins", en: "Pins" },
      describe: { de: "Wie viele Pins fallen: 10 ein Strike (ein voller Krach), 3 ein paar Pins für einen Spare, 1 ein einzelner, 0 eine Rinnenkugel ohne Pins.", en: "How many pins fall: 10 a strike (a full crash), 3 a few pins for a spare, 1 a single one, 0 a gutter ball that hits no pins." } },
    power: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Wucht", en: "Power" },
      describe: { de: "Wie hart die Kugel trifft: 0 sanft und dumpf (die Pins kippen eher), 0,6 üblich, 1 ein harter Wurf (heller Krach, die Pins fliegen weit und klappern länger).", en: "How hard the ball hits: 0 soft and dull (the pins rather topple), 0.6 usual, 1 a hard throw (a bright crash, the pins fly far and clatter longer)." } },
    lane: { type: "choice", options: ["wood", "synthetic"], default: "wood", label: { de: "Bahn", en: "Lane" },
      labels: { wood: { de: "Holz", en: "wood" }, synthetic: { de: "Kunststoff", en: "synthetic" } },
      describe: { de: "Worauf die Kugel rollt: eine Holzbahn grollt tief und hohl (um 95 Hz), eine Kunststoffbahn klingt härter und heller (um 130 Hz, mehr Zischen).", en: "What the ball rolls on: a wooden lane rumbles low and hollow (around 95 Hz), a synthetic lane sounds harder and brighter (around 130 Hz, more hiss)." } },
  },
  presets: {
    strike: { label: { de: "Strike", en: "Strike" }, values: { pins: 10, power: 0.8 } },
    spare: { label: { de: "Spare", en: "Spare" }, values: { roll: 1.2, pins: 3, power: 0.5 } },
    gutter: { label: { de: "Rinnenkugel", en: "Gutter ball" }, values: { roll: 1.8, pins: 0, power: 0.3 } },
    "kids-lane": { label: { de: "Kinderbahn", en: "Kids' lane" }, values: { roll: 2.4, pins: 6, power: 0.15, lane: "synthetic" } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), b = BAHN[p.lane as keyof typeof BAHN];
    const setz = 0.04, an = setz + p.roll, tail = p.pins > 0 ? 0.5 + 0.06 * p.pins + 0.35 * p.power : 0.45;
    const s = buffer(Math.min(MAX, an + tail));
    // Laid down: a short heavy thud as the ball lands on the lane
    const fall = new Osc("sine", 0);
    for (let i = 0; i < 0.25 * RATE; i++) { const t = i / RATE; s[i + Math.round(0.01 * RATE)] += fall.next(70 + 50 * Math.exp(-t / 0.02)) * envelope(t, 0.002, 0.05) * 0.8; }
    // The roll: low rumble of the boards under the ball, a faint hiss of its surface, and a soft bump at every turn
    // (the finger holes), 13 turns per second at a full throw; it fades a little as the ball rolls away and dies out
    // within 0.15 s after the hit as the ball drops into the pit
    const tief = new Biquad("lowpass", b.hz * 2, 1.2), tief2 = new LowPass(), zisch = new Biquad("bandpass", b.zisch, 1.5);
    const dreh = 6 + 7 * (1.4 / Math.max(0.6, p.roll)) ** 0.5, ph = new Osc("sine", r());
    const nRoll = Math.round((p.roll + 0.15) * RATE), a0 = Math.round(setz * RATE);
    for (let i = 0; i < nRoll; i++) {
      const t = i / RATE, x = Math.min(1, t / p.roll), weg = t > p.roll ? 1 - (t - p.roll) / 0.15 : 1;
      const huelle = Math.min(1, t / 0.05) * (1 - 0.35 * x) * weg * weg, bump = 1 + 0.35 * Math.max(0, ph.next(dreh)) ** 6;
      s[a0 + i] += (tief2.run(tief.run(white(r)), b.hz * 1.6) * 5 * bump + zisch.run(white(r)) * 0.05) * huelle;
    }
    const at = Math.round(an * RATE);
    if (p.pins === 0) {
      // Gutter: the ball drops off the lane end onto the pit cushion: a dull thump and a short rubbery bounce
      const plumps = new Osc("sine", 0), lp = new LowPass();
      for (let i = 0; i < 0.35 * RATE && at + i < s.length; i++) {
        const t = i / RATE, t2 = t - 0.16;
        s[at + i] += plumps.next(60) * (envelope(t, 0.004, 0.06) + 0.35 * envelope(t2, 0.004, 0.04)) * 0.9 + lp.run(white(r), 400) * envelope(t, 0.002, 0.03) * 0.6;
      }
      return s;
    }
    // One pin knock: a hollow maple pin rings with three partials around 0.8–1.2 kHz, plus a hard click on its coat
    const klopf = (t0: number, laut: number, f: number, tau: number) => {
      const o1 = new Osc("sine", r()), o2 = new Osc("sine", r()), o3 = new Osc("sine", r()), klick = new Biquad("bandpass", 3500 + 1500 * r(), 3);
      const at0 = Math.round(t0 * RATE);
      for (let i = 0; i < 6 * tau * RATE && at0 + i < s.length; i++) {
        const t = i / RATE, e = envelope(t, 0.0004, tau);
        s[at0 + i] += laut * (o1.next(f) * e + 0.5 * o2.next(f * 2.31) * envelope(t, 0.0004, tau * 0.6) + 0.25 * o3.next(f * 4.12) * envelope(t, 0.0004, tau * 0.4)
          + klick.run(white(r)) * envelope(t, 0.0002, 0.004) * 2.5);
      }
    };
    // The hit: the ball smashes into the head pin with a deep thud under a bright crack, and the pins that go down
    // together give a short wooden rattle (stronger the more pins fall)
    const wucht = 0.5 + 0.5 * p.power, stoss = new Osc("sine", 0), krach = new Biquad("bandpass", 1800 + 1200 * p.power, 0.8), rassel = new Biquad("bandpass", 1300, 0.9);
    for (let i = 0; i < 0.6 * RATE && at + i < s.length; i++) {
      const t = i / RATE;
      s[at + i] += (rassel.run(white(r)) * envelope(t, 0.003, 0.08 + 0.08 * p.power) * 0.9 * (p.pins / 10) + stoss.next(110) * envelope(t, 0.001, 0.05) * 0.9 + krach.run(white(r)) * envelope(t, 0.0005, 0.02 + 0.02 * p.power) * 3) * wucht;
    }
    // The pins: each falling pin knocks into others, then onto the deck and into the pit; harder throws spread them
    // longer, and the knocks thin out and soften towards the end
    const spanne = 0.35 + 0.035 * p.pins + 0.35 * p.power;
    for (let k = 0; k < p.pins; k++) {
      const stoesse = 2 + Math.round(2 * r() + 2 * p.power);
      let t = an + 0.005 + 0.06 * r() * (k / p.pins), laut = (0.7 + 0.3 * r()) * wucht;
      for (let j = 0; j < stoesse; j++) {
        if (t > s.length / RATE - 0.08) break;
        klopf(t, laut, 780 + 420 * r(), 0.025 + 0.03 * r());
        t += (spanne / stoesse) * (0.4 + 1.2 * r()); laut *= 0.6;
      }
      // Onto the deck: a low wooden knock
      if (t < s.length / RATE - 0.1) klopf(t, laut * 1.4, 320 + 140 * r(), 0.03);
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
