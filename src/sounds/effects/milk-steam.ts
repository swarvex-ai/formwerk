import { Biquad, buffer, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the effects category (tests/core/sounds.test.ts). */
const MAX = 2.5;
// The dry blast before the wand goes into the milk, and the pause after it
const PURGE = 0.25, PAUSE = 0.12;

export const milkSteam = defineSound({
  id: "milk-steam", category: "effects",
  title: { de: "Milchaufschäumen", en: "Milk steaming" },
  description: {
    de: "Die Dampflanze einer Espressomaschine schäumt Milch im Kännchen auf: erst ein kurzer Stoß trockener Dampf, dann ein reißendes, zischendes Schlürfen, solange die Düse an der Oberfläche Luft zieht, danach ein tieferes, gleichmäßiges Rauschen, wenn sie eintaucht, das mit der Hitze höher wird. Für Cafés, Küchen und Bars.",
    en: "The steam wand of an espresso machine froths milk in a jug: first a short blast of dry steam, then a tearing, hissing slurp while the tip draws in air at the surface, then a deeper, even roar once it dips in, rising as the milk gets hot. For cafés, kitchens and bars.",
  },
  params: {
    seconds: { type: "number", min: 0.8, max: 2.1, step: 0.1, default: 2, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange die Lanze in der Milch dampft, ohne den Stoß davor: 1 s ein kurzer Ausschnitt, 2 s ein Kännchen, das aufgeschäumt wird.", en: "How long the wand steams in the milk, without the blast before it: 1 s a short clip, 2 s a jug being frothed." } },
    stretch: { type: "number", min: 0, max: 0.8, step: 0.05, default: 0.35, label: { de: "Schäumen", en: "Stretching" },
      describe: { de: "Welcher Teil der Dauer die Düse an der Oberfläche Luft zieht und reißend zischt: 0 gleich eingetaucht (nur heiße Milch), 0,35 ein Latte, 0,7 viel Schaum für einen Cappuccino.", en: "Which share of the duration the tip draws in air at the surface with a tearing hiss: 0 dipped in at once (just hot milk), 0.35 a latte, 0.7 lots of foam for a cappuccino." } },
    jug: { type: "number", min: 0.3, max: 1, step: 0.05, default: 0.6, label: { de: "Kännchen (Liter)", en: "Jug (litres)" },
      describe: { de: "Wie groß das Kännchen ist, in Litern: 0,35 ein kleines für einen Cappuccino (helleres Rauschen um 1,2 kHz), 0,6 üblich, 1 ein großes für mehrere Tassen (tiefer um 700 Hz).", en: "How big the jug is, in litres: 0.35 a small one for one cappuccino (brighter roar around 1.2 kHz), 0.6 usual, 1 a big one for several cups (deeper, around 700 Hz)." } },
    heat: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Hitze", en: "Heat" },
      describe: { de: "Wie heiß die Milch zum Schluss wird: 0 bleibt das Rauschen gleich, 0,4 steigt es gegen Ende etwas an, 1 kreischt überhitzte Milch zum Schluss mit einem hohen Pfeifton.", en: "How hot the milk gets by the end: 0 the roar stays the same, 0.4 it rises a little towards the end, 1 overheated milk screeches with a high whine at the end." } },
    purge: { type: "choice", options: ["none", "before"], default: "before", label: { de: "Ausblasen", en: "Purge" },
      labels: { none: { de: "Ohne", en: "None" }, before: { de: "Vorher", en: "Before" } },
      describe: { de: "Vorher: ein kurzer Stoß trockener Dampf ins Leere, um das Wasser aus der Lanze zu blasen, dann eine kleine Pause. Ohne: die Lanze dampft gleich in der Milch.", en: "Before: a short blast of dry steam into the air to blow the water out of the wand, then a short pause. None: the wand steams straight in the milk." } },
  },
  presets: {
    latte: { label: { de: "Latte", en: "Latte" }, values: { stretch: 0.35, jug: 0.6, heat: 0.4 } },
    cappuccino: { label: { de: "Cappuccino", en: "Cappuccino" }, values: { stretch: 0.65, jug: 0.35, heat: 0.3 } },
    "hot-milk": { label: { de: "Heiße Milch", en: "Hot milk" }, values: { stretch: 0, jug: 1, heat: 0.5, purge: "none" } },
    overheated: { label: { de: "Überhitzt", en: "Overheated" }, values: { stretch: 0.2, heat: 1 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const vor = p.purge === "before" ? PURGE + PAUSE : 0;
    const dauer = Math.min(p.seconds, MAX - vor - 0.05), s = buffer(vor + dauer + 0.04), n = s.length;
    // The roar of the milk sits at the jug's resonance: 700 Hz for a litre, higher for small jugs
    const f0 = 700 / Math.sqrt(p.jug), schaum = p.stretch * dauer;
    const riss = smooth(rng(seed + 1), dauer + vor, 0.011), zug = smooth(rng(seed + 2), dauer + vor, 0.15);
    const hp = new Biquad("highpass", 1800, 0.7), zisch = new Biquad("bandpass", 5000, 0.8);
    const roar = new Biquad("bandpass", f0, 2), roar2 = new Biquad("bandpass", f0 * 2.4, 3), dumpf = new LowPass();
    const pfeif = new Osc("sine", r()), wobble = new Osc("sine", r());
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      const rausch = white(r);
      if (t < vor) {
        // The purge: a hard, bright blast that opens in 15 ms and stops in 30 ms, then silence
        const a = t < PURGE ? Math.min(1, t / 0.015) : Math.exp(-(t - PURGE) / 0.03);
        s[i] = zisch.run(hp.run(rausch)) * a * 1.3;
        continue;
      }
      const u = t - vor;
      // The valve opens in 30 ms and closes in the last 40 ms
      const ventil = Math.min(1, u / 0.03) * Math.min(1, Math.max(0, (dauer - u) / 0.04));
      // 1 while the tip is at the surface, crossfading to 0 within 0.1 s once it dips in
      const oben = schaum <= 0 ? 0 : Math.min(1, Math.max(0, (schaum - u) / 0.1 + 0.5));
      // How hot the milk is: it climbs over the second half of the time under the surface
      const x = Math.min(1, Math.max(0, (u - schaum) / Math.max(0.2, dauer - schaum))), warm = x * x * p.heat;
      // At the surface: a hiss torn into short slurps by the air it draws in
      const g = riss(t), reissen = g * g * g * 2.5 + 0.15;
      const oberflaeche = zisch.run(hp.run(rausch)) * reissen * oben;
      // Under the surface: a muffled roar at the jug's resonance and a low rumble, rising with the heat
      roar.set(f0 * (1 + 0.5 * warm), 2); roar2.set(f0 * 2.4 * (1 + 0.5 * warm), 3);
      const unten = (roar.run(rausch) * 2.2 + roar2.run(rausch) * 1.1 + dumpf.run(rausch, 220) * 0.5) * (0.8 + 0.2 * zug(t)) * (1 - oben);
      // Overheated milk screeches: a whine two and a half times the roar that wavers a little
      const ton = pfeif.next(f0 * 2.5 * (1 + 0.5 * warm) * (1 + 0.01 * wobble.next(6))) * warm * warm * 0.35;
      s[i] = (oberflaeche * 0.8 + unten + ton) * ventil;
    }
    return s;
  },
});
