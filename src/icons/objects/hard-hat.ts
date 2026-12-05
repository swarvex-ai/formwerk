import { circle, line, onCircle, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const hardHat = defineIcon({
  id: "hard-hat", category: "objects",
  title: { de: "Schutzhelm", en: "Hard hat" },
  description: {
    de: "Ein Schutzhelm von vorn mit gewölbter Schale, Krempe und Mittelgrat, auf Wunsch mit Grubenlampe; für Baustellen, Arbeitsschutz, Bauarbeiten, Bergbau und Wartung.",
    en: "A hard hat seen from the front with a domed shell, a brim and a centre ridge, with a cap lamp if wanted; for building sites, safety at work, construction, mining and maintenance.",
  },
  params: {
    dome: { type: "number", min: 0.45, max: 0.75, step: 0.05, default: 0.6, label: { de: "Wölbung", en: "Dome" },
      describe: { de: "Höhe der Schale als Anteil ihrer Breite: 0,45 flach, 0,6 üblich, 0,75 hoch gewölbt.", en: "Height of the shell as a share of its width: 0.45 flat, 0.6 usual, 0.75 a high dome." } },
    brim: { type: "number", min: 0.5, max: 3, step: 0.5, default: 1.5, label: { de: "Krempe", en: "Brim" },
      describe: { de: "Wie weit die Krempe links und rechts über die Schale hinausragt, in Rasterpunkten (von 24): 0,5 ein schmaler Rand, 1,5 üblich, 3 eine breite Krempe rundum.", en: "How far the brim reaches past the shell on the left and right, in grid units (of 24): 0.5 a narrow rim, 1.5 usual, 3 a wide brim all round." } },
    ridge: { type: "boolean", default: true, label: { de: "Grat", en: "Ridge" },
      describe: { de: "Der Grat, der mittig über die Schale von oben bis zur Krempe läuft und den Helm verstärkt.", en: "The ridge that runs down the middle of the shell from the top to the brim and stiffens the hat." } },
    lamp: { type: "boolean", default: false, label: { de: "Lampe", en: "Lamp" },
      describe: { de: "Eine runde Grubenlampe vorn auf der Schale über der Krempe, wie beim Bergmannshelm.", en: "A round cap lamp on the front of the shell above the brim, as on a miner's helmet." } },
  },
  presets: {
    narrow: { label: { de: "Schmaler Rand", en: "Narrow rim" }, values: { brim: 0.5, dome: 0.65 } },
    miner: { label: { de: "Bergbau", en: "Mining" }, values: { lamp: true, dome: 0.7, brim: 1 } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { ridge: false, brim: 2.5, dome: 0.5 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const helm = (w: number): Part[] => {
      // The shell's rim at y = 0, its top at y = -H; the brim is a solid bar along the rim
      const bh = Math.max(pen.width + 0.6, 0.12 * w), o = p.brim, r = Math.max(hw + 1.1, 0.1 * w);
      // A full, round shell (a superellipse), steeper at the sides than a half circle; half its width at height y
      const breit = (y: number, H: number) => (w / 2) * Math.max(0, 1 - (y / H) ** 2.25) ** (1 / 2.25);
      // The lamp keeps clear of the brim, of the top and of the shell's sides at every stroke: a flat shell on a lamp
      // stands up as far as that needs
      const yc = -bh / 2 - CLEAR - hw - r, frei = r + pen.width + CLEAR;
      let H = p.dome * w;
      if (p.lamp) while (H < -yc + frei || breit(-yc, H) < frei) H += 0.05;
      const schale = Array.from({ length: 19 }, (_, i): Pt => { const [x, y] = onCircle([0, 0], 1, -90 + i * 10); return [(w / 2) * Math.sign(x) * Math.abs(x) ** (2 / 2.25), -H * Math.abs(y) ** (2 / 2.25)]; });
      const teile: Part[] = [area(polygon(...schale)), dot(rect(-w / 2 - o, -bh / 2, w + 2 * o, bh, Math.min(bh / 2, 1)))];
      let unten = -bh / 2;
      if (p.lamp) {
        teile.push(detail(circle([0, yc], r)));
        unten = yc - r;
      }
      // The ridge stops one gap under the top: run into the outline, it would split the filled shell in two
      if (p.ridge) teile.push(detail(line([0, -H + pen.width + CLEAR], [0, unten])));
      return teile;
    };
    return largest(10, 22, pen, helm);
  },
});
