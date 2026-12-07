import { Biquad, buffer, envelope, grains, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const cellophane = defineSound({
  id: "cellophane", category: "effects",
  title: { de: "Zellophan", en: "Cellophane" },
  description: {
    de: "Ein Blumenstrauß wird in Zellophan eingeschlagen: Hände drücken und falten die Folie ein- bis viermal, jedes Mal knistert und knackt es hell und dicht, darunter das leise Rauschen des Bogens. Von steifer Folie bis zu weichem Seidenpapier.",
    en: "A bouquet is wrapped in cellophane: hands squeeze and fold the film one to four times, each time a bright, dense crackle with sharp snaps over the soft swish of the sheet. From stiff film to soft tissue paper.",
  },
  params: {
    duration: { type: "number", min: 0.3, max: 2.2, step: 0.05, default: 1.2, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange gewickelt wird: 0,4 s ein Bonbonpapier auswickeln, 1,2 s einen Strauß einschlagen, 2 s eine große Folie zusammenknüllen.", en: "How long the wrapping lasts: 0.4 s unwrapping a sweet, 1.2 s wrapping a bouquet, 2 s crumpling a large sheet." } },
    squeezes: { type: "integer", min: 1, max: 4, default: 3, label: { de: "Griffe", en: "Squeezes" },
      describe: { de: "Wie oft die Hände zugreifen oder falten: 1 ein einzelnes Zusammendrücken, 3 einen Strauß einschlagen, 4 hastiges Knüllen.", en: "How often the hands grip or fold: 1 a single squeeze, 3 wrapping a bouquet, 4 hasty crumpling." } },
    stiffness: { type: "number", min: 0, max: 1, step: 0.05, default: 0.7, label: { de: "Steifheit", en: "Stiffness" },
      describe: { de: "Wie steif die Folie ist: 0 weiches Seidenpapier, dumpf und leise; 0,7 Zellophan, hell und knackig; 1 dicke Bonbonfolie, die scharf knallt.", en: "How stiff the film is: 0 soft tissue paper, dull and quiet; 0.7 cellophane, bright and crisp; 1 thick sweet wrapper that snaps sharply." } },
    crackle: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Knistern", en: "Crackle" },
      describe: { de: "Wie dicht es knistert: 0,1 einzelne Knackser bei vorsichtigem Falten, 0,5 gewöhnliches Wickeln, 1 ein dichtes Prasseln beim Knüllen.", en: "How dense the crackle is: 0.1 single snaps when folding carefully, 0.5 ordinary wrapping, 1 a dense patter when crumpling." } },
    sheet: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Bogen", en: "Sheet" },
      describe: { de: "Wie groß der Bogen ist und wie laut er rauscht: 0 ein kleines Bonbonpapier, 0,5 ein Bogen für einen Strauß, 1 eine große Bahn vom Rollenhalter.", en: "How large the sheet is and how loud it swishes: 0 a small sweet wrapper, 0.5 a sheet for a bouquet, 1 a large length off the roll." } },
  },
  presets: {
    bouquet: { label: { de: "Blumenstrauß", en: "Bouquet" }, values: { squeezes: 3 } },
    "sweet-wrapper": { label: { de: "Bonbonpapier", en: "Sweet wrapper" }, values: { duration: 0.45, squeezes: 1, stiffness: 1, crackle: 0.35, sheet: 0 } },
    "tissue-paper": { label: { de: "Seidenpapier", en: "Tissue paper" }, values: { stiffness: 0.1, crackle: 0.3, sheet: 0.7, squeezes: 2 } },
    crumple: { label: { de: "Zusammenknüllen", en: "Crumple" }, values: { duration: 1.8, squeezes: 4, crackle: 1, stiffness: 0.85, sheet: 0.8 } },
  },
  loop: false, maxSeconds: 2.4,
  build(p, seed) {
    const r = rng(seed), k = rng(seed + 1), d = p.duration, st = p.stiffness, s = buffer(d + 0.15);
    // Each squeeze takes its share of the time, a little early or late, and one squeeze is never as hard as the next
    const teil = d / p.squeezes;
    for (let n = 0; n < p.squeezes; n++) {
      const lang = teil * (0.7 + 0.25 * k()), von = n * teil + (teil - lang) * k(), kraft = 0.65 + 0.35 * k();
      // The sheet itself: a soft swish under one swell, lower and louder the larger it is
      const band = new Biquad("bandpass", 900 + 1600 * st - 400 * p.sheet, 0.8), a = Math.round(von * RATE);
      for (let i = 0; i < lang * RATE && a + i < s.length; i++) {
        s[a + i] += band.run(white(r)) * Math.sin((Math.PI * i) / (lang * RATE)) ** 2 * (0.08 + 0.3 * p.sheet) * kraft;
      }
      // The crinkle: many tiny folds giving way, in a mid band and a bright band; stiffer film is brighter and sharper
      const zahl = lang * (120 + 700 * p.crackle) * (0.4 + 0.6 * st + 0.3 * p.sheet);
      grains(s, r, { start: von, seconds: lang, count: Math.round(zahl * 0.6), hz: 2200 + 1800 * st, q: 1.2, gain: (0.3 + 0.3 * st) * kraft, grain: 0.0015 - 0.0008 * st, shape: "bell" });
      grains(s, r, { start: von, seconds: lang, count: Math.round(zahl * 0.4 * (0.2 + st)), hz: 5000 + 4000 * st, q: 1, gain: (0.15 + 0.6 * st) * kraft, grain: 0.0008, shape: "bell" });
      // A few loud snaps where a crease pops through: sharp clicks that only stiff film makes
      const knall = Math.round((1 + 4 * p.crackle) * st * lang * 2);
      for (let j = 0; j < knall; j++) {
        const b = Math.round((von + lang * (0.15 + 0.7 * k())) * RATE), hp = new Biquad("highpass", 3500 + 2500 * st, 0.7);
        for (let i = 0; i < 0.012 * RATE && b + i < s.length; i++) s[b + i] += hp.run(white(r)) * envelope(i / RATE, 0.0001, 0.0012) * (0.5 + 0.5 * k()) * st * kraft;
      }
    }
    return s;
  },
});
