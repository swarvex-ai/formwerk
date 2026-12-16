import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLAS = ramp("#c9d6e3"), GOLD = ramp("#c8a040"), GLANZ = hex("#ffffff");
// Width of the bottle in pixels per shape
const BREITE: Record<string, number> = { facet: 8, round: 8, tall: 6 };

// Columns [left, right] (inclusive) of the bottle per row, counted from its top row 0 to its bottom row h - 1
function umriss(shape: string, h: number) {
  const b = BREITE[shape], out: [number, number][] = [];
  for (let y = 0; y < h; y++) {
    let ein = 0;
    if (shape === "facet") ein = y === 0 || y === h - 1 ? 1 : 0;
    else if (shape === "tall") ein = y === 0 ? 1 : 0;
    else { const dy = (y + 0.5 - h / 2) / (h / 2), w = (b / 2) * Math.sqrt(Math.max(0, 1 - dy * dy)); ein = Math.min(2, Math.max(0, Math.round(b / 2 - w))); }
    out.push([ein, b - 1 - ein]);
  }
  return out;
}

export const perfume = defineSprite({
  id: "perfume", category: "items",
  title: { de: "Parfüm", en: "Perfume" },
  description: {
    de: "Ein Parfümflakon als Pixel-Symbol für Inventare, Läden und Geschenke: eckig geschliffen, rund oder schlank, mit gläsernem Stöpsel, Zerstäuber mit Gummiball und goldener Quaste oder Pumpkappe. 16 × 16 Pixel.",
    en: "A perfume bottle as a pixel icon for inventories, shops and gifts: cut square, round or slim, with a glass stopper, an atomizer with a rubber bulb and a gold tassel, or a pump cap. 16 × 16 pixels.",
  },
  params: {
    shape: { type: "choice", options: ["facet", "round", "tall"], default: "facet", label: { de: "Form", en: "Shape" },
      labels: { facet: { de: "geschliffen", en: "cut" }, round: { de: "rund", en: "round" }, tall: { de: "schlank", en: "slim" } },
      describe: { de: "Form des Flakons: eckig mit abgeschliffenen Ecken, rund wie eine Kugel oder schmal und hoch.", en: "Shape of the bottle: square with cut corners, round like a ball, or narrow and tall." } },
    top: { type: "choice", options: ["stopper", "atomizer", "pump"], default: "atomizer", label: { de: "Verschluss", en: "Top" },
      labels: { stopper: { de: "Stöpsel", en: "stopper" }, atomizer: { de: "Zerstäuber", en: "atomizer" }, pump: { de: "Pumpe", en: "pump" } },
      describe: { de: "Verschluss: ein geschliffener Glasstöpsel, ein Zerstäuber mit Schlauch, Gummiball und Quaste an der Seite, oder eine goldene Pumpkappe mit Düse.", en: "Top: a cut glass stopper, an atomizer with a tube, a rubber bulb and a tassel at the side, or a gold pump cap with a nozzle." } },
    height: { type: "integer", min: 0, max: 3, default: 1, label: { de: "Höhe", en: "Height" },
      describe: { de: "Wie viele Pixel der Flakon höher ist als die kleinste Form: 0 ein flaches Fläschchen, 1 üblich, 3 eine große Flasche.", en: "How many pixels taller the bottle is than the smallest form: 0 a flat little bottle, 1 usual, 3 a large bottle." } },
    fill: { type: "number", min: 0.2, max: 1, step: 0.05, default: 0.7, label: { de: "Füllstand", en: "Fill" },
      describe: { de: "Wie voll der Flakon ist: 1 voll, 0,5 halb, 0,2 fast leer.", en: "How full the bottle is: 1 full, 0.5 half, 0.2 almost empty." } },
    liquid: { type: "color", default: "#d88ab0", label: { de: "Duftfarbe", en: "Scent colour" },
      describe: { de: "Farbe des Parfüms: Rosa #d88ab0, Bernstein #d89a3a, Lavendel #9a82d0, Grün #7ab070.", en: "Colour of the perfume: pink #d88ab0, amber #d89a3a, lavender #9a82d0, green #7ab070." } },
    bulb: { type: "color", default: "#a8304a", label: { de: "Ballfarbe", en: "Bulb colour" },
      describe: { de: "Farbe des Gummiballs am Zerstäuber: Weinrot #a8304a, Schwarz #4a4a54, Dunkelgrün #2e5a3c.", en: "Colour of the rubber bulb on the atomizer: wine red #a8304a, black #4a4a54, dark green #2e5a3c." } },
  },
  presets: {
    vintage: { label: { de: "Alter Zerstäuber", en: "Vintage atomizer" }, values: { shape: "round", top: "atomizer", fill: 0.6, liquid: "#d89a3a" } },
    eau: { label: { de: "Eau de Toilette", en: "Eau de toilette" }, values: { shape: "tall", top: "pump", height: 2, fill: 0.85, liquid: "#9ac0e0" } },
    flacon: { label: { de: "Kristallflakon", en: "Crystal flacon" }, values: { top: "stopper", height: 0, liquid: "#9a82d0" } },
    sample: { label: { de: "Probe", en: "Sample" }, values: { shape: "tall", top: "stopper", height: 0, fill: 0.4, liquid: "#7ab070" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const duft = ramp(p.liquid), ball = ramp(p.bulb), b = BREITE[p.shape];
    const h = 5 + p.height + (p.shape === "tall" ? 1 : 0), rows = umriss(p.shape, h);
    return () => {
      const c = new Pixels(20, 20);
      // The bottle stands with its bottom on row 17 and its left edge at column 4
      const x0 = 4, y0 = 18 - h, pegel = Math.round(h - 1 - (h - 2) * p.fill);
      rows.forEach(([l, r], y) => {
        for (let x = l; x <= r; x++) {
          const rand = x === l || x === r || y === 0 || y === h - 1;
          let f;
          if (rand) f = x === r || y === h - 1 ? GLAS.dark : GLAS.base;
          else if (y < pegel) f = GLAS.light;
          else if (y === pegel) f = duft.light;
          else f = x === r - 1 ? duft.dark : x === l + 1 && p.shape === "facet" ? duft.light : duft.base;
          c.set(x0 + x, y0 + y, f);
        }
      });
      // A glint on the upper left of the glass
      c.set(x0 + rows[1][0] + 1, y0 + 1, GLANZ);
      // The neck in the middle of the top
      const mx = x0 + b / 2 - 1;
      c.set(mx, y0 - 1, GLAS.base); c.set(mx + 1, y0 - 1, GLAS.dark);
      if (p.top === "stopper") {
        // A glass stopper: a collar and a rounded knob
        for (let x = mx - 1; x <= mx + 2; x++) c.set(x, y0 - 2, x === mx + 2 ? GLAS.dark : GLAS.base);
        for (const y of [y0 - 3, y0 - 4]) for (let x = mx - 1; x <= mx + 2; x++) c.set(x, y, x === mx + 2 ? GLAS.dark : x === mx - 1 ? GLAS.base : GLAS.light);
        c.set(mx, y0 - 4, GLANZ); c.set(mx, y0 - 5, GLAS.base); c.set(mx + 1, y0 - 5, GLAS.dark);
      } else if (p.top === "pump") {
        // A gold cap with a dark push button and a nozzle to the left
        for (let x = mx - 1; x <= mx + 2; x++) { c.set(x, y0 - 2, x === mx + 2 ? GOLD.dark : GOLD.base); c.set(x, y0 - 3, x === mx - 1 ? GOLD.light : x === mx + 2 ? GOLD.dark : GOLD.base); }
        c.set(mx, y0 - 4, GLAS.dark); c.set(mx + 1, y0 - 4, GLAS.dark); c.set(mx - 2, y0 - 3, GOLD.dark);
      } else {
        // A gold collar, a tube out to the right, a rubber bulb one column clear of the bottle and a gold tassel under it
        for (let x = mx - 1; x <= mx + 2; x++) c.set(x, y0 - 2, x === mx + 2 ? GOLD.dark : GOLD.light);
        c.set(mx, y0 - 3, GOLD.base); c.set(mx + 1, y0 - 3, GOLD.dark);
        const bx = x0 + b + 1;
        for (let x = mx + 2; x <= bx; x++) c.set(x, y0 - 3, GOLD.dark);
        c.set(bx + 1, y0 - 3, ball.light); c.set(bx + 2, y0 - 3, ball.base);
        c.set(bx, y0 - 2, ball.base); c.set(bx + 1, y0 - 2, ball.light); c.set(bx + 2, y0 - 2, ball.base); c.set(bx + 3, y0 - 2, ball.dark);
        c.set(bx, y0 - 1, ball.base); c.set(bx + 1, y0 - 1, ball.base); c.set(bx + 2, y0 - 1, ball.base); c.set(bx + 3, y0 - 1, ball.dark);
        c.set(bx + 1, y0, ball.dark); c.set(bx + 2, y0, ball.dark);
        c.set(bx + 1, y0 + 1, GOLD.base);
        c.set(bx, y0 + 2, GOLD.light); c.set(bx + 1, y0 + 2, GOLD.base); c.set(bx + 2, y0 + 2, GOLD.dark);
        c.set(bx, y0 + 3, GOLD.base); c.set(bx + 1, y0 + 3, GOLD.dark); c.set(bx + 2, y0 + 3, GOLD.dark);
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
