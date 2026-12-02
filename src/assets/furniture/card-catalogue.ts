import { BoxGeometry, CylinderGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const cardCatalogue = defineAsset({
  id: "card-catalogue", category: "furniture",
  title: { de: "Zettelkatalog", en: "Card catalogue" },
  description: { de: "Katalogschrank einer Bibliothek: viele kleine Schubladen in Reihen, jede mit einem Schild und einem gedrechselten Knauf, auf hohen Beinen, einem Sockel oder als Kasten für den Tisch; eine Schublade lässt sich herausziehen und zeigt die Karteikarten mit Leitkarten und einer Stütze dahinter.", en: "A library catalogue cabinet: many small drawers in rows, each with a label and a turned knob, on tall legs, a plinth or as a box for the table; one drawer slides out and shows the index cards with guide cards and a block behind them." },
  params: {
    columns: { type: "integer", label: { de: "Spalten", en: "Columns" }, min: 2, max: 8, default: 4,
      describe: { de: "Schubladen nebeneinander: 4 bei einem üblichen Katalogschrank, 2 bei einem Kasten für den Tisch, 8 bei einer langen Wand im Lesesaal.", en: "Drawers side by side: 4 in a usual catalogue cabinet, 2 in a box for the table, 8 along a long wall in the reading room." } },
    rows: { type: "integer", label: { de: "Reihen", en: "Rows" }, min: 2, max: 12, default: 6,
      describe: { de: "Schubladen übereinander: 6 bei einem Schrank auf Beinen, 10 bis 12 bei einem hohen Schrank auf Sockel, 2 bei einem Tischkasten.", en: "Drawers one above the other: 6 in a cabinet on legs, 10 to 12 in a tall cabinet on a plinth, 2 in a table box." } },
    drawerWidth: { type: "number", label: { de: "Schubladenbreite", en: "Drawer width" }, min: 0.12, max: 0.22, step: 0.01, default: 0.15, unit: "m",
      describe: { de: "Breite einer Schublade vorn: 0,15 m für Karten im Format 7,5 × 12,5 cm, 0,2 m für größere Karteikarten.", en: "Width of one drawer front: 0.15 m for 3 × 5 inch cards, 0.2 m for larger index cards." } },
    drawerHeight: { type: "number", label: { de: "Schubladenhöhe", en: "Drawer height" }, min: 0.08, max: 0.14, step: 0.005, default: 0.1, unit: "m",
      describe: { de: "Höhe einer Schublade vorn: 0,1 m für stehende Karten im Format 7,5 × 12,5 cm, 0,14 m für hohe Karten.", en: "Height of one drawer front: 0.1 m for 3 × 5 inch cards standing up, 0.14 m for tall cards." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.3, max: 0.6, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Tiefe des Schranks von vorn nach hinten: 0,45 m üblich, 0,3 m für einen kurzen Tischkasten, 0,6 m für lange Schubladen.", en: "Depth of the cabinet from front to back: 0.45 m usual, 0.3 m for a short table box, 0.6 m for long drawers." } },
    base: { type: "choice", label: { de: "Unterbau", en: "Base" }, options: ["legs", "plinth", "none"],
      labels: { legs: { de: "Beine", en: "Legs" }, plinth: { de: "Sockel", en: "Plinth" }, none: { de: "keiner", en: "None" } }, default: "legs",
      describe: { de: "Worauf der Schrank steht: vier sich verjüngende Beine mit Zarge (0,5 m hoch), ein niedriger Sockel (8 cm) oder nichts, als Kasten für den Tisch.", en: "What the cabinet stands on: four tapered legs with an apron (0.5 m tall), a low plinth (8 cm), or nothing, as a box for a table." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.05, default: 0.75,
      describe: { de: "Wie weit die herausziehbare Schublade mit Karten gefüllt ist: 0,75 in einem Katalog in Gebrauch, 0 für eine leere Schublade.", en: "How far the drawer that slides out is filled with cards: 0.75 in a catalogue in use, 0 for an empty drawer." } },
    colour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#9a6a3c",
      describe: { de: "Farbe des Holzes: helle Eiche wie in alten Bibliotheken, dunkler Nussbaum, rötliches Kirschholz.", en: "Colour of the wood: light oak as in old libraries, dark walnut, reddish cherry." } },
  },
  presets: {
    library: { label: { de: "Bibliothek", en: "Library" }, values: { columns: 5, rows: 6, base: "legs", colour: "#a8784a" } },
    archive: { label: { de: "Archivschrank", en: "Archive cabinet" }, values: { columns: 6, rows: 12, depth: 0.5, base: "plinth", fill: 0.9, colour: "#5e3e26" } },
    "desk-file": { label: { de: "Tischkartei", en: "Desk card file" }, values: { columns: 2, rows: 2, depth: 0.35, base: "none", colour: "#8a4a30" } },
  },
  rig: { drawer: { label: { de: "Schublade", en: "Drawer" }, type: "slide", axis: [0, 0, 1], min: 0, max: 0.47 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 16000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: wood and paper on the cabinet, wood and paper on the drawer that slides out
    const holz = material("wood", p.colour, 1, 650, { grain: "part" }), papier = material("paint", "#ece2c8", 1, 700);
    const t = new Parts();
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    const C = p.columns, R = p.rows, dw = p.drawerWidth, dh = p.drawerHeight, D = p.depth;
    const sw = 0.02, rail = 0.012, W = C * dw + (C - 1) * rail + 2 * sw, Hb = R * dh + (R - 1) * rail;
    const y0 = p.base === "legs" ? 0.5 : p.base === "plinth" ? 0.08 : 0, yb = y0 + 0.02, yt = yb + Hb;
    // Carcass: bottom, sides, back and the overhanging top
    t.add(holz, grained(blk(W, 0.02, D, 0, y0 + 0.01, 0), "x"));
    for (const s of [-1, 1]) t.add(holz, grained(blk(sw, Hb, D, s * (W / 2 - sw / 2), yb + Hb / 2, 0), "y"));
    t.add(holz, grained(blk(W - 2 * sw, Hb, 0.012, 0, yb + Hb / 2, -D / 2 + 0.006), "x"));
    t.add(holz, grained(rounded(W + 0.03, 0.025, D + 0.02, 0.004, 0, yt + 0.0125, 0.005), "x"));
    // Face frame: stiles between the columns and rails between the rows, flush with the front
    const xc = (i: number) => -W / 2 + sw + i * (dw + rail) + dw / 2, yc = (j: number) => yt - j * (dh + rail) - dh / 2;
    for (let i = 1; i < C; i++) t.add(holz, grained(blk(rail, Hb, 0.02, xc(i) - dw / 2 - rail / 2, yb + Hb / 2, D / 2 - 0.01), "y"));
    for (let j = 1; j < R; j++) t.add(holz, grained(blk(W - 2 * sw, rail, 0.02, 0, yc(j) + dh / 2 + rail / 2, D / 2 - 0.01), "x"));
    // The drawer that slides out: second row from the top, middle column (left of the middle for an even count)
    const mi = Math.floor((C - 1) / 2), mj = Math.min(1, R - 1), ft = 0.018, din = D - 0.012 - 0.004;
    // Inside: one block behind the fronts with a cell left open for that drawer
    const zi = D / 2 - ft - 0.002, bd = zi - (-D / 2 + 0.012), bz = (zi + (-D / 2 + 0.012)) / 2, wi = W - 2 * sw;
    const xl = xc(mi) - dw / 2, xr = xc(mi) + dw / 2, ylo = yc(mj) - dh / 2, yhi = yc(mj) + dh / 2;
    if (yt - yhi > 0.001) t.add(holz, grained(blk(wi, yt - yhi, bd, 0, (yt + yhi) / 2, bz), "x"));
    if (ylo - yb > 0.001) t.add(holz, grained(blk(wi, ylo - yb, bd, 0, (ylo + yb) / 2, bz), "x"));
    if (xl - (-W / 2 + sw) > 0.001) t.add(holz, grained(blk(xl - (-W / 2 + sw), dh, bd, (xl - W / 2 + sw) / 2, yc(mj), bz), "x"));
    if (W / 2 - sw - xr > 0.001) t.add(holz, grained(blk(W / 2 - sw - xr, dh, bd, (xr + W / 2 - sw) / 2, yc(mj), bz), "x"));

    // Drawer front: a board with a raised plate holding a paper label, and a turned knob below it
    const knob = turned([[0.001, 0], [0.006, 0], [0.005, 0.008], [0.011, 0.015], [0.01, 0.021], [0.001, 0.022]], 8);
    const front = (teil: Parts, x: number, y: number) => {
      const fw = dw - 0.003, fh = dh - 0.003, zf = D / 2 - ft / 2, lw = Math.min(0.07, fw * 0.5), lh = Math.min(0.03, fh * 0.3), ly = y + fh * 0.18;
      teil.add(holz, grained(blk(fw, fh, ft, x, y, zf), "x"));
      teil.add(holz, grained(blk(lw + 0.008, lh + 0.008, 0.003, x, ly, D / 2 + 0.0015), "x"));
      teil.add(papier, blk(lw, lh, 0.002, x, ly, D / 2 + 0.004));
      teil.add(holz, grained(knob.clone().rotateX(Math.PI / 2).translate(x, y - fh * 0.2, D / 2), "z"));
    };
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) if (i !== mi || j !== mj) front(t, xc(i), yc(j));

    // The drawer that slides out: front, tray and cards standing on edge, guide cards with tabs and a block behind them
    const s1 = t.moving("drawer", xc(mi), yc(mj), D / 2, { max: Math.round(0.8 * din * 100) / 100 });
    front(s1, xc(mi), yc(mj));
    const tw = dw - 0.006, th = dh - 0.008, tb = 0.006, ts = 0.006, td = din - ft, tz = D / 2 - ft - td / 2, ty = ylo + 0.002;
    const hs = th * 0.55;
    s1.add(holz, grained(blk(tw, tb, td, xc(mi), ty + tb / 2, tz), "z"));
    for (const s of [-1, 1]) s1.add(holz, grained(blk(ts, hs, td, xc(mi) + s * (tw / 2 - ts / 2), ty + tb + hs / 2, tz), "z"));
    s1.add(holz, grained(blk(tw - 2 * ts, hs, ts, xc(mi), ty + tb + hs / 2, tz - td / 2 + ts / 2), "x"));
    // Rod along the bottom that keeps the cards in (a thin wooden dowel through their holes)
    s1.add(holz, new CylinderGeometry(0.003, 0.003, td - ts, 6).rotateX(Math.PI / 2).translate(xc(mi), ty + tb + 0.008, tz));
    const cw = tw - 2 * ts - 0.004, tab = 0.01, ch = Math.min(0.076, th - tb - tab - 0.002), len = (td - ts - 0.02) * p.fill;
    if (len > 0.01) {
      const r = rng(seed + 1), zs = D / 2 - ft - 0.02;
      // Packs of cards about 2.5 cm thick, each led by a guide card with its tab at the left, middle or right
      const n = Math.max(1, Math.round(len / 0.025)), pk = len / n;
      for (let k = 0; k < n; k++) {
        const z1 = zs - k * pk, hk = ch * (0.97 + 0.03 * r());
        s1.add(papier, blk(cw, hk, pk - 0.003, xc(mi), ty + tb + hk / 2, z1 - 0.0015 - (pk - 0.003) / 2));
        s1.add(papier, blk(cw, ch, 0.0015, xc(mi), ty + tb + ch / 2, z1 - 0.00075));
        const tx = xc(mi) + ((k % 3) - 1) * cw / 3;
        s1.add(papier, blk(cw / 3 - 0.004, tab, 0.0015, tx, ty + tb + ch + tab / 2, z1 - 0.00075));
      }
      // The block behind the cards that holds them upright
      s1.add(holz, grained(blk(cw, ch * 0.8, 0.015, xc(mi), ty + tb + ch * 0.4, zs - len - 0.0075), "x"));
    }

    if (p.base === "legs") {
      // Four tapered square legs under the corners and an apron between them
      const lt = 0.045, lb = 0.03, ax = W / 2 - 0.03, az = D / 2 - 0.03, ah = 0.07;
      for (const sx of [-1, 1]) for (const sz of [-1, 1])
        t.add(holz, grained(new CylinderGeometry(lt / Math.SQRT2, lb / Math.SQRT2, y0, 4).rotateY(Math.PI / 4).translate(sx * ax, y0 / 2, sz * az), "y"));
      for (const s of [-1, 1]) {
        t.add(holz, grained(blk(2 * ax - lt, ah, 0.02, 0, y0 - ah / 2, s * (az + lt / 2 - 0.025)), "x"));
        t.add(holz, grained(blk(0.02, ah, 2 * az - lt, s * (ax + lt / 2 - 0.025), y0 - ah / 2, 0), "z"));
      }
    } else if (p.base === "plinth") {
      t.add(holz, grained(rounded(W - 0.03, y0, D - 0.03, 0.004, 0, y0 / 2, -0.005), "x"));
    }
    return t.group();
  },
});
