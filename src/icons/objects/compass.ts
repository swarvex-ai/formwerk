import { circle, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { CLEAR, EDGE } from "../shared";

export const compass = defineIcon({
  id: "compass", category: "objects",
  title: { de: "Kompass", en: "Compass" },
  description: {
    de: "Ein runder Kompass mit Nadel, auf Wunsch mit Öse oben und Punkten für die Himmelsrichtungen, für Navigation, Wandern, Richtung und Entdecken.",
    en: "A round compass with a needle, a loop on top and dots for the cardinal points if wanted, for navigation, hiking, direction and discovery.",
  },
  params: {
    heading: { type: "integer", min: 0, max: 345, step: 15, default: 45, unit: "°", label: { de: "Richtung", en: "Heading" },
      describe: { de: "Wohin die Nordspitze der Nadel zeigt, im Uhrzeigersinn: 0° nach oben, 90° nach rechts, 45° ist üblich.", en: "Where the north tip of the needle points, clockwise: 0° up, 90° to the right, 45° is usual." } },
    needle: { type: "number", min: 2.5, max: 4.5, step: 0.5, default: 3.5, label: { de: "Nadelbreite", en: "Needle width" },
      describe: { de: "Breite der Nadel in der Mitte in Rasterpunkten (von 24): 3,5 üblich, 2,5 schlank wie ein Zeiger, 4,5 breit wie eine Raute.", en: "Width of the needle at its middle in grid units (of 24): 3.5 usual, 2.5 slim like a pointer, 4.5 wide like a diamond." } },
    tail: { type: "choice", options: ["solid", "line"], default: "solid", label: { de: "Südhälfte", en: "South half" },
      labels: { solid: { de: "Voll", en: "Solid" }, line: { de: "Strich", en: "Line" } },
      describe: { de: "Die Südhälfte der Nadel voll wie die Nordhälfte oder nur als Strich, damit Norden heraussticht.", en: "The south half of the needle solid like the north half, or only a line so that north stands out." } },
    loop: { type: "boolean", default: true, label: { de: "Öse", en: "Loop" },
      describe: { de: "Ein kleiner Ring oben am Gehäuse wie bei einem Taschenkompass; ohne wirkt das Zeichen größer.", en: "A small ring on top of the case like on a pocket compass; without it the sign is larger." } },
    marks: { type: "boolean", default: true, label: { de: "Himmelsrichtungen", en: "Cardinal points" },
      describe: { de: "Punkte für Norden, Osten, Süden und Westen am Rand; ein Punkt, dem die Nadel zu nahe kommt, fällt weg.", en: "Dots for north, east, south and west at the rim; a dot the needle comes too close to is left out." } },
  },
  presets: {
    pocket: { label: { de: "Taschenkompass", en: "Pocket compass" }, values: { heading: 45 } },
    north: { label: { de: "Nach Norden", en: "Due north" }, values: { heading: 0, loop: false, tail: "line" } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { heading: 30, loop: false, marks: false, needle: 4.5 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, unten = 24 - EDGE;
    // Loop on top: a small ring overlapping the case by one stroke
    const rl = hw + 0.9, oben = p.loop ? EDGE + 2 * rl + hw : EDGE;
    const r = (unten - oben) / 2 - hw, c: Pt = [12, oben + hw + r];
    const teile: Part[] = [area(circle(c, r))];
    if (p.loop) teile.push(stroke(circle([12, EDGE + hw + rl], rl)));
    // Needle: a kite through the centre, its tips cut blunt where they get thinner than one grid unit (a thinner tip
    // breaks apart at 24 px) and clear of the case's inner edge
    const lang = r - hw - CLEAR, b = p.needle / 2, kuppe = 0.6, t = lang * (1 - kuppe / b);
    const links = onCircle(c, b, p.heading - 90), rechts = onCircle(c, b, p.heading + 90);
    const spitze = (g: number, w = kuppe, l = t): Pt[] => { const m = onCircle(c, l, g); return [onCircle(m, w, g - 90), onCircle(m, w, g + 90)]; };
    // The south half solid, or a thin bar the needle narrows into at 45° (a square shoulder leaves acute corners that
    // break at 24 px) out to where the tip would be. One polygon: two cut-outs along a shared edge leave a seam
    const [n1, n2] = spitze(p.heading), steg = Math.max(0.5, hw * 0.6), [a1, a2] = spitze(p.heading + 180, steg, b - steg);
    const sued = p.tail === "solid" ? spitze(p.heading + 180) : [a1, ...spitze(p.heading + 180, steg, lang), a2];
    const nadel = [n1, n2, rechts, ...sued, links];
    teile.push(detail(polygon(...nadel), true));
    // Cardinal dots at the rim, left out where the needle comes close
    const punkt = Math.max(0.7, hw * 0.9), frei = 1, lage = r - hw - frei - punkt;
    if (p.marks) for (const g of [0, 90, 180, 270]) {
      const q = onCircle(c, lage, g);
      const nah = Math.min(...nadel.map((u, i) => abstand(q, u, nadel[(i + 1) % nadel.length])));
      if (nah >= punkt + frei) teile.push(detail(circle(q, punkt), true));
    }
    return teile;
  },
});

/** Distance of a point from the segment a–b. */
function abstand(q: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
}
