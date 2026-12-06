import { Biquad, buffer, envelope, LowPass, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const filmProjector = defineSound({
  id: "film-projector", category: "ambience",
  title: { de: "Filmprojektor", en: "Film projector" },
  description: {
    de: "Ein Filmprojektor im Betrieb als nahtlose Schleife: das schnelle Rattern des Greifers, der den Film Bild für Bild weiterzieht, darunter das Summen von Motor und Lüfter und ein leises Schleifen der Filmspule bei jeder Umdrehung. Für Kinos, Vorführräume, Heimkino der Fünfzigerjahre und Stummfilmszenen.",
    en: "A film projector running as a seamless loop: the quick rattle of the claw pulling the film on frame by frame, beneath it the hum of the motor and the fan and a soft rub of the reel on every turn. For cinemas, projection booths, fifties home movies and silent film scenes.",
  },
  params: {
    fps: { type: "integer", min: 16, max: 30, step: 1, default: 24, unit: "Hz", label: { de: "Bilder je Sekunde", en: "Frames per second" },
      describe: { de: "Wie viele Bilder der Greifer je Sekunde weiterzieht, so schnell rattert er: 16 bis 18 ein Stummfilm oder Schmalfilm, 24 das Kino, 30 schnell.", en: "How many frames the claw pulls on per second, which is how fast it rattles: 16 to 18 a silent film or home movie, 24 the cinema, 30 fast." } },
    clatter: { type: "number", min: 0.1, max: 1, step: 0.05, default: 0.6, label: { de: "Rattern", en: "Clatter" },
      describe: { de: "Wie laut das Rattern je Bild ist, ein helles Ticken des Greifers (um 2,5 kHz) und ein dumpferes Klacken (um 700 Hz): 0,1 leise hinter der Glasscheibe des Vorführraums, 0,6 üblich, 1 ein lauter Schmalfilmprojektor im Wohnzimmer.", en: "How loud the rattle is on every frame, a bright tick of the claw (around 2.5 kHz) and a duller clack (around 700 Hz): 0.1 soft behind the glass of the projection booth, 0.6 usual, 1 a loud home-movie projector in the living room." } },
    motor: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Motor", en: "Motor" },
      describe: { de: "Das Summen des Motors (um 100 Hz) und das Rauschen des Lüfters, der die Lampe kühlt: 0 nicht zu hören, 0,5 sanft, 1 deutlich.", en: "The hum of the motor (around 100 Hz) and the rush of the fan that cools the lamp: 0 not heard, 0.5 soft, 1 clear." } },
    reel: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Spule", en: "Reel" },
      describe: { de: "Ein leises Schleifen und Knarren der Filmspule, das einmal je Umdrehung anschwillt (etwa alle 2 s): 0 keins, 0,4 leise, 1 deutlich.", en: "A soft rub and creak of the film reel, swelling once per turn (about every 2 s): 0 none, 0.4 soft, 1 clear." } },
    wear: { type: "number", min: 0, max: 1, step: 0.05, default: 0.2, label: { de: "Abnutzung", en: "Wear" },
      describe: { de: "Wie alt und ausgeleiert der Projektor ist: das Rattern wird ungleichmäßig und ab und zu klappert der Greifer doppelt. 0 neu und gleichmäßig, 0,2 leicht, 1 ein alter, lockerer Projektor.", en: "How old and worn the projector is: the rattle grows uneven and now and then the claw clatters twice. 0 new and even, 0.2 slight, 1 an old, loose projector." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    cinema: { label: { de: "Kino", en: "Cinema" }, values: { fps: 24, clatter: 0.35, motor: 0.7, reel: 0.2, wear: 0.05 } },
    "home-movie": { label: { de: "Schmalfilm", en: "Home movie" }, values: { fps: 18, clatter: 0.9, motor: 0.35, reel: 0.5, wear: 0.3 } },
    "silent-film": { label: { de: "Stummfilm", en: "Silent film" }, values: { fps: 16, clatter: 0.8, motor: 0.2, reel: 0.7, wear: 0.8 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge);
    // Whole numbers of frames and reel turns per loop, so the rattle and the rub line up at the seam
    const bilder = p.fps * p.seconds, bild = p.seconds / bilder;
    const turns = Math.max(1, Math.round(p.seconds / 2)), turn = p.seconds / turns;
    // Mechanism: a faint low rumble of the gears, always on so the loop stays audible
    const tief = new LowPass();
    for (let i = 0; i < s.length; i++) s[i] = tief.run(white(r), 180) * 0.4;
    // Motor and fan: hum at 100 Hz with two harmonics and a band of fan noise around 900 Hz
    if (p.motor > 0) {
      const a = new Osc("sine", 0), b = new Osc("sine", 0.3), c = new Osc("sine", 0.6), fan = new Biquad("bandpass", 900, 0.5), wanken = smooth(r, laenge, 0.5);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, w = 1 + 0.008 * (wanken(t) - 0.5);
        s[i] += (a.next(100 * w) * 0.5 + b.next(200 * w) * 0.3 + c.next(300 * w) * 0.12) * p.motor * 0.14 + fan.run(white(r)) * p.motor * 0.35;
      }
    }
    // Every frame: the claw's bright tick and, a third of a frame later, the duller clack of the gate
    const q = rng(seed + 1);
    for (let k = 0; k < bilder + Math.ceil(LOOP_TAIL / bild); k++) {
      const wackeln = p.wear * 0.12 * bild * (q() - 0.5), at = Math.round((k * bild + Math.max(0, wackeln + p.wear * 0.06 * bild)) * RATE);
      const laut = p.clatter * (1 - 0.15 * p.wear + 0.3 * p.wear * q());
      const a = new Osc("sine", q()), b = new Osc("sine", q()), f = 2500 * (0.95 + 0.1 * q());
      for (let i = 0; i < 0.02 * RATE && at + i < s.length; i++) {
        const t = i / RATE;
        s[at + i] += (a.next(f) + 0.5 * b.next(f * 1.61)) * envelope(t, 0.0003, 0.0035) * laut * 0.7;
      }
      const at2 = at + Math.round(bild * 0.33 * RATE), c = new Osc("sine", q()), d = new Osc("sine", q()), g = 700 * (0.95 + 0.1 * q());
      for (let i = 0; i < 0.04 * RATE && at2 + i < s.length; i++) {
        const t = i / RATE;
        s[at2 + i] += (c.next(g) + 0.5 * d.next(g * 2.3)) * envelope(t, 0.0005, 0.006) * laut * 0.6;
      }
      // A worn claw now and then clatters a second time half a frame later
      if (q() < p.wear * 0.25) {
        const at3 = at + Math.round(bild * 0.55 * RATE), e = new Osc("sine", q()), h = 1800 * (0.9 + 0.2 * q());
        for (let i = 0; i < 0.02 * RATE && at3 + i < s.length; i++) s[at3 + i] += e.next(h) * envelope(i / RATE, 0.0003, 0.004) * laut * 0.5;
      }
    }
    // Reel: a rub of noise around 1.6 kHz that swells once per turn, with a short creak at its peak
    if (p.reel > 0) {
      const bp = new Biquad("bandpass", 1600, 1.2), rub = smooth(r, laenge, 0.4);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, w = 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / turn);
        s[i] += bp.run(white(r)) * p.reel * 0.5 * w * w * (0.7 + 0.6 * rub(t));
      }
      for (let k = 0; k * turn < laenge; k++) {
        const at = Math.round((k + 0.5) * turn * RATE), o = new Osc("saw", 0), f = 380 * (0.97 + 0.06 * r());
        for (let i = 0; i < 0.12 * RATE && at + i < s.length; i++) {
          const t = i / RATE;
          s[at + i] += o.next(f * (1 + 0.04 * Math.sin(2 * Math.PI * 30 * t))) * envelope(t, 0.02, 0.04) * p.reel * 0.08;
        }
      }
    }
    return s;
  },
});
