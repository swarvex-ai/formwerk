import { line, polygon, rect } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const museum = defineIcon({
  id: "museum", category: "objects",
  title: { de: "Museum", en: "Museum" },
  description: {
    de: "Ein Museum mit Säulen unter einem dreieckigen Giebel, auf einem Sockel und auf Wunsch mit Stufen; für Museen, Ausstellungen, Geschichte, Kultur, Banken und Behörden.",
    en: "A museum with columns under a triangular pediment, on a plinth and with steps if wanted; for museums, exhibitions, history, culture, banks and public offices.",
  },
  params: {
    columns: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Säulen", en: "Columns" },
      describe: { de: "Wie viele Säulen den Giebel tragen: 3 ein kleiner Bau, 4 üblich, 5 eine breite Halle.", en: "How many columns carry the pediment: 3 a small building, 4 usual, 5 a wide hall." } },
    pitch: { type: "number", min: 12, max: 24, step: 2, default: 18, unit: "°", label: { de: "Giebelneigung", en: "Pediment pitch" },
      describe: { de: "Neigung des Giebels: 12° flach wie an einem griechischen Tempel, 18° üblich, 24° steil.", en: "Slope of the pediment: 12° flat like on a Greek temple, 18° usual, 24° steep." } },
    height: { type: "number", min: 0.4, max: 0.8, step: 0.05, default: 0.55, label: { de: "Säulenhöhe", en: "Column height" },
      describe: { de: "Höhe der Säulen als Anteil der Breite des Baus: 0,4 gedrungen, 0,55 üblich, 0,8 hoch und schlank.", en: "Height of the columns as a share of the building's width: 0.4 squat, 0.55 usual, 0.8 tall and slender." } },
    steps: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Stufen", en: "Steps" },
      describe: { de: "Stufen unter dem Sockel, jede breiter als die darüber: 0 keine, 1 üblich, 2 eine Freitreppe.", en: "Steps under the plinth, each wider than the one above: 0 none, 1 usual, 2 a grand flight of steps." } },
  },
  presets: {
    temple: { label: { de: "Tempel", en: "Temple" }, values: { columns: 5, pitch: 12, height: 0.45, steps: 2 } },
    "town-hall": { label: { de: "Rathaus", en: "Town hall" }, values: { columns: 3, pitch: 24, height: 0.7, steps: 0 } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2;
    const bau = (f: number): Part[] => {
      // Columns at least a pen and a clear margin apart, the roof one margin past the outer columns
      const abstand = Math.max(4 * f, w + 1), rand = Math.max(1.6 * f, hw + 0.4);
      const breite = (p.columns - 1) * abstand + 2 * rand, x0 = -breite / 2, x1 = breite / 2;
      // Top of the ink box at y = 0: the ridge, the pediment, the entablature band, the columns, the plinth, the steps
      const steig = Math.tan((p.pitch * Math.PI) / 180), traufe = (breite / 2) * steig;
      const band = Math.max(1.6 * f, w + CLEAR), unterkante = traufe + band;
      const saeule = Math.max(p.height * ((p.columns - 1) * 4 + 3.2) * f, hw + 1.5), sockel = unterkante + saeule;
      // The plinth is solid in every style: a hollow one has no room inside
      const sh = Math.max(1.2 * w, 1.4), aus = Math.max(0.8 * f, 0.4);
      const teile: Part[] = [area(polygon([x0, unterkante], [x0, traufe], [0, 0], [x1, traufe], [x1, unterkante]))];
      for (let i = 0; i < p.columns; i++) { const x = x0 + rand + i * abstand; teile.push(stroke(line([x, unterkante], [x, sockel]))); }
      teile.push(dot(rect(x0 - aus, sockel, breite + 2 * aus, sh)));
      // Each step a line under the plinth, a pen and a clear margin lower and a little wider on each side
      let y = sockel + sh - hw, seite = aus;
      for (let k = 0; k < p.steps; k++) {
        y += w + CLEAR; seite += Math.max(1.2 * f, 0.6);
        teile.push(stroke(line([x0 - seite + hw, y], [x1 + seite - hw, y])));
      }
      return teile;
    };
    return largest(0.1, 2, pen, bau);
  },
});
