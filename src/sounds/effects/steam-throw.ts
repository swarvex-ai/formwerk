import { Biquad, buffer, envelope, grains, LowPass, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the effects category (tests/core/sounds.test.ts), less a little room for the tail. */
const MAX = 2.4;
// Time from one ladle to the next, and the quiet after the last hiss
const GAP = 0.45, TAIL = 0.1;
// What the stones change: how dense, how bright and how loud their crackle is
const STEINE = {
  fine: { dicht: 1, hz: 5200, knack: 0.5 },
  coarse: { dicht: 0.35, hz: 3400, knack: 1 },
};

export const steamThrow = defineSound({
  id: "steam-throw", category: "effects",
  title: { de: "Aufguss", en: "Steam throw" },
  description: {
    de: "Eine Kelle Wasser auf die heißen Steine des Saunaofens: ein kurzes Plätschern, dann ein lautes, helles Zischen mit einem dumpfen Stoß, das knisternd verklingt. Für Saunen, Badehäuser, Schmieden und Dampfmaschinen.",
    en: "A ladle of water on the hot stones of a sauna stove: a short splash, then a loud, bright hiss with a dull puff that fades with a crackle. For saunas, bath houses, forges and steam machines.",
  },
  params: {
    ladles: { type: "number", min: 1, max: 3, step: 1, default: 1, label: { de: "Kellen", en: "Ladles" },
      describe: { de: "Wie viele Kellen nacheinander aufgegossen werden: 1 ein Aufguss, 2 bis 3 im Abstand von knapp einer halben Sekunde; was nicht in 2,4 s passt, entfällt.", en: "How many ladles are thrown one after another: 1 a single throw, 2 to 3 almost half a second apart; whatever does not fit into 2.4 s is left out." } },
    seconds: { type: "number", min: 0.5, max: 1.6, step: 0.05, default: 1.1, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange ein Zischen bis zur Stille dauert: 0,5 s ein Spritzer auf einen kleinen Ofen, 1,1 s eine Kelle, 1,6 s ein großer Guss auf einen großen Ofen.", en: "How long one hiss lasts until it is silent: 0.5 s a splash on a small stove, 1.1 s one ladle, 1.6 s a large pour on a big stove." } },
    heat: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Hitze", en: "Heat" },
      describe: { de: "Wie heiß die Steine sind: 0 nur warm (leises, dumpfes Zischen), 0,7 eine heiße Sauna um 80 °C, 1 glühend heiß (scharf, hell, viel Knistern).", en: "How hot the stones are: 0 only warm (a soft, dull hiss), 0.7 a hot sauna at about 80 °C, 1 scorching (sharp, bright, much crackle)." } },
    water: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Wasser", en: "Water" },
      describe: { de: "Wie viel Wasser auf einmal kommt: 0 ein paar Tropfen ohne Plätschern, 0,5 eine Kelle, 1 ein Schwall mit lautem Plätschern und kräftigem Dampfstoß.", en: "How much water lands at once: 0 a few drops without a splash, 0.5 one ladle, 1 a gush with a loud splash and a strong puff of steam." } },
    stones: { type: "choice", options: ["fine", "coarse"], default: "fine", label: { de: "Steine", en: "Stones" },
      labels: { fine: { de: "Klein", en: "small" }, coarse: { de: "Grob", en: "coarse" } },
      describe: { de: "Welche Steine im Ofen liegen: kleine knistern dicht und hell, grobe knacken seltener, tiefer und lauter.", en: "Which stones lie in the stove: small ones crackle densely and brightly, coarse ones crack less often, lower and louder." } },
  },
  presets: {
    "finnish-sauna": { label: { de: "Finnische Sauna", en: "Finnish sauna" }, values: { ladles: 2, heat: 0.85, water: 0.6 } },
    "gentle-drops": { label: { de: "Sanfte Tropfen", en: "Gentle drops" }, values: { seconds: 0.6, heat: 0.4, water: 0.1 } },
    "big-pour": { label: { de: "Großer Guss", en: "Big pour" }, values: { seconds: 1.6, heat: 1, water: 1, stones: "coarse" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), lang = p.seconds, st = STEINE[p.stones as keyof typeof STEINE];
    const n = Math.max(1, Math.min(Math.round(p.ladles), Math.floor((MAX - TAIL - lang) / GAP) + 1));
    const s = buffer((n - 1) * GAP + lang + TAIL);
    const kraft = 0.45 + 0.55 * p.heat;
    for (let k = 0; k < n; k++) {
      const start = k * GAP, a = Math.round(start * RATE), m = Math.round(lang * RATE);
      // 1. The water splashes onto the stones: a short patter of drops around 1 to 2.5 kHz
      if (p.water > 0) grains(s, r, { start, seconds: 0.03 + 0.06 * p.water, count: Math.round(4 + 26 * p.water), hz: 1200 + 900 * r(), q: 1.5, gain: 0.9 * p.water, grain: 0.003 });
      // 2. The hiss: bright noise that flares up within 20 ms and falls in level and brightness until it is silent
      const flackern = smooth(rng(seed + 10 + k), lang, 0.03), bp = new Biquad("bandpass", 5000, 0.9), hp = new Biquad("highpass", 2500, 0.7), dunkel = new LowPass();
      const hell = 3500 + 3000 * p.heat, fall = lang * (0.22 + 0.1 * p.water), ein = 0.02 + 0.03 * (1 - p.heat);
      const z = a + Math.round(0.015 * RATE);
      for (let j = 0; j < m && z + j < s.length; j++) {
        const t = j / RATE, x = t / lang;
        if (j % 64 === 0) bp.set(hell * (1 - 0.4 * x), 0.9);
        const huelle = Math.min(1, t / ein) * Math.exp(-t / fall) * (1 - x) ** 1.5 * (0.8 + 0.4 * flackern(t));
        const w = white(r);
        s[z + j] += dunkel.run(bp.run(w) * 1.4 + hp.run(w) * 0.5 * p.heat, 15000 - 8000 * x) * huelle * kraft * 1.6;
      }
      // 3. The steam bursts up: a dull, low puff under the onset
      const puff = new Biquad("lowpass", 260, 0.8), pd = Math.round(0.25 * RATE);
      for (let j = 0; j < pd && z + j < s.length; j++) {
        const t = j / RATE;
        s[z + j] += puff.run(white(r)) * envelope(t, 0.012, 0.05) * (0.4 + 0.8 * p.water) * kraft * 1.8;
      }
      // 4. The stones crackle as they cool, densest at the start, the odd louder crack later
      const knistern = buffer(lang);
      grains(knistern, rng(seed + 20 + k), { start: 0.02, seconds: lang * 0.8, count: Math.round(lang * (12 + 60 * p.heat) * st.dicht), hz: st.hz, q: 0.8, gain: 0.35 * st.knack * kraft, grain: 0.0015, shape: "front" });
      for (let j = 0; j < knistern.length && z + j < s.length; j++) s[z + j] += knistern[j] * (1 - j / knistern.length) ** 1.2;
    }
    return s;
  },
});
