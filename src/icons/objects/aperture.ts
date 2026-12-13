import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, hole, type Part } from "../define";
import { largest } from "../shared";

export const aperture = defineIcon({
  id: "aperture", category: "objects",
  title: { de: "Blende", en: "Aperture" },
  description: {
    de: "Die Blende eines Objektivs für Kamera, Foto und Belichtung: ein runder Ring mit Lamellen, die in der Mitte eine eckige Öffnung lassen.",
    en: "The aperture of a lens for camera, photo and exposure: a round ring with blades that leave an angular opening in the middle.",
  },
  params: {
    blades: { type: "integer", min: 5, max: 9, default: 6, label: { de: "Lamellen", en: "Blades" },
      describe: { de: "Zahl der Lamellen und Ecken der Öffnung: 5 bei einfachen Objektiven, 6 üblich, 9 bei teuren Objektiven mit fast runder Öffnung.", en: "Number of blades and corners of the opening: 5 on simple lenses, 6 usual, 9 on expensive lenses with an almost round opening." } },
    opening: { type: "number", min: 0.25, max: 0.55, step: 0.05, default: 0.4, label: { de: "Öffnung", en: "Opening" },
      describe: { de: "Größe der Öffnung im Verhältnis zum Ring: 0,25 weit abgeblendet, 0,4 üblich, 0,55 weit offen.", en: "Size of the opening relative to the ring: 0.25 stopped down far, 0.4 usual, 0.55 wide open." } },
    spin: { type: "choice", options: ["clockwise", "anticlockwise"], default: "clockwise", label: { de: "Drehsinn", en: "Spin" },
      labels: { clockwise: { de: "Im Uhrzeigersinn", en: "Clockwise" }, anticlockwise: { de: "Gegen den Uhrzeigersinn", en: "Anticlockwise" } },
      describe: { de: "In welche Richtung die Lamellen von der Öffnung zum Rand laufen: im Uhrzeigersinn wie bei den meisten Zeichen, gegen den Uhrzeigersinn gespiegelt.", en: "Which way the blades run from the opening to the rim: clockwise like most symbols, anticlockwise mirrored." } },
  },
  presets: {
    lens: { label: { de: "Objektiv", en: "Lens" }, values: { blades: 6, opening: 0.4 } },
    iris: { label: { de: "Irisblende", en: "Iris" }, values: { blades: 9, opening: 0.5 } },
    stopped: { label: { de: "Abgeblendet", en: "Stopped down" }, values: { blades: 5, opening: 0.3, spin: "anticlockwise" } },
  },
  build(p, pen) {
    const n = p.blades, r = p.spin === "clockwise" ? 1 : -1;
    const blende = (R: number): Part[] => {
      const c: Pt = [12, 12], hw = pen.width / 2, th = (2 * Math.PI) / n;
      // The opening stays at least one unit clear inside its outline; filled cuts stop short of the rim, so the ring stays whole
      const rho = Math.max(p.opening * R, (hw + 1) / Math.cos(Math.PI / n)), rand = p.style === "filled" ? R - 1.3 : R;
      // Filled: the cuts start off the corner, so the ink beside them stays at least one unit wide
      const s0 = p.style === "filled" ? Math.max(hw + 1.2, (hw + 1) / Math.sin(th)) + (pen.corners === "sharp" ? hw * 0.5 : 0) : 0;
      // The opening: a regular polygon with one corner at the top
      const ecken: Pt[] = [];
      for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n; ecken.push([c[0] + rho * Math.sin(a), c[1] - rho * Math.cos(a)]); }
      const teile: Part[] = [area(circle(c, R)), hole(polygon(...ecken))];
      // Each blade edge continues one side of the opening past its corner and runs out to the rim
      for (let i = 0; i < n; i++) {
        const v = ecken[i], u = ecken[(i + n - r) % n], l = Math.hypot(v[0] - u[0], v[1] - u[1]);
        const d: Pt = [(v[0] - u[0]) / l, (v[1] - u[1]) / l];
        // Where the straight edge meets the rim
        const b = (v[0] - c[0]) * d[0] + (v[1] - c[1]) * d[1], q = (v[0] - c[0]) ** 2 + (v[1] - c[1]) ** 2 - rand * rand;
        const s = -b + Math.sqrt(b * b - q), e0: Pt = [v[0] + s * d[0], v[1] + s * d[1]];
        const a: Pt = [v[0] + d[0] * s0, v[1] + d[1] * s0];
        teile.push(detail(line(a, e0)));
        if (p.style !== "filled") {
          // Fill the sharp corner between the blade edge and the rim (on the side where the rim runs back towards the blade)
          const a0 = Math.atan2(e0[0] - c[0], -(e0[1] - c[1])), tg: Pt = [Math.cos(a0), Math.sin(a0)], sg = tg[0] * d[0] + tg[1] * d[1] < 0 ? 1 : -1;
          const phi = Math.acos(Math.min(1, Math.abs(tg[0] * d[0] + tg[1] * d[1]))), fr = Math.min(s * 0.9, (pen.width + 1.5) / (2 * Math.sin(phi / 2)));
          const a1 = a0 + sg * (fr / R), r1: Pt = [c[0] + R * Math.sin(a1), c[1] - R * Math.cos(a1)], am = (a0 + a1) / 2, rm: Pt = [c[0] + R * Math.sin(am), c[1] - R * Math.cos(am)];
          teile.push(dot(polygon(e0, [e0[0] - d[0] * fr, e0[1] - d[1] * fr], r1, rm)));
          // Fill the sharp wedge between the blade edge and the next side of the opening until it is wide enough to stay open
          const w = ecken[(i + n + r) % n], wl = Math.hypot(w[0] - v[0], w[1] - v[1]), f = Math.min(s * 0.9, (pen.width + 1.5) / (2 * Math.sin(th / 2)));
          teile.push(dot(polygon(v, [v[0] + d[0] * f, v[1] + d[1] * f], [v[0] + ((w[0] - v[0]) / wl) * f, v[1] + ((w[1] - v[1]) / wl) * f])));
        }
      }
      return teile;
    };
    return largest(6, 11, pen, blende);
  },
});
