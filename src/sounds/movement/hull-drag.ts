import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white, type Samples } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const hullDrag = defineSound({
  id: "hull-drag", category: "movement",
  title: { de: "Boot an Land ziehen", en: "Hull drag" },
  description: {
    de: "Ein Kanu, Kajak oder kleines Boot wird über Sand, Kies oder Steine ans Ufer gezogen: in ein paar kräftigen Zügen schabt der Rumpf über den Grund, hohl und dumpf aus Kunststoff, klingend aus Aluminium, warm aus Holz; auf Wunsch setzt das Boot zum Schluss mit einem dumpfen Schlag auf.",
    en: "A canoe, kayak or small boat pulled up a shore of sand, gravel or pebbles: in a few strong heaves the hull scrapes over the ground, hollow and dull in plastic, ringing in aluminium, warm in wood; if you like, the boat settles at the end with a dull knock.",
  },
  params: {
    hull: { type: "choice", options: ["plastic", "aluminium", "wood"], default: "plastic", label: { de: "Rumpf", en: "Hull" },
      labels: { plastic: { de: "Kunststoff", en: "Plastic" }, aluminium: { de: "Aluminium", en: "Aluminium" }, wood: { de: "Holz", en: "Wood" } },
      describe: { de: "Woraus der Rumpf ist: Kunststoff klingt hohl und dumpf wie ein Kajak, Aluminium klingt hell nach wie ein Ruderboot aus Blech, Holz klingt warm wie ein altes Kanu.", en: "What the hull is made of: plastic sounds hollow and dull like a kayak, aluminium rings on like a tin rowing boat, wood sounds warm like an old canoe." } },
    shore: { type: "choice", options: ["sand", "gravel", "pebbles"], default: "gravel", label: { de: "Ufer", en: "Shore" },
      labels: { sand: { de: "Sand", en: "Sand" }, gravel: { de: "Kies", en: "Gravel" }, pebbles: { de: "Steine", en: "Pebbles" } },
      describe: { de: "Worüber der Rumpf schabt: Sand ein weiches Rauschen, Kies ein dichtes Knirschen, Steine einzelne klackende Kiesel.", en: "What the hull scrapes over: sand a soft hiss, gravel a dense crunch, pebbles single clacking stones." } },
    heaves: { type: "integer", min: 1, max: 4, default: 2, label: { de: "Züge", en: "Heaves" },
      describe: { de: "In wie vielen Zügen das Boot gezogen wird: 1 ein langer Ruck, 2 üblich, 4 ein schweres Boot, Stück für Stück.", en: "In how many heaves the boat is pulled: 1 one long pull, 2 usual, 4 a heavy boat, bit by bit." } },
    duration: { type: "number", min: 0.6, max: 1.2, step: 0.05, default: 1, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lang alle Züge zusammen dauern: 0,6 s ein kurzes Stück, 1 s üblich, 1,2 s ein langes Stück den Strand hinauf.", en: "How long all heaves take together: 0.6 s a short stretch, 1 s usual, 1.2 s a long way up the beach." } },
    weight: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Gewicht", en: "Weight" },
      describe: { de: "Wie schwer das Boot ist: 0 ein leichtes Kajak (heller), 0,5 ein Kanu, 1 ein schweres Ruderboot (tiefer, mit Grollen).", en: "How heavy the boat is: 0 a light kayak (brighter), 0.5 a canoe, 1 a heavy rowing boat (deeper, with a rumble)." } },
    settle: { type: "boolean", default: true, label: { de: "Aufsetzen", en: "Settle" },
      describe: { de: "Zum Schluss lässt man das Boot los, und es setzt mit einem dumpfen Schlag auf.", en: "At the end the boat is let go and settles with a dull knock." } },
  },
  presets: {
    "kayak-beach": { label: { de: "Kajak am Strand", en: "Kayak on a beach" }, values: { hull: "plastic", shore: "sand", heaves: 1, weight: 0.15, duration: 0.8 } },
    "tin-boat": { label: { de: "Blechboot", en: "Tin boat" }, values: { hull: "aluminium", shore: "pebbles", heaves: 3, weight: 0.7, duration: 1.2 } },
    "old-canoe": { label: { de: "Altes Kanu", en: "Old canoe" }, values: { hull: "wood", shore: "gravel", heaves: 2, weight: 0.5, settle: false } },
  },
  loop: false, maxSeconds: 1.5,
  build(p, seed) {
    const r = rng(seed), d = p.duration, n = p.heaves, aus = p.settle ? 0.25 : 0, s = buffer(d + aus + 0.05);
    const k = 1.4 - 0.6 * p.weight, seg = d / n, zug = seg * 0.78;
    // The pull: each heave swells in, slides and eases off, with a short pause before the next
    const speed = (t: number) => {
      const i = Math.min(n - 1, Math.floor(t / seg)), x = (t - i * seg) / zug;
      return x >= 1 ? 0 : Math.sin(Math.PI * Math.min(1, x / 0.6) / 2) * Math.min(1, (1 - x) / 0.3) * (1 - 0.15 * i / n);
    };
    // The ground under the keel: a hiss for sand, a crunch band for gravel, little noise but clacks for pebbles
    const grund = { sand: { hz: 4200, q: 0.6, g: 0.9, lp: 7000 }, gravel: { hz: 2400, q: 0.9, g: 0.7, lp: 5000 }, pebbles: { hz: 1800, q: 1.2, g: 0.3, lp: 3500 } }[p.shore];
    // The hull answers like a drum: dull and hollow, ringing, or warm
    const moden = { plastic: [[150, 2.5, 1], [430, 3, 0.4]], aluminium: [[360, 14, 0.7], [960, 16, 0.5], [1780, 18, 0.4], [2830, 20, 0.25]], wood: [[230, 4, 0.9], [690, 5, 0.4]] }[p.hull];
    const band = new Biquad("bandpass", grund.hz, grund.q), lp = new LowPass(), rumpf = moden.map(([f, q]) => new Biquad("bandpass", f * k, q));
    const grollen = new Biquad("lowpass", 90 + 60 * (1 - p.weight));
    const anregung = new Float32Array(s.length), steine = new Float32Array(s.length);
    for (let i = 0; i < d * RATE; i++) {
      const t = i / RATE, v = speed(t), x = white(r) * v;
      const g = lp.run(band.run(x), grund.lp) * grund.g;
      anregung[i] = x;
      s[i] += g + grollen.run(x) * 1.5 * p.weight;
    }
    // Grit and stones knocking on the hull: grains along each heave, dense on gravel, few and loud on pebbles
    for (let h = 0; h < n; h++) {
      const a = h * seg + zug * 0.1, len = zug * 0.85;
      if (p.shore === "gravel") grains(steine, r, { start: a, seconds: len, count: Math.round(len * 220), hz: 2900, q: 1.4, gain: 0.5, grain: 0.002, shape: "bell" });
      if (p.shore === "pebbles") grains(steine, r, { start: a, seconds: len, count: Math.round(len * 26), hz: 1600, q: 2, gain: 1.6, grain: 0.006, shape: "bell" });
      if (p.shore === "sand") grains(steine, r, { start: a, seconds: len, count: Math.round(len * 40), hz: 5200, q: 1, gain: 0.15, grain: 0.001, shape: "bell" });
    }
    // The hull rings with every scrape and every stone
    for (let i = 0; i < s.length; i++) {
      let y = 0;
      for (let m = 0; m < rumpf.length; m++) y += rumpf[m].run(anregung[i] + steine[i]) * moden[m][2];
      s[i] += y * 4 + steine[i];
    }
    if (p.settle) {
      // The boat is let go and drops onto the shore: a low knock and one ring of the hull
      const at = Math.round((d + 0.04) * RATE), o = new Osc("sine"), rs = rng(seed + 1), ring = moden.map(([f, q]) => new Biquad("bandpass", f * k, q));
      for (let i = 0; at + i < s.length; i++) {
        const t = i / RATE, x = i < 120 ? white(rs) : 0;
        let y = 0;
        for (let m = 0; m < ring.length; m++) y += ring[m].run(x) * moden[m][2];
        s[at + i] += o.next(moden[0][0] * k * 0.5) * envelope(t, 0.003, 0.04) * 0.8 + y * 2.2;
      }
    }
    return s as Samples;
  },
});
