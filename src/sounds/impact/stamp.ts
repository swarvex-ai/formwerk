import { Biquad, buffer, envelope, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const UNTERLAGE = {
  desk: { hz: 190, tau: 0.035 },
  counter: { hz: 115, tau: 0.08 },
  stack: { hz: 260, tau: 0.018 },
} as const;
const TAKT = 0.5;
const DAB = 0.2;

export const stamp = defineSound({
  id: "stamp", category: "impact",
  title: { de: "Stempel", en: "Stamp" },
  description: {
    de: "Ein Stempel wird kurz auf das Stempelkissen getupft und dann auf ein Blatt gedrückt: ein leichter Tupfer, ein dumpfer Holzschlag mit einem kurzen Klaps des Gummis, und beim Abheben ein leises Tack. Für Postämter, Büros, Pässe und Papierkram in Spielen und Apps.",
    en: "A rubber stamp dabbed on the ink pad first, then pressed onto paper: a soft tap, a wooden thump of the surface underneath with a short slap of the rubber, and a faint tack as it lifts off. For post offices, offices, passports and paperwork in games and apps.",
  },
  params: {
    stamps: { type: "integer", min: 1, max: 4, default: 1, label: { de: "Stempel", en: "Stamps" },
      describe: { de: "Wie viele Abdrücke nacheinander: 1 ein Brief, 3 ein belebter Postschalter.", en: "How many stamps in a row: 1 one letter, 3 a busy post-office counter." } },
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Wucht", en: "Force" },
      describe: { de: "Wie hart der Stempel aufkommt: 0 ein leichter Druck, 0,6 üblich, 1 kräftig aufgeschlagen.", en: "How hard the stamp comes down: 0 a light press, 0.6 usual, 1 slammed down." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß der Stempel ist: 0 ein kleiner Bürostempel (heller Klaps), 0,4 ein Datumsstempel, 1 ein großes Siegel (tieferer, vollerer Schlag).", en: "The size of the stamp: 0 a small office stamp (brighter slap), 0.4 a date stamp, 1 a large seal (lower, fuller thump)." } },
    surface: { type: "choice", options: ["desk", "counter", "stack"], default: "desk",
      label: { de: "Unterlage", en: "Surface" },
      labels: {
        desk: { de: "Schreibtisch", en: "Desk" },
        counter: { de: "Schalter", en: "Counter" },
        stack: { de: "Papierstapel", en: "Stack" },
      },
      describe: { de: "Was unter dem Papier liegt: Schreibtisch ein massiver Holztisch (Schlag um 190 Hz), Schalter ein hohler Holztisch (tiefer, klingt länger, um 115 Hz), Papierstapel kurz und dumpf (um 260 Hz).", en: "What lies under the paper: desk a solid wooden desk (thump around 190 Hz), counter a hollow wooden counter (lower, rings longer, around 115 Hz), stack a stack of paper (short and dull, around 260 Hz)." } },
    inkpad: { type: "boolean", default: true, label: { de: "Stempelkissen", en: "Ink pad" },
      describe: { de: "Ob der Stempel vor jedem Abdruck kurz auf das Stempelkissen getupft wird.", en: "Dab the stamp on the ink pad before every stamp." } },
  },
  presets: {
    office: { label: { de: "Büro", en: "Office" }, values: { stamps: 1 } },
    "post-office": { label: { de: "Postamt", en: "Post office" }, values: { stamps: 3, force: 0.85, surface: "counter" } },
    seal: { label: { de: "Siegel", en: "Seal" }, values: { size: 1, force: 0.4, inkpad: false, surface: "stack" } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const r = rng(seed);
    const u = UNTERLAGE[p.surface];
    const vor = p.inkpad ? DAB + 0.02 : 0.02;
    const hz = u.hz * (1.3 - 0.5 * p.size);
    const kraft = 0.5 + 0.7 * p.force;
    const s = buffer(vor + (p.stamps - 1) * TAKT + 0.45);
    for (let k = 0; k < p.stamps; k++) {
      const hit = vor + k * TAKT * (1 + 0.08 * (r() - 0.5));
      // 1. Stempelkissen: ein gedämpfter Tupfer vor jedem Abdruck
      if (p.inkpad) {
        const lp = new Biquad("lowpass", 700, 0.7);
        const g = 0.35 * kraft * (0.85 + 0.3 * r());
        const at = Math.round((hit - DAB) * RATE);
        for (let i = 0; i < 0.06 * RATE && at + i < s.length; i++) {
          const t = i / RATE;
          s[at + i] += lp.run(white(r)) * envelope(t, 0.003, 0.012) * g * 4;
        }
      }
      // 2. Der Stempel: zwei Modi mit leicht fallender Tonhöhe und ein Klaps des Gummis
      const g = kraft * (0.9 + 0.2 * r());
      const f = hz * (0.96 + 0.08 * r());
      const a = new Osc("sine", 0.25);
      const b = new Osc("sine", r());
      const slap = new Biquad("bandpass", 1600 + 1400 * (1 - p.size), 0.8);
      const at = Math.round(hit * RATE);
      const ende = Math.round(0.45 * RATE);
      for (let i = 0; i < ende && at + i < s.length; i++) {
        const t = i / RATE, fall = 1 + 0.1 * Math.exp(-t / 0.012);
        s[at + i] += (a.next(f * fall) * envelope(t, 0.0015, u.tau * (0.8 + 0.4 * p.size)) + b.next(f * 2.17 * fall) * envelope(t, 0.001, u.tau * 0.4) * 0.45) * g;
        if (t < 0.03) s[at + i] += slap.run(white(r)) * envelope(t, 0.0005, 0.004) * (0.6 + 0.6 * p.force) * g;
      }
      // 3. Abheben: ein leises Tack
      const tack = new Biquad("bandpass", 3000, 1.2);
      const at2 = Math.round((hit + 0.09 + 0.03 * r()) * RATE);
      for (let i = 0; i < 0.02 * RATE && at2 + i < s.length; i++) {
        const t = i / RATE;
        s[at2 + i] += tack.run(white(r)) * envelope(t, 0.001, 0.004) * 0.25 * g;
      }
    }
    return s;
  },
});
