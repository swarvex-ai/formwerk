import { Biquad, buffer, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The partials as ratios of the main tone: the steel dome of an electric bell (bright and inharmonic), and a brass
// hand bell (a deep hum below the main tone, then a cast bell's upper tones)
const MODEN = {
  electric: [{ k: 1, amp: 1 }, { k: 1.59, amp: 0.6 }, { k: 2.37, amp: 0.45 }, { k: 3.1, amp: 0.3 }, { k: 4.2, amp: 0.18 }],
  hand: [{ k: 0.5, amp: 0.5 }, { k: 0.6, amp: 0.35 }, { k: 1, amp: 1 }, { k: 1.5, amp: 0.3 }, { k: 2, amp: 0.15 }],
} as const;
/** The budget of the effects category (tests/core/sounds.test.ts). */
const MAX = 2.5;

export const schoolBell = defineSound({
  id: "school-bell", category: "effects",
  title: { de: "Schulglocke", en: "School bell" },
  description: {
    de: "Die Pausenglocke: eine elektrische Klingel, deren Hammer schnell auf eine Stahlschale schlägt, oder eine Handglocke aus Messing, die geschwungen wird. Sie läutet eine Weile und klingt dann aus.",
    en: "The break bell: an electric bell whose hammer beats fast on a steel dome, or a brass hand bell swung by hand. It rings for a while, then dies away.",
  },
  params: {
    kind: { type: "choice", options: ["electric", "hand"], default: "electric", label: { de: "Art", en: "Kind" },
      labels: { electric: { de: "Elektrisch", en: "Electric" }, hand: { de: "Handglocke", en: "Hand bell" } },
      describe: { de: "Was läutet: eine elektrische Klingel mit gleichmäßig schnellem Hammer und hellem Stahlklang, oder eine Handglocke mit unregelmäßigen Schlägen und tieferem Messingklang.", en: "What rings: an electric bell with an even, fast hammer and a bright steel tone, or a hand bell with uneven strikes and a deeper brass tone." } },
    pitch: { type: "number", min: 400, max: 2500, step: 1, default: 1200, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Der Ton der Schale oder Glocke: 700 Hz eine große Feuerglocke, 1200 Hz eine Schulklingel, 2200 Hz eine kleine Türklingel.", en: "The tone of the dome or bell: 700 Hz a big fire bell, 1200 Hz a school bell, 2200 Hz a small door bell." } },
    ring: { type: "number", min: 0.3, max: 2, step: 0.05, default: 1.4, unit: "s", label: { de: "Läutdauer", en: "Ringing" },
      describe: { de: "Wie lange geläutet wird, bevor der Ton ausklingt: 0,5 s ein kurzes Zeichen, 1,5 s die Pausenglocke. Ist mit dem Nachklang mehr als 2,4 s, wird kürzer geläutet.", en: "How long it rings before the tone dies away: 0.5 s a short signal, 1.5 s the break bell. If it and the ring-out add up to more than 2.4 s, the ringing is shorter." } },
    rate: { type: "number", min: 2, max: 30, step: 0.5, default: 20, unit: "Hz", label: { de: "Schläge", en: "Strikes" },
      describe: { de: "Schläge pro Sekunde: 15 bis 25 eine elektrische Klingel, 4 bis 6 eine geschwungene Handglocke.", en: "Strikes per second: 15 to 25 an electric bell, 4 to 6 a hand bell being swung." } },
    decay: { type: "number", min: 0.2, max: 1.5, step: 0.05, default: 0.6, unit: "s", label: { de: "Nachklang", en: "Ring-out" },
      describe: { de: "Wie lange der Ton nach dem letzten Schlag nachklingt (bis 60 dB leiser): 0,3 s eine kleine Klingel, 0,6 s eine Schulklingel, 1,2 s eine Handglocke.", en: "How long the tone rings on after the last strike (to 60 dB down): 0.3 s a small bell, 0.6 s a school bell, 1.2 s a hand bell." } },
  },
  presets: {
    school: { label: { de: "Pausenklingel", en: "School bell" }, values: { kind: "electric", pitch: 1200, ring: 1.6, rate: 22, decay: 0.5 } },
    "hand-bell": { label: { de: "Handglocke", en: "Hand bell" }, values: { kind: "hand", pitch: 900, ring: 1.2, rate: 5, decay: 1.2 } },
    "fire-alarm": { label: { de: "Feuerglocke", en: "Fire alarm" }, values: { kind: "electric", pitch: 700, ring: 1.8, rate: 15, decay: 0.6 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), hand = p.kind === "hand";
    // The ringing gives way to the ring-out where both would not fit into the category budget
    const ring = Math.min(p.ring, MAX - 0.06 - p.decay);
    // The strikes: an electric hammer beats evenly (±3 %), a swung bell unevenly in time and strength
    const schlaege: { t: number; a: number }[] = [];
    for (let t = r() * 0.01; t < ring; t += (1 / p.rate) * (1 + (r() * 2 - 1) * (hand ? 0.12 : 0.03))) {
      schlaege.push({ t, a: hand ? 0.6 + 0.4 * r() : 0.9 + 0.1 * r() });
    }
    // The sound ends when the last strike has rung out
    const s = buffer(schlaege[schlaege.length - 1].t + p.decay + 0.06);
    const anregung = new Float32Array(s.length), tick = new Float32Array(s.length), hp = new Biquad("highpass", 3000, 0.7);
    for (const { t, a } of schlaege) {
      const i = Math.round(t * RATE);
      anregung[i] += a;
      // the hammer or clapper itself: a millisecond of bright noise
      for (let j = 0; j < 48 && i + j < s.length; j++) tick[i + j] += white(r) * a * Math.exp(-j / 10);
    }
    // Each partial is a resonator that the strikes keep ringing; the higher ones die faster, none rings longer
    // than the ring-out
    for (const { k, amp } of MODEN[hand ? "hand" : "electric"]) {
      const f = p.pitch * k * (1 + (r() * 2 - 1) * 0.004);
      if (f > 15000) continue;
      const tau = p.decay / 6.9 / Math.max(1, Math.sqrt(k)), rr = Math.exp(-1 / (tau * RATE)), w = (2 * Math.PI * f) / RATE;
      const c1 = 2 * rr * Math.cos(w), c2 = -rr * rr, g = amp * Math.sin(w);
      let y1 = 0, y2 = 0;
      for (let i = 0; i < s.length; i++) {
        const y = c1 * y1 + c2 * y2 + anregung[i] * g;
        y2 = y1; y1 = y; s[i] += y;
      }
    }
    for (let i = 0; i < s.length; i++) s[i] += hp.run(tick[i]) * (hand ? 0.04 : 0.08);
    return s;
  },
});
