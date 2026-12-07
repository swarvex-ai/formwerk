import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GELB = hex("#f0c030"), WEISS = ramp("#f4f0e4");

// one bloom as 3 × 3 rows from the top: L light, B base, D dark, K deep, Y yellow, W white petal, . empty
const KOPF: Record<string, string[]> = {
  rose: ["LBB", "BKD", "BDD"],
  tulip: ["B.D", "LBD", "LBD", ".D."],
  daisy: [".W.", "WYW", ".W."],
};

// top-left corners of the blooms per count, back to front
const LAGE: Record<number, [number, number][]> = {
  3: [[4, 2], [9, 2], [6, 4]],
  4: [[3, 3], [6, 1], [9, 3], [6, 5]],
  5: [[6, 1], [3, 2], [9, 2], [4, 5], [8, 5]],
  6: [[3, 1], [9, 1], [6, 2], [2, 4], [10, 4], [6, 5]],
  7: [[3, 1], [9, 1], [6, 1], [2, 4], [10, 4], [5, 4], [8, 5]],
};

export const bouquet = defineSprite({
  id: "bouquet", category: "items",
  title: { de: "Blumenstrauß", en: "Bouquet" },
  description: {
    de: "Ein Blumenstrauß als Pixel-Symbol für Geschenke, Läden, Feste und Inventare: Rosen, Tulpen, Gänseblümchen oder bunt gemischt zwischen grünen Blättern, in einer Papiertüte oder lose mit Stielen, zusammengebunden mit einer Schleife. Im Lauf \"sway\" wiegen sich die Blüten. 16 × 16 Pixel.",
    en: "A bouquet as a pixel icon for gifts, shops, celebrations and inventories: roses, tulips, daisies or a mix between green leaves, in a paper cone or loose with bare stems, tied with a bow. In the \"sway\" loop the blooms sway. 16 × 16 pixels.",
  },
  params: {
    flowers: { type: "choice", options: ["rose", "tulip", "daisy", "mixed"], default: "rose", label: { de: "Blumen", en: "Flowers" },
      labels: { rose: { de: "Rosen", en: "roses" }, tulip: { de: "Tulpen", en: "tulips" }, daisy: { de: "Gänseblümchen", en: "daisies" }, mixed: { de: "gemischt", en: "mixed" } },
      describe: { de: "Welche Blüten: runde Rosen mit dunkler Mitte, Tulpen als Kelch mit zwei Spitzen, Gänseblümchen mit gelber Mitte, oder Rosen, Tulpen und weiße Gänseblümchen gemischt.", en: "Which blooms: round roses with a dark heart, tulips as a cup with two tips, daisies with a yellow centre, or roses, tulips and white daisies mixed." } },
    blooms: { type: "integer", min: 3, max: 7, default: 5, label: { de: "Blüten", en: "Blooms" },
      describe: { de: "Anzahl der Blüten: 3 ein kleiner Gruß, 5 ein üblicher Strauß, 7 ein großer Strauß.", en: "Number of blooms: 3 a small greeting, 5 a usual bouquet, 7 a large bouquet." } },
    paper: { type: "boolean", default: true, label: { de: "Papier", en: "Paper" },
      describe: { de: "An: die Stiele stecken in einer Tüte aus Papier. Aus: ein loser Strauß mit sichtbaren grünen Stielen.", en: "On: the stems sit in a paper cone. Off: a loose bunch with bare green stems." } },
    colour: { type: "color", default: "#d0283c", label: { de: "Blütenfarbe", en: "Bloom colour" },
      describe: { de: "Farbe der Blüten: #d0283c rot, #f07aa0 rosa, #f0c030 gelb, #f4f0e4 weiß, #8a4ab8 lila.", en: "Colour of the blooms: #d0283c red, #f07aa0 pink, #f0c030 yellow, #f4f0e4 white, #8a4ab8 purple." } },
    wrap: { type: "color", default: "#c8a070", label: { de: "Papierfarbe", en: "Paper colour" },
      describe: { de: "Farbe des Papiers: #c8a070 Packpapier, #f4ecd8 weiß, #f0b8c8 rosa, #7ab0d8 hellblau.", en: "Colour of the paper: #c8a070 kraft paper, #f4ecd8 white, #f0b8c8 pink, #7ab0d8 light blue." } },
    ribbon: { type: "color", default: "#e8c040", label: { de: "Schleife", en: "Ribbon" },
      describe: { de: "Farbe der Schleife: #e8c040 gold, #d0283c rot, #f4f0e4 weiß, #3a6ab0 blau.", en: "Colour of the ribbon: #e8c040 gold, #d0283c red, #f4f0e4 white, #3a6ab0 blue." } },
  },
  presets: {
    "red-roses": { label: { de: "Rote Rosen", en: "Red roses" }, values: { flowers: "rose", blooms: 7, wrap: "#f4ecd8", ribbon: "#d0283c" } },
    "spring-tulips": { label: { de: "Frühlingstulpen", en: "Spring tulips" }, values: { flowers: "tulip", blooms: 5, colour: "#f07aa0", wrap: "#7ab0d8", ribbon: "#f4f0e4" } },
    "field-flowers": { label: { de: "Wiesenstrauß", en: "Field flowers" }, values: { flowers: "daisy", blooms: 4, colour: "#f4f0e4", paper: false, ribbon: "#3a6ab0" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "sway", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const bl = ramp(p.colour), gruen = ramp("#4f9a3c"), pap = ramp(p.wrap), band = ramp(p.ribbon);
    const lage = LAGE[p.blooms];
    const sorte = (k: number) => p.flowers === "mixed" ? ["rose", "tulip", "daisy"][k % 3] : p.flowers;
    const kopf = (b: Pixels, x0: number, y0: number, s: string, bluete: Set<number>) => {
      const r: Ramp = s === "daisy" && p.flowers === "mixed" ? WEISS : bl;
      KOPF[s].forEach((zeile, j) => [...zeile].forEach((c, i) => {
        const farbe: RGBA | undefined = c === "L" ? r.light : c === "B" ? r.base : c === "D" ? r.dark : c === "K" ? r.deep : c === "Y" ? GELB : c === "W" ? (s === "daisy" ? r.base : WEISS.base) : undefined;
        if (!farbe) return;
        // where this bloom borders a bloom behind it, a dark leaf edge keeps the two apart
        for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
          const x = x0 + i + dx, y = y0 + j + dy, ci = KOPF[s][y - y0]?.[x - x0];
          if (bluete.has(y * W + x) && (ci === undefined || ci === ".")) b.set(x, y, gruen.deep);
        }
      }));
      KOPF[s].forEach((zeile, j) => [...zeile].forEach((c, i) => {
        const farbe: RGBA | undefined = c === "L" ? r.light : c === "B" ? r.base : c === "D" ? r.dark : c === "K" ? r.deep : c === "Y" ? GELB : c === "W" ? (s === "daisy" ? r.base : WEISS.base) : undefined;
        if (farbe) { b.set(x0 + i, y0 + j, farbe); bluete.add((y0 + j) * W + x0 + i); }
      }));
    };
    return (animation, _d, n) => {
      const b = new Pixels(W, H), wind = animation === "sway" ? [0, 1, 0, -1][n] : 0;
      // the paper behind: two tips rising at the sides behind the blooms
      if (p.paper) for (let y = 3; y <= 8; y++) {
        const w = y - 3;
        for (let x = 2; x <= 2 + Math.min(w, 1); x++) b.set(x, y, pap.dark);
        for (let x = 13 - Math.min(w, 1); x <= 13; x++) b.set(x, y, pap.deep);
      }
      // stems
      const fuss = p.paper ? 13 : 14;
      for (let y = 7; y <= fuss; y++) for (const s of [-1, 0, 1]) b.set(7 + (s < 0 ? 0 : s) + Math.round(s * (fuss - y) / 4), y, s ? gruen.dark : gruen.base);
      // the greenery and the blooms, swaying together
      const top = new Pixels(W, H);
      for (let y = 2; y <= 8; y++) for (let x = 3; x <= 12; x++) {
        const dx = (x + 0.5 - 8) / 5.2, dy = (y + 0.5 - 6) / 3.6;
        if (dx * dx + dy * dy <= 1) top.set(x, y, (x + y) % 3 === 0 ? gruen.light : dx > 0.3 ? gruen.dark : gruen.base);
      }
      const bluete = new Set<number>();
      lage.forEach(([x, y], k) => kopf(top, x, y, sorte(k), bluete));
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (top.alpha(x, y)) b.set(x + wind, y, top.get(x, y));
      // the paper cone in front: a V-shaped front edge, light on the left, darker on the right
      if (p.paper) for (let y = 7; y <= 13; y++) {
        const halb = Math.max(1, Math.round(6 - (y - 7) * 0.85));
        for (let x = 8 - halb; x < 8 + halb; x++) {
          const kante = 7 + Math.round(Math.min(2, Math.abs(x + 0.5 - 8) < 3 ? 2 - Math.abs(x + 0.5 - 8) / 1.5 : 0));
          if (y < kante) continue;
          b.set(x, y, x === 8 + halb - 1 ? pap.dark : x < 8 ? pap.light : pap.base);
        }
      }
      // the bow: two loops up, a band with a knot, two tails down
      const by = 11;
      b.set(5, by - 1, band.light); b.set(6, by - 1, band.base); b.set(9, by - 1, band.base); b.set(10, by - 1, band.dark);
      for (let x = 6; x <= 9; x++) b.set(x, by, x === 7 ? band.light : x === 8 ? band.base : band.dark);
      b.set(6, by + 1, band.base); b.set(9, by + 1, band.dark);
      return b;
    };
  },
});
