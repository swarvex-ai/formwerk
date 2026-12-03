import { CLEAR, hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const TINTE = hex("#4a3020");

export const treasureMap = defineSprite({
  id: "treasure-map", category: "items",
  title: { de: "Schatzkarte", en: "Treasure map" },
  description: {
    de: "Eine Schatzkarte als Pixel-Symbol für Inventar, Piratenspiele, Rätsel und Schatzsuchen: altes Papier mit einer Insel oder Küste, einer gestrichelten Spur und einem roten Kreuz, wo der Schatz liegt. Im Lauf \"unfold\" faltet sie sich auf. 16 × 16 Pixel.",
    en: "A treasure map as a pixel icon for inventories, pirate games, puzzles and treasure hunts: old paper with an island or a coast, a dotted trail and a red cross where the treasure lies. In the \"unfold\" run it unfolds. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 9, max: 13, default: 12, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Papiers in Pixeln: 9 ein Fetzen, 12 üblich, 13 so breit wie das Bild.", en: "Width of the paper in pixels: 9 a scrap, 12 usual, 13 as wide as the frame." } },
    height: { type: "integer", min: 7, max: 11, default: 10, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Papiers in Pixeln: 7 ein schmaler Streifen, 10 üblich, 11 fast quadratisch.", en: "Height of the paper in pixels: 7 a narrow strip, 10 usual, 11 almost square." } },
    land: { type: "choice", options: ["island", "coast", "none"], default: "island", label: { de: "Land", en: "Land" },
      labels: { island: { de: "Insel", en: "island" }, coast: { de: "Küste", en: "coast" }, none: { de: "keins", en: "none" } },
      describe: { de: "Was die Karte zeigt: eine Insel mitten im Meer, eine Küste am rechten Rand, oder nur die Spur auf leerem Papier.", en: "What the map shows: an island in the open sea, a coast along the right edge, or only the trail on blank paper." } },
    trail: { type: "integer", min: 0, max: 5, default: 4, label: { de: "Spur", en: "Trail" },
      describe: { de: "Punkte der gestrichelten Spur von oben links zum Kreuz: 0 keine Spur, 4 üblich, 5 ein langer Weg; so viele, wie auf das Papier passen.", en: "Dots of the dotted trail from the top left to the cross: 0 no trail, 4 usual, 5 a long way; as many as fit the paper." } },
    torn: { type: "boolean", default: true, label: { de: "Zerrissen", en: "Torn" },
      describe: { de: "Abgerissene Ecken und Kerben im Rand wie bei einer alten Karte; aus ist das Papier glatt geschnitten.", en: "Torn-off corners and notches in the edge like an old map; off, the paper is cut straight." } },
    paper: { type: "color", default: "#e2c98f", label: { de: "Papier", en: "Paper" },
      describe: { de: "Farbe des Papiers: Pergament #e2c98f, altes Papier #c9a66b, hell #efe2c0.", en: "Colour of the paper: parchment #e2c98f, old paper #c9a66b, light #efe2c0." } },
    landColour: { type: "color", default: "#6f9a4a", label: { de: "Landfarbe", en: "Land colour" },
      describe: { de: "Farbe des Landes: grün #6f9a4a, Sand #c8a25a, braun #8a6a42.", en: "Colour of the land: green #6f9a4a, sand #c8a25a, brown #8a6a42." } },
    mark: { type: "color", default: "#c0322c", label: { de: "Kreuzfarbe", en: "Cross colour" },
      describe: { de: "Farbe des Kreuzes über dem Schatz: rot #c0322c, schwarz #2a2420.", en: "Colour of the cross over the treasure: red #c0322c, black #2a2420." } },
  },
  presets: {
    pirate: { label: { de: "Piratenkarte", en: "Pirate map" }, values: { width: 12, height: 10, land: "island", trail: 4 } },
    "coast-chart": { label: { de: "Küstenkarte", en: "Coast chart" }, values: { width: 13, height: 9, land: "coast", trail: 3, torn: false, paper: "#efe2c0" } },
    scrap: { label: { de: "Kartenfetzen", en: "Map scrap" }, values: { width: 9, height: 8, land: "none", trail: 2, paper: "#c9a66b", mark: "#2a2420" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "unfold", frames: 4, fps: 6, loop: false }],
  grounded: false,
  build(p) {
    const m = ramp(p.paper), l = ramp(p.landColour), k = ramp(p.mark);
    const w = p.width, h = p.height, x0 = Math.round((16 - w) / 2), y0 = Math.round((16 - h) / 2);
    // The land as a test per pixel: an oval island right of centre, or a wavy coast along the right edge
    const istLand = (x: number, y: number) => {
      const u = (x + 0.5 - x0) / w, v = (y + 0.5 - y0) / h;
      if (p.land === "island") return ((u - 0.64) / 0.32) ** 2 + ((v - 0.56) / 0.34) ** 2 < 1;
      if (p.land === "coast") return u > 0.6 + 0.08 * Math.sin(v * 9);
      return false;
    };
    // The cross on the land, the trail starts at the top left
    const kx = x0 + Math.round(w * (p.land === "coast" ? 0.78 : 0.62)) - (p.land === "coast" ? 1 : 0), ky = y0 + Math.round(h * 0.6);
    const sx = x0 + 2, sy = y0 + 2;
    const karte = new Pixels(W, H);
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
      const rand = x === x0 || y === y0 || x === x0 + w - 1 || y === y0 + h - 1;
      if (p.torn) {
        // the top right and bottom left corners torn off, one notch in the top edge and one in the bottom edge
        if ((x === x0 + w - 1 && y === y0) || (x === x0 && y === y0 + h - 1)) continue;
        if ((y === y0 && x === x0 + Math.round(w * 0.35)) || (y === y0 + h - 1 && x === x0 + Math.round(w * 0.7))) continue;
      }
      if (rand) { karte.set(x, y, y === y0 || x === x0 ? m.base : m.dark); continue; }
      if (istLand(x, y)) {
        // beach in the land's light tone where the land meets the sea, the land inside
        const strand = !istLand(x - 1, y) || !istLand(x + 1, y) || !istLand(x, y - 1) || !istLand(x, y + 1);
        karte.set(x, y, strand ? l.light : l.base);
      } else karte.set(x, y, x === x0 + 1 || y === y0 + 1 ? m.light : m.base);
    }
    // The dotted trail on a curve from the start to the cross, placed backwards from the cross two pixels apart,
    // so it always leads to the cross; a dot that would touch the one before is left out
    const ctlx = x0 + 2, ctly = y0 + h - 2, punkte: [number, number][] = [];
    let weg = 0, ziel = 2.6, vx = kx, vy = ky;
    for (let j = 1; j <= 200 && punkte.length < p.trail; j++) {
      const t = 1 - j / 200, qx = (1 - t) ** 2 * sx + 2 * (1 - t) * t * ctlx + t * t * kx, qy = (1 - t) ** 2 * sy + 2 * (1 - t) * t * ctly + t * t * ky;
      weg += Math.hypot(qx - vx, qy - vy); vx = qx; vy = qy;
      if (weg < ziel) continue;
      const px = Math.round(qx), py = Math.round(qy), letzter = punkte[punkte.length - 1];
      if (letzter && Math.max(Math.abs(px - letzter[0]), Math.abs(py - letzter[1])) < 2) continue;
      punkte.push([px, py]); ziel = weg + 2;
    }
    for (const [px, py] of punkte) karte.set(px, py, TINTE);
    // The cross: two diagonals, the middle in the darker shade
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) karte.set(kx + dx, ky + dy, k.base);
    karte.set(kx, ky, k.dark);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      b.blit(karte, 0, 0);
      if (animation !== "unfold" || f === 3) return b;
      // unfolding to the right: only the left panels show, the fold in the paper's dark shade
      const zu = x0 + Math.max(3, Math.round((w * (f + 1)) / 4));
      for (let y = 0; y < H; y++) for (let x = zu; x < W; x++) b.set(x, y, CLEAR);
      for (let y = y0; y < y0 + h; y++) if (b.alpha(zu - 1, y)) b.set(zu - 1, y, m.dark);
      return b;
    };
  },
});
