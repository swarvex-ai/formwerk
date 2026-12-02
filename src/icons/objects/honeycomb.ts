import { onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, fits, largest, partsBox } from "../shared";

// Cell centres on a pointy-top lattice, in steps of one centre distance
const ZELLEN: Record<string, Pt[]> = {
  "3": [[-0.5, 0], [0.5, 0], [0, Math.sqrt(3) / 2]],
  "4": [[0, -Math.sqrt(3) / 2], [-0.5, 0], [0.5, 0], [0, Math.sqrt(3) / 2]],
  "7": [[0, 0], [-1, 0], [1, 0], [-0.5, -Math.sqrt(3) / 2], [0.5, -Math.sqrt(3) / 2], [-0.5, Math.sqrt(3) / 2], [0.5, Math.sqrt(3) / 2]],
};
// Which cells hold honey ("some"): every other one, the middle one first
const VOLL: Record<string, number[]> = { "3": [0, 2], "4": [0, 3], "7": [0, 1, 4, 6] };

export const honeycomb = defineIcon({
  id: "honeycomb",
  category: "objects",
  title: { de: "Honigwabe", en: "Honeycomb" },
  description: {
    de: "Eine Honigwabe aus drei, vier oder sieben Sechsecken mit schmalen Fugen, leer oder mit Honig gefüllt, auf Wunsch mit einem Tropfen, für Honig, Imkerei, Bienen, Natur und süße Speisen.",
    en: "A honeycomb of three, four or seven hexagons with narrow joints, empty or filled with honey, optionally with a drop, for honey, beekeeping, bees, nature and sweet food.",
  },
  params: {
    size: {
      type: "number",
      min: 14,
      max: 21.5,
      step: 0.5,
      default: 20,
      label: { de: "Größe", en: "Size" },
      describe: {
        de: "Höhe der Wabe mit Tropfen in Rasterpunkten (von 24): 14 klein, 20 üblich, 21,5 so groß wie möglich; breite Waben werden kleiner, damit sie passen, aber nie so klein, dass die Zellen innen zulaufen.",
        en: "Height of the comb with its drop in grid units (of 24): 14 small, 20 usual, 21.5 as large as it gets; wide combs get smaller so they fit, but never so small that the cells close up inside.",
      },
    },
    cells: {
      type: "choice",
      options: ["3", "4", "7"],
      default: "7",
      label: { de: "Zellen", en: "Cells" },
      labels: { "3": { de: "Drei", en: "Three" }, "4": { de: "Vier", en: "Four" }, "7": { de: "Sieben", en: "Seven" } },
      describe: {
        de: "Wie viele Sechsecke die Wabe hat: drei im Dreieck, vier als Raute oder sieben, eines in der Mitte und sechs darum.",
        en: "How many hexagons the comb has: three in a triangle, four as a diamond, or seven, one in the middle and six around it.",
      },
    },
    orientation: {
      type: "choice",
      options: ["flat", "pointy"],
      default: "flat",
      label: { de: "Lage", en: "Orientation" },
      labels: { flat: { de: "Flach", en: "Flat" }, pointy: { de: "Spitz", en: "Pointy" } },
      describe: {
        de: "Flach: die Sechsecke haben oben und unten eine Kante; spitz: oben und unten eine Ecke, wie Zellen in einem stehenden Rähmchen.",
        en: "Flat: the hexagons have an edge at the top and bottom; pointy: a corner at the top and bottom, like the cells in an upright frame.",
      },
    },
    joint: {
      type: "number",
      min: 1.25,
      max: 3,
      step: 0.25,
      default: 1.25,
      label: { de: "Fuge", en: "Joint" },
      describe: {
        de: "Freier Abstand zwischen zwei Zellen in Rasterpunkten: 1,25 eng wie eine echte Wabe, 3 weit auseinander wie Kacheln; wo die Wabe sonst nicht passt, werden die Fugen schmaler.",
        en: "Clear space between two cells in grid units: 1.25 tight like a real comb, 3 far apart like tiles; where the comb would not fit otherwise, the joints get narrower.",
      },
    },
    honey: {
      type: "choice",
      options: ["none", "some", "all"],
      default: "some",
      label: { de: "Honig", en: "Honey" },
      labels: { none: { de: "Leer", en: "Empty" }, some: { de: "Einige", en: "Some" }, all: { de: "Alle", en: "All" } },
      describe: {
        de: "Welche Zellen bis zum Rand mit Honig gefüllt sind: keine, einige im Wechsel mit leeren oder alle; im gefüllten Stil ist es umgekehrt, dort bleiben die Honigzellen innen hell.",
        en: "Which cells are filled with honey up to their edge: none, some alternating with empty ones, or all; in the filled style it is the other way round, the honey cells stay light inside.",
      },
    },
    drop: {
      type: "boolean",
      default: false,
      label: { de: "Tropfen", en: "Drop" },
      describe: {
        de: "Ein Honigtropfen, der unten aus einer Zelle läuft; bei dickem Strich wird er kleiner, damit die Wabe passt.",
        en: "A drop of honey running out of the bottom of a cell; with a heavy stroke it gets smaller so the comb fits.",
      },
    },
  },
  presets: {
    comb: { label: { de: "Wabe", en: "Comb" }, values: { cells: "7", honey: "some" } },
    dripping: { label: { de: "Tropfend", en: "Dripping" }, values: { cells: "4", honey: "all", drop: true } },
    tiles: { label: { de: "Kacheln", en: "Tiles" }, values: { cells: "3", orientation: "pointy", joint: 2.5, honey: "none" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, w3 = Math.sqrt(3);
    const flach = p.orientation === "flat";
    // A hexagon of circumradius r about c: corners at the top and bottom (pointy) or at the sides (flat)
    const sechseck = (c: Pt, r: number) => polygon(...Array.from({ length: 6 }, (_, k) => onCircle(c, r, (flach ? 30 : 0) + 60 * k)));
    const wabe = (r: number, fuge: number, kopf = Infinity): Part[] => {
      // Centre distance: the cell across, both half strokes and the clear joint
      const d = w3 * r + pen.width + fuge;
      const mitten = ZELLEN[p.cells].map(([x, y]): Pt => (flach ? [12 + y * d, 12 + x * d] : [12 + x * d, 12 + y * d]));
      const parts: Part[] = mitten.map((c) => area(sechseck(c, r)));
      // Honey fills a cell up to the inside of its stroke (0.05 under it, so no seam shows); filled, it is cut out
      if (p.honey !== "none") {
        const welche = p.honey === "all" ? mitten.map((_, i) => i) : VOLL[p.cells];
        for (const i of welche) parts.push(detail(sechseck(mitten[i], r - (2 / w3) * (hw - 0.05)), true));
      }
      if (p.drop) {
        // A drop running out of the bottom of a cell: a round head below a point that starts inside the cell's stroke,
        // where the drop is already 1.4 wide. It hangs from the cell where it reaches least far down without coming near
        // another cell (nearest the middle)
        const rk = Math.min(kopf, Math.max(1.1, 0.5 * r)), spitze = 1.7 * rk;
        let best: { x: number; top: number; low: number } | null = null;
        for (const c of mitten) {
          const top = c[1] + (flach ? (w3 / 2) * r : r) + hw - 1, cy = top + spitze;
          if (mitten.some((o) => o !== c && Math.hypot(o[0] - c[0], o[1] - cy) < r + hw + CLEAR + rk)) continue;
          const low = cy + rk;
          if (!best || low < best.low - 1e-6 || (low < best.low + 1e-6 && Math.abs(c[0] - 12) < Math.abs(best.x - 12) - 1e-6)) best = { x: c[0], top, low };
        }
        if (best) {
          const beta = (Math.acos(rk / spitze) * 180) / Math.PI, n = 24, pts: Pt[] = [[best.x, best.top]];
          for (let i = 0; i <= n; i++) pts.push(onCircle([best.x, best.top + spitze], rk, beta + ((360 - 2 * beta) * i) / n));
          parts.push(dot(polygon(...pts)));
        }
      }
      return parts;
    };
    // Each cell keeps at least 0.9 of paper inside its stroke; where that does not fit, the joints narrow first and
    // then the drop gets smaller
    const rMin = (2 / w3) * (hw + 0.9);
    let fuge = p.joint, kopf = 1.1;
    while (fuge > 1.25 && !fits(wabe(rMin, fuge), pen)) fuge -= 0.25;
    while (kopf > 0.7 && !fits(wabe(rMin, fuge, kopf), pen)) kopf -= 0.05;
    if (fits(wabe(rMin, fuge), pen)) kopf = Infinity;
    // The comb's height grows in a straight line with the circumradius: aim at the size, then shrink until it fits
    const hoehe = (r: number) => { const [, y0, , y1] = partsBox(wabe(r, fuge, kopf), pen); return y1 - y0; };
    const h0 = hoehe(1), h1 = hoehe(2), ziel = Math.max(rMin, 1 + (p.size - h0) / (h1 - h0));
    return largest(rMin, ziel, pen, (r) => wabe(r, fuge, kopf));
  },
});
