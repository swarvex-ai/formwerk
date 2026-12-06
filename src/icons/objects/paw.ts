import { polygon, type Pt, type Shape } from "../../core/vector";
import { area, defineIcon, dot, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const paw = defineIcon({
  id: "paw", category: "objects",
  title: { de: "Pfote", en: "Paw" },
  description: {
    de: "Ein Pfotenabdruck: ein großer Ballen mit vier Zehen im Bogen darüber, für Haustiere, Tierarzt, Tierheim, Hundeschule und Tierfutter.",
    en: "A paw print: a large pad with four toes in an arc above it, for pets, vets, animal shelters, dog schools and pet food.",
  },
  params: {
    pad: { type: "choice", options: ["round", "lobed"], default: "round", label: { de: "Ballen", en: "Pad" },
      labels: { round: { de: "Rund", en: "Round" }, lobed: { de: "Dreilappig", en: "Three lobes" } },
      describe: { de: "Der große Ballen: rund und unten breiter wie bei der Katze, oder unten mit drei Rundungen wie beim Hund.", en: "The large pad: round and wider at the bottom like a cat's, or with three bulges at the bottom like a dog's." } },
    toes: { type: "number", min: 0.3, max: 0.5, step: 0.05, default: 0.4, label: { de: "Zehengröße", en: "Toe size" },
      describe: { de: "Breite einer Zehe als Anteil der Ballenbreite: 0,3 kleine Zehen, 0,4 üblich, 0,5 dicke Zehen wie bei einem Welpen. Bei enger Spreizung werden die Zehen schmaler, damit sie getrennt bleiben, und kleine Zehen sind volle Punkte statt Umrisse.", en: "Width of a toe as a share of the pad's width: 0.3 small toes, 0.4 usual, 0.5 chubby toes like a puppy's. At a narrow spread the toes get slimmer so they stay apart, and small toes are solid dots instead of outlines." } },
    length: { type: "number", min: 1, max: 1.5, step: 0.1, default: 1.2, label: { de: "Zehenlänge", en: "Toe length" },
      describe: { de: "Länge einer Zehe im Verhältnis zu ihrer Breite: 1 kreisrund wie bei der Katze, 1,2 üblich, 1,5 länglich oval wie beim Hund.", en: "Length of a toe relative to its width: 1 round like a cat's, 1.2 usual, 1.5 long and oval like a dog's." } },
    spread: { type: "integer", min: 80, max: 140, step: 10, default: 110, unit: "°", label: { de: "Spreizung", en: "Spread" },
      describe: { de: "Winkel zwischen den äußeren Zehen in Grad: 80 eng zusammen, 110 üblich, 140 weit gespreizt bis neben den Ballen.", en: "Angle between the outer toes in degrees: 80 close together, 110 usual, 140 spread wide down beside the pad." } },
    angle: { type: "integer", min: -30, max: 30, step: 15, default: 0, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Neigung des Abdrucks im Uhrzeigersinn in Grad: 0 aufrecht, −15 oder 15 leicht schräg wie im Gehen, ±30 deutlich gedreht.", en: "Tilt of the print, clockwise in degrees: 0 upright, −15 or 15 slightly slanted as in walking, ±30 clearly turned." } },
  },
  presets: {
    cat: { label: { de: "Katze", en: "Cat" }, values: { toes: 0.45, length: 1 } },
    dog: { label: { de: "Hund", en: "Dog" }, values: { pad: "lobed", toes: 0.35, length: 1.4, spread: 90, angle: -15 } },
    puppy: { label: { de: "Welpe", en: "Puppy" }, values: { pad: "lobed", toes: 0.5, length: 1, spread: 130, angle: 15 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, frei = 2 * hw + CLEAR;
    const a = (p.angle * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
    const um = ([x, y]: Pt): Pt => [12 + x * cos - y * sin, 12 + x * sin + y * cos];
    // One print around its pad's middle (0, 0), l half the pad's width: outlines of the pad and of each toe, upright
    const abdruck = (l: number): { formen: Pt[][]; zehe: number } => {
      const h = 0.78 * l, ballen = Array.from({ length: 48 }, (_, i): Pt => {
        const t = (i * Math.PI) / 24, x = l * Math.sin(t) * (0.76 + 0.24 * (1 - Math.cos(t)) / 2);
        let y = -h * Math.cos(t);
        // Two dents in the bottom edge make three lobes
        if (p.pad === "lobed" && y > 0) y -= 0.11 * l * Math.exp(-(((Math.abs(x) - 0.34 * l) / (0.17 * l)) ** 2)) * (y / h) ** 2;
        return [x, y];
      });
      // Toes are round or oval, spaced evenly along an arc around the pad. Where neighbours would come
      // closer than a clear margin the toes get narrower; the arc grows until every toe keeps clear of the pad
      const s = p.spread, schritt = ((s / 3) * Math.PI) / 180, winkel = [-s / 2, -s / 6, s / 6, s / 2].map((w) => (w * Math.PI) / 180);
      const breite = (R: number) => Math.max(0.35 * p.toes * l, Math.min(p.toes * l, R * Math.sin(schritt / 2) - frei / 2));
      const zeh = (R: number, w: number): Pt[] => Array.from({ length: 24 }, (_, i) => {
        const rb = breite(R), rl = p.length * rb;
        const t = (i * Math.PI) / 12, u = -rb * Math.sin(t), v = R + rl - rl * Math.cos(t);
        return [u * Math.cos(w) + v * Math.sin(w), u * Math.sin(w) - v * Math.cos(w)] as Pt;
      });
      const zehen = (R: number) => winkel.map((w) => zeh(R, w));
      const R = least(0.5 * h, 4 * l, (R) => {
        const z = zehen(R);
        return z.every((q) => apart(q, ballen) >= frei) && z.every((q, i) => i === 0 || apart(q, z[i - 1]) >= frei);
      });
      return { formen: [ballen, ...zehen(R)], zehe: breite(R) };
    };
    // A toe too small to keep paper inside its outline is drawn as a solid dot of the same size
    const teil = (q: Pt[], klein: boolean): Part => (klein ? dot(grown(q, hw)) : area(polygon(...q)));
    return largest(2, 12, pen, (l): Part[] => {
      const { formen, zehe } = abdruck(l), klein = zehe < hw + 0.8;
      return formen.map((f, i) => teil(f.map(um), i > 0 && klein));
    });
  },
});

/** The smallest value in [lo, hi] for which `ok` holds (binary search, to a thousandth of the range). */
function least(lo: number, hi: number, ok: (v: number) => boolean): number {
  if (ok(lo)) return lo;
  let a = lo, b = hi;
  for (let i = 0; i < 10; i++) { const m = (a + b) / 2; if (ok(m)) b = m; else a = m; }
  return b;
}

/** The closed outline q pushed out by r along its normals (the outline of a dot as wide as a stroked area). */
function grown(q: Pt[], r: number): Shape {
  const n = q.length;
  return polygon(...q.map((pt, i) => {
    const a = q[(i + n - 1) % n], b = q[(i + 1) % n], tx = b[0] - a[0], ty = b[1] - a[1], m = Math.hypot(tx, ty);
    return [pt[0] + (ty / m) * r, pt[1] - (tx / m) * r] as Pt;
  }));
}

/** The smallest distance between two closed outlines. */
function apart(a: Pt[], b: Pt[]): number {
  let m = Infinity;
  for (const q of a) for (let i = 0; i < b.length; i++) m = Math.min(m, abstand(q, b[i], b[(i + 1) % b.length]));
  for (const q of b) for (let i = 0; i < a.length; i++) m = Math.min(m, abstand(q, a[i], a[(i + 1) % a.length]));
  return m;
}

/** Distance of a point from the segment a–b. */
function abstand(q: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
}
