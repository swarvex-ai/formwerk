import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLAS = ramp("#c9d6e3"), KORK = ramp("#a67c52"), PAPIER = ramp("#ece4d0"), SCHRIFT = hex("#5a5048"), GLANZ = hex("#ffffff");
// Width of the bottle in pixels and height of its smallest form per style
const BREITE: Record<string, number> = { squeeze: 6, glass: 8, pot: 10 };
const HOCH: Record<string, number> = { squeeze: 7, glass: 6, pot: 4 };

// Columns [left, right] (inclusive) of the bottle per row, counted from its top row 0 to its bottom row h - 1
function umriss(style: string, h: number) {
  const b = BREITE[style], out: [number, number][] = [];
  for (let y = 0; y < h; y++) {
    let ein = 0;
    if (style === "squeeze") ein = y === 0 ? 1 : 0;
    else ein = y === 0 || y === h - 1 ? 1 : 0;
    out.push([ein, b - 1 - ein]);
  }
  return out;
}

export const inkBottle = defineSprite({
  id: "ink-bottle", category: "items",
  title: { de: "Tintenflasche", en: "Ink bottle" },
  description: {
    de: "Eine Flasche Tinte als Pixel-Symbol für Inventare, Tattoostudios, Schreibstuben und Läden: eine Tattoofarbe in der Quetschflasche mit spitzer Tülle, ein eckiges Tintenglas mit Schraubdeckel oder ein bauchiges Tintenfass mit Korken, mit Etikett. 16 × 16 Pixel.",
    en: "A bottle of ink as a pixel icon for inventories, tattoo studios, scriptoria and shops: tattoo ink in a squeeze bottle with a pointed nozzle, a square glass ink bottle with a screw cap or a squat inkwell with a cork, with a label. 16 × 16 pixels.",
  },
  params: {
    style: { type: "choice", options: ["squeeze", "glass", "pot"], default: "squeeze", label: { de: "Flasche", en: "Bottle" },
      labels: { squeeze: { de: "Quetschflasche", en: "squeeze bottle" }, glass: { de: "Tintenglas", en: "ink glass" }, pot: { de: "Tintenfass", en: "inkwell" } },
      describe: { de: "Art der Flasche: eine schmale Kunststoffflasche mit spitzer Tülle wie für Tattoofarbe, ein eckiges Glas mit Schraubdeckel wie für Zeichentusche oder ein flaches, breites Tintenfass mit Korken.", en: "Kind of bottle: a narrow plastic bottle with a pointed nozzle as for tattoo ink, a square glass with a screw cap as for drawing ink, or a low, wide inkwell with a cork." } },
    height: { type: "integer", min: 0, max: 3, default: 1, label: { de: "Höhe", en: "Height" },
      describe: { de: "Wie viele Pixel die Flasche höher ist als die kleinste Form: 0 ein kleines Fläschchen, 1 üblich, 3 eine große Flasche.", en: "How many pixels taller the bottle is than the smallest form: 0 a small bottle, 1 usual, 3 a large bottle." } },
    label: { type: "choice", options: ["band", "swatch", "none"], default: "swatch", label: { de: "Etikett", en: "Label" },
      labels: { band: { de: "Schriftband", en: "text band" }, swatch: { de: "Farbfeld", en: "colour swatch" }, none: { de: "keins", en: "none" } },
      describe: { de: "Etikett: ein heller Papierstreifen mit einer Zeile Schrift, derselbe Streifen mit einem Feld in der Farbe der Tinte, oder kein Etikett.", en: "Label: a light paper band with a line of writing, the same band with a patch in the colour of the ink, or no label." } },
    ink: { type: "color", default: "#c0303c", label: { de: "Tintenfarbe", en: "Ink colour" },
      describe: { de: "Farbe der Tinte: Rot #c0303c, Schwarz #34343e, Blau #2e4a8a, Grün #2f8a4e.", en: "Colour of the ink: red #c0303c, black #34343e, blue #2e4a8a, green #2f8a4e." } },
    cap: { type: "color", default: "#3a3a44", label: { de: "Deckelfarbe", en: "Cap colour" },
      describe: { de: "Farbe von Tülle und Schraubdeckel; das Tintenfass hat immer einen Korken: Schwarz #3a3a44, Weiß #e0e0e4, Rot #b03040.", en: "Colour of the nozzle and the screw cap; the inkwell always has a cork: black #3a3a44, white #e0e0e4, red #b03040." } },
  },
  presets: {
    "black-ink": { label: { de: "Schwarze Tattoofarbe", en: "Black tattoo ink" }, values: { style: "squeeze", height: 2, label: "band", ink: "#34343e", cap: "#e0e0e4" } },
    "drawing-ink": { label: { de: "Zeichentusche", en: "Drawing ink" }, values: { style: "glass", label: "band", ink: "#2e4a8a" } },
    inkwell: { label: { de: "Tintenfass", en: "Inkwell" }, values: { style: "pot", height: 0, label: "none", ink: "#34343e" } },
    sample: { label: { de: "Farbprobe", en: "Colour sample" }, values: { style: "squeeze", height: 0, ink: "#2f8a4e", cap: "#e0e0e4" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const tinte = ramp(p.ink), deckel = ramp(p.cap), b = BREITE[p.style];
    const h = HOCH[p.style] + p.height, rows = umriss(p.style, h), glas = p.style === "glass";
    return () => {
      const c = new Pixels(20, 20);
      // The bottle stands with its bottom on row 17 and its left edge at column 4
      const x0 = 4, y0 = 18 - h;
      rows.forEach(([l, r], y) => {
        for (let x = l; x <= r; x++) {
          const rand = x === l || x === r || y === 0 || y === h - 1;
          let f;
          // Glass: a pale rim and the ink inside, a light surface row under the shoulder; plastic and pot: ink coloured through
          if (glas && rand) f = x === r || y === h - 1 ? GLAS.dark : GLAS.base;
          else if (glas && y === 1) f = tinte.light;
          else f = x === r || x === r - 1 && !glas || y === h - 1 ? tinte.dark : x === l + 1 ? tinte.light : tinte.base;
          c.set(x0 + x, y0 + y, f);
        }
      });
      // A glint on the upper left
      c.set(x0 + rows[1][0] + (glas ? 1 : 0), y0 + 1, GLANZ);
      // The label: a paper band across the lower middle, two rows high, with a line of writing or a patch of the ink
      if (p.label !== "none") {
        const ly = y0 + Math.min(h - 3, Math.max(2, Math.floor(h / 2))), [l, r] = rows[ly - y0];
        for (const y of [ly, ly + 1]) for (let x = l; x <= r; x++) c.set(x0 + x, y, x === r ? PAPIER.dark : PAPIER.base);
        if (p.label === "band") for (let x = l + 1; x < r - 1; x += 2) c.set(x0 + x, ly, SCHRIFT);
        else { c.set(x0 + l + 1, ly, tinte.base); c.set(x0 + l + 2, ly, tinte.base); c.set(x0 + l + 1, ly + 1, tinte.dark); c.set(x0 + l + 2, ly + 1, tinte.dark); }
      }
      const mx = x0 + b / 2 - 1;
      if (p.style === "squeeze") {
        // A collar, a cone tapering to a one-pixel tip
        for (let x = mx - 1; x <= mx + 2; x++) c.set(x, y0 - 1, x === mx + 2 ? deckel.dark : x === mx - 1 ? deckel.light : deckel.base);
        c.set(mx, y0 - 2, deckel.light); c.set(mx + 1, y0 - 2, deckel.dark);
        c.set(mx, y0 - 3, deckel.base); c.set(mx + 1, y0 - 3, deckel.dark);
        c.set(mx, y0 - 4, deckel.dark);
      } else if (p.style === "glass") {
        // A short glass neck and a ribbed screw cap
        c.set(mx, y0 - 1, GLAS.base); c.set(mx + 1, y0 - 1, GLAS.dark);
        for (const y of [y0 - 2, y0 - 3]) for (let x = mx - 1; x <= mx + 2; x++) c.set(x, y, x === mx + 2 ? deckel.dark : (x - mx) % 2 ? deckel.base : deckel.light);
      } else {
        // A wide neck in the colour of the pot and a cork standing out of it, a row wider than the neck on top
        c.set(mx, y0 - 1, tinte.base); c.set(mx + 1, y0 - 1, tinte.dark);
        for (let x = mx - 1; x <= mx + 2; x++) { c.set(x, y0 - 2, x === mx + 2 ? KORK.dark : KORK.base); c.set(x, y0 - 3, x === mx + 2 ? KORK.dark : x === mx - 1 ? KORK.base : KORK.light); }
      }
      // Centre the drawing in the frame
      let X0 = 20, X1 = 0, Y0 = 20, Y1 = 0;
      for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (c.alpha(x, y)) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
      const out = new Pixels(W, H);
      out.blit(c, Math.floor((W - 1 - X0 - X1) / 2), Math.floor((H - 1 - Y0 - Y1) / 2));
      return out;
    };
  },
});
