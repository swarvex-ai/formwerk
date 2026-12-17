import { Biquad, buffer, envelope, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const paperFold = defineSound({
  id: "paper-fold", category: "effects",
  title: { de: "Papier falzen", en: "Paper fold" },
  description: {
    de: "Ein Bogen Papier wird gefaltet und mit dem Falzbein scharf nachgestrichen: das Blatt knistert beim Umlegen, landet mit einem leisen Klaps, dann gleitet das Falzbein ein- bis dreimal schabend den Bruch entlang. Für Buchbinder, Schreibstuben, Briefe und Bastelspiele.",
    en: "A sheet of paper folded and creased sharp with a bone folder: the sheet crackles as it bends over, lands with a soft pat, then the folder scrapes along the fold one to three times. For bookbinders, scriptoria, letters and crafting games.",
  },
  params: {
    paper: { type: "number", min: 0, max: 1, step: 0.05, default: 0.35, label: { de: "Papier", en: "Paper" },
      describe: { de: "0 dünnes Briefpapier, hell und knisternd (um 5000 Hz), 0,35 ein Druckbogen, 1 dicker Karton, dumpf und tief (um 1800 Hz).", en: "0 thin letter paper, bright and crackling (around 5000 Hz), 0.35 a printed sheet, 1 thick card, dull and low (around 1800 Hz)." } },
    folds: { type: "integer", min: 1, max: 2, default: 1, label: { de: "Brüche", en: "Folds" },
      describe: { de: "Wie oft der Bogen gefaltet wird: 1 einmal in der Mitte wie ein Brief, 2 noch einmal wie ein Bogen für ein Buch.", en: "How often the sheet is folded: 1 once in the middle like a letter, 2 again like a sheet for a book." } },
    strokes: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Striche", en: "Strokes" },
      describe: { de: "Wie oft das Falzbein über jeden Bruch streicht: 1 ein schneller Strich, 3 sorgfältig wie beim Buchbinder.", en: "How often the bone folder runs along each fold: 1 a quick stroke, 3 carefully like a bookbinder." } },
    stroke: { type: "number", min: 0.15, max: 0.45, step: 0.01, default: 0.28, unit: "s", label: { de: "Strichdauer", en: "Stroke length" },
      describe: { de: "Dauer eines Strichs mit dem Falzbein: 0,15 s ein kurzer Wisch, 0,28 s üblich, 0,45 s ein langer Bogen. Bei vielen Brüchen und Strichen wird er gekürzt, damit alles in 2,5 s passt.", en: "Length of one stroke of the bone folder: 0.15 s a short swipe, 0.28 s usual, 0.45 s a long sheet. With many folds and strokes it is shortened so that everything fits in 2.5 s." } },
    pressure: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Druck", en: "Pressure" },
      describe: { de: "Wie fest das Falzbein drückt: 0 ein leises Streichen, 0,5 üblich, 1 ein lautes, raues Schaben mit tiefem Druck darunter.", en: "How hard the bone folder presses: 0 a soft stroke, 0.5 usual, 1 a loud, rough scrape with a low press under it." } },
  },
  presets: {
    letter: { label: { de: "Brief", en: "Letter" }, values: { paper: 0.1, folds: 1, strokes: 1, stroke: 0.2, pressure: 0.3 } },
    signature: { label: { de: "Druckbogen", en: "Book sheet" }, values: { paper: 0.35, folds: 2, strokes: 2 } },
    card: { label: { de: "Karton", en: "Card" }, values: { paper: 0.95, folds: 1, strokes: 3, stroke: 0.38, pressure: 0.85 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), hz = 5000 - 3200 * p.paper, umlegen = 0.22 + 0.08 * p.paper, pause = 0.06;
    // the stroke shrinks until every fold with its strokes fits into 2.3 s
    const strich = Math.min(p.stroke, (2.3 / p.folds - umlegen - 0.08) / p.strokes - pause);
    const bruch = umlegen + 0.08 + p.strokes * (strich + pause);
    const s = buffer(p.folds * bruch + 0.18);
    for (let n = 0; n < p.folds; n++) {
      const at = Math.round(n * bruch * RATE), laut = 0.85 ** n;
      // the sheet bends over: band-passed noise chopped by a jittered gain every 1 to 3 ms
      const bp = new Biquad("bandpass", hz, 0.8 + (1 - p.paper) * 0.5);
      let gain = 0, ziel = r(), links = 0;
      for (let i = 0; i < umlegen * RATE; i++) {
        const x = i / RATE / umlegen, hull = Math.sin(Math.PI * x) ** 2;
        if (links-- <= 0) { links = Math.round((0.001 + 0.002 * r()) * RATE); ziel = r() ** 2.5; }
        gain += (ziel - gain) * 0.05;
        s[at + i] += bp.run(white(r)) * hull * (0.12 + gain * 1.5) * laut * 0.45;
      }
      // the folded half lands: a soft pat of low-passed noise
      const pat = at + Math.round(umlegen * RATE), tief = new LowPass(), weich = new LowPass();
      for (let i = 0; i < 0.06 * RATE; i++) {
        s[pat + i] += tief.run(weich.run(white(r), 1300 - 600 * p.paper), 800) * 5 * envelope(i / RATE, 0.001, 0.008 + 0.006 * p.paper) * laut;
      }
      // the bone folder runs along the crease: a smooth scrape that rises in pitch as it speeds up, a low press under it
      for (let k = 0; k < p.strokes; k++) {
        const st = pat + Math.round((0.08 + k * (strich + pause)) * RATE), rau = new Biquad("bandpass", 2600, 1.4), druck = new LowPass();
        const zitter = rng(seed + 1 + n * 3 + k);
        let g = 0;
        for (let i = 0; i < strich * RATE; i++) {
          const x = i / RATE / strich, hull = x < 0.2 ? Math.sin((x / 0.2) * Math.PI / 2) ** 2 : Math.cos(((x - 0.2) / 0.8) * Math.PI / 2) ** 1.5;
          rau.set((2200 + 1600 * x) * (1.25 - 0.45 * p.paper), 1.4);
          if (i % 96 === 0) g = 0.75 + 0.5 * zitter();
          const w = white(r);
          s[st + i] += (rau.run(w) * (0.5 + 0.7 * p.pressure) * g + druck.run(w, 220) * 1.6 * p.pressure) * hull * laut * (1 - 0.12 * k);
        }
      }
    }
    // ends on its own decay: a raised-cosine fade over the last 20 ms
    const f = Math.round(0.02 * RATE);
    for (let i = 0; i < f; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / f);
    return s;
  },
});
