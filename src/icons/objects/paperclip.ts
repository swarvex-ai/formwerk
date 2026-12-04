import { line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, gap, stroke, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const paperclip = defineIcon({
  id: "paperclip", category: "objects",
  title: { de: "Büroklammer", en: "Paperclip" },
  description: {
    de: "Eine Büroklammer aus einem gebogenen Draht: ein großer Bogen unten, ein kleinerer oben, wahlweise auf einem Blatt Papier; für Anhang, Datei anhängen, Beilage und Büro.",
    en: "A paperclip bent from one wire: a large loop at the bottom, a smaller one at the top, optionally on a sheet of paper; for attachments, attaching a file, enclosures and the office.",
  },
  params: {
    length: { type: "number", min: 14, max: 20, step: 0.5, default: 18, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Klammer in Rasterpunkten (von 24): 14 kurz und gedrungen, 18 üblich, 20 lang; schräg gestellt wird sie kleiner gezeichnet, damit sie ins Raster passt.", en: "Length of the clip in grid units (of 24): 14 short and stubby, 18 usual, 20 long; tilted, it is drawn smaller so it fits the grid." } },
    width: { type: "number", min: 7, max: 10, step: 0.5, default: 8, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des äußeren Bogens in Rasterpunkten: 7 schmal, 8 üblich, 10 breit; bei kräftigem Strich wird sie breiter, damit die Drähte getrennt bleiben.", en: "Width of the outer loop in grid units: 7 narrow, 8 usual, 10 wide; at bold strokes it gets wider so the wires stay apart." } },
    tail: { type: "number", min: 0.3, max: 1, step: 0.05, default: 0.75, label: { de: "Drahtende", en: "Wire end" },
      describe: { de: "Wie weit das äußere freie Drahtende nach oben reicht, als Anteil der geraden Seite: 0,3 kurz, 0,75 üblich, 1 bis zum oberen Bogen.", en: "How far the outer free end of the wire reaches up, as a share of the straight side: 0.3 short, 0.75 usual, 1 up to the top loop." } },
    sheet: { type: "boolean", default: true, label: { de: "Blatt", en: "Sheet" },
      describe: { de: "An: die Klammer steckt oben auf einem Blatt Papier, wie für ein angehängtes Dokument. Aus: nur die Klammer.", en: "On: the clip sits on the top of a sheet of paper, as for an attached document. Off: the clip alone." } },
    tilt: { type: "number", min: 0, max: 45, step: 5, default: 0, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Neigung der Klammer im Uhrzeigersinn, mit dem Blatt: 0° aufrecht wie auf einem Dokument, 45° schräg wie meist für „Anhang“.", en: "Clockwise tilt of the clip, sheet included: 0° upright as on a document, 45° slanted as usual for \"attachment\"." } },
  },
  presets: {
    document: { label: { de: "Angehängtes Dokument", en: "Attached document" }, values: { sheet: true, tilt: 0 } },
    attachment: { label: { de: "Anhang", en: "Attachment" }, values: { sheet: false, tilt: 45 } },
    jumbo: { label: { de: "Große Klammer", en: "Jumbo" }, values: { length: 20, width: 10, tail: 0.9, sheet: false, tilt: 30 } },
  },
  build(p, pen) {
    const bogen = (c: Pt, r: number, a: number, b: number, n = 8): Pt[] =>
      Array.from({ length: n + 1 }, (_, i) => onCircle(c, r, a + ((b - a) * i) / n));
    return largest(0.3, 1, pen, (k): Part[] => {
      // Three straight wires g apart at x = −a, 0, +a: the outer loop at the bottom joins ±a, the top loop +a and 0, and
      // the inner end hangs down to just above the outer loop's centre (half a stroke and 0.3 short, so a sharp cap's
      // corner keeps clear of the loop)
      const hw = pen.width / 2, g = pen.width + CLEAR, a = Math.max((p.width * k) / 2, g), R = a / 2;
      const yT = R, L = Math.max(p.length * k, yT + a + 2 * g), yB = L - a, yM = yB - hw - 0.3;
      // The sheet's top edge crosses the clip a little above its middle, at least g from either wire end; an outer end
      // that would come closer than g to it moves g below it
      const yP = Math.min(Math.max(yT + g, yT + 0.45 * (yB - yT)), yM - g), y0 = yB - p.tail * (yB - yT);
      const yE = p.sheet && Math.abs(y0 - yP) < g ? Math.min(yB, yP + g) : y0;
      const pts = [[-a, yE] as Pt, ...bogen([0, yB], a, 270, 90, 12), ...bogen([a - R, yT], R, 90, -90, 12), [0, yM] as Pt];
      const draht = line(...turn(pts, p.tilt, [0, L / 2]));
      if (!p.sheet) return [stroke(draht)];
      const sx = a + g, yU = Math.max(L + g, yP + 1.6 * sx), blatt = polygon(...turn([[-sx, yP], [sx, yP], [sx, yU], [-sx, yU]], p.tilt, [0, L / 2]));
      // Inside the outer loop the sheet is cut away (its top edge and, filled, the paper between the wires), around the
      // wire a clear margin
      const schlaufe = polygon(...turn([[-a, yP - hw - 0.2], ...bogen([0, yB], a, 270, 90, 12), [a, yP - hw - 0.2]], p.tilt, [0, L / 2]));
      return [area(blatt), gap(schlaufe, 0, true), gap(draht, CLEAR), stroke(draht)];
    });
  },
});
