import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest, solidTip } from "../shared";

export const golf = defineIcon({
  id: "golf", category: "objects",
  title: { de: "Golf", en: "Golf" },
  description: {
    de: "Eine Fahne an einem Flaggenstock, der in einem Loch steckt, mit einem Golfball daneben: für Golf, Minigolf, Sportplätze, Freizeit und Ziele.",
    en: "A flag on a flagstick standing in a hole, with a golf ball beside it: for golf, mini golf, sports grounds, leisure and goals.",
  },
  params: {
    flag: { type: "number", min: 0.4, max: 0.7, step: 0.05, default: 0.6, label: { de: "Fahne", en: "Flag" },
      describe: { de: "Länge der Fahne im Verhältnis zur Höhe des Stocks: 0,4 eine kurze Fahne, 0,6 üblich, 0,7 lang und weit ausladend.", en: "Length of the flag as a share of the stick's height: 0.4 a short flag, 0.6 usual, 0.7 long and reaching far out." } },
    cloth: { type: "number", min: 0.25, max: 0.4, step: 0.05, default: 0.35, label: { de: "Tuch", en: "Cloth" },
      describe: { de: "Höhe des Tuchs am Stock im Verhältnis zur Höhe des Stocks: 0,25 schmal, 0,35 üblich, 0,4 hoch wie ein Banner.", en: "Height of the cloth at the stick as a share of the stick's height: 0.25 narrow, 0.35 usual, 0.4 tall like a banner." } },
    ball: { type: "number", min: 0.18, max: 0.3, step: 0.02, default: 0.22, label: { de: "Ball", en: "Ball" },
      describe: { de: "Durchmesser des Balls im Verhältnis zur Höhe des Stocks: 0,18 klein und weit weg, 0,22 üblich, 0,3 groß im Vordergrund.", en: "Diameter of the ball as a share of the stick's height: 0.18 small and far away, 0.22 usual, 0.3 large in the foreground." } },
    cup: { type: "number", min: 0.3, max: 0.5, step: 0.05, default: 0.4, label: { de: "Loch", en: "Cup" },
      describe: { de: "Breite des Lochs am Fuß des Stocks im Verhältnis zu seiner Höhe: 0,3 ein kleines Loch, 0,4 üblich, 0,5 weit wie beim Minigolf.", en: "Width of the hole at the foot of the stick as a share of its height: 0.3 a small hole, 0.4 usual, 0.5 wide as in mini golf." } },
    shape: { type: "choice", options: ["pennant", "rectangle", "swallowtail"], default: "pennant", label: { de: "Form", en: "Shape" },
      labels: { pennant: { de: "Wimpel", en: "Pennant" }, rectangle: { de: "Rechteck", en: "Rectangle" }, swallowtail: { de: "Schwalbenschwanz", en: "Swallowtail" } },
      describe: { de: "Form der Fahne: ein spitzes Dreieck wie auf vielen Plätzen, ein Rechteck oder ein Rechteck mit Kerbe wie ein Schwalbenschwanz.", en: "Shape of the flag: a pointed triangle as on many courses, a rectangle, or a rectangle with a notch like a swallowtail." } },
  },
  presets: {
    golf: { label: { de: "Golf", en: "Golf" }, values: { shape: "pennant" } },
    course: { label: { de: "Golfplatz", en: "Course" }, values: { flag: 0.5, cloth: 0.4, shape: "rectangle", style: "filled" } },
    "mini-golf": { label: { de: "Minigolf", en: "Mini golf" }, values: { ball: 0.28, cup: 0.5, flag: 0.45, shape: "swallowtail", style: "duotone" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bild = (L: number): Part[] => {
      // Stick from the middle of the hole (y = 0) up to y = -L (screen y down)
      const rx = Math.max((p.cup * L) / 2, w + 1), ry = Math.max(0.3 * rx, hw + 0.5);
      const loch = Array.from({ length: 24 }, (_, i): Pt => [rx * Math.cos((Math.PI * i) / 12), ry * Math.sin((Math.PI * i) / 12)]);
      const teile: Part[] = [dot(polygon(...loch)), stroke(line([0, 0], [0, -L]))];

      // Flag to the right of the stick at its top
      const F = Math.max(p.flag * L, w + 3), H = Math.max(p.cloth * L, w + 2), o = -L, u = -L + H;
      if (p.shape === "pennant") {
        const a: Pt = [0, o], v: Pt = [F, o + H / 2], b: Pt = [0, u];
        teile.push(area(polygon(a, v, b)), dot(solidTip(a, v, b, pen)));
      } else if (p.shape === "rectangle") {
        teile.push(area(polygon([0, o], [F, o], [F, u], [0, u])));
      } else {
        const kerbe = Math.min(0.35 * F, Math.max(w + 1.5, 0.25 * F));
        teile.push(area(polygon([0, o], [F, o], [F - kerbe, o + H / 2], [F, u], [0, u])));
      }

      // Ball on the ground to the right of the hole, its bottom level with the hole's bottom
      const rb = Math.max((p.ball * L) / 2, w + 0.5), bx = rx + w + CLEAR + 0.4 + rb;
      teile.push(area(circle([bx, ry - rb], rb)));
      return teile;
    };
    return largest(10, 22, pen, bild);
  },
});
