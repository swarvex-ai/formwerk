import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const pickaxeIcon = defineIcon({
  id: "pickaxe-icon", category: "objects",
  title: { de: "Spitzhacke", en: "Pickaxe" },
  description: {
    de: "Eine Spitzhacke für Bergbau, Abbauen, Graben und Rohstoffe: ein gerader Stiel mit einem gebogenen Kopf quer über seinem oberen Ende, mit zwei Spitzen oder mit Spitze und flacher Hacke.",
    en: "A pickaxe for mining, digging, quarrying and resources: a straight handle with a curved head across its top end, with two points or with a point and a flat blade.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 60, step: 5, default: 45, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel der ganzen Hacke in Grad: 0 steht der Stiel aufrecht mit dem Kopf oben, 45 die übliche Diagonale, 60 stark geneigt.", en: "Angle of the whole pick in degrees: 0 the handle stands upright with the head at the top, 45 the usual diagonal, 60 leaning far." } },
    head: { type: "choice", options: ["pick", "mattock"], default: "pick", label: { de: "Kopf", en: "Head" },
      labels: { pick: { de: "Zwei Spitzen", en: "Two points" }, mattock: { de: "Spitze und Hacke", en: "Point and blade" } },
      describe: { de: "Eine Spitzhacke mit zwei Spitzen wie im Bergwerk, oder eine Kreuzhacke mit Spitze auf der einen und breiter, flacher Hacke auf der anderen Seite.", en: "A miner's pick with a point on both sides, or a mattock with a point on one side and a broad flat blade on the other." } },
    curve: { type: "number", min: 0, max: 1, step: 0.1, default: 0.6, label: { de: "Biegung", en: "Curve" },
      describe: { de: "Wie weit sich die Arme des Kopfes nach unten biegen: 0 ein gerader Kopf, 0,6 der übliche Bogen, 1 ein tiefer Halbmond.", en: "How far the arms of the head bend down: 0 a straight head, 0.6 the usual arc, 1 a deep crescent." } },
    handle: { type: "number", min: 0.55, max: 0.8, step: 0.05, default: 0.7, label: { de: "Stiel", en: "Handle" },
      describe: { de: "Länge des Stiels als Anteil der größten Ausdehnung des Zeichens: 0,55 eine kurze Handhacke, 0,7 üblich, 0,8 eine lange Bergmannshacke.", en: "Handle length as a share of the icon's longest extent: 0.55 a short hand pick, 0.7 usual, 0.8 a long miner's pick." } },
  },
  presets: {
    "miners-pick": { label: { de: "Bergmannshacke", en: "Miner's pick" }, values: { head: "pick", curve: 0.7, tilt: 45 } },
    mattock: { label: { de: "Kreuzhacke", en: "Mattock" }, values: { head: "mattock", curve: 0.3, handle: 0.75 } },
    upright: { label: { de: "Aufrecht", en: "Upright" }, values: { tilt: 0 } },
  },
  build(p, pen) {
    const hacke = p.head === "mattock";
    // The handle is wide enough that its outline keeps clear paper inside at every stroke
    const breit = Math.max(2.5, pen.width + 1.5), b = breit / 2;
    const pick = (L: number): Part[] => {
      // Upright, y down: the head's middle bottom at y = 0, the handle hanging below it, the pick turned about the origin
      const stiel = p.handle * L, w = 0.45 * L, hoch = Math.max(pen.width + 2.6, 0.17 * L), fall = p.curve * 0.22 * L;
      const spitze = Math.max(1.6, pen.width + 0.6), blatt = Math.max(pen.width + 3, 0.28 * L);
      const drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, 0]);
      // The head: a band along a parabola from tip to tip, bending down towards both ends, thick in the middle and
      // tapering to a blunt point (or widening into the blade on the right of a mattock)
      const s0 = Math.min(0.4, (b + 0.75) / w), n = 16, oben: Pt[] = [], unten: Pt[] = [], offen: boolean[] = [];
      for (let i = 0; i <= n; i++) {
        // Straight across the handle (its top meets a flat edge), bending from just beyond it
        const s = -1 + (2 * i) / n, x = s * w, a = Math.max(0, (Math.abs(s) - s0) / (1 - s0)), y = -hoch / 2 + fall * a * a;
        const dy = (Math.sign(s) * 2 * fall * a) / ((1 - s0) * w), l = Math.hypot(1, dy), nrm: Pt = [dy / l, -1 / l];
        // Full thickness over the middle, the taper (or the widening) only on the outer half of each arm
        const t = Math.max(0, (Math.abs(s) - 0.4) / 0.6);
        // The blade widens away from the handle only, so its underside keeps clear of the handle
        const blattSeite = hacke && s > 0, dick = (blattSeite ? hoch : hoch + (spitze - hoch) * t) / 2, auf = blattSeite ? (blatt - hoch) * t : 0;
        oben.push([x + nrm[0] * (dick + auf), y + nrm[1] * (dick + auf)]);
        unten.push([x - nrm[0] * dick, y - nrm[1] * dick]);
        offen.push(2 * dick + auf - pen.width >= CLEAR + 0.6);
      }
      // Near a point the paper inside the outline narrows below what reads at 24 px: the tip is solid up to the first
      // sample (and two beyond) where the inside has opened, its sides on the band's own samples
      const spitzen: Part[] = [];
      const links = Math.min(n, offen.indexOf(true) + 2), rechts = Math.max(0, offen.lastIndexOf(true) - 2);
      if (!offen[0]) spitzen.push(dot(polygon(...drehen([...oben.slice(0, links + 1), ...unten.slice(0, links + 1).reverse()]))));
      if (!offen[n]) spitzen.push(dot(polygon(...drehen([...oben.slice(rechts), ...unten.slice(rechts).reverse()]))));
      // A solid fillet in each corner between handle and head, longer the more the arms bend towards the handle, so no
      // narrow wedge of paper closes there at 24 px
      for (const k of [-1, 1]) spitzen.push(dot(polygon(...drehen([[k * b, -0.2], [k * (b + 1.5), -0.2], [k * b, 1.5 + 3 * p.curve]]))));
      return [
        area(polygon(...drehen([[-b, 0], [b, 0], [b, stiel], [-b, stiel]]))),
        area(polygon(...drehen([...oben, ...unten.reverse()]))),
        ...spitzen,
      ];
    };
    return largest(10, 24, pen, pick);
  },
});
