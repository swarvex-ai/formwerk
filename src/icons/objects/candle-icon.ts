import { line, onCircle, polygon, reach, rect, type Pt } from "../../core/vector";
import { area, defineIcon, stroke, type Part } from "../define";
import { centre, CLEAR, EDGE, inkRadius } from "../shared";

export const candleIcon = defineIcon({
  id: "candle-icon", category: "objects",
  title: { de: "Kerze", en: "Candle" },
  description: {
    de: "Eine brennende Kerze für Stimmung, Gedenken, Andacht, Feiern und Stromausfall: ein Wachsstock mit Docht und Flamme, auf Wunsch mit Lichtstrahlen und einem Teller darunter.",
    en: "A burning candle for mood, remembrance, prayer, celebrations and power cuts: a stick of wax with a wick and a flame, optionally with rays of light and a dish underneath.",
  },
  params: {
    width: { type: "number", min: 6, max: 11, step: 0.5, default: 8, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Kerze in Rasterpunkten (von 24): 6 schlank wie eine Stabkerze, 8 üblich, 11 dick wie eine Stumpenkerze.", en: "Width of the candle in grid units (of 24): 6 slim like a taper, 8 usual, 11 thick like a pillar candle." } },
    height: { type: "number", min: 6, max: 14, step: 0.5, default: 11, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Wachses ohne Flamme: 6 fast heruntergebrannt, 11 üblich, 14 eine neue, lange Kerze.", en: "Height of the wax without the flame: 6 nearly burnt down, 11 usual, 14 a new, long candle." } },
    flame: { type: "number", min: 4, max: 7.5, step: 0.5, default: 6, label: { de: "Flamme", en: "Flame" },
      describe: { de: "Höhe der Flamme von unten bis zur Spitze: 4 klein und ruhig, 6 üblich, 7,5 hoch und hell.", en: "Height of the flame from its bottom to its tip: 4 small and calm, 6 usual, 7.5 tall and bright." } },
    glow: { type: "boolean", default: false, label: { de: "Schein", en: "Glow" },
      describe: { de: "Zwei kurze Strahlen zu jeder Seite der Flamme zeigen, dass die Kerze leuchtet.", en: "Two short rays on each side of the flame show that the candle gives light." } },
    dish: { type: "boolean", default: false, label: { de: "Teller", en: "Dish" },
      describe: { de: "Die Kerze steht auf einem flachen Teller, der zu beiden Seiten übersteht.", en: "The candle stands on a flat dish that reaches out on both sides." } },
  },
  presets: {
    taper: { label: { de: "Stabkerze", en: "Taper" }, values: { width: 6, height: 14, flame: 5 } },
    pillar: { label: { de: "Stumpenkerze", en: "Pillar" }, values: { width: 11, height: 9, flame: 5.5, glow: true } },
    stub: { label: { de: "Kerzenstummel", en: "Stub" }, values: { height: 6, dish: true, flame: 7 } },
  },
  build(p, pen) {
    const pw = pen.width, hw = pw / 2;
    // The flame: a circle with tangents up to its tip, kept wide enough that its outline stays open inside
    const r = Math.max(0.34 * p.flame, hw + 0.75), d = Math.max(p.flame - r, r + 1.2), beta = (Math.acos(r / d) * 180) / Math.PI;
    // With sharp corners the tip's miter reaches further than half a stroke
    const spitze = reach(pen, 180 - 2 * beta);
    // The glow: two short rays on each side, a clear gap away from the flame (from its straight side where they
    // pass above the round part); square caps need the rays further apart. They count in the height like the tip
    const frei = r + hw + CLEAR + inkRadius(pen), lang = Math.max(1.4, pw * 0.8);
    const strahlen = (pen.corners === "sharp" ? [44, 94] : [46, 88]).map((a) => [a, frei / Math.cos((Math.max(0, beta - a) * Math.PI) / 180)]);
    const [a1, v1] = strahlen[0], oberhalb = Math.max(d + spitze, p.glow ? (v1 + lang) * Math.cos((a1 * Math.PI) / 180) + inkRadius(pen) : 0);
    // The wick shows between the body and the flame by a clear gap; the dish reaches out by aus
    const luft = pw + CLEAR + 0.25, aus = Math.max(2, hw + 1.25);
    const w = Math.min(p.width, 24 - 2 * EDGE - pw - (p.dish ? 2 * aus : 0));
    const h = Math.min(p.height, 24 - 2 * EDGE - hw - oberhalb - r - luft);
    const oben = 0, fy = oben - luft - r, n = 36;
    const pts: Pt[] = [[0, fy - d]];
    for (let i = 0; i <= n; i++) pts.push(onCircle([0, fy], r, beta + ((360 - 2 * beta) * i) / n));
    const teile: Part[] = [area(rect(-w / 2, oben, w, h, 0.8)), stroke(line([0, oben], [0, fy + r])), area(polygon(...pts))];
    if (p.dish) teile.push(stroke(line([-w / 2 - aus, oben + h], [w / 2 + aus, oben + h])));
    if (p.glow) {
      for (const s of [-1, 1]) for (const [a, von] of strahlen) {
        teile.push(stroke(line(onCircle([0, fy], von, s * a), onCircle([0, fy], von + lang, s * a))));
      }
    }
    return centre(teile, pen);
  },
});
