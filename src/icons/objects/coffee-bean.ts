import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const coffeeBean = defineIcon({
  id: "coffee-bean", category: "objects",
  title: { de: "Kaffeebohne", en: "Coffee bean" },
  description: {
    de: "Eine geröstete Kaffeebohne oder zwei nebeneinander: ein Oval mit der geschwungenen Furche in der Mitte, für Kaffee, Café, Rösterei, Pause und Speisekarten.",
    en: "A roasted coffee bean or two side by side: an oval with the curved groove down its middle, for coffee, cafés, roasters, breaks and menus.",
  },
  params: {
    beans: { type: "choice", options: ["1", "2"], default: "1", label: { de: "Bohnen", en: "Beans" },
      labels: { "1": { de: "Eine", en: "One" }, "2": { de: "Zwei", en: "Two" } },
      describe: { de: "Eine große Bohne oder zwei kleinere nebeneinander; wo eine kleine Bohne bei kräftigem Strich keinen Platz für die Furche hat, bleibt sie ohne.", en: "One large bean or two smaller ones side by side; where a small bean has no room for its groove at a heavy stroke, it goes without." } },
    width: { type: "number", min: 0.55, max: 0.8, step: 0.05, default: 0.7, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Bohne als Anteil ihrer Länge: 0,55 schlank, 0,7 üblich, 0,8 fast rund wie eine Perlbohne.", en: "Width of the bean as a share of its length: 0.55 slim, 0.7 usual, 0.8 almost round like a peaberry." } },
    angle: { type: "integer", min: 0, max: 60, step: 15, default: 30, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Neigung der Bohne im Uhrzeigersinn in Grad: 0 aufrecht, 30 üblich, 60 fast liegend.", en: "Tilt of the bean, clockwise in degrees: 0 upright, 30 usual, 60 almost lying." } },
    groove: { type: "choice", options: ["curved", "straight", "none"], default: "curved", label: { de: "Furche", en: "Groove" },
      labels: { curved: { de: "Geschwungen", en: "Curved" }, straight: { de: "Gerade", en: "Straight" }, none: { de: "Ohne", en: "None" } },
      describe: { de: "Die Furche längs über die Bohne: geschwungen wie eine flache S-Linie, gerade oder ohne Furche.", en: "The groove along the bean: curved like a flat S, straight, or no groove." } },
  },
  presets: {
    roasted: { label: { de: "Geröstet", en: "Roasted" }, values: { angle: 30 } },
    pair: { label: { de: "Paar", en: "Pair" }, values: { beans: "2", width: 0.65, angle: 15 } },
    upright: { label: { de: "Aufrecht", en: "Upright" }, values: { angle: 0, groove: "straight", width: 0.75 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, zwei = p.beans === "2", w = p.width;
    const a = (p.angle * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
    // Point of a bean around its centre c, turned by the tilt
    const um = (c: Pt, x: number, y: number): Pt => [c[0] + x * cos - y * sin, c[1] + x * sin + y * cos];
    const bohne = (c: Pt, l: number): Part[] => {
      const b = l * w, teile: Part[] = [area(polygon(...Array.from({ length: 36 }, (_, i) => {
        const t = (i * Math.PI) / 18; return um(c, b * Math.sin(t), -l * Math.cos(t));
      })))];
      if (p.groove === "none") return teile;
      // The groove keeps a clear margin from the outline: it starts short of the narrow ends and shrinks until every
      // point of it (its caps included, which reach further when square) stays clear of the outline's inner edge. Its S
      // swings out at most an eighth of the width and never more than a short groove can bend
      const kappe = pen.corners === "sharp" ? hw * Math.SQRT2 : hw, frei = hw + CLEAR + kappe + 0.15;
      const rand = Array.from({ length: 72 }, (_, i): Pt => [b * Math.sin((i * Math.PI) / 36), -l * Math.cos((i * Math.PI) / 36)]);
      const furche = (g: number): Pt[] => {
        const s = p.groove === "curved" ? Math.min(0.125 * b, 0.08 * g) : 0;
        return Array.from({ length: 13 }, (_, i) => { const y = -g + (2 * g * i) / 12; return [s * Math.sin((Math.PI * y) / g), y] as Pt; });
      };
      const klar = (q: Pt) => rand.every((r, i) => abstand(q, r, rand[(i + 1) % 72]) >= frei);
      let g = l - 2 * hw - CLEAR - 0.35 * l * (1 - w);
      while (g > 0.5 && !furche(g).every(klar)) g -= 0.1;
      if (g <= 0.5) return teile;
      teile.push(detail(line(...furche(g).map(([x, y]) => um(c, x, y)))));
      return teile;
    };
    return largest(2, 11, pen, (l): Part[] => {
      if (!zwei) return bohne([12, 12], l);
      // Two beans side by side across their width, a clear margin apart and one a little ahead of the other; the
      // pair tilts together
      const d = l * w + hw + CLEAR / 2 + 0.1;
      return [...bohne(um([12, 12], -d, 0.2 * l), l), ...bohne(um([12, 12], d, -0.2 * l), l)];
    });
  },
});

/** Distance of a point from the segment a–b. */
function abstand(q: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
}
