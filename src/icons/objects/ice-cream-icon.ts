import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, gap, stroke, type Part } from "../define";
import { CLEAR, largest, solidTip } from "../shared";

export const iceCreamIcon = defineIcon({
  id: "ice-cream-icon", category: "objects",
  title: { de: "Eis", en: "Ice cream" },
  description: {
    de: "Eine Eiskugel in einer Waffel oder einem Becher, auf Wunsch mit einer Kirsche obendrauf; für Eisdielen, Sommer, Nachtisch, Süßes und Pausen.",
    en: "A scoop of ice cream in a cone or a cup, with a cherry on top if wanted; for ice cream parlours, summer, dessert, sweets and breaks.",
  },
  params: {
    holder: { type: "choice", options: ["cone", "cup"], default: "cone", label: { de: "Halter", en: "Holder" },
      labels: { cone: { de: "Waffel", en: "Cone" }, cup: { de: "Becher", en: "Cup" } },
      describe: { de: "Worin das Eis steckt: eine spitze Waffel zum Mitnehmen, oder ein Becher, der unten schmaler ist, zum Löffeln.", en: "What holds the ice cream: a pointed cone to take away, or a cup that is narrower at the bottom, to eat with a spoon." } },
    width: { type: "number", min: 10, max: 16, step: 1, default: 13, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Kugel in Rasterpunkten (von 24), bevor das Zeichen eingepasst wird: 10 eine schmale Kugel, 13 üblich, 16 eine dicke Kugel.", en: "Width of the scoop in grid units (of 24) before the sign is fitted: 10 a slim scoop, 13 usual, 16 a big round scoop." } },
    holderLength: { type: "number", min: 0.6, max: 1.3, step: 0.1, default: 1, label: { de: "Höhe von Waffel oder Becher", en: "Cone or cup height" },
      describe: { de: "Höhe von Waffel oder Becher als Anteil der Kugelbreite: 0,6 kurz wie ein kleiner Becher, 1 üblich, 1,3 eine lange, spitze Waffel.", en: "Height of the cone or cup as a share of the scoop width: 0.6 short like a small cup, 1 usual, 1.3 a long, pointed cone." } },
    cherry: { type: "boolean", default: false, label: { de: "Kirsche", en: "Cherry" },
      describe: { de: "Eine Kirsche mit Stiel oben auf der Kugel, wie auf einem Eisbecher.", en: "A cherry with a stalk on top of the scoop, like on a sundae." } },
  },
  presets: {
    "cherry-cone": { label: { de: "Waffel mit Kirsche", en: "Cone with a cherry" }, values: { width: 14, cherry: true } },
    slim: { label: { de: "Schlank", en: "Slim" }, values: { width: 11, holderLength: 1.3 } },
    sundae: { label: { de: "Eisbecher", en: "Sundae" }, values: { holder: "cup", holderLength: 0.7, cherry: true } },
  },
  build(p, pen) {
    const hw = pen.width / 2, w = pen.width;
    const eis = (f: number): Part[] => {
      const teile: Part[] = [];
      // The scoop: a circle about (0, 0) cut flat at y = d, where it sits on the holder
      const R = (p.width / 2) * f, d = 0.45 * R, half = Math.sqrt(R * R - d * d), cone = p.holder === "cone";
      // A cone's point always reaches clearly below the scoop's clear margin
      const H = Math.max(p.holderLength * 2 * R, cone ? hw + CLEAR + 2 * w : 0);
      const n = 28, phi = Math.atan2(d, half);
      const kugel = polygon(...Array.from({ length: n + 1 }, (_, i): Pt => { const a = phi - ((Math.PI + 2 * phi) * i) / n; return [R * Math.cos(a), R * Math.sin(a)]; }));
      // The cone stands behind the scoop, its top hidden in it; its point is solid so no sliver of paper opens in it
      if (cone) {
        const wc = 0.95 * half, tip: Pt = [0, d + H], a: Pt = [wc, 0], b: Pt = [-wc, 0];
        teile.push(area(polygon(b, a, tip)), dot(solidTip(a, tip, b, pen)));
      }
      // The cup stands behind the scoop too, its top hidden in it, narrower at the bottom
      if (!cone) {
        const wt = 1.05 * half, wb = Math.max(0.6 * wt, w + CLEAR), yb = d + 0.75 * H;
        teile.push(area(polygon([-wt, 0], [wt, 0], [wb, yb], [-wb, yb])));
      }
      // The cherry keeps its size at small scales
      const rc = Math.max(0.17 * R, hw + 0.9);
      teile.push(gap(kugel, CLEAR, true), area(kugel));
      if (p.cherry) {
        // A cherry just above the top, clear of the scoop's outline, and its stalk bending up to the right
        const c: Pt = [0.1 * R, -R - hw - CLEAR - rc];
        teile.push(dot(circle(c, rc)));
        const s0: Pt = [c[0], c[1] - rc + 0.3], s1: Pt = [c[0] + 0.15 * R, c[1] - rc - 0.35 * R], s2: Pt = [c[0] + 0.35 * R, c[1] - rc - 0.5 * R];
        teile.push(stroke(line(s0, s1, s2)));
      }
      return teile;
    };
    return largest(0.3, 1, pen, eis);
  },
});
