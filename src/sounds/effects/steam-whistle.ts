import { Biquad, buffer, Osc, RATE, semitones, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 2.5;
const PAUSE = 0.12;
const VOR = 0.03;
const NACH = 0.18;
const AKKORD = [[1], [1, 1.19], [1, 1.26, 1.5]];

export const steamWhistle = defineSound({
  id: "steam-whistle", category: "effects",
  title: { de: "Dampfpfeife", en: "Steam whistle" },
  description: {
    de: "Die Dampfpfeife einer Lok, einer Fabrik oder eines Dampfers: zuerst zischt der Dampf, dann steigt der Ton mit dem Druck in seine Höhe, hält mit einem Rauschen und sinkt beim Schließen etwas ab. Eine, zwei oder drei Glocken klingen als Akkord, in einem bis drei Stößen, für Bahnhöfe, Abfahrten, Schichtwechsel und Häfen.",
    en: "The steam whistle of a locomotive, a factory or a steamer: first the steam hisses, then the note rises with the pressure into its pitch, holds with a rush of steam and sags a little as the valve closes. One, two or three bells sound as a chord, in one to three blasts, for stations, departures, shift changes and harbours.",
  },
  params: {
    pitch: { type: "number", min: 180, max: 900, step: 1, default: 420, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Grundton der tiefsten Glocke: 220 Hz eine Fabrik- oder Schiffspfeife, 420 Hz eine Lok, 800 Hz eine kleine Feldbahn.", en: "Pitch of the lowest bell: 220 Hz a factory or ship whistle, 420 Hz a locomotive, 800 Hz a small narrow-gauge engine." } },
    chime: { type: "integer", min: 1, max: 3, default: 3, label: { de: "Glocken", en: "Chime" },
      describe: { de: "Wie viele Glocken zusammen klingen: 1 ein einzelner Ton (ältere Loks), 2 eine kleine Terz, 3 ein Dur-Dreiklang (amerikanische Lok).", en: "How many bells sound together: 1 a single note (older engines), 2 a minor third, 3 a major chord (American locomotive)." } },
    blasts: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Stöße", en: "Blasts" },
      describe: { de: "In wie viele Stöße die Dauer geteilt wird: 1 ein langer Pfiff, 2 das Zeichen zur Abfahrt, 3 kurze Warnstöße.", en: "How many blasts the duration is split into: 1 one long whistle, 2 the signal to depart, 3 short warning blasts." } },
    seconds: { type: "number", min: 0.8, max: 2.25, step: 0.05, default: 1.6, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange alle Stöße zusammen dauern: 0,8 s kurz, 1,6 s üblich, 2,25 s ein langes Signal.", en: "How long all blasts last together: 0.8 s short, 1.6 s typical, 2.25 s a long signal." } },
    steam: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Dampf", en: "Steam" },
      describe: { de: "Wie laut der Dampf zischt, vor, in und nach dem Ton: 0 ein reiner Ton, 0,4 üblich, 1 ein nasser, rauer Pfiff.", en: "How loud the steam hisses before, in and after the note: 0 a clean tone, 0.4 typical, 1 a wet, rough whistle." } },
  },
  presets: {
    locomotive: { label: { de: "Lok", en: "Locomotive" }, values: { chime: 3, blasts: 2, seconds: 1.4 } },
    factory: { label: { de: "Fabrik", en: "Factory" }, values: { pitch: 230, chime: 1, seconds: 2.25, steam: 0.6 } },
    "narrow-gauge": { label: { de: "Feldbahn", en: "Narrow gauge" }, values: { pitch: 780, chime: 1, blasts: 3, seconds: 1, steam: 0.3 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const stoss = (p.seconds - (p.blasts - 1) * PAUSE) / p.blasts;
    const s = buffer(Math.min(MAX, VOR + p.seconds + NACH + 0.02));
    const toene = AKKORD[p.chime - 1];
    for (let b = 0; b < p.blasts; b++) {
      const an = VOR + b * (stoss + PAUSE);
      const start = Math.round((an - VOR) * RATE);
      const ende = Math.min(s.length, Math.round((an + stoss + NACH) * RATE));
      const osc = toene.map(() => [new Osc("sine", r()), new Osc("sine", r())]);
      const pfeifen = toene.map((f) => new Biquad("bandpass", p.pitch * f, 30));
      const zisch = new Biquad("bandpass", 3200, 0.8);
      const abfall = Math.min(0.12, stoss * 0.35);
      for (let i = start; i < ende; i++) {
        const t = i / RATE - an;
        const auf = t < 0 ? 0 : Math.min(1, t / 0.09);
        const zu = t < stoss - abfall ? 1 : t < stoss ? 0.5 + 0.5 * Math.cos(Math.PI * (t - stoss + abfall) / abfall) : 0;
        const ton = auf * auf * zu;
        const druck = t < 0 ? 0 : Math.min(1, t / 0.14);
        const sinken = t > stoss - abfall ? Math.min(1, (t - stoss + abfall) / abfall) : 0;
        const halb = -2.5 * (1 - druck) * (1 - druck) - 0.8 * sinken;
        let klang = 0;
        for (let k = 0; k < toene.length; k++) {
          const hz = semitones(p.pitch * toene[k], halb) * (1 + 0.002 * Math.sin(2 * Math.PI * (4.5 + k) * t));
          klang += (osc[k][0].next(hz) + 0.18 * osc[k][1].next(2 * hz)) + 2.5 * pfeifen[k].run(white(r)) * (0.3 + p.steam);
        }
        klang *= ton * 0.5 / Math.sqrt(toene.length);
        const vorZisch = t < 0 ? (t + VOR) / VOR : 1;
        const nachZisch = t < stoss ? 1 : Math.exp(-(t - stoss) / 0.06);
        const z = zisch.run(white(r)) * p.steam * 0.35 * vorZisch * nachZisch * (1 - 0.5 * ton);
        s[i] += klang + z;
      }
    }
    return s;
  },
});
