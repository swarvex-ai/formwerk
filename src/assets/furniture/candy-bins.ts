import { BoxGeometry, DoubleSide, ExtrudeGeometry, Shape, SphereGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { rng } from "../../core/rng";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const candyBins = defineAsset({
  id: "candy-bins", category: "furniture",
  title: { de: "Süßigkeitenregal zum Selbstabfüllen", en: "Pick-and-mix stand" },
  description: {
    de: "Ein Regal zum Selbstabfüllen wie im Süßwarenladen oder im Kino: Stufen aus Fächern übereinander, jedes Fach mit einer Scheibe vorn und einem schrägen Glasdeckel mit Griffleiste, darin bunte Kugeln oder Fruchtgummis in drei Farben, auf einem Unterschrank aus Holz oder lackiert.",
    en: "A pick-and-mix stand as in a sweet shop or a cinema: tiers of bins one above the other, each bin with a pane at the front and a sloping glass lid with a grip rail, filled with bright balls or jelly sweets in three colours, on a base cabinet in wood or paint.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 1.5, step: 0.01, default: 1, unit: "m",
      describe: { de: "Breite des Regals von links nach rechts: 0,6 m ein kleines Regal an der Kasse, 1 m üblich, 1,5 m eine lange Wand im Laden.", en: "Width of the stand from left to right: 0.6 m a small stand at the till, 1 m usual, 1.5 m a long wall in a shop." } },
    rows: { type: "integer", label: { de: "Stufen", en: "Tiers" }, min: 1, max: 4, default: 3,
      describe: { de: "Wie viele Reihen Fächer gestuft übereinander stehen, jede 14 cm höher und weiter hinten: 1 eine flache Theke, 3 üblich, 4 ein hohes Regal.", en: "How many rows of bins stand stepped one above the other, each 14 cm higher and further back: 1 a flat counter, 3 usual, 4 a tall stand." } },
    bins: { type: "integer", label: { de: "Fächer je Stufe", en: "Bins per tier" }, min: 2, max: 6, default: 4,
      describe: { de: "Wie viele Fächer nebeneinander in jeder Stufe liegen: 2 große Fächer, 4 üblich, 6 schmale Fächer für viele Sorten.", en: "How many bins lie side by side in each tier: 2 big bins, 4 usual, 6 narrow bins for many kinds." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.45, max: 0.9, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Höhe des Bodens der vordersten Fächer über dem Boden: 0,45 m niedrig für Kinder, 0,7 m üblich, 0,9 m auf einer Theke.", en: "Height of the floor of the front bins above the ground: 0.45 m low for children, 0.7 m usual, 0.9 m like on a counter." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0.2, max: 1, step: 0.01, default: 0.75,
      describe: { de: "Wie hoch die Süßigkeiten in den Fächern liegen: 0,2 fast leer, 0,75 gut gefüllt, 1 bis an die Oberkante der Scheibe.", en: "How high the sweets lie in the bins: 0.2 nearly empty, 0.75 well filled, 1 up to the top of the front pane." } },
    sweets: { type: "choice", label: { de: "Süßigkeiten", en: "Sweets" }, options: ["balls", "jellies", "mixed"], default: "mixed",
      labels: { balls: { de: "Kugeln", en: "Balls" }, jellies: { de: "Fruchtgummis", en: "Jellies" }, mixed: { de: "Gemischt", en: "Mixed" } },
      describe: { de: "Was in den Fächern liegt: runde Kugeln wie Kaugummis und Bonbons, kleine Würfel aus Fruchtgummi, oder beides von Fach zu Fach im Wechsel.", en: "What lies in the bins: round balls like gumballs and gobstoppers, small jelly cubes, or both in turn from bin to bin." } },
    finish: { type: "choice", label: { de: "Unterschrank", en: "Cabinet" }, options: ["wood", "paint"], default: "paint",
      labels: { wood: { de: "Holz", en: "Wood" }, paint: { de: "Lackiert", en: "Painted" } },
      describe: { de: "Holz: ein Schrank aus geöltem Holz mit Maserung; lackiert: glatter Lack in der Farbe unten.", en: "Wood: a cabinet of oiled wood with its grain; painted: smooth paint in the colour below." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#f2ede4",
      describe: { de: "Farbe von Schrank, Seiten, Trennwänden und Griffleisten: Weiß #f2ede4, Rosa #f0b8c8, Mintgrün #a8d8c0, Eiche #b0824e (mit Holz).", en: "Colour of the cabinet, sides, dividers and grip rails: white #f2ede4, pink #f0b8c8, mint #a8d8c0, oak #b0824e (with wood)." } },
    first: { type: "color", label: { de: "Erste Farbe", en: "First colour" }, default: "#e0373a",
      describe: { de: "Farbe der Süßigkeiten in jedem dritten Fach: Rot #e0373a, Rosa #f08cb4, Weiß #f4f1ea, Braun wie Schokolade #6a4430.", en: "Colour of the sweets in every third bin: red #e0373a, pink #f08cb4, white #f4f1ea, chocolate brown #6a4430." } },
    second: { type: "color", label: { de: "Zweite Farbe", en: "Second colour" }, default: "#f2c230",
      describe: { de: "Farbe der Süßigkeiten in den Fächern daneben: Gelb #f2c230, Orange #f28a2e, Hellgrün #8cd04a, Weiß #f4f1ea.", en: "Colour of the sweets in the bins next to them: yellow #f2c230, orange #f28a2e, light green #8cd04a, white #f4f1ea." } },
    third: { type: "color", label: { de: "Dritte Farbe", en: "Third colour" }, default: "#3a8ee0",
      describe: { de: "Farbe der Süßigkeiten in den übrigen Fächern: Blau #3a8ee0, Lila #8a5ad0, Grün #4cc45a, Schwarz wie Lakritz #1e1e22.", en: "Colour of the sweets in the other bins: blue #3a8ee0, purple #8a5ad0, green #4cc45a, liquorice black #1e1e22." } },
  },
  presets: {
    "sweet-shop": { label: { de: "Süßwarenladen", en: "Sweet shop" }, values: { finish: "wood", colour: "#b0824e", width: 1.2, bins: 5, first: "#f08cb4", second: "#f4f1ea", third: "#6a4430" } },
    cinema: { label: { de: "Kino", en: "Cinema" }, values: { rows: 4, bins: 6, width: 1.4, colour: "#2a2a30", sweets: "jellies", first: "#e0373a", second: "#8cd04a", third: "#f28a2e" } },
    "till-display": { label: { de: "An der Kasse", en: "At the till" }, values: { rows: 1, bins: 3, width: 0.6, height: 0.9, sweets: "balls", colour: "#a8d8c0", fill: 0.6 } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 60000, drawCalls: 5 },
  build(p, seed) {
    // Five draw calls: the cabinet (wood or paint), the glass and the sweets in three colours.
    // The cabinet is a hollow box drawn solid: effective density
    const korpus = p.finish === "wood" ? material("wood", p.colour, 1, 80) : material("paint", p.colour, 1, 80);
    const glas = material("glass", "#e4f0f2", 1, 300);
    glas.side = DoubleSide;
    const farben = [p.first, p.second, p.third].map((c) => material("plastic", c, 1, 600, { plain: true }));
    const t = new Parts(), r = rng(seed);
    const W = p.width, R = p.rows, N = p.bins, H = p.height;
    // One tier: bins d deep, the front pane hf and the back of the lid hb above the bin floor; each tier lies `lift`
    // higher and d further back, so its front pane stands where the lid of the tier below ends
    const d = 0.24, hf = 0.12, hb = 0.2, lift = 0.14, s = 0.018, dw = 0.008;
    const D = R * d + s, z0 = D / 2;
    const zf = (k: number) => z0 - k * d, yk = (k: number) => H + k * lift;

    // The base: a recessed plinth, one block of cabinet under each tier and the back board
    t.add(korpus, rounded(W - 2 * s - 0.02, 0.06, D - 0.05, 0.004, 0, 0.03, -0.015));
    for (let k = 0; k < R; k++) t.add(korpus, rounded(W - 2 * s, yk(k) - 0.06, d, 0.006, 0, (yk(k) + 0.06) / 2, zf(k) - d / 2, 2));
    t.add(korpus, rounded(W - 2 * s, yk(R - 1) + hb, s, 0.004, 0, (yk(R - 1) + hb) / 2, -z0 + s / 2));

    // The two stepped side boards, along the lids of every tier
    const seite = new Shape();
    seite.moveTo(z0, 0);
    for (let k = 0; k < R; k++) { seite.lineTo(zf(k), yk(k) + hf + 0.01); seite.lineTo(zf(k) - d, yk(k) + hb + 0.01); }
    seite.lineTo(-z0, yk(R - 1) + hb + 0.01);
    seite.lineTo(-z0, 0);
    seite.lineTo(z0, 0);
    for (const sx of [-1, 1]) t.add(korpus, new ExtrudeGeometry(seite, { depth: s, bevelEnabled: false, curveSegments: 1 }).rotateY(-Math.PI / 2).translate(sx * (W / 2) + (sx < 0 ? s : 0), 0, 0));

    // Every tier: a front pane, dividers between the bins, and per bin a sloping lid with a grip rail and a heap of sweets
    const wi = W - 2 * s, cw = wi / N;
    const trenn = new Shape();
    trenn.moveTo(0, 0); trenn.lineTo(0, hf); trenn.lineTo(-d, hb); trenn.lineTo(-d, 0); trenn.lineTo(0, 0);
    for (let k = 0; k < R; k++) {
      const y = yk(k), z = zf(k);
      t.add(glas, grid(1, 1, (u, v) => new Vector3((u - 0.5) * wi, y + v * hf, z - 0.002), () => new Vector3(0, 0, 1)));
      for (let i = 1; i < N; i++) t.add(korpus, new ExtrudeGeometry(trenn, { depth: dw, bevelEnabled: false, curveSegments: 1 }).rotateY(-Math.PI / 2).translate(-wi / 2 + i * cw + dw / 2, y, z));
      for (let i = 0; i < N; i++) {
        const xa = -wi / 2 + i * cw + (i > 0 ? dw / 2 : 0) + 0.002, xb = -wi / 2 + (i + 1) * cw - (i < N - 1 ? dw / 2 : 0) - 0.002, xc = (xa + xb) / 2;
        t.add(glas, grid(1, 1, (u, v) => new Vector3(xa + u * (xb - xa), y + hf + v * (hb - hf), z - v * d), () => new Vector3(0, d, hb - hf)));
        t.add(korpus, rounded(xb - xa - 0.01, 0.014, 0.016, 0.005, xc, y + hf + 0.007, z - 0.008, 2));
        sweets(farben[(i + k) % 3], p.sweets === "mixed" ? ((i + k) % 2 ? "jellies" : "balls") : p.sweets, xa, xb, y, z - 0.004, z - d + 0.004);
      }
    }

    // The heap in a bin: a lumpy bed in the sweets' colour, one sweet behind the front pane and a little below the top of
    // the heap, which rises a little to the back; on it the sweets one by one against the pane and on the top, a little
    // apart so the bed shows between them
    function sweets(m: ReturnType<typeof material>, kind: string, xa: number, xb: number, y: number, za: number, zb: number) {
      const g = 0.026, h = 0.025 + p.fill * (hf - 0.035), rise = 0.03 * p.fill, a = r() * 6.3, b = r() * 6.3, q = 0.3;
      const top = (u: number, w: number) => y + h + rise * w + 0.004 * Math.sin(u * 17 + a) * Math.sin(w * 13 + b);
      t.add(m, grid(8, 10, (u, v) => {
        const x = xa + 0.003 + u * (xb - xa - 0.006);
        if (v <= q) return new Vector3(x, y + 0.003 + (v / q) * (top(u, 0) - 0.008 - y - 0.003), za - g);
        const w = (v - q) / (1 - q);
        return new Vector3(x, top(u, w) - 0.008, za - g - w * (za - zb - g));
      }, () => new Vector3(0, 1, 0)));
      const ball = new SphereGeometry(g / 2, 6, 3), cube = new BoxGeometry(0.022, 0.016, 0.022);
      const piece = (x: number, py: number, pz: number) => {
        const one = kind === "balls" ? ball.clone() : cube.clone().rotateX(r() * 1.2).rotateY(r() * 3).rotateZ(r() * 1.2);
        t.add(m, one.translate(x, py, pz));
      };
      const nx = Math.max(1, Math.floor((xb - xa - 0.004) / (1.25 * g))), px = (xb - xa) / nx;
      // Against the front pane, up to the top of the heap
      const ny = Math.max(1, Math.round((h - 0.004) / (1.15 * g)));
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = xa + (i + 0.5 + (j & 1 ? 0.25 : -0.25) * 0.5) * px;
        piece(x, y + g / 2 + 0.001 + (ny > 1 ? (j * (h - g)) / (ny - 1) : 0), za - g / 2 - 0.001);
      }
      // On the top, rows from the pane to the back
      const nz = Math.max(1, Math.floor((za - zb - g) / (1.3 * g)));
      for (let j = 1; j <= nz; j++) for (let i = 0; i < nx; i++) {
        if (r() < 0.2) continue;
        const zp = Math.max(zb + g / 2, za - g / 2 - 0.002 - (j + (r() - 0.5) * 0.4) * 1.3 * g), x = xa + (i + 0.5 + (j & 1 ? 0.25 : -0.25) + (r() - 0.5) * 0.3) * px;
        if (x - g / 2 < xa || x + g / 2 > xb) continue;
        piece(x, top((x - xa) / (xb - xa), (za - zp) / (za - zb)), zp);
      }
    }
    return t.group();
  },
});
