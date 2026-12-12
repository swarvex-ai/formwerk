import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest, solidTip } from "../shared";

// The point of the closed outline through pts nearest to q
function naechster(q: Pt, pts: readonly Pt[]): Pt {
  let d = Infinity, best: Pt = pts[0];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], l2 = ex * ex + ey * ey;
    const t = l2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * ex + (q[1] - a[1]) * ey) / l2)) : 0;
    const r: Pt = [a[0] + ex * t, a[1] + ey * t], dr = Math.hypot(q[0] - r[0], q[1] - r[1]);
    if (dr < d) { d = dr; best = r; }
  }
  return best;
}
const abstand = (q: Pt, pts: readonly Pt[]) => { const r = naechster(q, pts); return Math.hypot(q[0] - r[0], q[1] - r[1]); };

// How far a ray from p along (dx, dy) runs inside the ellipse around c with half axes a and b (p lies inside)
function austritt(p: Pt, dx: number, dy: number, c: Pt, a: number, b: number): number {
  const ux = (p[0] - c[0]) / a, uy = (p[1] - c[1]) / b, vx = dx / a, vy = dy / b;
  const A = vx * vx + vy * vy, B = 2 * (ux * vx + uy * vy), C = ux * ux + uy * uy - 1;
  return (-B + Math.sqrt(Math.max(0, B * B - 4 * A * C))) / (2 * A);
}

export const elephantIcon = defineIcon({
  id: "elephant-icon", category: "objects",
  title: { de: "Elefant", en: "Elephant" },
  description: {
    de: "Ein Elefant von der Seite, nach rechts gewandt, mit großem Ohr, Rüssel, dicken Beinen und kurzem Schwanz: für Zoos, Tiere, Afrika, Gedächtnis und Kinder.",
    en: "An elephant seen from the side, facing right, with a large ear, a trunk, thick legs and a short tail: for zoos, animals, Africa, memory and children.",
  },
  params: {
    plump: { type: "number", min: 0.6, max: 0.8, step: 0.05, default: 0.65, label: { de: "Fülle", en: "Plump" },
      describe: { de: "Höhe des Körpers im Verhältnis zu seiner Länge: 0,6 lang gestreckt, 0,65 üblich, 0,8 rund wie ein Elefantenkalb.", en: "Height of the body as a share of its length: 0.6 long and stretched, 0.65 usual, 0.8 round like a young calf." } },
    legs: { type: "number", min: 0.1, max: 0.25, step: 0.05, default: 0.15, label: { de: "Beine", en: "Legs" },
      describe: { de: "Länge der Beine unter dem Bauch im Verhältnis zur Körperlänge: 0,1 kurze Stämme, 0,15 üblich, 0,25 hoch wie ein großer Bulle.", en: "Length of the legs below the belly as a share of the body length: 0.1 short stumps, 0.15 usual, 0.25 tall like a big bull." } },
    ear: { type: "number", min: 0.4, max: 0.8, step: 0.1, default: 0.6, label: { de: "Ohr", en: "Ear" },
      describe: { de: "Größe des Ohrs am Kopf im Verhältnis zur Körperhöhe: 0,4 klein wie beim Asiatischen Elefanten, 0,6 üblich, 0,8 groß wie beim Afrikanischen.", en: "Size of the ear on the head as a share of the body height: 0.4 small like an Asian elephant, 0.6 usual, 0.8 large like an African one." } },
    trunk: { type: "choice", options: ["hanging", "curled", "raised"], default: "hanging", label: { de: "Rüssel", en: "Trunk" },
      labels: { hanging: { de: "Hängend", en: "Hanging" }, curled: { de: "Eingerollt", en: "Curled" }, raised: { de: "Erhoben", en: "Raised" } },
      describe: { de: "Hängend: der Rüssel hängt fast bis zum Boden. Eingerollt: seine Spitze rollt sich nach vorn ein. Erhoben: er ist nach oben gereckt wie beim Trompeten.", en: "Hanging: the trunk hangs almost to the ground. Curled: its tip curls forward. Raised: it is lifted up as if trumpeting." } },
    tail: { type: "boolean", default: true, label: { de: "Schwanz", en: "Tail" },
      describe: { de: "Ein kurzer, abgeknickt hängender Schwanz am Hinterteil; ohne ihn wirkt der Elefant schlichter.", en: "A short tail hanging bent from the back; without it the elephant looks plainer." } },
  },
  presets: {
    elephant: { label: { de: "Elefant", en: "Elephant" }, values: { trunk: "hanging" } },
    trumpeting: { label: { de: "Trompetend", en: "Trumpeting" }, values: { trunk: "raised", ear: 0.8, legs: 0.2 } },
    calf: { label: { de: "Kalb", en: "Calf" }, values: { plump: 0.8, legs: 0.1, ear: 0.5, trunk: "curled", style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, ink = inkRadius(pen);
    const elefant = (L: number): Part[] => {
      // Body: an ellipse around (cx, cy), the head a circle at its upper front; screen y down, facing +x
      const a = L / 2, b = (p.plump * L) / 2, cx = 12 - 0.1 * L, cy = 12;
      const rh = 0.8 * b, hc: Pt = [cx + 0.6 * a, cy - 0.35 * b];
      // The outline of both together, seen from a point inside both
      const m: Pt = [cx + 0.45 * a, cy - 0.2 * b], n = 48;
      const umriss: Pt[] = Array.from({ length: n }, (_, i) => {
        const t = (2 * Math.PI * i) / n, dx = Math.cos(t), dy = -Math.sin(t);
        const r = Math.max(austritt(m, dx, dy, [cx, cy], a, b), austritt(m, dx, dy, hc, rh, rh));
        return [m[0] + r * dx, m[1] + r * dy];
      });
      const teile: Part[] = [area(polygon(...umriss))];

      // Legs: their width, length and the floor line
      const lw = Math.max(0.17 * L, w + 0.8), lh = Math.max(p.legs * L, hw + 1), unten = cy + b + lh;

      // Trunk: a solid band that tapers from the head's front, along a centre line
      const d0 = Math.max(0.3 * rh, w + 0.6), d1 = Math.max(0.6 * d0, w);
      const mitte: Pt[] = [];
      const wurzel = (deg: number): Pt => [hc[0] + (rh - hw) * Math.cos((deg * Math.PI) / 180), hc[1] + (rh - hw) * Math.sin((deg * Math.PI) / 180)];
      const haengt = p.trunk !== "raised";
      if (!haengt) {
        // Forward out of the face, then bending up
        const r0 = wurzel(10), rr = 1.0 * rh, c: Pt = [r0[0], r0[1] - rr];
        for (let i = 0; i <= 10; i++) { const t = Math.PI / 2 - (i / 10) * 0.5 * Math.PI; mitte.push([c[0] + rr * Math.cos(t), c[1] + rr * Math.sin(t)]); }
      } else {
        // Down from the face, nearly to the ground; curled turns the tip forward and up
        const r0 = wurzel(20), tiefe = unten - r0[1] - (p.trunk === "curled" ? 0.15 * L : 0.06 * L);
        for (let i = 0; i <= 8; i++) { const t = i / 8; mitte.push([r0[0] + 0.12 * rh * Math.sin(Math.PI * t), r0[1] + tiefe * t]); }
        if (p.trunk === "curled") {
          const rc = Math.max(0.09 * L, (d0 + CLEAR + 0.4) / 2), e = mitte[mitte.length - 1], c: Pt = [e[0] + rc, e[1]];
          for (let i = 1; i <= 6; i++) { const t = Math.PI - (i / 6) * 1.1 * Math.PI; mitte.push([c[0] + rc * Math.cos(t), c[1] + rc * Math.sin(t)]); }
        }
      }
      const links: Pt[] = [], rechts: Pt[] = [];
      mitte.forEach((q, i) => {
        const v = mitte[Math.min(i + 1, mitte.length - 1)], u = mitte[Math.max(i - 1, 0)];
        const tx = v[0] - u[0], ty = v[1] - u[1], tl = Math.hypot(tx, ty), h = (d0 + (d1 - d0) * (i / (mitte.length - 1))) / 2;
        links.push([q[0] - (ty / tl) * h, q[1] + (tx / tl) * h]); rechts.push([q[0] + (ty / tl) * h, q[1] - (tx / tl) * h]);
      });
      const ruessel = [...links, ...[...rechts].reverse()];
      teile.push(dot(polygon(...ruessel)));

      // Jaw: a hanging trunk meets the outline at a sharp angle; the narrow paper between them is solid
      let vorderbein = cx + 0.5 * a;
      if (haengt) {
        const kante = links.slice(0, 9), bis = kante[8][1];
        const hinten = (y: number) => { for (let i = 1; i < kante.length; i++) if (kante[i][1] >= y) { const [p0, p1] = [kante[i - 1], kante[i]], t = (y - p0[1]) / (p1[1] - p0[1] || 1); return p0[0] + t * (p1[0] - p0[0]); } return kante[kante.length - 1][0]; };
        const kinn: Pt[] = [], koerper: Pt[] = [];
        for (let y = kante[0][1]; y <= bis; y += 0.25) {
          const q: Pt = [hinten(y), y];
          if (abstand(q, umriss) - hw >= CLEAR) break;
          kinn.push([q[0] + 0.05, y]); koerper.unshift(naechster(q, umriss));
        }
        // Neighbouring outline points can coincide, and a repeated point breaks a sharp corner
        const rand = [...kinn, ...koerper].filter((q, i, l) => i === 0 || Math.hypot(q[0] - l[i - 1][0], q[1] - l[i - 1][1]) > 0.05);
        if (kinn.length > 1 && rand.length > 2) teile.push(dot(polygon(...rand)));
        // The front leg keeps clear of the trunk
        let rueckseite = Infinity;
        for (let y = cy + 0.3 * b; y <= Math.min(bis, unten); y += 0.25) rueckseite = Math.min(rueckseite, hinten(y));
        vorderbein = Math.min(vorderbein, rueckseite - CLEAR - 0.6 - lw / 2);
      }

      // Legs: one solid pillar at the front and one at the back, their tops in the outline's stroke
      for (const xm of [vorderbein, cx - 0.5 * a]) {
        const x0 = xm - lw / 2, x1 = xm + lw / 2;
        const oben = Array.from({ length: 7 }, (_, i): Pt => { const x = x0 + (lw * i) / 6; return [x, cy + b * Math.sqrt(Math.max(0, 1 - ((x - cx) / a) ** 2)) - 0.3 * hw]; });
        teile.push(dot(polygon(...oben, [x1, unten], [x0, unten])));
      }

      // Ear: a C behind the head; from its top end it runs back, bulges over the shoulder and turns forward to its lobe.
      // It starts far enough behind the face to leave room for the eye
      const ex = Math.min(hc[0] - 0.8 * rh, hc[0] + rh - 2 * (w + 0.9 + 0.55)), ew = p.ear * 1.2 * b, t0 = 0.1 * Math.PI;
      // The top end moves down from the outline until it is clear of it; the curve then shrinks towards that end until
      // every point keeps clear of the outline
      const frei = hw + ink + CLEAR, xs = ex - ew * Math.sin(t0);
      let oy = Math.min(cy - b * Math.sqrt(Math.max(0, 1 - ((xs - cx) / a) ** 2)), hc[1] - Math.sqrt(Math.max(0, rh * rh - (xs - hc[0]) ** 2)));
      while (abstand([xs, oy], umriss) < frei + 0.05 && oy < cy) oy += 0.1;
      const boden = cy + b * Math.sqrt(Math.max(0, 1 - ((ex - cx) / a) ** 2)) - frei;
      const eh = Math.min(p.ear * 2.2 * b, (2 * (boden - oy)) / (1 + Math.cos(t0)));
      const bogen = (k: number): Pt[] => Array.from({ length: 13 }, (_, i): Pt => {
        const t = t0 + (i / 12) * (Math.PI - t0);
        return [xs - k * ew * (Math.sin(t) - Math.sin(t0)), oy + (k * eh * (Math.cos(t0) - Math.cos(t))) / 2];
      });
      let k = 1;
      while (k > 0.4 && Math.min(...bogen(k).map((q) => abstand(q, umriss))) < frei + 0.05) k -= 0.05;
      const ohr = bogen(k);
      if (Math.min(...ohr.map((q) => abstand(q, umriss))) >= frei) teile.push(detail(line(...ohr)));

      // Eye: a solid dot between the ear and the face, where the room to them, the outline and the trunk is largest
      let auge: [Pt, number] = [[0, 0], 0];
      for (let fy = -0.2; fy <= 0.36; fy += 0.04) for (let fx = -0.2; fx <= 0.21; fx += 0.05) {
        const ec: Pt = [(ex + hc[0] + rh) / 2 + fx * rh, hc[1] + fy * rh];
        const re = Math.min(Math.max(0.55, 0.045 * L), ec[0] - ex - w - 0.9, abstand(ec, umriss) - hw - 1.05, abstand(ec, ruessel) - 1.05);
        if (re > auge[1] + 0.01) auge = [ec, re];
      }
      if (auge[1] >= 0.5) teile.push(detail(circle(...auge), true));

      // Tail: a short stroke out of the back, hanging down and away from the body; its cap reaches no further inside than the outline
      if (p.tail) {
        const s0: Pt = [cx - a + hw - ink, cy], tl = Math.max(0.14 * L, w + 1);
        const knick: Pt = [s0[0] - 0.5 * tl, s0[1] + 0.45 * tl];
        teile.push(stroke(line(s0, knick, [s0[0] - 0.75 * tl, s0[1] + tl])));
        // The narrow paper between the tail and the body below it is solid
        const unterhalb: Pt = [cx - a * Math.cos(0.7), cy + b * Math.sin(0.7)];
        teile.push(dot(solidTip(knick, [cx - a, cy], unterhalb, pen)));
      }
      return teile;
    };
    return largest(8, 22, pen, elefant);
  },
});
