import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GOLD = ramp("#c8a040"), GLANZ = hex("#ffffff");

// Is the pixel x, y (0 ≤ x < w, 0 ≤ y < h) inside a lens of this style?
function innen(style: string, x: number, y: number, w: number, h: number) {
  if (style === "square" || style === "half-rim") return true;
  // Round: cut each corner by a step of 2 on the monocle, 1 on the narrower spectacle lenses
  const ex = Math.min(x, w - 1 - x), ey = Math.min(y, h - 1 - y), cut = w >= 6 && h >= 6 ? 2 : 1;
  return ex + ey >= cut;
}

// Draws one lens with its frame at x0, y0 into c
function linse(c: Pixels, style: string, x0: number, y0: number, w: number, h: number, frame: ReturnType<typeof ramp>, glas: ReturnType<typeof ramp>) {
  const drin = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && innen(style, x, y, w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!drin(x, y)) continue;
    const rand = !drin(x - 1, y) || !drin(x + 1, y) || !drin(x, y - 1) || !drin(x, y + 1);
    let f;
    if (style === "half-rim") f = y <= 1 ? (y === 0 ? frame.dark : frame.base) : rand ? glas.dark : y === h - 2 ? glas.base : glas.light;
    else if (rand) f = y >= h / 2 || x === w - 1 ? frame.dark : frame.base;
    else f = y === h - 2 || x === w - 2 ? glas.base : glas.light;
    c.set(x0 + x, y0 + y, f);
  }
  // A glint on the upper left of the glass
  const tief = style === "round" && w >= 6 && h >= 6 ? 2 : 1;
  c.set(x0 + tief, y0 + (style === "half-rim" ? 2 : tief), GLANZ);
}

export const spectacles = defineSprite({
  id: "spectacles", category: "items",
  title: { de: "Brille", en: "Spectacles" },
  description: {
    de: "Eine Brille von vorn als Pixel-Symbol für Inventare, Läden und Optiker: runde, eckige oder halbe Ränder oder ein Monokel an einer Kette, klar oder getönt, mit Steg, Schlüsselloch-Steg oder Doppelsteg. 16 × 16 Pixel.",
    en: "A pair of spectacles from the front as a pixel icon for inventories, shops and opticians: round, square or half rims, or a monocle on a chain, clear or tinted, with a plain, keyhole or double bridge. 16 × 16 pixels.",
  },
  params: {
    style: { type: "choice", options: ["round", "square", "half-rim", "monocle"], default: "round", label: { de: "Form", en: "Style" },
      labels: { round: { de: "rund", en: "round" }, square: { de: "eckig", en: "square" }, "half-rim": { de: "Halbrand", en: "half rim" }, monocle: { de: "Monokel", en: "monocle" } },
      describe: { de: "Form der Gläser: rund wie eine Nickelbrille, eckig, oben ein dicker Rand und unten nur Glas, oder ein einzelnes Monokel mit Kette.", en: "Shape of the lenses: round like wire spectacles, square, a thick rim on top and bare glass below, or a single monocle with a chain." } },
    size: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Glashöhe", en: "Lens height" },
      describe: { de: "Wie hoch die Gläser sind: 0 schmale Lesebrille, 1 üblich, 2 große Gläser.", en: "How tall the lenses are: 0 narrow reading glasses, 1 usual, 2 large lenses." } },
    bridge: { type: "choice", options: ["plain", "keyhole", "double"], default: "keyhole", label: { de: "Steg", en: "Bridge" },
      labels: { plain: { de: "gerade", en: "plain" }, keyhole: { de: "Schlüsselloch", en: "keyhole" }, double: { de: "Doppelsteg", en: "double" } },
      describe: { de: "Steg zwischen den Gläsern: ein gerader Steg, ein hochgezogener Schlüsselloch-Steg wie bei alten Brillen, oder ein zweiter Steg oben wie bei einer Pilotenbrille. Beim Monokel ohne Wirkung.", en: "Bridge between the lenses: a straight bar, a raised keyhole bridge as on old spectacles, or a second bar on top as on aviator glasses. No effect on a monocle." } },
    frameColour: { type: "color", default: "#5a4a3a", label: { de: "Rahmenfarbe", en: "Frame colour" },
      describe: { de: "Farbe des Rahmens: Horn #5a4a3a, Gold #c8a040, Schwarz #3a3a44, Rot #a8304a.", en: "Colour of the frame: horn #5a4a3a, gold #c8a040, black #3a3a44, red #a8304a." } },
    tint: { type: "color", default: "#cfe0ec", label: { de: "Glasfarbe", en: "Lens colour" },
      describe: { de: "Farbe der Gläser: klar #cfe0ec, Sonnenbrille #4a4a58, Bernstein #d8a050, Rosa #e0a8b8.", en: "Colour of the lenses: clear #cfe0ec, sunglasses #4a4a58, amber #d8a050, rose #e0a8b8." } },
  },
  presets: {
    reading: { label: { de: "Lesebrille", en: "Reading glasses" }, values: { style: "half-rim", size: 0, bridge: "plain", frameColour: "#3a3a44" } },
    sunglasses: { label: { de: "Sonnenbrille", en: "Sunglasses" }, values: { style: "square", size: 2, bridge: "double", frameColour: "#3a3a44", tint: "#4a4a58" } },
    wire: { label: { de: "Nickelbrille", en: "Wire spectacles" }, values: { frameColour: "#c8a040", size: 2 } },
    monocle: { label: { de: "Monokel", en: "Monocle" }, values: { style: "monocle", frameColour: "#c8a040" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const frame = ramp(p.frameColour), glas = ramp(p.tint);
    return () => {
      const c = new Pixels(20, 20);
      if (p.style === "monocle") {
        // One round lens on the left, a gold chain from its right side curving down to the lower right
        const n = 6 + p.size, x0 = 4, y0 = 4;
        linse(c, "round", x0, y0, n, n, frame, glas);
        const ys = y0 + (n >> 1);
        for (let k = 0; k <= 6; k++) {
          const x = x0 + n + Math.round(k * 0.9), y = ys + Math.round((k * k) / 5);
          c.set(x, y, k & 1 ? GOLD.dark : GOLD.light);
        }
      } else {
        // Two lenses 5 wide with a 4-pixel bridge between them
        const lw = 5, lh = 4 + p.size, x0 = 3, y0 = 6, gap = 4, xr = x0 + lw + gap;
        linse(c, p.style, x0, y0, lw, lh, frame, glas);
        linse(c, p.style, xr, y0, lw, lh, frame, glas);
        const by = y0 + 1;
        for (let x = x0 + lw; x < xr; x++) {
          const bogen = p.bridge === "keyhole" && x > x0 + lw && x < xr - 1;
          c.set(x, bogen ? by - 1 : by, x < x0 + lw + gap / 2 ? frame.base : frame.dark);
        }
        if (p.bridge === "double") for (let x = x0 + 2; x < xr + lw - 2; x++) c.set(x, y0 - 1, x < x0 + lw || x >= xr ? frame.base : frame.dark);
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
