import { Biquad, buffer, envelope, grains, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const bathFill = defineSound({
  id: "bath-fill", category: "ambience",
  title: { de: "Badewanne einlassen", en: "Bath filling" },
  description: {
    de: "Ein Wasserhahn läuft in eine Badewanne, als nahtlose Schleife: der Strahl prasselt hell auf die leere Wanne oder rauscht tief und gluckernd ins volle Bad, mit Blasen und auf Wunsch dem Singen alter Rohre.",
    en: "A tap running into a bathtub as a seamless loop: the jet patters brightly on an empty tub or roars deep and gurgling into a full bath, with bubbles and, if wanted, the singing of old pipes.",
  },
  params: {
    flow: { type: "number", min: 0.1, max: 1, step: 0.05, default: 0.6, label: { de: "Strahl", en: "Flow" },
      describe: { de: "Wie weit der Hahn offen ist: 0,1 ein dünnes Rinnsal, 0,6 ein voller Strahl, 1 ganz aufgedreht.", en: "How far the tap is open: 0.1 a thin trickle, 0.6 a full jet, 1 turned on all the way." } },
    depth: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Wasserstand", en: "Water level" },
      describe: { de: "Wie voll die Wanne schon ist: 0 leer, der Strahl prasselt hell auf das Email; 0,5 halb voll; 1 fast voll, ein tiefes Rauschen mit großen, tiefen Blasen.", en: "How full the tub already is: 0 empty, the jet patters brightly on the enamel; 0.5 half full; 1 nearly full, a deep roar with large, low bubbles." } },
    bubbles: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Blasen", en: "Bubbles" },
      describe: { de: "Wie oft Luftblasen hörbar aufsteigen und ploppen: 0 keine, 0,5 ein stetiges Gluckern, 1 ein dichtes Sprudeln.", en: "How often air bubbles rise and plop audibly: 0 none, 0.5 a steady gurgle, 1 a dense bubbling." } },
    pipe: { type: "number", min: 0, max: 1, step: 0.05, default: 0, label: { de: "Rohrsingen", en: "Pipe whine" },
      describe: { de: "Ein leiser, leicht schwankender Pfeifton alter Wasserleitungen um 900 Hz: 0 keiner, 0,4 kaum hörbar, 1 deutlich.", en: "A faint, slightly wavering whistle of old water pipes around 900 Hz: 0 none, 0.4 barely heard, 1 clear." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    empty: { label: { de: "Leere Wanne", en: "Empty tub" }, values: { depth: 0, bubbles: 0.2 } },
    filling: { label: { de: "Halb voll", en: "Half full" }, values: { depth: 0.5 } },
    full: { label: { de: "Fast voll", en: "Nearly full" }, values: { depth: 0.9, bubbles: 0.8 } },
    "old-house": { label: { de: "Altbau", en: "Old house" }, values: { flow: 0.4, pipe: 0.7 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge);
    const tief = p.depth, hell = 1 - p.depth, wanken = smooth(r, laenge, 0.7), zittern = smooth(r, laenge, 0.15);
    // The jet hitting: bright patter on enamel when empty, a deeper roar into water as the tub fills
    const mitte = 3200 - 2400 * tief, bp = new Biquad("bandpass", mitte, 0.7), lp = new Biquad("lowpass", 500, 0.7);
    const wanne = new Biquad("bandpass", 420, 4), dumpf = new Biquad("lowpass", 9000 - 7000 * tief, 0.7);
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE, n = white(r), g = 0.8 + 0.3 * wanken(t) + 0.15 * zittern(t);
      if (i % 64 === 0) bp.set(mitte * (0.9 + 0.2 * zittern(t)), 0.7);
      const strahl = bp.run(n) * (0.5 + 0.5 * hell), rauschen = lp.run(n) * tief * 1.6, klang = wanne.run(n) * hell * 0.6;
      s[i] = dumpf.run(strahl + rauschen + klang) * (0.3 + 0.7 * p.flow) * g;
    }
    // Spray: fine droplets, many on the bare enamel, fewer once the jet plunges into water
    grains(s, r, { start: 0, seconds: laenge, count: Math.round(laenge * (80 + 700 * p.flow * (0.3 + 0.7 * hell))), hz: 4500 - 2000 * tief, q: 0.9, gain: 0.45 * hell * hell, grain: 0.0007 });
    // Bubbles: rising sine chirps, larger and lower as the water deepens; spread over the whole buffer so the tail wraps
    const nb = Math.round(laenge * p.bubbles * (4 + 26 * tief) * (0.5 + 0.5 * p.flow)), maxDur = 0.07;
    for (let k = 0; k < nb; k++) {
      const at = Math.round(r() * Math.max(1, (laenge - maxDur) * RATE));
      const f0 = (900 - 600 * tief) * (0.7 + 0.6 * r()), f1 = f0 * (1.6 + 0.6 * r()), dauer = 0.015 + (0.01 + 0.04 * tief) * r(), o = new Osc("sine");
      const laut = (0.2 + 0.3 * r()) * (0.5 + 0.5 * tief);
      for (let i = 0; i < dauer * RATE && at + i < s.length; i++) {
        const t = i / RATE;
        s[at + i] += o.next(f0 + (f1 - f0) * (t / dauer)) * envelope(t, 0.002, dauer * 0.35) * laut;
      }
    }
    // Pipe whine: a narrow tone near 900 Hz with a slow waver and a weaker octave
    if (p.pipe > 0) {
      const a = new Osc("sine", r()), b = new Osc("sine", r()), f = 900 * (0.93 + 0.14 * r()), schwanken = smooth(r, laenge, 1.3);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, w = 1 + 0.012 * (schwanken(t) - 0.5);
        s[i] += (a.next(f * w) + 0.3 * b.next(2 * f * w)) * p.pipe * 0.07 * (0.75 + 0.5 * schwanken(t));
      }
    }
    return s;
  },
});
