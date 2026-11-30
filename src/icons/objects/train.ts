import { circle, line, rect } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const train = defineIcon({
  id: "train",
  category: "objects",
  title: { de: "Zug", en: "Train" },
  description: {
    de: "Ein Zug von vorn mit Frontscheibe und zwei Scheinwerfern auf den Schienen, für Bahn, Bahnhof, Reise, Fahrplan und öffentlichen Verkehr.",
    en: "A train seen from the front with a windscreen and two headlights on the rails, for railway, station, travel, timetables and public transport.",
  },
  params: {
    width: {
      type: "number", min: 11, max: 16, step: 0.5, default: 14,
      label: { de: "Breite", en: "Width" },
      describe: {
        de: "Breite des Zuges in Rasterpunkten (von 24): 11 schmal wie eine Straßenbahn, 14 üblich, 16 breit.",
        en: "Width of the train in grid units (of 24): 11 narrow like a tram, 14 usual, 16 wide.",
      },
    },
    roof: {
      type: "number", min: 1, max: 5, step: 0.5, default: 3.5,
      label: { de: "Dach", en: "Roof" },
      describe: {
        de: "Radius der Ecken des Wagenkastens: 1 kantig wie eine Lok, 3,5 üblich, 5 rund wie ein Schnellzug.",
        en: "Radius of the corners of the body: 1 square like a locomotive, 3.5 usual, 5 round like a high-speed train.",
      },
    },
    windows: {
      type: "choice", options: ["one", "two"], default: "one",
      label: { de: "Scheibe", en: "Windscreen" },
      labels: { one: { de: "Eine", en: "One" }, two: { de: "Geteilt", en: "Split" } },
      describe: {
        de: "Eine breite Frontscheibe oder zwei Scheiben mit einem Steg dazwischen, wie bei älteren Zügen.",
        en: "One wide windscreen, or two panes with a bar between them like on older trains.",
      },
    },
    track: {
      type: "choice", options: ["rails", "none"], default: "rails",
      label: { de: "Gleis", en: "Track" },
      labels: { rails: { de: "Schienen", en: "Rails" }, none: { de: "Ohne", en: "None" } },
      describe: {
        de: "Zwei schräge Schienen unter dem Zug, die zum Betrachter hin auseinanderlaufen, oder keine.",
        en: "Two slanted rails under the train that spread towards the viewer, or none.",
      },
    },
  },
  presets: {
    train: { label: { de: "Zug", en: "Train" }, values: { windows: "one", track: "rails" } },
    tram: { label: { de: "Straßenbahn", en: "Tram" }, values: { width: 12, roof: 2, windows: "two" } },
    express: { label: { de: "Schnellzug", en: "Express" }, values: { roof: 5, track: "none" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, rand = pen.width + CLEAR;
    const zug = (w: number): Part[] => {
      const h = w * 1.05, x0 = 12 - w / 2, x1 = 12 + w / 2, y0 = 12 - h / 2 - 1.5, y1 = y0 + h;
      const r = Math.min(p.roof, w / 2 - rand - 0.5);
      const parts: Part[] = [area(rect(x0, y0, w, h, r))];
      // The windscreen in the upper part, solid, clear of the body's edge and its rounded corners
      const m = hw + CLEAR, sx0 = x0 + m + Math.max(0, r - m) * 0.4, sx1 = x1 - (sx0 - x0), sy0 = y0 + m + Math.max(0, r - m) * 0.3;
      const sh = h * 0.32, sr = Math.min(1, Math.max(0, r - m));
      if (p.windows === "two" && (sx1 - sx0 - CLEAR) / 2 >= 1.5) {
        const b = (sx1 - sx0 - CLEAR) / 2;
        parts.push(detail(rect(sx0, sy0, b, sh, sr), true), detail(rect(sx1 - b, sy0, b, sh, sr), true));
      } else parts.push(detail(rect(sx0, sy0, sx1 - sx0, sh, sr), true));
      // Two headlights near the bottom corners, clear of the windscreen, the edge and the rounded corners
      const lr = Math.max(0.8, pen.width * 0.5), ly = y1 - m - lr - Math.max(0, r - m) * 0.3, lx = x0 + m + lr + Math.max(0, r - m) * 0.4 + 0.3;
      if (ly - lr >= sy0 + sh + CLEAR) parts.push(detail(circle([lx, ly], lr), true), detail(circle([x1 - (lx - x0), ly], lr), true));
      // The rails: two lines from under the body down and outwards
      if (p.track === "rails") {
        const a = y1 + hw + CLEAR + inkRadius(pen), b = a + 3.2, ix = x0 + w * 0.22;
        parts.push(stroke(line([ix, a], [ix - 2, b])), stroke(line([x1 - (ix - x0), a], [x1 - (ix - x0) + 2, b])));
      }
      return parts;
    };
    return largest(8, p.width, pen, zug);
  },
});
