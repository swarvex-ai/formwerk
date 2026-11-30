import { Biquad, buffer, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 2.5;
const PAUSE = 0.14;
const NACH = 0.06;

export const guardWhistle = defineSound({
  id: "guard-whistle", category: "effects",
  title: { de: "Trillerpfeife", en: "Guard's whistle" },
  description: {
    de: "Die Trillerpfeife eines Zugbegleiters, Schiedsrichters oder Polizisten: ein heller, schriller Ton, den die Kugel in der Pfeife schnell flattern lässt. Ein Atemhauch setzt ein, der Ton springt an, trillert und reißt am Ende ab, in einem bis drei Stößen, für Abfahrten, Spielpfiffe und Warnungen.",
    en: "The pea whistle of a train guard, a referee or a police officer: a bright, shrill note that the pea inside makes flutter quickly. A breath starts it, the note jumps in, trills and breaks off at the end, in one to three blasts, for departures, match whistles and warnings.",
  },
  params: {
    pitch: { type: "number", min: 1800, max: 4200, step: 10, default: 2900, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Grundton der Pfeife: 2000 Hz eine große, tiefe Pfeife, 2900 Hz eine übliche Schaffnerpfeife, 4000 Hz eine kleine, schrille.", en: "Pitch of the whistle: 2000 Hz a large, low whistle, 2900 Hz a usual guard's whistle, 4000 Hz a small, shrill one." } },
    trill: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Trillern", en: "Trill" },
      describe: { de: "Wie stark die Kugel den Ton flattern lässt: 0 ein glatter Ton ohne Kugel, 0,6 üblich, 1 ein rauer, knatternder Triller.", en: "How strongly the pea makes the note flutter: 0 a smooth note without a pea, 0.6 typical, 1 a rough, rattling trill." } },
    rate: { type: "number", min: 12, max: 40, step: 1, default: 26, unit: "Hz", label: { de: "Trillertempo", en: "Trill rate" },
      describe: { de: "Wie oft die Kugel in der Sekunde kreist: 14 Hz bei sanftem Blasen, 26 Hz üblich, 38 Hz bei kräftigem Blasen.", en: "How many times a second the pea circles: 14 Hz when blown gently, 26 Hz typical, 38 Hz when blown hard." } },
    blasts: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Stöße", en: "Blasts" },
      describe: { de: "In wie viele Stöße die Dauer geteilt wird: 1 ein langer Pfiff zur Abfahrt, 2 zwei Pfiffe, 3 kurze Pfiffe zum Spielende.", en: "How many blasts the duration is split into: 1 one long whistle to depart, 2 two whistles, 3 short whistles at the end of a match." } },
    seconds: { type: "number", min: 0.3, max: 2.2, step: 0.05, default: 1.1, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange alle Stöße zusammen dauern: 0,3 s ein kurzer Pfiff, 1,1 s üblich, 2,2 s ein langes Signal.", en: "How long all blasts last together: 0.3 s a short blow, 1.1 s typical, 2.2 s a long signal." } },
    breath: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Atem", en: "Breath" },
      describe: { de: "Wie laut der Atem neben dem Ton rauscht: 0 ein reiner Ton, 0,3 üblich, 1 ein heiserer Pfiff.", en: "How loud the breath rushes beside the note: 0 a clean note, 0.3 typical, 1 a hoarse whistle." } },
  },
  presets: {
    guard: { label: { de: "Schaffner", en: "Guard" }, values: { seconds: 1.4 } },
    referee: { label: { de: "Schiedsrichter", en: "Referee" }, values: { pitch: 3300, blasts: 3, seconds: 1.5, rate: 32, trill: 0.75 } },
    police: { label: { de: "Polizei", en: "Police" }, values: { pitch: 2100, blasts: 2, seconds: 1.6, trill: 0.35, rate: 18, breath: 0.5 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const stoss = (p.seconds - (p.blasts - 1) * PAUSE) / p.blasts;
    const s = buffer(Math.min(MAX, p.seconds + NACH + 0.02));
    for (let b = 0; b < p.blasts; b++) {
      const an = b * (stoss + PAUSE);
      const start = Math.round(an * RATE);
      const ende = Math.min(s.length, Math.round((an + stoss + NACH) * RATE));
      const ton = new Osc("sine", r());
      const ober = new Osc("sine", r());
      const kugel = r() * Math.PI * 2;
      const hauch = new Biquad("bandpass", p.pitch, 4);
      const rausch = new Biquad("highpass", 1500, 0.7);
      let phase = kugel;
      for (let i = start; i < ende; i++) {
        const t = i / RATE - an;
        const auf = Math.min(1, t / 0.02);
        const zu = t < stoss - 0.03 ? 1 : t < stoss ? (stoss - t) / 0.03 : 0;
        const huelle = auf * zu;
        // the pea speeds up a little as the pressure builds, then circles evenly
        const tempo = p.rate * (0.7 + 0.3 * Math.min(1, t / 0.12)) * (1 + 0.04 * Math.sin(2 * Math.PI * 1.3 * t));
        phase += 2 * Math.PI * tempo / RATE;
        const flattern = 0.5 + 0.5 * Math.sin(phase);
        const am = 1 - p.trill * 0.85 * flattern * flattern;
        const hz = p.pitch * (1 - 0.035 * p.trill * flattern) * (1 + 0.015 * (1 - Math.min(1, t / 0.05)));
        const klang = (ton.next(hz) + 0.12 * ober.next(2 * hz)) * am;
        const atem = (0.5 * hauch.run(white(r)) * 6 + 0.25 * rausch.run(white(r))) * (0.1 + p.breath);
        const ausblasen = t < stoss ? 1 : Math.exp(-(t - stoss) / 0.015);
        s[i] += 0.5 * (klang * huelle + atem * Math.max(huelle, 0.6 * ausblasen * (t >= stoss ? 1 : 0)) * (0.4 + 0.6 * am));
      }
    }
    return s;
  },
});
