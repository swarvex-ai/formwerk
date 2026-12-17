import { CylinderGeometry, TorusGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const candleMould = defineAsset({
  id: "candle-mould", category: "props",
  title: { de: "Kerzenform", en: "Candle mould" },
  description: {
    de: "Eine Gießform aus Blech für Kerzen: Reihen spitz zulaufender Röhren hängen unter einer flachen Gießwanne, in die das Wachs gegossen wird. Über jeder Reihe liegt ein Holzstab, an dem die Dochte festgebunden sind; unten schauen die Dochtenden aus den Spitzen. Die Form steht auf vier Blechbeinen in einer flachen Tropfschale.",
    en: "A tin mould for casting candles: rows of tapering tubes hang under a shallow pouring tray into which the wax is poured. A wooden rod lies over each row with the wicks tied to it; at the bottom the wick ends poke out of the tips. The mould stands on four tin legs in a shallow drip tray.",
  },
  params: {
    rows: { type: "integer", label: { de: "Reihen", en: "Rows" }, min: 1, max: 3, default: 2,
      describe: { de: "Wie viele Reihen Röhren hintereinander stehen: 1 eine schmale Form, 2 üblich, 3 eine breite Form.", en: "How many rows of tubes stand one behind the other: 1 a narrow mould, 2 usual, 3 a wide mould." } },
    tubes: { type: "integer", label: { de: "Röhren je Reihe", en: "Tubes per row" }, min: 2, max: 8, default: 6,
      describe: { de: "Wie viele Röhren in jeder Reihe nebeneinander stehen: 2 eine kleine Form, 6 üblich (zwei Reihen ergeben ein Dutzend), 8 eine lange Form.", en: "How many tubes stand side by side in each row: 2 a small mould, 6 usual (two rows make a dozen), 8 a long mould." } },
    length: { type: "number", label: { de: "Kerzenlänge", en: "Candle length" }, min: 0.15, max: 0.35, step: 0.01, default: 0.25, unit: "m",
      describe: { de: "Länge der Röhren und damit der gegossenen Kerzen: 0,15 m kurze Kerzen, 0,25 m übliche Tafelkerzen, 0,35 m lange Kerzen.", en: "Length of the tubes and so of the cast candles: 0.15 m short candles, 0.25 m usual table candles, 0.35 m long candles." } },
    bore: { type: "number", label: { de: "Weite", en: "Bore" }, min: 0.016, max: 0.032, step: 0.001, default: 0.022, unit: "m",
      describe: { de: "Durchmesser der Röhren oben, also der Kerzen am Fuß; nach unten werden sie ein Fünftel enger: 0,016 m dünne Kerzen, 0,022 m übliche, 0,032 m dicke.", en: "Diameter of the tubes at the top, so of the candles at their base; they narrow by a fifth towards the bottom: 0.016 m thin candles, 0.022 m usual, 0.032 m thick." } },
    wicks: { type: "boolean", label: { de: "Dochte", en: "Wicks" }, default: true,
      describe: { de: "Ob die Form zum Gießen vorbereitet ist: Holzstäbe über den Reihen mit festgebundenen Dochten, die unten aus den Spitzen schauen. Aus: nur die leere Form mit dem Wachsrest in der Wanne.", en: "Whether the mould is set up for casting: wooden rods over the rows with the wicks tied on, poking out of the tips at the bottom. Off: just the mould with the leftover wax in the tray." } },
    tin: { type: "color", label: { de: "Blech", en: "Tin" }, default: "#9a9a94",
      describe: { de: "Farbe des Blechs: blankes Weißblech #9a9a94, angelaufen #7a766c, Messing #b0904a.", en: "Colour of the tin: bright tinplate #9a9a94, tarnished #7a766c, brass #b0904a." } },
    wax: { type: "color", label: { de: "Wachs", en: "Wax" }, default: "#ece2c8",
      describe: { de: "Farbe des Wachses in der Wanne: weißes Paraffin #ece2c8, Bienenwachs #d8a845, Talg #e0d4a8.", en: "Colour of the wax in the tray: white paraffin #ece2c8, beeswax #d8a845, tallow #e0d4a8." } },
  },
  presets: {
    dozen: { label: { de: "Dutzend", en: "Dozen" }, values: { rows: 2, tubes: 6 } },
    tapers: { label: { de: "Lange Kerzen", en: "Tapers" }, values: { rows: 1, tubes: 8, length: 0.34, bore: 0.018, tin: "#7a766c", wax: "#e0d4a8" } },
    beeswax: { label: { de: "Bienenwachs", en: "Beeswax" }, values: { rows: 3, tubes: 3, length: 0.17, bore: 0.03, tin: "#b0904a", wax: "#d8a845" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 10000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: the tin, the wax in the tray, the wicks, and the wooden wick rods
    const blech = material("metal", p.tin, 2, 1500);
    const wachs = material("paint", p.wax, 1, 900, { plain: true }), docht = material("paint", "#d8cfbc", 1, 500, { plain: true });
    const holz = material("wood", "#8a6038", 2, undefined, { grain: "part" });
    const t = new Parts(), r = rng(seed);
    const rt = p.bore / 2, rb = rt * 0.8, pitch = p.bore + 0.016;
    const Lx = p.tubes * pitch + 0.02, Dz = p.rows * pitch + 0.02;
    const tip = 0.035, y0 = tip + 0.012 + p.length, th = 0.045, wt = 0.002;
    const xs = (i: number) => (i - (p.tubes - 1) / 2) * pitch, zs = (j: number) => (j - (p.rows - 1) / 2) * pitch;

    // The drip tray on the floor, 4 cm larger than the mould on every side
    const Px = Lx + 0.08, Pz = Dz + 0.08, ph = 0.025;
    t.add(blech, rounded(Px, wt, Pz, 0.001, 0, wt / 2, 0, 1));
    for (const s of [-1, 1]) {
      t.add(blech, rounded(Px, ph, wt, 0.001, 0, ph / 2, s * (Pz / 2 - wt / 2), 1));
      t.add(blech, rounded(wt, ph, Pz, 0.001, s * (Px / 2 - wt / 2), ph / 2, 0, 1));
      t.add(blech, new CylinderGeometry(0.004, 0.004, Px + 0.008, 8).rotateZ(Math.PI / 2).translate(0, ph, s * (Pz / 2)));
      t.add(blech, new CylinderGeometry(0.004, 0.004, Pz + 0.008, 8).rotateX(Math.PI / 2).translate(s * (Px / 2), ph, 0));
    }

    // Four legs from the drip tray to the corners of the pouring tray, joined by a band just above the tips
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      t.add(blech, rounded(0.018, y0 - wt + 0.002, 0.018, 0.002, sx * (Lx / 2 - 0.009), wt + (y0 - wt) / 2, sz * (Dz / 2 - 0.009), 1));
    }
    const yb = tip + 0.04;
    for (const s of [-1, 1]) {
      t.add(blech, rounded(Lx, 0.016, wt, 0.001, 0, yb, s * (Dz / 2 + wt / 2), 1));
      t.add(blech, rounded(wt, 0.016, Dz, 0.001, s * (Lx / 2 + wt / 2), yb, 0, 1));
    }

    // The pouring tray: a bottom plate, four walls with a rolled rim, a handle at each end, the leftover wax inside
    t.add(blech, rounded(Lx, wt, Dz, 0.001, 0, y0 + wt / 2, 0, 1));
    for (const s of [-1, 1]) {
      t.add(blech, rounded(Lx, th, wt, 0.001, 0, y0 + th / 2, s * (Dz / 2 - wt / 2), 1));
      t.add(blech, rounded(wt, th, Dz, 0.001, s * (Lx / 2 - wt / 2), y0 + th / 2, 0, 1));
      t.add(blech, new CylinderGeometry(0.004, 0.004, Lx + 0.008, 8).rotateZ(Math.PI / 2).translate(0, y0 + th, s * (Dz / 2)));
      t.add(blech, new CylinderGeometry(0.004, 0.004, Dz + 0.008, 8).rotateX(Math.PI / 2).translate(s * (Lx / 2), y0 + th, 0));
      t.add(blech, new TorusGeometry(0.022, 0.003, 6, 10, Math.PI).rotateZ(-s * Math.PI / 2).translate(s * (Lx / 2), y0 + th / 2, 0));
    }
    const yw = y0 + 0.012;
    t.add(wachs, rounded(Lx - 2 * wt, yw - y0 - wt, Dz - 2 * wt, 0.001, 0, (yw + y0 + wt) / 2, 0, 1));

    // The tubes under the tray: tapering, closed in a cone at the tip
    for (let j = 0; j < p.rows; j++) for (let i = 0; i < p.tubes; i++) {
      t.add(blech, turned([[0, tip], [rb * 0.45, tip + 0.004], [rb * 0.9, tip + 0.01], [rb, tip + 0.012], [rt, y0 + 0.001]], 10, xs(i), 0, zs(j)));
    }

    if (p.wicks) {
      // A rod over each row on the rims, a wick from the rod into each tube with a knot, its end out of the tip
      const rr = 0.005, yr = y0 + th + 0.004 + rr;
      for (let j = 0; j < p.rows; j++) {
        t.add(holz, grained(new CylinderGeometry(rr, rr, Lx + 0.05, 8).rotateZ(Math.PI / 2).translate(0, yr, zs(j)), "x"));
        for (let i = 0; i < p.tubes; i++) {
          const x = xs(i), z = zs(j), wl = yr - yw + 0.002;
          t.add(docht, new CylinderGeometry(0.0012, 0.0012, wl, 5).translate(x, yw + wl / 2 - 0.001, z));
          t.add(docht, turned([[0, 0], [0.0028, 0.001], [0.0028, 0.004], [0, 0.005]], 6, x, yr + rr - 0.002, z));
          const tl = 0.012 + 0.006 * r();
          t.add(docht, new CylinderGeometry(0.0012, 0.0012, tl, 5).translate(x, tip + 0.003 - tl / 2, z));
        }
      }
    }
    return t.group();
  },
});
