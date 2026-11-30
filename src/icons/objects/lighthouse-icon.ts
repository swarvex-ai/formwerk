import { polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const lighthouseIcon = defineIcon({
  id: "lighthouse-icon", category: "objects",
  title: { de: "Leuchtturm", en: "Lighthouse" },
  description: {
    de: "Ein Leuchtturm mit schmaler werdendem Turm, Ringen, Umgang und Laterne unter einer Kuppel, auf Wunsch mit Lichtstrahlen; für Küste, Hafen, Seefahrt, Orientierung und Wegweiser.",
    en: "A lighthouse with a tapering tower, bands, a gallery and a lantern under a dome, with beams of light if wanted; for coasts, harbours, seafaring, orientation and guidance.",
  },
  params: {
    height: { type: "number", min: 14, max: 20, step: 0.5, default: 20, label: { de: "Höhe", en: "Height" },
      describe: { de: "Gesamthöhe bis zur Kuppel in Rasterpunkten (von 24): 14 gedrungen wie ein Molenfeuer, 20 so hoch wie möglich.", en: "Total height up to the dome in grid units (of 24): 14 squat like a harbour light, 20 as tall as it gets." } },
    width: { type: "number", min: 7, max: 11, step: 0.5, default: 9, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Turms am Fuß in Rasterpunkten (von 24): 7 schlank, 9 üblich, 11 breit; oben ist er gut halb so breit.", en: "Width of the tower at its foot in grid units (of 24): 7 slim, 9 usual, 11 wide; at the top it is a little more than half as wide." } },
    bands: { type: "choice", options: ["none", "one", "two"], default: "two", label: { de: "Ringe", en: "Bands" },
      labels: { none: { de: "Ohne", en: "None" }, one: { de: "Einer", en: "One" }, two: { de: "Zwei", en: "Two" } },
      describe: { de: "Wie viele farbige Ringe den Turm umlaufen: keiner wie ein weißer Turm, einer oder zwei wie die rot-weißen Türme an der Nordsee; ein kurzer Turm mit kräftigem Strich zeigt weniger Ringe, damit sie lesbar bleiben.", en: "How many coloured bands run round the tower: none like a white tower, one, or two like the red and white towers on the North Sea; a short tower with a strong stroke shows fewer bands so they stay readable." } },
    beams: { type: "choice", options: ["none", "rays"], default: "rays", label: { de: "Strahlen", en: "Beams" },
      labels: { none: { de: "Ohne", en: "None" }, rays: { de: "Strahlen", en: "Rays" } },
      describe: { de: "Ohne Licht oder mit einem Lichtstrahl zu jeder Seite der Laterne; mit Strahlen wird der Turm etwas kleiner, damit alles ins Raster passt.", en: "No light, or a beam of light on each side of the lantern; with beams the tower gets a little smaller so that everything fits the grid." } },
  },
  presets: {
    "north-sea": { label: { de: "Nordsee", en: "North Sea" }, values: { bands: "two", beams: "rays" } },
    "harbour-light": { label: { de: "Molenfeuer", en: "Harbour light" }, values: { height: 16, width: 8, bands: "one", beams: "none" } },
    "white-tower": { label: { de: "Weißer Turm", en: "White tower" }, values: { width: 10, bands: "none", beams: "none" } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const turm = (h: number): Part[] => {
      // Top of the ink box at y = 0 (top of the dome), the foot at y = h, centred on x = 0
      const wb = p.width, wt = Math.max(pen.width + 2 * CLEAR + 1, wb * 0.58);
      const wl = Math.max(pen.width + 2.5, wt * 0.75), rl = wl / 2;
      // A solid dome (a hollow one has no room inside), the lantern with its window, a solid gallery, the tower
      const kuppel = (i: number): Pt => [-rl * Math.cos((Math.PI * i) / 8), rl - rl * Math.sin((Math.PI * i) / 8)];
      const hl = pen.width + 1.8, yl = rl, yg = yl + hl, gh = pen.width + 0.4, yt = yg + gh;
      const parts: Part[] = [];
      parts.push(dot(polygon(...Array.from({ length: 9 }, (_, i) => kuppel(i)))));
      parts.push(area(rect(-rl, yl, wl, hl)));
      parts.push(dot(rect(-(wt / 2 + 0.9), yg, wt + 1.8, gh)));
      parts.push(area(polygon([-wt / 2, yt], [wt / 2, yt], [wb / 2, h], [-wb / 2, h])));
      // Bands right across the tower, joining its outline, with at least CLEAR + 0.3 of paper between them;
      // fewer bands where the tower is too short for all of them
      const halb = (y: number) => wt / 2 + ((wb - wt) / 2) * ((y - yt) / (h - yt));
      const frei = h - yt - pen.width, bh = pen.width * 0.5 + 0.7;
      let n = p.bands === "two" ? 2 : p.bands === "one" ? 1 : 0;
      while (n > 0 && (frei - n * bh) / (n + 1) < CLEAR + 0.3) n--;
      const g = (frei - n * bh) / (n + 1);
      // Filled, a band is cut out of the tower: it stops short of the sides so they keep 1.2 of ink
      const rand = p.style === "filled" ? Math.max(0, 1.2 - hw) : 0;
      for (let k = 0; k < n; k++) {
        const y0 = yt + hw + g + k * (bh + g), y1 = y0 + bh;
        const a = halb(y0) - rand, b = halb(y1) - rand;
        parts.push(detail(polygon([-a, y0], [a, y0], [b, y1], [-b, y1]), true));
      }
      if (p.beams === "rays") {
        // A solid beam on each side, widening outwards: its lower edge level and clear of the gallery
        const x0 = rl + hw + CLEAR + inkRadius(pen), len = 2.6, lo = yg - pen.width - CLEAR;
        for (const s of [-1, 1]) parts.push(dot(polygon([s * x0, lo], [s * x0, lo - 0.8], [s * (x0 + len - 0.5), lo - 3.2], [s * (x0 + len), lo - 2.6], [s * (x0 + len), lo])));
      }
      return parts;
    };
    return largest(10, p.height, pen, turm);
  },
});
