import { Biquad, buffer, LowPass, Osc, RATE, semitones, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 2.5;
// One cycle of the pitch at speed 0 and at speed 1, in seconds: a wail rises and falls slowly, a yelp fast;
// hi-lo is one high and one low note
const ZYKLUS = { wail: [2.4, 1.2], yelp: [0.32, 0.14], "hi-lo": [1.4, 0.7] } as const;

export const siren = defineSound({
  id: "siren", category: "effects",
  title: { de: "Sirene", en: "Siren" },
  description: {
    de: "Die Sirene eines Einsatzfahrzeugs oder einer Warnanlage: ein langsam auf- und abschwellendes Heulen, ein schnelles Jaulen oder zwei abwechselnde Töne. Elektronisch klar oder mit dem rauen Brummen einer Motorsirene, nah oder fern, für Feuerwehr, Rettung, Polizei, Alarm und Straßenszenen.",
    en: "The siren of an emergency vehicle or a warning system: a slowly rising and falling wail, a fast yelp or two alternating notes. Clean and electronic or with the rough drone of a motor siren, near or far, for fire engines, ambulances, police, alarms and street scenes.",
  },
  params: {
    pattern: { type: "choice", options: ["wail", "yelp", "hi-lo"], default: "wail", label: { de: "Muster", en: "Pattern" },
      labels: { wail: { de: "Heulen", en: "Wail" }, yelp: { de: "Jaulen", en: "Yelp" }, "hi-lo": { de: "Zweiklang", en: "Hi-lo" } },
      describe: { de: "Wie die Tonhöhe wandert: Heulen steigt und fällt langsam (Feuerwehr, Luftschutz), Jaulen schnell (Polizei im Einsatz), Zweiklang wechselt zwischen zwei festen Tönen (Rettungswagen in Europa).", en: "How the pitch moves: a wail rises and falls slowly (fire engine, air raid), a yelp fast (police on a call), hi-lo switches between two fixed notes (ambulance in Europe)." } },
    pitch: { type: "number", min: 300, max: 1000, step: 1, default: 600, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Der tiefste Ton: 350 Hz eine große Luftschutzsirene, 600 Hz ein Einsatzfahrzeug, 900 Hz eine kleine Alarmanlage.", en: "The lowest note: 350 Hz a large air-raid siren, 600 Hz an emergency vehicle, 900 Hz a small alarm." } },
    range: { type: "number", min: 3, max: 14, step: 0.5, default: 9, label: { de: "Umfang", en: "Range" },
      describe: { de: "Wie weit der Ton steigt, in Halbtönen: 4 bis 5 der Zweiklang eines Rettungswagens (eine Quarte), 9 ein übliches Heulen, 14 mehr als eine Oktave.", en: "How far the pitch rises, in semitones: 4 to 5 the two notes of an ambulance (a fourth), 9 a usual wail, 14 more than an octave." } },
    speed: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Tempo", en: "Speed" },
      describe: { de: "Wie schnell das Muster wechselt: 0 langsam (ein Heulen dauert 2,4 s, ein Zweiklang 1,4 s), 1 doppelt so schnell.", en: "How fast the pattern repeats: 0 slow (one wail takes 2.4 s, one hi-lo pair 1.4 s), 1 twice as fast." } },
    seconds: { type: "number", min: 1, max: 2.3, step: 0.05, default: 2.2, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange die Sirene klingt, ohne Nachhall: 1 s ein kurzer Ausschnitt, 2,2 s üblich. Eine ganz ferne Sirene endet etwas früher, damit ihr Echo ausklingt.", en: "How long the siren sounds, without its echo: 1 s a short snippet, 2.2 s usual. A very distant siren stops a little sooner so that its echo can fade." } },
    motor: { type: "number", min: 0, max: 1, step: 0.05, default: 0, label: { de: "Motor", en: "Motor" },
      describe: { de: "Wie viel von einer mechanischen Motorsirene darin ist: 0 elektronisch und klar, 0,5 mit Luftrauschen, 1 ein rauer Rotor, der zu Beginn erst hochläuft und am Ende absinkt.", en: "How much of a mechanical motor siren is in it: 0 clean and electronic, 0.5 with a rush of air, 1 a rough rotor that first spins up and sags at the end." } },
    distance: { type: "number", min: 0, max: 1, step: 0.05, default: 0.2, label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit die Sirene weg ist: 0 direkt daneben, 0,2 in der Straße, 1 weit über der Stadt, dumpf und mit Echo von den Häusern.", en: "How far away the siren is: 0 right beside it, 0.2 down the street, 1 far across town, muffled and with an echo from the buildings." } },
  },
  presets: {
    "fire-engine": { label: { de: "Feuerwehr", en: "Fire engine" }, values: { pattern: "wail", pitch: 520, range: 10, motor: 0.6 } },
    police: { label: { de: "Polizei", en: "Police" }, values: { pattern: "yelp", pitch: 700, range: 9, speed: 0.6 } },
    ambulance: { label: { de: "Rettungswagen", en: "Ambulance" }, values: { pattern: "hi-lo", pitch: 440, range: 5, speed: 0.4 } },
    "air-raid": { label: { de: "Luftschutz", en: "Air raid" }, values: { pattern: "wail", pitch: 340, range: 12, speed: 0, motor: 1, distance: 0.7 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const [langsam, schnell] = ZYKLUS[p.pattern as keyof typeof ZYKLUS];
    const zyklus = langsam + (schnell - langsam) * p.speed, echo = 0.18 + 0.1 * p.distance;
    // The echo must fade inside the length budget, so a far siren sounds a little shorter
    const dauer = Math.min(p.seconds, MAX - echo - 0.08);
    const s = buffer(dauer + echo + 0.06), n = s.length;
    const sq = new Osc("square", r()), saw = new Osc("saw", r()), tri = new Osc("triangle", r()), flatter = new Osc("square", r());
    const ton = new Biquad("lowpass", 3000, 0.8), luft = new Biquad("bandpass", 1000, 2);
    const glide = new LowPass();
    const dry = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      if (t > dauer) break;
      const phase = (t / zyklus) % 1;
      // Where the pitch stands in the range, 0 low to 1 high: a cosine for wail and yelp (starting low),
      // two notes for hi-lo, high first, with a short glide between them
      let w: number;
      if (p.pattern === "hi-lo") w = glide.run(phase < 0.5 ? 1 : 0, 15);
      else w = 0.5 - 0.5 * Math.cos(2 * Math.PI * phase);
      // A motor siren needs time to spin up and sags as the rotor runs down
      const hoch = Math.min(1, t / (0.05 + 0.5 * p.motor)), aus = Math.min(1, (dauer - t) / (0.05 + 0.35 * p.motor));
      const lauf = 1 - p.motor * (1 - Math.min(hoch, aus) ** 0.5) * 0.6;
      const hz = semitones(p.pitch, p.range * w) * lauf;
      const env = Math.min(1, t / 0.02) * Math.min(1, aus * 4);
      ton.set(hz * (3 + 3 * (1 - p.motor)), 0.8);
      const elektrisch = 0.55 * sq.next(hz) + 0.35 * tri.next(hz);
      const rotor = 0.7 * saw.next(hz) * (0.85 + 0.15 * flatter.next(hz / 2));
      luft.set(hz * 1.5, 2);
      const rauschen = luft.run(white(r)) * 0.9 * p.motor;
      dry[i] = (ton.run(elektrisch * (1 - p.motor) + rotor * p.motor) + rauschen) * env * Math.min(1, hoch * 1.5);
    }
    // Distance: high frequencies fade, and the buildings throw back a quieter copy
    const far = new LowPass(), farEcho = new LowPass(), cut = 9000 * (1 - 0.82 * p.distance);
    const d = Math.round(echo * RATE), eg = 0.1 + 0.4 * p.distance;
    for (let i = 0; i < n; i++) {
      const x = dry[i] + (i >= d ? farEcho.run(dry[i - d], 2000) * eg : 0);
      s[i] = far.run(x, cut);
    }
    return s;
  },
});
