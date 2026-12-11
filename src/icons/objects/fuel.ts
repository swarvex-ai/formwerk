import { line, polygon, rect } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const fuel = defineIcon({
  id: "fuel", category: "objects",
  title: { de: "Tankstelle", en: "Fuel" },
  description: {
    de: "Eine Zapfsäule mit Anzeigefenster, aus deren Seite ein Schlauch hinaus und hinauf zur Zapfpistole führt; für Tankstellen, Kraftstoff, Tankanzeigen, Karten und Fahrzeuge.",
    en: "A fuel pump with a display window, with a hose leaving its side and running up to the nozzle; for petrol stations, fuel, fuel gauges, maps and vehicles.",
  },
  params: {
    width: { type: "number", min: 0.45, max: 0.7, step: 0.05, default: 0.55, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Säule als Anteil ihrer Höhe: 0,45 eine schlanke Säule, 0,55 üblich, 0,7 ein breiter Kasten.", en: "Width of the pump as a share of its height: 0.45 a slim pump, 0.55 usual, 0.7 a wide cabinet." } },
    reach: { type: "number", min: 0.15, max: 0.35, step: 0.05, default: 0.25, label: { de: "Schlauch", en: "Hose" },
      describe: { de: "Wie weit der Schlauch rechts neben der Säule hinaufführt, als Anteil ihrer Höhe: 0,15 dicht an der Säule, 0,25 üblich, 0,35 weit ausladend.", en: "How far to the right of the pump the hose runs up, as a share of its height: 0.15 close to the pump, 0.25 usual, 0.35 reaching far out." } },
    window: { type: "number", min: 0.2, max: 0.4, step: 0.05, default: 0.3, label: { de: "Anzeige", en: "Display" },
      describe: { de: "Höhe des Anzeigefensters oben in der Säule als Anteil ihrer Höhe: 0,2 ein schmaler Streifen, 0,3 üblich, 0,4 eine große Anzeige.", en: "Height of the display window at the top of the pump as a share of its height: 0.2 a narrow strip, 0.3 usual, 0.4 a large display." } },
    base: { type: "boolean", default: true, label: { de: "Sockel", en: "Base" },
      describe: { de: "An: die Säule steht auf einem breiteren Sockel. Aus: sie endet unten gerade.", en: "On: the pump stands on a wider base. Off: it ends straight at the bottom." } },
  },
  presets: {
    "fuel-pump": { label: { de: "Zapfsäule", en: "Fuel pump" }, values: { base: true } },
    "slim-pump": { label: { de: "Schlanke Säule", en: "Slim pump" }, values: { width: 0.45, reach: 0.3, window: 0.25 } },
    "wide-pump": { label: { de: "Breite Säule", en: "Wide pump" }, values: { width: 0.7, reach: 0.15, window: 0.4, base: false } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const saeule = (H: number): Part[] => {
      // y down: the top of the pump at y = 0, its bottom at y = H, its left side at x = 0
      const W = p.width * H, sb = p.base ? pen.width + 0.6 : 0, unten = H - sb;
      const parts: Part[] = [area(rect(0, 0, W, unten, Math.min(1.5, W * 0.15)))];
      if (p.base) parts.push(dot(rect(-1, unten - hw, W + 2, sb + hw, 0.3)));
      // The display window: a filled cut-out at the top, apart from the outline by more than CLEAR
      const m = hw + CLEAR + 0.4, wh = Math.min(p.window * H, unten * 0.5 - m);
      if (W - 2 * m >= 1 && wh >= 1.2) parts.push(detail(rect(m, m, W - 2 * m, wh), true));
      // The hose leaves the right side low down, runs out and up beside the pump, kept clear of its outline
      const xr = W + Math.max(p.reach * H, 2 * hw + CLEAR + 0.6), y1 = Math.min(unten * 0.72, unten - pen.width - CLEAR - 0.5), y2 = Math.max(H * 0.1, pen.width + 0.8);
      parts.push(stroke(line([W, y1], [xr, y1], [xr, y2])));
      // The nozzle: a solid block from the top of the hose, sloping down to the left towards the pump
      const xl = W + hw + CLEAR + 0.4, t = pen.width + 1.2, fall = Math.max(0, Math.min(1.6 + pen.width, y1 - y2 - t - CLEAR - 0.5));
      parts.push(dot(polygon([xr + hw, y2 - hw], [xr + hw, y2 - hw + t], [xl, y2 - hw + t + fall], [xl, y2 - hw + fall])));
      return parts;
    };
    return largest(8, 21.5, pen, saeule);
  },
});
