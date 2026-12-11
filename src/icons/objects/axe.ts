import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, type Part } from "../define";
import { largest, tipDepth, turn } from "../shared";

export const axe = defineIcon({
  id: "axe", category: "objects",
  title: { de: "Axt", en: "Axe" },
  description: {
    de: "Eine Axt für Holzfällen, Brennholz, Wald, Werkzeuge und Überleben: ein gerader Stiel mit dem Kopf quer über seinem oberen Ende, mit einer Schneide und flachem Nacken oder mit zwei Schneiden.",
    en: "An axe for chopping, firewood, forests, tools and survival: a straight handle with the head across its top end, with one bit and a flat poll or with two bits.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 60, step: 5, default: 45, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel der ganzen Axt in Grad: 0 steht der Stiel aufrecht mit dem Kopf oben, 45 die übliche Diagonale, 60 stark geneigt.", en: "Angle of the whole axe in degrees: 0 the handle stands upright with the head at the top, 45 the usual diagonal, 60 leaning far." } },
    head: { type: "choice", options: ["single", "double"], default: "single", label: { de: "Kopf", en: "Head" },
      labels: { single: { de: "Eine Schneide", en: "One bit" }, double: { de: "Zwei Schneiden", en: "Two bits" } },
      describe: { de: "Eine Axt mit Schneide auf der einen und flachem Nacken auf der anderen Seite, oder eine Doppelaxt mit einer Schneide auf beiden Seiten.", en: "An axe with a bit on one side and a flat poll on the other, or a double-bit axe with a bit on both sides." } },
    blade: { type: "number", min: 0.35, max: 0.55, step: 0.05, default: 0.45, label: { de: "Schneide", en: "Bit" },
      describe: { de: "Höhe der Schneide als Anteil der größten Ausdehnung des Zeichens: 0,35 eine schmale Schneide, 0,45 üblich, 0,55 ein breites Blatt mit tiefem Bart.", en: "Height of the cutting edge as a share of the icon's longest extent: 0.35 a narrow bit, 0.45 usual, 0.55 a broad blade with a deep beard." } },
    handle: { type: "number", min: 0.5, max: 0.8, step: 0.05, default: 0.65, label: { de: "Stiel", en: "Handle" },
      describe: { de: "Länge des Stiels als Anteil der größten Ausdehnung des Zeichens: 0,5 ein kurzes Beil, 0,65 üblich, 0,8 eine lange Fällaxt.", en: "Handle length as a share of the icon's longest extent: 0.5 a short hatchet, 0.65 usual, 0.8 a long felling axe." } },
  },
  presets: {
    "felling-axe": { label: { de: "Fällaxt", en: "Felling axe" }, values: { head: "single", handle: 0.8, blade: 0.4 } },
    "double-bit": { label: { de: "Doppelaxt", en: "Double-bit axe" }, values: { head: "double", handle: 0.75 } },
    hatchet: { label: { de: "Beil", en: "Hatchet" }, values: { head: "single", handle: 0.5, blade: 0.55, tilt: 30 } },
    upright: { label: { de: "Aufrecht", en: "Upright" }, values: { tilt: 0 } },
  },
  build(p, pen) {
    const doppelt = p.head === "double";
    // The handle is wide enough that its outline keeps clear paper inside at every stroke
    const breit = Math.max(2.5, pen.width + 1.5), b = breit / 2;
    const axt = (L: number): Part[] => {
      // Upright, y down: the head's bottom edge at y = 0, the handle hanging below it, the axe turned about the origin;
      // the bit on the left, so the usual tilt points it up and away
      const stiel = p.handle * L, hoch = Math.max(pen.width + 2.6, 0.12 * L), E = Math.max(hoch + 1, p.blade * L);
      const drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, 0]);
      // One bit from the eye at x = -x0 out to its edge at x = -R: the top rises a little, the bottom sweeps down into
      // the beard, the edge bulges outward
      const bit = (x0: number, R: number): Pt[] => {
        const yT = -hoch - 0.3 * (E - hoch), yB = yT + E, s = 0.2 * E, n = 8;
        const q = (a: Pt, c: Pt, e: Pt, t: number): Pt => [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * e[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * e[1]];
        const oben = Array.from({ length: n + 1 }, (_, i) => q([-x0, -hoch], [-(x0 + 0.6 * (R - x0)), -hoch], [-R, yT], i / n));
        const kante = Array.from({ length: n - 1 }, (_, i): Pt => { const t = (i + 1) / n; return [-R - s * 4 * t * (1 - t), yT + E * t]; });
        const unten = Array.from({ length: n + 1 }, (_, i) => q([-R, yB], [-(x0 + 0.55 * (R - x0)), 0], [-x0, 0], i / n));
        return [...oben, ...kante, ...unten];
      };
      const R = 0.48 * L, hals = b + Math.max(0.8, 0.05 * L);
      const links = bit(hals, R), rechts = doppelt ? bit(hals, R).map(([x, y]): Pt => [-x, y]).reverse() : [[b + Math.max(pen.width + 1.4, 0.1 * L), 0], [b + Math.max(pen.width + 1.4, 0.1 * L), -hoch]] as Pt[];
      const teile: Part[] = [
        area(polygon(...drehen([[-b, 0], [b, 0], [b, stiel], [-b, stiel]]))),
        area(polygon(...drehen([...links, ...rechts]))),
      ];
      // The corners of the edge are solid up to where the paper inside has room at 24 px: the solid tip follows the
      // outline on both sides until it is as deep as the corner needs (one sample is too short at thin strokes)
      const ecken = (pts: Pt[]) => {
        for (const i of [8, 16]) {
          const d = tipDepth(pts[i - 1], pts[i], pts[i + 1], pen), weit = (k: number) => Math.hypot(pts[k][0] - pts[i][0], pts[k][1] - pts[i][1]) >= d;
          let a = i - 1, c = i + 1;
          while (a > 0 && !weit(a)) a--;
          while (c < pts.length - 1 && !weit(c)) c++;
          teile.push(dot(polygon(...drehen(pts.slice(a, c + 1)))));
        }
      };
      ecken(links);
      if (doppelt) ecken(bit(hals, R).map(([x, y]): Pt => [-x, y]));
      return teile;
    };
    return largest(10, 24, pen, axt);
  },
});
