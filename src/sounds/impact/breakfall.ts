import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 4;

// How the body meets the mat: arm slaps (how many, ms before the body), how much of the body lands, the legs after it,
// and whether a shoulder roll comes first
const FALL = {
  back: { slaps: [0, 4], body: 1, legs: 0.35, roll: false },
  side: { slaps: [-14], body: 1, legs: 0.5, roll: false },
  front: { slaps: [-10, -6], body: 0.45, legs: 0.6, roll: false },
  roll: { slaps: [-12], body: 0.8, legs: 0.55, roll: true },
} as const;

// The mat: where the slap rings, how long it rings, how dull the body sounds, the rustle of straw or a puff of air
const MAT = {
  tatami: { slapHz: 1900, slapTau: 0.011, crisp: 1, bodyTau: 0.05, straw: 0.25, puff: 0 },
  foam: { slapHz: 950, slapTau: 0.02, crisp: 0.15, bodyTau: 0.085, straw: 0, puff: 0.5 },
} as const;

export const breakfall = defineSound({
  id: "breakfall", category: "impact",
  title: { de: "Fallschule", en: "Breakfall" },
  description: {
    de: "Ein Wurf im Dojo: der Anzug raschelt im Fall, dann schlagen ein oder beide Arme flach auf die Matte, der Körper landet mit einem dumpfen Schlag und die Beine folgen; rückwärts, seitlich, nach vorn oder aus einer Rolle, auf Tatami oder einer weichen Turnmatte. Für Judo, Aikido, Ringen und Kampfspiele.",
    en: "A throw in the dojo: the jacket rustles in the fall, then one or both arms slap flat on the mat, the body lands with a dull thud and the legs follow; backwards, to the side, forwards or out of a roll, on tatami or a soft gym mat. For judo, aikido, wrestling and fighting games.",
  },
  params: {
    weight: { type: "number", min: 30, max: 120, step: 5, default: 75, label: { de: "Gewicht (kg)", en: "Weight (kg)" },
      describe: { de: "Wie schwer der Fallende ist: 30 kg ein Kind, 75 kg ein Erwachsener, 120 kg ein Schwergewicht. Schwerer heißt ein tieferer, lauterer Schlag des Körpers.", en: "How heavy the one who falls is: 30 kg a child, 75 kg an adult, 120 kg a heavyweight. Heavier means a deeper, louder thud of the body." } },
    fall: { type: "choice", options: ["back", "side", "front", "roll"], default: "side", label: { de: "Fall", en: "Fall" },
      labels: { back: { de: "rückwärts", en: "backwards" }, side: { de: "seitlich", en: "to the side" }, front: { de: "nach vorn", en: "forwards" }, roll: { de: "Rolle", en: "roll" } },
      describe: { de: "Wie gefallen wird: rückwärts (beide Arme schlagen zugleich, der Rücken landet), seitlich (ein Arm schlägt kurz vor dem Körper), nach vorn (die Unterarme fangen den Fall, der Körper landet leicht) oder aus einer Rolle über die Schulter (erst ein Rollen, dann der Schlag).", en: "How the fall goes: backwards (both arms slap at once, the back lands), to the side (one arm slaps just before the body), forwards (the forearms catch the fall, the body lands lightly) or out of a roll over the shoulder (a roll first, then the slap)." } },
    slap: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Abschlagen", en: "Slap" },
      describe: { de: "Wie kräftig die Arme auf die Matte schlagen: 0 gar nicht (nur der Körper landet), 0,7 ein sauberer Schlag im Training, 1 ein lauter Knall wie bei einem Wettkampfwurf.", en: "How hard the arms slap the mat: 0 not at all (only the body lands), 0.7 a clean slap in training, 1 a loud crack like a throw in a contest." } },
    mat: { type: "choice", options: ["tatami", "foam"], default: "tatami", label: { de: "Matte", en: "Mat" },
      labels: { tatami: { de: "Tatami", en: "tatami" }, foam: { de: "Turnmatte", en: "gym mat" } },
      describe: { de: "Worauf gefallen wird: Tatami (feste Matten mit einem hellen Klatschen und leisem Rascheln) oder eine weiche Turnmatte (dumpfer, mit einem Luftstoß aus dem Schaum).", en: "What the fall lands on: tatami (firm mats with a bright slap and a soft rustle) or a soft gym mat (duller, with a puff of air from the foam)." } },
    rustle: { type: "boolean", default: true, label: { de: "Anzug", en: "Jacket" },
      describe: { de: "Vor dem Aufprall ist das Rascheln des schweren Baumwollanzugs im Fall zu hören.", en: "Before the landing you hear the heavy cotton jacket rustle in the fall." } },
  },
  presets: {
    "judo-throw": { label: { de: "Judowurf", en: "Judo throw" }, values: { weight: 90, fall: "back", slap: 1 } },
    "aikido-roll": { label: { de: "Aikidorolle", en: "Aikido roll" }, values: { weight: 65, fall: "roll", slap: 0.5 } },
    "gym-mat": { label: { de: "Kinderturnen", en: "Gym class" }, values: { weight: 35, fall: "front", slap: 0.4, mat: "foam", rustle: false } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), f = FALL[p.fall as keyof typeof FALL], m = MAT[p.mat as keyof typeof MAT];
    const w = (p.weight - 30) / 90, start = 0.02, rollLen = f.roll ? 0.38 : 0, rustleLen = p.rustle ? 0.26 : 0;
    // The landing comes after the rustle and the roll; the first slap may lead it by up to 14 ms
    const hit = start + 0.015 + rustleLen + rollLen;
    const s = buffer(Math.min(MAX, hit + 0.2 + 4 * m.bodyTau));
    const add = (t0: number, len: number, g: (t: number) => number) => {
      const a = Math.round(t0 * RATE);
      for (let i = 0; i < len * RATE && a + i < s.length; i++) if (a + i >= 0) s[a + i] += g(i / RATE);
    };
    // The jacket in the fall: heavy cotton swishing, swelling towards the landing
    if (p.rustle) {
      const bp = new Biquad("bandpass", 2400, 0.7), lp = new LowPass();
      add(start, rustleLen + rollLen, (t) => {
        const x = t / (rustleLen + rollLen);
        return (bp.run(white(r)) * 0.5 + lp.run(white(r), 700) * 0.25) * 0.35 * x * x * Math.min(1, t / 0.03);
      });
      grains(s, r, { start, seconds: rustleLen + rollLen, count: 18, hz: 3200, q: 1.2, gain: 0.2, grain: 0.004, shape: "bell" });
    }
    // The roll over the shoulder: the back rolls along the mat, a low rumble with a bump as each part of the back lands
    if (f.roll) {
      const lp = new LowPass(), lp2 = new LowPass(), o = new Osc("sine", 0);
      add(hit - rollLen, rollLen, (t) => {
        const x = t / rollLen, bump = 0.55 + 0.45 * Math.abs(Math.sin(Math.PI * 3 * x));
        return (lp.run(white(r), 260) * 1.3 + lp2.run(white(r), 1400) * 0.15 + o.next(70 - 10 * w) * 0.18)
          * bump * (0.45 + 0.35 * w) * Math.min(1, t / 0.05) * Math.min(1, (rollLen - t) / 0.02 + 0.4);
      });
    }
    // An arm slap: the flat palm and forearm on the mat, a short bright crack with the skin's high snap
    const slap = (t0: number, a: number) => {
      const bp = new Biquad("bandpass", m.slapHz * (0.92 + 0.16 * r()), 0.9), hi = new Biquad("bandpass", 4200, 1.3), lp = new LowPass();
      add(t0, 0.12, (t) => a * (bp.run(white(r)) * envelope(t, 0.0004, m.slapTau) * 2.2
        + hi.run(white(r)) * envelope(t, 0.0002, 0.004) * 1.4 * m.crisp + lp.run(white(r), 500) * envelope(t, 0.001, 0.02) * 0.5));
    };
    if (p.slap > 0) for (const ms of f.slaps) slap(hit + ms / 1000, 0.3 + 0.7 * p.slap);
    // The body: a deep thud that drops in pitch, heavier bodies lower and louder, a dull mat thump around it
    const thud = (t0: number, a: number, hz: number) => {
      const o = new Osc("sine", 0), lp = new LowPass(), bp = new Biquad("bandpass", 380, 1);
      add(t0, 0.5, (t) => a * (o.next(hz * (1 + 0.5 * Math.exp(-t / 0.012))) * envelope(t, 0.002, m.bodyTau) * 0.9
        + lp.run(white(r), 450) * envelope(t, 0.002, m.bodyTau * 0.5) * 1.6 + bp.run(white(r)) * envelope(t, 0.001, 0.015) * 0.6));
    };
    const hz = 92 - 30 * w, body = f.body * (0.55 + 0.45 * w);
    thud(hit, body, hz);
    // The legs come down a moment later, lighter
    thud(hit + 0.07 + 0.02 * r(), f.legs * (0.5 + 0.3 * w), hz * 1.3);
    // Tatami: the straw inside settles with a faint rustle; foam: air pushed out of the mat
    if (m.straw > 0) grains(s, r, { start: hit, seconds: 0.12, count: 14, hz: 3000, q: 1, gain: m.straw * 0.3 * (0.4 + 0.6 * f.body), grain: 0.002, shape: "front" });
    if (m.puff > 0) {
      const bp = new Biquad("bandpass", 650, 0.8);
      add(hit + 0.005, 0.3, (t) => bp.run(white(r)) * envelope(t, 0.015, 0.06) * m.puff * (0.4 + 0.4 * w));
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
