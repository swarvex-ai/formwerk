import { line, onCircle, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const extinguisher = defineIcon({
  id: "extinguisher", category: "objects",
  title: { de: "Feuerlöscher", en: "Extinguisher" },
  description: {
    de: "Ein Feuerlöscher mit runden Schultern, Ventilkopf und Hebel, wahlweise mit Schlauch und Düse an der Seite und einem Etikett; für Brandschutz, Fluchtpläne, Gebäude, Sicherheitshinweise und Notfälle.",
    en: "A fire extinguisher with round shoulders, a valve head and a lever, optionally with a hose and nozzle down its side and a label; for fire safety, escape plans, buildings, safety notes and emergencies.",
  },
  params: {
    height: { type: "number", min: 14, max: 20, step: 0.5, default: 19, label: { de: "Höhe", en: "Height" },
      describe: { de: "Gesamthöhe mit Ventilkopf in Rasterpunkten (von 24): 14 gedrungen wie ein Autofeuerlöscher, 19 üblich, 20 so hoch wie möglich.", en: "Total height with the valve head in grid units (of 24): 14 squat like a car extinguisher, 19 usual, 20 as tall as it gets." } },
    width: { type: "number", min: 7, max: 11, step: 0.5, default: 9, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Behälters in Rasterpunkten (von 24): 7 schlank wie ein kleiner Löscher, 9 üblich, 11 bauchig wie ein großer Pulverlöscher.", en: "Width of the cylinder in grid units (of 24): 7 slim like a small extinguisher, 9 usual, 11 stout like a large powder extinguisher." } },
    hose: { type: "boolean", default: true, label: { de: "Schlauch", en: "Hose" },
      describe: { de: "An: ein Schlauch läuft vom Ventilkopf links am Behälter hinab bis zu einer Düse. Aus: nur Behälter, Kopf und Hebel.", en: "On: a hose runs from the valve head down the left of the cylinder to a nozzle. Off: only the cylinder, head and lever." } },
    lever: { type: "number", min: 2, max: 5, step: 0.5, default: 3.5, label: { de: "Hebel", en: "Lever" },
      describe: { de: "Länge des Hebels, der rechts vom Ventilkopf schräg nach oben absteht, in Rasterpunkten: 2 ein kurzer Drücker, 3,5 üblich, 5 ein langer Griff.", en: "Length of the lever sticking out up and to the right of the valve head, in grid units: 2 a short trigger, 3.5 usual, 5 a long handle." } },
    mark: { type: "choice", options: ["none", "label"], default: "label", label: { de: "Zeichen", en: "Mark" },
      labels: { none: { de: "Ohne", en: "None" }, label: { de: "Etikett", en: "Label" } },
      describe: { de: "Was auf dem Behälter zu sehen ist: nichts, oder ein rechteckiges Etikett in der Mitte wie die Gebrauchsanweisung.", en: "What shows on the cylinder: nothing, or a rectangular label in the middle like the instructions." } },
  },
  presets: {
    extinguisher: { label: { de: "Feuerlöscher", en: "Extinguisher" }, values: { hose: true, mark: "label" } },
    "car-extinguisher": { label: { de: "Autofeuerlöscher", en: "Car extinguisher" }, values: { height: 15, width: 7, hose: false, lever: 2.5 } },
    "powder-extinguisher": { label: { de: "Pulverlöscher", en: "Powder extinguisher" }, values: { width: 10, lever: 4.5, mark: "none" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, w = p.width, m = hw + CLEAR;
    const loescher = (h: number): Part[] => {
      // Top of the valve head at y = 0 (centre line of its top stroke), bottom of the cylinder at y = h, centred on x = 0
      const r = Math.min(2, w * 0.2);
      const ecke = (s: number) => Array.from({ length: 5 }, (_, i): Pt => {
        const [x, y] = onCircle([w / 2 - r, h - r], r, 90 + i * 22.5);
        return [s * x, y];
      });
      // The valve head is a solid block a little wider than the neck; the hose leaves it at the top, so a short neck
      // keeps it clear of the shoulder below
      const kh = pen.width + 1.5, nw = Math.max(w * 0.4, pen.width + 1.5), kw = nw + 1, yh = hw;
      const hals = kh + Math.max(0.8, pen.width + CLEAR + 0.4 + yh - kh), schulter = Math.max(2, (w - nw) * 0.6);
      const koerper = hals + schulter;
      // Round shoulders: a quarter ellipse from the neck out to the side
      const bogen = (s: number) => Array.from({ length: 7 }, (_, i): Pt => {
        const t = (i / 6) * (Math.PI / 2);
        return [s * (nw / 2 + ((w - nw) / 2) * Math.sin(t)), hals + schulter * (1 - Math.cos(t))];
      });
      const parts: Part[] = [
        area(polygon([-nw / 2, kh], [nw / 2, kh], ...bogen(1), ...ecke(1), ...ecke(-1).reverse(), ...bogen(-1).reverse())),
        dot(rect(-kw / 2, 0, kw, kh, Math.min(0.8, kh / 3))),
        // The lever starts just inside the head's top right corner, so it stays joined at thin strokes, and rises gently
        stroke(line([kw / 2 - 0.4, 0.4], [kw / 2 + p.lever * 0.95, -p.lever * 0.3])),
      ];
      if (p.hose) {
        // From the top of the head's left side out past the shoulder, then straight down to a solid nozzle
        const xh = -(w / 2 + pen.width + CLEAR + 0.8), unten = koerper + (h - koerper) * 0.55;
        const dw = pen.width + 0.8, dl = Math.max(1.5, pen.width + 0.5);
        parts.push(stroke(line([-kw / 2, yh], [xh, yh], [xh, unten])));
        parts.push(dot(rect(xh - dw / 2, unten, dw, dl)));
      }
      if (p.mark === "label") {
        // A filled label in the middle of the cylinder, 0.4 further from the outline than CLEAR so it stays apart at 24 px
        const innen = w / 2 - m - 0.4, oben = koerper + m + 0.4, unten = h - m - 0.4;
        const lh = Math.min(unten - oben, (h - koerper) * 0.45);
        if (innen >= 1 && lh >= 1.5) parts.push(detail(rect(-innen, (oben + unten) / 2 - lh / 2, 2 * innen, lh), true));
      }
      return parts;
    };
    return largest(10, p.height, pen, loescher);
  },
});
