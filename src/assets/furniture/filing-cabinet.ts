import { BoxGeometry, CylinderGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const filingCabinet = defineAsset({
  id: "filing-cabinet", category: "furniture",
  title: { de: "Aktenschrank", en: "Filing cabinet" },
  description: { de: "Ein Hängeregistraturschrank aus lackiertem Stahlblech für Büros, Amtsstuben und Archive: zwei bis vier Schubladen übereinander, jede mit Griff und Schildhalter, auf einem zurückgesetzten Sockel; die oberste Schublade lässt sich herausziehen und zeigt Hängemappen mit Reitern.", en: "A suspension filing cabinet of painted sheet steel for offices, town halls and archives: two to four drawers one above the other, each with a handle and a label holder, on a recessed plinth; the top drawer slides out and shows hanging folders with tabs." },
  params: {
    drawers: { type: "integer", label: { de: "Schubladen", en: "Drawers" }, min: 2, max: 4, default: 4,
      describe: { de: "Schubladen übereinander: 4 bei einem üblichen Aktenschrank (etwa 1,3 m hoch), 2 bei einem niedrigen Schrank neben dem Schreibtisch.", en: "Drawers one above the other: 4 in a usual filing cabinet (about 1.3 m tall), 2 in a low cabinet beside a desk." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.38, max: 0.5, step: 0.01, default: 0.47, unit: "m",
      describe: { de: "Breite des Schranks: 0,47 m für Hängemappen im Folioformat, 0,4 m für A4 oder Letter.", en: "Width of the cabinet: 0.47 m for foolscap hanging folders, 0.4 m for A4 or letter." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.45, max: 0.72, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten: 0,62 m üblich, 0,5 m neben einem Schreibtisch, 0,72 m für lange Schubladen im Archiv.", en: "Depth from front to back: 0.62 m usual, 0.5 m beside a desk, 0.72 m for long drawers in an archive." } },
    drawerHeight: { type: "number", label: { de: "Schubladenhöhe", en: "Drawer height" }, min: 0.25, max: 0.34, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Höhe einer Schubladenfront: 0,3 m für Hängemappen, 0,25 m bei einem flachen Schrank, 0,34 m für hohe Ordner.", en: "Height of one drawer front: 0.3 m for hanging folders, 0.25 m in a low cabinet, 0.34 m for tall files." } },
    handle: { type: "choice", label: { de: "Griff", en: "Handle" }, options: ["bar", "half-round"], default: "bar",
      labels: { bar: { de: "Bügelgriff", en: "Bar" }, "half-round": { de: "Griffleiste", en: "Half-round" } },
      describe: { de: "Ein Bügelgriff auf zwei Stützen, 12 cm breit, oder eine halbrunde Griffleiste, 11 cm breit, wie bei alten Schränken.", en: "A bar handle on two posts, 12 cm wide, or a half-round pull, 11 cm wide, as on old cabinets." } },
    lock: { type: "boolean", label: { de: "Schloss", en: "Lock" }, default: true,
      describe: { de: "An: ein rundes Zylinderschloss oben rechts an der obersten Schublade, das alle Schubladen sperrt. Aus: keins.", en: "On: a round cylinder lock at the top right of the top drawer that locks every drawer. Off: none." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.05, default: 0.7,
      describe: { de: "Wie weit die oberste Schublade mit Hängemappen gefüllt ist: 0,7 in einem Büro, 1 voll, 0 leer.", en: "How far the top drawer is filled with hanging folders: 0.7 in an office, 1 full, 0 empty." } },
    colour: { type: "color", label: { de: "Lackfarbe", en: "Paint colour" }, default: "#8c9399",
      describe: { de: "Farbe des lackierten Stahls: #8c9399 Grau, #d8d2c4 Beige, #5b6346 Olivgrün wie bei alten Behördenschränken.", en: "Colour of the painted steel: #8c9399 grey, #d8d2c4 beige, #5b6346 olive green as on old government cabinets." } },
  },
  presets: {
    office: { label: { de: "Büro", en: "Office" }, values: { drawers: 4, handle: "bar", colour: "#8c9399" } },
    "desk-side": { label: { de: "Neben dem Schreibtisch", en: "Desk side" }, values: { drawers: 2, width: 0.4, depth: 0.5, drawerHeight: 0.28, lock: false, colour: "#d8d2c4" } },
    archive: { label: { de: "Archiv", en: "Archive" }, values: { drawers: 4, depth: 0.72, drawerHeight: 0.32, handle: "half-round", fill: 1, colour: "#5b6346" } },
  },
  rig: { drawer: { label: { de: "Oberste Schublade", en: "Top drawer" }, type: "slide", axis: [0, 0, 1], min: 0, max: 0.54 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: steel and paper on the cabinet, steel and paper on the top drawer that slides out
    const stahl = material("paint", p.colour, 1, 450), papier = material("paint", "#e9dfc4", 1, 700);
    const t = new Parts();
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    const W = p.width, D = p.depth, n = p.drawers, dh = p.drawerHeight, sb = 0.012, ft = 0.02, gap = 0.004;
    const y0 = 0.05, yt = y0 + n * dh, zf = D / 2 - ft;
    // Carcass: sides, back, top with rounded edges, and a plinth set back under the front
    for (const s of [-1, 1]) t.add(stahl, blk(sb, yt - y0 + 0.01, D - ft, s * (W / 2 - sb / 2), (yt + y0) / 2, -ft / 2));
    t.add(stahl, blk(W - 2 * sb, yt - y0, sb, 0, (yt + y0) / 2, -D / 2 + sb / 2));
    t.add(stahl, rounded(W, 0.012, D, 0.005, 0, yt + 0.006, 0));
    t.add(stahl, blk(W - 0.01, y0 + 0.01, D - 0.05, 0, (y0 + 0.01) / 2, -0.03));
    // Inside: the lower drawers as one block behind their fronts, and an open cell for the top drawer
    const yc = (j: number) => yt - j * dh - dh / 2, wi = W - 2 * sb, bd = zf - (-D / 2 + sb), bz = (zf - D / 2 + sb) / 2;
    t.add(stahl, blk(wi, yt - dh - y0, bd, 0, (yt - dh + y0) / 2, bz));

    // A drawer front: a panel with a label holder holding a card, the handle below it, the lock on the top one
    const front = (teil: Parts, y: number, top: boolean) => {
      const fw = W - 0.004, fh = dh - gap, hy = y + fh * 0.05, ly = y + fh * 0.27, lw = 0.09, lh = 0.035;
      teil.add(stahl, rounded(fw, fh, ft, 0.004, 0, y, zf + ft / 2));
      // Label holder: a thin frame around a paper card
      teil.add(stahl, blk(lw + 0.012, 0.005, 0.006, 0, ly - lh / 2 - 0.0025, D / 2 + 0.003));
      for (const s of [-1, 1]) teil.add(stahl, blk(0.006, lh, 0.006, s * (lw / 2 + 0.003), ly, D / 2 + 0.003));
      teil.add(papier, blk(lw, lh, 0.002, 0, ly, D / 2 + 0.001));
      if (p.handle === "bar") {
        // A round bar on two posts standing out from the front
        for (const s of [-1, 1]) teil.add(stahl, new CylinderGeometry(0.006, 0.006, 0.03, 8).rotateX(Math.PI / 2).translate(s * 0.055, hy, D / 2 + 0.015));
        teil.add(stahl, new CylinderGeometry(0.007, 0.007, 0.13, 8).rotateZ(Math.PI / 2).translate(0, hy, D / 2 + 0.03));
      } else {
        // A half-round pull: its flat side against the front
        teil.add(stahl, new CylinderGeometry(0.028, 0.028, 0.11, 12, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI / 2).translate(0, hy, D / 2));
      }
      if (top && p.lock) teil.add(stahl, new CylinderGeometry(0.011, 0.011, 0.012, 12).rotateX(Math.PI / 2).translate(fw / 2 - 0.04, y + fh / 2 - 0.035, D / 2 + 0.006));
    };
    for (let j = 1; j < n; j++) front(t, yc(j), false);

    // The top drawer: front, a steel box with rails along its top edges, hanging folders with tabs
    const din = D - sb - ft - 0.01, s1 = t.moving("drawer", 0, yc(0), D / 2, { max: Math.round(0.85 * din * 100) / 100 });
    front(s1, yc(0), true);
    const bw = wi - 0.03, bh = dh - 0.05, bb = yc(0) - dh / 2 + 0.02, bz2 = zf - din / 2, bs = 0.008;
    s1.add(stahl, blk(bw, bs, din, 0, bb + bs / 2, bz2));
    for (const s of [-1, 1]) s1.add(stahl, blk(bs, bh, din, s * (bw / 2 - bs / 2), bb + bh / 2, bz2));
    s1.add(stahl, blk(bw - 2 * bs, bh, bs, 0, bb + bh / 2, zf - din + bs / 2));
    const fy = bb + bh - 0.01;
    for (const s of [-1, 1]) s1.add(stahl, blk(0.012, 0.012, din, s * (bw / 2 - bs - 0.006), fy, bz2));
    // Hanging folders: thin boards across the drawer from the front, about 2 cm apart, with tabs left, middle or right
    const len = (din - 0.04) * p.fill, cw = bw - 2 * bs - 0.004, ch = bh - 0.03;
    if (len > 0.02) {
      const r = rng(seed + 1), k = Math.max(1, Math.round(len / 0.02)), pk = len / k;
      for (let i = 0; i < k; i++) {
        const z = zf - 0.03 - i * pk, h = ch * (0.92 + 0.08 * r()), th = 0.004 + 0.008 * r();
        s1.add(papier, blk(cw, h, th, 0, fy + 0.006 - h / 2, z));
        s1.add(papier, blk(cw / 4, 0.018, 0.002, (Math.floor(r() * 3) - 1) * cw / 3, fy + 0.015, z + th / 2));
      }
    }
    return t.group();
  },
});
