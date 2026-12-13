import { Biquad, buffer, envelope, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Turns of the cup wheel per second for each metre per second of wind
const DREHUNG = 0.35;

export const anemometer = defineSound({
  id: "anemometer", category: "ambience",
  title: { de: "Windmesser", en: "Anemometer" },
  description: {
    de: "Ein Schalenkreuz-Windmesser auf einem Mast als nahtlose Schleife: das schnelle Rauschen der vorbeiziehenden Schalen, ein feines Surren im Lager, ein leises Ticken des Zählers bei jeder Umdrehung und der Wind darum. Für Wetterstationen, Flugplätze, Leuchttürme und Forschungsschiffe.",
    en: "A cup anemometer on a mast as a seamless loop: the quick swish of the passing cups, a fine whirr in the bearing, a soft tick of the counter on every turn and the wind around it. For weather stations, airfields, lighthouses and research ships.",
  },
  params: {
    wind: { type: "number", min: 2, max: 20, step: 0.5, default: 6, unit: "m/s", label: { de: "Wind", en: "Wind" },
      describe: { de: "Wie schnell der Wind weht und damit das Schalenkreuz dreht: 3 m/s ein laues Lüftchen (etwa eine Umdrehung je Sekunde), 6 m/s frischer Wind, 16 m/s Sturm (ein schnelles Flattern).", en: "How fast the wind blows and so how fast the cups turn: 3 m/s a light breeze (about one turn per second), 6 m/s a fresh wind, 16 m/s a gale (a quick flutter)." } },
    cups: { type: "choice", options: ["3", "4"], default: "3", label: { de: "Schalen", en: "Cups" },
      labels: { "3": { de: "Drei Schalen", en: "Three cups" }, "4": { de: "Vier Schalen", en: "Four cups" } },
      describe: { de: "Wie viele Schalen am Kreuz sitzen: drei bei heutigen Windmessern, vier bei alten; jede Schale rauscht einmal je Umdrehung vorbei.", en: "How many cups the wheel carries: three on today's anemometers, four on old ones; each cup swishes past once per turn." } },
    swish: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Schalen-Rauschen", en: "Swish" },
      describe: { de: "Das Rauschen der vorbeiziehenden Schalen (um 650 bis 1300 Hz, höher bei mehr Wind), das bei jeder Schale anschwillt: 0 keines, 0,6 deutlich, 1 kräftig.", en: "The swish of the passing cups (around 650 to 1300 Hz, higher in more wind), swelling with every cup: 0 none, 0.6 clear, 1 strong." } },
    tick: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Zähler", en: "Counter" },
      describe: { de: "Das leise Ticken des Zählwerks, einmal je Umdrehung (ein kurzer Klick um 3,4 kHz): 0 keines (ein stiller Sensor), 0,4 leise, 1 ein altes mechanisches Zählwerk.", en: "The soft tick of the counter, once per turn (a short click around 3.4 kHz): 0 none (a silent sensor), 0.4 soft, 1 an old mechanical counter." } },
    gusts: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Böen", en: "Gusts" },
      describe: { de: "Der Wind um den Mast (tiefes Rauschen um 250 bis 700 Hz), der langsam an- und abschwillt: 0 still, 0,4 leise Böen, 1 kräftige Böen.", en: "The wind around the mast (low noise around 250 to 700 Hz), swelling and easing slowly: 0 still, 0.4 soft gusts, 1 strong gusts." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    breeze: { label: { de: "Lüftchen", en: "Breeze" }, values: { wind: 3, swish: 0.5, gusts: 0.3 } },
    gale: { label: { de: "Sturm", en: "Gale" }, values: { wind: 16, swish: 0.8, tick: 0.2, gusts: 0.9 } },
    "old-counter": { label: { de: "Altes Zählwerk", en: "Old counter" }, values: { wind: 5, cups: "4", tick: 0.9 } },
    rooftop: { label: { de: "Auf dem Dach", en: "Rooftop" }, values: { wind: 8, tick: 0, gusts: 0.6 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge), schalen = Number(p.cups);
    // A whole number of turns per loop, so the cups and ticks line up at the seam
    const turns = Math.max(1, Math.round(p.seconds * p.wind * DREHUNG)), periode = p.seconds / turns, takt = periode / schalen;
    // Bearing: a faint whirr that rises with the speed, always on so the loop stays audible
    const lager = new Biquad("bandpass", 1800 + 60 * p.wind, 5), brumm = new Osc("sine", r());
    for (let i = 0; i < s.length; i++) s[i] = lager.run(white(r)) * 0.25 + brumm.next(40 / periode) * 0.02;
    // Swish: noise around 650-1300 Hz, swelling each time a cup passes
    if (p.swish > 0) {
      const bp = new Biquad("bandpass", 550 + 40 * p.wind, 1.3), wanken = smooth(r, laenge, 0.9);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, w = 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / takt);
        s[i] += bp.run(white(r)) * p.swish * 0.8 * (0.25 + 0.75 * w * w) * (0.85 + 0.3 * wanken(t));
      }
    }
    // Tick: a short click around 3.4 kHz once per turn, when the magnet passes the counter
    if (p.tick > 0) {
      for (let k = 0; k * periode < laenge; k++) {
        const at = Math.round((k + 0.25) * periode * RATE), laut = p.tick * 0.7 * (0.9 + 0.2 * r()), a = new Osc("sine", r());
        const hp = new Biquad("highpass", 5000, 0.8);
        for (let i = 0; i < 0.012 * RATE && at + i < s.length; i++) {
          const t = i / RATE;
          s[at + i] += (a.next(3400) * envelope(t, 0.0003, 0.002) + hp.run(white(r)) * envelope(t, 0.0002, 0.0008) * 0.6) * laut;
        }
      }
    }
    // Gusts: low wind noise around the mast, swelling and easing slowly
    if (p.gusts > 0) {
      const bp = new Biquad("bandpass", 450, 0.8), boe = smooth(r, laenge, 1.6), zittern = smooth(r, laenge, 0.25);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, g = boe(t);
        s[i] += bp.run(white(r)) * p.gusts * 1.1 * (0.15 + 0.85 * g * g) * (0.85 + 0.3 * zittern(t));
      }
    }
    return s;
  },
});
