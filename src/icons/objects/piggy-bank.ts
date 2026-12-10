import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

// Distance from q to the closed outline through pts
function abstand(q: Pt, pts: readonly Pt[]): number {
  let d = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], l2 = ex * ex + ey * ey;
    const t = l2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * ex + (q[1] - a[1]) * ey) / l2)) : 0;
    d = Math.min(d, Math.hypot(q[0] - a[0] - ex * t, q[1] - a[1] - ey * t));
  }
  return d;
}

export const piggyBank = defineIcon({
  id: "piggy-bank", category: "objects",
  title: { de: "Sparschwein", en: "Piggy bank" },
  description: {
    de: "Ein Sparschwein von der Seite, nach rechts gewandt, mit Rüssel, Ohr, Beinen, Ringelschwanz und einem Schlitz für Münzen auf dem Rücken, auf Wunsch mit einer Münze darüber: für Sparen, Guthaben, Spenden und Taschengeld.",
    en: "A piggy bank seen from the side, facing right, with a snout, an ear, legs, a curly tail and a coin slot on its back, a coin above it if you like: for savings, balance, donations and pocket money.",
  },
  params: {
    plump: { type: "number", min: 0.6, max: 0.85, step: 0.05, default: 0.7, label: { de: "Fülle", en: "Plump" },
      describe: { de: "Höhe des Körpers im Verhältnis zu seiner Länge: 0,6 lang gestreckt, 0,7 üblich, 0,85 fast rund wie eine Kugel.", en: "Height of the body as a share of its length: 0.6 long and stretched, 0.7 usual, 0.85 almost round like a ball." } },
    legs: { type: "number", min: 0.08, max: 0.2, step: 0.02, default: 0.12, label: { de: "Beine", en: "Legs" },
      describe: { de: "Länge der Beine unter dem Bauch im Verhältnis zur Körperlänge: 0,08 kurze Stummel, 0,12 üblich, 0,2 lang wie bei einem stehenden Schwein.", en: "Length of the legs below the belly as a share of the body length: 0.08 short stubs, 0.12 usual, 0.2 long like a standing pig." } },
    ear: { type: "number", min: 0.25, max: 0.5, step: 0.05, default: 0.35, label: { de: "Ohr", en: "Ear" },
      describe: { de: "Länge des spitzen Ohrs auf dem Kopf im Verhältnis zur Körperhöhe: 0,25 klein, 0,35 üblich, 0,5 groß und aufgestellt.", en: "Length of the pointed ear on the head as a share of the body height: 0.25 small, 0.35 usual, 0.5 large and pricked up." } },
    coin: { type: "boolean", default: true, label: { de: "Münze", en: "Coin" },
      describe: { de: "Eine Münze über dem Schlitz, die gerade hineinfällt; ohne sie wird das Schwein größer gezeichnet.", en: "A coin above the slot, just dropping in; without it the pig is drawn larger." } },
    tail: { type: "boolean", default: true, label: { de: "Schwanz", en: "Tail" },
      describe: { de: "Ein kurzer geringelter Schwanz am Hinterteil; ohne ihn wirkt das Schwein schlichter.", en: "A short curly tail at the back; without it the pig looks plainer." } },
  },
  presets: {
    "piggy-bank": { label: { de: "Sparschwein", en: "Piggy bank" }, values: { coin: true } },
    savings: { label: { de: "Ersparnisse", en: "Savings" }, values: { plump: 0.8, legs: 0.08, coin: false, style: "filled" } },
    donation: { label: { de: "Spende", en: "Donation" }, values: { plump: 0.65, legs: 0.14, ear: 0.45, coin: true, style: "duotone" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, ink = inkRadius(pen);
    const schwein = (L: number): Part[] => {
      // Body: an ellipse around (12, 12), the snout to the right (+x), screen y down
      const a = L / 2, b = (p.plump * L) / 2, cx = 12, cy = 12, n = 36;
      const auf = (deg: number): Pt => [cx + a * Math.cos((deg * Math.PI) / 180), cy - b * Math.sin((deg * Math.PI) / 180)];
      const koerper: Pt[] = Array.from({ length: n }, (_, i) => auf((360 * i) / n));
      const breite = (y: number) => a * Math.sqrt(Math.max(0, 1 - ((y - cy) / b) ** 2));
      const teile: Part[] = [area(polygon(...koerper))];

      // Snout: a solid block in front, its root in the middle of the outline's stroke
      const sh = Math.max(0.36 * b, w + 1), sl = Math.max(0.12 * L, hw + 1.2), sy = cy + 0.08 * b;
      const ro = sy - sh / 2, ru = sy + sh / 2, xr = cx + a + sl;
      teile.push(dot(polygon([cx + breite(ro), ro], [xr, ro], [xr, ru], [cx + breite(ru), ru], [cx + breite(sy), sy])));

      // Ear: a solid triangle on the head, its base on the outline, the tip up and slightly forward
      const e1 = auf(42), e2 = auf(80), el = Math.max(p.ear * 2 * b, w + 2);
      const mitte: Pt = auf(61), richtung = ((61 - 6) * Math.PI) / 180;
      const spitze: Pt = [mitte[0] + el * Math.cos(richtung), mitte[1] - el * Math.sin(richtung)];
      teile.push(dot(polygon(e1, spitze, e2)));

      // Legs: one solid block at the front and one at the back, their tops in the outline's stroke
      const lw = Math.max(0.13 * L, w + 0.5), lh = Math.max(p.legs * L, hw + 1), unten = cy + b + lh;
      for (const s of [-1, 1]) {
        const xm = cx + s * 0.5 * a, x0 = xm - lw / 2, x1 = xm + lw / 2;
        // The top follows the belly's curve inside its stroke: a straight top leaves specks of paper where they meet
        const oben = Array.from({ length: 7 }, (_, i): Pt => { const x = x0 + (lw * i) / 6; return [x, cy + b * Math.sqrt(1 - ((x - cx) / a) ** 2) - 0.3 * hw]; });
        teile.push(dot(polygon(...oben, [x1, unten], [x0, unten])));
      }

      // Tail: a short stroke out of the back that curls up
      if (p.tail) {
        const t0 = auf(165), tl = Math.max(0.08 * L, w + 0.8);
        teile.push(stroke(line(t0, [t0[0] - tl, t0[1] - 0.15 * tl], [t0[0] - 1.25 * tl, t0[1] - 0.85 * tl])));
      }

      // Coin slot: a short line on the back, its caps (square ones reach further) clear of the outline
      const ys = cy - b + w + CLEAR + 0.6, xs0 = cx - 0.35 * a, xs1 = cx + 0.15 * a;
      const frei = (x: number) => abstand([x, ys], koerper) - hw - ink >= CLEAR;
      let k0 = xs0, k1 = xs1;
      while (k0 < k1 && !frei(k0)) k0 += 0.1;
      while (k1 > k0 && !frei(k1)) k1 -= 0.1;
      const schlitz = k1 - k0 >= 1;
      if (schlitz) teile.push(detail(line([k0, ys], [k1, ys])));

      // Eye: a solid dot in the head, the first place from the upper front with clear room to the outline and slot
      const re = Math.max(0.55, 0.05 * L);
      suche: for (const fy of [0.3, 0.2, 0.1, 0]) for (const fx of [0.5, 0.45, 0.4, 0.55, 0.35]) {
        const ec: Pt = [cx + fx * a, cy - fy * b];
        const zumSchlitz = schlitz ? Math.hypot(ec[0] - Math.min(Math.max(ec[0], k0), k1), ec[1] - ys) : Infinity;
        if (abstand(ec, koerper) - hw - re >= CLEAR && zumSchlitz - ink - re >= CLEAR) { teile.push(detail(circle(ec, re), true)); break suche; }
      }

      // Coin: a solid disc above the slot, clear of the back
      if (p.coin) {
        const rc = Math.max(0.16 * L, hw + 1), xc = (xs0 + xs1) / 2;
        teile.push(dot(circle([xc, cy - b - hw - CLEAR - rc], rc)));
      }
      return teile;
    };
    return largest(8, 22, pen, schwein);
  },
});
