import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { largest, turn } from "../shared";

export const paddle = defineIcon({
  id: "paddle", category: "objects",
  title: { de: "Paddel", en: "Paddle" },
  description: {
    de: "Ein Paddel für Kanu, Kajak, Stand-up-Paddling, Bootsverleih und Wassersport: ein gerader Schaft mit einem Blatt und einem Griff oben, oder ein Doppelpaddel mit einem Blatt an jedem Ende.",
    en: "A paddle for canoeing, kayaking, stand-up paddling, boat hire and water sports: a straight shaft with one blade and a grip at the top, or a double paddle with a blade at each end.",
  },
  params: {
    blades: { type: "choice", options: ["single", "double"], default: "single", label: { de: "Blätter", en: "Blades" },
      labels: { single: { de: "Stechpaddel", en: "Single blade" }, double: { de: "Doppelpaddel", en: "Double blade" } },
      describe: { de: "Ein Stechpaddel mit einem Blatt unten und einem Griff oben, wie im Kanadier, oder ein Doppelpaddel mit einem Blatt an jedem Ende, wie im Kajak.", en: "A single-blade paddle with the blade at the bottom and a grip at the top, as in a canoe, or a double paddle with a blade at each end, as in a kayak." } },
    tilt: { type: "number", min: 0, max: 60, step: 5, default: 45, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Neigung des ganzen Paddels im Uhrzeigersinn in Grad: 0 steht es aufrecht mit dem Blatt unten, 45 liegt es diagonal mit dem Blatt unten links, 60 stark geneigt.", en: "Tilt of the whole paddle clockwise in degrees: 0 it stands upright with the blade at the bottom, 45 it lies diagonally with the blade at the bottom left, 60 leaning far." } },
    blade: { type: "number", min: 0.35, max: 0.6, step: 0.05, default: 0.45, label: { de: "Blattlänge", en: "Blade length" },
      describe: { de: "Länge des Blatts als Anteil der Länge des ganzen Paddels: 0,35 ein kurzes Blatt, 0,45 üblich, 0,6 ein langes Blatt wie an einem Kanupaddel. Beim Doppelpaddel ist jedes Blatt 0,7-mal so lang. Ein Stück Schaft bleibt immer frei; ein zu langes Blatt wird dafür kürzer.", en: "Length of the blade as a share of the whole paddle's length: 0.35 a short blade, 0.45 usual, 0.6 a long blade as on a canoe paddle. On a double paddle each blade is 0.7 times as long. A piece of shaft always stays bare; a blade that is too long gets shorter for it." } },
    width: { type: "number", min: 0.3, max: 0.6, step: 0.05, default: 0.35, label: { de: "Blattbreite", en: "Blade width" },
      describe: { de: "Breite des Blatts: 0,3 ein schmales Blatt für lange Touren, so schmal, dass innen gerade noch Papier frei bleibt, 0,35 üblich, 0,6 ein breites Blatt für kräftige Züge. Jedes Zehntel über 0,3 macht das Blatt um ein Zehntel seiner Länge breiter.", en: "Width of the blade: 0.3 a narrow blade for long tours, just wide enough to keep paper inside its outline, 0.35 usual, 0.6 a broad blade for strong strokes. Every tenth above 0.3 widens the blade by a tenth of its length." } },
    tip: { type: "choice", options: ["round", "square"], default: "round", label: { de: "Blattende", en: "Blade tip" },
      labels: { round: { de: "Rund", en: "Round" }, square: { de: "Gerade", en: "Square" } },
      describe: { de: "Ein rundes Blattende wie an den meisten Paddeln, oder ein gerades Ende mit schrägen Ecken wie an einem Wildwasserpaddel.", en: "A round blade tip as on most paddles, or a square tip with chamfered corners as on a whitewater paddle." } },
    grip: { type: "choice", options: ["t-grip", "palm"], default: "t-grip", label: { de: "Griff", en: "Grip" },
      labels: { "t-grip": { de: "T-Griff", en: "T-grip" }, palm: { de: "Knauf", en: "Palm grip" } },
      describe: { de: "Griff oben am Stechpaddel: ein Querstück wie ein T, oder ein runder Knauf für die Handfläche. Das Doppelpaddel hat keinen Griff.", en: "Grip at the top of a single-blade paddle: a cross piece like a T, or a round knob for the palm. A double paddle has no grip." } },
  },
  presets: {
    canoe: { label: { de: "Kanupaddel", en: "Canoe paddle" }, values: { blades: "single", blade: 0.5, width: 0.3, grip: "t-grip" } },
    kayak: { label: { de: "Kajakpaddel", en: "Kayak paddle" }, values: { blades: "double", blade: 0.35, width: 0.45 } },
    whitewater: { label: { de: "Wildwasserpaddel", en: "Whitewater paddle" }, values: { blades: "single", tip: "square", width: 0.5, blade: 0.45 } },
    "sup-paddle": { label: { de: "Stand-up-Paddel", en: "SUP paddle" }, values: { blades: "single", grip: "palm", blade: 0.35, width: 0.5, tilt: 30 } },
  },
  build(p, pen) {
    const doppelt = p.blades === "double";
    const paddel = (L: number): Part[] => {
      // Upright, y down from the top end at y = 0 to the bottom end at y = L, turned about the middle
      const drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, L / 2]);
      // A double paddle shares its length between two blades, each 0.7 times as long as a single one. At least 2 pens
      // and a clear margin of bare shaft stay between the blades or below the grip, or they run into each other
      const frei = 2 * pen.width + 2.5, griff = p.grip === "palm" ? 2.2 * pen.width + 1.6 : pen.width;
      const B = doppelt ? Math.min(0.7 * p.blade * L, (L - frei) / 2) : Math.min(p.blade * L, L - griff - frei), W = 2 * pen.width + 2.6 + (p.width - 0.3) * B, w = W / 2, b = pen.width / 2;
      // One blade from its root at y0 to its tip at y0 + s·B: it swells from the shaft to its full width at 60 % of its
      // length, then closes in an elliptic round tip or runs straight to a square tip with chamfered corners. The right
      // half from the shaft out to the tip's middle, then the left half mirrored
      const blatt = (y0: number, s: 1 | -1): Pt[] => {
        const rechts: Pt[] = [], k = 0.6;
        for (let i = 0; i <= 8; i++) { const t = (i / 8) * k; rechts.push([b + (w - b) * Math.sin((Math.PI / 2) * (t / k)), y0 + s * B * t]); }
        if (p.tip === "round") {
          for (let i = 1; i <= 8; i++) { const a = (i / 8) * (Math.PI / 2); rechts.push([w * Math.cos(a), y0 + s * B * (k + (1 - k) * Math.sin(a))]); }
        } else {
          const c = Math.min(0.35 * w, 0.12 * B);
          rechts.push([w, y0 + s * (B - c)], [w - c, y0 + s * B], [0, y0 + s * B]);
        }
        const links = rechts.slice(0, -1).reverse().map(([x, y]): Pt => [-x, y]);
        return [...rechts, ...links];
      };
      // The throat is solid up to where the paper inside the outline has room at 24 px
      const noetig = b + 0.7, ts = noetig >= w ? 0.6 : 0.6 * (2 / Math.PI) * Math.asin(Math.max(0, (noetig - b) / (w - b)));
      const kehle = (y0: number, s: 1 | -1): Pt[] => {
        const rechts: Pt[] = [];
        for (let i = 0; i <= 6; i++) { const t = (i / 6) * ts; rechts.push([b + (w - b) * Math.sin((Math.PI / 2) * (t / 0.6)), y0 + s * B * t]); }
        return [...rechts, ...rechts.slice().reverse().map(([x, y]): Pt => [-x, y])];
      };
      const teile: Part[] = [area(polygon(...drehen(blatt(L - B, 1)))), dot(polygon(...drehen(kehle(L - B, 1))))];
      if (doppelt) teile.push(area(polygon(...drehen(blatt(B, -1)))), dot(polygon(...drehen(kehle(B, -1)))));
      // The shaft is one stroke from blade root to blade root, or from the grip to the blade
      const oben = doppelt ? B : p.grip === "palm" ? 1.1 * pen.width + 0.8 : pen.width / 2;
      teile.push(stroke(line(...drehen([[0, oben], [0, L - B]]))));
      if (!doppelt && p.grip === "t-grip") {
        const tw = Math.max(3 * pen.width + 1.5, 0.22 * L);
        teile.push(stroke(line(...drehen([[-tw / 2, pen.width / 2], [tw / 2, pen.width / 2]]))));
      } else if (!doppelt) {
        const rx = 1.1 * pen.width + 0.6, ry = 1.1 * pen.width + 0.8, knauf: Pt[] = [];
        for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * Math.PI; knauf.push([rx * Math.cos(a), ry + ry * Math.sin(a)]); }
        teile.push(dot(polygon(...drehen(knauf))));
      }
      return teile;
    };
    return largest(12, 34, pen, paddel);
  },
});
