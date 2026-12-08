import { circle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest } from "../shared";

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

// Finger holes as angles around the ball's centre (degrees, clockwise from +x, screen y down): an arc along the upper
// right of the ball, so they never read as two eyes and a mouth
const LOECHER: Record<string, number[]> = { "0": [], "2": [-115, -45], "3": [-120, -50, 20] };

export const bowlingIcon = defineIcon({
  id: "bowling-icon", category: "objects",
  title: { de: "Bowling", en: "Bowling" },
  description: {
    de: "Ein Bowlingkegel mit einer Kugel daneben, die Kugel mit Fingerlöchern: für Bowling, Kegeln, Freizeit, Sportangebote und Punktestände.",
    en: "A bowling pin with a ball beside it, the ball with finger holes: for bowling, skittles, leisure, sports offers and scores.",
  },
  params: {
    belly: { type: "number", min: 0.32, max: 0.44, step: 0.02, default: 0.38, label: { de: "Bauch", en: "Belly" },
      describe: { de: "Breite des Kegels an seiner dicksten Stelle im Verhältnis zu seiner Höhe: 0,32 schlank wie ein Candlepin, 0,38 üblich, 0,44 gedrungen wie ein Duckpin.", en: "Width of the pin at its widest point as a share of its height: 0.32 slim like a candlepin, 0.38 usual, 0.44 squat like a duckpin." } },
    neck: { type: "number", min: 0.35, max: 0.6, step: 0.05, default: 0.45, label: { de: "Hals", en: "Neck" },
      describe: { de: "Breite des Halses unter dem Kopf im Verhältnis zum Bauch: 0,35 eine deutliche Taille, 0,45 üblich, 0,6 fast gerade.", en: "Width of the neck below the head as a share of the belly: 0.35 a clear waist, 0.45 usual, 0.6 nearly straight." } },
    ball: { type: "number", min: 0.4, max: 0.65, step: 0.05, default: 0.55, label: { de: "Kugel", en: "Ball" },
      describe: { de: "Durchmesser der Kugel im Verhältnis zur Höhe des Kegels: 0,4 eine kleine Kugel ohne Löcher, 0,55 üblich, 0,65 eine große Kugel.", en: "Diameter of the ball as a share of the pin's height: 0.4 a small ball without holes, 0.55 usual, 0.65 a big ball." } },
    holes: { type: "choice", options: ["0", "2", "3"], default: "3", label: { de: "Löcher", en: "Holes" },
      labels: { "0": { de: "Keine", en: "None" }, "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" } },
      describe: { de: "Fingerlöcher in der Kugel: 3 üblich (zwei Finger und der Daumen), 0 eine glatte Kugel wie beim Kegeln; wo der Strich keinen Platz lässt, fallen Löcher weg.", en: "Finger holes in the ball: 3 usual (two fingers and the thumb), 0 a plain ball as in skittles; holes are left out where a bold stroke leaves no room." } },
  },
  presets: {
    bowling: { label: { de: "Bowling", en: "Bowling" }, values: { holes: "3" } },
    duckpin: { label: { de: "Duckpin", en: "Duckpin" }, values: { belly: 0.44, neck: 0.55, ball: 0.4, holes: "0" } },
    candlepin: { label: { de: "Candlepin", en: "Candlepin" }, values: { belly: 0.32, neck: 0.6, ball: 0.45, holes: "0", style: "duotone" } },
    league: { label: { de: "Liga", en: "League" }, values: { ball: 0.6, holes: "3", style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bild = (L: number): Part[] => {
      // Pin: a lathe outline around x = 0, its foot at y = L / 2 (screen y down); half widths by height share from the foot
      const B = (p.belly * L) / 2, hals = Math.max(p.neck * B, hw + 0.75);
      const kurve: [number, number][] = [[0, 0.62 * B], [0.1, 0.88 * B], [0.3, B], [0.5, 0.82 * B], [0.68, hals], [0.82, Math.max(0.72 * B, hals)], [0.9, Math.max(0.66 * B, hals)]];
      const halb = (f: number) => {
        let i = 0;
        while (i < kurve.length - 2 && f > kurve[i + 1][0]) i++;
        const [f0, r0] = kurve[i], [f1, r1] = kurve[i + 1], t = Math.min(1, (f - f0) / (f1 - f0)), s = (1 - Math.cos(Math.PI * t)) / 2;
        return r0 + (r1 - r0) * s;
      };
      const rechts: Pt[] = [];
      for (let i = 0; i <= 18; i++) { const f = (0.9 * i) / 18; rechts.push([halb(f), L / 2 - f * L]); }
      // Head: half an ellipse over the last tenth
      const rk = halb(0.9);
      for (let i = 1; i < 8; i++) { const a = (Math.PI * i) / 16; rechts.push([rk * Math.cos(a), L / 2 - 0.9 * L - 0.1 * L * Math.sin(a)]); }
      const kegel: Pt[] = [...rechts, [0, -L / 2], ...rechts.slice().reverse().map(([x, y]): Pt => [-x, y])];

      // Ball: on the floor to the right, as close as its ink leaves clear paper to the pin
      const R = (p.ball * L) / 2, cy = L / 2 - R;
      let cx = B + R + w + CLEAR + 2;
      while (cx > 0 && abstand([cx - 0.05, cy], kegel) - R >= w + CLEAR) cx -= 0.05;
      const teile: Part[] = [area(polygon(...kegel)), area(circle([cx, cy], R))];

      // Holes: solid dots on a ring about half the ball's radius, with clear paper to the rim and to each other; where three
      // do not fit, two, else none
      const rh = 0.55, frei = 1, innen = Math.min(R - hw - frei - rh, Math.max(0.45 * R, 1.9));
      for (const n of [LOECHER[p.holes].length, 2]) {
        const loecher = LOECHER[p.holes].slice(0, n).map((g): Pt => [cx + innen * Math.cos((g * Math.PI) / 180), cy + innen * Math.sin((g * Math.PI) / 180)]);
        if (innen > 0 && loecher.every((q, i) => i === 0 || Math.hypot(q[0] - loecher[i - 1][0], q[1] - loecher[i - 1][1]) >= 2 * rh + frei)) {
          for (const q of loecher) teile.push(detail(circle(q, rh), true));
          break;
        }
      }
      return teile;
    };
    return largest(8, 22, pen, bild);
  },
});
