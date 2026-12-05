import { circle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, hole, type Part } from "../define";
import { fits, largest, turn } from "../shared";

export const wrench = defineIcon({
  id: "wrench", category: "objects",
  title: { de: "Schraubenschlüssel", en: "Wrench" },
  description: {
    de: "Ein Schraubenschlüssel für Werkstatt, Reparatur, Wartung, Werkzeuge und Einstellungen: ein gerader Griff mit einem offenen Maul oben, unten rund oder mit einem Ring.",
    en: "A wrench for garage, repair, maintenance, tools and settings: a straight handle with an open jaw at the top, its other end round or a ring.",
  },
  params: {
    tilt: { type: "number", min: 30, max: 60, step: 5, default: 45, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel des ganzen Schlüssels in Grad: 30 steiler, 45 die übliche Diagonale, 60 flacher, mit dem Maul jeweils oben rechts.", en: "Angle of the whole wrench in degrees: 30 steeper, 45 the usual diagonal, 60 flatter, the jaw always at the top right." } },
    head: { type: "number", min: 0.18, max: 0.24, step: 0.02, default: 0.2, label: { de: "Kopf", en: "Head" },
      describe: { de: "Radius des Kopfes als Anteil der Länge: 0,18 ein schlanker Schlüssel, 0,2 üblich, 0,24 ein kurzer, kräftiger.", en: "Radius of the head as a share of the length: 0.18 a slim wrench, 0.2 usual, 0.24 a short, sturdy one." } },
    opening: { type: "number", min: 0.35, max: 0.55, step: 0.05, default: 0.45, label: { de: "Maulweite", en: "Opening" },
      describe: { de: "Weite des Mauls im Verhältnis zum Kopf: 0,35 eng für kleine Muttern, 0,45 üblich, 0,55 weit offen.", en: "Width of the jaw relative to the head: 0.35 narrow for small nuts, 0.45 usual, 0.55 wide open." } },
    end: { type: "choice", options: ["round", "ring"], default: "round", label: { de: "Ende", en: "End" },
      labels: { round: { de: "Rund", en: "Round" }, ring: { de: "Ring", en: "Ring" } },
      describe: { de: "Das untere Ende: rund abgeschlossen wie beim Maulschlüssel, oder ein Ring mit Loch wie beim Ringmaulschlüssel.", en: "The lower end: closed round like an open-end wrench, or a ring with a hole like a combination wrench." } },
  },
  presets: {
    combination: { label: { de: "Ringmaulschlüssel", en: "Combination wrench" }, values: { end: "ring" } },
    "open-end": { label: { de: "Maulschlüssel", en: "Open-end wrench" }, values: { end: "round", head: 0.24, tilt: 35 } },
    slim: { label: { de: "Schlank", en: "Slim" }, values: { head: 0.18, opening: 0.35, tilt: 50 } },
  },
  build(p, pen) {
    // The handle and the prongs keep clear paper inside their outline at every stroke
    const b = Math.max(1.25, (pen.width + 1.5) / 2), zinke = pen.width + 1.3;
    const wrench = (L: number, tilt: number): Part[] => {
      // Upright, y down: the top head's centre at the origin, its jaw opening upwards
      // The jaw needs room for its slot and both prongs, the ring for its hole and a rim; the handle always shows
      const schlitz = Math.max(p.opening * p.head * L, (pen.width + 1.6) / 2), R = Math.max(p.head * L, schlitz + zinke + 0.5);
      const loch = (pen.width + 1.2) / 2;
      const rE = p.end === "ring" ? Math.max(0.8 * R, loch + pen.width + 1) : 0, unten = Math.max(L - 2 * R, R + rE + 1.5);
      // A head as seen with its jaw upwards, from the handle's left edge round to its right edge (clockwise on screen)
      const kopf = (r: number, maul: boolean): Pt[] => {
        const al = Math.asin(b / r), bogen = (a0: number, a1: number): Pt[] => {
          const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.2));
          return Array.from({ length: n + 1 }, (_, i): Pt => { const a = a0 + ((a1 - a0) * i) / n; return [r * Math.sin(a), -r * Math.cos(a)]; });
        };
        if (!maul) return bogen(Math.PI + al, 3 * Math.PI - al);
        // The slot is wide enough for clear paper; the prongs end in flat faces at right angles to it
        const s = schlitz, xf = s + zinke, c = Math.sqrt(r * r - xf * xf), be = Math.asin(xf / r);
        return [...bogen(Math.PI + al, 2 * Math.PI - be), [-s, -c], [-s, 0], [s, 0], [s, -c], ...bogen(be, Math.PI - al)];
      };
      const rest: Pt[] = p.end === "round"
        ? Array.from({ length: 9 }, (_, i): Pt => { const a = (Math.PI * i) / 8; return [b * Math.cos(a), unten + b * Math.sin(a)]; })
        : kopf(rE, false).map(([x, y]): Pt => [-x, unten - y]);
      const drehen = (pts: Pt[]) => turn(pts, tilt, [0, 0]);
      const teile: Part[] = [area(polygon(...drehen([...kopf(R, true), ...rest])))];
      if (p.end === "ring") {
        // The ring's hole keeps a rim of clear paper to the outline and a clear middle of its own
        const rh = Math.max(loch, rE - pen.width - 1.2);
        teile.push(hole(circle(drehen([[0, unten]])[0], rh)));
      }
      return teile;
    };
    // At the strongest strokes a steep or flat wrench has no room even at its shortest: it leans towards the diagonal
    let tilt = p.tilt;
    while (Math.abs(tilt - 45) > 0.1 && !fits(wrench(16, tilt), pen)) tilt += Math.sign(45 - tilt) * 2.5;
    return largest(16, 34, pen, (L) => wrench(L, tilt));
  },
});
