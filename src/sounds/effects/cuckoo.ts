import { Biquad, buffer, LowPass, Osc, RATE, semitones, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 2.5;
const LUECKE = 0.07;
const PAUSE = 0.45;
const RAND = 0.04;

export const cuckoo = defineSound({
  id: "cuckoo", category: "effects",
  title: { de: "Kuckucksuhr", en: "Cuckoo clock" },
  description: {
    de: "Eine Kuckucksuhr: zwei Holzpfeifen, erst die höhere, dann eine Terz tiefer (\"cu-ckoo\"), jede von einem kleinen Balg geblasen. Man hört einen leisen dumpfen Stoß, wenn der Balg fällt, einen flötenartigen Ton und etwas Atemgeräusch, für Hütten, Uhrentürme, Schwarzwaldszenen und Timer.",
    en: "A cuckoo clock: two wooden pipes, one higher and then one a third lower (\"cu-ckoo\"), each blown by a small bellows. A soft thump as the bellows drops, a flute-like tone and a little breath noise, for cottages, clock towers, Black Forest scenes and timers.",
  },
  params: {
    pitch: { type: "number", min: 450, max: 900, step: 1, default: 640, unit: "Hz", label: { de: "Hoher Ton", en: "Upper note" },
      describe: { de: "Die höhere der beiden Pfeifen: 520 Hz eine große Uhr, 640 Hz üblich, 820 Hz eine kleine.", en: "The higher of the two pipes: 520 Hz a large clock, 640 Hz usual, 820 Hz a small clock." } },
    interval: { type: "integer", min: 2, max: 5, default: 4, label: { de: "Abstand", en: "Interval" },
      describe: { de: "Wie weit die zweite Note tiefer ist, in Halbtönen: 3 eine kleine Terz, 4 eine große Terz (üblich).", en: "How far the second note falls, in semitones: 3 a minor third, 4 a major third (usual)." } },
    calls: { type: "integer", min: 1, max: 2, default: 2, label: { de: "Rufe", en: "Calls" },
      describe: { de: "Wie oft die Uhr ruft: 1 ein kurzer Hinweis, 2 der übliche Kuckucksruf.", en: "How often the clock calls: 1 a short signal, 2 the usual cuckoo call." } },
    length: { type: "number", min: 0.15, max: 0.35, step: 0.01, default: 0.24, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange jede Pfeife hält: 0,15 s ein kurzer Pfiff, 0,24 s üblich, 0,35 s ein voller Ton.", en: "How long each pipe is held: 0.15 s a short pip, 0.24 s usual, 0.35 s a full note." } },
    breath: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Atem", en: "Breath" },
      describe: { de: "Wie viel Atemgeräusch die Pfeifen haben: 0 rein, 0,4 üblich, 1 sehr atemhaft.", en: "How much breath noise the pipes have: 0 pure, 0.4 usual, 1 very breathy." } },
  },
  presets: {
    clock: { label: { de: "Kuckucksuhr", en: "Cuckoo clock" }, values: { calls: 2 } },
    small: { label: { de: "Kleine Uhr", en: "Small clock" }, values: { pitch: 820, length: 0.17, interval: 3, calls: 1 } },
    big: { label: { de: "Große Uhr", en: "Big clock" }, values: { pitch: 520, length: 0.32, breath: 0.6 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const ruf = 2 * p.length + LUECKE;
    const laenge = Math.min(MAX, RAND + p.calls * ruf + (p.calls - 1) * PAUSE + 0.12);
    const s = buffer(laenge);
    const note = (at: number, f: number) => {
      const start = Math.round(at * RATE);
      const ende = Math.min(s.length, start + Math.round((p.length + 0.08) * RATE));
      const osc1 = new Osc("sine", r());
      const osc2 = new Osc("sine", r());
      const atem = new Biquad("bandpass", f, 6);
      const fall = new LowPass();
      for (let i = start; i < ende; i++) {
        const t = (i - start) / RATE;
        const h = Math.min(1, t / 0.025) * (t < p.length ? 1 : Math.exp(-(t - p.length) / 0.02));
        const ton = (0.7 * osc1.next(f) + 0.12 * osc2.next(2 * f)) * h * 0.5;
        const rauschen = atem.run(white(r)) * 1.5 * p.breath * h * 0.5;
        const stoss = fall.run(white(r), 160) * 1.2 * Math.exp(-t / 0.03);
        s[i] += ton + rauschen + stoss;
      }
    };
    for (let c = 0; c < p.calls; c++) {
      const rufAn = RAND + c * (ruf + PAUSE);
      note(rufAn, p.pitch);
      note(rufAn + p.length + LUECKE, semitones(p.pitch, -p.interval));
    }
    return s;
  },
});
