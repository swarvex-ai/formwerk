import { Biquad, buffer, envelope, grains, LowPass, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const pottersWheel = defineSound({
  id: "potters-wheel", category: "ambience",
  title: { de: "Töpferscheibe", en: "Potter's wheel" },
  description: {
    de: "Eine Töpferscheibe im Betrieb als nahtlose Schleife: das tiefe Brummen der Scheibe, ein Tritt gegen das Schwungrad oder das Summen des Motors, und das nasse Reiben der Hände am Ton, das einmal je Umdrehung anschwillt, mit leisem Schmatzen. Für Töpfereien, Werkstätten und Handwerksspiele.",
    en: "A potter's wheel at work as a seamless loop: the low rumble of the wheel, a kick against the flywheel or the hum of the motor, and the wet rub of hands on the clay, swelling once per turn, with soft squelches. For potteries, workshops and craft games.",
  },
  params: {
    drive: { type: "choice", options: ["kick", "electric"], default: "kick", label: { de: "Antrieb", en: "Drive" },
      labels: { kick: { de: "Tretscheibe", en: "Kick wheel" }, electric: { de: "Elektrisch", en: "Electric" } },
      describe: { de: "Wie die Scheibe läuft: Tretscheibe, ein dumpfer Fußtritt gegen das Schwungrad alle zwei Umdrehungen und ein Rumpeln, das danach abklingt; elektrisch, ein gleichmäßiges Motorsummen um 100 Hz ohne Tritte.", en: "What turns the wheel: kick wheel, a dull kick of the foot against the flywheel every two turns and a rumble that fades after it; electric, an even motor hum around 100 Hz without kicks." } },
    speed: { type: "number", min: 60, max: 240, step: 10, default: 120, label: { de: "Drehzahl (U/min)", en: "Speed (rpm)" },
      describe: { de: "Umdrehungen je Minute: 60 langsam beim Abdrehen, 120 üblich beim Hochziehen, 240 schnell beim Zentrieren.", en: "Turns per minute: 60 slow for trimming, 120 usual for pulling up a wall, 240 fast for centring." } },
    hands: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Hände", en: "Hands" },
      describe: { de: "Das nasse Reiben der Hände am drehenden Ton (Rauschen um 1 bis 2 kHz): 0 keine Hände, die Scheibe läuft leer; 0,6 üblich; 1 kräftiges Drücken.", en: "The wet rub of the hands on the turning clay (noise around 1 to 2 kHz): 0 no hands, the wheel runs empty; 0.6 usual; 1 firm pressing." } },
    wobble: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Unrund", en: "Wobble" },
      describe: { de: "Wie unrund der Ton noch läuft: das Reiben schwillt einmal je Umdrehung an. 0 genau zentriert und gleichmäßig, 0,4 leicht, 1 ein deutliches Pochen je Umdrehung (frisch aufgesetzter Klumpen).", en: "How far off centre the clay still runs: the rub swells once per turn. 0 centred and even, 0.4 slight, 1 a clear pulse each turn (a freshly thrown lump)." } },
    wetness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Nässe", en: "Wetness" },
      describe: { de: "Wie nass der Ton ist: kurze schmatzende Laute in den Händen, öfter bei nassem Ton. 0 trocken, keine; 0,5 einige je Sekunde; 1 sehr nass und matschig.", en: "How wet the clay is: short squelches in the hands, more often on wet clay. 0 dry, none; 0.5 a few per second; 1 very wet and sloppy." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    throwing: { label: { de: "Hochziehen", en: "Throwing" }, values: { drive: "kick", speed: 120 } },
    centring: { label: { de: "Zentrieren", en: "Centring" }, values: { drive: "electric", speed: 220, hands: 0.9, wobble: 0.9, wetness: 0.7 } },
    trimming: { label: { de: "Abdrehen", en: "Trimming" }, values: { drive: "electric", speed: 70, hands: 0.35, wobble: 0.1, wetness: 0 } },
    idle: { label: { de: "Leerlauf", en: "Idle" }, values: { hands: 0, wetness: 0 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge);
    // A whole number of turns per loop (an even number for the kick every two turns), so the pulses line up at the seam
    const hz = p.speed / 60, kick = p.drive === "kick";
    const turns = Math.max(2, 2 * Math.round((p.seconds * hz) / 2)), periode = p.seconds / turns;
    const welle = (t: number) => 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / periode);
    // The wheel: low rumble of the wheel head and bearing, always on so the loop stays audible
    const tief = new LowPass(), brumm = smooth(r, laenge, 0.6);
    for (let i = 0; i < s.length; i++) s[i] = tief.run(white(r), 140) * 0.9 * (0.8 + 0.4 * brumm(i / RATE));
    if (kick) {
      // Kick: every two turns a dull scuff of the foot on the flywheel (low-passed noise, 70 ms) and a rumble that swells and fades
      const lp = new Biquad("lowpass", 260, 0.9), lp2 = new LowPass();
      for (let k = 0; k * 2 * periode < laenge; k++) {
        const at = Math.round(k * 2 * periode * RATE), laut = 0.9 + 0.2 * r(), d = 0.07 + 0.02 * r();
        for (let i = 0; i < 0.6 * RATE && at + i < s.length; i++) {
          const t = i / RATE;
          s[at + i] += lp.run(white(r)) * envelope(t, 0.004, d * 0.5) * 4 * laut + lp2.run(white(r), 90) * envelope(t, 0.05, 0.25) * 1.2;
        }
      }
    } else {
      // Electric: an even motor hum at 100 Hz with a weaker third harmonic and a faint belt whine
      const a = new Osc("sine", 0), b = new Osc("sine", 0.3), c = new Osc("sine", 0.6), zittern = smooth(r, laenge, 0.5);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, f = 100 * (1 + 0.002 * zittern(t));
        s[i] += (a.next(f) * 0.05 + b.next(f * 3) * 0.017 + c.next(f * 9.5) * 0.005) * (0.9 + 0.1 * zittern(t));
      }
    }
    // Hands: wet rub of noise around 1-2 kHz, swelling once per turn by the wobble
    if (p.hands > 0) {
      const bp = new Biquad("bandpass", 1300, 0.9), bp2 = new Biquad("bandpass", 2200, 1.4), druck = smooth(r, laenge, 0.8);
      for (let i = 0; i < s.length; i++) {
        const t = i / RATE, w = welle(t);
        s[i] += (bp.run(white(r)) + bp2.run(white(r)) * 0.5) * p.hands * 0.8 * (1 - 0.8 * p.wobble + 1.6 * p.wobble * w * w) * (0.8 + 0.4 * druck(t));
      }
    }
    // Squelches: short trains of tiny grains around 600-1500 Hz, from their own stream so the rest stays put
    if (p.wetness > 0 && p.hands > 0) {
      const q = rng(seed + 1), count = Math.round(p.wetness * 4 * p.seconds);
      for (let k = 0; k < count; k++) {
        const at = q() * (p.seconds - 0.1);
        grains(s, q, { start: at, seconds: 0.04 + 0.06 * p.wetness, count: 4 + Math.round(q() * 6), hz: 600 + q() * 900, q: 2.5, gain: 2.5 * (0.5 + p.hands), grain: 0.003, shape: "front" });
      }
    }
    return s;
  },
});
