import { circle, line, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const microscopeIcon = defineIcon({
  id: "microscope-icon", category: "objects",
  title: { de: "Mikroskop", en: "Microscope" },
  description: {
    de: "Ein Mikroskop von der Seite, für Wissenschaft, Biologie, Labor, Forschung, Untersuchen und Analyse: ein schräges oder senkrechtes Rohr mit Okular und Objektiv über dem Objekttisch, ein Bügel zur Säule, ein Fuß, darunter ein Spiegel oder eine Lampe.",
    en: "A microscope from the side, for science, biology, the lab, research, inspection and analysis: a slanted or upright tube with eyepiece and objective over the stage, an arm to the pillar, a foot, and a mirror or a lamp below.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 30, step: 5, default: 20, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie weit das Rohr nach hinten zum Bügel geneigt ist, in Grad gegen die Senkrechte: 0 senkrecht wie ein Schulmikroskop, 20 üblich, 30 stark geneigt wie ein altes Mikroskop.", en: "How far the tube leans back towards the arm, in degrees from upright: 0 upright like a school microscope, 20 usual, 30 strongly slanted like an old microscope." } },
    arm: { type: "choice", options: ["curved", "straight"], default: "curved", label: { de: "Bügel", en: "Arm" },
      labels: { curved: { de: "Gebogen", en: "Curved" }, straight: { de: "Gerade", en: "Straight" } },
      describe: { de: "Der Bügel von der Säule zum Rohr: gebogen wie bei einem klassischen Mikroskop, oder gerade mit einem Knick wie bei einem modernen.", en: "The arm from the pillar to the tube: curved like a classic microscope, or straight with a bend like a modern one." } },
    foot: { type: "choice", options: ["plate", "line"], default: "plate", label: { de: "Fuß", en: "Foot" },
      labels: { plate: { de: "Platte", en: "Plate" }, line: { de: "Strich", en: "Line" } },
      describe: { de: "Der Fuß: eine schwere, gefüllte Platte, oder ein einfacher Strich als Boden für ein schlankes Zeichen.", en: "The foot: a heavy, solid plate, or a plain line as the ground for a slim sign." } },
    light: { type: "choice", options: ["mirror", "lamp", "none"], default: "none", label: { de: "Licht", en: "Light" },
      labels: { mirror: { de: "Spiegel", en: "Mirror" }, lamp: { de: "Lampe", en: "Lamp" }, none: { de: "Ohne", en: "None" } },
      describe: { de: "Was unter dem Objekttisch das Licht gibt: ein schräger Spiegel wie bei alten Mikroskopen, eine runde Lampe wie bei heutigen, oder nichts.", en: "What gives the light under the stage: a slanted mirror as on old microscopes, a round lamp as on today's, or nothing." } },
  },
  presets: {
    classic: { label: { de: "Klassisch", en: "Classic" }, values: { tilt: 30, light: "mirror" } },
    school: { label: { de: "Schule", en: "School" }, values: { tilt: 0, arm: "straight", light: "lamp" } },
    simple: { label: { de: "Einfach", en: "Simple" }, values: { foot: "line", tilt: 15 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, w = pen.width, ink = inkRadius(pen);
    const t = (p.tilt * Math.PI) / 180, u: Pt = [-Math.sin(t), -Math.cos(t)], n: Pt = [Math.cos(t), -Math.sin(t)];
    const at = (q: Pt, d: number, e = 0): Pt => [q[0] + u[0] * d + n[0] * e, q[1] + u[1] * d + n[1] * e];
    const mikroskop = (s: number): Part[] => {
      const teile: Part[] = [];
      // The foot: a solid plate or a line, its top ink at y = top
      const plate = p.foot === "plate", fh = plate ? Math.max(0.12 * s, w) : 0;
      const top = plate ? s - fh : s - w, sockel = plate ? s - fh / 2 : s - hw;
      // Room under the stage for the light, with clear paper above and below it
      const m = 0.15 * s, lr = Math.max(0.1 * s, hw + 0.4);
      const licht = p.light === "mirror" ? 2 * m * Math.sin(Math.PI / 9) + w * (Math.cos(Math.PI / 9) + Math.sin(Math.PI / 9)) : p.light === "lamp" ? 2 * lr : 0;
      const ys = top - Math.max(0.16 * s, licht + 2 * CLEAR) - hw;
      // The objective's tip clear above the stage, the tube up and back from it
      const xo = 0.1 * s, O: Pt = [xo, ys - hw - CLEAR - ink];
      const lo = Math.max(0.1 * s, 1), L = Math.max(0.42 * s, w + CLEAR + 1), r = Math.max(0.12 * s, (w + CLEAR + 1) / 2);
      const T0 = at(O, lo), T1 = at(O, lo + L);
      teile.push(area(polygon(at(T0, 0, -r), at(T1, 0, -r), at(T1, 0, r), at(T0, 0, r))));
      teile.push(stroke(line(T1, at(T1, lo))));
      teile.push(stroke(line(O, T0)));
      // The arm meets the back of the tube low, well clear of the eyepiece; the pillar stands a little behind it
      const A = at(T0, 0.3 * L, -r - hw), xa = Math.min(A[0] - 0.24 * s, xo - 0.4 * s);
      // Both arms reach the tube square to its side (a slanted arrival would leave a sliver of paper in the corner);
      // the knee sits above the pillar
      const P: Pt = [xa, ys - 0.08 * s], c: Pt = [xa, A[1] + (A[0] - xa) * Math.tan(t)];
      if (p.arm === "curved") {
        const k = 8;
        const bogen = Array.from({ length: k + 1 }, (_, i): Pt => { const v = i / k; return [(1 - v) ** 2 * P[0] + 2 * v * (1 - v) * c[0] + v * v * A[0], (1 - v) ** 2 * P[1] + 2 * v * (1 - v) * c[1] + v * v * A[1]]; });
        teile.push(stroke(line([xa, sockel], ...bogen)));
      } else teile.push(stroke(line([xa, sockel], c, A)));
      // The stage runs from the pillar to well past the objective
      teile.push(stroke(line([xa, ys], [xo + 0.4 * s, ys])));
      // The foot reaches from behind the pillar to under the stage's end
      const f0 = xa - 0.22 * s, f1 = xo + 0.4 * s;
      teile.push(plate ? dot(rect(f0, s - fh, f1 - f0, fh)) : stroke(line([f0, s - hw], [f1, s - hw])));
      // The light under the objective, midway between stage and foot
      const ym = (ys + hw + top) / 2;
      if (p.light === "mirror") teile.push(stroke(line([xo - m * Math.cos(Math.PI / 9), ym + m * Math.sin(Math.PI / 9)], [xo + m * Math.cos(Math.PI / 9), ym - m * Math.sin(Math.PI / 9)])));
      if (p.light === "lamp") teile.push(dot(circle([xo, ym], lr)));
      return teile;
    };
    return largest(4, 30, pen, mikroskop);
  },
});
