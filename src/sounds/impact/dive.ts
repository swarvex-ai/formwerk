import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the impact category (tests/core/sounds.test.ts). */
const MAX = 4;

// How the diver meets the water: the hit (band, length, crack), the deep plunge, the spray and the air dragged down
const EINTRITT = {
  clean: { hz: 2600, tau: 0.05, crack: 0.2, plunge: 0.35, spray: 0.25, bubbles: 0.6, rip: 1 },
  cannonball: { hz: 700, tau: 0.16, crack: 0.3, plunge: 1, spray: 1, bubbles: 1, rip: 0 },
  "belly-flop": { hz: 1500, tau: 0.035, crack: 1, plunge: 0.25, spray: 0.7, bubbles: 0.25, rip: 0 },
} as const;

export const dive = defineSound({
  id: "dive", category: "impact",
  title: { de: "Kopfsprung", en: "Dive" },
  description: {
    de: "Ein Sprung vom Sprungbrett: die Schritte auf dem Brett, das dumpfe Federn und Klappern des Bretts beim Absprung, die Stille im Flug und das Eintauchen ins Becken, glatt, als Arschbombe oder als Bauchklatscher, mit Spritzern, Luftblasen und dem Hall einer Schwimmhalle. Für Schwimmbäder, Badeseen und Sportspiele.",
    en: "A jump from a diving board: the steps on the board, the dull spring and rattle of the board at the take-off, the silence in flight and the entry into the pool, clean, as a cannonball or as a belly flop, with spray, bubbles and the echo of an indoor pool. For swimming pools, lakes and sports games.",
  },
  params: {
    height: { type: "number", min: 1, max: 5, step: 0.5, default: 3, unit: "m", label: { de: "Höhe", en: "Height" },
      describe: { de: "Wie hoch über dem Wasser abgesprungen wird: 1 m das niedrige Brett, 3 m das hohe Brett, 5 m ein Turm. Höher heißt länger in der Luft und ein lauteres Eintauchen.", en: "How high above the water the dive starts: 1 m the low board, 3 m the high board, 5 m a platform. Higher means longer in the air and a louder entry." } },
    spring: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Federung", en: "Spring" },
      describe: { de: "Wie stark das Brett beim Absprung federt und klappert: 0 ein fester Turm aus Beton (nur ein Schritt), 0,6 ein übliches Sprungbrett, 1 ein altes Brett, das lange nachschwingt.", en: "How much the board springs and rattles at the take-off: 0 a firm concrete platform (only a step), 0.6 a usual springboard, 1 an old board that keeps swinging." } },
    entry: { type: "choice", options: ["clean", "cannonball", "belly-flop"], default: "clean", label: { de: "Eintauchen", en: "Entry" },
      labels: { clean: { de: "glatt", en: "clean" }, cannonball: { de: "Arschbombe", en: "cannonball" }, "belly-flop": { de: "Bauchklatscher", en: "belly flop" } },
      describe: { de: "Wie der Springer ins Wasser kommt: glatt mit den Händen voran (ein kurzes Reißen, wenig Spritzer), als Arschbombe (ein tiefer Plumps und eine große Fontäne) oder flach auf dem Bauch (ein harter Klatsch).", en: "How the diver meets the water: clean, hands first (a short rip, little spray), as a cannonball (a deep plunge and a big fountain) or flat on the belly (a hard slap)." } },
    hurdle: { type: "boolean", default: true, label: { de: "Anlauf", en: "Run-up" },
      describe: { de: "Ob vor dem Absprung zwei Schritte über das Brett zu hören sind; ohne springt der Springer aus dem Stand.", en: "Whether two steps along the board come before the take-off; without, the diver jumps from standing." } },
    room: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Hall", en: "Echo" },
      describe: { de: "Wie stark der Raum nachhallt: 0 ein Freibad oder ein See, 0,5 ein Hallenbad, 1 eine große, gekachelte Schwimmhalle.", en: "How much the room echoes: 0 an outdoor pool or a lake, 0.5 an indoor pool, 1 a big, tiled swimming hall." } },
  },
  presets: {
    springboard: { label: { de: "Sprungbrett", en: "Springboard" }, values: { height: 3, spring: 0.6, entry: "clean" } },
    cannonball: { label: { de: "Arschbombe", en: "Cannonball" }, values: { height: 1, spring: 0.8, entry: "cannonball", room: 0.7 } },
    "belly-flop": { label: { de: "Bauchklatscher", en: "Belly flop" }, values: { height: 3, spring: 0.5, entry: "belly-flop", hurdle: false } },
    platform: { label: { de: "Sprungturm", en: "Platform" }, values: { height: 5, spring: 0, entry: "clean", hurdle: false, room: 0.8 } },
    lake: { label: { de: "Badesee", en: "Lake" }, values: { height: 1, spring: 0.9, entry: "cannonball", room: 0 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), e = EINTRITT[p.entry as keyof typeof EINTRITT], start = 0.03;
    // Up off the board for about 0.35 s, then the fall from the board plus the lift
    const flug = 0.35 + Math.sqrt((2 * (p.height + 0.6)) / 9.81), wucht = 0.55 + 0.45 * ((p.height - 1) / 4);
    const absprung = start + (p.hurdle ? 0.62 : 0), eintritt = absprung + flug, nach = 1.0, hall = 0.2 + 0.5 * p.room;
    const s = buffer(Math.min(MAX - 0.02, eintritt + nach + hall));

    const add = (t0: number, dauer: number, f: (t: number) => number) => {
      const i0 = Math.round(t0 * RATE);
      for (let i = 0; i < dauer * RATE && i0 + i < s.length; i++) s[i0 + i] += f(i / RATE);
    };
    // A foot on the board: a soft thud of the sole and the boards' low knock; `last` is how hard it presses
    const schritt = (t0: number, last: number) => {
      const lp = new LowPass(), o = new Osc("sine", 0), bp = new Biquad("bandpass", 900, 0.9);
      add(t0, 0.15, (t) => 0.55 * last * (1.6 * lp.run(white(r), 300) * envelope(t, 0.003, 0.025) + 0.7 * o.next(85) * envelope(t, 0.004, 0.04)
        + 0.25 * bp.run(white(r)) * envelope(t, 0.001, 0.008)));
    };
    // The board after the press: it swings at a few hertz, hums low while it does, and its end clacks on the roller
    // once per swing, the springier the longer
    const brett = (t0: number, last: number) => {
      if (p.spring <= 0) return;
      const fb = 9 - 4 * p.spring, tau = 0.05 + 0.25 * p.spring, ton = 105 + 30 * (1 - p.spring);
      const o1 = new Osc("sine", 0), o2 = new Osc("sine", 0), lp = new LowPass();
      add(t0, tau * 4, (t) => last * p.spring * envelope(t, 0.01, tau) * Math.abs(Math.sin(Math.PI * fb * t))
        * lp.run(o1.next(ton) + 0.45 * o2.next(ton * 2.76), 900) * 0.45);
      for (let k = 1; k * 0.5 / fb < tau * 3.5; k += 2) {
        const at = t0 + (k * 0.5) / fb, a = 0.5 * last * p.spring * Math.exp(-((k * 0.5) / fb) / tau) * (0.85 + 0.3 * r());
        if (a < 0.03) break;
        const bp = new Biquad("bandpass", 2300 + 600 * r(), 1.4), o = new Osc("sine", 0);
        add(at, 0.05, (t) => a * (0.9 * bp.run(white(r)) * envelope(t, 0.0003, 0.004) + 0.3 * o.next(420) * envelope(t, 0.0005, 0.01)));
      }
    };

    if (p.hurdle) {
      schritt(start, 0.45); brett(start + 0.02, 0.3);
      schritt(start + 0.3, 0.5); brett(start + 0.32, 0.35);
    }
    // The take-off: both feet press the board down
    schritt(absprung, 1); brett(absprung + 0.03, 1);

    // The entry: the hit on the surface, a short crack for a flat body, the deep plunge of the air pocket, the rip of
    // a clean entry rising as the body slides in
    {
      const bp = new Biquad("bandpass", e.hz, 0.8), crack = new Biquad("bandpass", 1800, 0.5), lp = new LowPass(), o = new Osc("sine", 0);
      const rip = new Biquad("bandpass", 2000, 1.6);
      add(eintritt, 0.9, (t) => wucht * (
        1.3 * bp.run(white(r)) * envelope(t, 0.002, e.tau)
        + 2.2 * e.crack * crack.run(white(r)) * envelope(t, 0.0003, 0.012)
        + e.plunge * (4 * lp.run(white(r), 160) * envelope(t, 0.008, 0.09) + 0.9 * o.next(62 + 40 * Math.exp(-t / 0.05)) * envelope(t, 0.01, 0.12))
        + (e.rip > 0 ? 0.9 * rip.run(white(r)) * envelope(t, 0.006, 0.05) * (1 + 0.5 * Math.sin(2 * Math.PI * 30 * t)) : 0)));
    }
    // Spray falling back onto the water
    grains(s, r, { start: eintritt + 0.05, seconds: 0.25 + 0.55 * e.spray * wucht, count: Math.round(15 + e.spray * wucht * 160), hz: 3400, q: 1.1, gain: 0.35 + 0.35 * e.spray, grain: 0.0012, shape: "front" });
    // Bubbles: the air dragged down rises and pops in short, upward gulps
    const n = Math.round(e.bubbles * (6 + 14 * wucht));
    for (let k = 0; k < n; k++) {
      const at = eintritt + 0.04 + r() * 0.6 * (0.4 + e.bubbles * 0.6), f0 = 260 + r() * 900 * (1.25 - 0.5 * e.bubbles), dauer = 0.02 + r() * 0.05, o = new Osc("sine", 0);
      add(at, dauer * 5, (t) => 0.3 * o.next(f0 * (1 + 0.6 * (t / dauer))) * envelope(t, 0.002, dauer));
    }

    // The hall: two damped echoes feeding back on themselves, nothing outdoors
    if (p.room > 0) {
      const g = 0.15 + 0.3 * p.room, d1 = Math.round((0.071 + 0.04 * p.room) * RATE), d2 = Math.round((0.097 + 0.055 * p.room) * RATE);
      const y = Float32Array.from(s), l1 = new LowPass(), l2 = new LowPass();
      for (let i = 0; i < s.length; i++) {
        const z = (i >= d1 ? l1.run(y[i - d1], 2800) : 0) * g + (i >= d2 ? l2.run(y[i - d2], 2200) : 0) * g * 0.8;
        y[i] = s[i] + 0.5 * z;
        s[i] += z;
      }
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
