import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, gap, stroke, type Part } from "../define";
import { CLEAR, EDGE } from "../shared";

export const target = defineIcon({
  id: "target", category: "status",
  title: { de: "Zielscheibe", en: "Target" },
  description: {
    de: "Eine runde Zielscheibe aus Ringen um einen Mittelpunkt, auf Wunsch mit einem Pfeil in der Mitte; für Ziele, Treffer, Fokus und Genauigkeit.",
    en: "A round target of rings around a centre, optionally with an arrow in the middle; for goals, hits, focus and accuracy.",
  },
  params: {
    size: { type: "number", min: 14, max: 20, step: 0.5, default: 20, label: { de: "Größe", en: "Size" },
      describe: { de: "Durchmesser der Scheibe in Rasterpunkten (von 24): 14 klein, 20 füllt das Raster; mit Pfeil wird sie um ein Zehntel kleiner und rückt nach links unten.", en: "Diameter of the target in grid units (of 24): 14 small, 20 fills the grid; with an arrow it is a tenth smaller and moves to the bottom left." } },
    rings: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Ringe", en: "Rings" },
      describe: { de: "Zahl der Ringe mit dem äußeren Rand: 1 nur der Rand, 2 üblich, 3 bei feinen Strichen; es sind nie mehr, als bei der Strichstärke getrennt lesbar bleiben.", en: "Number of rings including the outer rim: 1 only the rim, 2 usual, 3 with fine strokes; never more than stay apart at the stroke width." } },
    bullseye: { type: "boolean", default: true, label: { de: "Mittelpunkt", en: "Bullseye" },
      describe: { de: "Ein voller Punkt in der Mitte; ohne ist die Mitte leer.", en: "A solid dot in the middle; without it the middle is empty." } },
    arrow: { type: "boolean", default: false, label: { de: "Pfeil", en: "Arrow" },
      describe: { de: "Ein Pfeil, der von rechts oben in der Mitte steckt, mit Federn am Ende: für einen Treffer oder ein erreichtes Ziel.", en: "An arrow stuck in the middle from the top right, with feathers at its end: for a hit or a goal reached." } },
  },
  presets: {
    goal: { label: { de: "Ziel", en: "Goal" }, values: { rings: 2, bullseye: true } },
    hit: { label: { de: "Treffer", en: "Hit" }, values: { arrow: true } },
    focus: { label: { de: "Fokus", en: "Focus" }, values: { rings: 1, bullseye: true } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    // With an arrow the target moves to the bottom left so the arrow's end fits in the top right corner
    const d = p.arrow ? p.size * 0.9 : p.size, k = p.arrow ? 12 - EDGE - d / 2 : 0;
    const c: Pt = [12 - k, 12 + k], R = d / 2 - hw;
    // The rings keep a clear band between them. The innermost leaves room for the bullseye, and with an arrow for the
    // clear margin's end in the middle (a square end reaches further), so the band inside it stays whole when filled
    const punkt = Math.max(1, hw * 1.2), step = pen.width + CLEAR + 0.25;
    const innen = p.arrow ? pen.width + 2.3 + (pen.corners === "sharp" ? 0.45 * (hw + 1) : 0) : hw + punkt + CLEAR;
    const n = Math.max(1, Math.min(p.rings, 1 + Math.floor((R - innen) / step)));
    const teile: Part[] = [area(circle(c, R))];
    for (let i = 1; i < n; i++) teile.push(detail(circle(c, R - ((R - innen) * i) / (n - 1))));
    if (p.arrow) {
      // The shaft runs from the corner into the middle with a clear margin across the rings; the feathers are solid
      const u: Pt = [Math.SQRT1_2, -Math.SQRT1_2], nn: Pt = [Math.SQRT1_2, Math.SQRT1_2];
      const b = Math.max(2, hw + 1.1), f = 4 + hw;
      const L = (22.75 - b * Math.SQRT1_2 - hw - c[0]) / Math.SQRT1_2;
      const T: Pt = [c[0] + u[0] * L, c[1] + u[1] * L], F: Pt = [T[0] - u[0] * f, T[1] - u[1] * f];
      const at = (s: number, w: number): Pt => [T[0] - u[0] * s + nn[0] * w, T[1] - u[1] * s + nn[1] * w];
      teile.push(gap(line(c, T), 1));
      if (p.bullseye) teile.push(detail(circle(c, punkt), true));
      teile.push(stroke(line(c, at(0.2 * f, 0))));
      teile.push(dot(polygon(F, at(-0.2, b), at(0.2 * f, 0), at(-0.2, -b))));
    } else if (p.bullseye) teile.push(detail(circle(c, punkt), true));
    return teile;
  },
});
