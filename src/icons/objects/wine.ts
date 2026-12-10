import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const wine = defineIcon({
  id: "wine", category: "objects",
  title: { de: "Wein", en: "Wine" },
  description: {
    de: "Ein Weinglas von der Seite: ein Kelch auf einem schlanken Stiel und einem breiten Fuß, mit Wein darin. Für Weinkarten, Weinberge, Weinstuben, Restaurants und Feste.",
    en: "A wine glass from the side: a bowl on a slim stem and a wide foot, with wine in it. For wine lists, vineyards, wine bars, restaurants and festivals.",
  },
  params: {
    shape: { type: "choice", options: ["round", "tulip", "flute"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "Rund", en: "Round" }, tulip: { de: "Tulpe", en: "Tulip" }, flute: { de: "Flöte", en: "Flute" } },
      describe: { de: "Form des Kelchs: rund wie ein Rotweinglas, eine Tulpe mit engerem Rand wie ein Weißweinglas, oder eine schmale, hohe Flöte wie ein Sektglas.", en: "Shape of the bowl: round like a red wine glass, a tulip with a narrower rim like a white wine glass, or a slim tall flute like a sparkling wine glass." } },
    width: { type: "number", min: 8, max: 13, step: 0.5, default: 11, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Kelchs an der weitesten Stelle in Rasterpunkten (von 24): 8 schmal, 11 üblich, 13 ein großer Ballon; die Flöte ist halb so breit.", en: "Width of the bowl at its widest in grid units (of 24): 8 slim, 11 usual, 13 a large balloon; the flute is half as wide." } },
    depth: { type: "number", min: 6, max: 11, step: 0.5, default: 9, label: { de: "Kelchhöhe", en: "Bowl depth" },
      describe: { de: "Höhe des Kelchs vom Rand bis zum Stiel in Rasterpunkten: 6 flach, 9 üblich, 11 tief.", en: "Height of the bowl from the rim to the stem in grid units: 6 shallow, 9 usual, 11 deep." } },
    stem: { type: "number", min: 3, max: 9, step: 0.5, default: 6, label: { de: "Stiel", en: "Stem" },
      describe: { de: "Länge des Stiels zwischen Kelch und Fuß in Rasterpunkten: 3 kurz wie ein Kelchglas, 6 üblich, 9 lang und elegant.", en: "Length of the stem between bowl and foot in grid units: 3 short like a goblet, 6 usual, 9 long and elegant." } },
    fill: { type: "number", min: 0, max: 0.7, step: 0.05, default: 0.45, label: { de: "Füllung", en: "Fill" },
      describe: { de: "Wie hoch der Wein im Kelch steht, als Anteil der Kelchhöhe: 0 leer, 0,45 gut eingeschenkt, 0,7 fast voll.", en: "How high the wine stands in the bowl, as a share of the bowl depth: 0 empty, 0.45 a good pour, 0.7 nearly full." } },
  },
  presets: {
    "red-wine": { label: { de: "Rotwein", en: "Red wine" }, values: { shape: "round" } },
    "white-wine": { label: { de: "Weißwein", en: "White wine" }, values: { shape: "tulip", width: 9.5, depth: 9.5, fill: 0.35 } },
    sparkling: { label: { de: "Sekt", en: "Sparkling wine" }, values: { shape: "flute", width: 12, depth: 11, stem: 5, fill: 0.45 } },
    empty: { label: { de: "Leeres Glas", en: "Empty glass" }, values: { fill: 0, style: "outline" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const glas = (f: number): Part[] => {
      // Rim at y = 0, bowl bottom at y = D, foot at y = D + stem; the right half of the bowl from the rim down to the
      // bottom, mirrored
      const D = p.depth * f, R = (p.width * f * (p.shape === "flute" ? 0.5 : 1)) / 2, fuss = Math.max(w + 0.3, 1.2 * f);
      const S = Math.max(p.stem * f, w + CLEAR), F = Math.max(R * 1.4, 2.5 * w + 2);
      const rechts: Pt[] = [];
      if (p.shape === "round") {
        // Straight sides for the upper third, then a half ellipse to the bottom
        const m = D * 0.3;
        rechts.push([R, 0]);
        for (let i = 0; i <= 8; i++) { const a = (Math.PI / 2) * (i / 8), x = Math.cos(a), y = Math.sin(a); rechts.push([R * x, m + (D - m) * y]); }
      } else if (p.shape === "tulip") {
        // A rim narrower than the belly at 45 % of the depth, then a half ellipse to the bottom
        const m = D * 0.45;
        for (let i = 0; i < 4; i++) { const t = i / 4; rechts.push([R * (0.78 + 0.22 * Math.sin((t * Math.PI) / 2)), m * t]); }
        for (let i = 0; i <= 8; i++) { const a = (Math.PI / 2) * (i / 8), x = Math.cos(a), y = Math.sin(a); rechts.push([R * x, m + (D - m) * y]); }
      } else {
        // Nearly straight sides that close in a short round bottom
        const m = D * 0.75;
        for (let i = 0; i < 4; i++) { const t = i / 4; rechts.push([R * (1 - 0.12 * t), m * t]); }
        for (let i = 0; i <= 6; i++) { const a = (Math.PI / 2) * (i / 6), x = Math.cos(a), y = Math.sin(a); rechts.push([R * 0.88 * x, m + (D - m) * y]); }
      }
      const umriss = [...rechts, ...rechts.slice(0, -1).map(([x, y]): Pt => [-x, y]).reverse()];
      const teile: Part[] = [area(polygon(...umriss.map(([x, y]): Pt => [x + 12, y])))];
      if (p.fill > 0) {
        // The wine is solid up to its level; the paper above it stays at least a clear gap tall under the rim
        const yl = Math.min(D * (1 - p.fill), D - w - 0.6);
        const oben = Math.max(yl, hw + CLEAR + hw);
        if (oben < D - 0.5) {
          const halb = (y: number) => {
            for (let i = 1; i < rechts.length; i++) {
              const [x0, y0] = rechts[i - 1], [x1, y1] = rechts[i];
              if (y >= y0 && y <= y1) return y1 > y0 ? x0 + ((x1 - x0) * (y - y0)) / (y1 - y0) : x1;
            }
            return 0;
          };
          const unten = rechts.filter(([, y]) => y > oben);
          const wein: Pt[] = [[halb(oben), oben], ...unten, ...unten.slice(0, -1).map(([x, y]): Pt => [-x, y]).reverse(), [-halb(oben), oben]];
          teile.push(dot(polygon(...wein.map(([x, y]): Pt => [x + 12, y]))));
        }
      }
      // The stem from the bottom of the bowl down into the foot, and the foot as a solid lens
      teile.push(stroke(line([12, D], [12, D + S + fuss / 2])));
      teile.push(dot(polygon([12 - F, D + S + fuss], [12 - F * 0.9, D + S + fuss * 0.35], [12 - w, D + S], [12 + w, D + S], [12 + F * 0.9, D + S + fuss * 0.35], [12 + F, D + S + fuss])));
      return teile;
    };
    return largest(0.4, 1, pen, glas);
  },
});
