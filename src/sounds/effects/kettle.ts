import { Biquad, buffer, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the effects category (tests/core/sounds.test.ts). */
const MAX = 2.5;
// The second whistle of a two-tone kettle: a major third above the first, so the two beat against each other
const TERZ = 1.26;

export const kettle = defineSound({
  id: "kettle", category: "effects",
  title: { de: "Pfeifkessel", en: "Whistling kettle" },
  description: {
    de: "Ein Wasserkessel auf dem Herd kommt zum Kochen: Das Wasser rauscht und brodelt, Dampf zischt aus der Tülle, dann setzt die Pfeife ein und steigt zu einem hellen, flatternden Pfeifton an. Am Ende wird der Kessel vom Herd genommen und der Pfiff verstummt.",
    en: "A kettle on the stove comes to the boil: the water roars and bubbles, steam hisses from the spout, then the whistle starts and rises to a bright, fluttering tone. At the end the kettle is taken off the stove and the whistle stops.",
  },
  params: {
    pitch: { type: "number", min: 800, max: 3000, step: 10, default: 1800, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Der Ton der Pfeife, wenn sie voll pfeift: 1000 Hz ein großer alter Kessel, 1800 Hz ein üblicher Pfeifkessel, 2800 Hz eine kleine schrille Pfeife.", en: "The tone of the whistle at full blast: 1000 Hz a big old kettle, 1800 Hz a common whistling kettle, 2800 Hz a small shrill whistle." } },
    whistle: { type: "choice", options: ["one", "two"], default: "two", label: { de: "Pfeife", en: "Whistle" },
      labels: { one: { de: "Ein Ton", en: "One tone" }, two: { de: "Zwei Töne", en: "Two tones" } },
      describe: { de: "Eine Pfeife mit einem Ton, oder eine mit zwei Tönen im Abstand einer großen Terz, die gegeneinander schweben wie bei vielen Küchenkesseln.", en: "A whistle with one tone, or one with two tones a major third apart that beat against each other, like many kitchen kettles." } },
    seconds: { type: "number", min: 0.8, max: 2.4, step: 0.1, default: 2.2, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange der ganze Klang dauert, vom Brodeln bis zum Verstummen: 1 s ein kurzer Pfiff, 2,2 s ein Kessel, der zum Kochen kommt.", en: "How long the whole sound lasts, from the bubbling until it stops: 1 s a short whistle, 2.2 s a kettle coming to the boil." } },
    rise: { type: "number", min: 0.1, max: 0.8, step: 0.05, default: 0.5, label: { de: "Anlauf", en: "Build-up" },
      describe: { de: "Welcher Teil der Dauer vergeht, bis die Pfeife voll pfeift: 0,1 pfeift fast sofort, 0,5 erst brodeln, dann pfeifen, 0,8 ein langes Anschwellen.", en: "Which share of the duration passes before the whistle is at full blast: 0.1 whistles almost at once, 0.5 bubbles first, then whistles, 0.8 a long swell." } },
    steam: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Dampf", en: "Steam" },
      describe: { de: "Wie laut Dampf und Brodeln unter der Pfeife sind: 0 nur die Pfeife, 0,5 ein Kessel auf dem Herd, 1 ein zischender Dampfstoß.", en: "How loud the steam and bubbling are under the whistle: 0 the whistle alone, 0.5 a kettle on the stove, 1 a hissing burst of steam." } },
    flutter: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Flattern", en: "Flutter" },
      describe: { de: "Wie stark der Pfeifton zittert, weil der Dampf ungleichmäßig kommt: 0 ein ruhiger Ton, 0,4 ein Kessel, 1 eine wild flatternde Pfeife.", en: "How much the whistle wavers because the steam comes unevenly: 0 a steady tone, 0.4 a kettle, 1 a wildly fluttering whistle." } },
  },
  presets: {
    "stove-top": { label: { de: "Herdkessel", en: "Stove-top kettle" }, values: { pitch: 1800, whistle: "two", rise: 0.5, steam: 0.5 } },
    "old-kettle": { label: { de: "Alter Kessel", en: "Old kettle" }, values: { pitch: 1050, whistle: "one", rise: 0.6, steam: 0.8, flutter: 0.7 } },
    shrill: { label: { de: "Schrille Pfeife", en: "Shrill whistle" }, values: { pitch: 2700, whistle: "one", rise: 0.15, steam: 0.2, flutter: 0.2, seconds: 1.4 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), dauer = Math.min(p.seconds, MAX), s = buffer(dauer), n = s.length;
    // The build-up ends at `rise`; the kettle is lifted 0.25 s before the end, then the whistle dies within about 0.15 s
    const voll = Math.max(0.08, p.rise * dauer), ab = Math.max(voll + 0.1, dauer - 0.25);
    const zitter = smooth(rng(seed + 1), dauer, 0.035), zug = smooth(rng(seed + 2), dauer, 0.18), blasen = smooth(rng(seed + 3), dauer, 0.012);
    const toene = p.whistle === "two" ? [{ k: 1, a: 1 }, { k: TERZ, a: 0.7 }] : [{ k: 1, a: 1 }];
    const oszis = toene.map(() => new Osc("sine", r()));
    const hiss = new Biquad("bandpass", 4000, 0.8), hp = new Biquad("highpass", 1500, 0.7);
    const brodel = new Biquad("bandpass", 260, 1.2), dumpf = new Biquad("lowpass", 120, 0.7);
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      // How far the whistle has come (0 silent, 1 full blast): it starts at a third of the build-up and swells
      const x = Math.min(1, Math.max(0, (t - voll / 3) / (voll * 2 / 3))), auf = x * x * (3 - 2 * x);
      const weg = t < ab ? 1 : Math.exp(-(t - ab) / 0.04);
      // The tone slides up about a fifth while it builds, then wavers with the steam
      const wackel = 1 + (zitter(t) - 0.5) * 0.03 * p.flutter;
      const f = p.pitch * (0.68 + 0.32 * auf) * wackel;
      const pegel = auf * weg * (1 - 0.5 * p.flutter * (1 - zug(t)));
      let w = 0;
      toene.forEach(({ k, a }, j) => { w += oszis[j].next(f * k) * a; });
      // The steam: a hiss that grows with the boil and goes on a little after the whistle stops; the water: a low
      // rumble with bubbles that fades as the whistle takes over
      const dampfAuf = Math.min(1, 0.2 + t / voll), dampfWeg = t < ab ? 1 : Math.exp(-(t - ab) / 0.05);
      hiss.set(2500 + 3000 * auf, 0.8);
      const zisch = hiss.run(hp.run(white(r))) * dampfAuf * dampfWeg * (0.6 + 0.4 * zug(t));
      const wasser = (brodel.run(white(r)) * (0.3 + 0.7 * blasen(t)) + dumpf.run(white(r)) * 0.6) * (1 - 0.6 * auf) * dampfWeg;
      s[i] = w * pegel * 0.5 + (zisch * 1.4 + wasser * 1.2) * p.steam;
    }
    return s;
  },
});
