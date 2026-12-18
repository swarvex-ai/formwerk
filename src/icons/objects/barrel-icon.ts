import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const barrelIcon = defineIcon({
  id: "barrel-icon", category: "objects",
  title: { de: "Fass", en: "Barrel" },
  description: {
    de: "Ein Holzfass von der Seite mit bauchigen Dauben und Eisenreifen: für Wein, Bier, Keller, Lager, Vorräte, Brauereien und Böttcher.",
    en: "A wooden barrel seen from the side with bulging staves and iron hoops: for wine, beer, cellars, storage, supplies, breweries and coopers.",
  },
  params: {
    height: { type: "number", min: 14, max: 20, step: 0.5, default: 19, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Fasses in Rasterpunkten (von 24): 14 gedrungen wie ein kleines Fässchen, 19 üblich, 20 so hoch wie möglich.", en: "Height of the barrel in grid units (of 24): 14 squat like a small keg, 19 usual, 20 as tall as it gets." } },
    width: { type: "number", min: 0.6, max: 0.95, step: 0.05, default: 0.8, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite am Bauch als Anteil der Höhe: 0,6 schlank wie ein hohes Weinfass, 0,8 üblich, 0,95 fast so breit wie hoch wie ein Bierfässchen.", en: "Width at the belly as a share of the height: 0.6 slim like a tall wine cask, 0.8 usual, 0.95 almost as wide as tall like a beer keg." } },
    bulge: { type: "number", min: 0, max: 0.25, step: 0.05, default: 0.15, label: { de: "Bauch", en: "Bulge" },
      describe: { de: "Wie viel schmaler die Enden als der Bauch sind: 0 gerade wie ein Bottich, 0,15 wie ein übliches Fass, 0,25 stark gewölbt.", en: "How much narrower the ends are than the belly: 0 straight like a tub, 0.15 like a usual barrel, 0.25 strongly curved." } },
    hoops: { type: "integer", min: 2, max: 4, default: 4, label: { de: "Reifen", en: "Hoops" },
      describe: { de: "Zahl der Eisenreifen: 2 je einer nahe den Enden, 3 dazu einer am Bauch, 4 je zwei nahe den Enden wie an einem Weinfass; auf niedrigen Fässern nur so viele, wie Platz haben.", en: "Number of iron hoops: 2 one near each end, 3 with one more at the belly, 4 two near each end as on a wine cask; on low barrels only as many as fit." } },
  },
  presets: {
    "wine-cask": { label: { de: "Weinfass", en: "Wine cask" }, values: { width: 0.75, bulge: 0.2, hoops: 4 } },
    keg: { label: { de: "Bierfässchen", en: "Beer keg" }, values: { height: 15, width: 0.9, hoops: 3 } },
    "water-barrel": { label: { de: "Wasserfass", en: "Water barrel" }, values: { width: 0.7, bulge: 0.1, hoops: 3 } },
  },
  build(p, pen) {
    const step = pen.width + CLEAR;
    const fass = (h: number): Part[] => {
      // Ink box from y = 0 to h, centred on x = 0; half width at height y follows a parabola from the ends to the belly
      const wb = (p.width * h) / 2, we = wb * (1 - p.bulge);
      const halb = (y: number) => wb - (wb - we) * ((2 * y) / h - 1) ** 2;
      const seite = (s: number): Pt[] => Array.from({ length: 13 }, (_, i): Pt => [s * halb((h * i) / 12), (h * i) / 12]);
      const parts: Part[] = [area(polygon(...seite(1), ...seite(-1).reverse()))];
      // Hoops: straight across the body and 0.75 pen past both sides (lugs in outline, a clean cut when filled).
      // The end hoops sit one step from the top and the bottom; pairs only where they keep a step apart, the belly
      // hoop a little more.
      const a0 = step, a1 = h - step, lage = [a0, a1];
      if (p.hoops === 4 && a1 - a0 >= 3 * step) lage.push(a0 + step, a1 - step);
      else if (p.hoops >= 3 && a1 - a0 >= 2 * step + 1.5) lage.push((a0 + a1) / 2);
      for (const y of lage) {
        const x = halb(y) + 0.75 * pen.width;
        parts.push(detail(line([-x, y], [x, y])));
      }
      return parts;
    };
    return largest(10, p.height, pen, fass);
  },
});
