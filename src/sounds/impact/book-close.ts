import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const bookClose = defineSound({
  id: "book-close", category: "impact",
  title: { de: "Buch zuklappen", en: "Book close" },
  description: {
    de: "Ein Buch wird zugeklappt: die Seiten fallen kurz raschelnd zusammen, dann schlagen die Deckel mit einem dumpfen Schlag aufeinander und drücken einen Hauch Luft heraus. Vom Taschenbuch bis zum schweren Folianten; für Bibliotheken, Tagebücher, Menüs und Questlogs.",
    en: "A book snapping shut: the pages fall together with a short rustle, then the covers meet in a dull clap and push out a puff of air. From a paperback to a heavy tome; for libraries, journals, menus and quest logs.",
  },
  params: {
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß und dick das Buch ist: 0 ein Taschenbuch (heller Schlag um 220 Hz), 0,4 ein gebundenes Buch, 1 ein schwerer Foliant (tiefer, voller Schlag um 80 Hz).", en: "How large and thick the book is: 0 a pocket book (bright clap around 220 Hz), 0.4 a hardback, 1 a heavy tome (low, full thump around 80 Hz)." } },
    force: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Wucht", en: "Force" },
      describe: { de: "Wie heftig das Buch zugeklappt wird: 0 sanft geschlossen, 0,5 üblich, 1 zugeschlagen, mit einem scharfen Knall der Deckel.", en: "How hard the book is shut: 0 closed gently, 0.5 usual, 1 slammed shut, with a sharp crack of the covers." } },
    cover: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Einband", en: "Cover" },
      describe: { de: "Woraus der Einband ist: 0 weicher Karton, kurz und nach Papier klingend; 0,6 Pappdeckel mit Leinen; 1 Holzdeckel mit Leder, ein hölzernes Klopfen, das kurz nachklingt.", en: "What the cover is made of: 0 soft card, short and papery; 0.6 boards in cloth; 1 wooden boards in leather, a woody knock that rings briefly." } },
    pages: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Seiten", en: "Pages" },
      describe: { de: "Wie lange die Seiten vor dem Schlag rascheln, während sie zusammenfallen: 0 gar nicht, 0,4 etwa 0,15 s, 1 ein langes Rascheln von 0,4 s.", en: "How long the pages rustle before the clap as they fall together: 0 not at all, 0.4 about 0.15 s, 1 a long rustle of 0.4 s." } },
  },
  presets: {
    hardback: { label: { de: "Gebundenes Buch", en: "Hardback" }, values: { size: 0.4, force: 0.5, cover: 0.6, pages: 0.4 } },
    paperback: { label: { de: "Taschenbuch", en: "Paperback" }, values: { size: 0.1, force: 0.35, cover: 0, pages: 0.25 } },
    tome: { label: { de: "Foliant zugeschlagen", en: "Tome slammed shut" }, values: { size: 1, force: 0.9, cover: 1, pages: 0.7 } },
    gentle: { label: { de: "Leise geschlossen", en: "Closed quietly" }, values: { force: 0, pages: 0.15 } },
  },
  loop: false, maxSeconds: 1.4,
  build(p, seed) {
    const r = rng(seed), vor = 0.01 + 0.4 * p.pages, hz = 220 - 140 * p.size, kraft = 0.45 + 0.55 * p.force;
    const nach = 0.2 + 0.15 * p.size + 0.1 * p.cover;
    const s = buffer(vor + nach), at = Math.round(vor * RATE);
    // 1. The pages falling together: crackling paper noise that thickens towards the clap
    if (p.pages > 0) {
      const bp = new Biquad("bandpass", 3800 - 1200 * p.size, 0.9);
      let gain = 0, ziel = r(), links = 0;
      for (let i = 0; i < at; i++) {
        const x = i / at;
        if (links-- <= 0) { links = Math.round((0.0015 + 0.003 * r()) * RATE); ziel = r() ** 2; }
        gain += (ziel - gain) * 0.04;
        s[i] += bp.run(white(r)) * Math.sin((x * Math.PI) / 2) ** 2 * (0.2 + gain * 1.4) * (0.35 + 0.35 * p.size);
      }
    }
    // 2. The covers meet: a dull thump of the book body, a slap of the cover and the air pushed out of the pages
    const a = new Osc("sine", 0.25), b = new Osc("sine", r()), tau = 0.012 + 0.02 * p.size + 0.025 * p.cover;
    const slap = new Biquad("bandpass", 1400 + 1600 * p.force - 500 * p.size, 0.8), luft = new LowPass(), luft2 = new LowPass();
    const klang = 0.25 + 0.75 * p.cover, f = hz * (0.97 + 0.06 * r());
    for (let i = 0; at + i < s.length; i++) {
      const t = i / RATE, fall = 1 + 0.15 * Math.exp(-t / 0.008);
      s[at + i] += (a.next(f * fall) * envelope(t, 0.0015, tau) + b.next(f * 2.4 * fall) * envelope(t, 0.001, tau * 0.35) * 0.4 * klang) * kraft * (0.6 + 0.4 * klang);
      if (t < 0.04) s[at + i] += slap.run(white(r)) * envelope(t, 0.0004, 0.003 + 0.002 * (1 - p.cover)) * (0.3 + 1.1 * p.force) * kraft;
      s[at + i] += luft2.run(luft.run(white(r), 900 - 400 * p.size), 600) * envelope(t, 0.004, 0.03 + 0.03 * p.size) * 5 * kraft;
    }
    // Ends on its own decay: a raised-cosine fade over the last 20 ms
    const e = Math.round(0.02 * RATE);
    for (let i = 0; i < e; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / e);
    return s;
  },
});
