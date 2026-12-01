import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Modes of a struck round membrane (Bessel zeros relative to the lowest one)
const MODES = [1, 1.59, 2.14, 2.3, 2.65, 2.92];

export const drum = defineSound({
  id: "drum", category: "impact",
  title: { de: "Trommel", en: "Drum" },
  description: {
    de: "Schläge auf eine Trommel: Rahmentrommel mit der Hand, Kleine Trommel mit Schnarrsaiten, Tom oder Große Trommel, ein- bis viermal.",
    en: "Strikes on a drum: a frame drum by hand, a snare drum with its wires, a tom or a bass drum, one to four times.",
  },
  params: {
    hits: { type: "integer", min: 1, max: 4, default: 1, label: { de: "Schläge", en: "Hits" },
      describe: { de: "Wie oft geschlagen wird, in gleichen Abständen: 1 ein einzelner Schlag, 2 ein Doppelschlag, 4 ein kurzer Wirbel.", en: "How many strikes, evenly spaced: 1 a single hit, 2 a double hit, 4 a short roll." } },
    spacing: { type: "number", min: 0.08, max: 0.5, step: 0.01, default: 0.25, unit: "s", label: { de: "Abstand", en: "Spacing" },
      describe: { de: "Zeit zwischen den Schlägen: 0,1 s ein schneller Wirbel, 0,25 s gemessen, 0,45 s feierlich.", en: "Time between the strikes: 0.1 s a fast roll, 0.25 s measured, 0.45 s solemn." } },
    size: { type: "number", min: 0.15, max: 0.6, step: 0.01, default: 0.36, unit: "m", label: { de: "Durchmesser", en: "Diameter" },
      describe: { de: "Durchmesser des Fells: 0,2 m eine Bongo, 0,36 m eine Kleine Trommel, 0,55 m eine Große Trommel. Größer klingt tiefer und länger.", en: "Diameter of the head: 0.2 m a bongo, 0.36 m a snare drum, 0.55 m a bass drum. Larger sounds lower and longer." } },
    tension: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Spannung", en: "Tension" },
      describe: { de: "Wie straff das Fell ist: 0,2 schlaff und dumpf, 0,5 mittel, 0,9 straff und hell.", en: "How tight the head is: 0.2 slack and dull, 0.5 medium, 0.9 tight and bright." } },
    damping: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Dämpfung", en: "Damping" },
      describe: { de: "Wie schnell das Fell verklingt: 0 lang nachhallend, 0,3 üblich, 0,8 mit Tuch oder Hand abgedämpft.", en: "How fast the head dies away: 0 long ring, 0.3 usual, 0.8 muffled with a cloth or a hand." } },
    snares: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Schnarrsaiten", en: "Snares" },
      describe: { de: "Rasseln der Drähte unter dem Fell: 0 keine (Tom, Große Trommel), 0,7 eine Kleine Trommel, 1 laut schnarrend.", en: "Rattle of the wires under the head: 0 none (tom, bass drum), 0.7 a snare drum, 1 loud and buzzing." } },
    strike: { type: "number", min: 0, max: 1, step: 0.05, default: 0.8, label: { de: "Anschlag", en: "Strike" },
      describe: { de: "Womit geschlagen wird: 0,1 mit der flachen Hand, 0,5 mit einem weichen Schlägel, 0,9 mit einem harten Stock.", en: "What strikes: 0.1 a flat hand, 0.5 a soft mallet, 0.9 a hard stick." } },
  },
  presets: {
    snare: { label: { de: "Kleine Trommel", en: "Snare drum" }, values: { hits: 1, size: 0.36, tension: 0.7, damping: 0.3, snares: 0.7, strike: 0.8 } },
    tom: { label: { de: "Tom", en: "Tom" }, values: { hits: 2, spacing: 0.22, size: 0.3, tension: 0.5, damping: 0.25, snares: 0, strike: 0.7 } },
    "bass-drum": { label: { de: "Große Trommel", en: "Bass drum" }, values: { hits: 1, size: 0.55, tension: 0.3, damping: 0.4, snares: 0, strike: 0.5 } },
    "frame-drum": { label: { de: "Rahmentrommel", en: "Frame drum" }, values: { hits: 3, spacing: 0.3, size: 0.45, tension: 0.4, damping: 0.15, snares: 0, strike: 0.1 } },
    roll: { label: { de: "Wirbel", en: "Roll" }, values: { hits: 4, spacing: 0.09, size: 0.36, tension: 0.75, damping: 0.4, snares: 0.8, strike: 0.85 } },
  },
  loop: false, maxSeconds: 3.4,
  build(p, seed) {
    const r = rng(seed);
    // Lowest mode: a larger head sounds lower, a tighter one higher (55–195 Hz at 0.36 m)
    const f0 = (55 + 140 * p.tension) * (0.36 / p.size);
    const tau = (0.05 + 0.45 * p.size) * (1 - 0.75 * p.damping), ring = Math.min(5 * tau, 1.4);
    const s = buffer((p.hits - 1) * p.spacing * 1.05 + ring + 0.05);
    for (let k = 0; k < p.hits; k++) {
      const at = Math.round(k * p.spacing * (1 + (r() - 0.5) * 0.06) * RATE), laut = k === 0 ? 1 : 0.8 + 0.15 * r();
      const osc = MODES.map(() => new Osc("sine", r()));
      // Higher modes fade faster and are quieter when a soft hand hits near the middle
      const gain = MODES.map((_, m) => (m === 0 ? 1 : (0.25 + 0.45 * p.strike) / (1 + 0.4 * m)) * (0.85 + 0.3 * r()));
      const click = new Biquad("bandpass", 1500 + 3500 * p.strike, 0.9), soft = new LowPass();
      const wire = new Biquad("bandpass", 4200 + 1500 * r(), 0.8), wireLow = new Biquad("highpass", 1800, 0.7);
      const wireTau = 0.06 + 0.14 * (1 - p.damping);
      for (let i = 0; i < ring * RATE && at + i < s.length; i++) {
        const t = i / RATE, bend = 1 + (0.06 + 0.12 * p.strike) * Math.exp(-t / 0.025);
        let head = 0;
        for (let m = 0; m < MODES.length; m++) head += osc[m].next(f0 * MODES[m] * bend) * envelope(t, 0.0015, tau / (1 + 0.6 * m)) * gain[m];
        let x = head;
        // The stick or the palm: a short noise burst, bright for a stick, a low thud for a hand
        if (t < 0.03) {
          const n = white(r);
          x += (click.run(n) * p.strike + soft.run(n, 500) * 2 * (1 - p.strike)) * envelope(t, 0.0004, 0.002 + 0.004 * (1 - p.strike)) * (0.5 + 0.8 * p.strike);
        }
        // The wires rattle while the head moves, so they follow its loudness
        if (p.snares > 0) x += wire.run(wireLow.run(white(r))) * envelope(t, 0.002, wireTau) * p.snares * 1.6;
        s[at + i] += x * laut;
      }
    }
    return s;
  },
});
