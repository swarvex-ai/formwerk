import { circle, line, onCircle, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const shower = defineIcon({
  id: "shower", category: "objects",
  title: { de: "Dusche", en: "Shower" },
  description: {
    de: "Ein Duschkopf an seinem Rohr mit Wasserstrahlen oder Tropfen, für Bad, Hotelzimmer, Wohnungsangebote, Sanitär, Hygiene und Wellness.",
    en: "A shower head on its pipe with jets or drops of water, for bathrooms, hotel rooms, flat listings, plumbing, hygiene and wellness.",
  },
  params: {
    size: { type: "number", min: 8, max: 14, step: 1, default: 12, label: { de: "Größe", en: "Size" },
      describe: { de: "Breite des Duschkopfs in Rasterpunkten (von 24): 8 ein kleiner Kopf, 12 üblich, 14 ein großer; Rohr und Wasser wachsen mit, das Ganze bleibt im Raster.", en: "Width of the shower head in grid units (of 24): 8 a small head, 12 usual, 14 a large one; the pipe and the water grow with it, and the whole stays inside the grid." } },
    head: { type: "choice", options: ["dome", "rain"], default: "dome", label: { de: "Kopf", en: "Head" },
      labels: { dome: { de: "Gewölbt", en: "Dome" }, rain: { de: "Flach", en: "Rain" } },
      describe: { de: "Form des Duschkopfs: gewölbt wie ein üblicher Brausekopf, flach und breit wie eine Regendusche.", en: "Shape of the shower head: a dome like a usual shower rose, flat and wide like a rain shower." } },
    mount: { type: "choice", options: ["ceiling", "wall"], default: "wall", label: { de: "Rohr", en: "Pipe" },
      labels: { ceiling: { de: "Von oben", en: "Ceiling" }, wall: { de: "Aus der Wand", en: "Wall" } },
      describe: { de: "Woher das Rohr kommt: gerade von oben aus der Decke oder als Winkel von links aus der Wand.", en: "Where the pipe comes from: straight down from the ceiling, or as a bend from the wall on the left." } },
    water: { type: "choice", options: ["jets", "drops", "none"], default: "jets", label: { de: "Wasser", en: "Water" },
      labels: { jets: { de: "Strahlen", en: "Jets" }, drops: { de: "Tropfen", en: "Drops" }, none: { de: "Keins", en: "None" } },
      describe: { de: "Was unter dem Kopf fällt: gefächerte Wasserstrahlen, versetzte Tropfen oder nichts für eine abgestellte Dusche.", en: "What falls below the head: fanned jets of water, staggered drops, or nothing for a shower that is off." } },
    streams: { type: "choice", options: ["3", "4", "5"], default: "3", label: { de: "Anzahl", en: "Count" },
      labels: { "3": { de: "Drei", en: "Three" }, "4": { de: "Vier", en: "Four" }, "5": { de: "Fünf", en: "Five" } },
      describe: { de: "Anzahl der Strahlen oder Tropfen: 3 üblich, 5 eine kräftige Dusche; bei kleinem Kopf und dickem Strich passen weniger.", en: "Number of jets or drops: 3 usual, 5 a strong shower; with a small head and a bold stroke fewer fit." } },
  },
  presets: {
    bathroom: { label: { de: "Bad", en: "Bathroom" }, values: { mount: "wall" } },
    rain: { label: { de: "Regendusche", en: "Rain shower" }, values: { head: "rain", mount: "ceiling", water: "drops", streams: "4" } },
    off: { label: { de: "Aus", en: "Off" }, values: { water: "none", size: 14 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, ink = inkRadius(pen);
    const dusche = (w: number): Part[] => {
      // The head's top at y = 0, its spray face at y = hh
      const teile: Part[] = [];
      let hh: number;
      if (p.head === "dome") {
        hh = 0.42 * w;
        teile.push(area(polygon(...Array.from({ length: 17 }, (_, i): Pt => {
          const [x, y] = onCircle([0, 0], 1, -90 + i * 11.25);
          return [(w / 2) * x, hh + hh * y];
        }))));
      } else {
        hh = pen.width + 1.6;
        teile.push(area(rect(-w / 2, 0, w, hh, Math.min(1.2, hh / 2))));
      }
      // The pipe meets the top of the head: straight up, or up and bent to the left with a round elbow
      const A = 0.4 * w;
      if (p.mount === "ceiling") teile.push(stroke(line([0, 0], [0, -A])));
      else {
        const rc = Math.max(1.5, hw + 0.5), L = 0.55 * w;
        teile.push(stroke(line([0, 0], ...Array.from({ length: 7 }, (_, i) => {
          const [x, y] = onCircle([-rc, -A + rc], rc, 90 - i * 15);
          return [x, y] as Pt;
        }), [-L, -A])));
      }
      if (p.water !== "none") {
        // Columns spaced so neighbours stay clear at the boldest pen; fewer when they do not fit under the head
        const y0 = hh + hw + ink + CLEAR, D = 0.45 * w;
        let n = Number(p.streams), s = 0;
        const minS = pen.width + CLEAR + 0.2;
        const r = hw + 0.35, dy = Math.max(D / 2, 2 * r + CLEAR + 0.6);
        // Drops sit in a zigzag: neighbours one row apart, every second one level
        const clear = (d: number) => (p.water === "jets" ? d >= minS : 2 * d >= 2 * r + CLEAR + 0.6 && Math.hypot(d, dy) >= 2 * r + CLEAR + 0.6);
        for (; n > 1; n--) { s = (0.9 * w) / (n - 1); if (clear(s)) break; }
        const xs = Array.from({ length: n }, (_, k) => (k - (n - 1) / 2) * s);
        if (p.water === "jets") {
          for (const x of xs) teile.push(stroke(line([x, y0 + hw], [x * 1.25, y0 + hw + D])));
        } else {
          xs.forEach((x, k) => teile.push(dot(circle([x, y0 + r + (k % 2) * dy], r))));
        }
      }
      return teile;
    };
    return largest(6, p.size, pen, dusche);
  },
});
