import { Biquad, buffer, LowPass, Osc, RATE, semitones, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const foghorn = defineSound({
  id: "foghorn", category: "effects",
  title: { de: "Nebelhorn", en: "Foghorn" },
  description: {
    de: "Ein tiefer Warnton eines Nebelhorns am Leuchtturm oder auf einem Schiff: ein Luftstoß, ein langer brummender Ton und am Ende das typische Grunzen, wenn der Druck nachlässt.",
    en: "The deep warning blast of a foghorn on a lighthouse or a ship: a puff of air, a long droning note and, at the end, the typical grunt as the pressure drops.",
  },
  params: {
    pitch: { type: "number", min: 80, max: 220, step: 1, default: 120, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Grundton des Horns: 90 Hz ein großes Leuchtturmhorn, 180 Hz ein Schiffshorn.", en: "Pitch of the horn: 90 Hz a large lighthouse horn, 180 Hz a ship's horn." } },
    seconds: { type: "number", min: 0.6, max: 1.7, step: 0.05, default: 1.4, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange der Ton gehalten wird, ohne das Grunzen: 0,8 s kurz, 1,4 s üblich, 1,7 s lang.", en: "How long the note is held, without the grunt: 0.8 s short, 1.4 s typical, 1.7 s long." } },
    grunt: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Grunzen", en: "Grunt" },
      describe: { de: "Das raue Absinken am Ende: 0 der Ton bricht sauber ab (Typhon), 0,7 üblich, 1 ein langes tiefes Grunzen (Diaphon).", en: "The rough falling tail: 0 the note stops cleanly (typhon), 0.7 typical, 1 a long low grunt (diaphone)." } },
    brightness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Helligkeit", en: "Brightness" },
      describe: { de: "Klangfarbe: 0,2 dumpf und rund, 0,8 schnarrend und blechern.", en: "Timbre: 0.2 dull and round, 0.8 rasping and brassy." } },
    distance: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit das Horn weg ist: 0 direkt daneben, 0,3 über die Bucht, 1 weit draußen im Nebel, dumpf und mit Echo.", en: "How far away the horn is: 0 right beside it, 0.3 across the bay, 1 far out in the fog, muffled and with an echo." } },
  },
  presets: {
    diaphone: { label: { de: "Leuchtturm (Diaphon)", en: "Lighthouse (diaphone)" }, values: { pitch: 95, seconds: 1.6, grunt: 1, brightness: 0.35 } },
    "ship-horn": { label: { de: "Schiffshorn", en: "Ship's horn" }, values: { pitch: 170, seconds: 1.2, grunt: 0, brightness: 0.7, distance: 0.1 } },
    "far-off": { label: { de: "Fern im Nebel", en: "Far off in the fog" }, values: { distance: 0.9 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed);
    const fall = 0.45 * p.grunt, echo = 0.22 + 0.08 * p.distance;
    const ende = p.seconds + fall, s = buffer(ende + echo + 0.04), n = s.length;
    const saw = new Osc("saw", r()), sq = new Osc("square", r()), rough = new Osc("sine", r());
    const lp = new Biquad("lowpass", 800, 1.1), chuff = new Biquad("bandpass", 500, 1.2), air = new Biquad("bandpass", 1800, 1.5);
    const wobble = smooth(r, ende + 0.1, 0.25);
    const dry = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / RATE;
      if (t > ende + 0.02) break;
      // Puff and swell: the air arrives before the reed speaks
      const an = Math.min(1, Math.max(0, (t - 0.03) / 0.12));
      // In the grunt the pressure falls: pitch drops 6 semitones, the tone roughens and dies away
      const g = fall > 0 ? Math.min(1, Math.max(0, (t - p.seconds) / fall)) : t >= p.seconds ? 1 : 0;
      const ab = fall > 0 ? (1 - g) ** 1.5 : t < p.seconds ? 1 : Math.max(0, 1 - (t - p.seconds) / 0.06);
      const scoop = 1 - Math.min(1, t / 0.18);
      const hz = semitones(p.pitch, -1.5 * scoop * scoop - 6 * g * g) * (1 + 0.012 * (wobble(t) - 0.5));
      const am = 1 - 0.6 * g * (0.5 + 0.5 * rough.next(hz / 3));
      const env = an * ab;
      lp.set(p.pitch * (2 + 9 * p.brightness * env) * (1 - 0.4 * g), 1.1);
      const ton = lp.run(0.6 * saw.next(hz) + 0.5 * sq.next(hz)) * env * am;
      const puff = chuff.run(white(r)) * Math.max(0, 1 - t / 0.12) * 0.6;
      dry[i] = ton + puff + air.run(white(r)) * env * 0.05;
    }
    // Distance: high frequencies fade, and the cliffs throw back a quieter copy
    const far = new LowPass(), farEcho = new LowPass(), cut = 6000 * (1 - 0.8 * p.distance);
    const d = Math.round(echo * RATE), eg = 0.15 + 0.35 * p.distance;
    for (let i = 0; i < n; i++) {
      const x = dry[i] + (i >= d ? farEcho.run(dry[i - d], 1500) * eg : 0);
      s[i] = far.run(x, cut);
    }
    return s;
  },
});
