import { hex, mixRGBA, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const WEISS = hex("#ffffff"), STIEL = ramp("#7a5434"), BLATT = ramp("#5a8a3a"), RIPPE = mixRGBA(BLATT.light, WEISS, 0.3);

export const grapes = defineSprite({
  id: "grapes", category: "items",
  title: { de: "Weintrauben", en: "Grapes" },
  description: {
    de: "Eine Weintraube als Pixel-Symbol für Inventare, Weinberge, Märkte und Kochspiele: runde Beeren in versetzten Reihen, oben breit und unten spitz, an einem holzigen Stiel, auf Wunsch mit einem Weinblatt. Blau, grün oder rot. Im Lauf \"shine\" glänzt eine Beere. 16 × 16 Pixel.",
    en: "A bunch of grapes as a pixel icon for inventories, vineyards, markets and cooking games: round berries in offset rows, wide at the top and pointed at the bottom, on a woody stem, optionally with a vine leaf. Purple, green or red. In the \"shine\" loop one berry glints. 16 × 16 pixels.",
  },
  params: {
    rows: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Reihen", en: "Rows" },
      describe: { de: "Anzahl der Beerenreihen von oben nach unten: 3 eine kleine Traube, 4 üblich, 5 eine lange Traube.", en: "Number of berry rows from top to bottom: 3 a small bunch, 4 usual, 5 a long bunch." } },
    width: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Breite", en: "Width" },
      describe: { de: "Beeren in der obersten Reihe: 2 eine schmale Traube, 4 eine breite; nach unten wird sie bis auf eine Beere schmaler.", en: "Berries in the top row: 2 a narrow bunch, 4 a wide one; it narrows downwards to a single berry." } },
    stem: { type: "integer", min: 1, max: 2, default: 2, label: { de: "Stiel", en: "Stem" },
      describe: { de: "Länge des Stiels über der Traube in Pixeln: 1 kurz abgeschnitten, 2 ein längeres Stück Rebe.", en: "Length of the stem above the bunch in pixels: 1 cut short, 2 a longer piece of vine." } },
    leaf: { type: "boolean", default: true, label: { de: "Blatt", en: "Leaf" },
      describe: { de: "Ein grünes Weinblatt mit heller Mittelrippe rechts oben am Stiel.", en: "A green vine leaf with a light midrib at the upper right of the stem." } },
    colour: { type: "color", default: "#5a3a8a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Beeren: #5a3a8a blaue Trauben, #a8c860 grüne (weiße) Trauben, #b03a4a rote Trauben.", en: "Colour of the berries: #5a3a8a purple grapes, #a8c860 green (white) grapes, #b03a4a red grapes." } },
  },
  presets: {
    "purple-grapes": { label: { de: "Blaue Trauben", en: "Purple grapes" }, values: { rows: 4, width: 4, leaf: true, colour: "#5a3a8a" } },
    "green-grapes": { label: { de: "Grüne Trauben", en: "Green grapes" }, values: { rows: 5, width: 3, leaf: false, colour: "#a8c860" } },
    "red-grapes": { label: { de: "Rote Trauben", en: "Red grapes" }, values: { rows: 4, width: 3, stem: 2, leaf: true, colour: "#b03a4a" } },
    "small-bunch": { label: { de: "Kleine Traube", en: "Small bunch" }, values: { rows: 3, width: 2, stem: 1, leaf: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour);
    // berries 4 pixels round in rows 3 apart that share their dark rims; each row has one berry fewer towards the tip
    const zahl = (i: number) => Math.max(1, p.width - Math.round((i * (p.width - 1)) / Math.max(1, p.rows - 1)));
    const dy = Math.min(3, (13 - p.stem - 4) / (p.rows - 1)), hoch = Math.round((p.rows - 1) * dy) + 4;
    const oben = p.stem + 1 + Math.floor((14 - p.stem - hoch) / 2);
    const beeren: [number, number][] = [];
    for (let i = 0; i < p.rows; i++) {
      const n = zahl(i), x0 = Math.round(8 - (3 * (n - 1) + 4) / 2 + (i % 2 && n === zahl(i - 1) ? 1 : 0));
      for (let k = 0; k < n; k++) beeren.push([x0 + 3 * k, oben + Math.round(i * dy)]);
    }
    const b = new Pixels(W, H);
    // back to front: the lower rows hang in front; a rim in the deepest shade, light upper left, dark lower right
    const rund = [".##.", "####", "####", ".##."];
    for (const [bx, by] of beeren) rund.forEach((z, j) => [...z].forEach((ch, i) => {
      if (ch !== "#") return;
      const innen = i > 0 && i < 3 && j > 0 && j < 3;
      b.set(bx + i, by + j, !innen ? c.deep : i === 1 && j === 1 ? c.light : i === 2 && j === 2 ? c.dark : c.base);
    }));
    // the stem rises from the middle of the top row, its cut end bent to the left
    const sx = 8, top = oben - p.stem;
    for (let y = top; y < oben + 1; y++) b.set(sx - (y === top && p.stem > 1 ? 1 : 0), y, y === top ? STIEL.dark : STIEL.base);
    if (p.leaf) {
      // a vine leaf to the upper right: three lobes, a light midrib from the stem outwards
      const lx = sx + 1, ly = Math.max(1, top - 1);
      const maske = ["..###", ".####", "#####", "####.", ".##.."];
      maske.forEach((zeile, j) => [...zeile].forEach((ch, i) => {
        const x = lx + i, y = ly + j;
        if (ch === "#" && x < 15 && y < 15 && !b.alpha(x, y)) b.set(x, y, i > 0 && i + j === 3 ? RIPPE : i + j < 3 ? BLATT.light : i - j > 2 ? BLATT.dark : BLATT.base);
      }));
    }
    // the glint sits on the upper left berry of the top row
    const [gx, gy] = [beeren[0][0] + 1, beeren[0][1] + 1];
    return (animation, _d, f) => {
      const bild = new Pixels(W, H); bild.blit(b, 0, 0);
      const g = animation === "shine" ? [0, 1, 2, 1][f] : 0;
      if (g >= 1) bild.set(gx, gy, WEISS);
      if (g >= 2) bild.set(gx + 1, gy, mixRGBA(c.light, WEISS, 0.5));
      return bild;
    };
  },
});
