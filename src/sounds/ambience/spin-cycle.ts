import { Biquad, buffer, envelope, grains, LowPass, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const spinCycle = defineSound({
  id: "spin-cycle", category: "ambience",
  title: { de: "Waschmaschine", en: "Washing machine" },
  description: {
    de: "Eine Frontlader-Waschmaschine im Betrieb als nahtlose Schleife: beim Waschen dreht die Trommel langsam hin und her, Wäsche fällt mit dumpfen Schlägen und Wasser schwappt; beim Schleudern heult der Motor hoch und die Trommel rauscht und brummt. Für Waschsalons, Wohnungen, Hotels und Alltagsszenen.",
    en: "A front-loading washing machine at work as a seamless loop: washing, the drum turns slowly back and forth, the laundry drops with dull thuds and water sloshes; spinning, the motor whines high and the drum rushes and hums. For laundromats, flats, hotels and everyday scenes.",
  },
  params: {
    phase: { type: "choice", options: ["wash", "spin"], default: "wash", label: { de: "Gang", en: "Phase" },
      labels: { wash: { de: "Waschen", en: "Wash" }, spin: { de: "Schleudern", en: "Spin" } },
      describe: { de: "Was die Maschine gerade tut: Waschen, die Trommel dreht mit etwa 50 U/min einige Sekunden in eine Richtung, hält kurz und dreht zurück; Schleudern, sie dreht schnell mit der eingestellten Drehzahl.", en: "What the machine is doing: wash, the drum turns at about 50 rpm in one direction for a few seconds, stops briefly and turns back; spin, it turns fast at the set speed." } },
    rpm: { type: "integer", min: 400, max: 1600, step: 100, default: 1200, label: { de: "Schleuderdrehzahl (U/min)", en: "Spin speed (rpm)" },
      describe: { de: "Drehzahl der Trommel beim Schleudern: 400 schonend für Wolle, 1200 üblich, 1600 sehr schnell. Der Motor heult zwölfmal so schnell (80 bis 320 Hz). Beim Waschen ohne Wirkung.", en: "Drum speed when spinning: 400 gentle for wool, 1200 usual, 1600 very fast. The motor whines twelve times as fast (80 to 320 Hz). No effect when washing." } },
    load: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Beladung", en: "Load" },
      describe: { de: "Wie voll die Trommel ist: beim Waschen dumpfe Schläge der fallenden Wäsche (um 120 Hz) und Schwappen, beim Schleudern ein tieferes Rauschen. 0 leer, 0,6 üblich, 1 randvoll.", en: "How full the drum is: when washing, dull thuds of falling laundry (around 120 Hz) and sloshing; when spinning, a deeper rush. 0 empty, 0.6 usual, 1 packed full." } },
    imbalance: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Unwucht", en: "Imbalance" },
      describe: { de: "Wie ungleich die Wäsche verteilt ist: das Brummen schwillt einmal je Umdrehung an und das Gehäuse klappert leise. 0 ruhig, 0,3 leicht, 1 die Maschine rumpelt und klappert deutlich.", en: "How unevenly the laundry sits: the hum swells once per turn and the casing rattles softly. 0 calm, 0.3 slight, 1 the machine rumbles and rattles clearly." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger. Beim Waschen passt immer eine ganze Zahl von Hin- und Rückdrehungen hinein.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably. When washing, a whole number of turns back and forth always fits in." } },
  },
  presets: {
    washing: { label: { de: "Waschen", en: "Washing" }, values: { phase: "wash" } },
    spinning: { label: { de: "Schleudern", en: "Spinning" }, values: { phase: "spin", rpm: 1400, load: 0.5, imbalance: 0.2 } },
    wool: { label: { de: "Wollwäsche", en: "Wool" }, values: { phase: "spin", rpm: 400, load: 0.3, imbalance: 0.1 } },
    unbalanced: { label: { de: "Unwucht", en: "Unbalanced" }, values: { phase: "spin", rpm: 1000, load: 0.9, imbalance: 1 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge);
    const tief = new LowPass(), brumm = smooth(r, laenge, 0.7);
    if (p.phase === "wash") {
      // A whole number of strokes per loop: the drum turns one way for about 3.2 s, stops for a third of that and turns back
      const strokes = Math.max(1, Math.round(p.seconds / 4.2)), hub = p.seconds / strokes, dreh = hub * 0.76;
      const umdrehung = 60 / 50, motor = new Osc("sine", 0), oberton = new Osc("sine", 0.4), wasser = new Biquad("bandpass", 450, 0.7), wasser2 = new Biquad("lowpass", 900, 0.7);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, u = t % hub, an = u < dreh ? Math.min(1, u / 0.3, (dreh - u) / 0.3) : 0;
        // Motor: a soft 120 Hz hum while the drum turns, with a weaker octave
        const f = 120 * (0.85 + 0.15 * an);
        s[i] = (motor.next(f) * 0.05 + oberton.next(f * 2) * 0.02) * an;
        // Water: a slosh that swells once per drum turn while it turns and settles in the pause
        const welle = 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / umdrehung);
        s[i] += (wasser.run(white(r)) * 0.5 + wasser2.run(white(r)) * 0.25) * (0.15 + 0.35 * p.load) * (0.35 + 0.65 * an * welle) * (0.8 + 0.4 * brumm(t));
        // The drum bearing: low rumble, always on so the pause is not silent
        s[i] += tief.run(white(r), 120) * 0.5 * (0.4 + 0.6 * an);
      }
      // Laundry drops: one dull thud per drum turn while it turns, from its own stream
      if (p.load > 0) {
        const q = rng(seed + 1), thud = new Biquad("lowpass", 160, 1.2);
        for (let k = 0; k < strokes; k++) for (let n = 0; (n + 0.6) * umdrehung < dreh - 0.2; n++) {
          const at = Math.round((k * hub + (n + 0.6) * umdrehung + 0.1 * q()) * RATE), laut = p.load * (0.7 + 0.5 * q());
          for (let i = 0; i < 0.25 * RATE && at + i < s.length; i++) s[at + i] += thud.run(white(q)) * envelope(i / RATE, 0.008, 0.05) * 3 * laut;
        }
      }
    } else {
      // Spin: the drum at rpm, the motor twelve times as fast; both whole numbers of turns per loop so the hum lines up at the seam
      const drum = Math.round((p.rpm / 60) * p.seconds) / p.seconds, f = drum * 12;
      const a = new Osc("sine", 0), b = new Osc("sine", 0.3), c = new Osc("saw", 0.6), d = new Osc("sine", 0.2);
      const luft = new Biquad("bandpass", 500 + 0.4 * p.rpm, 0.6), rausch = new Biquad("lowpass", 300 + 400 * (1 - p.load), 0.7);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, w = 0.5 - 0.5 * Math.cos(2 * Math.PI * drum * t), pochen = 1 - 0.6 * p.imbalance + 1.2 * p.imbalance * w;
        // Motor whine: the motor tone with its second harmonic and a thin buzzing edge
        s[i] = (a.next(f) * 0.06 + b.next(f * 2) * 0.03 + c.next(f * 4) * 0.006) * (0.9 + 0.1 * brumm(t));
        // Drum hum at the drum's rate and the rushing of air and water around the drum
        s[i] += d.next(drum * 2) * 0.12 * p.imbalance * w;
        s[i] += luft.run(white(r)) * 0.28 * (0.6 + 0.4 * (p.rpm - 400) / 1200) * pochen;
        s[i] += rausch.run(white(r)) * 0.22 * (0.3 + 0.7 * p.load) * pochen;
        s[i] += tief.run(white(r), 90) * 0.5 * pochen;
      }
      // Casing rattle: little clicks near the top of each wobble, more with imbalance, from their own stream
      if (p.imbalance > 0) {
        const q = rng(seed + 1), turns = Math.round(drum * p.seconds), jede = Math.max(1, Math.round(6 - 5 * p.imbalance));
        for (let k = 0; k < turns; k += jede) {
          grains(s, q, { start: (k + 0.45 + 0.1 * q()) / drum, seconds: 0.25 / drum, count: 2 + Math.round(3 * p.imbalance), hz: 2200 + q() * 1200, q: 3, gain: 1.2 * p.imbalance, grain: 0.0015, shape: "even" });
        }
      }
    }
    return s;
  },
});
