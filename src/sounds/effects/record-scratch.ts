import { Biquad, buffer, LowPass, RATE } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The groove is read at this many points per second of record time
const RILLE = 24000;
// What is pressed in the groove: pitch, overtones (vowel bands or a bright horn), how it swells and fades along the record
const PLATTE = {
  voice: { hz: 190, bands: [[750, 1], [1150, 0.6], [2600, 0.25]], weich: 0, attack: 0.03, decay: 0.8 },
  horn: { hz: 233, bands: [], weich: 0.7, attack: 0.008, decay: 0.25 },
};

export const recordScratch = defineSound({
  id: "record-scratch", category: "effects",
  title: { de: "Plattenkratzer", en: "Record scratch" },
  description: {
    de: "Eine Hand schiebt eine Schallplatte unter der Nadel vor und zurück: ein gesungenes „Aah“ oder ein Bläserstoß, der mit der Hand höher und tiefer wird, dazu das Knistern der Rille; oder eine Platte, die ausläuft, bis der Ton stehen bleibt. Für Plattenläden, Partys, Tanzflächen und Pausen, in denen alle erstarren.",
    en: "A hand pushes a record back and forth under the needle: a sung “aah” or a horn stab that rises and falls with the hand, with the crackle of the groove; or a record that winds down until the sound stops. For record shops, parties, dance floors and moments where everyone freezes.",
  },
  params: {
    seconds: { type: "number", min: 0.6, max: 2.4, step: 0.05, default: 1.2, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange die Hand an der Platte ist: 0,6 s ein kurzer Ruck, 1,2 s ein paar Schübe, 2,4 s ein langes Auslaufen.", en: "How long the hand is on the record: 0.6 s a quick jerk, 1.2 s a few pushes, 2.4 s a long wind-down." } },
    strokes: { type: "number", min: 1, max: 8, step: 1, default: 4, label: { de: "Schübe", en: "Strokes" },
      describe: { de: "Wie oft die Platte vor und zurück geschoben wird: 1 ein einzelnes „Wikka“, 4 ein kurzer Kratzer, 8 ein schnelles Gezappel. Beim Auslaufen ohne Wirkung.", en: "How often the record is pushed forward and back: 1 a single “wikka”, 4 a short scratch, 8 a fast flutter. No effect on a wind-down." } },
    drag: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Schwung", en: "Drag" },
      describe: { de: "Wie weit und schnell die Hand schiebt: 0 kleine, tiefe Schübe, 0,5 ein normaler Kratzer, 1 weite Schübe, die hoch pfeifen.", en: "How far and fast the hand pushes: 0 small, low pushes, 0.5 an ordinary scratch, 1 wide pushes that whistle up high." } },
    crackle: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Knistern", en: "Crackle" },
      describe: { de: "Wie abgenutzt die Platte ist: 0 eine neue Platte, 0,4 eine gespielte, 1 ein Flohmarktfund voller Knackser.", en: "How worn the record is: 0 a new record, 0.4 a played one, 1 a flea market find full of pops." } },
    sample: { type: "choice", options: ["voice", "horn"], default: "voice", label: { de: "Klang", en: "Sound" },
      labels: { voice: { de: "Stimme", en: "voice" }, horn: { de: "Bläser", en: "horn" } },
      describe: { de: "Was in der Rille steckt: Stimme ein gesungenes „Aah“, Bläser ein kurzer, heller Bläserstoß.", en: "What is in the groove: voice a sung “aah”, horn a short, bright horn stab." } },
    style: { type: "choice", options: ["scratch", "stop"], default: "scratch", label: { de: "Art", en: "Style" },
      labels: { scratch: { de: "Kratzen", en: "scratch" }, stop: { de: "Auslaufen", en: "wind-down" } },
      describe: { de: "Was die Hand tut: Kratzen schiebt die Platte vor und zurück, Auslaufen bremst eine laufende Platte, bis der Ton tief brummend stehen bleibt.", en: "What the hand does: scratch pushes the record forward and back, wind-down brakes a spinning record until the sound drops to a low growl and stops." } },
  },
  presets: {
    "baby-scratch": { label: { de: "Einfacher Kratzer", en: "Baby scratch" }, values: { seconds: 0.8, strokes: 2, drag: 0.35 } },
    "horn-flutter": { label: { de: "Bläsergezappel", en: "Horn flutter" }, values: { seconds: 1.4, strokes: 7, drag: 0.7, sample: "horn" } },
    "record-stop": { label: { de: "Platte stoppt", en: "Record stop" }, values: { seconds: 2, crackle: 0.6, style: "stop" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const lang = p.seconds, s = buffer(lang), m = s.length, art = PLATTE[p.sample as keyof typeof PLATTE];
    // 1. The groove as a table along the record: a soft hiss and pops at fixed places, so they come back when the hand pulls back
    const r = rng(seed), rille = new Float32Array(3 * RILLE), glatt = new LowPass();
    for (let i = 0; i < rille.length; i++) rille[i] = glatt.run(r() * 2 - 1, 5000) * (0.04 + 0.1 * p.crackle);
    const rp = rng(seed + 1);
    for (let k = 0; k < Math.round(3 * (4 + 40 * p.crackle)); k++) {
      const at = Math.floor(rp() * (rille.length - 40)), laut = (0.3 + 0.7 * rp()) * (0.5 + p.crackle), vz = rp() < 0.5 ? -1 : 1;
      for (let j = 0; j < 30; j++) rille[at + j] += vz * laut * Math.exp(-j / 6) * (j % 2 ? -0.6 : 1);
    }
    const lies = (x: number) => {
      const f = Math.max(0, Math.min(rille.length - 2, x * RILLE)), i = Math.floor(f);
      return rille[i] + (rille[i + 1] - rille[i]) * (f - i);
    };
    // 2. What is pressed in the groove, as a function of the place x on the record: overtones of the note, which rise with the speed of the hand
    const harm = Array.from({ length: 14 }, (_, k) => {
      const hz = art.hz * (k + 1);
      return art.bands.length ? art.bands.reduce((a, [f, g]) => a + g * Math.exp(-(((hz - f) / 220) ** 2)), 0) + 0.15 / (k + 1) : (1 / (k + 1)) ** art.weich * Math.exp(-hz / 2500);
    });
    const ton = (x: number) => {
      if (x < 0.02) return 0;
      const y = x - 0.02, env = Math.min(1, y / art.attack) * Math.exp(-y / art.decay);
      const ph = art.hz * (y + (0.02 / (2 * Math.PI * 5)) * (1 - Math.cos(2 * Math.PI * 5 * y)));
      let z = 0;
      for (let k = 0; k < harm.length; k++) z += harm[k] * Math.sin(2 * Math.PI * (k + 1) * ph);
      return z * env * 0.35;
    };
    // 3. The hand: strokes forward and back over the start of the note, or a spinning record braked to a halt
    const n = Math.round(p.strokes), aktiv = lang - 0.06, rs = rng(seed + 2);
    const weite = Math.min(0.12 + 0.3 * p.drag, (2.6 * aktiv) / (Math.PI * n)), schub = Array.from({ length: n }, () => weite * (0.85 + 0.3 * rs()));
    const ort = (t: number) => {
      const u = Math.max(0, Math.min(1, (t - 0.02) / aktiv)) * n, j = Math.min(n - 1, Math.floor(u));
      return schub[j] * (0.5 - 0.5 * Math.cos(2 * Math.PI * (u - j)));
    };
    const hp = new Biquad("highpass", 90, 0.7), lp = new LowPass();
    let x = 0.015, alt = 0;
    for (let i = 0; i < m; i++) {
      const t = i / RATE;
      let v: number;
      if (p.style === "stop") {
        const u = Math.max(0, (t - 0.15 * lang) / (0.85 * lang - 0.04));
        v = u >= 1 ? 0 : (1 - u) ** 1.6;
        x += v / RATE;
      } else {
        const neu = ort(t);
        v = (neu - alt) * RATE;
        alt = neu;
        x = 0.015 + neu;
      }
      const laut = Math.min(1.6, Math.abs(v)) ** 0.7;
      s[i] = lp.run(hp.run((ton(x) + lies(x)) * laut), 7000);
    }
    return s;
  },
});
