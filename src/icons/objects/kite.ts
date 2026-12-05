import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { inkRadius, largest, turn } from "../shared";

export const kite = defineIcon({
  id: "kite", category: "objects",
  title: { de: "Drachen", en: "Kite" },
  description: {
    de: "Ein Flugdrachen mit Kreuz aus zwei Stäben und einem Schwanz mit Schleifen, schräg im Wind; für Wind, Spielplatz, Herbst, Freizeit und Ferien.",
    en: "A flying kite with a cross of two spars and a tail with bows, leaning in the wind; for wind, playgrounds, autumn, leisure and holidays.",
  },
  params: {
    tilt: { type: "number", min: 20, max: 45, step: 5, default: 35, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie weit der Drachen mit der Spitze nach rechts geneigt ist, in Grad: 20 fast aufrecht, 35 üblich im Wind, 45 stark geneigt.", en: "How far the kite leans with its top to the right, in degrees: 20 almost upright, 35 usual in the wind, 45 strongly leaning." } },
    span: { type: "number", min: 0.65, max: 0.9, step: 0.05, default: 0.75, label: { de: "Breite", en: "Span" },
      describe: { de: "Breite des Drachens als Anteil seiner Höhe: 0,65 schlank, 0,75 üblich, 0,9 breit fast wie eine Raute.", en: "Width of the kite as a share of its height: 0.65 slender, 0.75 usual, 0.9 wide, almost a rhombus." } },
    tail: { type: "choice", options: ["curved", "straight", "none"], default: "curved", label: { de: "Schwanz", en: "Tail" },
      labels: { curved: { de: "Geschwungen", en: "Curved" }, straight: { de: "Gerade", en: "Straight" }, none: { de: "Ohne", en: "None" } },
      describe: { de: "Der Schwanz an der unteren Spitze, schräg nach links unten: geschwungen wie im Wind, gerade gespannt, oder ohne Schwanz.", en: "The tail at the bottom point, running down to the left: swinging as in the wind, pulled straight, or no tail." } },
    bows: { type: "number", min: 0, max: 2, step: 1, default: 2, label: { de: "Schleifen", en: "Bows" },
      describe: { de: "Anzahl der kurzen Schleifen quer über dem Schwanz, 0 bis 2; ohne Schwanz ohne Wirkung.", en: "Number of short bows across the tail, 0 to 2; no effect without a tail." } },
    spars: { type: "boolean", default: true, label: { de: "Stäbe", en: "Spars" },
      describe: { de: "Das Kreuz aus Längs- und Querstab im Drachen; ohne wirkt er schlichter. Ein kleiner Drachen bei kräftigem Strich hat dafür keinen Platz und bleibt schlicht.", en: "The cross of the long and the cross spar inside the kite; without it the kite looks plainer. A small kite at a bold stroke has no room for it and stays plain." } },
  },
  presets: {
    wind: { label: { de: "Im Wind", en: "In the wind" }, values: { tilt: 30, tail: "curved", bows: 2 } },
    calm: { label: { de: "Leichter Wind", en: "Light breeze" }, values: { tilt: 20, tail: "straight", bows: 1 } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { tail: "straight", bows: 0, spars: false, style: "filled" } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const drachen = (h: number): Part[] => {
      // The kite upright around the cross of its spars at (0, 0): the top 0.42 of the height above it, so the panes
      // above and below the cross spar are about the same size
      const w = p.span * h, a = 0.42 * h, b = h - a;
      const oben: Pt = [0, -a], rechts: Pt = [w / 2, 0], unten: Pt = [0, b], links: Pt = [-w / 2, 0];
      const drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, 0]);
      const teile: Part[] = [area(polygon(...drehen([oben, rechts, unten, links])))];
      // The top and bottom points are solid inside until the paper between their sides is 1.2 wide: a narrower tip
      // breaks up into specks at 24 px
      for (const [v, halb, s] of [[oben, Math.atan2(w / 2, a), 1], [unten, Math.atan2(w / 2, b), -1]] as const) {
        const t = (0.6 + hw / Math.cos(halb)) / Math.tan(halb), q = t * Math.tan(halb);
        teile.push(dot(polygon(...drehen([v, [-q, v[1] + s * t], [q, v[1] + s * t]]))));
      }
      if (p.spars) {
        // The spars float inside the outline: an end at distance d from a corner whose side leaves at angle φ to the
        // spar is d · sin φ from that side, and keeps clear room to it (spars that reach into the corners would leave
        // narrow wedges of paper that break up at 24 px)
        const frei = inkRadius(pen) + hw + 1;
        const ro = frei / Math.sin(Math.atan2(w / 2, a)), ru = frei / Math.sin(Math.atan2(w / 2, b)), rs = frei / Math.sin(Math.atan2(a, w / 2));
        // A small kite at a bold stroke has no room for them: there the kite stays plain rather than show a blot
        const x = w / 2 - rs, y0 = -a + ro, y1 = b - ru;
        if (x >= 0.5 && y0 <= -0.5 && y1 >= 0.5) teile.push(detail(line(...drehen([[0, y0], [0, y1]]))), detail(line(...drehen([[-x, 0], [x, 0]]))));
      }
      if (p.tail !== "none") {
        // The tail leaves the bottom point towards the lower left, along the kite's axis once it leans 45° or more. A
        // curved one swings out to one side and back, then runs straight where the bows are tied: each bow is a short
        // bar square to the tail, one every `sp` counted back from its end
        const [anfang] = drehen([unten]), sp = pen.width + 1.15, bogen = 0.25 * h, lang = bogen + p.bows * sp + 0.6, n = 16;
        const grund = Math.max((p.tilt * Math.PI) / 180, Math.PI / 4), biegt = p.tail === "curved" ? 0.45 : 0;
        const richtung = (u: number) => { const w2 = grund + biegt * Math.sin(Math.PI * Math.min(1, (u * lang) / bogen)); return [-Math.sin(w2), Math.cos(w2)]; };
        const pts: Pt[] = [anfang];
        for (let i = 1; i <= n; i++) { const [dx, dy] = richtung((i - 0.5) / n), q = pts[i - 1]; pts.push([q[0] + (dx * lang) / n, q[1] + (dy * lang) / n]); }
        teile.push(stroke(line(...pts)));
        for (let k = 0; k < p.bows; k++) {
          const u = 1 - (0.6 + (k + 0.3) * sp) / lang, i = Math.floor(u * n), f = u * n - i, [dx, dy] = richtung(u), e = hw + 1.1;
          const c: Pt = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
          teile.push(stroke(line([c[0] - dy * e, c[1] + dx * e], [c[0] + dy * e, c[1] - dx * e])));
        }
      }
      return teile;
    };
    return largest(8, 20, pen, drachen);
  },
});
