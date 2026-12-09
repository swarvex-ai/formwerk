import { Biquad, buffer, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

/** The budget of the effects category (tests/core/sounds.test.ts). */
const MAX = 2.5;

export const micCheck = defineSound({
  id: "mic-check", category: "effects",
  title: { de: "Mikrofonprobe", en: "Mic check" },
  description: {
    de: "Jemand klopft vor dem Auftritt mit dem Finger auf das Mikrofon: dumpfe, verstärkte Schläge aus den Lautsprechern, der Saal hallt nach, dann schaukelt sich eine Rückkopplung zu einem schrillen Pfeifen auf, bis der Regler heruntergezogen wird. Für Bühnen, Schulaulen, Konzerte und Ansagen.",
    en: "Someone taps the microphone with a finger before the show: dull, amplified thumps from the speakers, the hall echoes, then feedback builds up into a shrill whine until the fader is pulled down. For stages, school halls, concerts and announcements.",
  },
  params: {
    taps: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Klopfer", en: "Taps" },
      describe: { de: "Wie oft auf das Mikrofon geklopft wird: 1 ein kurzer Test, 2 das übliche Tock-tock, 3 ein ungeduldiges Klopfen.", en: "How often the microphone is tapped: 1 a quick test, 2 the usual tap-tap, 3 an impatient knocking." } },
    gap: { type: "number", min: 0.2, max: 0.6, step: 0.05, default: 0.35, unit: "s", label: { de: "Abstand", en: "Gap" },
      describe: { de: "Zeit zwischen zwei Klopfern: 0,2 s schnell hintereinander, 0,35 s üblich, 0,6 s mit einer Pause zum Horchen.", en: "Time between two taps: 0.2 s in quick succession, 0.35 s usual, 0.6 s with a pause to listen." } },
    feedback: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Rückkopplung", en: "Feedback" },
      describe: { de: "Wie stark das Pfeifen danach wird: 0 gar keins, 0,6 ein kurzes Aufheulen, 1 ein langes, lautes Kreischen, bevor jemand den Regler zieht.", en: "How strong the whine afterwards gets: 0 none at all, 0.6 a short howl, 1 a long, loud screech before someone pulls the fader." } },
    pitch: { type: "number", min: 600, max: 4000, step: 10, default: 2400, unit: "Hz", label: { de: "Pfeifton", en: "Whine pitch" },
      describe: { de: "Die Tonhöhe des Pfeifens: 800 Hz ein tiefes Brummen einer großen Anlage, 2400 Hz das übliche Pfeifen, 3800 Hz ein schrilles Kreischen.", en: "The pitch of the whine: 800 Hz a low howl of a big PA, 2400 Hz the usual whine, 3800 Hz a shrill screech." } },
    room: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Saal", en: "Hall" },
      describe: { de: "Wie stark der Raum nachhallt: 0 trocken wie im Freien, 0,5 eine Aula, 1 eine große, leere Halle.", en: "How much the room echoes: 0 dry as outdoors, 0.5 a school hall, 1 a big, empty hall." } },
  },
  presets: {
    soundcheck: { label: { de: "Soundcheck", en: "Soundcheck" }, values: { taps: 2, feedback: 0.6 } },
    "tap-tap": { label: { de: "Nur Klopfen", en: "Just tapping" }, values: { taps: 3, gap: 0.25, feedback: 0 } },
    screech: { label: { de: "Kreischen", en: "Screech" }, values: { taps: 1, feedback: 1, pitch: 3600 } },
    "big-hall": { label: { de: "Große Halle", en: "Big hall" }, values: { taps: 2, gap: 0.5, feedback: 0.4, pitch: 1100, room: 1 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), start = 0.03;
    // The whine: it builds up for a while, holds a moment at full level, then the fader takes it away
    const pfeift = p.feedback > 0, aufbau = 0.25 + 0.65 * p.feedback, halt = 0.05 + 0.15 * p.feedback, weg = 0.08;
    const pfeifen = pfeift ? 0.12 + aufbau + halt + weg : 0;
    const hall = 0.25 + 0.4 * p.room;
    // Taps closer together where the whine and the echo would not fit into the budget otherwise
    const gap = Math.min(p.gap, (MAX - 0.05 - start - 0.12 - pfeifen - hall) / Math.max(1, p.taps - 1));
    const letzter = start + (p.taps - 1) * gap;
    const s = buffer(letzter + Math.max(0.12, pfeifen) + hall);

    // A tap: the fingertip on the grille knocks briefly (bright noise), the capsule thumps (a low, short boom
    // that the closeness of the finger makes heavy)
    for (let k = 0; k < p.taps; k++) {
      const t0 = start + k * gap + (k > 0 ? (r() * 2 - 1) * 0.015 : 0), a = k === 0 ? 1 : 0.8 + 0.2 * r();
      const boom = 95 + 30 * r(), i0 = Math.round(t0 * RATE), lp = new LowPass();
      const w = (2 * Math.PI * boom) / RATE, rr = Math.exp(-1 / (0.045 * RATE));
      let y1 = 0, y2 = 0;
      for (let j = 0; j < 0.3 * RATE && i0 + j < s.length; j++) {
        const x = j < 24 ? 1 - j / 24 : 0;
        const y = 2 * rr * Math.cos(w) * y1 - rr * rr * y2 + x * Math.sin(w);
        y2 = y1; y1 = y;
        const knock = lp.run(white(r), 2500) * Math.exp(-j / (0.004 * RATE));
        s[i0 + j] += a * (y * 1.6 + knock * 0.9);
      }
    }

    // The whine: a sine that grows exponentially out of nothing, drifts up a little and wobbles, with a second
    // harmonic from the overdriven speaker
    if (pfeift) {
      const t1 = letzter + 0.12, f0 = p.pitch * (0.99 + 0.02 * r()), lauter = 0.5 + 0.7 * p.feedback;
      const o1 = new Osc("sine"), o2 = new Osc("sine"), wob = new Osc("sine", r());
      for (let i = Math.round(t1 * RATE); i < s.length; i++) {
        const t = i / RATE - t1;
        const g = t < aufbau ? Math.exp((t - aufbau) / (aufbau / 6)) : t < aufbau + halt ? 1 : Math.max(0, 1 - (t - aufbau - halt) / weg) ** 2;
        if (g <= 0 && t > aufbau) break;
        const f = f0 * (1 + 0.012 * Math.min(1, t / (aufbau + halt)) + 0.003 * wob.next(5.5));
        s[i] += lauter * g * (o1.next(f) + 0.18 * o2.next(2 * f));
      }
    }

    // The PA: no rumble below 70 Hz, a soft clip of the overdriven amplifier, and the hall as a damped echo
    const hp = new Biquad("highpass", 70, 0.7), echoLp = new LowPass();
    const d = Math.round((0.06 + 0.05 * p.room) * RATE), back = 0.25 + 0.4 * p.room;
    for (let i = 0; i < s.length; i++) {
      const x = Math.tanh(1.3 * hp.run(s[i])) / Math.tanh(1.3);
      s[i] = x + (i >= d ? echoLp.run(s[i - d], 3500) * back : 0);
    }
    return s;
  },
});
