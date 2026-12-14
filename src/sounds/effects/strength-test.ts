import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The partials of the brass bell at the top of the tower as ratios of its main tone, with their strengths
const GLOCKE = [{ k: 1, amp: 1 }, { k: 2.32, amp: 0.5 }, { k: 4.25, amp: 0.3 }, { k: 6.63, amp: 0.15 }] as const;
/** The budget of the effects category (tests/core/sounds.test.ts). */
const MAX = 2.5;
const G = 9.81;

export const strengthTest = defineSound({
  id: "strength-test", category: "effects",
  title: { de: "Hau den Lukas", en: "Strength test" },
  description: {
    de: "Hau den Lukas auf dem Jahrmarkt: der Hammer kracht auf das Schlagpolster, der Klotz saust scheppernd an der Schiene hoch und schlägt oben die Glocke an, oder er bleibt vorher stehen und rutscht zurück, bis er unten aufschlägt. Für Jahrmärkte, Volksfeste und Kraftspiele.",
    en: "The strength tester at the fair: the mallet slams onto the pad, the puck rattles up the rail and strikes the bell at the top, or it stops short and slides back down until it knocks on the base. For fairgrounds, funfairs and strength games.",
  },
  params: {
    height: { type: "number", min: 3, max: 6, step: 0.1, default: 4.5, unit: "m", label: { de: "Turmhöhe", en: "Tower height" },
      describe: { de: "Wie hoch der Turm bis zur Glocke ist; der Klotz braucht dafür länger: 3 m ein kleiner Turm, 4,5 m üblich auf dem Jahrmarkt, 6 m ein Riesenturm.", en: "How tall the tower is up to the bell; the puck takes longer: 3 m a small tower, 4.5 m usual at a fair, 6 m a giant tower." } },
    ring: { type: "boolean", default: true, label: { de: "Glocke", en: "Bell" },
      describe: { de: "An: der Schlag war stark genug und der Klotz schlägt die Glocke an. Aus: er bleibt auf der Höhe stehen, die „Kraft“ angibt, und rutscht zurück.", en: "On: the blow was strong enough and the puck rings the bell. Off: it stops at the height set by strength and slides back down." } },
    strength: { type: "number", min: 0.2, max: 0.95, step: 0.05, default: 0.6, label: { de: "Kraft", en: "Strength" },
      describe: { de: "Nur ohne Glocke: welchen Teil der Turmhöhe der Klotz schafft: 0,2 ein schwacher Schlag, 0,6 gut halb hoch, 0,95 knapp unter der Glocke.", en: "Only without the bell: what share of the tower the puck climbs: 0.2 a weak blow, 0.6 a bit over halfway, 0.95 just short of the bell." } },
    bell: { type: "number", min: 500, max: 1500, step: 1, default: 950, unit: "Hz", label: { de: "Glockenton", en: "Bell pitch" },
      describe: { de: "Der Ton der Glocke oben: 600 Hz eine große Glocke, 950 Hz üblich, 1400 Hz eine kleine helle.", en: "The tone of the bell at the top: 600 Hz a big bell, 950 Hz usual, 1400 Hz a small bright one." } },
    ringOut: { type: "number", min: 0.4, max: 1.4, step: 0.05, default: 1, unit: "s", label: { de: "Nachklang", en: "Ring-out" },
      describe: { de: "Wie lange die Glocke nachklingt (bis 60 dB leiser): 0,4 s kurz und trocken, 1 s üblich, 1,4 s lang.", en: "How long the bell rings on (until 60 dB quieter): 0.4 s short and dry, 1 s usual, 1.4 s long." } },
  },
  presets: {
    winner: { label: { de: "Gewonnen", en: "Winner" }, values: { ring: true } },
    "almost-there": { label: { de: "Fast geschafft", en: "Almost there" }, values: { ring: false, strength: 0.9 } },
    weakling: { label: { de: "Schwacher Schlag", en: "Weak blow" }, values: { ring: false, strength: 0.25 } },
    "giant-tower": { label: { de: "Riesenturm", en: "Giant tower" }, values: { height: 6, ring: true, bell: 620, ringOut: 1.4 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    // The flight of the puck: thrown up by the lever, slowed by gravity; with the bell it still has speed at the top
    const ziel = p.ring ? p.height : p.height * p.strength, v0 = Math.sqrt(2 * G * ziel) * (p.ring ? 1.18 : 1);
    const vOben = p.ring ? Math.sqrt(Math.max(0, v0 * v0 - 2 * G * ziel)) : 0;
    const start = 0.02, oben = start + (v0 - vOben) / G, pause = p.ring ? 0.03 : 0.08;
    const fall = Math.sqrt((2 * ziel) / G), unten = oben + pause + fall;
    const s = buffer(Math.min(MAX, Math.max(unten + 0.22, p.ring ? oben + p.ringOut + 0.05 : 0))), n = s.length;
    // speed of the puck along the rail (m/s) at time t, 0 before the blow and after it lands
    const tempo = (t: number) => t < start || t > unten ? 0
      : t < oben ? v0 - G * (t - start) : t < oben + pause ? 0 : G * (t - oben - pause);

    // The mallet slams onto the pad: a deep thud, the knock of the wood and the lever clanking
    for (const [f, a, tau] of [[70, 1, 0.07], [180, 0.5, 0.03], [1250, 0.18, 0.02]] as const) {
      const o = new Osc("sine", r());
      for (let i = 0; i < 0.3 * RATE; i++) s[i] += o.next(f * (1 - 0.25 * Math.min(1, i / RATE / 0.08))) * envelope(i / RATE, 0.0008, tau) * a;
    }
    const holz = new Biquad("bandpass", 700, 1.1);
    for (let i = 0; i < 0.05 * RATE; i++) s[i] += holz.run(white(r)) * envelope(i / RATE, 0.0003, 0.008) * 1.2;

    // The rail: the puck scrapes and rattles on its guide wire, brighter and louder the faster it runs
    const schaben = new Biquad("bandpass", 900, 2.2), klapper = new Osc("square", r()), vMax = v0;
    for (let i = Math.round(start * RATE); i < n; i++) {
      const t = i / RATE, v = tempo(t) / vMax;
      if (t > unten) break;
      if (v <= 0) continue;
      schaben.set(500 + 1700 * v, 2.2);
      const rassel = 0.55 + 0.45 * klapper.next(22 + 38 * v);
      s[i] += schaben.run(white(r)) * Math.pow(v, 0.8) * rassel * 0.9;
    }

    // The top: the puck strikes the bell, which rings out over the fall
    if (p.ring) {
      const at = Math.round(oben * RATE), schlag = Math.min(1, 0.5 + vOben / 6);
      for (const { k, amp } of GLOCKE) {
        const f = p.bell * k * (1 + (r() * 2 - 1) * 0.004), tau = p.ringOut / 6.9 / Math.sqrt(k), o = new Osc("sine", r());
        if (f > 15000) continue;
        for (let i = 0; at + i < n; i++) s[at + i] += o.next(f) * envelope(i / RATE, 0.0004, tau) * amp * schlag * 0.55;
      }
      const tick = new Biquad("highpass", 4000, 0.7);
      for (let i = 0; i < 0.004 * RATE && at + i < n; i++) s[at + i] += tick.run(white(r)) * Math.exp(-i / 30) * 0.5;
    }

    // The bottom: the falling puck knocks onto its base, wood on iron
    const landung = Math.round(unten * RATE), aufprall = Math.min(1, 0.4 + Math.sqrt(ziel) / 3.5);
    if (landung < n) {
      for (const [f, a, tau] of [[220, 0.6, 0.03], [1600, 0.25, 0.012]] as const) {
        const o = new Osc("sine", r());
        for (let i = 0; landung + i < n && i < 0.15 * RATE; i++) s[landung + i] += o.next(f) * envelope(i / RATE, 0.0005, tau) * a * aufprall;
      }
      const klack = new Biquad("bandpass", 2600, 1.4);
      for (let i = 0; landung + i < n && i < 0.03 * RATE; i++) s[landung + i] += klack.run(white(r)) * envelope(i / RATE, 0.0003, 0.004) * 1.4 * aufprall;
    }
    return s;
  },
});
