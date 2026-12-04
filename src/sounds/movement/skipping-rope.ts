import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 1.45;

export const skippingRope = defineSound({
  id: "skipping-rope", category: "movement",
  title: { de: "Springseil", en: "Skipping rope" },
  description: {
    de: "Ein Springseil schwingt im Takt: bei jeder Umdrehung saust es durch die Luft und klatscht auf den Boden, dazu landen auf Wunsch die Füße. Vom Pausenhof bis zum Boxtraining; auch für Turnhallen und Fitnessräume.",
    en: "A skipping rope turning in time: on every turn it swishes through the air and slaps the floor, and if wanted the feet land. From the school playground to boxing practice; also for gyms and sports halls.",
  },
  params: {
    turns: { type: "integer", min: 1, max: 4, default: 3, label: { de: "Umdrehungen", en: "Turns" },
      describe: { de: "Wie viele Umdrehungen zu hören sind: 1 ein einzelner Sprung, 3 ein kurzer Takt. Bei langsamem Seil werden es weniger, damit alles in 1,5 s passt.", en: "How many turns are heard: 1 a single jump, 3 a short run. A slow rope gets fewer, so that everything fits in 1.5 s." } },
    speed: { type: "number", min: 1.5, max: 4, step: 0.1, default: 2.5, label: { de: "Tempo (Umdrehungen pro Sekunde)", en: "Speed (turns per second)" },
      describe: { de: "Wie schnell das Seil dreht, in Umdrehungen pro Sekunde: 1,5 ein Kind beim Seilspringen, 2,5 üblich, 4 ein Boxer im Training.", en: "How fast the rope turns, in turns per second: 1.5 a child skipping, 2.5 usual, 4 a boxer in training." } },
    rope: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Seil", en: "Rope" },
      describe: { de: "Woraus das Seil ist: 0 ein dickes Baumwollseil, ein weiches, dunkles Sausen; 0,4 ein Kunststoffseil; 1 ein dünnes Stahlseil, ein helles, schneidendes Sirren.", en: "What the rope is made of: 0 a thick cotton rope, a soft, dark swish; 0.4 a plastic rope; 1 a thin steel speed rope, a bright, cutting whirr." } },
    floor: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Boden", en: "Floor" },
      describe: { de: "Worauf das Seil schlägt: 0 eine Gummimatte, ein dumpfes Tappen; 0,5 Asphalt; 1 ein Holzboden in der Turnhalle, ein heller Klatsch.", en: "What the rope slaps on: 0 a rubber mat, a dull tap; 0.5 asphalt; 1 a wooden gym floor, a bright slap." } },
    feet: { type: "boolean", default: true, label: { de: "Füße", en: "Feet" },
      describe: { de: "Ob man nach jedem Schlag die Füße leise landen hört, ein dumpfer Tritt um 90 Hz.", en: "Whether the feet are heard landing softly after each slap, a dull thud around 90 Hz." } },
  },
  presets: {
    playground: { label: { de: "Pausenhof", en: "Playground" }, values: { turns: 2, speed: 1.6, rope: 0.1, floor: 0.5 } },
    gym: { label: { de: "Turnhalle", en: "Gym" }, values: { floor: 1 } },
    boxer: { label: { de: "Boxtraining", en: "Boxer" }, values: { turns: 4, speed: 3.6, rope: 1, floor: 0.1 } },
    single: { label: { de: "Ein Sprung", en: "Single jump" }, values: { turns: 1, speed: 2 } },
  },
  loop: false, maxSeconds: 1.5,
  build(p, seed) {
    const r = rng(seed), takt = 1 / p.speed, vor = 0.6 * takt, nach = 0.12 + 0.05 * p.floor;
    let n = p.turns;
    while (n > 1 && vor + (n - 1) * takt + Math.max(nach, p.feet ? 0.35 * takt + 0.08 : 0) > MAX) n--;
    const s = buffer(vor + (n - 1) * takt + Math.max(nach, p.feet ? 0.35 * takt + 0.08 : 0));
    const luft = new Biquad("bandpass", 800, 1.2 + 2 * p.rope), schlag = new Biquad("bandpass", 1200 + 2400 * p.floor, 1.1), matte = new LowPass();
    const fuss = new Osc("sine", 0.25), sohle = new LowPass();
    for (let k = 0; k < n; k++) {
      const at = Math.round((vor + k * takt) * RATE), lauf = 0.95 + 0.1 * r();
      // 1. The swish: band-passed air rising in pitch and level as the rope comes down, cut off at the slap
      const len = Math.round(vor * RATE);
      for (let i = 0; i < len; i++) {
        const x = i / len, hz = (500 + 400 * p.rope + (900 + 3600 * p.rope) * x * x) * lauf;
        luft.set(hz, 1.2 + 2 * p.rope);
        const fade = Math.min(1, (len - i) / (0.004 * RATE));
        s[at - len + i] += luft.run(white(r)) * x ** 2.5 * fade * (1 + 0.6 * p.rope) * (0.8 + 0.4 * p.speed / 4);
      }
      // 2. The slap: a short noise burst, bright on wood, dull on a mat
      for (let i = 0; i < 0.04 * RATE && at + i < s.length; i++) {
        const t = i / RATE, w = white(r);
        s[at + i] += (schlag.run(w) * (2 + 4 * p.floor) + matte.run(w, 900) * (1 - p.floor) * 4) * envelope(t, 0.0003, 0.003 + 0.004 * (1 - p.floor));
      }
      // 3. The feet: a dull landing a third of a turn after the slap
      if (p.feet) {
        const f = at + Math.round(0.35 * takt * RATE);
        for (let i = 0; i < 0.08 * RATE && f + i < s.length; i++) {
          const t = i / RATE;
          s[f + i] += (fuss.next(90 * (1 + 0.6 * Math.exp(-t / 0.006))) * 0.25 + sohle.run(white(r), 400) * 0.5) * envelope(t, 0.002, 0.018);
        }
      }
    }
    // Ends on its own decay: a raised-cosine fade over the last 20 ms
    const e = Math.round(0.02 * RATE);
    for (let i = 0; i < e; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / e);
    return s;
  },
});
