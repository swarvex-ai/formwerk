import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { largest } from "../shared";

export const map = defineIcon({
  id: "map", category: "objects",
  title: { de: "Karte", en: "Map" },
  description: {
    de: "Eine aufgeklappte Landkarte, im Zickzack gefaltet, mit Falzen zwischen den Feldern, für Karten, Routen, Orte, Reisen und Erkunden.",
    en: "An opened map folded in a zigzag, with creases between its panels, for maps, routes, places, travel and exploring.",
  },
  params: {
    panels: { type: "integer", min: 3, max: 4, default: 3, label: { de: "Felder", en: "Panels" },
      describe: { de: "In wie viele Felder die Karte gefaltet ist: 3 üblich, 4 eine länger gefaltete Karte mit schmaleren Feldern.", en: "How many panels the map is folded into: 3 usual, 4 a longer folded map with narrower panels." } },
    fold: { type: "number", min: 1, max: 4, step: 0.5, default: 3, label: { de: "Faltung", en: "Fold" },
      describe: { de: "Wie weit die Felder abwechselnd hoch und tief stehen, in Rasterpunkten (von 24): 1 fast flach ausgebreitet, 3 üblich, 4 kräftig gefaltet.", en: "How far the panels stand alternately high and low, in grid units (of 24): 1 laid out almost flat, 3 usual, 4 strongly folded." } },
    height: { type: "number", min: 0.7, max: 1, step: 0.05, default: 0.85, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe der Karte als Anteil ihrer Breite: 0,7 breit und flach, 0,85 üblich, 1 so hoch wie breit.", en: "Height of the map as a share of its width: 0.7 wide and low, 0.85 usual, 1 as high as wide." } },
  },
  presets: {
    travel: { label: { de: "Reisekarte", en: "Travel map" }, values: { fold: 4, height: 0.9 } },
    "road-map": { label: { de: "Straßenkarte", en: "Road map" }, values: { panels: 4, fold: 2, height: 0.75 } },
    flat: { label: { de: "Ausgebreitete Karte", en: "Spread-out map" }, values: { fold: 1, height: 0.8 } },
  },
  build(p, pen) {
    const n = p.panels;
    const karte = (w: number): Part[] => {
      const h = w * p.height, f = Math.min(p.fold, h * 0.3, 0.55 * w / n), x0 = 12 - w / 2, yt = 12 - h / 2, yb = yt + h, pw = w / n;
      // Fold i stands high at the top and the bottom when i is odd, low when it is even
      const oben = (i: number): Pt => [x0 + i * pw, i % 2 ? yt : yt + f];
      const unten = (i: number): Pt => [x0 + i * pw, i % 2 ? yb - f : yb];
      const ks = Array.from({ length: n + 1 }, (_, i) => i);
      const teile: Part[] = [area(polygon(...ks.map(oben), ...ks.map(unten).reverse()))];
      // The creases run from fold to fold; cut out of a filled map they stop at the inner edge of the outline
      const ein = p.style === "filled" ? Math.max(pen.width, 1.5) : 0;
      for (let i = 1; i < n; i++) teile.push(detail(line([oben(i)[0], oben(i)[1] + ein], [unten(i)[0], unten(i)[1] - ein])));
      return teile;
    };
    return largest(10, 21.5, pen, karte);
  },
});
