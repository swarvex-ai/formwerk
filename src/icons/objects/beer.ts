import { line, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, gap, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const beer = defineIcon({
  id: "beer", category: "objects",
  title: { de: "Bier", en: "Beer" },
  description: {
    de: "Ein Bierkrug oder Bierglas von der Seite mit einer Schaumkrone, die über den Rand quillt, für Kneipen, Gasthäuser, Getränkekarten, Feierabend und Feste.",
    en: "A beer mug or glass seen from the side with a head of foam swelling over the rim, for pubs, inns, drinks menus, after-work and festivals.",
  },
  params: {
    height: { type: "number", min: 9, max: 16, step: 0.5, default: 13, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Glases ohne Schaum in Rasterpunkten (von 24): 9 niedrig wie ein Becher, 13 üblich, 16 hoch wie ein Weizenglas.", en: "Height of the glass without the foam in grid units (of 24): 9 low like a tumbler, 13 usual, 16 tall like a wheat beer glass." } },
    width: { type: "number", min: 7, max: 12, step: 0.5, default: 10, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Glases am Rand in Rasterpunkten: 7 schlank wie eine Stange, 10 üblich, 12 breit wie ein Maßkrug.", en: "Width of the glass at the rim in grid units: 7 slim like a tall glass, 10 usual, 12 wide like a litre stein." } },
    taper: { type: "number", min: 0, max: 0.25, step: 0.05, default: 0, label: { de: "Verjüngung", en: "Taper" },
      describe: { de: "Wie viel schmaler der Boden als der Rand ist, als Anteil der Randbreite: 0 ein gerader Krug, 0,15 ein Pintglas, 0,25 stark konisch.", en: "How much narrower the bottom is than the rim, as a share of the rim width: 0 a straight mug, 0.15 a pint glass, 0.25 strongly tapered." } },
    foam: { type: "number", min: 0, max: 5, step: 0.5, default: 3.5, label: { de: "Schaum", en: "Foam" },
      describe: { de: "Höhe der Schaumkrone über dem Rand in Rasterpunkten: 0 ohne Schaum, 3,5 eine schöne Krone, 5 hoch aufgetürmt.", en: "Height of the head of foam above the rim in grid units: 0 no foam, 3.5 a good head, 5 piled high." } },
    handle: { type: "choice", options: ["none", "loop"], default: "loop", label: { de: "Henkel", en: "Handle" },
      labels: { none: { de: "Ohne", en: "None" }, loop: { de: "Bügel", en: "Loop" } },
      describe: { de: "Henkel rechts: keiner (ein Glas) oder ein großer Bügel wie an einem Bierkrug.", en: "Handle on the right: none (a glass) or a large loop like on a beer mug." } },
    ribs: { type: "choice", options: ["0", "2", "3"], default: "0", label: { de: "Rippen", en: "Ribs" },
      labels: { "0": { de: "Glatt", en: "Plain" }, "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" } },
      describe: { de: "Senkrechte Rippen im Glas wie an einem geriffelten Krug: 0 glatt, 2 oder 3 Rippen; ein schmales Glas zeigt weniger, wenn sie nicht hineinpassen.", en: "Upright ribs in the glass like on a fluted mug: 0 plain, 2 or 3 ribs; a narrow glass shows fewer when they do not fit." } },
  },
  presets: {
    mug: { label: { de: "Bierkrug", en: "Beer mug" }, values: { handle: "loop" } },
    pint: { label: { de: "Pint", en: "Pint" }, values: { handle: "none", width: 9, height: 14, taper: 0.15, foam: 2.5 } },
    stein: { label: { de: "Maßkrug", en: "Stein" }, values: { width: 12, height: 14, ribs: "3", foam: 4 } },
    flat: { label: { de: "Ohne Schaum", en: "Flat" }, values: { foam: 0, handle: "none", width: 8, height: 12 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, rippen = Number(p.ribs);
    const krug = (f: number): Part[] => {
      // Rim at y = 0, bottom at y = h; the sides run in from the rim to the narrower bottom
      const h = p.height * f, w = p.width * f, b = (w / 2) * (1 - p.taper), r = Math.min(2, h * 0.15), kopf = p.foam > 0 ? Math.max(1.2, p.foam * f) : 0;
      const seite = (y: number) => w / 2 - (w / 2 - b) * (y / h);
      const ecke = (s: number) => Array.from({ length: 5 }, (_, i): Pt => {
        const [x, y] = onCircle([b - r, h - r], r, 90 + i * 22.5);
        return [s * x, y];
      });
      const teile: Part[] = [area(polygon([-w / 2, 0], [w / 2, 0], ...ecke(1), ...ecke(-1).reverse()))];
      // Under the foam, the glass starts below its clear margin
      const oben = kopf > 0 ? hw + CLEAR : 0;
      if (kopf > 0) {
        // The head is solid in every style: as wide as the rim plus a little overflow, with round bumps on top that meet at
        // wide angles; it stays at least 1.2 thick between the bumps, and a head too low for bumps is a plain bar
        const ueber = Math.min(1, kopf * 0.3), x0 = -w / 2 - ueber, x1 = w / 2 + ueber, n = Math.max(2, Math.round((x1 - x0) / 4.5));
        const c = (x1 - x0) / n, sag = Math.min(0.25 * c, kopf - 1.2);
        // Neighbouring bumps share their end point; it is listed once (a zero-length edge breaks sharp corners)
        const krone: Pt[] = [[x0, 0]];
        if (sag < 0.3) krone.push([x0, -kopf], [x1, -kopf]);
        else {
          const R = (c * c / 4 + sag * sag) / (2 * sag), halb = (Math.asin(c / 2 / R) * 180) / Math.PI, cy = -kopf + R;
          for (let k = 0; k < n; k++)
            for (let i = k === 0 ? 0 : 1; i <= 8; i++) krone.push(onCircle([x0 + (k + 0.5) * c, cy], R, -halb + (2 * halb * i) / 8));
        }
        krone.push([x1, 0]);
        teile.push(gap(line([x0, 0], [x1, 0]), CLEAR), dot(polygon(...krone)));
      }
      if (p.handle === "loop") {
        const rx = Math.max(0.3 * h, pen.width + 2.6), o = oben + 0.12 * h, r2 = Math.min(2, h * 0.15);
        const ry = Math.max(pen.width + 1.2, (h - r2 - hw - o) / 2 - 0.05 * h), ym = o + ry;
        const k = (w / 2 - b) / h, nx = 1 / Math.hypot(1, k), ny = k / Math.hypot(1, k);
        // A D shape that leaves the side at a right angle to it; its caps end inside the outline
        teile.push(stroke(line(...Array.from({ length: 17 }, (_, i): Pt => {
          const [dx, dy] = onCircle([0, 0], 1, i * 11.25), y = ym + ry * dy, ab = hw / 4 + (rx - hw / 4) * Math.pow(Math.max(0, dx), 0.3);
          return [seite(y) + ab * nx, y + ab * ny];
        }))));
      }
      if (rippen > 0) {
        // Upright ribs evenly across the bottom width, clear of the sides, the foam margin and the bottom
        const rand = pen.width + 1, y0 = oben + pen.width + CLEAR, y1 = h - pen.width - CLEAR;
        let m = rippen;
        while (m > 0 && (2 * b) / (m + 1) < rand) m--;
        if (y1 - y0 > 1.5)
          for (let k = 0; k < m; k++) {
            const x = -b + (2 * b * (k + 1)) / (m + 1);
            teile.push(detail(line([x, y0], [x, y1])));
          }
      }
      return teile;
    };
    return largest(0.5, 1, pen, krug);
  },
});
