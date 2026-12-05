import { Biquad, buffer, LowPass, Osc, RATE } from "../../core/audio";
import { defineSound } from "../define";

export const scannerBeep = defineSound({
  id: "scanner-beep", category: "ui",
  title: { de: "Kassenscanner", en: "Scanner beep" },
  description: {
    de: "Der Piepton eines Strichcode-Scanners an der Supermarktkasse: ein kurzer, heller Ton, wenn die Ware erkannt ist, zwei Töne für eine Menge oder ein tiefes Schnarren, wenn der Code nicht gelesen wurde. Für Kassen- und Ladenspiele, Lager-Apps und Einkaufsszenen.",
    en: "The beep of a barcode scanner at a supermarket checkout: a short, bright tone when the item is read, two tones for a quantity, or a low rasp when the code was not read. For checkout and shop games, warehouse apps and shopping scenes.",
  },
  params: {
    pitch: { type: "number", min: 1500, max: 4000, step: 10, default: 2700, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Höhe des Pieptons: 1800 Hz weicher wie ein Handscanner, 2700 Hz üblich an der Kasse, 3800 Hz schrill wie ein kleiner Summer.", en: "Pitch of the beep: 1800 Hz softer like a handheld scanner, 2700 Hz usual at a checkout, 3800 Hz shrill like a tiny buzzer." } },
    length: { type: "number", min: 0.04, max: 0.25, step: 0.01, default: 0.1, unit: "s", label: { de: "Tonlänge", en: "Beep length" },
      describe: { de: "Dauer jedes Pieptons: 0,05 s ein knappes Piep, 0,1 s üblich, 0,22 s ein langer Ton wie an einer alten Kasse.", en: "Duration of each beep: 0.05 s a brief blip, 0.1 s usual, 0.22 s a long tone like an old till." } },
    result: { type: "choice", options: ["ok", "double", "error"], default: "ok", label: { de: "Ergebnis", en: "Result" },
      labels: { ok: { de: "Erkannt", en: "Read" }, double: { de: "Doppelt", en: "Double" }, error: { de: "Fehler", en: "Error" } },
      describe: { de: "Was der Scanner meldet: einen Ton (Ware erkannt), zwei Töne (Menge oder Gutschein) oder ein tiefes, raues Schnarren in drei Stößen (Code nicht lesbar).", en: "What the scanner reports: one tone (item read), two tones (a quantity or a coupon) or a low, rough rasp in three pulses (code not readable)." } },
    gap: { type: "number", min: 0.03, max: 0.2, step: 0.01, default: 0.07, unit: "s", label: { de: "Pause", en: "Gap" },
      describe: { de: "Stille zwischen zwei Tönen oder Stößen: 0,04 s ein schnelles Doppelpiep, 0,07 s üblich, 0,18 s deutlich getrennt.", en: "Silence between two tones or pulses: 0.04 s a quick double blip, 0.07 s usual, 0.18 s clearly apart." } },
    tone: { type: "choice", options: ["piezo", "pure"], default: "piezo", label: { de: "Klangfarbe", en: "Timbre" },
      labels: { piezo: { de: "Piezo", en: "Piezo" }, pure: { de: "Rein", en: "Pure" } },
      describe: { de: "Piezo hart und durchdringend wie der kleine Summer im Scanner, rein wie ein weicher Sinuston aus einem Lautsprecher.", en: "Piezo hard and piercing like the tiny buzzer inside a scanner, pure like a soft sine tone from a speaker." } },
  },
  presets: {
    checkout: { label: { de: "Kasse", en: "Checkout" }, values: { pitch: 2900, length: 0.08 } },
    quantity: { label: { de: "Menge", en: "Quantity" }, values: { result: "double", length: 0.07, gap: 0.05 } },
    "not-read": { label: { de: "Nicht gelesen", en: "Not read" }, values: { result: "error", length: 0.12 } },
    handheld: { label: { de: "Handscanner", en: "Handheld" }, values: { pitch: 1900, length: 0.14, tone: "pure" } },
  },
  loop: false, maxSeconds: 1.25,
  build(p) {
    const lead = 0.01, tail = 0.06;
    // An error rasps in three pulses well below the beep, so it never reads as a good scan
    const pulses = p.result === "ok" ? 1 : p.result === "double" ? 2 : 3;
    const hz = p.result === "error" ? Math.max(180, p.pitch / 8) : p.pitch;
    const s = buffer(lead + pulses * p.length + (pulses - 1) * p.gap + tail);
    for (let k = 0; k < pulses; k++) {
      const at = Math.round((lead + k * (p.length + p.gap)) * RATE), n = Math.round((p.length + tail) * RATE);
      // Each pulse has its own oscillators and filters, so no phase or ring carries over
      const sq = new Osc("square"), sine = new Osc("sine"), saw = new Osc("saw"), bp = new Biquad("bandpass", hz, 3), lp = new LowPass();
      for (let i = 0; i < n && at + i < s.length; i++) {
        const t = i / RATE, env = Math.min(1, t / 0.003) * (t < p.length ? 1 : Math.exp(-(t - p.length) / 0.006));
        let x: number;
        if (p.result === "error") {
          // A sawtooth with a 50 Hz flutter through a soft filter: the rasp of a buzzer coil
          x = lp.run(saw.next(hz) * (1 - 0.4 * (1 + Math.sin(2 * Math.PI * 50 * t))), 1800);
        } else if (p.tone === "piezo") {
          // A square through a band at its own pitch: the fundamental rings, the odd overtones stay as a hard edge
          const q = sq.next(hz);
          x = 0.55 * bp.run(q) + 0.18 * q + 0.3 * sine.next(hz);
        } else x = sine.next(hz);
        s[at + i] += x * env;
      }
    }
    return s;
  },
});
