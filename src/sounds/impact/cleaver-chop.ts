import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The impact budget is 4 s: chops that do not fit at the chosen pace are left out.
const LAENGSTE = 3.5;

// What is cut: how much wet meat the blade passes, whether a bone cracks first, how hard the blade lands on the block
const CUT = {
  joint: { meat: 1, bone: 0, knock: 1, crisp: 0 },
  bone: { meat: 0.8, bone: 1, knock: 1.1, crisp: 0 },
  mince: { meat: 0.3, bone: 0, knock: 0.55, crisp: 1 },
} as const;

// The block: its lowest mode, how long it rings, and the click of the edge on its face
const BLOCK = {
  wood: { hz: 190, tau: 0.018, click: 2600 },
  plastic: { hz: 520, tau: 0.012, click: 4200 },
} as const;

export const cleaverChop = defineSound({
  id: "cleaver-chop", category: "impact",
  title: { de: "Hackbeil", en: "Cleaver chop" },
  description: {
    de: "Ein Hackbeil fährt durch Fleisch auf den Hackklotz: ein nasser, dumpfer Schlag, das Pochen des Holzes und ein leises Nachklingen der Klinge; durch einen Knochen mit trockenem Knacken davor, oder schnelles, knackiges Hacken von Kräutern und Zwiebeln. Auf Wunsch schiebt die Klinge zum Schluss alles über das Brett. Für Metzgerei, Küche, Markt und Kochspiele.",
    en: "A cleaver goes through meat onto the chopping block: a wet, dull blow, the knock of the wood and a faint ring of the blade; through a bone with a dry crack before it, or fast, crisp mincing of herbs and onions. Optionally the blade scrapes everything across the board at the end. For butcher shops, kitchens, markets and cooking games.",
  },
  params: {
    cut: { type: "choice", options: ["joint", "bone", "mince"], default: "joint", label: { de: "Schnitt", en: "Cut" },
      labels: { joint: { de: "Fleisch", en: "meat" }, bone: { de: "Knochen", en: "bone" }, mince: { de: "Kräuter hacken", en: "mincing" } },
      describe: { de: "Was gehackt wird: Fleisch (ein nasser, satter Schlag bis auf den Klotz), Knochen (erst ein trockenes Knacken, dann der Schlag) oder Kräuter und Zwiebeln (leichte, knackige Schläge, am besten schnell hintereinander).", en: "What is chopped: meat (a wet, full blow down to the block), bone (a dry crack first, then the blow) or herbs and onions (light, crisp taps, best in quick succession)." } },
    chops: { type: "number", min: 1, max: 12, step: 1, default: 3, label: { de: "Hiebe", en: "Chops" },
      describe: { de: "Wie viele Hiebe: 1 ein einzelner Schlag, 3 eine kurze Folge, 12 schnelles Hacken; was bei diesem Takt nicht in 3,5 s passt, entfällt.", en: "How many chops: 1 a single blow, 3 a short run, 12 fast mincing; whatever does not fit into 3.5 s at this pace is left out." } },
    pace: { type: "number", min: 0.12, max: 1.2, step: 0.02, default: 0.55, unit: "s", label: { de: "Takt", en: "Pace" },
      describe: { de: "Zeit von Hieb zu Hieb: 0,12 s flinkes Hacken auf dem Brett, 0,55 s ein ruhiger Rhythmus beim Zerteilen, 1,2 s weit ausgeholte Schläge durch einen Knochen.", en: "Time from chop to chop: 0.12 s nimble mincing on the board, 0.55 s a steady rhythm when jointing, 1.2 s wide swings through a bone." } },
    weight: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Klinge", en: "Blade" },
      describe: { de: "Wie schwer die Klinge ist: 0 ein leichtes Küchenmesser, hell und leise; 0,6 ein übliches Hackbeil; 1 ein schweres Metzgerbeil mit tiefem, lautem Schlag und längerem Klingen.", en: "How heavy the blade is: 0 a light kitchen knife, bright and quiet; 0.6 a usual cleaver; 1 a heavy butcher's cleaver with a deep, loud blow and a longer ring." } },
    block: { type: "choice", options: ["wood", "plastic"], default: "wood", label: { de: "Unterlage", en: "Block" },
      labels: { wood: { de: "Hackklotz aus Holz", en: "wooden block" }, plastic: { de: "Kunststoffbrett", en: "plastic board" } },
      describe: { de: "Worauf gehackt wird: ein dicker Hackklotz aus Holz (tiefes Pochen um 190 Hz) oder ein Schneidbrett aus Kunststoff (heller, hohler Klack um 520 Hz).", en: "What is chopped on: a thick wooden block (a deep knock around 190 Hz) or a plastic cutting board (a brighter, hollow clack around 520 Hz)." } },
    wet: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Saftig", en: "Wet" },
      describe: { de: "Wie nass das Fleisch klingt: 0 trocken, nur der Schlag; 0,6 ein saftiges Klatschen; 1 ein schmatzendes, nasses Platschen.", en: "How wet the meat sounds: 0 dry, only the blow; 0.6 a juicy slap; 1 a squelching, wet splat." } },
    scrape: { type: "boolean", default: false, label: { de: "Abschieben", en: "Scrape" },
      describe: { de: "Ob die flache Klinge zum Schluss alles mit einem rauen Schaben über das Brett schiebt.", en: "Whether the flat of the blade scrapes everything across the board with a rough swipe at the end." } },
  },
  presets: {
    "jointing-meat": { label: { de: "Fleisch zerteilen", en: "Jointing meat" }, values: { cut: "joint", chops: 3, pace: 0.6, weight: 0.7, wet: 0.7 } },
    "through-the-bone": { label: { de: "Durch den Knochen", en: "Through the bone" }, values: { cut: "bone", chops: 2, pace: 0.9, weight: 1, wet: 0.4 } },
    "mincing-herbs": { label: { de: "Kräuter hacken", en: "Mincing herbs" }, values: { cut: "mince", chops: 12, pace: 0.14, weight: 0.25, block: "plastic", wet: 0.1, scrape: true } },
  },
  loop: false, maxSeconds: 4,
  build(p, seed) {
    const r = rng(seed), c = CUT[p.cut as keyof typeof CUT], b = BLOCK[p.block as keyof typeof BLOCK];
    const nachlauf = 0.2 + 0.2 * p.weight + (c.bone ? 0.04 : 0), schaben = p.scrape ? 0.42 : 0, vorlauf = 0.01;
    const n = Math.max(1, Math.min(Math.round(p.chops), Math.floor((LAENGSTE - vorlauf - nachlauf - schaben) / p.pace) + 1));
    const s = buffer(vorlauf + (n - 1) * p.pace + nachlauf + schaben);
    // a heavier blade sinks the block's pitch a little and rings lower and longer
    const hzBlock = b.hz * (1.15 - 0.3 * p.weight), tauBlock = b.tau * (0.8 + 0.5 * p.weight), klinge = 1700 + 900 * (1 - p.weight);
    for (let k = 0; k < n; k++) {
      const hieb = vorlauf + k * p.pace + 0.012 * (r() - 0.5) * (k ? 1 : 0) * Math.min(1, p.pace / 0.3);
      const kraft = (0.45 + 0.55 * p.weight) * (0.85 + 0.15 * r()) * (c.crisp ? 0.75 + 0.25 * r() : 1);
      // 1. A bone cracks first: dry splinters around 1.6 kHz over 18 ms, then the blade goes on into the block
      const knochen = c.bone ? 0.022 : 0;
      if (c.bone) {
        grains(s, r, { start: hieb, seconds: 0.018, count: 14, hz: 1600 + 400 * r(), q: 1.1, gain: 2.2 * kraft, grain: 0.0012, shape: "front" });
        const a = Math.round(hieb * RATE), riss = new Biquad("bandpass", 1100, 0.8);
        for (let j = 0; j < 0.03 * RATE && a + j < s.length; j++) s[a + j] += riss.run(white(r)) * envelope(j / RATE, 0.0004, 0.006) * 1.4 * kraft;
      }
      const a = Math.round((hieb + knochen) * RATE);
      // 2. The meat: a wet, dull slap of the flesh under the blade, with a few juicy crackles on top
      if (c.meat) {
        const lp = new LowPass(), bp = new Biquad("bandpass", 700, 0.9);
        for (let j = 0; j < 0.06 * RATE && a + j < s.length; j++) {
          const t = j / RATE, x = white(r);
          s[a + j] += (lp.run(x, 380) * 2 + bp.run(x) * 0.8) * envelope(t, 0.0015, 0.012 + 0.01 * c.meat) * c.meat * kraft * (0.6 + 0.6 * p.wet);
        }
        if (p.wet > 0) grains(s, r, { start: hieb + knochen + 0.002, seconds: 0.05 + 0.04 * p.wet, count: Math.round(4 + 14 * p.wet), hz: 3200 + 1200 * r(), q: 1.6, gain: 0.9 * p.wet * kraft, grain: 0.0015, shape: "front" });
      }
      // 3. Herbs and onions: a short crisp crunch of the leaves as the edge passes
      if (c.crisp) grains(s, r, { start: hieb, seconds: 0.012, count: 9, hz: 2800 + 800 * r(), q: 1.2, gain: 1.5 * kraft, grain: 0.0008, shape: "front" });
      // 4. The edge lands on the block: a click on its face, the block's own modes and a dull low thump
      const klick = new Biquad("highpass", b.click, 0.8), m1 = new Osc("sine", 0.25), m2 = new Osc("sine", r()), m3 = new Osc("sine", r()), dumpf = new LowPass();
      const hz = hzBlock * (0.96 + 0.08 * r()), z = a + Math.round(0.004 * RATE);
      for (let j = 0; j < tauBlock * 7 * RATE && z + j < s.length; j++) {
        const t = j / RATE;
        s[z + j] += klick.run(white(r)) * envelope(t, 0.0002, 0.0025) * 1.1 * kraft * c.knock;
        s[z + j] += (m1.next(hz) * envelope(t, 0.001, tauBlock) + m2.next(hz * 2.6) * envelope(t, 0.0008, tauBlock * 0.5) * 0.5
          + m3.next(hz * 4.1) * envelope(t, 0.0008, tauBlock * 0.3) * 0.3) * 0.9 * kraft * c.knock;
        s[z + j] += dumpf.run(white(r), 240) * envelope(t, 0.001, 0.02) * 1.6 * kraft * c.knock * (c.crisp ? 0.4 : 1);
      }
      // 5. The blade rings faintly after the blow, higher and shorter on a light knife
      const k1 = new Osc("sine", r()), k2 = new Osc("sine", r()), ring = 0.03 + 0.07 * p.weight;
      for (let j = 0; j < ring * 6 * RATE && z + j < s.length; j++) {
        const t = j / RATE;
        s[z + j] += (k1.next(klinge) + k2.next(klinge * 2.76) * 0.6) * envelope(t, 0.0006, ring) * 0.06 * kraft * c.knock;
      }
    }
    // 6. The scrape: the flat of the blade pushes everything across the board, a rough band rising and falling
    if (p.scrape) {
      const a = Math.round((vorlauf + (n - 1) * p.pace + nachlauf) * RATE), lang = 0.36 * RATE, bp = new Biquad("bandpass", 1400, 1.3);
      for (let j = 0; j < lang && a + j < s.length; j++) {
        const x = j / lang;
        bp.set(1400 + 900 * x, 1.3);
        s[a + j] += bp.run(white(r)) * Math.sin(Math.PI * x) ** 1.5 * 0.22;
      }
      grains(s, r, { start: a / RATE, seconds: 0.34, count: 40, hz: 3400, q: 1.4, gain: 0.15, grain: 0.0008, shape: "bell" });
    }
    return s;
  },
});
