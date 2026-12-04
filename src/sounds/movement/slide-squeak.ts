import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const slideSqueak = defineSound({
  id: "slide-squeak", category: "movement",
  title: { de: "Rutschen", en: "Slide squeak" },
  description: {
    de: "Ein Kind saust eine Rutsche hinunter: Kleidung schleift über die Bahn, die hohle Rutsche brummt mit, nackte Beine quietschen, und auf Wunsch landen die Füße zum Schluss im Sand. Für Spielplätze, Schwimmbäder und Pausenhöfe.",
    en: "A child whooshing down a slide: clothes rub along the chute, the hollow slide drums along, bare legs squeak, and if wanted the feet land in the sand at the end. For playgrounds, swimming pools and school yards.",
  },
  params: {
    duration: { type: "number", min: 0.5, max: 1.2, step: 0.05, default: 0.9, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lang die Fahrt dauert: 0,5 s eine Kleinkindrutsche, 0,9 s eine übliche Rutsche, 1,2 s eine lange Rutsche.", en: "How long the ride lasts: 0.5 s a toddler slide, 0.9 s a usual slide, 1.2 s a long slide." } },
    chute: { type: "choice", options: ["plastic", "steel"], default: "plastic", label: { de: "Bahn", en: "Chute" },
      labels: { plastic: { de: "Kunststoff", en: "Plastic" }, steel: { de: "Edelstahl", en: "Steel" } },
      describe: { de: "Woraus die Bahn ist: Kunststoff brummt hohl und tief um 160 Hz, Edelstahl klingt hell und singt leise mit.", en: "What the chute is made of: plastic drums hollow and low around 160 Hz, steel sounds bright and rings softly along." } },
    squeak: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Quietschen", en: "Squeak" },
      describe: { de: "Wie sehr Haut auf der Bahn quietscht: 0 gar nicht (lange Hose), 0,5 zwei kurze Quietscher, 1 drei laute Quietscher (nackte Beine).", en: "How much skin squeaks on the chute: 0 not at all (long trousers), 0.5 two short squeaks, 1 three loud squeaks (bare legs)." } },
    pitch: { type: "number", min: 300, max: 1200, step: 10, default: 600, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Wie hoch das Quietschen klingt: 300 Hz ein tiefes Brummen, 600 Hz üblich, 1200 Hz ein hohes Pfeifen.", en: "How high the squeak sounds: 300 Hz a low groan, 600 Hz usual, 1200 Hz a high whistle." } },
    landing: { type: "boolean", default: true, label: { de: "Landung", en: "Landing" },
      describe: { de: "Zum Schluss landen die Füße dumpf im Sand, mit leisem Rieseln.", en: "At the end the feet land with a dull thud in the sand, with a soft trickle." } },
  },
  presets: {
    playground: { label: { de: "Spielplatz", en: "Playground" }, values: { duration: 0.9, chute: "plastic", squeak: 0.5 } },
    "bare-legs": { label: { de: "Nackte Beine", en: "Bare legs" }, values: { squeak: 1, pitch: 720 } },
    "steel-slide": { label: { de: "Edelstahlrutsche", en: "Steel slide" }, values: { duration: 1.1, chute: "steel", squeak: 0.2 } },
    toddler: { label: { de: "Kleinkindrutsche", en: "Toddler slide" }, values: { duration: 0.55, squeak: 0.3, pitch: 900, landing: false } },
  },
  loop: false, maxSeconds: 1.5,
  build(p, seed) {
    const r = rng(seed), d = p.duration, steel = p.chute === "steel", tail = p.landing ? 0.28 : 0.02, s = buffer(d + tail);
    // 1. The rub: clothes on the chute, rising in pitch as the child speeds up, fading out on the flat run-out
    const reib = new Biquad("bandpass", 700, 0.8), hohl = new Biquad("bandpass", 160, 3), klang = [new Biquad("bandpass", 1150, 25), new Biquad("bandpass", 2900, 30)];
    const wackeln = smooth(r, d + 0.1, 0.07);
    for (let i = 0; i < d * RATE; i++) {
      const t = i / RATE, x = t / d, bogen = Math.min(1, x / 0.1) * Math.min(1, (1 - x) / 0.25) ** 1.5 * (0.75 + 0.25 * x);
      reib.set((steel ? 2200 : 700) * (0.7 + 0.6 * x), 0.8);
      const n = white(r) * (0.8 + 0.4 * wackeln(t));
      let y = reib.run(n) * 1.2;
      // 2. The chute itself: plastic drums hollow, steel rings faintly
      if (steel) y += (klang[0].run(n) + klang[1].run(n) * 0.7) * 3;
      else y += hohl.run(n) * 2.2;
      s[i] += y * bogen;
    }
    // 3. The squeaks: skin sticking and slipping, each a short tone that bends up, at a random place on the chute
    const ql = new Osc("saw"), qf = new Biquad("bandpass", 1200, 4), zitter = smooth(r, d + 0.1, 0.015);
    const anzahl = p.squeak === 0 ? 0 : 1 + Math.round(2 * p.squeak);
    for (let k = 0; k < anzahl; k++) {
      const len = 0.08 + 0.1 * r(), start = d * (0.12 + (0.6 * (k + r())) / anzahl), at = Math.round(start * RATE);
      for (let i = 0; i < len * RATE && at + i < d * RATE; i++) {
        const t = i / RATE, x = t / len, hz = p.pitch * (1 + 0.25 * x) * (1 + 0.04 * (zitter(start + t) - 0.5));
        qf.set(hz * 2, 4);
        const form = Math.sin(Math.PI * x) ** 0.7;
        s[at + i] += qf.run(ql.next(hz)) * 2.5 * form * (0.4 + 0.6 * p.squeak);
      }
    }
    // 4. The landing: feet in sand, a dull thump and a soft trickle of grains
    if (p.landing) {
      const at = Math.round(d * RATE), lp = new LowPass(), bum = new Osc("sine");
      for (let i = 0; at + i < s.length; i++) {
        const t = i / RATE;
        s[at + i] += (bum.next(70 * (1 + 0.5 * Math.exp(-t / 0.01))) * 0.5 + lp.run(white(r), 600) * 1.2) * envelope(t, 0.003, 0.05);
      }
      grains(s, r, { start: d + 0.01, seconds: 0.16, count: 40, hz: 3500, q: 1.5, gain: 0.12, grain: 0.002, shape: "front" });
    }
    // Ends on its own decay: a raised-cosine fade over the last 20 ms
    const e = Math.round(0.02 * RATE);
    for (let i = 0; i < e; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / e);
    return s;
  },
});
