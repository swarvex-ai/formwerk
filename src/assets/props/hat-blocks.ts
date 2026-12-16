import { TorusGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// Crown blocks as [radius, y] from the floor of the block up, for a head of 57 cm (rb 0.09) and a crown depth d
const RB = 0.09;
const KRONEN: Record<"dome" | "flat" | "tall", (d: number) => [number, number][]> = {
  // A round crown for a bowler or a cloche
  dome: (d) => [[0.0006, 0], [RB, 0], [RB, 0.38 * d], [RB * 0.97, 0.62 * d], [RB * 0.86, 0.8 * d], [RB * 0.64, 0.93 * d], [RB * 0.34, 0.99 * d], [0.0006, d]],
  // Straight sides and a flat top with a rounded edge, for a boater or a pillbox
  flat: (d) => [[0.0006, 0], [RB, 0], [RB * 0.985, d - 0.014], [RB * 0.96, d - 0.004], [RB * 0.9, d], [0.0006, d]],
  // A tall crown flaring a little to the top, for a top hat
  tall: (d) => [[0.0006, 0], [RB, 0], [RB * 1.05, d - 0.01], [RB * 1.035, d - 0.002], [RB * 0.98, d], [0.0006, d]],
};

export const hatBlocks = defineAsset({
  id: "hat-blocks", category: "props",
  title: { de: "Hutformen", en: "Hat blocks" },
  description: {
    de: "Hutformen aus hellem Lindenholz für die Hutmacherei: eine Reihe gedrechselter Kopfformen auf einem Brett, rund für Melone und Glocke, flach für den Strohhut oder hoch für den Zylinder, auf Wunsch auf Ständern und über einer flachen Krempenform; über die ersten ist ein Filzstumpen gezogen und mit einer Schnur festgebunden.",
    en: "Hat blocks of pale lime wood for a milliner's workshop: a row of turned head forms on a board, round for a bowler or a cloche, flat for a boater or tall for a top hat, on stands if wanted and over a flat brim block; felt hoods are pulled over the first ones and tied down with a cord.",
  },
  params: {
    count: { type: "number", label: { de: "Anzahl", en: "Count" }, min: 1, max: 5, step: 1, default: 3,
      describe: { de: "Zahl der Hutformen in der Reihe: 1 auf dem Arbeitstisch, 3 üblich, 5 auf einem langen Regalbrett.", en: "Number of blocks in the row: 1 on a work table, 3 usual, 5 on a long shelf board." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["dome", "flat", "tall"], default: "dome",
      labels: { dome: { de: "rund", en: "round" }, flat: { de: "flach", en: "flat" }, tall: { de: "hoch", en: "tall" } },
      describe: { de: "Form der Kopfformen: rund für Melone und Glockenhut, flach mit gerader Seite für Strohhut und Pillbox, hoch und oben etwas weiter für den Zylinder.", en: "Shape of the crown blocks: round for a bowler and a cloche, flat with straight sides for a boater and a pillbox, tall and a little wider at the top for a top hat." } },
    depth: { type: "number", label: { de: "Kopfhöhe", en: "Crown depth" }, min: 0.07, max: 0.18, step: 0.005, default: 0.12, unit: "m",
      describe: { de: "Höhe der Kopfform: 0,07 m Strohhut oder Pillbox, 0,11 m Melone, 0,15 m Zylinder, 0,18 m ein sehr hoher Zylinder.", en: "Height of the crown block: 0.07 m a boater or a pillbox, 0.11 m a bowler, 0.15 m a top hat, 0.18 m a very tall top hat." } },
    brim: { type: "number", label: { de: "Krempe", en: "Brim" }, min: 0, max: 0.08, step: 0.005, default: 0.045, unit: "m",
      describe: { de: "Breite der flachen Krempenform unter der Kopfform: 0 ohne Krempenform, 0,04 m Melone oder Zylinder, 0,08 m ein breiter Strohhut.", en: "Width of the flat brim block under the crown block: 0 without a brim block, 0.04 m a bowler or a top hat, 0.08 m a wide boater." } },
    stand: { type: "number", label: { de: "Ständer", en: "Stand" }, min: 0, max: 0.3, step: 0.01, default: 0, unit: "m",
      describe: { de: "Höhe des gedrechselten Ständers unter jeder Form: 0 die Formen stehen auf dem Brett, 0,15 m zum Arbeiten am Tisch, 0,3 m im Schaufenster.", en: "Height of the turned stand under each block: 0 the blocks stand on the board, 0.15 m for working at a table, 0.3 m in a shop window." } },
    hoods: { type: "number", label: { de: "Filzstumpen", en: "Felt hoods" }, min: 0, max: 5, step: 1, default: 1,
      describe: { de: "Auf wie vielen Formen von links ein Filzstumpen zum Formen gezogen und mit einer Schnur festgebunden ist: 0 leere Formen, 1 bei der Arbeit, mehr bei einer Bestellung von mehreren Hüten.", en: "On how many blocks, from the left, a felt hood is pulled over for shaping and tied down with a cord: 0 bare blocks, 1 at work, more for an order of several hats." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#d2b28a",
      describe: { de: "Farbe der Formen: #d2b28a helle Linde, #b8875a alte Linde, nachgedunkelt, #8a5a32 Buche.", en: "Colour of the blocks: #d2b28a pale lime wood, #b8875a old lime wood, darkened, #8a5a32 beech." } },
    board: { type: "color", label: { de: "Brett", en: "Board" }, default: "#6a4428",
      describe: { de: "Farbe von Brett und Ständern: #6a4428 Nussbaum, #8a6038 Eiche, #3a2a1e dunkel gebeizt.", en: "Colour of the board and the stands: #6a4428 walnut, #8a6038 oak, #3a2a1e stained dark." } },
    felt: { type: "color", label: { de: "Filz", en: "Felt" }, default: "#7a2e30",
      describe: { de: "Farbe der Filzstumpen: #7a2e30 weinrot, #3a3a3c anthrazit, #5a4636 braun, #c8b48a Naturfilz.", en: "Colour of the felt hoods: #7a2e30 wine red, #3a3a3c charcoal, #5a4636 brown, #c8b48a natural felt." } },
  },
  presets: {
    workshop: { label: { de: "Werkstatt", en: "Workshop" }, values: { count: 3, shape: "dome", depth: 0.12, brim: 0.045, stand: 0, hoods: 1 } },
    "top-hats": { label: { de: "Zylinder", en: "Top hats" }, values: { count: 2, shape: "tall", depth: 0.155, brim: 0.04, stand: 0.15, hoods: 2, felt: "#2a2a2c" } },
    boaters: { label: { de: "Strohhüte", en: "Boaters" }, values: { count: 4, shape: "flat", depth: 0.07, brim: 0.075, stand: 0, hoods: 0, wood: "#b8875a" } },
    "single-block": { label: { de: "Einzelform", en: "Single block" }, values: { count: 1, shape: "dome", depth: 0.11, brim: 0, stand: 0.28, hoods: 1, felt: "#3a3a3c" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 16000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    // Blocks of lime wood drawn solid, their grain upright with the pith on each block's axis, the board's along x;
    // a felt hood is a shell a few millimetres thick
    const form = material("wood", p.wood, 2, 450, { grain: "part" }), brett = material("wood", p.board, 2, 650, { grain: "part" });
    const filz = material("paint", p.felt, 1, 300), schnur = material("paint", "#d8cfb8", 1, 500);
    const n = p.count, d = p.depth, kr = p.brim, st = p.stand, hoods = Math.min(p.hoods, n);
    const krone = KRONEN[p.shape as keyof typeof KRONEN](d);
    const randR = kr > 0 ? RB + kr : RB + (hoods > 0 ? 0.045 : 0.012); // what one block needs round it
    const sp = 2 * randR + 0.03, B = 0.03; // spacing along x, thickness of the board
    const W = sp * n + 0.02, D = Math.max(0.22, 2 * randR + 0.04);
    t.add(brett, grained(rounded(W, B, D, 0.006, 0, B / 2, 0), "x"));

    for (let i = 0; i < n; i++) {
      const x = -((n - 1) / 2) * sp + i * sp;
      let y = B;
      if (st > 0) {
        // A turned stand: a round foot on the board, a slim post, a cup the block sits on
        t.add(brett, grained(turned([[0.0006, 0], [0.06, 0], [0.06, 0.01], [0.045, 0.018], [0.022, 0.03], [0.016, 0.045],
          [0.018, st - 0.025], [0.022, st - 0.015], [0.04, st - 0.008], [0.04, st], [0.0006, st]], 24, x, y, 0), "y", [x, 0, 0]));
        y += st;
      }
      if (kr > 0) {
        // The brim block: a flat disc, its upper face falling a little to the edge, a groove where the crown sits
        const R = RB + kr;
        t.add(form, grained(turned([[0.0006, 0], [R - 0.004, 0], [R, 0.004], [R, 0.014], [R - 0.006, 0.02], [RB + 0.01, 0.024],
          [RB + 0.004, 0.022], [RB, 0.024], [0.0006, 0.024]], 32, x, y, 0), "y", [x, 0, 0]));
        y += 0.024;
      }
      // The crown block, with a scored line round its foot where a cord holds the felt
      t.add(form, grained(turned([[0.0006, 0], [RB * 0.96, 0], ...krone.slice(1, 2).map(([r]): [number, number] => [r, 0.006]),
        [RB - 0.003, 0.009], [RB, 0.012], ...krone.slice(2)], 32, x, y, 0), "y", [x, 0, 0]));

      if (i < hoods) {
        // A felt hood pulled over the crown, 3 mm outside the block: the profile runs from inside the block out under
        // the skirt, round its edge and back up the outside to the top, so every face points out of the felt
        const e = 0.003, R = RB + kr;
        const rock: [number, number][] = kr > 0
          // over the brim block and down its edge
          ? [[R - 0.004, -0.012], [R + e, -0.012], [R + e, -0.01 + e], [R - 0.006, -0.004 + e], [RB + 0.01, e]]
          // a stiff skirt standing out round the foot of the crown
          : [[RB + 0.04, 0.002], [RB + 0.045, 0.006], [RB + 0.032, 0.011], [RB + 0.012, 0.015]];
        const aussen = krone.slice(2).map(([r, yy]): [number, number] => [r + e, yy + (yy > d * 0.5 ? e : 0)]);
        aussen[aussen.length - 1][0] = 0.0006;
        t.add(filz, turned([[0.0006, d * 0.5], [RB - 0.006, d * 0.5], [RB - 0.006, 0.01], ...rock, [RB + e, 0.018], ...aussen], 32, x, y, 0));
        // The cord round the foot of the crown
        t.add(schnur, new TorusGeometry(RB + e + 0.0035, 0.0028, 5, 32).rotateX(Math.PI / 2).translate(x, y + 0.012, 0));
      }
    }
    return t.group();
  },
});
