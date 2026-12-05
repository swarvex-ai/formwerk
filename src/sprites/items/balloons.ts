import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLANZ = hex("#ffffff");

export const balloons = defineSprite({
  id: "balloons", category: "items",
  title: { de: "Luftballons", en: "Balloons" },
  description: {
    de: "Luftballons als Pixel-Symbol für Inventare, Jahrmärkte, Zirkus, Feste und Belohnungen: ein bis drei Ballons an Schnüren, die unten zusammenlaufen, wahlweise mit einer Schleife. Anzahl, Größe, Form und Farben sind wählbar. 16 × 16 Pixel.",
    en: "Balloons as a pixel icon for inventories, fairs, circuses, parties and rewards: one to three balloons on strings that meet at the bottom, if wanted with a bow. Number, size, shape and colours can be set. 16 × 16 pixels.",
  },
  params: {
    count: { type: "integer", min: 1, max: 3, default: 3, label: { de: "Anzahl", en: "Count" },
      describe: { de: "Wie viele Ballons es sind: 1 ein einzelner Ballon in der Mitte, 2 nebeneinander, 3 ein Strauß mit dem mittleren Ballon hinten und oben.", en: "How many balloons there are: 1 a single balloon in the middle, 2 side by side, 3 a bunch with the middle balloon behind and higher." } },
    size: { type: "integer", min: 4, max: 6, default: 6, label: { de: "Größe", en: "Size" },
      describe: { de: "Breite eines Ballons in Pixeln: 4 kleine Ballons mit langen Schnüren, 6 große Ballons, die sich im Strauß überdecken.", en: "Width of one balloon in pixels: 4 small balloons on long strings, 6 big balloons that overlap in a bunch." } },
    shape: { type: "choice", options: ["round", "long"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "rund", en: "round" }, long: { de: "länglich", en: "long" } },
      describe: { de: "Runde Ballons, so hoch wie breit, oder längliche, ein Pixel höher als breit; beide werden unten zum Knoten hin schmaler.", en: "Round balloons, as tall as wide, or long ones, one pixel taller than wide; both narrow towards the knot at the bottom." } },
    bow: { type: "boolean", default: true, label: { de: "Schleife", en: "Bow" },
      describe: { de: "Eine kleine Schleife in der Schnurfarbe, wo die Schnüre unten zusammenlaufen; ohne sie enden die Schnüre einfach.", en: "A small bow in the string colour where the strings meet at the bottom; without it the strings simply end." } },
    colour: { type: "color", default: "#e0403a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des vorderen linken Ballons (bei einem Ballon seine Farbe): #e0403a rot, #3f78e0 blau, #f0b429 gelb.", en: "Colour of the front left balloon (with one balloon, its colour): #e0403a red, #3f78e0 blue, #f0b429 yellow." } },
    second: { type: "color", default: "#3f78e0", label: { de: "Zweite Farbe", en: "Second colour" },
      describe: { de: "Farbe des rechten Ballons: #3f78e0 blau, #2fb36a grün, #e85aa8 rosa.", en: "Colour of the right balloon: #3f78e0 blue, #2fb36a green, #e85aa8 pink." } },
    third: { type: "color", default: "#f0b429", label: { de: "Dritte Farbe", en: "Third colour" },
      describe: { de: "Farbe des mittleren Ballons hinten im Strauß: #f0b429 gelb, #9a5ad8 violett, #2fb36a grün.", en: "Colour of the middle balloon at the back of a bunch: #f0b429 yellow, #9a5ad8 violet, #2fb36a green." } },
    string: { type: "color", default: "#e8e4d8", label: { de: "Schnur", en: "String" },
      describe: { de: "Farbe der Schnüre und der Schleife: #e8e4d8 weiß, #d8b040 goldenes Band, #e85aa8 rosa Band.", en: "Colour of the strings and the bow: #e8e4d8 white, #d8b040 gold ribbon, #e85aa8 pink ribbon." } },
  },
  presets: {
    party: { label: { de: "Partystrauß", en: "Party bunch" }, values: { count: 3, size: 6, shape: "round", bow: true, string: "#d8b040" } },
    single: { label: { de: "Einzelner Ballon", en: "Single balloon" }, values: { count: 1, size: 6, shape: "long", bow: false, colour: "#e0403a" } },
    pair: { label: { de: "Ballonpaar", en: "Pair of balloons" }, values: { count: 2, size: 5, shape: "round", colour: "#e85aa8", second: "#e0403a", string: "#e85aa8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const a = ramp(p.colour), b2 = ramp(p.second), c3 = ramp(p.third), schnur = ramp(p.string);
    const w = p.size, h = p.size + (p.shape === "long" ? 1 : 0);
    // Inside the balloon: an egg that narrows towards the knot at the bottom
    const drin = (i: number, j: number, grenze: number) => {
      const dy = (j + 0.5 - h / 2) / (h / 2), rx = 1 - 0.18 * Math.max(0, dy), dx = (i + 0.5 - w / 2) / (w / 2) / rx;
      return dx * dx + dy * dy <= grenze;
    };
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: Ramp["base"]) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let k = 0; k <= n; k++) { const t = n ? k / n : 0; b.set(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), c); }
    };
    // One balloon with its top-left at (x, y); returns the knot pixel
    const ballon = (b: Pixels, x: number, y: number, c: Ramp): [number, number] => {
      // Where it lies over a balloon behind it, a deep ring one pixel outside its edge keeps the two apart
      for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++)
        if (!drin(i, j, 1.05) && drin(i, j, 1.9) && b.alpha(x + i, y + j)) b.set(x + i, y + j, c.deep);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        if (!drin(i, j, 1.05)) continue;
        const dx = (i + 0.5 - w / 2) / (w / 2), dy = (j + 0.5 - h / 2) / (h / 2), q = dx * dx + dy * dy, seite = dx * 0.6 + dy * 0.8;
        b.set(x + i, y + j, q > 0.45 && seite > 0.2 ? c.dark : seite < -0.45 ? c.light : c.base);
      }
      b.set(x + 1, y + 1, GLANZ);
      if (h >= 7) b.set(x + 1, y + 2, c.light);
      const kx = x + Math.floor(w / 2);
      b.set(kx, y + h, c.dark);
      return [kx, y + h];
    };
    return () => {
      const b = new Pixels(W, H);
      // The strings meet low in the middle; the bow (or the string end) sits on the last rows
      const gx = 8, gy = p.bow ? 13 : 14;
      const knoten: [number, number][] = [];
      if (p.count === 1) knoten.push(ballon(b, Math.round(8 - w / 2), 1, a));
      else if (p.count === 2) {
        knoten.push(ballon(b, 8 - w + (w === 6 ? 1 : 0), 2, a));
        knoten.push(ballon(b, 8 - (w === 6 ? 1 : 0), 1, b2));
      } else {
        // The middle balloon goes first, behind and higher; the two front ones lie over it, their knots on row 10
        knoten.push(ballon(b, Math.round(8 - w / 2), 1, c3));
        knoten.push(ballon(b, 7 - w, 10 - h, a));
        knoten.push(ballon(b, 9, 10 - h, b2));
      }
      // Strings from each knot down to the meeting point, the back ones first
      for (const [kx, ky] of knoten) linie(b, kx, ky + 1, gx, gy, schnur.base);
      if (p.bow) {
        // A bow: two loops rising either side of the knot, two short tails below
        b.set(gx - 2, gy - 1, schnur.light); b.set(gx - 2, gy, schnur.base); b.set(gx - 1, gy, schnur.light);
        b.set(gx + 2, gy - 1, schnur.light); b.set(gx + 2, gy, schnur.dark); b.set(gx + 1, gy, schnur.base);
        b.set(gx, gy, schnur.dark);
        b.set(gx - 1, gy + 1, schnur.base); b.set(gx + 1, gy + 1, schnur.dark);
      }
      return b;
    };
  },
});
