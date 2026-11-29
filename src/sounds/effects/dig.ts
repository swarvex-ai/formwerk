import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const dig = defineSound({
  id: "dig", category: "effects",
  title: { de: "Graben", en: "Dig" },
  description: {
    de: "Ein Spatenstich in Gartenerde: der Stiefel tritt auf das Spatenblatt, das Blatt knirscht in den Boden, dann wird die Erde ausgeworfen und fällt auf den Haufen.",
    en: "One spade cut into garden soil: the boot steps on the blade, the blade crunches into the ground, then the soil is thrown and lands on the heap.",
  },
  params: {
    cut: { type: "number", min: 0.15, max: 0.5, step: 0.01, default: 0.3, unit: "s", label: { de: "Stich", en: "Cut" },
      describe: { de: "Wie lange das Blatt in den Boden fährt: 0,15 s ein kurzer Stich in lockere Erde, 0,3 s üblich, 0,5 s ein tiefer Stich in festen Boden.", en: "How long the blade takes to sink in: 0.15 s a short cut into loose soil, 0.3 s usual, 0.5 s a deep cut into firm ground." } },
    wetness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Nässe", en: "Wetness" },
      describe: { de: "Wie nass die Erde ist: 0 trockener, krümeliger Boden (hell und rieselnd), 0,4 Gartenerde, 1 nasser Lehm (dumpf, schwere Klumpen).", en: "How wet the soil is: 0 dry, crumbly ground (bright and trickling), 0.4 garden soil, 1 wet clay (dull, heavy clods)." } },
    stones: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Steine", en: "Stones" },
      describe: { de: "Wie viele Kiesel das Blatt streift: 0 keine, 0,3 ein paar helle Klicks, 1 steiniger Boden voller Klicks.", en: "How many pebbles the blade scrapes: 0 none, 0.3 a few bright clicks, 1 stony ground full of clicks." } },
    step: { type: "boolean", default: true, label: { de: "Tritt", en: "Step" },
      describe: { de: "Der Stiefel tritt zuerst auf das Spatenblatt: ein dumpfer Stoß mit einem kurzen Klingen des Stahls.", en: "The boot steps on the blade first: a dull thump with a short ring of the steel." } },
    toss: { type: "boolean", default: true, label: { de: "Auswurf", en: "Toss" },
      describe: { de: "Die Erde wird ausgeworfen und fällt nach einer kurzen Pause auf den Haufen.", en: "The soil is thrown and lands on the heap after a short pause." } },
  },
  presets: {
    garden: { label: { de: "Garten", en: "Garden" }, values: { wetness: 0.4 } },
    sand: { label: { de: "Sand", en: "Sand" }, values: { wetness: 0, stones: 0, cut: 0.2 } },
    clay: { label: { de: "Lehm", en: "Clay" }, values: { wetness: 1, stones: 0, cut: 0.45 } },
    rocky: { label: { de: "Steiniger Boden", en: "Rocky ground" }, values: { wetness: 0.2, stones: 0.9 } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const r = rng(seed), w = p.wetness;
    const t0 = p.step ? 0.06 : 0.01;
    const land = t0 + p.cut + 0.4;
    const s = buffer(p.toss ? land + 0.75 : t0 + p.cut + 0.25);
    // Der Stiefel tritt auf das Blatt: ein dumpfer Stoß, ein kurzes Klingen des Stahls und ein hoher Tick
    if (p.step) {
      const lp = new LowPass(), o = new Osc("sine", r());
      for (let i = 0; i < 0.25 * RATE; i++) {
        const t = i / RATE;
        s[i] += lp.run(white(r), 220) * envelope(t, 0.002, 0.03) * 1.1 + o.next(85) * envelope(t, 0.002, 0.04) * 0.25;
        s[i] += Math.sin(2 * Math.PI * 1150 * t) * envelope(t, 0.0005, 0.012) * 0.12;
      }
    }
    // Das Blatt fährt in den Boden: ein fallendes Band, das bei nasser Erde tiefer sitzt
    const a = Math.round(t0 * RATE), n = Math.round(p.cut * RATE);
    const bp = new Biquad("bandpass", 1500, 0.9), rough = smooth(r, p.cut + 0.1, 0.02);
    for (let i = 0; i < n + 0.08 * RATE && a + i < s.length; i++) {
      const u = Math.min(1, i / n), t = i / RATE;
      bp.set((1900 - 1100 * u) * (1 - 0.45 * w), 0.9);
      const level = (i < n ? Math.min(1, t / 0.02) : Math.exp(-(i - n) / RATE / 0.02)) * (0.55 + 0.45 * rough(t));
      s[a + i] += bp.run(white(r)) * level * 0.6;
    }
    // Das Knirschen im Boden
    grains(s, r, { start: t0, seconds: p.cut, count: Math.round(p.cut * (120 - 70 * w)), hz: 2400 - 1200 * w, q: 1.4, gain: 0.5, grain: 0.0012 });
    // Kiesel, die das Blatt streift (eigener Strom, so dass sie nichts am Cut verschieben)
    if (p.stones > 0) {
      const r3 = rng(seed + 2);
      grains(s, r3, { start: t0, seconds: p.cut, count: Math.round(p.stones * 14), hz: 3800, q: 4, gain: 1.2, grain: 0.002 });
    }
    // Die Erde wird ausgeworfen und landet auf dem Haufen nach einer kurzen Pause (eigener Strom)
    if (p.toss) {
      const b = Math.round(land * RATE), lp = new LowPass(), r2 = rng(seed + 1);
      for (let i = 0; i < 0.3 * RATE && b + i < s.length; i++) {
        s[b + i] += lp.run(white(r2), 260) * envelope(i / RATE, 0.004, 0.05 + 0.04 * w) * (1.6 + 1.2 * w);
      }
      grains(s, r2, { start: land, seconds: 0.45 - 0.2 * w, count: Math.round(55 - 35 * w), hz: 1400 - 700 * w, q: 1, gain: 0.7, grain: 0.0015 + 0.003 * w, shape: "front" });
    }
    // Der Schwung ist Stille vor dem Aufschlag; der letzte Rest klingt mit einem hochgestossenen Cosinus aus
    const ende = Math.min(s.length, Math.round(0.02 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
