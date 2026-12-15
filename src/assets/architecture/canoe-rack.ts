import { BufferGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const canoeRack = defineAsset({
  id: "canoe-rack", category: "architecture",
  title: { de: "Bootsregal", en: "Canoe rack" },
  description: {
    de: "Ein Regal aus Kantholz für Kanus und Kajaks, für Kanuvereine, Bootshäuser, Strände und Zeltplätze: zwei Leiterrahmen mit Querhölzern zwischen den Pfosten oder zwei Mittelpfosten mit Armen nach beiden Seiten, auf denen die Boote kieloben liegen; mit gepolsterten Auflagen und einem Rahmen, der beide Seiten verbindet.",
    en: "A rack of square timber for canoes and kayaks, for canoe clubs, boathouses, beaches and campsites: two ladder frames with rungs between the posts, or two centre posts with arms to both sides, on which the boats lie upside down; with padded rests and a frame tying both ends together.",
  },
  params: {
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["ladder", "tree"],
      labels: { ladder: { de: "Leiter", en: "Ladder" }, tree: { de: "Baum", en: "Tree" } }, default: "ladder",
      describe: { de: "Leiter: je Ende zwei Pfosten mit Querhölzern dazwischen, die Boote werden von der Stirnseite eingeschoben. Baum: je Ende ein Pfosten mit Armen nach beiden Seiten, doppelt so viele Plätze, die Boote werden von der Seite aufgelegt.", en: "Ladder: two posts at each end with rungs between them; the boats slide in from the end. Tree: one post at each end with arms to both sides, twice the places; the boats are lifted on from the side." } },
    tiers: { type: "integer", label: { de: "Etagen", en: "Tiers" }, min: 1, max: 4, default: 3,
      describe: { de: "Wie viele Boote übereinander liegen: 3 üblich, 4 in einem hohen Bootshaus; ein niedriges Regal fasst weniger (je Etage 38 cm).", en: "How many boats lie one above the other: 3 usual, 4 in a tall boathouse; a low rack holds fewer (38 cm per tier)." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.2, max: 2.6, step: 0.01, default: 2, unit: "m",
      describe: { de: "Höhe der Pfosten: 2 m üblich, 1,2 m ein niedriges Regal am Strand, 2,6 m im Bootshaus.", en: "Height of the posts: 2 m usual, 1.2 m a low rack on a beach, 2.6 m in a boathouse." } },
    span: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.6, max: 3.2, step: 0.01, default: 2.4, unit: "m",
      describe: { de: "Abstand der beiden Rahmen, Mitte zu Mitte: 2,4 m für Kanus um 4,8 m, 1,6 m für kurze Wildwasserkajaks, 3,2 m für Seekajaks und Zweier.", en: "Distance between the two frames, centre to centre: 2.4 m for canoes of about 4.8 m, 1.6 m for short whitewater kayaks, 3.2 m for sea kayaks and tandems." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 1.2, step: 0.01, default: 0.95, unit: "m",
      describe: { de: "Leiter: lichte Weite zwischen den Pfosten, 0,95 m für ein Kanu, 0,65 m für Kajaks. Baum: Länge eines Arms ab Pfostenmitte, 0,7 m für Kajaks, 1 m für Kanus.", en: "Ladder: clear width between the posts, 0.95 m for a canoe, 0.65 m for kayaks. Tree: length of one arm from the centre of the post, 0.7 m for kayaks, 1 m for canoes." } },
    pads: { type: "boolean", label: { de: "Polster", en: "Pads" }, default: true,
      describe: { de: "An: Schaumstoffpolster auf jeder Auflage, damit der Rumpf nicht verkratzt. Aus: blankes Holz.", en: "On: foam pads on every rest so the hull does not scratch. Off: bare timber." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#9a7650",
      describe: { de: "Farbe des Holzes: #9a7650 kesseldruckimprägnierte Kiefer, #c39a68 frische Lärche, #7d7a72 vergrautes Holz.", en: "Colour of the timber: #9a7650 pressure-treated pine, #c39a68 fresh larch, #7d7a72 weathered grey." } },
    padColour: { type: "color", label: { de: "Polsterfarbe", en: "Pad colour" }, default: "#2f4f7a",
      describe: { de: "Farbe der Polster: #2f4f7a blau, #2b2b2b schwarz, #c8452c rot.", en: "Colour of the pads: #2f4f7a blue, #2b2b2b black, #c8452c red." } },
  },
  presets: {
    "club-rack": { label: { de: "Vereinsregal", en: "Club rack" }, values: { tiers: 3, padColour: "#2b2b2b" } },
    "kayak-tree": { label: { de: "Kajakbaum", en: "Kayak tree" }, values: { style: "tree", tiers: 4, height: 2.3, width: 0.7, span: 2.2 } },
    beach: { label: { de: "Strand", en: "Beach" }, values: { tiers: 2, height: 1.2, pads: false, wood: "#7d7a72" } },
    boathouse: { label: { de: "Bootshaus", en: "Boathouse" }, values: { style: "tree", tiers: 4, height: 2.6, span: 3.2, width: 1, wood: "#c39a68", padColour: "#c8452c" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 2 },
  build(p) {
    // Two draw calls: the timber and the foam pads
    const holz = material("wood", p.wood, 1, 520, { grain: "part" }), polster = material("plastic", p.padColour, 1, 60);
    const t = new Parts();
    const b = 0.09, H = p.height, X = p.span / 2, tree = p.style === "tree";
    const balken = (w: number, h: number, d: number, x: number, y: number, z: number, axis: "x" | "y" | "z") =>
      t.add(holz, grained(rounded(w, h, d, 0.006, x, y, z, 1), axis));
    // The rests from the top down, at least 38 cm apart; the lowest no lower than 0.4 m
    const oben = H - 0.2, unten = 0.4;
    const n = Math.max(1, Math.min(p.tiers, 1 + Math.floor((oben - unten) / 0.38 + 1e-6)));
    const ys = Array.from({ length: n }, (_, i) => (n === 1 ? oben : oben - (i * (oben - unten)) / (n - 1)));
    const pad = (g: BufferGeometry) => { if (p.pads) t.add(polster, g); };
    if (!tree) {
      // Ladder: four posts on a sill per end, rungs on the inner face of the posts, a top rail on each side and a brace at the back
      const Z = p.width / 2 + b / 2;
      for (const s of [-1, 1]) {
        const x = s * X;
        balken(b, 0.07, 2 * Z + b + 0.3, x, 0.035, 0, "z");
        for (const k of [-1, 1]) balken(b, H - 0.16, b, x, 0.07 + (H - 0.16) / 2, k * Z, "y");
        for (const y of ys) {
          balken(0.05, 0.1, 2 * Z + b, x - s * (b / 2 + 0.025), y - 0.05, 0, "z");
          pad(rounded(0.07, 0.03, 2 * Z - b, 0.012, x - s * (b / 2 + 0.025), y + 0.015, 0, 1));
        }
      }
      for (const k of [-1, 1]) balken(2 * X + b + 0.2, b, b, 0, H - b / 2, k * Z, "x");
      // The brace on the back face of the back posts, from low on the left to high on the right
      const x0 = -X, y0 = 0.25, x1 = X, y1 = H - 0.25, L = Math.hypot(x1 - x0, y1 - y0);
      t.add(holz, grained(rounded(L + 0.06, 0.09, 0.022, 0.004, 0, 0, 0, 1).rotateZ(Math.atan2(y1 - y0, x1 - x0)).translate(0, (y0 + y1) / 2, -Z - b / 2 - 0.011), "x"));
    } else {
      // Tree: one post per end on a long foot, arms through the post with a stop at each end, a strut under each arm
      const W = p.width;
      for (const s of [-1, 1]) {
        const x = s * X;
        balken(b, b, 2 * W * 0.85, x, b / 2, 0, "z");
        balken(b, H - 2 * b, b, x, b + (H - 2 * b) / 2, 0, "y");
        for (const y of ys) {
          balken(0.05, 0.1, 2 * W, x, y - 0.05, 0, "z");
          for (const k of [-1, 1]) {
            balken(0.05, 0.08, 0.05, x, y + 0.04, k * (W - 0.025), "y");
            pad(rounded(0.07, 0.03, W - b / 2 - 0.05, 0.012, x, y + 0.015, k * (b / 2 + (W - b / 2 - 0.05) / 2), 1));
            // The strut: from the post 30 cm below the arm to half way out under the arm
            const z0 = b / 2, y0 = y - 0.32, z1 = 0.5 * W, y1 = y - 0.1, L = Math.hypot(z1 - z0, y1 - y0);
            t.add(holz, grained(rounded(0.045, 0.07, L + 0.05, 0.004, 0, 0, 0, 1).rotateX(-k * Math.atan2(y1 - y0, z1 - z0)).translate(x, (y0 + y1) / 2, k * (z0 + z1) / 2), "z"));
          }
        }
      }
      balken(2 * X + b + 0.2, b, b, 0, H - b / 2, 0, "x");
      balken(2 * X - b, b, b, 0, 0.25, 0, "x");
    }
    return t.group();
  },
});
