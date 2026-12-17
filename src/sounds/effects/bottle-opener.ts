import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const bottleOpener = defineSound({
  id: "bottle-opener", category: "effects",
  title: { de: "Flasche öffnen", en: "Bottle opener" },
  description: {
    de: "Ein Kronkorken wird von einer Bierflasche gehebelt oder abgedreht: ein metallisches Knacken, dann das kurze Zischen der entweichenden Kohlensäure, und auf Wunsch springt der Deckel klirrend über die Theke. Für Brauereien, Kneipen, Küchen und Spiele.",
    en: "A crown cap is levered or twisted off a beer bottle: a metallic snap, then the short hiss of the escaping gas, and if you like the cap bounces clinking across the counter. For breweries, pubs, kitchens and games.",
  },
  params: {
    opener: { type: "choice", options: ["lever", "twist"], default: "lever", label: { de: "Öffnen", en: "Opening" },
      labels: { lever: { de: "Flaschenöffner", en: "Bottle opener" }, twist: { de: "Drehverschluss", en: "Twist-off" } },
      describe: { de: "Flaschenöffner: das Metall setzt am Rand an, dann knackt der Deckel mit einem hellen Klick ab. Drehverschluss: der Deckel wird mit einem kurzen Rattern vieler kleiner Klicks abgedreht.", en: "Bottle opener: the metal touches the rim, then the cap snaps off with a bright click. Twist-off: the cap is turned off with a short rattle of many small clicks." } },
    pressure: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Druck", en: "Pressure" },
      describe: { de: "Wie viel Kohlensäure entweicht: 0 fast nichts, eine schale Flasche; 0,6 ein frisches Bier mit kurzem „Pssst“; 1 eine geschüttelte Flasche, die lange und laut zischt.", en: "How much gas escapes: 0 almost nothing, a flat bottle; 0.6 a fresh beer with a short \"pssst\"; 1 a shaken bottle that hisses long and loud." } },
    size: { type: "number", min: 0.2, max: 1, step: 0.05, default: 0.33, label: { de: "Flaschengröße (l)", en: "Bottle size (l)" },
      describe: { de: "Wie viel in die Flasche passt; eine größere Flasche klingt im Zischen tiefer: 0,2 l eine kleine Limo, 0,33 l eine übliche Bierflasche, 0,5 l eine Halbliterflasche, 1 l eine große Bügelflasche.", en: "How much the bottle holds; a bigger bottle sounds deeper in the hiss: 0.2 l a small soda, 0.33 l a usual beer bottle, 0.5 l a half-litre bottle, 1 l a large swing-top bottle." } },
    bounces: { type: "integer", min: 0, max: 4, default: 2, label: { de: "Aufspringen", en: "Bounces" },
      describe: { de: "Wie oft der Deckel danach auf der Theke aufspringt, jedes Mal schneller und leiser: 0 er bleibt im Öffner, 2 üblich, 4 er klirrt lange nach.", en: "How many times the cap then bounces on the counter, each time quicker and quieter: 0 it stays in the opener, 2 usual, 4 it clinks on for a while." } },
  },
  presets: {
    "fresh-beer": { label: { de: "Frisches Bier", en: "Fresh beer" }, values: { opener: "lever", pressure: 0.7, size: 0.5, bounces: 2 } },
    soda: { label: { de: "Limo", en: "Soda" }, values: { opener: "twist", pressure: 0.5, size: 0.25, bounces: 0 } },
    shaken: { label: { de: "Geschüttelt", en: "Shaken" }, values: { pressure: 1, bounces: 3 } },
    flat: { label: { de: "Schal", en: "Flat" }, values: { pressure: 0.1, bounces: 1 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), lever = p.opener === "lever";
    // The bounces draw from their own stream, so changing their number does not move the rest
    const rb = rng(seed + 1);
    const open = lever ? 0.11 : 0.24, tau = 0.04 + 0.26 * p.pressure, gas = open + 5 * tau;
    const hops: number[] = [];
    for (let k = 0, t = open + 0.22 + 0.04 * rb(); k < p.bounces; k++) { hops.push(t); t += 0.17 * 0.6 ** k * (0.9 + 0.2 * rb()); }
    const L = Math.min(2.5, Math.max(gas, (hops.length ? hops[hops.length - 1] : 0) + 0.15) + 0.2), s = buffer(L), n = s.length;

    // Metal on metal: short noise kicks ringing in two bands of the thin cap
    const click = new Float32Array(n), ring1 = new Biquad("bandpass", 3400, 7), ring2 = new Biquad("bandpass", 6200, 6);
    const tick = (at: number, gain: number) => {
      const a = Math.round(at * RATE);
      for (let i = 0; i < 0.003 * RATE && a + i < n; i++) click[a + i] += white(r) * gain * (1 - i / (0.003 * RATE));
    };
    if (lever) { tick(0.03, 0.25); tick(open, 2.5); }
    else for (let k = 0; k < 9; k++) tick(0.03 + (k / 8) * (open - 0.04) + 0.008 * r(), 0.3 + 0.2 * r() + (k === 8 ? 0.5 : 0));
    for (let i = 0; i < n; i++) s[i] += ring1.run(click[i]) * 3 + ring2.run(click[i]) * 2 + click[i] * 0.15;

    // The gas: a bright hiss through the bottle neck, which rings lower in a bigger bottle
    const neck = new Biquad("bandpass", 900 / Math.sqrt(p.size), 3), air = new Biquad("highpass", 2000, 0.7), top = new Biquad("lowpass", 7000, 0.7);
    const level = 0.08 + 0.5 * p.pressure;
    for (let i = Math.round((open + 0.006) * RATE); i < n; i++) {
      const t = i / RATE - open - 0.006, w = white(r), e = envelope(t, 0.004, tau);
      s[i] += (top.run(air.run(w)) * 1.2 + neck.run(w) * 1.6) * e * level;
    }

    // The cap on the counter: three bending modes of a small steel disc, each bounce quicker and quieter
    hops.forEach((at, k) => {
      const modes = [2900, 4700, 7600].map((f) => [new Osc("sine", rb()), f * (0.97 + 0.06 * rb())] as const);
      const a = Math.round(at * RATE), g = 0.55 * 0.6 ** k;
      for (let i = 0; i < 0.12 * RATE && a + i < n; i++) {
        const t = i / RATE;
        let v = 0;
        modes.forEach(([o, f], m) => { v += o.next(f) * envelope(t, 0.0005, 0.035 / (m + 1)) / (m + 1); });
        s[a + i] += v * g;
      }
    });
    return s;
  },
});
