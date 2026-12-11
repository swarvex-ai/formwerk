import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { largest, turn } from "../shared";

export const pitchfork = defineIcon({
  id: "pitchfork", category: "objects",
  title: { de: "Mistgabel", en: "Pitchfork" },
  description: {
    de: "Eine Mistgabel oder Heugabel für Bauernhof, Stall, Garten, Ernte und Landarbeit: lange Zinken aus einem gebogenen Hals auf einem langen Stiel, schräg oder aufrecht, mit glattem Ende, Quergriff oder D-Griff.",
    en: "A pitchfork or hay fork for farms, stables, gardens, harvest and field work: long tines from a curved shoulder on a long handle, slanted or upright, with a plain end, a T-grip or a D-grip.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 60, step: 5, default: 45, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel der ganzen Gabel in Grad: 0 steht sie aufrecht mit den Zinken oben, 45 die übliche Diagonale, 60 stark geneigt.", en: "Angle of the whole fork in degrees: 0 it stands upright with the tines at the top, 45 the usual diagonal, 60 leaning far." } },
    tines: { type: "choice", options: ["2", "3", "4"], default: "3", label: { de: "Zinken", en: "Tines" },
      labels: { "2": { de: "Zwei", en: "Two" }, "3": { de: "Drei", en: "Three" }, "4": { de: "Vier", en: "Four" } },
      describe: { de: "Zahl der Zinken: zwei wie an einer alten Heugabel, drei wie an der üblichen Heugabel, vier wie an einer Mistgabel.", en: "Number of tines: two as on an old hay fork, three as on the usual hay fork, four as on a manure fork." } },
    head: { type: "number", min: 0.3, max: 0.5, step: 0.05, default: 0.4, label: { de: "Zinkenlänge", en: "Tine length" },
      describe: { de: "Anteil der Zinken mit ihrem Hals an der ganzen Länge: 0,3 kurze Zinken an einem langen Stiel, 0,4 üblich, 0,5 halb Zinken, halb Stiel.", en: "Share of the tines with their shoulder in the whole length: 0.3 short tines on a long handle, 0.4 usual, 0.5 half tines, half handle." } },
    grip: { type: "choice", options: ["plain", "t", "d"], default: "plain", label: { de: "Griff", en: "Grip" },
      labels: { plain: { de: "Glatt", en: "Plain" }, t: { de: "Quergriff", en: "T-grip" }, d: { de: "D-Griff", en: "D-grip" } },
      describe: { de: "Das Ende des Stiels: glatt wie an der langen Heugabel, ein Querholz (T-Griff) oder ein geschlossener D-Griff wie an Grabgabel und kurzer Mistgabel.", en: "The end of the handle: plain as on a long hay fork, a crossbar (T-grip) or a closed D-grip as on a digging fork and a short manure fork." } },
  },
  presets: {
    "hay-fork": { label: { de: "Heugabel", en: "Hay fork" }, values: { tines: "3", head: 0.35 } },
    "manure-fork": { label: { de: "Mistgabel", en: "Manure fork" }, values: { tines: "4", grip: "d", head: 0.45 } },
    "old-hay-fork": { label: { de: "Alte Heugabel", en: "Old hay fork" }, values: { tines: "2", tilt: 30 } },
    upright: { label: { de: "Aufrecht", en: "Upright" }, values: { tilt: 0 } },
  },
  build(p, pen) {
    const n = Number(p.tines);
    // The handle is wide enough that its outline keeps clear paper inside at every stroke
    const breit = Math.max(2.5, pen.width + 1.5), b = breit / 2;
    const gabel = (L: number): Part[] => {
      // Upright, y down: the tips at y = 0, the bottom of the shoulder at y = h, the handle from there to L; the fork
      // turned about the head's bottom
      const h = p.head * L, drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, h]);
      // Tines spaced so the paper between them reads at 24 px, the outer ones bending into a U that sits on the handle
      // and is wider than it (a handle sticking out beside the U pinches a speck of paper)
      const teilung = Math.max(pen.width + 1.4, 0.1 * L, (2 * (b + pen.width / 2 + 0.5)) / (n - 1)), W = ((n - 1) * teilung) / 2, d = Math.min(0.45 * h, Math.max(W, 2));
      const u = (x: number) => h - d + d * Math.sqrt(Math.max(0, 1 - (x / W) ** 2));
      const teile: Part[] = [stroke(line(...drehen([[-W, 0], ...Array.from({ length: 13 }, (_, i): Pt => {
        const a = Math.PI - (Math.PI * i) / 12;
        return [W * Math.cos(a), h - d + d * Math.sin(a)];
      }), [W, 0]])))];
      for (let k = 1; k < n - 1; k++) { const x = -W + k * teilung; teile.push(stroke(line(...drehen([[x, 0], [x, u(x)]])))); }
      // The shoulder is solid below the tines, so the paper between two tines ends in a round bottom instead of
      // pinching into the corners where an inner tine meets the U
      const y0 = h - d, r = teilung / 2 - pen.width / 2, schulter: Pt[] = [[-W, y0]];
      for (let k = 0; k < n - 1; k++) {
        const c = -W + (k + 0.5) * teilung;
        for (let i = 0; i <= 8; i++) { const a = Math.PI - (Math.PI * i) / 8; schulter.push([c + r * Math.cos(a), y0 + r * Math.sin(a)]); }
      }
      // The U's arc without its two ends, which the polygon already has (a repeated point breaks sharp corners)
      schulter.push([W, y0], ...Array.from({ length: 11 }, (_, i): Pt => { const a = (Math.PI * (i + 1)) / 12; return [W * Math.cos(a), y0 + d * Math.sin(a)]; }));
      teile.push(dot(polygon(...drehen(schulter))));
      teile.push(area(polygon(...drehen([[-b, h], [b, h], [b, L], [-b, L]]))));
      if (p.grip === "t") {
        // A crossbar along the handle's end
        const g = b + pen.width + 1.2;
        teile.push(stroke(line(...drehen([[-g, L], [g, L]]))));
      } else if (p.grip === "d") {
        // A closed ring below the handle: its sides leave the handle's corners and run straight down to the bar, the
        // paper inside at least 2.5 wide
        const g = (pen.width + 2.5) / 2, gh = 2.4 * g;
        teile.push(stroke(polygon(...drehen([[-b, L], [-g, L + 0.3 * gh], [-g, L + gh], [g, L + gh], [g, L + 0.3 * gh], [b, L]]))));
      }
      return teile;
    };
    return largest(10, 34, pen, gabel);
  },
});
