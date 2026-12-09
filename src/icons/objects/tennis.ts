import { circle, legibility, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, paint, stroke, type Part } from "../define";
import { centre, CLEAR, largest, turn } from "../shared";

// Distance from q to the line through pts (closed when `zu`)
function abstand(q: Pt, pts: readonly Pt[], zu = true): number {
  let d = Infinity;
  for (let i = 0; i < pts.length - (zu ? 0 : 1); i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], l2 = ex * ex + ey * ey;
    const t = l2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * ex + (q[1] - a[1]) * ey) / l2)) : 0;
    d = Math.min(d, Math.hypot(q[0] - a[0] - ex * t, q[1] - a[1] - ey * t));
  }
  return d;
}

export const tennis = defineIcon({
  id: "tennis", category: "objects",
  title: { de: "Tennis", en: "Tennis" },
  description: {
    de: "Ein schräg gehaltener Tennisschläger mit Saiten im Kopf und einem Griff, wahlweise mit einem Ball daneben: für Tennis, Badminton, Sportvereine, Platzbuchungen und Freizeit.",
    en: "A tennis racket held at a slant, with strings in its head and a grip, with a ball beside it if wanted: for tennis, badminton, sports clubs, court bookings and leisure.",
  },
  params: {
    head: { type: "number", min: 0.7, max: 0.9, step: 0.05, default: 0.8, label: { de: "Kopf", en: "Head" },
      describe: { de: "Breite des Schlägerkopfs im Verhältnis zu seiner Länge: 0,7 schmal wie beim Badminton, 0,8 üblich, 0,9 fast rund.", en: "Width of the racket head as a share of its length: 0.7 narrow as in badminton, 0.8 usual, 0.9 nearly round." } },
    handle: { type: "number", min: 0.3, max: 0.5, step: 0.05, default: 0.35, label: { de: "Stiel", en: "Handle" },
      describe: { de: "Länge von Schaft und Griff im Verhältnis zum ganzen Schläger: 0,3 kurz, 0,35 üblich beim Tennis, 0,45 lang wie beim Badminton, 0,5 sehr lang.", en: "Length of shaft and grip as a share of the whole racket: 0.3 short, 0.35 usual in tennis, 0.45 long as in badminton, 0.5 very long." } },
    tilt: { type: "number", min: 20, max: 60, step: 5, default: 40, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie weit der Schläger nach rechts gekippt ist, der Griff unten links: 20° fast aufrecht, 40° üblich, 60° weit geneigt.", en: "How far the racket leans to the right, its grip at the bottom left: 20° nearly upright, 40° usual, 60° leaning far." } },
    strings: { type: "choice", options: ["none", "2", "3"], default: "2", label: { de: "Saiten", en: "Strings" },
      labels: { none: { de: "Keine", en: "None" }, "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" } },
      describe: { de: "Saiten in jede Richtung im Kopf: 2 üblich, 3 ein dichteres Netz; wo der Strich keinen Platz lässt, fallen Saiten weg.", en: "Strings in each direction across the head: 2 usual, 3 a denser net; strings are left out where a bold stroke leaves no room." } },
    ball: { type: "boolean", default: true, label: { de: "Ball", en: "Ball" },
      describe: { de: "Ein Ball rechts unter dem Schlägerkopf, neben dem Schaft.", en: "A ball to the right below the racket head, beside the shaft." } },
  },
  presets: {
    tennis: { label: { de: "Tennis", en: "Tennis" }, values: { strings: "2", ball: true } },
    badminton: { label: { de: "Badminton", en: "Badminton" }, values: { head: 0.7, handle: 0.45, tilt: 30, ball: false, style: "duotone" } },
    "match-point": { label: { de: "Matchball", en: "Match point" }, values: { head: 0.85, handle: 0.3, tilt: 30, strings: "3", style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bild = (L: number, n: number, laengs = n): Part[] => {
      // Upright racket from y = -L / 2 (top of the head) to y = L / 2 (end of the grip), screen y down; turned at the end
      const b = ((1 - p.handle) * L) / 2, a = p.head * b, my = -L / 2 + b;
      const kopf = Array.from({ length: 32 }, (_, i): Pt => [a * Math.sin((Math.PI * i) / 16), my - b * Math.cos((Math.PI * i) / 16)]);
      // Shaft from the bottom of the head; the grip a solid band wider than the shaft over its lower half
      const sy = my + b, gy = sy + 0.5 * (L / 2 - sy), gb = hw + 0.7;
      const griff: Pt[] = [[-gb, gy], [gb, gy], [gb, L / 2], [-gb, L / 2]];
      const teile: Part[] = [area(polygon(...kopf)), stroke(line([0, sy], [0, gy])), dot(polygon(...griff))];

      // Strings: up to n across the racket and `laengs` along it, evenly across the inside of the rim; their round ends reach a little into the rim, so
      // they join it in outline and leave it whole where the filled style cuts them out
      const ai = a - hw, bi = b - hw, ende = 0.3;
      // Each way as many as the room allows (the head is longer than wide, so more fit across than along)
      const zahl = (r: number, k: number) => {
        while (k > 0 && (2 * r) / (k + 1) - w < 1) k--;
        return k;
      };
      // A lone string each way would read as a cross, a lone one across as a slash: then the head stays empty
      const ny = zahl(bi, n), nx = ny >= 2 ? zahl(ai, laengs) : 0;
      for (let i = 1; i <= nx; i++) {
        const x = -ai + (2 * i * ai) / (nx + 1), hy = bi * Math.sqrt(1 - (x / ai) ** 2) - hw + ende;
        teile.push(detail(line([x, my - hy], [x, my + hy])));
      }
      for (let i = 1; i <= (nx ? ny : 0); i++) {
        const y = -bi + (2 * i * bi) / (ny + 1), hx = ai * Math.sqrt(1 - (y / bi) ** 2) - hw + ende;
        teile.push(detail(line([-hx, my + y], [hx, my + y])));
      }

      const gedreht = teile.map((t): Part => {
        const s = t.shape;
        return s.kind === "line" ? { ...t, shape: { ...s, points: turn(s.points, p.tilt, [0, 0]) } } as Part : t;
      });

      // Ball: right of where the shaft leaves the head, as close as its ink leaves clear paper to the racket
      if (p.ball) {
        const R = Math.max(0.12 * L, w + 0.6), cy = my + b, frei = w + CLEAR, um = kopf;
        let cx = a + R + frei + 2;
        while (cx > 0 && Math.min(abstand([cx - 0.05, cy], um), abstand([cx - 0.05, cy], [[0, sy], [0, L / 2]], false)) - R >= frei) cx -= 0.05;
        gedreht.push(area(circle(turn([[cx, cy]], p.tilt, [0, 0])[0], R)));
      }
      return gedreht;
    };
    // The strings leave small pockets against the rim; where one would close at 24 px, fewer strings (first the ones
    // along the racket), else none. Pairs: strings across, strings along
    let L = 10;
    largest(10, 30, pen, (l) => bild((L = l), 0));
    const n = p.strings === "none" ? 0 : Number(p.strings), versuche = [[n, n], [n, 2], [n, 1], [2, 2], [2, 1], [0, 0]];
    for (const [quer, laengs] of versuche.filter(([q, l]) => q <= n && l <= q)) {
      const teile = centre(bild(L, quer, laengs), pen);
      if (quer === 0 || !legibility(paint(teile, p.style, pen), pen)) return teile;
    }
    return [];
  },
});
