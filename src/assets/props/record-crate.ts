import { BoxGeometry, ExtrudeGeometry, Matrix4, Path, Shape } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const recordCrate = defineAsset({
  id: "record-crate", category: "props",
  title: { de: "Plattenkiste", en: "Record crate" },
  description: {
    de: "Eine oben offene Holzkiste voller Schallplatten in bunten Hüllen, die aufrecht von hinten nach vorn stehen und sich nach hinten anlehnen; vorn ist Platz zum Durchblättern. Für Langspielplatten oder Singles, mit geschlossenen Wänden und Grifflöchern oder aus Latten, auf dem Boden oder auf Beinen wie im Plattenladen, auf Wunsch mit Trennkarten.",
    en: "An open wooden crate full of records in colourful sleeves that stand upright from back to front and lean backwards; at the front there is room to flip through them. For LPs or singles, with solid walls and hand holes or made of slats, on the floor or on legs like in a record shop, with divider cards if you like.",
  },
  params: {
    format: { type: "choice", label: { de: "Format", en: "Format" }, options: ["lp", "single"], labels: { lp: { de: "Langspielplatte", en: "LP" }, single: { de: "Single", en: "Single" } }, default: "lp",
      describe: { de: "Langspielplatten in Hüllen von 0,315 m im Quadrat, oder Singles in Hüllen von 0,18 m; die Kiste ist innen 2 cm breiter als eine Hülle.", en: "LPs in sleeves 0.315 m square, or singles in sleeves 0.18 m square; the crate is 2 cm wider inside than a sleeve." } },
    depth: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.3, max: 1.2, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Außenlänge der Kiste von vorn nach hinten: 0,35 m eine Kiste für zu Hause, 0,9 m ein Fach im Plattenladen.", en: "Outer length of the crate from front to back: 0.35 m a crate at home, 0.9 m a bin in a record shop." } },
    height: { type: "number", label: { de: "Wandhöhe", en: "Wall height" }, min: 0.12, max: 0.3, step: 0.01, default: 0.22, unit: "m",
      describe: { de: "Höhe der Seitenwände; die Vorderwand ist etwas mehr als halb so hoch. Langspielplatten ragen bei 0,22 m knapp 10 cm heraus.", en: "Height of the side walls; the front wall is a little over half as high. At 0.22 m LPs stick out almost 10 cm." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.05, default: 0.75,
      describe: { de: "Anteil der Kiste, der mit Platten gefüllt ist, von der Rückwand aus: 0 leer, 0,75 gut gefüllt mit Platz zum Blättern, 1 randvoll.", en: "Share of the crate filled with records, from the back wall: 0 empty, 0.75 well filled with room to flip, 1 full to the brim." } },
    lean: { type: "number", label: { de: "Neigung", en: "Lean" }, min: 0, max: 25, step: 1, default: 12, unit: "°",
      describe: { de: "Wie weit sich die Platten nach hinten anlehnen: 0° kerzengerade, 12° locker, 25° weit zurück; in kurzen Kisten höchstens so weit, wie Platz ist.", en: "How far the records lean backwards: 0° bolt upright, 12° loosely, 25° far back; in short crates only as far as there is room." } },
    walls: { type: "choice", label: { de: "Wände", en: "Walls" }, options: ["solid", "slatted"], labels: { solid: { de: "geschlossen", en: "solid" }, slatted: { de: "Latten", en: "slatted" } }, default: "solid",
      describe: { de: "Geschlossene Bretter mit einem Griffloch in jeder Seitenwand, oder drei Latten mit Spalten an Eckleisten wie bei einer Obstkiste.", en: "Solid boards with a hand hole in each side wall, or three slats with gaps on corner battens like a fruit crate." } },
    dividers: { type: "integer", label: { de: "Trennkarten", en: "Dividers" }, min: 0, max: 4, default: 0,
      describe: { de: "Helle Trennkarten mit einem Reiter oben, gleichmäßig zwischen den Platten: 0 keine, 3 für A–Z in einem Laden.", en: "Light divider cards with a tab on top, evenly among the records: 0 none, 3 for A–Z in a shop." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Stand" }, options: ["none", "legs"], labels: { none: { de: "ohne", en: "none" }, legs: { de: "Beine", en: "legs" } }, default: "none",
      describe: { de: "Direkt auf dem Boden, oder auf vier Beinen von 0,55 m, sodass man im Stehen blättert.", en: "Straight on the floor, or on four legs 0.55 m high so you flip through standing up." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#b48452",
      describe: { de: "Farbe des Holzes: Kiefer #b48452, Eiche #9a7040, dunkel gebeizt #5a3a24.", en: "Colour of the wood: pine #b48452, oak #9a7040, dark stain #5a3a24." } },
    sleeveColour: { type: "color", label: { de: "Hüllen", en: "Sleeves" }, default: "#b83a2c",
      describe: { de: "Erste Hüllenfarbe, zufällig gemischt mit den beiden anderen: Ziegelrot #b83a2c.", en: "First sleeve colour, mixed at random with the other two: brick red #b83a2c." } },
    secondColour: { type: "color", label: { de: "Zweite Hüllenfarbe", en: "Second sleeves" }, default: "#2c5288",
      describe: { de: "Zweite Hüllenfarbe: Blau #2c5288, Schwarz #222222.", en: "Second sleeve colour: blue #2c5288, black #222222." } },
    thirdColour: { type: "color", label: { de: "Dritte Hüllenfarbe", en: "Third sleeves" }, default: "#e0b84a",
      describe: { de: "Dritte Hüllenfarbe: Senfgelb #e0b84a, Weiß #ece6d8.", en: "Third sleeve colour: mustard #e0b84a, white #ece6d8." } },
  },
  presets: {
    "shop-bin": { label: { de: "Fach im Plattenladen", en: "Shop bin" }, values: { depth: 0.9, height: 0.18, fill: 0.8, dividers: 3, stand: "legs", colour: "#9a7040" } },
    "singles-box": { label: { de: "Singlekiste", en: "Singles box" }, values: { format: "single", depth: 0.35, height: 0.14, fill: 0.85, lean: 8, colour: "#5a3a24", secondColour: "#222222" } },
    "flea-market": { label: { de: "Flohmarktkiste", en: "Flea market crate" }, values: { depth: 0.45, height: 0.26, fill: 0.5, lean: 20, walls: "slatted", thirdColour: "#ece6d8" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 6000, drawCalls: 5 },
  build(p, seed) {
    const r = rng(seed), t = new Parts();
    // One wood for every board: each part gets its own grain direction, boards along their length, legs upright
    const holz = material("wood", p.colour, 1, undefined, { grain: "part" });
    const huellen = [material("paint", p.sleeveColour), material("paint", p.secondColour), material("paint", p.thirdColour)];
    const karte = material("paint", "#e8dcc0");
    const lp = p.format === "lp", S = lp ? 0.315 : 0.18, T = lp ? 0.004 : 0.0025, luft = 0.0012;
    const s = 0.015, w = S + 0.02 + 2 * s, d = p.depth, h = p.height, y0 = p.stand === "legs" ? 0.55 : 0;
    // Floor board between the walls
    t.add(holz, grained(rounded(w - 2 * s, s, d - 2 * s, 0.002, 0, y0 + s / 2, 0, 1), "z"));
    const vorn = Math.max(0.07, 0.55 * h);
    if (p.walls === "solid") {
      // Side walls over the full length, each with a hand hole near the top; the shape lies in z/y and is pushed along x
      for (const sx of [-1, 1]) {
        const f = new Shape();
        f.moveTo(-d / 2, 0); f.lineTo(d / 2, 0); f.lineTo(d / 2, h); f.lineTo(-d / 2, h); f.lineTo(-d / 2, 0);
        const lw = Math.min(0.11, 0.4 * d), lh = Math.min(0.03, 0.2 * h), ly = h - Math.max(0.025, 0.18 * h) - lh / 2;
        const loch = new Path();
        loch.moveTo(-lw / 2 + lh / 2, ly - lh / 2); loch.lineTo(lw / 2 - lh / 2, ly - lh / 2);
        loch.absarc(lw / 2 - lh / 2, ly, lh / 2, -Math.PI / 2, Math.PI / 2, false);
        loch.lineTo(-lw / 2 + lh / 2, ly + lh / 2);
        loch.absarc(-lw / 2 + lh / 2, ly, lh / 2, Math.PI / 2, (3 * Math.PI) / 2, false);
        f.holes.push(loch);
        t.add(holz, grained(new ExtrudeGeometry(f, { depth: s, bevelEnabled: false, curveSegments: 4 }).rotateY(Math.PI / 2).translate(sx > 0 ? w / 2 - s : -w / 2, y0, 0), "z"));
      }
      // Back wall full height, front wall lower, both between the side walls
      t.add(holz, grained(rounded(w - 2 * s, h - s, s, 0.002, 0, y0 + s + (h - s) / 2, -d / 2 + s / 2, 1), "x"));
      t.add(holz, grained(rounded(w - 2 * s, vorn - s, s, 0.002, 0, y0 + s + (vorn - s) / 2, d / 2 - s / 2, 1), "x"));
    } else {
      // Corner battens inside, three slats on each side with gaps, two slats at the back and one at the front
      const pf = 0.03, g = 0.2 * (h / 3), lh = (h - 2 * g) / 3;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const ph = sz > 0 ? vorn : h;
        t.add(holz, grained(rounded(pf, ph - s, pf, 0.002, sx * (w / 2 - s - pf / 2), y0 + s + (ph - s) / 2, sz * (d / 2 - s - pf / 2), 1), "y"));
      }
      for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) t.add(holz, grained(rounded(s, lh, d, 0.002, sx * (w / 2 - s / 2), y0 + lh / 2 + i * (lh + g), 0, 1), "z"));
      const bh = (h - g) / 2;
      for (let i = 0; i < 2; i++) t.add(holz, grained(rounded(w - 2 * s, bh, s, 0.002, 0, y0 + bh / 2 + i * (bh + g), -d / 2 + s / 2, 1), "x"));
      t.add(holz, grained(rounded(w - 2 * s, vorn, s, 0.002, 0, y0 + vorn / 2, d / 2 - s / 2, 1), "x"));
    }
    if (y0 > 0) {
      // Four square legs under the corners, flush with the outside
      const b = 0.045;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(holz, grained(rounded(b, y0, b, 0.003, sx * (w / 2 - b / 2), y0 / 2, sz * (d / 2 - b / 2), 1), "y"));
    }
    // Records: sleeves standing on the floor board from the back wall towards the front, all leaning back by the same
    // angle. A sleeve in its own frame spans x across, y up from its bottom edge and z from 0 to T; turned about its
    // bottom back edge, its top moves towards -z by S·sin(a), so the first one stands that far off the back wall.
    const innen = d - 2 * s, zb = -d / 2 + s;
    const a = (Math.min(p.lean, (Math.asin(Math.min(1, Math.max(0, (0.5 * innen) / S))) * 180) / Math.PI) * Math.PI) / 180;
    const z0 = zb + S * Math.sin(a) + 0.002, schritt = (T + luft) / Math.cos(a);
    const platz = Math.max(0, d / 2 - s - 0.004 - T - z0);
    const n = Math.floor((p.fill * platz) / schritt + 1e-9) + (p.fill > 0 && platz >= 0 ? 1 : 0);
    const k = p.dividers > 0 && n > 1 ? Math.min(p.dividers, n - 1) : 0;
    const karten = Array.from({ length: k }, (_, i) => Math.round(((i + 1) * n) / (k + 1)));
    const kipp = new Matrix4().makeRotationX(-a);
    for (let i = 0; i < n; i++) {
      const z = z0 + i * schritt, dx = (r() * 2 - 1) * 0.004, farbe = Math.floor(r() * 3) % 3;
      const lage = new Matrix4().makeTranslation(dx, y0 + s, z).multiply(kipp);
      const j = karten.indexOf(i);
      if (j >= 0) {
        // A divider card instead of a sleeve: 1.5 cm taller, with a tab on top towards one side
        const c = new BoxGeometry(S - 0.004, S + 0.015, T).translate(0, (S + 0.015) / 2, T / 2);
        t.add(karte, c.applyMatrix4(lage));
        const tx = ((j % 3) - 1) * 0.09 * (S / 0.315);
        t.add(karte, new BoxGeometry(0.05 * (S / 0.315), 0.022, T).translate(tx, S + 0.015 + 0.011, T / 2).applyMatrix4(lage));
      } else t.add(huellen[farbe], new BoxGeometry(S, S, T).translate(0, S / 2, T / 2).applyMatrix4(lage));
    }
    return t.group();
  },
});
