import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const ZWEIG = ramp("#6a4a2e");

export const pineCone = defineSprite({
  id: "pine-cone", category: "items",
  title: { de: "Kiefernzapfen", en: "Pine cone" },
  description: {
    de: "Ein Kiefernzapfen als Pixel-Symbol für Inventare, Wälder, Bastelspiele und Herbstdekoration: ein eiförmiger Zapfen mit Reihen von Schuppen, oben breit und unten spitz, geöffnet mit abstehenden Schuppen oder geschlossen, auf Wunsch mit einem Stück Zweig. Braun, grün oder silbrig. 16 × 16 Pixel.",
    en: "A pine cone as a pixel icon for inventories, forests, craft games and autumn decoration: an egg-shaped cone with rows of scales, wide at the top and pointed at the bottom, open with spread scales or closed, optionally with a piece of twig. Brown, green or silvery. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 9, max: 13, default: 12, label: { de: "Größe", en: "Size" },
      describe: { de: "Höhe des Zapfens in Pixeln: 9 ein kleiner Zapfen, 12 üblich, 13 füllt das Bild. Mit Stiel höchstens 12.", en: "Height of the cone in pixels: 9 a small cone, 12 usual, 13 fills the frame. With the stem at most 12." } },
    width: { type: "integer", min: 6, max: 11, default: 9, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite an der breitesten Stelle in Pixeln: 6 ein schlanker Fichtenzapfen, 9 ein Kiefernzapfen, 11 ein dicker offener Zapfen.", en: "Width at the widest point in pixels: 6 a slim spruce cone, 9 a pine cone, 11 a fat open cone." } },
    scales: { type: "choice", options: ["open", "closed"], default: "open", label: { de: "Schuppen", en: "Scales" },
      labels: { open: { de: "offen", en: "open" }, closed: { de: "geschlossen", en: "closed" } },
      describe: { de: "Offen: trocken, die Schuppen stehen ab, mit dunklen Spalten und gezacktem Rand. Geschlossen: jung oder feucht, die Schuppen liegen eng an.", en: "Open: dry, the scales stand out, with dark gaps and a jagged edge. Closed: young or damp, the scales lie close together." } },
    stem: { type: "boolean", default: true, label: { de: "Stiel", en: "Stem" },
      describe: { de: "Ein kurzes Stück Zweig oben am Zapfen, wo er am Baum hing.", en: "A short piece of twig at the top of the cone, where it hung on the tree." } },
    colour: { type: "color", default: "#8a5a32", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Schuppen: #8a5a32 ein brauner reifer Zapfen, #6a8a3a ein junger grüner, #a89a8a ein alter verwitterter.", en: "Colour of the scales: #8a5a32 a ripe brown cone, #6a8a3a a young green one, #a89a8a an old weathered one." } },
  },
  presets: {
    "pine-cone": { label: { de: "Kiefernzapfen", en: "Pine cone" }, values: { size: 12, width: 9, scales: "open", stem: true } },
    "spruce-cone": { label: { de: "Fichtenzapfen", en: "Spruce cone" }, values: { size: 13, width: 6, scales: "closed", stem: false, colour: "#9a6038" } },
    "green-cone": { label: { de: "Grüner Zapfen", en: "Green cone" }, values: { size: 10, width: 8, scales: "closed", stem: true, colour: "#6a8a3a" } },
    "big-cone": { label: { de: "Großer offener Zapfen", en: "Big open cone" }, values: { size: 13, width: 11, scales: "open", stem: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), offen = p.scales === "open";
    // the cone hangs: widest about a quarter of the way down, a round top and a long taper to a blunt point
    const h = Math.min(p.size, p.stem ? 12 : 13), A = p.width / 2;
    const oben = 14 - h, cy = oben + h * 0.28, Bu = cy - oben, Bd = oben + h - cy;
    const halb = (py: number) => {
      if (py < cy) { const u = (cy - py) / Bu; return u >= 1 ? -1 : A * Math.pow(1 - u * u, 0.8); }
      const u = (py - cy) / Bd; return u >= 1 ? -1 : A * Math.pow(1 - u * u, 0.5) * (1 - 0.45 * u);
    };
    const b = new Pixels(W, H);
    // scales in rows two pixels tall, four wide, each row offset by half a scale: the upper half of a scale lies under
    // the tip of the one above, its lower half is the tip, lit in the middle; a deep gap between the tips
    const tile = offen ? [".BB.", "DLLD"] : ["dBBd", "dLLd"];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const px = x + 0.5 - 8, py = y + 0.5, hw = halb(py);
      if (hw < 0 || Math.abs(px) > hw) continue;
      const s = y - oben, r = Math.floor(s / 2), ch = tile[s - 2 * r][(((x + (r % 2 ? 2 : 0)) % 4) + 4) % 4];
      const seite = px / Math.max(hw, 0.5), rand = Math.abs(px) > hw - 1;
      // open cones: the gaps are cut out of the silhouette, so the outline turns jagged
      if (offen && rand && ch === "." && r > 0) continue;
      const hell = seite < -0.35, schatten = seite > 0.45;
      b.set(x, y, s === 0 ? (hell ? c.light : c.base) : ch === "." ? c.deep : ch === "d" || ch === "D" ? c.dark : ch === "L" ? (schatten ? c.base : c.light) : hell ? c.light : schatten ? c.dark : c.base);
    }
    // optionally a short piece of twig, bent to the left, lit on its left side
    if (p.stem) { b.set(8, oben - 1, ZWEIG.base); b.set(7, oben - 2, ZWEIG.light); }
    // centre the drawing in the frame
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const bild = new Pixels(W, H);
    bild.blit(b, Math.floor((W - 1 - x0 - x1) / 2), Math.floor((H - 1 - y0 - y1) / 2));
    return () => bild;
  },
});
