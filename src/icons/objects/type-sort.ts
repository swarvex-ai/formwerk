import { line, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const typeSort = defineIcon({
  id: "type-sort", category: "objects",
  title: { de: "Letter", en: "Type" },
  description: {
    de: "Eine Bleiletter von oben auf ihr Bild gesehen: ein rechteckiger Kegel mit einem erhabenen Buchstaben, spiegelverkehrt wie im Setzkasten oder seitenrichtig; für Buchdruck, Schriftsatz, Typografie, Schriftarten und Druckereien.",
    en: "A piece of metal type seen from above onto its face: a rectangular body with a raised letter, reversed as in the type case or reading the right way; for letterpress, typesetting, typography, fonts and print shops.",
  },
  params: {
    letter: { type: "choice", options: ["F", "E", "T", "H"], default: "F", label: { de: "Buchstabe", en: "Letter" },
      labels: { F: { de: "F", en: "F" }, E: { de: "E", en: "E" }, T: { de: "T", en: "T" }, H: { de: "H", en: "H" } },
      describe: { de: "Welcher Buchstabe auf der Letter steht: F, E, T oder H, alle aus geraden Strichen.", en: "Which letter stands on the type: F, E, T or H, all made of straight strokes." } },
    reversed: { type: "boolean", default: true, label: { de: "Spiegelverkehrt", en: "Reversed" },
      describe: { de: "Spiegelverkehrt wie auf einer echten Letter, damit der Abdruck richtig herum steht; aus, damit der Buchstabe seitenrichtig zu lesen ist (beim T und H ohne Unterschied).", en: "Reversed as on a real piece of type, so that the print reads the right way; off, so the letter reads the right way itself (no difference for T and H)." } },
    width: { type: "number", min: 13, max: 20, step: 0.5, default: 17, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Kegels in Rasterpunkten (von 24): 13 schmal, 17 üblich, 20 so breit wie möglich; ein hoher Kegel wird schmaler, bis er ins Raster passt.", en: "Width of the body in grid units (of 24): 13 narrow, 17 usual, 20 as wide as it gets; a tall body gets narrower until it fits the grid." } },
    height: { type: "number", min: 0.9, max: 1.3, step: 0.05, default: 1.15, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Kegels als Anteil seiner Breite: 0,9 fast quadratisch wie ein breiter Buchstabe, 1,15 üblich, 1,3 hoch wie ein schmaler Buchstabe.", en: "Height of the body as a share of its width: 0.9 almost square like a wide letter, 1.15 usual, 1.3 tall like a narrow letter." } },
    size: { type: "number", min: 0.6, max: 1, step: 0.05, default: 0.85, label: { de: "Schriftgröße", en: "Letter size" },
      describe: { de: "Wie viel vom Kegel der Buchstabe füllt: 0,6 klein mit breitem Rand (Fleisch), 0,85 üblich, 1 so groß, wie es mit freiem Abstand zum Rand geht.", en: "How much of the body the letter fills: 0.6 small with a wide margin around it, 0.85 usual, 1 as large as it gets with a clear gap to the edge." } },
  },
  presets: {
    sort: { label: { de: "Letter", en: "Type" }, values: { letter: "F" } },
    readable: { label: { de: "Seitenrichtig", en: "Readable" }, values: { letter: "E", reversed: false } },
    wide: { label: { de: "Breite Letter", en: "Wide type" }, values: { letter: "H", height: 0.9, size: 0.75 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, ir = inkRadius(pen);
    const letter = (w0: number): Part[] => {
      // The letter's strokes keep a clear gap to the face's outline
      const frei = hw + CLEAR + ir;
      // Never so small that the gaps between the bars close: a bar, a clear gap and a bar fit into half the letter; a
      // face too small for that grows around the letter
      const lh = Math.max((w0 * p.height - 2 * frei) * p.size, 2 * (pen.width + CLEAR) + 0.1);
      const lw = Math.max(Math.min((w0 - 2 * frei) * p.size, lh * 0.8), pen.width + CLEAR + 0.1);
      const w = Math.max(w0, lw + 2 * frei), h = Math.max(w0 * p.height, lh + 2 * frei);
      const x0 = 12 - w / 2, y0 = 12 - h / 2, yc = 12;
      const l = 12 - lw / 2, r = 12 + lw / 2, o = yc - lh / 2, u = yc + lh / 2, m = yc;
      // Written for a reversed letter (bars to the left of the stem), mirrored about the middle when it reads the right way
      const s = p.reversed ? 1 : -1, x = (v: number) => 12 + s * (v - 12);
      const zug = (...pts: Pt[]) => detail(line(...pts.map(([a, b]): Pt => [x(a), b])));
      const teile: Part[] = [area(rect(x0, y0, w, h, Math.min(2, w * 0.12)))];
      switch (p.letter) {
        case "F": teile.push(zug([l, o], [r, o], [r, u]), zug([l + lw * 0.2, m], [r, m])); break;
        case "E": teile.push(zug([l, o], [r, o], [r, u], [l, u]), zug([l + lw * 0.15, m], [r, m])); break;
        case "T": teile.push(zug([l, o], [r, o]), zug([12, o], [12, u])); break;
        case "H": teile.push(zug([l, o], [l, u]), zug([r, o], [r, u]), zug([l, m], [r, m])); break;
      }
      return teile;
    };
    return largest(8, p.width, pen, letter);
  },
});
