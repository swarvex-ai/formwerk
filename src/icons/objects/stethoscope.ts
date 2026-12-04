import { circle, line, onCircle, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const stethoscope = defineIcon({
  id: "stethoscope", category: "objects",
  title: { de: "Stethoskop", en: "Stethoscope" },
  description: {
    de: "Ein Stethoskop: zwei Ohrbügel, die sich unten zu einem Schlauch vereinen, der in einem Bogen zum runden Bruststück hochläuft; für Arzt, Gesundheit, Medizin, Praxis und Untersuchung.",
    en: "A stethoscope: two ear tubes that join below into one tube, which loops round and up to the round chest piece; for doctors, health, medicine, surgeries and check-ups.",
  },
  params: {
    spread: { type: "number", min: 6, max: 10, step: 0.5, default: 8, label: { de: "Bügelweite", en: "Spread" },
      describe: { de: "Abstand der beiden Ohrbügel in Rasterpunkten (von 24): 6 schmal, 8 üblich, 10 weit; das Zeichen wird kleiner, wenn sonst nichts mehr ins Raster passt.", en: "Distance between the two ear tubes in grid units (of 24): 6 narrow, 8 usual, 10 wide; the icon gets smaller where it would not fit the grid otherwise." } },
    drop: { type: "number", min: 1, max: 5, step: 0.5, default: 2.5, label: { de: "Schlauchlänge", en: "Tube length" },
      describe: { de: "Wie weit der Schlauch unter den Bügeln gerade herabhängt, bevor er zum Bruststück umbiegt, in Rasterpunkten: 1 kurz, 2,5 üblich, 5 lang.", en: "How far the tube hangs straight below the ear tubes before it bends round to the chest piece, in grid units: 1 short, 2.5 usual, 5 long." } },
    chest: { type: "number", min: 2, max: 3.5, step: 0.25, default: 2.75, label: { de: "Bruststück", en: "Chest piece" },
      describe: { de: "Halbmesser des runden Bruststücks in Rasterpunkten: 2 klein wie bei Kindern, 2,75 üblich, 3,5 groß.", en: "Radius of the round chest piece in grid units: 2 small like a paediatric one, 2.75 usual, 3.5 large." } },
    tips: { type: "boolean", default: true, label: { de: "Ohroliven", en: "Ear tips" },
      describe: { de: "An: runde Ohroliven an den Enden der Bügel. Aus: die Bügel enden glatt.", en: "On: round ear tips on the ends of the ear tubes. Off: the tubes end plain." } },
  },
  presets: {
    stethoscope: { label: { de: "Stethoskop", en: "Stethoscope" }, values: { spread: 8, tips: true } },
    "long-tube": { label: { de: "Langer Schlauch", en: "Long tube" }, values: { drop: 5, chest: 2.5 } },
    paediatric: { label: { de: "Für Kinder", en: "Paediatric" }, values: { spread: 6.5, chest: 2, tips: false } },
  },
  build(p, pen) {
    const hw = pen.width / 2, bogen = (c: Pt, r: number, a: number, b: number, n = 8): Pt[] =>
      Array.from({ length: n + 1 }, (_, i) => onCircle(c, r, a + ((b - a) * i) / n));
    return largest(0.5, 1, pen, (k): Part[] => {
      // The U of the ear tubes: arms at x = ±h, bottom half circle around (0, yb); the tops bend inward on radius b and
      // run on straight to ±(h − ende) (a repeated point breaks sharp corners), so the two ends keep a clear gap
      const tip = p.tips ? hw + 0.6 : 0, frei = (pen.width + CLEAR) / 2 + tip;
      const h = Math.max((p.spread * k) / 2, frei + 1.2), top = 0;
      const ende = Math.min(2.8 * k, h - frei), b = Math.min(1.6 * k, h / 2, ende - 0.4), yb = Math.max(4 * k, b + 1);
      const u = stroke(line([-h + ende, top], ...bogen([-h + b, top + b], b, 0, -90, 4), ...bogen([0, yb], h, 270, 90, 12), ...bogen([h - b, top + b], b, 90, 0, 4), [h - ende, top]));
      const parts: Part[] = [u];
      if (p.tips) parts.push(dot(circle([-h + ende, top], tip)), dot(circle([h - ende, top], tip)));
      // The tube hangs from the U's bottom, loops round on radius R and rises to the chest piece right of the U
      const rc = p.chest * k, ys = yb + h, yj = ys + p.drop * k;
      const R = Math.max(4.5 * k, (h + rc + pen.width + CLEAR) / 2), xr = 2 * R, yc = Math.min(yj - rc - 0.5, yb + h / 2);
      parts.push(stroke(line([0, ys], ...bogen([R, yj], R, 270, 90, 12), [xr, yc + rc])));
      parts.push(area(circle([xr, yc], rc)));
      return parts;
    });
  },
});
