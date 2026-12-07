import { line, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const bedIcon = defineIcon({
  id: "bed-icon", category: "objects",
  title: { de: "Bett", en: "Bed" },
  description: {
    de: "Ein Bett von der Seite für Hotels, Unterkünfte und Schlaf: links ein hohes Kopfteil, daran die Matratze, darauf ein Kissen, darunter kurze Beine und rechts ein Fußteil, wenn man will.",
    en: "A bed seen from the side for hotels, places to stay and sleep: a tall headboard on the left, the mattress against it, a pillow on top, short legs below and a footboard on the right if wanted.",
  },
  params: {
    head: { type: "number", min: 0.5, max: 4, step: 0.5, default: 1, label: { de: "Kopfteil", en: "Headboard" },
      describe: { de: "Wie weit das Kopfteil über das Kissen ragt, in Rasterpunkten: 0,5 knapp, 1 üblich, 4 hoch wie bei einem Hotelbett mit gepolstertem Kopfteil.", en: "How far the headboard rises above the pillow, in grid units: 0.5 just above, 1 usual, 4 tall as on a hotel bed with an upholstered headboard." } },
    foot: { type: "choice", options: ["none", "low", "high"], default: "none", label: { de: "Fußteil", en: "Footboard" },
      labels: { none: { de: "Keins", en: "None" }, low: { de: "Niedrig", en: "Low" }, high: { de: "Hoch", en: "High" } },
      describe: { de: "Was am Fußende steht: nichts, ein niedriges Brett etwas über der Matratze oder ein hohes Brett, halb so hoch wie das Kopfteil.", en: "What stands at the foot end: nothing, a low board a little above the mattress, or a high board half as tall as the headboard." } },
    pillow: { type: "choice", options: ["pillow", "none"], default: "pillow", label: { de: "Kissen", en: "Pillow" },
      labels: { pillow: { de: "Kissen", en: "Pillow" }, none: { de: "Keins", en: "None" } },
      describe: { de: "Ob ein Kissen am Kopfteil über der Matratze liegt oder das Bett leer ist.", en: "Whether a pillow lies above the mattress by the headboard, or the bed is bare." } },
    legs: { type: "number", min: 0, max: 3, step: 0.5, default: 1, label: { de: "Beine", en: "Legs" },
      describe: { de: "Wie lang die Beine unter dem Bett sind, in Rasterpunkten: 0 ohne Beine (ein Kastenbett), 1 üblich, 3 hoch wie bei einem alten Eisenbett.", en: "How long the legs under the bed are, in grid units: 0 without legs (a box bed), 1 usual, 3 tall as on an old iron bed." } },
  },
  presets: {
    hotel: { label: { de: "Hotel", en: "Hotel" }, values: { head: 3, foot: "none", pillow: "pillow", legs: 1 } },
    dormitory: { label: { de: "Schlafsaal", en: "Dormitory" }, values: { head: 2, foot: "high", pillow: "pillow", legs: 3 } },
    box: { label: { de: "Kastenbett", en: "Box bed" }, values: { head: 4, foot: "low", pillow: "none", legs: 0 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, g = pen.width + CLEAR;
    const bild = (w: number): Part[] => {
      // The headboard post (width tp) from y = 0 down to the bed's bottom; the mattress top at ym, the bottom at yb
      const tp = Math.max(0.1 * w, pen.width + 1.4), mh = Math.max(0.18 * w, pen.width + 1.6);
      // The pillow (height ph, length pw) lies one gap above the mattress and one gap right of the headboard, and keeps
      // a gap to the footboard; the headboard rises `head` above it (above the gap without a pillow)
      const kissen = p.pillow === "pillow";
      const ph = Math.max(0.13 * w, pen.width + 1.4), pw = Math.min(0.3 * w, w - 2 * tp - 2 * g);
      const ym = (kissen ? g + ph : g) + p.head, yb = ym + mh;
      // The footboard rises fh above the mattress
      const fh = p.foot === "high" ? ym / 2 : p.foot === "low" ? Math.max(0.08 * w, g) : 0, x1 = w;
      const umriss: Pt[] = [[0, 0], [tp, 0], [tp, ym]];
      if (fh > 0) umriss.push([x1 - tp, ym], [x1 - tp, ym - fh], [x1, ym - fh]); else umriss.push([x1, ym]);
      umriss.push([x1, yb], [0, yb]);
      const teile: Part[] = [area(polygon(...umriss))];
      if (kissen) teile.push(area(rect(tp + g, ym - g - ph, pw, ph, ph / 3)));
      if (p.legs > 0) for (const x of [tp / 2, x1 - tp / 2]) teile.push(stroke(line([x, yb], [x, yb + p.legs + hw])));
      return teile;
    };
    return largest(10, 21.5, pen, bild);
  },
});
