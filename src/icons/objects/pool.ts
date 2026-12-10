import { GRID, line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, gap, stroke, type Part } from "../define";
import { CLEAR, EDGE, largest } from "../shared";

export const pool = defineIcon({
  id: "pool", category: "objects",
  title: { de: "Schwimmbad", en: "Swimming pool" },
  description: {
    de: "Eine Beckenleiter mit zwei gebogenen Handläufen über welligem Wasser: für Schwimmbäder, Hotels mit Pool, Freibäder, Wassersport und Ferienwohnungen.",
    en: "A pool ladder with two bent hand rails over wavy water: for swimming pools, hotels with a pool, open-air baths, water sports and holiday flats.",
  },
  params: {
    size: { type: "number", min: 14, max: 20, step: 1, default: 20, label: { de: "Größe", en: "Size" },
      describe: { de: "Breite des Wassers in Rasterpunkten (von 24): 14 ein schmales Becken, 20 üblich; die Leiter wächst mit, das Ganze bleibt im Raster.", en: "Width of the water in grid units (of 24): 14 a narrow pool, 20 usual; the ladder grows with it, and the whole stays inside the grid." } },
    crests: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Wellen", en: "Waves" },
      describe: { de: "Wie viele Wellenberge die Wasseroberfläche hat: 2 ruhiges Wasser mit langen Wellen, 3 üblich, 4 kurze, bewegte Wellen.", en: "How many wave crests the water surface has: 2 calm water with long waves, 3 usual, 4 short, choppy waves." } },
    rungs: { type: "choice", options: ["1", "2", "3"], default: "2", label: { de: "Stufen", en: "Steps" },
      labels: { "1": { de: "Eine", en: "One" }, "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" } },
      describe: { de: "Wie viele Stufen zwischen den Handläufen über dem Wasser zu sehen sind; bei dickem Strich passen weniger.", en: "How many steps show between the hand rails above the water; with a bold stroke fewer fit." } },
    place: { type: "choice", options: ["left", "middle", "right"], default: "middle", label: { de: "Leiter", en: "Ladder" },
      labels: { left: { de: "Links", en: "Left" }, middle: { de: "Mitte", en: "Middle" }, right: { de: "Rechts", en: "Right" } },
      describe: { de: "Wo die Leiter über dem Wasser steht: am linken Rand, in der Mitte oder am rechten Rand des Beckens.", en: "Where the ladder stands over the water: at the left edge, in the middle or at the right edge of the pool." } },
  },
  presets: {
    pool: { label: { de: "Schwimmbad", en: "Pool" }, values: { place: "middle" } },
    hotel: { label: { de: "Hotelpool", en: "Hotel pool" }, values: { crests: 2, rungs: "3", place: "left", style: "duotone" } },
    lido: { label: { de: "Freibad", en: "Lido" }, values: { crests: 4, rungs: "1", style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bild = (W: number): Part[] => {
      const teile: Part[] = [];
      // The water: a wavy surface around y = 0 (crests at y = -A at both ends), straight sides, a flat bottom
      const n = p.crests, A = 0.7 + 0.15 * w, yIn = A + 0.6, D = Math.max(0.22 * W + hw, yIn + w + CLEAR);
      const top = Array.from({ length: 12 * n + 1 }, (_, i): Pt => {
        const x = -W / 2 + (W * i) / (12 * n);
        return [x, -A * Math.cos((2 * Math.PI * n * (x + W / 2)) / W)];
      });
      teile.push(area(polygon(...top, [W / 2, D], [-W / 2, D])));
      // The ladder: two rails that rise out of the water and bend over to the left like hooks; the right hook's end
      // stays clear of the left rail, and the outer rail keeps paper between its clear margin and the pool's side
      const rc = Math.max(1.3, hw + 0.6), m = w + CLEAR + 1.3;
      const g = Math.max(0.36 * W, 2 * rc + w + CLEAR);
      const xc = p.place === "left" ? -W / 2 + m + g / 2 : p.place === "right" ? W / 2 - m - g / 2 : 0;
      // Steps from just above the crests upward, then the hooks above the top step; fewer steps when the whole would
      // not fit the height of the grid
      const pitch = w + CLEAR + 0.6, yLast = -A - w - CLEAR, hoch = (j: number) => w + rc + CLEAR + (j - 1) * pitch + w + CLEAR + 2 * A + D + w;
      let k = Number(p.rungs);
      while (k > 1 && hoch(k) > GRID - 2 * EDGE) k--;
      const yT = yLast - (k - 1) * pitch - (rc + w + CLEAR);
      for (const x of [xc - g / 2, xc + g / 2]) {
        const bogen = Array.from({ length: 13 }, (_, i) => onCircle([x - rc, yT + rc], rc, 90 - i * 15));
        teile.push(gap(line([x, yIn], [x, -A - 0.5])));
        teile.push(stroke(line([x, yIn], ...bogen)));
      }
      for (let i = 0; i < k; i++) teile.push(stroke(line([xc - g / 2, yLast - i * pitch], [xc + g / 2, yLast - i * pitch])));
      return teile;
    };
    return largest(8, p.size, pen, bild);
  },
});
