import { arc, circle, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { centre, CLEAR, fits, inkRadius } from "../shared";

export const tooth = defineIcon({
  id: "tooth", category: "objects",
  title: { de: "Zahn", en: "Tooth" },
  description: {
    de: "Ein Backenzahn von vorn mit zwei Höckern oben und zwei Wurzeln unten, auf Wunsch mit Glanz oder einem Loch; für Zahnarzt, Zahnpflege, Termine und Gesundheit.",
    en: "A molar from the front with two cusps on top and two roots below, with a shine or a cavity if wanted; for dentists, dental care, appointments and health.",
  },
  params: {
    width: { type: "number", min: 0.7, max: 1, step: 0.05, default: 0.85, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Krone im Verhältnis zur Höhe des ganzen Zahns: 0,7 schmal, 0,85 üblich, 1 so breit wie hoch, wie bei einem großen Backenzahn.", en: "Width of the crown relative to the height of the whole tooth: 0.7 narrow, 0.85 usual, 1 as wide as it is tall, like a big molar." } },
    roots: { type: "number", min: 0.35, max: 0.55, step: 0.05, default: 0.45, label: { de: "Wurzeln", en: "Roots" },
      describe: { de: "Länge der Wurzeln als Anteil der Höhe des Zahns: 0,35 kurze Wurzeln unter einer hohen Krone, 0,45 üblich, 0,55 lange Wurzeln.", en: "Length of the roots as a share of the tooth's height: 0.35 short roots under a tall crown, 0.45 usual, 0.55 long roots." } },
    spread: { type: "number", min: 0.4, max: 0.75, step: 0.05, default: 0.55, label: { de: "Spreizung", en: "Spread" },
      describe: { de: "Wie weit die Wurzelspitzen auseinander stehen, als Anteil der halben Kronenbreite: 0,4 fast gerade nach unten, 0,55 üblich, 0,75 weit gespreizt. Bei kräftigem Strich stehen sie mindestens so weit auseinander, dass zwischen ihnen Papier bleibt.", en: "How far apart the root tips stand, as a share of half the crown's width: 0.4 almost straight down, 0.55 usual, 0.75 splayed wide. With a heavy stroke they stand at least far enough apart to keep paper between them." } },
    cusps: { type: "number", min: 0, max: 0.12, step: 0.02, default: 0.08, label: { de: "Höcker", en: "Cusps" },
      describe: { de: "Wie tief die Mulde zwischen den zwei Höckern oben ist, als Anteil der Höhe: 0 eine flache Kaufläche, 0,08 üblich, 0,12 zwei deutliche Höcker.", en: "How deep the dip between the two cusps on top is, as a share of the height: 0 a flat chewing surface, 0.08 usual, 0.12 two clear cusps." } },
    mark: { type: "choice", options: ["none", "shine", "cavity"], default: "shine", label: { de: "Glanz oder Loch", en: "Mark" },
      labels: { none: { de: "Ohne", en: "None" }, shine: { de: "Glanz", en: "Shine" }, cavity: { de: "Loch", en: "Cavity" } },
      describe: { de: "Was auf der Krone zu sehen ist: nichts, ein Glanzstrich oben links für einen sauberen Zahn oder ein rundes Loch für Karies.", en: "What shows on the crown: nothing, a shine stroke at the upper left for a clean tooth, or a round hole for decay." } },
  },
  presets: {
    clean: { label: { de: "Sauber", en: "Clean" }, values: { mark: "shine", spread: 0.65, cusps: 0.06 } },
    decay: { label: { de: "Karies", en: "Decay" }, values: { mark: "cavity", cusps: 0.12 } },
    wisdom: { label: { de: "Weisheitszahn", en: "Wisdom tooth" }, values: { mark: "none", width: 1, roots: 0.35, spread: 0.4 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const zahn = (H: number, zeichen: boolean): Part[] => {
      // Origin at the middle of the crown's top; y runs down. The crown reaches down to the neck at Hc, the roots to H
      const w = (p.width * H) / 2, d = p.cusps * H, Hc = (1 - p.roots) * H;
      // Root tips are round, wide enough to keep paper inside them; the arch between the roots keeps paper outside
      const rr = Math.max(0.2 * w, hw + 0.75), rf = Math.max(0.12 * w, hw + 0.75);
      const xt = Math.max(p.spread * w, rf + rr + 0.2), Hf = Hc + 0.25 * (H - Hc);
      const rechts: Pt[] = [
        ...bezier([0, d], [0.2 * w, d], [0.3 * w, 0], [0.5 * w, 0]),
        ...bezier([0.5 * w, 0], [0.85 * w, 0], [w, 0.05 * Hc], [w, 0.35 * Hc]).slice(1),
        ...bezier([w, 0.35 * Hc], [w, 0.7 * Hc], [0.92 * w, 0.85 * Hc], [0.85 * w, Hc]).slice(1),
        ...bezier([0.85 * w, Hc], [0.78 * w, Hc + 0.4 * (H - Hc)], [xt + rr, H - rr - 0.3 * (H - Hc)], [xt + rr, H - rr]).slice(1),
        ...Array.from({ length: 7 }, (_, i): Pt => [xt + rr * Math.cos((Math.PI * (i + 1)) / 8), H - rr + rr * Math.sin((Math.PI * (i + 1)) / 8)]),
        ...bezier([xt - rr, H - rr], [xt - rr, H - rr - 0.4 * (H - Hf)], [rf, Hf + 0.3 * (H - Hf)], [rf, Hf]),
        ...Array.from({ length: 4 }, (_, i): Pt => [rf * Math.cos((Math.PI * (i + 1)) / 8), Hf - rf * Math.sin((Math.PI * (i + 1)) / 8)]),
      ];
      const links = rechts.slice(1, -1).reverse().map(([x, y]): Pt => [-x, y]);
      const teile: Part[] = [area(polygon(...rechts, ...links))];
      // The marks keep a stroke and clear paper from every point of the outline. The shine is a short arc towards the
      // upper left shoulder, checked a little past its ends where the caps reach; its centre is the point in the crown
      // that lets it be widest, up to 0.6 of the half width. The cavity is a round hole where the right half of the crown
      // has the most room
      const umriss = [...rechts, ...links], raum = (q: Pt) => Math.min(...umriss.map((u, i) => abstand(q, u, umriss[(i + 1) % umriss.length])));
      if (zeichen && p.mark === "shine") {
        let c: Pt = [0, Hc], r = 0;
        for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
          const q: Pt = [(-0.3 + 0.1 * i) * w, (0.4 + 0.1 * j) * Hc];
          for (let v = 0.6 * w; v > r + 0.05; v -= 0.1) {
            const e = (inkRadius(pen) / v) * (180 / Math.PI);
            if (Array.from({ length: 11 }, (_, k) => onCircle(q, v, 290 - e + ((45 + 2 * e) * k) / 10)).every((u) => raum(u) >= pen.width + CLEAR)) { c = q; r = v; break; }
          }
        }
        teile.push(detail(arc(c, r, 290, 335)));
      }
      if (zeichen && p.mark === "cavity") {
        let c: Pt = [0.45 * w, 0.42 * Hc], m = 0;
        for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
          const q: Pt = [(0.2 + 0.07 * i) * w, (0.2 + 0.1 * j) * Hc], v = raum(q);
          if (v > m + 0.01) { c = q; m = v; }
        }
        teile.push(detail(circle(c, Math.max(0.8, Math.min(0.16 * w, m - hw - CLEAR))), true));
      }
      return teile;
    };
    // The marks lie inside the outline and do not change the size, so the size is found without them
    let lo = 8, hi = 22;
    if (fits(zahn(hi, false), pen)) lo = hi;
    else for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (fits(zahn(m, false), pen)) lo = m; else hi = m; }
    return centre(zahn(lo, true), pen);
  },
});

// Points of a cubic curve from a to b with the control points c1 and c2
function bezier(a: Pt, c1: Pt, c2: Pt, b: Pt, n = 8): Pt[] {
  return Array.from({ length: n + 1 }, (_, i): Pt => {
    const t = i / n, u = 1 - t;
    return [u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0], u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1]];
  });
}

// Distance from q to the segment from a to b
function abstand(q: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
}
