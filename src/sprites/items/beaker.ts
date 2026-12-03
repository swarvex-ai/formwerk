import { hex, Pixels, ramp } from "../../core/pixels";
import { rng } from "../../core/rng";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLAS = ramp("#c9d6e3"), FUSS = ramp("#3b6fb6"), GLANZ = hex("#ffffff");

export const beaker = defineSprite({
  id: "beaker", category: "items",
  title: { de: "Laborglas", en: "Beaker" },
  description: {
    de: "Ein Laborglas als Pixel-Symbol für Inventar, Labore, Schulen und Rätsel: ein gerades Becherglas mit Ausguss, ein schlanker Messzylinder auf einem Fuß oder ein Reagenzglas, mit farbiger Flüssigkeit und auf Wunsch einer Skala. Im Lauf \"bubble\" steigen Blasen in der Flüssigkeit auf. 16 × 16 Pixel.",
    en: "A piece of lab glass as a pixel icon for inventories, laboratories, schools and puzzles: a straight beaker with a spout, a slim measuring cylinder on a foot or a test tube, with coloured liquid and a scale if you like. In the \"bubble\" loop bubbles rise through the liquid. 16 × 16 pixels.",
  },
  params: {
    vessel: { type: "choice", options: ["beaker", "cylinder", "tube"], default: "beaker", label: { de: "Gefäß", en: "Vessel" },
      labels: { beaker: { de: "Becherglas", en: "beaker" }, cylinder: { de: "Messzylinder", en: "measuring cylinder" }, tube: { de: "Reagenzglas", en: "test tube" } },
      describe: { de: "Art des Glases: ein breites Becherglas mit Ausguss, ein schmaler Messzylinder auf blauem Fuß oder ein Reagenzglas mit rundem Boden.", en: "Kind of glass: a wide beaker with a spout, a narrow measuring cylinder on a blue foot or a test tube with a round bottom." } },
    height: { type: "integer", min: 7, max: 13, default: 10, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Glases in Pixeln: 7 ein kleines Glas, 10 üblich, 13 so hoch wie das Bild.", en: "Height of the glass in pixels: 7 a small glass, 10 usual, 13 as tall as the frame." } },
    width: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Breite", en: "Width" },
      describe: { de: "Halbe Innenbreite des Becherglases in Pixeln: 3 schmal, 4 üblich, 5 ein breites Glas. Der Messzylinder ist halb so breit, das Reagenzglas bleibt immer 2 Pixel weit.", en: "Half the inner width of the beaker in pixels: 3 narrow, 4 usual, 5 a wide glass. The measuring cylinder is half as wide; the test tube always stays 2 pixels wide." } },
    fill: { type: "number", min: 0.1, max: 1, step: 0.05, default: 0.5, label: { de: "Füllstand", en: "Fill" },
      describe: { de: "Wie voll das Glas ist: 1 bis zum Rand, 0,5 halb, 0,1 nur ein Rest am Boden.", en: "How full the glass is: 1 up to the rim, 0.5 half, 0.1 only a little at the bottom." } },
    scale: { type: "boolean", default: true, label: { de: "Skala", en: "Scale" },
      describe: { de: "An: Messstriche an der rechten Wand, jeder zweite länger. Aus: glattes Glas. Das Reagenzglas hat keine.", en: "On: measuring marks on the right wall, every second one longer. Off: plain glass. The test tube has none." } },
    liquid: { type: "color", default: "#4fa3d8", label: { de: "Flüssigkeit", en: "Liquid" },
      describe: { de: "Farbe der Flüssigkeit: #4fa3d8 blaue Lösung, #6fbf3a grüne Säure, #e2b23c gelbes Öl, #d0405e rote Probe.", en: "Colour of the liquid: #4fa3d8 a blue solution, #6fbf3a green acid, #e2b23c yellow oil, #d0405e a red sample." } },
  },
  presets: {
    beaker: { label: { de: "Becherglas", en: "Beaker" }, values: { vessel: "beaker", width: 4, height: 10, fill: 0.5, liquid: "#4fa3d8" } },
    cylinder: { label: { de: "Messzylinder", en: "Measuring cylinder" }, values: { vessel: "cylinder", height: 13, fill: 0.7, liquid: "#e2b23c" } },
    "test-tube": { label: { de: "Reagenzglas", en: "Test tube" }, values: { vessel: "tube", height: 11, fill: 0.6, liquid: "#6fbf3a" } },
    sample: { label: { de: "Rote Probe", en: "Red sample" }, values: { vessel: "beaker", width: 3, height: 8, fill: 0.8, liquid: "#d0405e", scale: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "bubble", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p, seed) {
    const fl = ramp(p.liquid), h = p.height, oben = Math.round((H - h) / 2), unten = oben + h - 1;
    // inner columns [l, r] and the last inner row; walls stand one pixel outside them
    const halb = p.vessel === "beaker" ? p.width : p.vessel === "cylinder" ? Math.max(1, Math.round(p.width / 2)) : 1;
    const l = 8 - halb, r = 7 + halb;
    const boden = p.vessel === "beaker" ? unten - 1 : unten - 2;
    const zeilen = boden - oben + 1, tief = Math.max(1, Math.round(zeilen * p.fill)), pegel = boden + 1 - tief;
    // bubbles: one per two columns, each starting at its own height
    const zr = rng(seed), blasen = Array.from({ length: Math.max(1, Math.floor((r - l + 1) / 2)) }, (_, i) => ({ x: l + i * 2 + (zr() < 0.5 ? 0 : 1), t: Math.floor(zr() * 4) })).filter((b) => b.x <= r);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // walls and bottom
      for (let y = oben; y <= boden; y++) { b.set(l - 1, y, GLAS.dark); b.set(r + 1, y, GLAS.dark); }
      if (p.vessel === "beaker") for (let x = l - 1; x <= r + 1; x++) b.set(x, unten, GLAS.dark);
      else if (p.vessel === "cylinder") {
        for (let x = l - 1; x <= r + 1; x++) b.set(x, unten - 1, GLAS.dark);
        b.part(l - 3, unten, r - l + 7, 1, FUSS);
      } else { b.set(l - 1, unten - 1, GLAS.dark); b.set(r + 1, unten - 1, GLAS.dark); b.set(l, unten - 1, fl.dark); b.set(r, unten - 1, fl.dark); b.set(l, unten, GLAS.dark); b.set(r, unten, GLAS.dark); }
      // rim: a spout to the left, or a lip on both sides of the tube
      if (p.vessel === "tube") { b.set(l - 2, oben, GLAS.dark); b.set(r + 2, oben, GLAS.dark); } else b.set(l - 2, oben, GLAS.base);
      // inside: pale glass above the liquid, the surface light, the right edge shaded
      for (let y = oben; y <= boden; y++) for (let x = l; x <= r; x++) {
        const nass = y >= pegel;
        b.set(x, y, nass ? (y === pegel ? fl.light : x === r && r > l ? fl.dark : fl.base) : GLAS.light);
      }
      // a glint down the left inner edge, in the glass part only
      for (let y = oben + 1; y <= Math.min(oben + 2, pegel - 1); y++) b.set(l, y, GLANZ);
      // marks on the right wall every second row, every fourth one longer
      if (p.scale && p.vessel !== "tube") for (let y = boden - 1, k = 0; y > oben; y -= 2, k++) {
        const lang = k % 2 === 1 && r - l >= 2 ? 2 : 1;
        for (let x = r - lang + 1; x <= r; x++) b.set(x, y, y >= pegel ? fl.deep : GLAS.dark);
      }
      // bubbles rise one row a frame from the bottom to just under the surface
      if (animation === "bubble" && tief >= 2) for (const bl of blasen) {
        const weg = tief - 1, y = boden - ((bl.t + f) % weg);
        if (y > pegel) b.set(bl.x, y, GLANZ);
      }
      return b;
    };
  },
});
