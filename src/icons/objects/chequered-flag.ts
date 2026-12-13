import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { largest } from "../shared";

// Half-width of the diamond that joins two dark checks at their shared corner: the neck between them is ECKE · √2
const ECKE = 0.8;

export const chequeredFlag = defineIcon({
  id: "chequered-flag", category: "objects",
  title: { de: "Zielflagge", en: "Chequered flag" },
  description: {
    de: "Eine karierte Zielflagge an einer Stange für Rennen, Ziel und Ergebnis; das Tuch rechts der Stange, glatt oder wehend, die Karos folgen der Welle.",
    en: "A chequered flag on a pole for races, finish and results; the cloth to the right of the pole, flat or waving, the checks follow the wave.",
  },
  params: {
    wave: { type: "number", min: 0, max: 1.5, step: 0.25, default: 1, label: { de: "Welle", en: "Wave" },
      describe: { de: "Ausschlag der Welle im Tuch in Rasterpunkten: 0 ein glattes Rechteck, 1 sanft wehend, 1,5 deutlich. Kurze Tücher und drei Reihen unter kräftigem Strich wehen etwas weniger, damit die Karos offen bleiben.", en: "Swing of the wave in the cloth in grid units: 0 a flat rectangle, 1 gently waving, 1.5 clearly. Short cloths, and three rows under a bold stroke, wave a little less so the checks stay open." } },
    length: { type: "number", min: 8, max: 14, step: 0.5, default: 12, label: { de: "Länge", en: "Length" },
      describe: { de: "Wie weit das Tuch nach rechts reicht, in Rasterpunkten: 9 kurz, 12 üblich, 14 lang. Längere Tücher bekommen mehr Karos.", en: "How far the cloth reaches to the right, in grid units: 9 short, 12 usual, 14 long. Longer cloths get more checks." } },
    rows: { type: "integer", min: 2, max: 3, default: 3, label: { de: "Reihen", en: "Rows" },
      describe: { de: "Karoreihen von oben nach unten: 2 große Karos, die auch winzig lesbar bleiben, 3 üblich.", en: "Rows of checks from top to bottom: 2 large checks that read even when tiny, 3 usual." } },
    top: { type: "choice", options: ["plain", "ball"], default: "ball", label: { de: "Spitze", en: "Top" },
      labels: { plain: { de: "Glatt", en: "Plain" }, ball: { de: "Kugel", en: "Ball" } },
      describe: { de: "Das obere Ende der Stange: glatt oder mit einer Kugel als Knauf.", en: "The top end of the pole: plain or with a ball as a knob." } },
  },
  presets: {
    finish: { label: { de: "Ziel", en: "Finish" }, values: { wave: 1.5, length: 13 } },
    "lap-flag": { label: { de: "Rundenfahne", en: "Lap flag" }, values: { wave: 0, rows: 2, top: "plain" } },
    "race-results": { label: { de: "Ergebnisse", en: "Race results" }, values: { wave: 0.5, style: "filled" } },
  },
  build(p, pen) {
    const hoehe = 9, hw = pen.width / 2, knauf = p.top === "ball" ? Math.max(1.3, hw + 0.6) : 0;
    const oben = knauf ? knauf * 0.9 : 0, stange = 15.5 + oben, R = p.rows;
    // Filled: the light checks are cut out of the cloth, with a rim of whole ink between them and the edge
    const gefuellt = p.style === "filled", rand = Math.max(hw, 1.2 - hw);
    const fahne = (l: number): Part[] => {
      // A short cloth, or three rows under a bold stroke, wave less, so the checks keep their height on the steepest slope
      const amp = Math.min(p.wave, l / 8, R === 3 ? 0.85 / hw : 2), N = 24;
      const schlag = (x: number) => oben + amp * Math.sin((2 * Math.PI * x) / l);
      const steil = (x: number) => Math.hypot(1, ((amp * 2 * Math.PI) / l) * Math.cos((2 * Math.PI * x) / l));
      const tuch: Pt[] = [];
      for (let i = 0; i <= N; i++) tuch.push([(l * i) / N, schlag((l * i) / N)]);
      for (let i = N; i >= 0; i--) tuch.push([(l * i) / N, hoehe + schlag((l * i) / N)]);
      const teile: Part[] = [stroke(line([0, 0], [0, stange])), area(polygon(...tuch))];
      if (knauf) teile.push(dot(circle([0, 0], knauf)));
      // The checks: rows of square-ish cells following the wave, the top left one dark. Where two dark checks meet at a
      // corner, a diamond of half-width ECKE joins them, so the corner reads at 24 px; the light checks lose that corner.
      const c = hoehe / R, C = Math.max(2, Math.round(l / c)), cw = l / C;
      const innen = (i: number, j: number) => i > 0 && i < C && j > 0 && j < R;
      const kante = (x: number, j: number) => j * c + schlag(x);
      // One cell, its outer sides moved in by aussen; the corners on inner grid points cut off by fase
      const zelle = (i: number, j: number, aussen: number, fase: number) => {
        const x0 = i * cw + (i ? 0 : aussen), x1 = (i + 1) * cw - (i < C - 1 ? 0 : aussen);
        const y0 = (x: number) => kante(x, j) + (j ? 0 : aussen) * steil(x), y1 = (x: number) => kante(x, j + 1) - (j < R - 1 ? 0 : aussen) * steil(x);
        const tl = innen(i, j) ? fase : 0, tr = innen(i + 1, j) ? fase : 0, br = innen(i + 1, j + 1) ? fase : 0, bl = innen(i, j + 1) ? fase : 0;
        const reihe = (a: number, b: number) => {
          const n = Math.max(2, Math.ceil(((b - a) / l) * N));
          return Array.from({ length: n + 1 }, (_, k) => a + ((b - a) * k) / n);
        };
        const pts: Pt[] = [];
        if (tl) pts.push([x0, y0(x0) + tl * steil(x0)]);
        pts.push(...reihe(x0 + tl * steil(x0), x1 - tr * steil(x1)).map((x): Pt => [x, y0(x)]));
        if (tr) pts.push([x1, y0(x1) + tr * steil(x1)]);
        if (br) pts.push([x1, y1(x1) - br * steil(x1)]);
        pts.push(...reihe(x0 + bl * steil(x0), x1 - br * steil(x1)).reverse().map((x): Pt => [x, y1(x)]));
        if (bl) pts.push([x0, y1(x0) - bl * steil(x0)]);
        return polygon(...pts);
      };
      for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) {
        const dunkel = (i + j) % 2 === 0;
        if (gefuellt && !dunkel) teile.push(detail(zelle(i, j, rand, ECKE), true));
        else if (!gefuellt && dunkel) teile.push(dot(zelle(i, j, 0, 0)));
      }
      if (!gefuellt) for (let j = 1; j < R; j++) for (let i = 1; i < C; i++) {
        const x = i * cw, y = kante(x, j), h = ECKE * steil(x);
        teile.push(dot(polygon([x - h, kante(x - h, j)], [x, y - h], [x + h, kante(x + h, j)], [x, y + h])));
      }
      return teile;
    };
    return largest(8, p.length, pen, fahne);
  },
});
