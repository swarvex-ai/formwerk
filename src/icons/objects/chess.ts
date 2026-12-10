import { line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const chess = defineIcon({
  id: "chess", category: "objects",
  title: { de: "Schach", en: "Chess" },
  description: {
    de: "Eine Schachfigur von der Seite: ein Bauer mit runder Kugel, ein Turm mit Zinnen oder ein König mit Kreuz, jeweils auf einem breiten Fuß; für Schach, Brettspiele, Strategie, Vereine und Turniere.",
    en: "A chess piece seen from the side: a pawn with a round ball, a rook with battlements or a king with a cross, each on a wide foot; for chess, board games, strategy, clubs and tournaments.",
  },
  params: {
    piece: { type: "choice", options: ["pawn", "rook", "king"], default: "king", label: { de: "Figur", en: "Piece" },
      labels: { pawn: { de: "Bauer", en: "Pawn" }, rook: { de: "Turm", en: "Rook" }, king: { de: "König", en: "King" } },
      describe: { de: "Ein Bauer mit einer Kugel als Kopf, ein Turm mit Zinnen oben oder ein König mit einer Krone und einem Kreuz darauf.", en: "A pawn with a ball for a head, a rook with battlements on top or a king with a crown and a cross on it." } },
    height: { type: "number", min: 14, max: 21, step: 0.5, default: 20, label: { de: "Höhe", en: "Height" },
      describe: { de: "Gesamthöhe in Rasterpunkten (von 24): 14 gedrungen wie ein Reisespiel, 20 üblich, 21 so hoch wie möglich.", en: "Total height in grid units (of 24): 14 squat like a travel set, 20 usual, 21 as tall as it gets." } },
    foot: { type: "number", min: 9, max: 15, step: 0.5, default: 13, label: { de: "Fuß", en: "Foot" },
      describe: { de: "Breite des Fußes in Rasterpunkten (von 24): 9 schmal, 13 üblich, 15 breit und standfest.", en: "Width of the foot in grid units (of 24): 9 narrow, 13 usual, 15 wide and steady." } },
    waist: { type: "number", min: 0.25, max: 0.45, step: 0.05, default: 0.3, label: { de: "Taille", en: "Waist" },
      describe: { de: "Breite des Körpers unter dem Kopf als Anteil der Fußbreite: 0,25 schlank wie eine Turnierfigur, 0,3 üblich, 0,45 kräftig.", en: "Width of the body under the head as a share of the foot width: 0.25 slim like a tournament piece, 0.3 usual, 0.45 sturdy." } },
  },
  presets: {
    king: { label: { de: "König", en: "King" }, values: { piece: "king" } },
    rook: { label: { de: "Turm", en: "Rook" }, values: { piece: "rook", waist: 0.4 } },
    pawn: { label: { de: "Bauer", en: "Pawn" }, values: { piece: "pawn", height: 17, foot: 12 } },
    club: { label: { de: "Verein", en: "Club" }, values: { piece: "king", foot: 14, style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, frei = w + CLEAR;
    const figur = (h: number): Part[] => {
      // Foot at y = h, top at y = 0; every opening the outline keeps (between head and collar, in the battlements) is a
      // stroke plus a clear gap wide, so it stays open at 24 px
      const F = p.foot, fuss = Math.max(w + 0.4, 0.12 * h), n = Math.max(F * p.waist, w + 1.6) / 2;
      const kragen = Math.max(w + 0.4, 0.07 * h), kb = n + Math.max(1.2, 0.11 * F), ysch = h - fuss;
      // The head at scale k of its usual size; a short piece shrinks its head until the body below the collar keeps a
      // quarter of the height
      const kopf = (k: number) => {
        const rechts: Pt[] = [], teile: Part[] = [];
        let yk: number;
        if (p.piece === "pawn") {
          // A ball on a short neck: the ball meets the neck where the circle is as wide as the neck
          const r = Math.max(n + 1.2, 1.5 * n * k, 0.2 * h * k), unten = Math.acos(-Math.min(0.95, n / r)) * (180 / Math.PI);
          for (let i = 0; i <= 8; i++) rechts.push(onCircle([0, r], r, (unten * i) / 8));
          yk = rechts[rechts.length - 1][1] + frei;
        } else if (p.piece === "rook") {
          // A wide block with two notches, so three battlements stand on top
          const tb = Math.min(F * 0.45, n + Math.max(3, 0.28 * F)), th = Math.max(frei + w, 0.24 * h * k), tief = Math.max(w + 0.6, 0.4 * th);
          const g = Math.max(frei, 0.22 * tb), c = Math.max(0.3, (tb - g) * 0.4);
          const oben: Pt[] = [[c, 0], [c, tief], [c + g, tief], [c + g, 0], [tb, 0], [tb, th]];
          rechts.push(...oben, [n, th + 0.01]);
          // The top is solid: paper inside the narrow battlements pinches into specks at 24 px
          teile.push(dot(polygon(...[...oben, ...oben.map(([x, y]): Pt => [-x, y]).reverse()].map(([x, y]): Pt => [x + 12, y]))));
          yk = th + frei * 0.6;
        } else {
          // A crown widening upward, a cross on top of it
          const kr = Math.min(F * 0.42, n + Math.max(2, 0.18 * F)), kh = Math.max(w + 1.2, 0.2 * h * k);
          const kreuz = Math.max(frei + w, 0.22 * h * k), arm = Math.max(frei / 2 + w / 2, 0.12 * h * k);
          rechts.push([kr, kreuz], [n, kreuz + kh]);
          teile.push(stroke(line([12, kreuz], [12, 0])), stroke(line([12 - arm, kreuz * 0.42], [12 + arm, kreuz * 0.42])));
          yk = kreuz + kh + frei * 0.6;
        }
        return { rechts, teile, yk };
      };
      let k = 1, kp = kopf(k);
      while (k > 0.3 && ysch - kp.yk - kragen < Math.max(frei, 0.25 * h)) kp = kopf((k -= 0.05));
      // Collar, a body flaring to the foot, the foot
      const { rechts, teile, yk } = kp, sb = Math.max(n + 0.6, F * 0.36), ab = rechts.length;
      rechts.push([n, yk - 0.01], [kb, yk], [kb, yk + kragen], [n, yk + kragen + 0.01]);
      for (let i = 1; i <= 6; i++) { const t = i / 6; rechts.push([n + (sb - n) * t * t, yk + kragen + (ysch - yk - kragen) * t]); }
      rechts.push([F / 2, ysch], [F / 2, h]);
      const links = rechts.map(([x, y]): Pt => [-x, y]).reverse();
      const umriss = p.piece === "pawn" ? [...rechts, ...links.slice(0, -1)] : [...rechts, ...links];
      // Foot and collar are solid bands: a ring of paper inside them would pinch apart at 24 px
      const band = (x: number, y0: number, y1: number) => dot(polygon([12 - x, y0], [12 + x, y0], [12 + x, y1], [12 - x, y1]));
      const teil = [area(polygon(...umriss.map(([x, y]): Pt => [x + 12, y]))), band(kb, yk, yk + kragen), band(F / 2, ysch, h), ...teile];
      // A body too short to hold paper between collar and foot is solid too, or its paper would be a speck
      if (ysch - yk - kragen < w + 1.4) {
        const unten = rechts.slice(ab);
        teil.push(dot(polygon(...[...unten, ...unten.map(([x, y]): Pt => [-x, y]).reverse()].map(([x, y]): Pt => [x + 12, y]))));
      }
      return teil;
    };
    return largest(10, p.height, pen, figur);
  },
});
