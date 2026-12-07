import { DoubleSide, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const displayCase = defineAsset({
  id: "display-case", category: "furniture",
  title: { de: "Vitrine", en: "Display case" },
  description: {
    de: "Eine Vitrine wie im Museum: ein Glaskasten mit Kanten aus Messing oder Holz auf einem lackierten Sockel oder einem Holztisch mit gedrechselten Beinen. Innen liegt ein Stoffboden, darauf wahlweise eine Vase oder eine Schale auf einem kleinen Podest.",
    en: "A display case as in a museum: a glass box with brass or wooden edges on a painted plinth or a wooden table with turned legs. Inside lies a cloth floor with a vase or a bowl on a small stand if you like.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 2, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Breite von links nach rechts: 0,5 m für ein einzelnes Stück, 0,9 m üblich, 2 m eine lange Wandvitrine.", en: "Width from left to right: 0.5 m for a single piece, 0.9 m usual, 2 m a long wall case." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.4, max: 1, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten: 0,4 m flach an der Wand, 0,6 m üblich, 1 m eine Vitrine mitten im Raum.", en: "Depth from front to back: 0.4 m shallow against a wall, 0.6 m usual, 1 m a case in the middle of the room." } },
    height: { type: "number", label: { de: "Sockelhöhe", en: "Base height" }, min: 0.6, max: 1.1, step: 0.01, default: 0.85, unit: "m",
      describe: { de: "Höhe des Stoffbodens über dem Fußboden: 0,6 m für Kinder, 0,85 m üblich, 1,1 m hoch für kleine Stücke.", en: "Height of the cloth floor above the ground: 0.6 m for children, 0.85 m usual, 1.1 m high for small pieces." } },
    caseHeight: { type: "number", label: { de: "Glashöhe", en: "Glass height" }, min: 0.3, max: 0.9, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Höhe des Glaskastens über dem Stoffboden: 0,3 m für Münzen und Schmuck, 0,5 m üblich, 0,9 m für hohe Vasen.", en: "Height of the glass box above the cloth floor: 0.3 m for coins and jewellery, 0.5 m usual, 0.9 m for tall vases." } },
    base: { type: "choice", label: { de: "Unterbau", en: "Base" }, options: ["plinth", "table"], default: "plinth",
      labels: { plinth: { de: "Sockel", en: "Plinth" }, table: { de: "Tisch", en: "Table" } },
      describe: { de: "Sockel: ein geschlossener lackierter Kasten auf einer zurückgesetzten Fußleiste aus dem Material der Kanten, wie in einem neuen Museum. Tisch: eine Zarge auf vier gedrechselten Holzbeinen, wie in einem alten Museum.", en: "Plinth: a closed painted box on a recessed foot strip of the edge material, as in a modern museum. Table: an apron on four turned wooden legs, as in an old museum." } },
    frame: { type: "choice", label: { de: "Kanten", en: "Edges" }, options: ["brass", "wood"], default: "brass",
      labels: { brass: { de: "Messing", en: "Brass" }, wood: { de: "Holz", en: "Wood" } },
      describe: { de: "Messing: schmale Leisten an allen Kanten des Glaskastens. Holz: breitere Leisten aus dem Holz des Tisches.", en: "Brass: slim bars along every edge of the glass box. Wood: wider bars of the table's wood." } },
    exhibit: { type: "choice", label: { de: "Ausstellungsstück", en: "Exhibit" }, options: ["vase", "bowl", "none"], default: "vase",
      labels: { vase: { de: "Vase", en: "Vase" }, bowl: { de: "Schale", en: "Bowl" }, none: { de: "Keins", en: "None" } },
      describe: { de: "Was auf dem Podest in der Mitte steht: eine bauchige Vase mit engem Hals, eine flache Schale, oder nichts (eine leere Vitrine).", en: "What stands on the stand in the middle: a bellied vase with a narrow neck, a flat bowl, or nothing (an empty case)." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#2e3438",
      describe: { de: "Lack des Sockels oder Holz des Tisches: Anthrazit #2e3438, Weiß #e8e4dc, Nussbaum #5a3a24, Eiche #9a7448.", en: "Paint of the plinth or wood of the table: anthracite #2e3438, white #e8e4dc, walnut #5a3a24, oak #9a7448." } },
    cloth: { type: "color", label: { de: "Stoff", en: "Cloth" }, default: "#6a1e2a",
      describe: { de: "Farbe des Stoffbodens und des Podests: Weinrot #6a1e2a, Dunkelblau #1e2a4a, Grau #8a8a86, Grün #2a4a34.", en: "Colour of the cloth floor and the stand: wine red #6a1e2a, dark blue #1e2a4a, grey #8a8a86, green #2a4a34." } },
    exhibitColour: { type: "color", label: { de: "Farbe des Stücks", en: "Exhibit colour" }, default: "#b86a3c",
      describe: { de: "Farbe der Vase oder Schale: Terrakotta #b86a3c, Schwarz #2a2420, Celadon #a8c4a8, Gold #c8a040.", en: "Colour of the vase or bowl: terracotta #b86a3c, black #2a2420, celadon #a8c4a8, gold #c8a040." } },
  },
  presets: {
    "modern-museum": { label: { de: "Modernes Museum", en: "Modern museum" }, values: { base: "plinth", frame: "brass", colour: "#e8e4dc", cloth: "#8a8a86", exhibitColour: "#2a2420", caseHeight: 0.6 } },
    "old-museum": { label: { de: "Altes Museum", en: "Old museum" }, values: { base: "table", frame: "wood", colour: "#5a3a24", cloth: "#1e2a4a", exhibit: "bowl", exhibitColour: "#c8a040", width: 1.2, caseHeight: 0.35 } },
    "jewellery-case": { label: { de: "Schmuckvitrine", en: "Jewellery case" }, values: { base: "plinth", frame: "brass", width: 0.6, depth: 0.45, height: 1, caseHeight: 0.3, exhibit: "none", cloth: "#1e2a4a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p) {
    // Draw calls: base, edges (the same wood as the table when both are wood), glass, cloth and the exhibit. The plinth
    // is drawn solid but is a hollow box, hence the low density
    const tisch = p.base === "table";
    const unterbau = tisch ? material("wood", p.colour, 1, 500) : material("paint", p.colour, 1, 150);
    const kante = p.frame === "brass" ? material("metal", "#c8a050", 1, 3000) : tisch ? unterbau : material("wood", "#5a3a24", 1, 500);
    const glas = material("glass", "#dcecf0"), stoff = material("paint", p.cloth, 1, 300, { plain: true });
    glas.side = DoubleSide;
    const t = new Parts();
    const W = p.width, D = p.depth, H = p.height, G = p.caseHeight;

    // The base: a plinth on a recessed foot strip of the edge material, or a table with an apron and four turned legs
    if (tisch) {
      const ap = 0.12, leg = 0.065;
      t.add(unterbau, rounded(W, 0.03, D, 0.006, 0, H - 0.015, 0));
      t.add(unterbau, rounded(W - 0.06, ap, D - 0.06, 0.004, 0, H - 0.03 - ap / 2, 0));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const lh = H - 0.03, r = leg / 2;
        t.add(unterbau, turned([[0.62 * r, 0], [0.8 * r, 0.04], [0.62 * r, 0.1], [0.78 * r, lh - ap - 0.06], [r, lh - ap - 0.02], [r, lh], [0, lh]], 12,
          sx * (W / 2 - 0.03 - r), 0, sz * (D / 2 - 0.03 - r)));
      }
    } else {
      t.add(kante, rounded(W - 0.06, 0.06, D - 0.06, 0.004, 0, 0.03, 0));
      t.add(unterbau, rounded(W, H - 0.06, D, 0.006, 0, 0.06 + (H - 0.06) / 2, 0, 3));
    }

    // The cloth floor, slightly inside the glass, and the stand in the middle
    t.add(stoff, rounded(W - 0.02, 0.01, D - 0.02, 0.003, 0, H + 0.005, 0));
    const sw = Math.min(0.24, 0.5 * Math.min(W, D)), sh = Math.min(0.08, 0.2 * G);
    if (p.exhibit !== "none") t.add(stoff, rounded(sw, sh, sw, 0.004, 0, H + 0.01 + sh / 2, 0));

    // The exhibit, sized to the room left under the glass: a vase with a belly and a narrow neck, or a flat bowl
    const y0 = H + 0.01 + sh, room = G - 0.01 - sh - 0.04;
    if (p.exhibit !== "none") {
      const ware = material("paint", p.exhibitColour, 1, 2000);
      if (p.exhibit === "vase") {
        const h = Math.min(room, 0.9 * sw * 2), r = Math.min(0.32 * h, 0.45 * sw);
        t.add(ware, turned([[0, 0], [0.55 * r, 0], [0.6 * r, 0.03 * h], [0.95 * r, 0.25 * h], [r, 0.4 * h], [0.85 * r, 0.58 * h], [0.4 * r, 0.76 * h],
          [0.32 * r, 0.86 * h], [0.45 * r, 0.97 * h], [0.48 * r, h], [0.38 * r, h], [0.28 * r, 0.88 * h], [0, 0.8 * h]], 24, 0, y0, 0));
      } else {
        const r = Math.min(0.5 * sw + 0.04, 0.5 * Math.min(W, D) - 0.04), h = Math.min(room, 0.42 * r);
        t.add(ware, turned([[0, 0], [0.35 * r, 0], [0.38 * r, 0.12 * h], [0.75 * r, 0.45 * h], [0.97 * r, 0.9 * h], [r, h], [0.93 * r, h],
          [0.7 * r, 0.5 * h], [0.3 * r, 0.25 * h], [0, 0.22 * h]], 24, 0, y0, 0));
      }
    }

    // The glass box: four sides and a lid, each one pane, inside the edge bars
    const b = p.frame === "brass" ? 0.014 : 0.03, x = W / 2 - b / 2, z = D / 2 - b / 2, yt = H + G;
    const pane = (f: (u: number, v: number) => Vector3, n: Vector3) => t.add(glas, grid(1, 1, f, () => n));
    for (const s of [-1, 1]) {
      pane((u, v) => new Vector3((u - 0.5) * 2 * x, H + v * G, s * z), new Vector3(0, 0, s));
      pane((u, v) => new Vector3(s * x, H + v * G, (u - 0.5) * 2 * z), new Vector3(s, 0, 0));
    }
    pane((u, v) => new Vector3((u - 0.5) * 2 * x, yt, (v - 0.5) * 2 * z), new Vector3(0, 1, 0));

    // The edge bars: four posts and the rails round the top and the bottom
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(kante, rounded(b, G, b, 0.002, sx * x, H + G / 2, sz * z));
    for (const y of [H + b / 2, yt]) {
      for (const s of [-1, 1]) {
        t.add(kante, rounded(W, b, b, 0.002, 0, y, s * z));
        t.add(kante, rounded(b, b, D - 2 * b, 0.002, s * x, y, 0));
      }
    }
    return t.group();
  },
});
