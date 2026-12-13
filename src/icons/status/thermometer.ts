import { circle, GRID, line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { CLEAR, EDGE, inkRadius, largest } from "../shared";

export const thermometer = defineIcon({
  id: "thermometer", category: "status",
  title: { de: "Thermometer", en: "Thermometer" },
  description: {
    de: "Ein Thermometer mit schmaler Röhre und runder Kugel unten, die Flüssigkeitssäule steht auf einer wählbaren Höhe, wahlweise mit Strichen der Skala daneben: für Temperatur, Wetter, Heizung, Fieber und Klima.",
    en: "A thermometer with a narrow tube and a round bulb at the bottom, the liquid column at a chosen height, optionally with scale marks beside it: for temperature, weather, heating, fever and climate.",
  },
  params: {
    level: { type: "number", min: 0.1, max: 1, step: 0.05, default: 0.55, label: { de: "Stand", en: "Level" },
      describe: { de: "Wie hoch die Säule in der Röhre steht: 0,1 kalt, 0,55 mittel, 1 heiß bis oben.", en: "How high the column stands in the tube: 0.1 cold, 0.55 middling, 1 hot to the top." } },
    width: { type: "number", min: 1, max: 1.4, step: 0.1, default: 1.1, label: { de: "Röhrenbreite", en: "Tube width" },
      describe: { de: "Breite der Röhre als Vielfaches der schmalsten, in der die Säule mit freiem Rand Platz hat: 1 schlank, 1,1 üblich, 1,4 dick; bei kräftigem Strich werden eine dicke Röhre und eine große Kugel kleiner, damit die Röhre lang genug bleibt.", en: "Width of the tube as a multiple of the narrowest one that holds the column with a clear margin: 1 slim, 1.1 usual, 1.4 thick; at a bold stroke a thick tube and a big bulb come out smaller, so the tube stays long enough." } },
    bulb: { type: "number", min: 1.3, max: 1.8, step: 0.1, default: 1.5, label: { de: "Kugel", en: "Bulb" },
      describe: { de: "Durchmesser der Kugel unten als Vielfaches der Röhrenbreite: 1,3 klein, 1,5 üblich, 1,8 groß.", en: "Diameter of the bulb at the bottom as a multiple of the tube width: 1.3 small, 1.5 usual, 1.8 large." } },
    ticks: { type: "choice", options: ["none", "some", "many"], default: "some", label: { de: "Skala", en: "Scale" },
      labels: { none: { de: "Keine", en: "None" }, some: { de: "Einige", en: "Some" }, many: { de: "Viele", en: "Many" } },
      describe: { de: "Striche der Skala rechts neben der Röhre: keine für ein schlichtes Zeichen, einige (bis zu drei) üblich, viele (bis zu fünf) fein; bei kräftigem Strich oder großer Kugel passen weniger, bei Strich 2 meist drei, bei Strich 1 bis zu fünf.", en: "Scale marks to the right of the tube: none for a plain sign, some (up to three) usual, many (up to five) fine; a bolder stroke or a big bulb fits fewer, mostly three at stroke 2, up to five at stroke 1." } },
  },
  presets: {
    weather: { label: { de: "Wetter", en: "Weather" }, values: { level: 0.65, width: 1.3 } },
    hot: { label: { de: "Heiß", en: "Hot" }, values: { level: 0.9, bulb: 1.7, ticks: "many", style: "filled" } },
    cold: { label: { de: "Kalt", en: "Cold" }, values: { level: 0.2, width: 1, ticks: "none" } },
  },
  build(p, pen) {
    const w = pen.width, hw = w / 2, ink = inkRadius(pen), n = { none: 0, some: 3, many: 5 }[p.ticks] ?? 3;
    // Angles on a circle count clockwise from the top. The tube's half width leaves room for the column (a stroke)
    // with a clear margin on both sides of it
    const amin = w + 1.1;
    // A big bulb on a thick tube at a bold stroke would leave no tube: tube and bulb shrink together until the tube
    // shows at least one and a half tube widths between its round end and the bulb (the drawing is at most 21.5 - w tall)
    const tubus = (a: number, r: number) => GRID - 2 * EDGE - w - r - Math.sqrt(r * r - a * a) - a;
    let a = p.width * amin, rb = Math.max(p.bulb * a, a + hw + CLEAR);
    for (let f = 1; f > 0.5 && tubus(a, rb) < 1.5 * a; f -= 0.02) {
      a = Math.max(amin, f * p.width * amin);
      rb = Math.max(f * p.bulb * p.width * amin, a + hw + CLEAR);
    }
    return largest(6, 22, pen, (h): Part[] => {
      // h: the height of the tube from the top of its round end to the centre of the bulb; built around x = 0
      const top = a, yb = h, yj = yb - Math.sqrt(rb * rb - a * a);
      const kopf = Array.from({ length: 13 }, (_, i) => onCircle([0, top], a, -90 + (i * 180) / 12));
      const g0 = (Math.asin(a / rb) * 180) / Math.PI, g1 = 360 - g0;
      const kugel = Array.from({ length: 25 }, (_, i) => onCircle([0, yb], rb, g0 + ((g1 - g0) * i) / 24));
      // The bulb starts and ends where it meets the tube (a repeated point would break sharp corners)
      const umriss: Pt[] = [...kopf, ...kugel];
      const teile: Part[] = [area(polygon(...umriss))];
      // The column: from the middle of the bulb up to its level; the top of the tube is top, the bottom yj
      // A square cap reaches out with its corners: with sharp corners the column stops half a stroke lower
      const oben = top + (pen.corners === "sharp" ? hw : 0), unten = yj - hw, stand = unten - p.level * (unten - oben);
      const rf = rb - hw - CLEAR;
      teile.push(detail(circle([0, yb], rf), true));
      teile.push(detail(line([0, yb], [0, Math.min(stand, yb - rf)])));
      // Scale marks right of the tube, evenly from level with the top of its round end down to where the bulb comes
      // within a clear margin of the lowest; fewer when crowded
      const x0 = a + hw + CLEAR + ink, lang = Math.max(2, 0.12 * h), frei = rb + hw + ink + CLEAR + 0.1;
      const y0 = top - a, y1 = Math.min(yj, x0 < frei ? yb - Math.sqrt(frei * frei - x0 * x0) : yj);
      let k = n;
      while (k > 1 && (y1 - y0) / (k - 1) < w + CLEAR + 0.3) k -= 1;
      if (k >= 2) for (let i = 0; i < k; i++) {
        const y = y0 + ((y1 - y0) * i) / (k - 1);
        teile.push(stroke(line([x0, y], [x0 + (i % 2 ? 0.6 : 1) * lang, y])));
      } else if (k === 1 && y1 >= y0) teile.push(stroke(line([x0, (y0 + y1) / 2], [x0 + lang, (y0 + y1) / 2])));
      return teile;
    });
  },
});
