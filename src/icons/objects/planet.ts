import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, gap, stroke, type Part } from "../define";
import { centre, CLEAR, fits, inkRadius, turn } from "../shared";

// The distance from q to the polyline through pts
function abstand(q: Pt, pts: readonly Pt[]): number {
  let d = Infinity;
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], l2 = ex * ex + ey * ey;
    const t = l2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * ex + (q[1] - a[1]) * ey) / l2)) : 0;
    d = Math.min(d, Math.hypot(q[0] - a[0] - ex * t, q[1] - a[1] - ey * t));
  }
  return d;
}

export const planet = defineIcon({
  id: "planet", category: "objects",
  title: { de: "Planet", en: "Planet" },
  description: {
    de: "Ein Planet mit schräg gestelltem Ring, der vorn über die Kugel läuft und hinten hinter ihr verschwindet, wahlweise mit Monden: für Weltraum, Astronomie, Wissenschaft und Spiele.",
    en: "A planet with a tilted ring that runs across the globe in front and disappears behind it at the back, optionally with moons: for space, astronomy, science and games.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 40, step: 5, default: 20, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie schräg der Ring steht, rechts nach oben: 0° waagrecht, 20° üblich, 40° steil.", en: "How far the ring is tilted, right end up: 0° level, 20° usual, 40° steep." } },
    span: { type: "number", min: 1.5, max: 2, step: 0.1, default: 1.6, label: { de: "Ringweite", en: "Ring span" },
      describe: { de: "Halbe Breite des Rings im Verhältnis zum Halbmesser des Planeten: 1,5 eng anliegend, 1,6 üblich, 2 weit ausladend wie beim Saturn.", en: "Half the width of the ring as a share of the planet's radius: 1.5 close, 1.6 usual, 2 wide like Saturn's." } },
    open: { type: "number", min: 0.15, max: 0.4, step: 0.05, default: 0.25, label: { de: "Öffnung", en: "Opening" },
      describe: { de: "Wie weit man von oben auf den Ring sieht, als Höhe im Verhältnis zur Breite: 0,15 fast von der Kante, 0,25 üblich, 0,4 weit geöffnet.", en: "How much of the ring is seen from above, as its height relative to its width: 0.15 nearly edge-on, 0.25 usual, 0.4 wide open." } },
    moons: { type: "number", min: 0, max: 2, step: 1, default: 1, label: { de: "Monde", en: "Moons" },
      describe: { de: "Anzahl kleiner Monde neben dem Planeten: 0 schlicht, 1 oben links, 2 dazu einer unten rechts; fehlt der Platz, bleiben sie weg.", en: "Number of small moons beside the planet: 0 plain, 1 at the top left, 2 adds one at the bottom right; left out when there is no room." } },
  },
  presets: {
    saturn: { label: { de: "Saturn", en: "Saturn" }, values: { tilt: 15, span: 1.9, open: 0.2, moons: 0 } },
    "space-game": { label: { de: "Weltraumspiel", en: "Space game" }, values: { tilt: 25, span: 1.5, open: 0.3, moons: 2, style: "filled" } },
    "edge-on": { label: { de: "Von der Kante", en: "Edge-on" }, values: { tilt: 10, open: 0.15, moons: 0 } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, ink = inkRadius(pen);
    const zeichnung = (R: number, monde: number): Part[] => {
      const c: Pt = [12, 12], A = p.span * R, B = p.open * A, n = 192;
      // Built level around the origin (y down, the front half of the ring below), then turned right end up about c
      const auf = (pts: readonly Pt[]): Pt[] => turn(pts.map(([x, y]): Pt => [c[0] + x, c[1] + y]), -p.tilt, c);
      const ellipse = (t: number): Pt => [A * Math.cos(t), B * Math.sin(t)];
      // The visible ring as one line: from where it comes out from behind the globe on the right, round the front, to
      // its left end. The back half shows only on the right, farther than D from the centre and more than w + 2 from
      // the front half (no thin paper inside the turn at the ends of a flat ring).
      const D = R + hw + ink + CLEAR, ring: Pt[] = [];
      const vorn = Array.from({ length: n + 1 }, (_, i) => ellipse((Math.PI * i) / n));
      for (let i = 0; i <= 1.5 * n; i++) {
        const t = -Math.PI / 2 + (2 * Math.PI * i) / (2 * n), q = ellipse(t);
        if (q[1] >= 0 || (Math.hypot(q[0], q[1]) >= D && abstand(q, vorn) >= w + 2)) ring.push(q);
      }
      // The bowl of the globe under the ring, below a line kept e under the ring's centre line, out to radius r
      const e = hw + CLEAR;
      const schale = (r: number): Pt[] => {
        const rand: Pt[] = [];
        for (let i = 0; i <= n; i++) {
          const t = (Math.PI * i) / n, [x, y] = ellipse(t), nx = Math.cos(t) / A, ny = Math.sin(t) / B, l = Math.hypot(nx, ny);
          const o: Pt = [x + (e * nx) / l, y + (e * ny) / l];
          if (Math.hypot(o[0], o[1]) < r) rand.push(o);
        }
        if (rand.length < 2) return [];
        // rand runs from right to left; the circle (radius R + hw, the outline's outer edge) closes it under the bottom
        const links = Math.atan2(rand[rand.length - 1][1], rand[rand.length - 1][0]), rechts = Math.atan2(rand[0][1], rand[0][0]);
        const ziel = rechts > links ? rechts - 2 * Math.PI : rechts, rr = Math.max(r, R + hw);
        return [...rand, ...Array.from({ length: 49 }, (_, i): Pt => { const t = links + ((ziel - links) * i) / 48; return [rr * Math.cos(t), rr * Math.sin(t)]; })];
      };
      const linie = auf(ring), teile: Part[] = [area(circle(c, R))];
      // The front of the ring crosses the globe: a clear margin cut into it along the ring
      const nah = ring.filter((q) => q[1] >= 0 && Math.hypot(q[0], q[1]) < R + w + CLEAR);
      if (nah.length > 1) teile.push(gap(line(...auf(nah)), CLEAR));
      // The outline under the cut goes; deep enough, the bowl comes back solid, its tips cut blunt 0.9 inside the edge
      const weg = schale(R + hw + 0.5), voll = schale(R + hw - 0.9);
      if (weg.length) teile.push(gap(polygon(...auf(weg)), 0, true));
      if (voll.length && R + hw - B - e >= 2) teile.push(dot(polygon(...auf(voll))));
      teile.push(stroke(line(...linie)));
      // Moons: solid dots in the free corners, kept clear of the ring and the globe; each stays only where it fits
      const rm = Math.max(0.2 * R, hw + 0.5), aus = R + w + CLEAR + rm;
      for (const deg of [-115 - p.tilt, 65 - p.tilt].slice(0, monde)) {
        const a = (deg * Math.PI) / 180, m: Pt = [c[0] + aus * Math.cos(a), c[1] + aus * Math.sin(a)];
        const mond = dot(circle(m, rm));
        if (abstand(m, linie) >= rm + hw + ink + CLEAR && fits([...teile, mond], pen)) teile.push(mond);
      }
      return teile;
    };
    // The largest planet whose ring fits the grid; for its moons it shrinks by up to a fifth, then a moon without room stays out
    const groesste = (lo: number, hi: number, ok: (R: number) => boolean): number => {
      if (ok(hi)) return hi;
      for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; }
      return lo;
    };
    const R0 = groesste(3, 9, (R) => fits(zeichnung(R, 0), pen));
    const R = groesste(0.8 * R0, R0, (R) => zeichnung(R, p.moons).length === zeichnung(R, 0).length + p.moons);
    return centre(zeichnung(R, p.moons), pen);
  },
});
