import { Biquad, buffer, envelope, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 2.5, GRIFF = 0.12, RAND = 0.02;

export const winding = defineSound({
  id: "winding", category: "effects",
  title: { de: "Uhr aufziehen", en: "Winding a clock" },
  description: {
    de: "Eine Uhr wird aufgezogen: Der Aufzugsschlüssel dreht sich, die Sperrklinke springt über die Zähne des Ratschenrads und macht pro Umdrehung einen kurzen Schwall von Klicks, dazu das leichte Reiben des Schlüssels im Aufzug. Zwischen den Umdrehungen lässt die Hand los und fasst neu an, und es gibt eine kurze Pause. Je straffer die Feder wird, desto höher und lauter werden die späteren Klicks. Für Uhrtürme, Uhrmacher, Kaminuhren, Spieluhren und Aufzugsspielzeug.",
    en: "Winding a clock: the key turns, the pawl jumps the teeth of the ratchet wheel, each turn a short burst of clicks, with the soft rub of the key in its arbor underneath. Between turns the hand lets go and grips again, and there is a short pause. As the spring tightens, the later clicks sit a little higher and louder. For clock towers, clockmakers, mantel clocks, music boxes and wind-up toys.",
  },
  params: {
    turns: { type: "integer", min: 1, max: 6, default: 4, label: { de: "Umdrehungen", en: "Turns" },
      describe: { de: "Wie oft der Aufzugsschlüssel gedreht wird: 1 ein kurzes Nachziehen, 4 üblich, 6 eine heruntergelaufene Uhr.", en: "How many turns of the key: 1 a quick top-up, 4 usual, 6 a run-down clock." } },
    teeth: { type: "integer", min: 3, max: 10, default: 6, label: { de: "Zähne", en: "Teeth" },
      describe: { de: "Klicks pro Umdrehung, wenn die Sperrklinke über die Zähne springt: 4 eine grobe Turmuhr, 6 eine Kaminuhr, 9 eine feine Taschenuhr.", en: "Clicks per turn as the pawl jumps the teeth: 4 a coarse tower clock, 6 a mantel clock, 9 a fine pocket watch." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Größe", en: "Size" },
      describe: { de: "Größe des Uhrwerks: 0 eine Taschenuhr (dünne Klicks um 4 kHz, schnelle Umdrehungen), 0,4 eine Kaminuhr, 1 eine Turmuhr (schwere Klicks um 1,5 kHz, langsamere Umdrehungen).", en: "Size of the clockwork: 0 a pocket watch (thin clicks around 4 kHz, fast turns), 0.4 a mantel clock, 1 a tower clock (heavy clicks around 1.5 kHz, slower turns)." } },
    tension: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Spannung", en: "Tension" },
      describe: { de: "Wie stark die Klicks steigen, während die Feder straffer wird: 0 gleichmäßig, 0,5 üblich, 1 deutlich steigend (bis zu einem Viertel höher beim letzten Mal).", en: "How much the clicks rise as the spring tightens: 0 even, 0.5 usual, 1 clearly rising (up to a quarter higher on the last turn)." } },
  },
  presets: {
    mantel: { label: { de: "Kaminuhr", en: "Mantel clock" }, values: { turns: 4 } },
    watch: { label: { de: "Taschenuhr", en: "Pocket watch" }, values: { size: 0, teeth: 9, turns: 5 } },
    tower: { label: { de: "Turmuhr", en: "Tower clock" }, values: { size: 1, teeth: 4, turns: 3 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed);
    const turns = p.turns, teeth = p.teeth, size = p.size, tension = p.tension;
    const DREH = 0.16 + 0.1 * size, hz0 = 4200 * 0.35 ** size;
    const laenge = Math.min(MAX, RAND + turns * (DREH + GRIFF) + 0.1);
    const s = buffer(laenge), d = 0.0008 + 0.0012 * size;
    // One click: the pawl jumping one tooth, a bandpassed tick with a short ping
    const click = (at: number, hz: number, g: number) => {
      const bp = new Biquad("bandpass", hz, 5);
      const i0 = Math.round(at * RATE), n = Math.round(0.015 * RATE);
      for (let i = 0; i < n && i0 + i < s.length; i++) {
        const t = i / RATE, e = envelope(t, 0.0002, d);
        s[i0 + i] += (bp.run(white(r)) * 4 + Math.sin(2 * Math.PI * hz * t) * 0.6) * e * g;
      }
    };
    for (let k = 0; k < turns; k++) {
      const an = RAND + k * (DREH + GRIFF);
      const straff = k / Math.max(1, turns - 1);
      const hz = hz0 * (1 + 0.25 * tension * straff), g = 0.6 + 0.4 * straff;
      // Rub: the key in the arbor, through the whole turn
      const bpR = new Biquad("bandpass", 900 * 0.6 ** size, 1.5);
      const r0 = Math.round(an * RATE), rn = Math.round(DREH * RATE);
      for (let i = 0; i < rn && r0 + i < s.length; i++) {
        const t = i / RATE;
        s[r0 + i] += bpR.run(white(r)) * 0.06 * Math.sin(Math.PI * t / DREH);
      }
      // Clicks: the pawl jumping the teeth, one per tooth, jittered in time and strength
      for (let z = 0; z < teeth; z++) {
        const bei = an + DREH * (z + 0.3 * (r() - 0.5)) / teeth;
        click(bei, hz * (0.97 + 0.06 * r()), g * (0.85 + 0.3 * r()));
      }
    }
    return s;
  },
});
