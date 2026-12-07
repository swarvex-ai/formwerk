import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// How the machine reports at the end: the pitch of its beep, how many beeps, how long each one is
const ENDE = {
  beep: { hz: 2400, n: 1, lang: 0.14 },
  error: { hz: 900, n: 3, lang: 0.07 },
  none: { hz: 0, n: 0, lang: 0 },
} as const;

export const noteCounter = defineSound({
  id: "note-counter", category: "effects",
  title: { de: "Geldzählmaschine", en: "Note counter" },
  description: {
    de: "Eine Geldzählmaschine an der Bankkasse: der Motor läuft an, die Scheine rattern in schnellem, gleichmäßigem Takt durch die Walzen, der Motor läuft aus, und ein Piepton meldet die fertige Zählung oder drei tiefe Töne einen falschen Schein. Für Bank- und Kassenspiele, Tresorräume und Szenen mit viel Geld.",
    en: "A banknote counting machine at a bank counter: the motor spins up, the notes riffle through the rollers in a fast, even beat, the motor runs down, and a beep reports the finished count, or three low tones a suspect note. For bank and till games, vaults and scenes with a lot of money.",
  },
  params: {
    notes: { type: "integer", min: 10, max: 35, default: 25, label: { de: "Scheine", en: "Notes" },
      describe: { de: "Wie viele Scheine durchlaufen, je einer ein Schnarren: 10 ein kleines Bündel, 25 üblich, 35 ein dicker Stapel.", en: "How many notes run through, one flick each: 10 a small bundle, 25 usual, 35 a thick stack." } },
    speed: { type: "number", min: 20, max: 40, step: 1, default: 28, unit: "Hz", label: { de: "Tempo", en: "Speed" },
      describe: { de: "Scheine pro Sekunde: 20 eine einfache Tischmaschine, 28 üblich (rund 1700 in der Minute), 40 eine schnelle Bankmaschine.", en: "Notes per second: 20 a simple desk machine, 28 usual (about 1700 a minute), 40 a fast bank machine." } },
    crisp: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Frische", en: "Crispness" },
      describe: { de: "Wie neu die Scheine sind: 0 weiche, oft gebrauchte Scheine (ein dumpfes Flattern um 2 kHz), 0,6 üblich, 1 druckfrische Scheine (ein helles, scharfes Schnarren um 6 kHz).", en: "How new the notes are: 0 soft, much-used notes (a dull flutter around 2 kHz), 0.6 usual, 1 fresh from the printer (a bright, sharp riffle around 6 kHz)." } },
    motor: { type: "number", min: 60, max: 180, step: 5, default: 110, unit: "Hz", label: { de: "Motor", en: "Motor" },
      describe: { de: "Grundton des Motorsurrens bei voller Drehzahl: 60 Hz ein tiefes Brummen einer großen Maschine, 110 Hz üblich, 180 Hz ein helles Surren eines kleinen Geräts.", en: "Base pitch of the motor whir at full speed: 60 Hz the low hum of a large machine, 110 Hz usual, 180 Hz the high whir of a small device." } },
    end: { type: "choice", options: ["beep", "error", "none"], default: "beep", label: { de: "Ende", en: "End" },
      labels: { beep: { de: "Piepton", en: "Beep" }, error: { de: "Fehler", en: "Error" }, none: { de: "Kein Ton", en: "None" } },
      describe: { de: "Was die Maschine am Ende meldet: einen hellen Piepton (Zählung fertig), drei kurze tiefe Töne (ein falscher oder doppelter Schein) oder nichts.", en: "What the machine reports at the end: one bright beep (count done), three short low tones (a suspect or doubled note) or nothing." } },
  },
  presets: {
    "bank-counter": { label: { de: "Bankschalter", en: "Bank counter" }, values: { notes: 30, speed: 32, crisp: 0.7, motor: 120, end: "beep" } },
    "used-notes": { label: { de: "Gebrauchte Scheine", en: "Used notes" }, values: { notes: 20, speed: 22, crisp: 0.1, motor: 80 } },
    counterfeit: { label: { de: "Falschgeld", en: "Counterfeit" }, values: { notes: 15, end: "error" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), ende = ENDE[p.end as keyof typeof ENDE];
    const anlauf = 0.12, auslauf = 0.18, lauf = p.notes / p.speed;
    const beepAt = anlauf + lauf + 0.1, beepEnde = ende.n ? beepAt + ende.n * ende.lang + (ende.n - 1) * 0.05 : anlauf + lauf + auslauf;
    const s = buffer(Math.max(anlauf + lauf + auslauf, beepEnde) + 0.08);
    // The motor: a saw on the motor pitch through a soft filter, with a faint whine of its gears four times higher;
    // it spins up over 0.12 s and runs down over 0.18 s after the last note
    const saw = new Osc("saw"), whine = new Osc("sine"), lp = new LowPass();
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE, dreh = t < anlauf ? 0.3 + 0.7 * (t / anlauf) : t < anlauf + lauf ? 1 : Math.max(0, 1 - (t - anlauf - lauf) / auslauf);
      if (dreh <= 0) continue;
      const hz = p.motor * dreh, laut = Math.min(1, t / 0.01) * dreh ** 1.5;
      s[i] += (lp.run(saw.next(hz), 700) * 0.08 + whine.next(hz * 4) * 0.012) * laut;
    }
    // Every note: a short burst of bright paper noise as it snaps past the roller, and a soft tick of the roller
    const hell = 2000 * 3 ** p.crisp, kurz = 0.006 - 0.003 * p.crisp;
    for (let k = 0; k < p.notes; k++) {
      const at = Math.round((anlauf + (k + 0.5 + 0.06 * (r() - 0.5)) / p.speed) * RATE), laut = 0.85 + 0.15 * r();
      const bp = new Biquad("bandpass", hell * (0.9 + 0.2 * r()), 1.6), hp = new Biquad("highpass", 1200, 0.7), tick = new Biquad("bandpass", 600, 4);
      for (let i = 0; i < 0.03 * RATE && at + i < s.length; i++) {
        const t = i / RATE, n = white(r);
        s[at + i] += (hp.run(bp.run(n)) * envelope(t, 0.0003, kurz) * 2.2 + tick.run(n) * envelope(t, 0.0002, 0.002) * 0.8) * laut;
      }
    }
    // The report: a sine with a touch of square, each tone with soft 3 ms edges
    for (let k = 0; k < ende.n; k++) {
      const at = Math.round((beepAt + k * (ende.lang + 0.05)) * RATE), sine = new Osc("sine"), sq = new Osc("square"), n = Math.round((ende.lang + 0.02) * RATE);
      for (let i = 0; i < n && at + i < s.length; i++) {
        const t = i / RATE, env = Math.min(1, t / 0.003) * (t < ende.lang ? 1 : Math.exp(-(t - ende.lang) / 0.004));
        s[at + i] += (0.4 * sine.next(ende.hz) + 0.08 * sq.next(ende.hz)) * env;
      }
    }
    return s;
  },
});
