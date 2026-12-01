import { Biquad, buffer, envelope, LowPass, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const sewingMachine = defineSound({
  id: "sewing-machine", category: "ambience",
  title: { de: "Nähmaschine", en: "Sewing machine" },
  description: {
    de: "Eine Nähmaschine beim Nähen als nahtlose Schleife: je Stich das helle Ticken der Nadel und das Klacken des Fadenhebels, darunter das Surren von Schwungrad und Riemen. Mit Tretantrieb schlägt das Trittbrett alle paar Stiche dumpf, mit Motor brummt ein Elektromotor.",
    en: "A sewing machine at work as a seamless loop: on every stitch the bright tick of the needle and the clack of the take-up lever, beneath it the whirr of the handwheel and the belt. With a treadle the foot board knocks dully every few stitches; with a motor an electric motor hums.",
  },
  params: {
    drive: { type: "choice", options: ["treadle", "electric"], default: "treadle", label: { de: "Antrieb", en: "Drive" },
      labels: { treadle: { de: "Tretantrieb", en: "Treadle" }, electric: { de: "Elektromotor", en: "Electric motor" } },
      describe: { de: "Wie die Maschine läuft: Tretantrieb mit einem dumpfen Schlag des Trittbretts alle vier Stiche (alte Haushalts- und Schneidermaschine), Elektromotor mit einem gleichmäßigen Brummen um 100 Hz.", en: "What drives the machine: a treadle with a dull knock of the foot board every four stitches (an old household or tailor's machine), or an electric motor with an even hum around 100 Hz." } },
    speed: { type: "number", min: 3, max: 16, step: 0.5, default: 7, unit: "Hz", label: { de: "Tempo", en: "Speed" },
      describe: { de: "Stiche je Sekunde: 3 bis 5 langsam mit dem Fuß, 7 üblich, 12 bis 16 eine schnelle Motormaschine.", en: "Stitches per second: 3 to 5 slow by foot, 7 usual, 12 to 16 a fast motor machine." } },
    needle: { type: "number", min: 0.2, max: 1, step: 0.05, default: 0.6, label: { de: "Nadel", en: "Needle" },
      describe: { de: "Wie laut das Ticken der Nadel (um 3 kHz) und das Klacken des Fadenhebels (um 1,2 kHz) je Stich sind: 0,2 leise durch dicken Stoff gedämpft, 0,6 üblich, 1 hart und blechern.", en: "How loud the tick of the needle (around 3 kHz) and the clack of the take-up lever (around 1.2 kHz) are on every stitch: 0.2 soft through thick cloth, 0.6 usual, 1 hard and tinny." } },
    whirr: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Surren", en: "Whirr" },
      describe: { de: "Das Surren von Schwungrad und Riemen (Rauschen um 400 bis 900 Hz), das je Stich ein wenig anschwillt: 0 nur ein leises Grundgeräusch, 0,5 sanft, 1 deutlich.", en: "The whirr of the handwheel and the belt (noise around 400 to 900 Hz), swelling a little on every stitch: 0 only a faint ground noise, 0.5 soft, 1 clear." } },
    driveLevel: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Antriebslautstärke", en: "Drive level" },
      describe: { de: "Wie laut der Antrieb ist: beim Tretantrieb der Schlag des Trittbretts (um 120 Hz), beim Motor das Brummen: 0 nicht zu hören, 0,5 sanft, 1 deutlich.", en: "How loud the drive is: with a treadle the knock of the foot board (around 120 Hz), with a motor its hum: 0 not heard, 0.5 soft, 1 clear." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    treadle: { label: { de: "Tretnähmaschine", en: "Treadle machine" }, values: { drive: "treadle", speed: 5 } },
    electric: { label: { de: "Elektrische Nähmaschine", en: "Electric machine" }, values: { drive: "electric", speed: 12, whirr: 0.6 } },
    heavy: { label: { de: "Dicker Stoff", en: "Heavy cloth" }, values: { speed: 4, needle: 0.3, driveLevel: 0.7 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge);
    // A whole number of treadle cycles (four stitches each) per loop, so every part lines up at the seam
    const tritte = Math.max(1, Math.round((p.seconds * p.speed) / 4)), stiche = tritte * 4, periode = p.seconds / stiche;
    const welle = (t: number) => 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / periode);
    // Faint mechanical ground noise, always on so the loop stays audible
    const tief = new LowPass();
    for (let i = 0; i < s.length; i++) s[i] = tief.run(white(r), 200) * 0.5;
    // Whirr: noise band-passed around 400-900 Hz, swelling once per stitch
    if (p.whirr > 0) {
      const bp = new Biquad("bandpass", 650, 1.3), wellen = smooth(r, laenge, 0.6);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE;
        s[i] += bp.run(white(r)) * p.whirr * 1.2 * (0.7 + 0.3 * welle(t)) * (0.85 + 0.3 * wellen(t));
      }
    }
    // Every stitch: the needle tick (~3 kHz, 12 ms) and a quarter stitch later the take-up clack (~1.2 kHz, 25 ms)
    for (let k = 0; k * periode < laenge; k++) {
      const at = Math.round(k * periode * RATE), laut = p.needle * (0.9 + 0.2 * r());
      const a = new Osc("sine", r()), b = new Osc("sine", r()), f = 3000 * (0.96 + 0.08 * r());
      for (let i = 0; i < 0.03 * RATE && at + i < s.length; i++) {
        const t = i / RATE;
        s[at + i] += (a.next(f) + 0.5 * b.next(f * 1.53)) * envelope(t, 0.0003, 0.004) * laut * 0.9;
      }
      const at2 = at + Math.round(periode * 0.25 * RATE), c = new Osc("sine", r()), d = new Osc("sine", r()), g = 1200 * (0.96 + 0.08 * r());
      for (let i = 0; i < 0.06 * RATE && at2 + i < s.length; i++) {
        const t = i / RATE;
        s[at2 + i] += (c.next(g) + 0.6 * d.next(g * 2.17)) * envelope(t, 0.0005, 0.008) * laut * 0.8;
      }
    }
    if (p.drive === "treadle") {
      // Foot board knock once every four stitches, dull wood around 120 Hz
      for (let k = 0; k * 4 * periode < laenge; k++) {
        const at = Math.round(k * 4 * periode * RATE), laut = p.driveLevel * 1.4 * (0.85 + 0.3 * r());
        const a = new Osc("sine", 0.25), b = new Osc("sine", r()), f = 120 * (0.95 + 0.1 * r());
        for (let i = 0; i < 0.12 * RATE && at + i < s.length; i++) {
          const t = i / RATE, fall = 1 + 0.2 * Math.exp(-t / 0.008);
          s[at + i] += (a.next(f * fall) * envelope(t, 0.002, 0.03) + 0.35 * b.next(f * 2.7 * fall) * envelope(t, 0.001, 0.012)) * laut;
        }
      }
    } else if (p.driveLevel > 0) {
      // Motor hum: 100 Hz with its second and third harmonic, a slight waver
      const a = new Osc("sine", 0), b = new Osc("sine", 0.3), c = new Osc("sine", 0.6), wanken = smooth(r, laenge, 0.5);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, w = 1 + 0.01 * (wanken(t) - 0.5);
        s[i] += (a.next(100 * w) * 0.5 + b.next(200 * w) * 0.35 + c.next(300 * w) * 0.15) * p.driveLevel * 0.15;
      }
    }
    return s;
  },
});
