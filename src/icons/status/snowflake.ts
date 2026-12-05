import { circle, line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, EDGE, inkRadius } from "../shared";

/** Shortest distance between two segments (enough to sample one of them finely on a 24 grid). */
function apart(a: [Pt, Pt], b: [Pt, Pt]): number {
  const zuB = (p: Pt) => {
    const dx = b[1][0] - b[0][0], dy = b[1][1] - b[0][1], l = dx * dx + dy * dy;
    const t = l ? Math.max(0, Math.min(1, ((p[0] - b[0][0]) * dx + (p[1] - b[0][1]) * dy) / l)) : 0;
    return Math.hypot(p[0] - b[0][0] - t * dx, p[1] - b[0][1] - t * dy);
  };
  let d = Infinity;
  for (let i = 0; i <= 40; i++) d = Math.min(d, zuB([a[0][0] + ((a[1][0] - a[0][0]) * i) / 40, a[0][1] + ((a[1][1] - a[0][1]) * i) / 40]));
  return d;
}

export const snowflake = defineIcon({
  id: "snowflake", category: "status",
  title: { de: "Schneeflocke", en: "Snowflake" },
  description: {
    de: "Eine Schneeflocke für Frost, Winter, Kühlen oder Einfrieren, mit sechs Armen um einen Sechseckkern, Querästen und Kugeln.",
    en: "A snowflake for frost, winter, cooling or freezing, with six arms around a hexagonal core, cross branches and knobs.",
  },
  params: {
    core: { type: "number", min: 0.2, max: 0.4, step: 0.05, default: 0.3, label: { de: "Kern", en: "Core" },
      describe: { de: "Größe des Sechsecks in der Mitte als Anteil des Außenradius: 0,2 klein, 0,3 üblich, 0,4 groß wie ein Eiskristall.", en: "Size of the hexagon in the middle as a share of the outer radius: 0.2 small, 0.3 usual, 0.4 large like an ice crystal." } },
    length: { type: "number", min: 0.7, max: 1, step: 0.05, default: 1, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Arme: 1 reicht bis zum Rand, 0,7 für eine kleine, gedrungene Flocke.", en: "Length of the arms: 1 reaches to the edge, 0.7 for a small, stubby flake." } },
    branches: { type: "boolean", default: true, label: { de: "Queräste", en: "Branches" },
      describe: { de: "Ein Querast über jedem Arm: an für die übliche Schneeflocke, aus für ein schlichtes Sternchen.", en: "A cross branch over each arm: on for the usual snowflake, off for a plain asterisk." } },
    tips: { type: "choice", options: ["plain", "knob"], default: "plain", label: { de: "Spitzen", en: "Tips" },
      labels: { plain: { de: "Schlicht", en: "Plain" }, knob: { de: "Kugel", en: "Knob" } },
      describe: { de: "Enden der Arme: schlicht oder mit einer runden Kugel wie ein Eiskristall.", en: "Ends of the arms: plain, or with a round knob like an ice crystal." } },
    spread: { type: "number", min: 0.4, max: 1, step: 0.1, default: 0.8, label: { de: "Breite", en: "Spread" },
      describe: { de: "Länge der Queräste: 0,4 kurze Striche, 1 so breit, wie Platz bis zum Nachbararm ist.", en: "Length of the cross branches: 0.4 short ticks, 1 as wide as the room to the next arm allows." } },
  },
  presets: {
    snowflake: { label: { de: "Schneeflocke", en: "Snowflake" }, values: { branches: true } },
    crystal: { label: { de: "Eiskristall", en: "Ice crystal" }, values: { core: 0.4, tips: "knob", branches: false } },
    frost: { label: { de: "Frost", en: "Frost" }, values: { branches: false, length: 0.8 } },
  },
  build(p, pen) {
    const c: Pt = [12, 12];
    const ink = inkRadius(pen);
    const knob = p.tips === "knob" ? pen.width / 2 + 0.8 : 0;
    const outer = 12 - EDGE - Math.max(ink, knob);
    // The hexagon keeps a hole at least 1.4 wide inside its outline
    const rc = Math.max(p.core * outer, (pen.width + 1.4) / Math.sqrt(3));
    const step = pen.width + CLEAR;
    const r2 = Math.min(outer, Math.max(rc + (p.branches ? 2 : 1) * step, p.length * outer));
    const parts: Part[] = [area(polygon(...[0, 60, 120, 180, 240, 300].map((g) => onCircle(c, rc, g))))];
    const arm = (g: number): [Pt, Pt] => [onCircle(c, rc, g), onCircle(c, r2, g)];
    const bar = (g: number, r: number, b: number): [Pt, Pt] => {
      const m = onCircle(c, r, g), u = [Math.cos((g * Math.PI) / 180), Math.sin((g * Math.PI) / 180)];
      return [[m[0] - b * u[0], m[1] - b * u[1]], [m[0] + b * u[0], m[1] + b * u[1]]];
    };
    // The branch crosses the arm a little past its middle, a stroke and a gap from the core and from the tip (or knob)
    const r = Math.min(r2 - (knob ? knob + pen.width / 2 + CLEAR : step), Math.max(rc + step, rc + 0.6 * (r2 - rc)));
    // Its longest half that keeps a clear gap to the next arm and its branch, scaled by spread and kept inside the outer radius
    const need = step + (pen.corners === "sharp" ? ink - pen.width / 2 : 0);
    let lo = 0, hi = r;
    for (let i = 0; i < 24; i++) {
      const b = (lo + hi) / 2, s = bar(0, r, b);
      if (apart(s, arm(60)) >= need && apart(s, bar(60, r, b)) >= need) lo = b; else hi = b;
    }
    const half = Math.min(lo * p.spread, Math.sqrt(Math.max(0, outer * outer - r * r)));
    for (let i = 0; i < 6; i++) {
      const g = i * 60;
      parts.push(stroke(line(...arm(g))));
      if (p.branches && r >= rc + step && half > 0.5) parts.push(stroke(line(...bar(g, r, half))));
      if (knob) parts.push(dot(circle(onCircle(c, r2, g), knob)));
    }
    return parts;
  },
});
