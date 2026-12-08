import { circle, line, polygon, reach, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { centre, fits, solidTip, turn } from "../shared";

export const pizzaSlice = defineIcon({
  id: "pizza-slice", category: "objects",
  title: { de: "Pizzastück", en: "Pizza slice" },
  description: {
    de: "Ein Stück Pizza mit der Spitze nach unten, dem Rand oben und runden Salamischeiben; für Pizzerien, Essen bestellen, Lieferdienste, Imbiss und Partys.",
    en: "A slice of pizza with its tip down, the crust on top and round slices of pepperoni; for pizzerias, ordering food, delivery, snacks and parties.",
  },
  params: {
    width: { type: "number", min: 24, max: 36, step: 2, default: 30, unit: "°", label: { de: "Breite", en: "Width" },
      describe: { de: "Halber Öffnungswinkel des Stücks in Grad: 24 ein schmales Stück (eine Pizza in sieben bis acht Stücken), 30 üblich (in sechs Stücken), 36 ein breites Stück (in fünf Stücken).", en: "Half the angle of the slice in degrees: 24 a narrow slice (a pizza cut in seven or eight), 30 usual (cut in six), 36 a wide slice (cut in five)." } },
    crust: { type: "number", min: 0.16, max: 0.28, step: 0.02, default: 0.24, label: { de: "Rand", en: "Crust" },
      describe: { de: "Dicke des Rands oben als Anteil der Länge des Stücks: 0,16 ein dünner Rand wie bei einer römischen Pizza, 0,24 üblich, 0,28 ein dicker, luftiger Rand wie bei einer neapolitanischen.", en: "Thickness of the crust on top as a share of the slice's length: 0.16 a thin crust like a Roman pizza, 0.24 usual, 0.28 a thick, airy crust like a Neapolitan one." } },
    toppings: { type: "choice", options: ["0", "1", "2", "3", "4"], default: "3", label: { de: "Salami", en: "Pepperoni" },
      labels: { "0": { de: "Keine", en: "None" }, "1": { de: "Eine", en: "One" }, "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" }, "4": { de: "Vier", en: "Four" } },
      describe: { de: "Anzahl der runden Salamischeiben auf dem Stück: 0 eine Margherita ohne Belag, 3 üblich, 4 kleinere Scheiben. Bei kräftigem Strich und einem breiten oder aufrechten Stück werden es weniger, wenn sie sonst ohne Abstand lägen.", en: "Number of round pepperoni slices on the slice: 0 a plain margherita, 3 usual, 4 smaller slices. With a heavy stroke and a wide or upright slice there are fewer when they would otherwise touch." } },
    tilt: { type: "number", min: 0, max: 45, step: 5, default: 25, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie weit das Stück im Uhrzeigersinn gedreht ist, in Grad: 0 die Spitze gerade nach unten und der Rand waagrecht oben, 25 üblich, mit der Spitze nach links unten, 45 schräg mit dem Rand oben rechts.", en: "How far the slice is turned clockwise, in degrees: 0 the tip straight down and the crust level on top, 25 usual, with the tip to the lower left, 45 diagonal with the crust at the top right." } },
  },
  presets: {
    margherita: { label: { de: "Margherita", en: "Margherita" }, values: { toppings: "0", crust: 0.28 } },
    upright: { label: { de: "Aufrecht", en: "Upright" }, values: { tilt: 0 } },
    loaded: { label: { de: "Gut belegt", en: "Loaded" }, values: { toppings: "4", tilt: 45, width: 32 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, w = pen.width, a = (p.width * Math.PI) / 180;
    // Paper between two inked things stays at least LUFT wide, so nothing closes up at 24 px
    const LUFT = 1.1;
    const stueck = (R: number, belag: boolean): Part[] => {
      // The slice is a triangle from its tip up to the cut edge at height R; the crust is a bar with round ends on that
      // edge, a little wider so it overhangs the sides like a real crust
      const B = R * Math.tan(a), tip: Pt = [0, 0], links: Pt = [-B, -R], rechts: Pt = [B, -R];
      const c = Math.max(p.crust * R, w + 1.6), ueber = reach(pen, 90 - p.width) + 0.3;
      // The upper corners are solid inside too, so the paper does not end in a point that breaks off at 24 px
      const teile: Part[] = [area(polygon(tip, links, rechts)), ...[[links, tip, rechts], [tip, rechts, links], [rechts, links, tip]].map(([u, v, x]) => dot(solidTip(u, v, x, pen)))];
      // The crust's lower corners are square and reach past the slice's corners; its upper corners are round
      const X = B + ueber, rc = Math.min(c, X) / 2;
      const ecke = (x: number, von: number): Pt[] => Array.from({ length: 5 }, (_, i) => { const d = von + (Math.PI * i) / 8; return [x + rc * Math.sin(d), -R - c + rc - rc * Math.cos(d)]; });
      teile.push(area(polygon([-X, -R], [X, -R], ...ecke(X - rc, 0).reverse(), ...ecke(-X + rc, -Math.PI / 2).reverse())));
      // Filled, a cut-out keeps crust and slice apart and runs on past the crust's corners so no sliver joins them
      teile.push(detail(line([-X - hw, -R], [X + hw, -R])));
      if (belag) teile.push(...salami(R).map(([q, r]) => detail(circle(q, r), true)));
      return teile.map((t) => turnPart(t, p.tilt));
    };
    // Pepperoni in a fixed layout about the point with the most room: one, a pair side by side, a pair with one below
    // it, or a diamond. As large as they fit with LUFT paper to the outline and to each other; fewer when they would be
    // smaller than a readable dot
    const salami = (R: number): [Pt, number][] => {
      const raum = (q: Pt, r: number) => Math.min(-q[1] * Math.sin(a) - Math.abs(q[0]) * Math.cos(a), R + q[1]) - (hw + LUFT + r);
      for (let n = Number(p.toppings); n > 0; n--) {
        for (let r = Math.round(0.2 * R * 20) / 20; r >= 0.85; r -= 0.05) {
          const d = r + LUFT / 2, h = d * Math.sqrt(3);
          let best: Pt[] | null = null, bestRaum = 0;
          for (let y = -R; y <= 0; y += 0.1) {
            const l: Pt[] = n === 1 ? [[0, y]] : n === 2 ? [[-d, y], [d, y]] : n === 3 ? [[-d, y], [d, y], [0, y + h]] : [[-d, y], [d, y], [0, y - h], [0, y + h]];
            const m = Math.min(...l.map((q) => raum(q, r)));
            if (m >= 0 && (!best || m > bestRaum)) { best = l; bestRaum = m; }
          }
          if (best) return best.map((q) => [q, r]);
        }
      }
      return [];
    };
    // The size is found with the cut-out in every style, so all three show the same slice and the same pepperoni;
    // outlined, the crust's lower edge is the line between crust and slice, and the cut-out is left out. The pepperoni
    // lie inside the slice and do not change its size
    let lo = 6, hi = 20;
    if (fits(stueck(hi, false), pen)) lo = hi;
    else for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (fits(stueck(m, false), pen)) lo = m; else hi = m; }
    const teile = centre(stueck(lo, true), pen);
    return p.style === "filled" ? teile : teile.filter((t) => !(t.role === "detail" && t.shape.kind === "line"));
  },
});

// A part turned clockwise about the tip
function turnPart(t: Part, deg: number): Part {
  const s = t.shape;
  if (s.kind === "line") return { ...t, shape: { ...s, points: turn(s.points, deg, [0, 0]) } };
  if (s.kind === "circle") return { ...t, shape: { ...s, c: turn([s.c], deg, [0, 0])[0] } };
  return t;
}
