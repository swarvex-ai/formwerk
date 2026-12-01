import { circle as circleOf, line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, gap, stroke, type Part } from "../define";
import { inkRadius, largest } from "../shared";

const distSeg = (p: Pt, a: Pt, b: Pt): number => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2)) : 0;
  return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t);
};
const distPoly = (p: Pt, pts: readonly Pt[]) => Math.min(...pts.map((a, i) => distSeg(p, a, pts[(i + 1) % pts.length])));
const insidePoly = (p: Pt, pts: readonly Pt[]): boolean => {
  let drin = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) drin = !drin;
  }
  return drin;
};
// The right wall at height y: the outermost crossing of the outline
const halfAt = (pts: readonly Pt[], y: number): number => {
  let x = 0;
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length];
    if (a[1] !== b[1] && (a[1] <= y) !== (b[1] <= y)) x = Math.max(x, a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]));
  });
  return x;
};
// A corner at v between p and q, rounded with radius r
const fillet = (p: Pt, v: Pt, q: Pt, r: number): Pt[] => {
  const unit = (a: Pt): Pt => { const l = Math.hypot(a[0] - v[0], a[1] - v[1]); return [(a[0] - v[0]) / l, (a[1] - v[1]) / l]; };
  const d1 = unit(p), d2 = unit(q), th = Math.acos(d1[0] * d2[0] + d1[1] * d2[1]), t = r / Math.tan(th / 2);
  const bx = d1[0] + d2[0], by = d1[1] + d2[1], bl = Math.hypot(bx, by), m = r / Math.sin(th / 2);
  const c: Pt = [v[0] + (bx / bl) * m, v[1] + (by / bl) * m];
  const a0 = Math.atan2(v[1] + d1[1] * t - c[1], v[0] + d1[0] * t - c[0]);
  let da = Math.atan2(v[1] + d2[1] * t - c[1], v[0] + d2[0] * t - c[0]) - a0;
  da = ((da + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
  return Array.from({ length: 7 }, (_, i): Pt => [c[0] + r * Math.cos(a0 + (da * i) / 6), c[1] + r * Math.sin(a0 + (da * i) / 6)]);
};

export const flask = defineIcon({
  id: "flask", category: "objects",
  title: { de: "Kolben", en: "Flask" },
  description: {
    de: "Ein Laborkolben mit schmalem Hals und Rand, rundem oder konischem Körper, Flüssigkeit und Blasen, für Chemie, Wissenschaft, Tränke, Alchemie, Experimente und Beta-Funktionen.",
    en: "A lab flask with a narrow neck and rim, a round or conical body, liquid and bubbles, for chemistry, science, potions, alchemy, experiments and beta features.",
  },
  params: {
    body: { type: "choice", options: ["round", "conical"], default: "conical", label: { de: "Körper", en: "Body" },
      labels: { round: { de: "Rund", en: "Round" }, conical: { de: "Konisch", en: "Conical" } },
      describe: { de: "Form des Kolbens: rund wie ein Rundkolben für Tränke, konisch wie ein Erlenmeyerkolben für die Chemie.", en: "Shape of the flask: round like a round-bottom flask for potions, conical like an Erlenmeyer flask for chemistry." } },
    fill: { type: "number", min: 0.3, max: 0.8, step: 0.05, default: 0.5, label: { de: "Füllstand", en: "Fill" },
      describe: { de: "Höhe der Flüssigkeit als Anteil der Körperhöhe: 0,3 niedrig, 0,5 halb voll, 0,8 fast voll.", en: "Liquid level as a share of the body height: 0.3 low, 0.5 half full, 0.8 almost full." } },
    neck: { type: "number", min: 0.25, max: 0.4, step: 0.05, default: 0.3, label: { de: "Hals", en: "Neck" },
      describe: { de: "Breite des Halses als Anteil der Körperbreite: 0,25 ein schmaler Hals, 0,3 üblich, 0,4 ein weiter Hals.", en: "Neck width as a share of the body width: 0.25 a narrow neck, 0.3 usual, 0.4 a wide one." } },
    bubbles: { type: "choice", options: ["0", "2", "3"], default: "2", label: { de: "Blasen", en: "Bubbles" },
      labels: { "0": { de: "Keine", en: "None" }, "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" } },
      describe: { de: "Anzahl der Blasen in der Flüssigkeit oder über ihr: 0 ruhig, 2 üblich, 3 sprudelnd; bei wenig Platz passen weniger.", en: "Number of bubbles in or above the liquid: 0 calm, 2 usual, 3 fizzing; with little room fewer fit." } },
  },
  presets: {
    chemistry: { label: { de: "Chemie", en: "Chemistry" }, values: { body: "conical" } },
    potion: { label: { de: "Trank", en: "Potion" }, values: { body: "round", fill: 0.65, bubbles: "3" } },
    empty: { label: { de: "Leer", en: "Empty" }, values: { fill: 0.3, bubbles: "0" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, ink = inkRadius(pen), n = Number(p.bubbles);
    const kolben = (h: number): Part[] => {
      const wb = 0.7 * h, hn = 0.3 * h;
      // The open inside of the neck stays wider than the smallest feature at the boldest pen
      const nw = Math.max(p.neck * wb, pen.width + 1.3);
      let pts: Pt[], top: number;
      if (p.body === "round") {
        const R = wb / 2, cy = h - R, a0 = (Math.asin(nw / 2 / R) * 180) / Math.PI;
        top = cy - R;
        pts = [[-nw / 2, 0], [nw / 2, 0], ...Array.from({ length: 25 }, (_, i) => onCircle([0, cy], R, a0 + ((360 - 2 * a0) * i) / 24))];
      } else {
        top = hn;
        const nl: Pt = [-nw / 2, hn], nr: Pt = [nw / 2, hn], br: Pt = [wb / 2, h], bl: Pt = [-wb / 2, h];
        pts = [[-nw / 2, 0], [nw / 2, 0], nr, ...fillet(nr, br, bl, 2.5), ...fillet(br, bl, nl, 2.5)];
      }
      const rim = 1.25, teile: Part[] = [area(polygon(...pts)), stroke(line([-nw / 2 - rim, 0], [nw / 2 + rim, 0]))];
      // The liquid line stops clear of the walls
      const yl = h - p.fill * (h - top);
      let xe = halfAt(pts, yl);
      while (xe > 0 && distPoly([xe, yl], pts) < hw + ink + 1) xe -= 0.05;
      if (xe > 0.3) teile.push(detail(line([-xe, yl], [xe, yl])));
      // Bubbles: each takes the free spot nearest its target, above the liquid first, below it when there is no room
      const ah = Math.max(yl - top, 2), wide = halfAt(pts, h - (h - top) * 0.4);
      const ziele: [number, number][] = [[-0.3 * wide, yl - 0.5 * ah], [0.35 * wide, yl - 0.2 * ah], [0.0, yl - 0.9 * ah]];
      const radien = [1.1, 0.9, 1.0], dort: { c: Pt; r: number }[] = [];
      for (let k = 0; k < n; k++) {
        const r = radien[k], [tx, ty] = ziele[k];
        let best: Pt | null = null, bd = Infinity;
        for (let y = top; y <= h; y += 0.25) for (let x = -wide; x <= wide; x += 0.25) {
          const c: Pt = [x, y], d = Math.hypot(x - tx, y - ty);
          if (d >= bd || !insidePoly(c, pts) || distPoly(c, pts) < hw + r + 1) continue;
          if (xe > 0.3 && distSeg(c, [-xe, yl], [xe, yl]) < ink + r + 2) continue;
          if (dort.some((o) => Math.hypot(x - o.c[0], y - o.c[1]) < r + o.r + 3.1)) continue;
          best = c; bd = d;
        }
        if (best) dort.push({ c: best, r });
      }
      for (const o of dort) teile.push(gap(circleOf(o.c, o.r + 1.1), 0, true), dot(circleOf(o.c, o.r)));
      return teile;
    };
    return largest(8, 20, pen, kolben);
  },
});
