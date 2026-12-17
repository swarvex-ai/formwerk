import { line, rect } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { centre, CLEAR, EDGE } from "../shared";

export const notebook = defineIcon({
  id: "notebook", category: "objects",
  title: { de: "Notizbuch", en: "Notebook" },
  description: {
    de: "Ein Notizbuch mit Spiralbindung für Notizen, Aufgaben, Tagebuch und Entwürfe: ein Einband mit Drahtringen an der linken Kante, linierten Zeilen und auf Wunsch einem Gummiband.",
    en: "A spiral-bound notebook for notes, to-dos, journals and drafts: a cover with wire rings along the left edge, ruled lines and an optional elastic band.",
  },
  params: {
    width: { type: "number", min: 12, max: 18, step: 0.5, default: 15, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Einbands in Rasterpunkten (von 24): 12 schmal wie ein Notizblock, 15 üblich, 18 fast quadratisch.", en: "Width of the cover in grid units (of 24): 12 narrow like a notepad, 15 usual, 18 nearly square." } },
    height: { type: "number", min: 14, max: 21.5, step: 0.5, default: 19, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Einbands: 14 ein kurzes Heft, 19 üblich, 21,5 hoch wie ein Schreibblock.", en: "Height of the cover: 14 a short booklet, 19 usual, 21.5 tall like a writing pad." } },
    rings: { type: "integer", min: 3, max: 7, default: 5, label: { de: "Ringe", en: "Rings" },
      describe: { de: "Drahtringe an der linken Kante: 3 wenige und weit auseinander, 5 üblich, 7 dicht wie eine Spirale; bei dicken Strichen bleiben so viele, wie Platz haben.", en: "Wire rings along the left edge: 3 few and far apart, 5 usual, 7 close like a coil; at thick strokes as many stay as fit." } },
    lines: { type: "integer", min: 0, max: 4, default: 3, label: { de: "Zeilen", en: "Lines" },
      describe: { de: "Linierte Zeilen auf dem Einband: 0 ein leerer Einband, 3 üblich, 4 eng liniert.", en: "Ruled lines on the cover: 0 a plain cover, 3 usual, 4 closely ruled." } },
    elastic: { type: "boolean", default: false, label: { de: "Gummiband", en: "Elastic band" },
      describe: { de: "Ein Gummiband läuft senkrecht über den Einband nahe der rechten Kante und hält das Notizbuch zu.", en: "An elastic band runs down the cover near the right edge and keeps the notebook shut." } },
  },
  presets: {
    notes: { label: { de: "Notizen", en: "Notes" }, values: { width: 14, height: 16 } },
    journal: { label: { de: "Tagebuch", en: "Journal" }, values: { elastic: true, lines: 0, rings: 4, width: 16 } },
    notepad: { label: { de: "Notizblock", en: "Notepad" }, values: { width: 13, height: 21.5, rings: 7, lines: 4 } },
  },
  build(p, pen) {
    const pw = pen.width, hw = pw / 2;
    // The rings stand out past the left edge by aus and reach into the cover by ein
    const aus = Math.max(1.6, hw + 0.9), ein = Math.max(1.6, hw + 1);
    const w = Math.min(p.width, 24 - 2 * EDGE - pw - aus), h = Math.min(p.height, 24 - 2 * EDGE - pw);
    const links = -w / 2, rechts = w / 2, teile: Part[] = [area(rect(links, 0, w, h, 1.5))];
    // The rings keep clear paper between their strokes; at thick strokes as many stay as fit
    const rand = pw + CLEAR, abstand = pw + CLEAR, spanne = h - 2 * (1.5 + hw + 0.6);
    const zahl = Math.max(2, Math.min(p.rings, Math.floor(spanne / abstand) + 1));
    for (let k = 0; k < zahl; k++) {
      const y = h / 2 + (k - (zahl - 1) / 2) * (spanne / (zahl - 1));
      teile.push(stroke(line([links - aus, y], [links + ein, y])));
    }
    // The band ends on the top and bottom edge; filled, its cut runs right through them. The lines end before it
    const ueber = p.style === "filled" ? pw : 0, band = rechts - Math.max(2.5, rand);
    if (p.elastic) teile.push(detail(line([band, -ueber], [band, h + ueber])));
    const x0 = links + ein + rand, x1 = p.elastic ? band - rand : rechts - rand;
    if (x1 - x0 >= pw) {
      for (let k = 0, y = rand + 1; k < p.lines && y <= h - rand; k++, y += rand + 0.3)
        teile.push(detail(line([x0, y], [x1, y])));
    }
    return centre(teile, pen);
  },
});
