import { circle, line, onCircle, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, EDGE } from "../shared";

export const stopwatch = defineIcon({
  id: "stopwatch", category: "objects",
  title: { de: "Stoppuhr", en: "Stopwatch" },
  description: {
    de: "Eine runde Stoppuhr mit Startknopf oben, Zeiger und auf Wunsch Seitenknöpfen, für Zeitmessung, Training, Rennen und Zeitlimits.",
    en: "A round stopwatch with a start button on top, a hand and side buttons if wanted, for timing, training, races and time limits.",
  },
  params: {
    seconds: { type: "integer", min: 0, max: 55, step: 5, default: 10, label: { de: "Sekunden", en: "Seconds" },
      describe: { de: "Sekunde, auf die der Zeiger zeigt, in Schritten von 5: 0 zeigt nach oben, 15 nach rechts, 10 ist üblich.", en: "Second the hand points to, in steps of 5: 0 points up, 15 to the right, 10 is usual." } },
    button: { type: "number", min: 3, max: 7, step: 0.5, default: 5, label: { de: "Knopfbreite", en: "Button width" },
      describe: { de: "Breite des Startknopfs oben in Rasterpunkten (von 24): 5 üblich, 3 wie ein schmaler Stift, 7 wie eine breite Taste.", en: "Width of the start button on top in grid units (of 24): 5 usual, 3 like a narrow pin, 7 like a wide key." } },
    stem: { type: "number", min: 1.25, max: 2.5, step: 0.25, default: 1.5, label: { de: "Halslänge", en: "Stem length" },
      describe: { de: "Freie Länge des Halses zwischen Gehäuse und Startknopf in Rasterpunkten: 1,5 üblich, 2,5 macht das Gehäuse kleiner und den Knopf deutlicher.", en: "Free length of the stem between case and start button in grid units: 1.5 usual, 2.5 makes the case smaller and the button clearer." } },
    side: { type: "choice", options: ["none", "right", "both"], default: "right", label: { de: "Seitenknöpfe", en: "Side buttons" },
      labels: { none: { de: "Keine", en: "None" }, right: { de: "Rechts", en: "Right" }, both: { de: "Beide", en: "Both" } },
      describe: { de: "Kleine Knöpfe schräg oben am Gehäuse: rechts für Zwischenzeit, beide wie bei einer Sportstoppuhr, keine für ein schlichtes Zeichen.", en: "Small buttons at the upper slant of the case: right for a lap time, both like a sports stopwatch, none for a plain sign." } },
    ticks: { type: "boolean", default: true, label: { de: "Striche", en: "Ticks" },
      describe: { de: "Punkte bei 0, 15, 30 und 45 Sekunden; ohne wirkt das Zifferblatt ruhiger.", en: "Dots at 0, 15, 30 and 45 seconds; without them the face looks calmer." } },
  },
  presets: {
    timer: { label: { de: "Zeitmessung", en: "Timer" }, values: { seconds: 10 } },
    race: { label: { de: "Rennen", en: "Race" }, values: { seconds: 45, side: "both", button: 6 } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { seconds: 0, side: "none", ticks: false, button: 4 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, bh = Math.max(1.6, pen.width * 0.9), unten = 24 - EDGE;
    // Button on top, then the free stem, then the case reaching down to the edge
    const oben = EDGE + bh + p.stem, r = (unten - oben) / 2 - hw, c: Pt = [12, oben + hw + r];
    const teile: Part[] = [area(circle(c, r))];
    teile.push(stroke(line([12, EDGE + bh / 2], [12, c[1] - r])), dot(rect(12 - p.button / 2, EDGE, p.button, bh, Math.min(0.5, bh / 3))));
    // Side buttons: a stub out of the case at 45° and a short bar across its end, like the top button
    const winkel = p.side === "both" ? [-45, 45] : p.side === "right" ? [45] : [];
    for (const w of winkel) {
      const ende = r + hw + p.stem * 0.8, mitte = onCircle(c, ende + bh / 2, w), quer = 1.5;
      teile.push(stroke(line(onCircle(c, r, w), mitte)));
      const a = ((w + 90) * Math.PI) / 180, b = (w * Math.PI) / 180, ux = Math.sin(a) * quer, uy = -Math.cos(a) * quer, vx = Math.sin(b) * bh / 2, vy = -Math.cos(b) * bh / 2;
      teile.push(dot(polygon([mitte[0] - ux - vx, mitte[1] - uy - vy], [mitte[0] + ux - vx, mitte[1] + uy - vy], [mitte[0] + ux + vx, mitte[1] + uy + vy], [mitte[0] - ux + vx, mitte[1] - uy + vy])));
    }
    // One hand from a round hub; a tick dot the hand comes close to is left out
    const lang = r - pen.width - CLEAR - 0.25, spitze = onCircle(c, lang, p.seconds * 6);
    const punkt = Math.max(0.7, hw * 0.9), lage = r - hw - CLEAR - punkt;
    if (p.ticks) for (const g of [0, 90, 180, 270]) {
      const q = onCircle(c, lage, g);
      if (abstand(q, c, spitze) >= punkt + hw + CLEAR) teile.push(detail(circle(q, punkt), true));
    }
    teile.push(detail(line(c, spitze)), detail(circle(c, hw + 0.4), true));
    return teile;
  },
});

/** Distance of a point from the segment a–b. */
function abstand(q: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy);
}
