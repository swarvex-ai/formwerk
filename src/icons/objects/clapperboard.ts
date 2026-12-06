import { line, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const clapperboard = defineIcon({
  id: "clapperboard", category: "objects",
  title: { de: "Filmklappe", en: "Clapperboard" },
  description: {
    de: "Eine Filmklappe für Film, Video und Kino: eine Tafel mit einer gestreiften Klappe, die links am Scharnier aufgeht, auf der Tafel Zeilen zum Beschriften.",
    en: "A clapperboard for film, video and cinema: a slate with a striped stick that opens at a hinge on the left, on the slate lines to write on.",
  },
  params: {
    open: { type: "number", min: 0, max: 30, step: 5, default: 15, unit: "°", label: { de: "Öffnung", en: "Open" },
      describe: { de: "Wie weit die Klappe offen steht, in Grad: 0 zu (sie liegt mit etwas Abstand über der Tafel), 15 üblich, 30 weit auf, kurz bevor sie zuschlägt.", en: "How far the stick stands open, in degrees: 0 shut (it lies just above the slate), 15 usual, 30 wide open just before it claps." } },
    stripes: { type: "integer", min: 2, max: 5, default: 3, label: { de: "Streifen", en: "Stripes" },
      describe: { de: "Wie viele schräge Streifen auf der Klappe sitzen: 2 grob, 3 üblich, 5 fein; bei dickem Strich werden es weniger, wenn sie zu schmal würden.", en: "How many slanted stripes the stick carries: 2 coarse, 3 usual, 5 fine; a thick stroke gets fewer where they would grow too narrow." } },
    board: { type: "choice", options: ["lines", "plain"], default: "lines", label: { de: "Tafel", en: "Slate" },
      labels: { lines: { de: "Schreibzeilen", en: "Writing lines" }, plain: { de: "Schlicht", en: "Plain" } },
      describe: { de: "Was auf der Tafel unter der Klappe steht: Zeilen für Titel, Szene und Einstellung oder nichts für eine schlichte Tafel.", en: "What the slate under the stick shows: lines for title, scene and take, or nothing for a plain slate." } },
    corner: { type: "number", min: 0, max: 3, step: 0.5, default: 1, label: { de: "Ecken", en: "Corner" },
      describe: { de: "Radius der Ecken der Tafel: 0 kantig, 1 üblich, 3 weich.", en: "Radius of the slate's corners: 0 square, 1 usual, 3 soft." } },
  },
  presets: {
    film: { label: { de: "Film", en: "Film" }, values: { open: 15, stripes: 3, board: "lines" } },
    shut: { label: { de: "Geschlossen", en: "Shut" }, values: { open: 0, stripes: 4, board: "plain", corner: 0.5 } },
    action: { label: { de: "Und bitte!", en: "Action" }, values: { open: 30, stripes: 2, board: "lines", corner: 2 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, r = pen.corners === "round" ? p.corner : 0, a = (p.open * Math.PI) / 180;
    const bild = (w: number): Part[] => {
      // The slate from (0, 0) down; the stick hinges at its top left corner and rises to the right by `open`
      const t = Math.max(0.2 * w, pen.width + 1.6), bh = 0.56 * w, x1 = w;
      const d: Pt = [Math.cos(a), -Math.sin(a)], n: Pt = [-Math.sin(a), -Math.cos(a)];
      // The stick lies one stroke and a gap above the slate, so no narrow wedge of paper opens between them
      const g = 2 * inkRadius(pen) + CLEAR, at = (u: number, v: number): Pt => [u * d[0] + v * n[0], -g + u * d[1] + v * n[1]];
      const teile: Part[] = [area(rect(0, 0, x1, bh, Math.min(r, bh / 4))), area(polygon(at(0, 0), at(w, 0), at(w, t), at(0, t)))];
      // Stripes: 2n + 1 equal pieces of paper and ink along a bar, slanted by k; the end pieces keep the full width at
      // their narrow side. Fewer stripes where they would get narrower than 1.4; the inked ones (dots: ink in every style) reach
      // the outer edge of the bar's outline
      const streifen = (punkt: (u: number, v: number) => Pt, L: number, h: number, schraeg: number) => {
        const k = h * schraeg;
        let m = p.stripes;
        while (m > 1 && (L - pen.width - k) / (2 * m + 1) < 1.4) m--;
        const s = (L - pen.width - k) / (2 * m + 1);
        // Where an edge meets the outline at a sharp corner of paper, the ink cuts that corner off by 0.5, so it does
        // not pinch off at 24 px (left edges at the top, right edges at the bottom)
        const c = 0.5, l = Math.hypot(k, h), x = (v: number) => (k * v) / h;
        for (let i = 0; i < m; i++) {
          const u = hw + (2 * i + 1) * s, r = u + s;
          teile.push(dot(polygon(
            punkt(u + x(-hw), -hw), punkt(u + x(h - hw) - (c * k) / l, h - hw - (c * h) / l), punkt(u + x(h - hw) - c, h - hw), punkt(u + x(h - hw) - c, h + hw),
            punkt(r + x(h + hw), h + hw), punkt(r + x(hw) + (c * k) / l, hw + (c * h) / l), punkt(r + x(hw) + c, hw), punkt(r + x(hw) + c, -hw),
          )));
        }
      };
      // Filled, the stick keeps its paper inside, so its stripes read as in the outline
      if (p.style === "filled") teile.push(detail(polygon(at(hw, hw), at(w - hw, hw), at(w - hw, t - hw), at(hw, t - hw)), true));
      streifen(at, w, t, 0.4);
      if (p.board === "lines") {
        const g = pen.width + CLEAR, rand = hw + CLEAR + hw;
        let y = bh - rand;
        for (let i = 0; i < 2 && y >= rand; i++, y -= g) teile.push(detail(line([rand, y], [x1 - rand - (i ? w * 0.3 : 0), y])));
      }
      return teile;
    };
    return largest(10, 21.5, pen, bild);
  },
});
