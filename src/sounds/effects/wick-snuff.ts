import { Biquad, buffer, LowPass, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// partials of a thin brass cone, as ratios of its lowest ring, with their share and decay
const KEGEL = [[1, 1, 1], [2.32, 0.6, 0.7], [4.25, 0.35, 0.45], [6.63, 0.2, 0.3]] as const;

export const wickSnuff = defineSound({
  id: "wick-snuff", category: "effects",
  title: { de: "Kerze löschen", en: "Wick snuff" },
  description: {
    de: "Eine Kerze wird mit dem Löschhütchen erstickt: das Messinghütchen setzt mit einem hellen Klingen auf, darunter flackert die Flamme gedämpft und erstickt, dann wird das Hütchen leise klirrend abgehoben. Auf Wunsch knistert der Docht danach. Für Kirchen, Kerzenzieher, Schlösser und Gruselspiele.",
    en: "A candle put out with a bell snuffer: the brass cone lands with a bright tink, the flame flutters muffled under it and suffocates, then the cone is lifted with a faint clink. Optionally the wick crackles afterwards. For churches, chandlers, castles and horror games.",
  },
  params: {
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Hütchen", en: "Snuffer" },
      describe: { de: "Größe des Löschhütchens: 0 ein kleines Hütchen am Stiel, hell um 4800 Hz, 0,4 üblich, 1 ein großes Kirchenhütchen, tiefer um 2200 Hz und länger klingend.", en: "Size of the bell snuffer: 0 a small cone on a stick, bright around 4800 Hz, 0.4 usual, 1 a large church snuffer, lower around 2200 Hz and ringing longer." } },
    tap: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Aufsetzen", en: "Tap" },
      describe: { de: "Wie hart das Hütchen auf den Kerzenrand trifft: 0 kaum hörbar aufgelegt, 0,4 ein leises Klingen, 1 ein deutliches Anschlagen.", en: "How hard the cone touches the candle rim: 0 set down almost silently, 0.4 a soft tink, 1 a clear knock." } },
    smother: { type: "number", min: 0.1, max: 0.6, step: 0.01, default: 0.3, unit: "s", label: { de: "Ersticken", en: "Smother" },
      describe: { de: "Wie lange die Flamme unter dem Hütchen noch flackert, bis sie aus ist: 0,1 s sofort, 0,3 s üblich, 0,6 s eine dicke Kerze mit großem Docht.", en: "How long the flame flutters under the cone until it is out: 0.1 s at once, 0.3 s usual, 0.6 s a thick candle with a big wick." } },
    candles: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Kerzen", en: "Candles" },
      describe: { de: "Wie viele Kerzen nacheinander gelöscht werden: 1 eine, 3 drei auf einem Leuchter, mit kurzen Pausen dazwischen.", en: "How many candles are put out one after another: 1 one, 3 three on a candelabrum, with short pauses between." } },
    crackle: { type: "boolean", default: false, label: { de: "Knistern", en: "Crackle" },
      describe: { de: "Ob der heiße Docht nach dem Abheben noch leise knistert: an für ein paar feine Knackser, aus für ein sauberes Ende.", en: "Whether the hot wick crackles faintly after the cone is lifted: on for a few fine ticks, off for a clean end." } },
  },
  presets: {
    chapel: { label: { de: "Kapelle", en: "Chapel" }, values: { size: 0.9, tap: 0.3, smother: 0.45, candles: 3 } },
    bedside: { label: { de: "Nachttisch", en: "Bedside" }, values: { size: 0.1, tap: 0.2, smother: 0.18 } },
    workshop: { label: { de: "Werkstatt", en: "Workshop" }, values: { size: 0.5, tap: 0.7, smother: 0.35, crackle: true } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), hz = 4800 - 2600 * p.size, klang = 0.08 + 0.12 * p.size;
    // one candle: tink, smother, a short wait, the lift clink and the crackle; the smother shrinks to fit 2.3 s
    const ersticken = Math.min(p.smother, 2.3 / p.candles - 0.25 - (p.crackle ? 0.25 : 0) - 0.12);
    const kerze = 0.04 + ersticken + 0.12 + 0.25 + (p.crackle ? 0.25 : 0);
    const s = buffer(p.candles * kerze + 0.05);
    const klingen = (at: number, laut: number, ton: number) => {
      // a few decaying sine partials, struck with a short noise click
      for (const [ratio, anteil, abfall] of KEGEL) {
        const f = ton * ratio, tau = klang * abfall;
        if (f > RATE * 0.45) continue;
        for (let i = 0; i < 5 * tau * RATE && at + i < s.length; i++) {
          const t = i / RATE;
          s[at + i] += Math.sin(2 * Math.PI * f * t) * anteil * laut * Math.exp(-t / tau) * Math.min(1, t / 0.0008);
        }
      }
      for (let i = 0; i < 0.004 * RATE; i++) s[at + i] += white(r) * laut * 0.6 * (1 - i / (0.004 * RATE));
    };
    for (let n = 0; n < p.candles; n++) {
      const at = Math.round(n * kerze * RATE), ton = hz * (1 + 0.03 * (n % 2 === 0 ? n / 2 : -n));
      klingen(at, 0.2 + 0.4 * p.tap, ton);
      // the flame under the cone: low band-passed noise that flickers and dies out as the air runs out
      const flamme = new Biquad("bandpass", 600, 1.1), dumpf = new LowPass(), flacker = smooth(rng(seed + 1 + n), ersticken + 0.1, 0.025);
      const start = at + Math.round(0.01 * RATE), lang = Math.round((ersticken + 0.04) * RATE);
      for (let i = 0; i < lang; i++) {
        const x = i / lang, luft = (1 - x) ** 1.6 * Math.min(1, i / (0.012 * RATE));
        flamme.set(380 + 520 * (1 - x), 1.1);
        s[start + i] += dumpf.run(flamme.run(white(r)), 1400) * luft * (0.35 + 0.65 * flacker(i / RATE)) * 4;
      }
      // the cone is lifted: a faint clink, a little higher because it rings free
      const heben = at + Math.round((0.04 + ersticken + 0.12) * RATE);
      klingen(heben, 0.06 + 0.06 * p.tap, ton * 1.06);
      // the hot wick ticks a few times after the cone is off
      if (p.crackle) {
        const k = rng(seed + 11 + n), knack = new Biquad("bandpass", 3200, 2);
        for (let j = 0; j < 5; j++) {
          const tick = heben + Math.round((0.06 + 0.3 * k() * (0.4 + 0.6 * (j / 5))) * RATE), laut = 0.5 + 0.5 * k();
          for (let i = 0; i < 0.006 * RATE && tick + i < s.length; i++) s[tick + i] += knack.run(white(k)) * laut * Math.exp(-i / (0.0012 * RATE));
        }
      }
    }
    // ends on its own decay: a raised-cosine fade over the last 20 ms
    const f = Math.round(0.02 * RATE);
    for (let i = 0; i < f; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / f);
    return s;
  },
});
