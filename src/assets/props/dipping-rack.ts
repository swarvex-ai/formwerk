import { CylinderGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const dippingRack = defineAsset({
  id: "dipping-rack", category: "props",
  title: { de: "Tauchgestell", en: "Dipping rack" },
  description: {
    de: "Ein hölzernes Gestell aus der Kerzenzieherei: zwei Böcke mit Querhölzern tragen zwei lange Leisten, auf denen Stäbe liegen. An jedem Stab hängen gezogene Kerzen an ihren Dochten, unten dicker als oben, über einem langen Trog voll Wachs. Der Trog ist aus Blech auf zwei Kanthölzern oder aus Brettern gezimmert.",
    en: "A wooden rack from a chandlery: two trestles with crossbars carry two long rails, and rods lie across them. Dipped candles hang from each rod by their wicks, thicker at the bottom than at the top, over a long trough full of wax. The trough is tin on two wooden bearers or built from boards.",
  },
  params: {
    width: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.6, max: 1.6, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Länge des Gestells von Bock zu Bock; der Trog ist 20 cm kürzer: 0,6 m ein kleines Gestell für den Hausgebrauch, 1,1 m üblich, 1,6 m in einer großen Zieherei.", en: "Length of the rack from trestle to trestle; the trough is 20 cm shorter: 0.6 m a small rack for the household, 1.1 m usual, 1.6 m in a large chandlery." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.9, max: 1.4, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Höhe der Leisten, auf denen die Stäbe liegen: 0,9 m niedrig für kurze Kerzen, 1,1 m üblich, 1,4 m hoch.", en: "Height of the rails the rods lie on: 0.9 m low for short candles, 1.1 m usual, 1.4 m tall." } },
    rods: { type: "integer", label: { de: "Stäbe", en: "Rods" }, min: 2, max: 8, default: 5,
      describe: { de: "Wie viele Stäbe mit Kerzen quer über den Leisten liegen, gleichmäßig über die Länge des Trogs verteilt: 2 bei einem kleinen Gestell, 5 üblich, 8 dicht an dicht.", en: "How many rods with candles lie across the rails, spread evenly over the length of the trough: 2 on a small rack, 5 usual, 8 close together." } },
    candles: { type: "integer", label: { de: "Kerzen je Stab", en: "Candles per rod" }, min: 2, max: 6, default: 4,
      describe: { de: "Wie viele Kerzen an jedem Stab hängen, in einer Reihe quer über den Trog: 2 wenige, 4 üblich, 6 dicht.", en: "How many candles hang from each rod, in a row across the trough: 2 a few, 4 usual, 6 close together." } },
    length: { type: "number", label: { de: "Kerzenlänge", en: "Candle length" }, min: 0.15, max: 0.4, step: 0.01, default: 0.28, unit: "m",
      describe: { de: "Länge jeder Kerze ohne Docht: 0,15 m kurze Stumpen, 0,28 m eine übliche Tafelkerze, 0,4 m lange Altarkerzen.", en: "Length of each candle without its wick: 0.15 m short stubs, 0.28 m a usual table candle, 0.4 m long altar candles." } },
    girth: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.01, max: 0.028, step: 0.001, default: 0.02, unit: "m",
      describe: { de: "Durchmesser der Kerzen unten, wie oft sie schon getaucht wurden: 0,01 m nach wenigen Tauchgängen, 0,02 m eine übliche Kerze, 0,028 m eine dicke.", en: "Diameter of the candles at the bottom, how often they have been dipped: 0.01 m after a few dips, 0.02 m a usual candle, 0.028 m a thick one." } },
    trough: { type: "choice", label: { de: "Trog", en: "Trough" }, options: ["tin", "wood"], default: "tin",
      labels: { tin: { de: "Blech", en: "Tin" }, wood: { de: "Holz", en: "Wood" } },
      describe: { de: "Woraus der Wachstrog ist: Blech mit gerolltem Rand auf zwei Kanthölzern, oder aus Brettern gezimmert.", en: "What the wax trough is made of: tin with a rolled rim on two wooden bearers, or built from boards." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a6038",
      describe: { de: "Farbe des Holzes: Eiche #8a6038, Kiefer #b08a5a, dunkel geölt #5a3a22.", en: "Colour of the wood: oak #8a6038, pine #b08a5a, dark oiled #5a3a22." } },
    wax: { type: "color", label: { de: "Wachs", en: "Wax" }, default: "#ece2c8",
      describe: { de: "Farbe des Wachses in den Kerzen und im Trog: weißes Paraffin #ece2c8, Bienenwachs #d8a845, Talg #e0d4a8.", en: "Colour of the wax in the candles and the trough: white paraffin #ece2c8, beeswax #d8a845, tallow #e0d4a8." } },
  },
  presets: {
    workshop: { label: { de: "Werkstatt", en: "Workshop" }, values: { rods: 5, candles: 4 } },
    beeswax: { label: { de: "Bienenwachs", en: "Beeswax" }, values: { wax: "#d8a845", length: 0.36, girth: 0.024, rods: 4, candles: 3, trough: "wood", wood: "#5a3a22" } },
    household: { label: { de: "Hausgebrauch", en: "Household" }, values: { width: 0.7, height: 0.95, rods: 2, candles: 3, length: 0.2, girth: 0.014, wax: "#e0d4a8", wood: "#b08a5a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: the wood, the wax of candles and trough, the wicks, and the tin of the trough
    const holz = material("wood", p.wood, 1, undefined, { grain: "part" });
    const wachs = material("paint", p.wax, 1, 900, { plain: true }), docht = material("paint", "#d8cfbc", 1, 500, { plain: true });
    const blech = material("metal", "#8a8a86", 2, 1200);
    const t = new Parts(), r = rng(seed), W = p.width, H = p.height;

    // Two trestles: a foot along z, a post and a crossbar on top; the rails rest on the crossbars
    const ps = 0.06, zr = 0.2, cb = 0.05;
    for (const s of [-1, 1]) {
      const x = s * (W / 2 - ps / 2);
      t.add(holz, grained(rounded(ps, ps, 0.62, 0.008, x, ps / 2, 0), "z"));
      t.add(holz, grained(rounded(ps, H - 0.04 - cb - ps + 0.004, ps, 0.008, x, ps + (H - 0.04 - cb - ps) / 2, 0), "y"));
      t.add(holz, grained(rounded(ps, cb, 0.5, 0.008, x, H - 0.04 - cb / 2, 0), "z"));
      // Two braces from the foot to the post
      for (const z of [-1, 1]) {
        const b = rounded(0.03, 0.26, 0.03, 0.006, 0, 0, 0);
        b.rotateX(-z * 0.72).translate(x, ps + 0.09, z * 0.085);
        t.add(holz, grained(b, "y"));
      }
    }
    // The two rails along the length, on the crossbars
    for (const s of [-1, 1]) t.add(holz, grained(rounded(W, 0.04, 0.04, 0.006, 0, H - 0.02, s * zr), "x"));

    // The trough under the rods, 20 cm shorter than the rack
    const Lt = W - 0.2, Tw = 0.36, Th = 0.3, wx = 0.04;
    if (p.trough === "tin") {
      // Tin on two bearers: thin walls, a rolled rim, and the wax a little below it
      const yb = 0.05, wt = 0.002;
      for (const s of [-1, 1]) t.add(holz, grained(rounded(0.06, yb, Tw + 0.08, 0.006, s * (Lt / 2 - 0.1), yb / 2, 0), "z"));
      t.add(blech, rounded(Lt, wt, Tw, 0.001, 0, yb + wt / 2, 0, 1));
      for (const s of [-1, 1]) {
        t.add(blech, rounded(Lt, Th - yb, wt, 0.001, 0, yb + (Th - yb) / 2, s * (Tw / 2 - wt / 2), 1));
        t.add(blech, rounded(wt, Th - yb, Tw, 0.001, s * (Lt / 2 - wt / 2), yb + (Th - yb) / 2, 0, 1));
        t.add(blech, new CylinderGeometry(0.006, 0.006, Lt + 0.012, 8).rotateZ(Math.PI / 2).translate(0, Th, s * (Tw / 2)));
        t.add(blech, new CylinderGeometry(0.006, 0.006, Tw + 0.012, 8).rotateX(Math.PI / 2).translate(s * (Lt / 2), Th, 0));
      }
      t.add(wachs, rounded(Lt - 2 * wt, 0.01, Tw - 2 * wt, 0.001, 0, Th - wx, 0, 1));
    } else {
      // Boards: a bottom, two long sides and two ends, the wax a little below the top
      const bt = 0.025;
      t.add(holz, grained(rounded(Lt, bt, Tw, 0.004, 0, bt / 2, 0), "x"));
      for (const s of [-1, 1]) {
        t.add(holz, grained(rounded(Lt, Th - bt + 0.002, bt, 0.004, 0, bt + (Th - bt) / 2 - 0.001, s * (Tw / 2 - bt / 2)), "x"));
        t.add(holz, grained(rounded(bt, Th - bt + 0.002, Tw - 2 * bt + 0.004, 0.004, s * (Lt / 2 - bt / 2), bt + (Th - bt) / 2 - 0.001, 0), "z"));
      }
      t.add(wachs, rounded(Lt - 2 * bt + 0.004, 0.01, Tw - 2 * bt + 0.004, 0.001, 0, Th - wx, 0, 1));
    }

    // The rods across the rails, each with a row of candles hanging by their wicks
    const rr = 0.01, yr = H + rr, span = Lt - 0.16, L = p.length, g = p.girth / 2;
    for (let k = 0; k < p.rods; k++) {
      const x = -span / 2 + (span * k) / (p.rods - 1);
      t.add(holz, grained(new CylinderGeometry(rr, rr, 2 * zr + 0.08, 8).rotateX(Math.PI / 2).translate(x, yr, 0), "z"));
      for (let j = 0; j < p.candles; j++) {
        const z = -0.12 + (0.24 * j) / (p.candles - 1), wl = 0.04 + 0.01 * r();
        const top = yr - rr - wl, len = L * (0.96 + 0.04 * r()), gk = g * (0.94 + 0.06 * r());
        // The wick over the rod and down to the candle, with a knot on top
        t.add(docht, new CylinderGeometry(0.0012, 0.0012, wl + rr + 0.002, 5).translate(x, top + (wl + rr + 0.002) / 2, z));
        t.add(docht, turned([[0, 0], [0.003, 0.001], [0.003, 0.004], [0, 0.005]], 6, x, yr + rr - 0.002, z));
        // A dipped candle: thin at the wick, widening down, a rounded drop at the bottom
        t.add(wachs, turned([[0, top - len], [gk * 0.45, top - len + 0.002], [gk * 0.9, top - len + 0.01], [gk, top - len + 0.03], [gk * 0.82, top - 0.5 * len], [gk * 0.6, top - 0.008], [gk * 0.35, top], [0, top]], 8, x, 0, z));
      }
    }
    return t.group();
  },
});
