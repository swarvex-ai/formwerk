import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const topHat = defineIcon({
  id: "top-hat", category: "objects",
  title: { de: "Zylinder", en: "Top hat" },
  description: {
    de: "Ein Zylinderhut von vorn mit hohem Kopf, Hutband und einer Krempe, die an den Seiten nach oben geschwungen ist; für Zauberer, Theater, Feste, Hochzeiten, Hutmacher, Kleidung und Eleganz.",
    en: "A top hat seen from the front with a tall crown, a hatband and a brim that curls up at the sides; for magicians, theatre, parties, weddings, milliners, clothing and elegance.",
  },
  params: {
    height: { type: "number", min: 0.8, max: 1.6, step: 0.1, default: 1.3, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Kopfs als Anteil seiner Breite: 0,8 niedrig wie ein Klappzylinder, 1,3 üblich, 1,6 hoch wie ein Ofenrohr.", en: "Height of the crown as a share of its width: 0.8 low like an opera hat, 1.3 usual, 1.6 tall like a stovepipe." } },
    taper: { type: "number", min: 0.8, max: 1.15, step: 0.05, default: 1.05, label: { de: "Weite oben", en: "Taper" },
      describe: { de: "Breite des Kopfs oben als Anteil der Breite unten: 0,8 nach oben schmaler, 1 gerade, 1,05 üblich leicht ausgestellt, 1,15 oben deutlich breiter.", en: "Width of the crown at the top as a share of its width at the bottom: 0.8 narrower at the top, 1 straight, 1.05 usual slightly flared, 1.15 clearly wider at the top." } },
    brim: { type: "number", min: 1, max: 4, step: 0.5, default: 3, label: { de: "Krempe", en: "Brim" },
      describe: { de: "Wie weit die Krempe links und rechts über den Kopf hinausragt, in Rasterpunkten (von 24): 1 ein schmaler Rand, 3 üblich, 4 eine breite Krempe.", en: "How far the brim reaches past the crown on the left and right, in grid units (of 24): 1 a narrow rim, 3 usual, 4 a wide brim." } },
    curl: { type: "boolean", default: true, label: { de: "Geschwungen", en: "Curled" },
      describe: { de: "Die Enden der Krempe sind nach oben geschwungen wie bei einem Zylinder; ohne liegt die Krempe flach.", en: "The ends of the brim curl upwards as on a top hat; without it the brim lies flat." } },
    band: { type: "boolean", default: true, label: { de: "Hutband", en: "Hatband" },
      describe: { de: "Ein breites Band um den Kopf direkt über der Krempe.", en: "A wide band round the crown just above the brim." } },
  },
  presets: {
    stovepipe: { label: { de: "Ofenrohr", en: "Stovepipe" }, values: { height: 1.6, taper: 1, brim: 2 } },
    magician: { label: { de: "Zauberer", en: "Magician" }, values: { height: 1.4, taper: 1.1, brim: 3.5 } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { band: false, taper: 1 } },
    low: { label: { de: "Niedrig", en: "Low" }, values: { height: 0.9, taper: 0.9, brim: 3.5 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const hut = (w: number): Part[] => {
      // Seen a little from above: the brim and the foot of the crown bow down in the middle along bogen(x), which is 0
      // in the middle and rises towards the ends of the brim when curled; the crown stands up to y = -H. The brim reaches
      // past the wider of foot and top, so a flared crown does not lean over its curled ends
      const bh = Math.max(pen.width + 0.6, 0.1 * w), H = p.height * w, o = p.brim, L = (w / 2) * Math.max(1, p.taper) + o;
      const hub = p.curl ? Math.min(2.6, 0.7 * o + 0.6) : 0, bogen = (x: number) => -hub * (x / L) ** 2;
      // Half the width of the crown at height y, along its wall from the foot (w / 2 at yf) to the top (taper × w / 2 at -H)
      const yf = bogen(w / 2), breit = (y: number) => (w / 2) * (1 + ((p.taper - 1) * (yf - y)) / (yf + H));
      const n = 12, kurve = (x0: number, dy: number) => Array.from({ length: n + 1 }, (_, i): Pt => {
        const x = x0 - (2 * x0 * i) / n;
        return [x, bogen(x) + dy];
      });
      const teile: Part[] = [area(polygon([-breit(-H), -H], [breit(-H), -H], ...kurve(w / 2, 0)))];
      // The brim: a solid bar along the curve
      teile.push(dot(polygon(...kurve(L, -bh / 2), ...kurve(-L, bh / 2))));
      // Where a curve rises to a leaning wall it meets it at a sharp corner that leaves a speck at 24 px; a small solid
      // wedge fills each such corner: k = -1 inside the wall, 1 outside it; dy = 0 on the brim (the wedge runs up the
      // wall, z = -1), dy = -CLEAR under the band (it runs down, z = 1)
      const keil = (k: number, dy: number, z: number) => {
        const rand = (y: number) => breit(y) + k * hw;
        let xc = rand(0), yc = 0;
        for (let i = 0; i < 4; i++) { yc = bogen(xc) - bh / 2 + dy; xc = rand(yc); }
        if (k > 0 && L - xc < 1.2) return;
        for (const s of [-1, 1]) {
          const a: Pt = [s * (xc - k * 0.15), yc - z * 0.15], b: Pt = [s * (rand(yc + z * 0.6) - k * 0.15), yc + z * 0.6];
          const c: Pt = [s * (xc + k * 0.6), bogen(xc + k * 0.6) - bh / 2 + dy - z * 0.15];
          teile.push(dot(polygon(a, b, c)));
        }
      };
      keil(-1, 0, -1);
      keil(1, 0, -1);
      // The band from wall to wall, one gap above the brim: drawn in ink a hair into the stroke, so no seam shows; cut
      // out of a filled hat 0.15 short of it, so the wall beside it keeps its width at a thin stroke
      const bb = Math.min(Math.max(1.5, 0.2 * H), H - bh / 2 - CLEAR - pen.width - CLEAR - 1.5);
      if (p.band && bb >= 1.2) {
        const e = p.style === "filled" ? -0.15 : 0.1, y0 = yf - bh / 2 - CLEAR, x0 = breit(y0) - hw + e, x1 = breit(y0 - bb) - hw + e;
        const unten = kurve(x0, -bh / 2 - CLEAR), oben = kurve(-x1, -bh / 2 - CLEAR - bb);
        // The curved top of the band rises to the walls and meets them at a sharp corner: cut out of a filled hat, that
        // corner closes up at 24 px, so there both top corners are cut off by 0.6 (drawn in ink, they merge with the wall)
        const ecke = (s: number): Pt[] => {
          const [px, py] = oben[s > 0 ? n : 0], [ux, uy] = unten[s > 0 ? 0 : n], l = Math.hypot(ux - px, uy - py);
          const r: Pt = [px + (0.6 * (ux - px)) / l, py + (0.6 * (uy - py)) / l], q: Pt = [px - s * 0.6, bogen(px - s * 0.6) + py - bogen(px)];
          return s > 0 ? [q, r] : [r, q];
        };
        keil(-1, -CLEAR, 1);
        teile.push(detail(p.style === "filled" ? polygon(...unten, ...ecke(-1), ...oben.slice(1, n), ...ecke(1)) : polygon(...unten, ...oben), true));
      }
      return teile;
    };
    return largest(5, 16, pen, hut);
  },
});
