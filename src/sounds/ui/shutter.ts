import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// How long the film advance takes after each shot, and the pause before the next one
const AUFZUG = { none: 0, lever: 0.32, motor: 0.17 } as const;
const PAUSE = { none: 0.35, lever: 0.22, motor: 0.04 } as const;

export const shutter = defineSound({
  id: "shutter", category: "ui",
  title: { de: "Kameraverschluss", en: "Camera shutter" },
  description: {
    de: "Ein Foto wird gemacht: bei der Spiegelreflexkamera klappt der Spiegel hoch, der Verschluss öffnet und schließt sich, der Spiegel fällt zurück; bei der Sucherkamera tickt nur leise der Zentralverschluss. Danach auf Wunsch der Filmtransport mit dem Hebel oder dem Motor. Für Fotoapps, Bildschirmfotos, Museen, Reporter und Urlaubsszenen.",
    en: "A photo being taken: on a reflex camera the mirror flips up, the shutter opens and closes and the mirror drops back; on a compact or rangefinder only the leaf shutter ticks softly. Then, if wanted, the film is wound on by lever or motor. For photo apps, screenshots, museums, reporters and holiday scenes.",
  },
  params: {
    kind: { type: "choice", options: ["reflex", "leaf"], default: "reflex", label: { de: "Bauart", en: "Kind" },
      labels: { reflex: { de: "Spiegelreflex", en: "Reflex" }, leaf: { de: "Zentralverschluss", en: "Leaf shutter" } },
      describe: { de: "Welche Kamera: Spiegelreflex mit Spiegelschlag (ein satter, tiefer Klack), Zentralverschluss wie in Sucher- und Kompaktkameras (zwei leise, helle Ticks).", en: "Which camera: reflex with a mirror slap (a full, low clack), leaf shutter as in rangefinders and compacts (two soft, bright ticks)." } },
    exposure: { type: "number", min: 0.001, max: 0.25, step: 0.001, default: 0.008, unit: "s", label: { de: "Belichtungszeit", en: "Exposure" },
      describe: { de: "Wie lange der Verschluss offen ist, die Lücke zwischen Öffnen und Schließen: 0,001 s (1/1000) ein einziger Klick, 0,008 s (1/125) üblich, 0,25 s (1/4) zwei hörbar getrennte Klicks.", en: "How long the shutter stays open, the gap between opening and closing: 0.001 s (1/1000) a single click, 0.008 s (1/125) usual, 0.25 s (1/4) two clearly separate clicks." } },
    shots: { type: "integer", min: 1, max: 4, default: 1, label: { de: "Aufnahmen", en: "Shots" },
      describe: { de: "Wie viele Fotos nacheinander: 1 ein Bild, 4 eine Serie (mit Motor etwa drei Bilder pro Sekunde).", en: "How many photos in a row: 1 one picture, 4 a burst (with the motor about three pictures a second)." } },
    advance: { type: "choice", options: ["none", "lever", "motor"], default: "lever", label: { de: "Filmtransport", en: "Advance" },
      labels: { none: { de: "Keiner", en: "None" }, lever: { de: "Hebel", en: "Lever" }, motor: { de: "Motor", en: "Motor" } },
      describe: { de: "Was nach dem Auslösen kommt: keiner (digital), Hebel (ein schnelles Ratschen von etwa zwölf Klicks und das Zurückschnappen des Hebels), Motor (ein kurzes Surren um 200 Hz).", en: "What follows the release: none (digital), lever (a quick ratchet of about twelve clicks and the lever snapping back), motor (a short whirr around 200 Hz)." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß und schwer die Kamera ist: 0 eine kleine, helle Kamera (Spiegelschlag um 260 Hz), 0,5 übliche Kleinbildkamera, 1 eine schwere Mittelformatkamera (Spiegelschlag um 110 Hz, lauter).", en: "How large and heavy the camera is: 0 a small, bright camera (mirror slap around 260 Hz), 0.5 a usual 35 mm camera, 1 a heavy medium format camera (mirror slap around 110 Hz, louder)." } },
  },
  presets: {
    "film-reflex": { label: { de: "Spiegelreflex mit Film", en: "Film reflex" }, values: { kind: "reflex", advance: "lever" } },
    "motor-drive": { label: { de: "Motorserie", en: "Motor drive" }, values: { kind: "reflex", shots: 4, exposure: 0.002, advance: "motor", size: 0.6 } },
    rangefinder: { label: { de: "Sucherkamera", en: "Rangefinder" }, values: { kind: "leaf", exposure: 0.016, advance: "lever", size: 0.2 } },
    digital: { label: { de: "Digital", en: "Digital" }, values: { kind: "reflex", advance: "none", size: 0.4 } },
  },
  loop: false, maxSeconds: 3.6,
  build(p, seed) {
    const r = rng(seed), spiegel = p.kind === "reflex", gross = p.size;
    const auf = spiegel ? 0.014 : 0.002, zu = auf + p.exposure, ende = zu + (spiegel ? 0.022 : 0.004);
    const takt = ende + 0.06 + AUFZUG[p.advance] + PAUSE[p.advance];
    const s = buffer(0.02 + (p.shots - 1) * takt + ende + 0.06 + AUFZUG[p.advance] + 0.12);
    // One click: a burst of band-passed noise and a short metal ring
    const klick = (t: number, hz: number, decay: number, gain: number) => {
      const a = Math.round(t * RATE), bp = new Biquad("bandpass", hz, 1.2), ring = new Osc("sine", r()), f = hz * (1.3 + 0.1 * r());
      for (let i = 0; i < decay * 12 * RATE && a + i < s.length; i++) {
        const u = i / RATE;
        s[a + i] += (bp.run(white(r)) * envelope(u, 0.0002, decay) + ring.next(f) * envelope(u, 0.0003, decay * 1.6) * 0.25) * gain;
      }
    };
    // The mirror's slap: a low knock in the body, lower and louder in a large camera
    const schlag = (t: number, gain: number) => {
      const a = Math.round(t * RATE), o = new Osc("sine", 0.25), hz = 260 - 150 * gross;
      for (let i = 0; i < 0.12 * RATE && a + i < s.length; i++) {
        const u = i / RATE;
        s[a + i] += o.next(hz * (1 + 0.15 * Math.exp(-u / 0.006))) * envelope(u, 0.001, 0.018) * gain * (0.6 + 0.5 * gross);
      }
    };
    for (let k = 0; k < p.shots; k++) {
      const t0 = 0.02 + k * takt * (1 + 0.02 * (r() - 0.5));
      if (spiegel) {
        // Mirror up: the slap and a clack, then the two curtains, then the mirror drops back a little softer
        schlag(t0, 0.9); klick(t0, 2400 - 600 * gross, 0.004, 0.7);
        klick(t0 + auf, 4800, 0.0015, 0.45); klick(t0 + zu, 4200, 0.002, 0.6);
        schlag(t0 + ende, 0.45); klick(t0 + ende, 2100 - 500 * gross, 0.003, 0.45);
      } else {
        // The leaf shutter: two soft, bright ticks and the faint ring of its spring
        klick(t0 + auf, 6200, 0.0012, 0.35); klick(t0 + zu, 5600, 0.0015, 0.4);
      }
      const a0 = t0 + ende + 0.06;
      if (p.advance === "lever") {
        // The lever winds the film: about twelve ratchet clicks, quicker in the middle of the throw, then the lever snaps back
        const n = 12, lp = new LowPass(), a = Math.round(a0 * RATE), m = Math.round(0.26 * RATE);
        for (let i = 0; i < m && a + i < s.length; i++) s[a + i] += lp.run(white(r), 900) * Math.sin((Math.PI * i) / m) * 0.12;
        for (let j = 0; j < n; j++) {
          const u = j / (n - 1), t = a0 + 0.26 * (u - 0.12 * Math.sin(2 * Math.PI * u)) + 0.004 * r();
          klick(t, 3300 + 400 * r(), 0.0015, 0.35);
        }
        klick(a0 + AUFZUG.lever - 0.01, 1900, 0.003, 0.4);
      } else if (p.advance === "motor") {
        // The motor: a geared whirr that spins up, runs and stops with a small clunk
        const a = Math.round(a0 * RATE), m = Math.round(AUFZUG.motor * RATE), saege = new Osc("saw", r()), lp = new LowPass();
        const bp = new Biquad("bandpass", 1600, 1.5);
        for (let i = 0; i < m && a + i < s.length; i++) {
          const u = i / m, hoch = Math.min(1, u / 0.25), aus = Math.min(1, (1 - u) / 0.15);
          const hz = 120 + 90 * hoch - 30 * (1 - aus);
          s[a + i] += (lp.run(saege.next(hz), 1400) * 0.5 + bp.run(white(r)) * 0.25) * hoch * aus * 0.5;
        }
        klick(a0 + AUFZUG.motor - 0.005, 1700, 0.003, 0.35);
      }
    }
    return s;
  },
});
