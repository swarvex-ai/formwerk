import { line, onCircle, polygon, circle, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const skull = defineIcon({
  id: "skull", category: "status",
  title: { de: "Totenkopf", en: "Skull" },
  description: {
    de: "Ein Totenkopf von vorn mit Augenhöhlen, Nase und Zähnen, auf Wunsch mit gekreuzten Knochen darunter; für Gefahr, Gift, Piraten und das Spielende.",
    en: "A skull seen from the front with eye sockets, a nose and teeth, optionally with crossed bones under it; for danger, poison, pirates and game over.",
  },
  params: {
    width: { type: "number", min: 14, max: 20, step: 0.5, default: 18, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Schädels in Rasterpunkten (von 24): 14 klein, 18 üblich, 20 füllt das Raster; mit Knochen wird er kleiner, damit ihre Enden Platz haben.", en: "Width of the skull in grid units (of 24): 14 small, 18 usual, 20 fills the grid; with bones it gets smaller so their ends fit." } },
    jaw: { type: "number", min: 0.45, max: 0.7, step: 0.05, default: 0.65, label: { de: "Kiefer", en: "Jaw" },
      describe: { de: "Breite des Kiefers im Verhältnis zum Schädel: 0,45 schmal und spitz, 0,65 üblich, 0,7 breit und kantig; mit Knochen höchstens 0,6.", en: "Width of the jaw relative to the skull: 0.45 narrow and pointed, 0.65 usual, 0.7 wide and square; with bones at most 0.6." } },
    eyes: { type: "number", min: 0.2, max: 0.34, step: 0.02, default: 0.28, label: { de: "Augen", en: "Eyes" },
      describe: { de: "Größe der Augenhöhlen im Verhältnis zum Schädel: 0,2 kleine Punkte, 0,28 üblich, 0,34 große Höhlen; nie so groß, dass sie den Rand berühren.", en: "Size of the eye sockets relative to the skull: 0.2 small dots, 0.28 usual, 0.34 large sockets; never so large that they touch the outline." } },
    teeth: { type: "integer", min: 0, max: 3, default: 2, label: { de: "Zähne", en: "Teeth" },
      describe: { de: "Zahl der senkrechten Striche zwischen den Zähnen im Kiefer: 0 ein glatter Kiefer, 2 üblich, 3 bei feinen Strichen; es werden nur so viele gezeichnet, wie getrennt lesbar bleiben.", en: "Number of upright lines between the teeth in the jaw: 0 a plain jaw, 2 usual, 3 with fine strokes; only as many are drawn as stay apart." } },
    bones: { type: "boolean", default: false, label: { de: "Knochen", en: "Bones" },
      describe: { de: "Zwei gekreuzte Knochen unter dem Schädel wie auf einer Piratenflagge oder einem Giftzeichen.", en: "Two crossed bones under the skull, as on a pirate flag or a poison sign." } },
  },
  presets: {
    danger: { label: { de: "Gefahr", en: "Danger" }, values: { width: 18 } },
    poison: { label: { de: "Gift", en: "Poison" }, values: { bones: true } },
    "game-over": { label: { de: "Spielende", en: "Game over" }, values: { eyes: 0.32, style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, ink = inkRadius(pen);
    const kopf = (W: number): Part[] => {
      // With bones the skull takes 0.8 of the width and the bones reach out to the full width; with bold strokes the
      // skull keeps room for two eyes of radius 0.7, 1.2 apart and 1 inside the outline's ink, and the bones reach out
      // past its sides
      const S = p.bones ? Math.max(0.8 * W, 2 * (ink + 3.1) + w) : W, r = S / 2 - hw, c: Pt = [12, 12];
      // The cranium: a circle down to 125° on each side, the cheeks run in to the jaw, the jaw has upright sides (with
      // bones at most 0.6 wide, so the knobs pass beside it)
      const n = 20, bogen = Array.from({ length: n + 1 }, (_, i) => onCircle(c, r, -125 + (250 * i) / n));
      const kj = Math.max(Math.min(p.jaw, p.bones ? 0.6 : 1) * r, hw + 1.2), yj = 12 + 0.72 * r, yb = 12 + 1.25 * r;
      const ecken: Pt[] = [...bogen, [12 + kj, yj], [12 + kj, yb], [12 - kj, yb], [12 - kj, yj]], umriss = polygon(...ecken);
      const teile: Part[] = [];
      // Distance from a point to the outline's middle line (its ink reaches ink further, at sharp corners more than hw)
      const rand = (q: Pt) => Math.min(...ecken.map((e, i) => abstand(q, e, ecken[(i + 1) % ecken.length])));
      if (p.bones) {
        // Two bones crossing under the skull, a round knob at each end, the two knobs of a side 1.4 apart. The crossing
        // moves down until the bones keep 1 from the outline's ink everywhere
        const kr = hw + 0.5, B = Math.max(W / 2 - kr, S / 2 + 0.6), H = Math.max(0.3 * B, kr + 0.7);
        const frei = (y: number) => [-1, 1].every((s) =>
          rand([12 + s * B, y - H]) >= ink + kr + 1 &&
          Array.from({ length: 21 }, (_, i) => i / 20).every((t) => rand([12 + s * B * t, y - H * t]) >= ink + hw + 1));
        let y = yb;
        while (!frei(y)) y += 0.05;
        for (const s of [-1, 1]) {
          const a: Pt = [12 - B, y - s * H], b: Pt = [12 + B, y + s * H];
          teile.push(stroke(line(a, b)), dot(circle(a, kr)), dot(circle(b, kr)));
        }
      }
      teile.push(area(umriss));
      // Eyes: solid sockets, kept 1 inside the outline and 1.2 apart; on a small skull they move closer
      // together until they are at least 0.7 in radius
      const ey = 12 + 0.08 * r, auge = (x: number) => Math.min(p.eyes * r, rand([12 + x, ey]) - ink - 1, x - 0.6);
      let ex = 0.4 * r;
      while (ex > 1.3 && auge(ex) < 0.7) ex -= 0.05;
      const er = Math.max(0.7, auge(ex));
      for (const s of [-1, 1]) teile.push(detail(circle([12 + s * ex, ey], er), true));
      // Nose: a small triangle pointing up between the eyes. It moves up and shrinks to 1.5 where it would come closer
      // than 1 to the eyes or to the inside of the outline, and is left out where even that does not fit
      const frei = (n: Pt[]) => abstand([12 + ex, ey], n[0], n[1]) - er >= 1 && n.every((q) => rand(q) - ink >= 1);
      let nase: Pt[] | null = null;
      for (const nh of [Math.max(1.7, 0.2 * r), 1.5]) for (const k of [0.55, 0.35, 0.15]) {
        const ny = ey + k * er, n: Pt[] = [[12, ny], [12 + 0.625 * nh, ny + nh], [12 - 0.625 * nh, ny + nh]];
        if (!nase && frei(n)) nase = n;
      }
      if (nase) teile.push(detail(polygon(...nase), true));
      // Teeth: upright lines from below the nose through the bottom of the jaw, as many as keep room between them
      const yt = Math.max(nase ? nase[1][1] + hw + CLEAR : ey + er + hw + CLEAR, yj - 0.4 * r);
      const innen = 2 * (kj - hw), z = Math.min(p.teeth, Math.floor((innen - 1.3) / (w + 1.3) + 1e-6));
      const q = (innen - z * w) / (z + 1);
      if (yb - yt > hw + 1 && z > 0)
        for (let i = 1; i <= z; i++) { const x = 12 - kj + hw + i * q + (i - 0.5) * w; teile.push(detail(line([x, yt], [x, yb + 0.3]))); }
      return teile;
    };
    return largest(10, p.width, pen, kopf);
  },
});

// Distance from q to the segment a–b
function abstand(q: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
}
