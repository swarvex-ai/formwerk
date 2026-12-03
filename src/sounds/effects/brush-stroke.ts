import { Biquad, buffer, envelope, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The brush: centre of the bristle hiss, its width, how loud it sits
const PINSEL = {
  fine: { band: 6200, q: 1.4, laut: 0.55 },
  flat: { band: 3400, q: 1, laut: 0.8 },
  wide: { band: 1900, q: 0.8, laut: 1 },
} as const;

// The ground: how coarse its grain comes through (period of the wobble, depth), the band shift, the drum of a stretched canvas
const GRUND = {
  canvas: { korn: 0.009, tiefe: 0.7, hz: 1, trommel: 1 },
  paper: { korn: 0.004, tiefe: 0.3, hz: 1.15, trommel: 0 },
  wall: { korn: 0.016, tiefe: 1, hz: 0.8, trommel: 0 },
} as const;

// The effects budget is 2.5 s: painting wished longer holds as many strokes as fit into it.
const LAENGSTE = 2.45;

export const brushStroke = defineSound({
  id: "brush-stroke", category: "effects",
  title: { de: "Pinselstriche", en: "Brush strokes" },
  description: {
    de: "Mit dem Pinsel malen: Strich um Strich hin und her über Leinwand, Papier oder Wand, trocken kratzig oder nass und weich, auf Wunsch mit zwei Klopfern am Wasserglas vorweg; für Malerateliers, Kunst-Apps, Renovieren und Bastelspiele.",
    en: "Painting with a brush: stroke after stroke back and forth over canvas, paper or a wall, dry and scratchy or wet and soft, optionally with two taps on the water jar first; for painters' studios, art apps, decorating and craft games.",
  },
  params: {
    seconds: { type: "number", min: 0.5, max: 2.5, step: 0.1, default: 1.4, unit: "s", label: { de: "Malzeit", en: "Painting time" },
      describe: { de: "Wie lange gemalt wird: 0,5 s ein, zwei Striche, 1,4 s eine kurze Fläche, 2,5 s eine lange Folge; die Klopfer vorweg gehen von dieser Zeit ab.", en: "How long the painting goes on: 0.5 s one or two strokes, 1.4 s a small patch, 2.5 s a long run; the taps first come out of this time." } },
    speed: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Tempo", en: "Speed" },
      describe: { de: "Striche pro Sekunde: 0 langsame, ruhige Striche (etwa 1,5), 0,5 gleichmäßiges Malen (etwa 3), 1 schnelles Tupfen und Wischen (etwa 6).", en: "Strokes per second: 0 slow, calm strokes (about 1.5), 0.5 steady painting (about 3), 1 quick dabbing and swiping (about 6)." } },
    wetness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Nässe", en: "Wetness" },
      describe: { de: "Wie nass der Pinsel ist: 0 fast trocken, ein helles, kratziges Schaben; 0,5 gut beladen; 1 sehr nass, ein weiches, dunkleres Streichen mit leisem Schmatzen am Anfang jedes Strichs.", en: "How wet the brush is: 0 almost dry, a bright, scratchy scrape; 0.5 well loaded; 1 very wet, a soft, darker swish with a faint smack at the start of each stroke." } },
    brush: { type: "choice", options: ["fine", "flat", "wide"], default: "flat", label: { de: "Pinsel", en: "Brush" },
      labels: { fine: { de: "Feiner Haarpinsel", en: "Fine round" }, flat: { de: "Flachpinsel", en: "Flat brush" }, wide: { de: "Breiter Malerpinsel", en: "Wide decorator's brush" } },
      describe: { de: "Der Pinsel: feiner Haarpinsel leise und hell um 6 kHz, Flachpinsel ein mittleres Streichen um 3,5 kHz, breiter Malerpinsel ein volles, tiefes Rauschen um 2 kHz; so klingen sie trocken, nasse Farbe senkt sie um bis zu eine Oktave.", en: "The brush: fine round quiet and bright around 6 kHz, flat brush a medium swish around 3.5 kHz, wide decorator's brush a full, low rush around 2 kHz; that is how they sound dry, wet paint takes them up to an octave lower." } },
    surface: { type: "choice", options: ["canvas", "paper", "wall"], default: "canvas", label: { de: "Malgrund", en: "Surface" },
      labels: { canvas: { de: "Leinwand", en: "Canvas" }, paper: { de: "Papier", en: "Paper" }, wall: { de: "Wand", en: "Wall" } },
      describe: { de: "Worauf gemalt wird: Leinwand körnig mit einem leisen, dumpfen Trommeln des gespannten Stoffs beim Aufsetzen, Papier glatt und etwas heller, Wand rau und tiefer wie Putz.", en: "What is painted on: canvas grainy with a faint, dull drum of the stretched cloth as the brush lands, paper smooth and a little brighter, wall rough and lower like plaster." } },
    tap: { type: "boolean", default: false, label: { de: "Klopfen", en: "Tap" },
      describe: { de: "Ob der Pinsel vorher zweimal an den Rand des Wasserglases klopft: zwei kurze, helle Klicks um 3 kHz, dann beginnt das Malen.", en: "Whether the brush first taps twice on the rim of the water jar: two short, bright clicks around 3 kHz, then the painting begins." } },
  },
  presets: {
    "oil-canvas": { label: { de: "Öl auf Leinwand", en: "Oil on canvas" }, values: { brush: "flat", surface: "canvas", wetness: 0.4 } },
    watercolour: { label: { de: "Aquarell", en: "Watercolour" }, values: { brush: "fine", surface: "paper", wetness: 0.9, speed: 0.3, tap: true } },
    "wall-paint": { label: { de: "Wand streichen", en: "Painting a wall" }, values: { brush: "wide", surface: "wall", wetness: 0.7, speed: 0.35, seconds: 2.2 } },
    "dry-brush": { label: { de: "Trockener Pinsel", en: "Dry brush" }, values: { wetness: 0, speed: 0.8, seconds: 1 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), pin = PINSEL[p.brush as keyof typeof PINSEL], grund = GRUND[p.surface as keyof typeof GRUND];
    const ende = Math.min(p.seconds, LAENGSTE), s = buffer(ende);
    const zyklus = 1 / (1.5 + 4.5 * p.speed), nass = p.wetness;
    const koerner = smooth(r, ende + 0.05, grund.korn);
    // 1. Two taps of the ferrule on the rim of the jar: a short glassy click, a pair of partials around 3 kHz
    let zeit = 0.015;
    if (p.tap) {
      for (let k = 0; k < 2; k++) {
        const a = new Osc("sine", r()), b = new Osc("sine", r()), f = 2900 * (0.96 + 0.08 * r()), at = Math.round(zeit * RATE);
        for (let i = 0; i < 0.06 * RATE && at + i < s.length; i++) {
          const t = i / RATE;
          s[at + i] += (a.next(f) + 0.6 * b.next(f * 1.47)) * envelope(t, 0.0005, 0.012) * 0.5;
        }
        zeit += 0.09 + 0.03 * r();
      }
      zeit += 0.07;
    }
    // 2. The strokes: back and forth, a short lift between them and a longer one every few strokes for fresh paint.
    // Each stroke is noise through two band-passes of the brush's band (lower when wet), the grain of the ground
    // wobbling through it, swelling with the pressure in the middle; a dry brush scrapes, a wet one swishes.
    const hzBasis = pin.band * grund.hz * (1 - 0.5 * nass), tiefe = grund.tiefe * (1 - 0.55 * nass);
    let n = 0, neu = 3 + Math.floor(r() * 3);
    for (;;) {
      const len = Math.min(Math.max(0.12, zyklus * (0.7 + 0.15 * r())), ende - 0.03 - zeit);
      if (len < 0.08) break;
      const hin = n % 2 === 0, hz = hzBasis * (hin ? 1 : 0.9) * (0.92 + 0.16 * r()), amp = pin.laut * (0.75 + 0.35 * r()) * (hin ? 1 : 0.85);
      const bp = new Biquad("bandpass", hz, pin.q), paar = new Biquad("bandpass", hz, pin.q), oben = new Biquad("lowpass", hz * 1.8), weich = new Biquad("lowpass", 700), weich2 = new Biquad("lowpass", 700), klatsch = new Biquad("bandpass", 1100, 1.2);
      const trommel = new Osc("sine", r()), dumpf = 110 + 30 * r(), an = 0.015 + 0.015 * r() + 0.02 * nass, aus = 0.03 + 0.02 * r();
      const a = Math.round(zeit * RATE), m = Math.round(len * RATE);
      for (let j = 0; j < m && a + j < s.length; j++) {
        const u = j / RATE, x = u / len, hue = Math.min(1, u / an, (len - u) / aus);
        if (hue <= 0) continue;
        const druck = 0.7 + 0.3 * Math.sin(Math.PI * x);
        let y = oben.run(bp.run(paar.run(white(r)))) * (1 - tiefe + tiefe * 2 * koerner(zeit + u));
        // A wet brush adds a soft, low smear under the bristles and a faint smack as it lands
        y += weich2.run(weich.run(white(r))) * nass * 0.5;
        if (u < 0.03) y += klatsch.run(white(r)) * envelope(u, 0.001, 0.006) * nass * 1.2;
        // The stretched canvas gives a faint, dull drum as the brush presses on it
        if (grund.trommel && u < 0.12) y += trommel.next(dumpf) * envelope(u, 0.004, 0.03) * 0.25 * pin.laut;
        s[a + j] += y * hue * druck * amp;
      }
      let luecke = zyklus * (0.15 + 0.1 * r());
      if (++n >= neu) { luecke = 0.12 + 0.1 * r(); n = 0; neu = 3 + Math.floor(r() * 3); }
      zeit += len + luecke;
    }
    return s;
  },
});
