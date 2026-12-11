import { hex, mixRGBA, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const WEISS = hex("#ffffff");

export const horseshoe = defineSprite({
  id: "horseshoe", category: "items",
  title: { de: "Hufeisen", en: "Horseshoe" },
  description: {
    de: "Ein Hufeisen als Pixel-Symbol für Inventare, Ställe, Schmieden und Glücksbringer: ein eiserner Bogen mit zwei Schenkeln und Nagellöchern, die Öffnung nach oben (Glück) oder nach unten, auf Wunsch mit Zehenkappe. Eisen, Gold oder rostig. Im Lauf \"shine\" glänzt es. 16 × 16 Pixel.",
    en: "A horseshoe as a pixel icon for inventories, stables, smithies and lucky charms: an iron arch with two branches and nail holes, the opening up (for luck) or down, optionally with a toe clip. Iron, gold or rusty. In the \"shine\" loop it glints. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 10, max: 14, default: 13, label: { de: "Größe", en: "Size" },
      describe: { de: "Höhe des Hufeisens in Pixeln: 10 ein kleines Symbol, 13 üblich, 14 füllt das Bild. Die Breite wächst mit.", en: "Height of the horseshoe in pixels: 10 a small icon, 13 usual, 14 fills the frame. The width grows with it." } },
    thickness: { type: "integer", min: 2, max: 3, default: 3, label: { de: "Stärke", en: "Thickness" },
      describe: { de: "Breite des Eisens in Pixeln: 2 ein schlankes Reitpferd-Eisen, 3 ein kräftiges Eisen für ein Arbeitspferd.", en: "Width of the iron in pixels: 2 a slim riding-horse shoe, 3 a heavy shoe for a draught horse." } },
    nails: { type: "integer", min: 0, max: 4, default: 3, label: { de: "Nagellöcher", en: "Nail holes" },
      describe: { de: "Nagellöcher je Schenkel: 0 glatt, 3 oder 4 wie bei einem echten Eisen.", en: "Nail holes per branch: 0 plain, 3 or 4 like a real shoe." } },
    opening: { type: "choice", options: ["up", "down"], default: "up", label: { de: "Öffnung", en: "Opening" },
      labels: { up: { de: "nach oben", en: "up" }, down: { de: "nach unten", en: "down" } },
      describe: { de: "Wohin die Öffnung zeigt: nach oben wie ein Glücksbringer über der Tür, oder nach unten wie unter dem Huf.", en: "Where the opening points: up like a lucky charm over a door, or down like under the hoof." } },
    clip: { type: "boolean", default: false, label: { de: "Zehenkappe", en: "Toe clip" },
      describe: { de: "Ein kleiner hochgebogener Lappen außen an der Spitze, der das Eisen am Huf hält.", en: "A small raised tab on the outside of the toe that holds the shoe on the hoof." } },
    colour: { type: "color", default: "#8a8e96", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Eisens: #8a8e96 blankes Eisen, #e0b040 ein goldenes Glückshufeisen, #9a5a34 ein altes rostiges Eisen.", en: "Colour of the shoe: #8a8e96 bare iron, #e0b040 a golden lucky horseshoe, #9a5a34 an old rusty shoe." } },
  },
  presets: {
    "lucky-horseshoe": { label: { de: "Glückshufeisen", en: "Lucky horseshoe" }, values: { opening: "up", colour: "#e0b040" } },
    "draught-shoe": { label: { de: "Eisen fürs Arbeitspferd", en: "Draught horse shoe" }, values: { size: 14, thickness: 3, nails: 4, clip: true } },
    "riding-shoe": { label: { de: "Eisen fürs Reitpferd", en: "Riding horse shoe" }, values: { size: 12, thickness: 2, nails: 3, opening: "down" } },
    "rusty-horseshoe": { label: { de: "Rostiges Hufeisen", en: "Rusty horseshoe" }, values: { nails: 2, colour: "#9a5a34" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), t = p.thickness;
    // drawn with the opening up: a round toe below the widest row, above it a taller half ellipse cut off at 92 % of its
    // inner height, so the branches rise and the heels turn in towards each other
    const h = p.size - (p.clip ? 1 : 0), A = Math.min(6.5, h / 2), Bd = A - 0.5, k = h - Bd, Bu = k / 0.92 + t;
    const cy = 1 + k, unten = p.opening === "down";
    const ring = (px: number, py: number) => {
      const B = py < cy ? Bu : Bd;
      const aussen = Math.hypot(px / A, (py - cy) / B), drin = Math.hypot(px / (A - t), (py - cy) / (B - t));
      return aussen <= 1 && drin >= 1 ? aussen : -1;
    };
    const innen = (x: number, y: number) => {
      const py = (unten ? H - 1 - y : y) + 0.5;
      return py >= 1 && ring(x + 0.5 - 8, py) >= 0;
    };
    const b = new Pixels(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!innen(x, y)) continue;
      // only the outer rim is shaded: lit towards the top left, dark towards the bottom right; the face stays flat
      const px = x + 0.5 - 8, py = (unten ? H - 1 - y : y) + 0.5, B = py < cy ? Bu : Bd, rand = ring(px, py) > 1 - 1.1 / Math.max(A, B);
      const licht = (-px / A - (unten ? -1 : 1) * (py - cy) / B) / Math.SQRT2;
      b.set(x, y, rand && licht > 0.35 ? c.light : rand && licht < -0.35 ? c.dark : c.base);
    }
    if (p.clip) {
      // the toe clip: a raised tab two pixels wide on the outside of the toe
      const ty = unten ? H - 1 - Math.floor(cy + Bd + 0.5) : Math.floor(cy + Bd + 0.5);
      for (const x of [7, 8]) b.set(x, ty, x === 7 ? c.light : c.base);
    }
    // nail holes along the middle of the web, from beside the toe up the branches, never closer than 2 pixels
    const gesetzt: [number, number][] = [];
    const mittel = (w: number): [number, number] => {
      const B = w > Math.PI / 2 ? Bu : Bd;
      return [(A - t / 2) * Math.sin(w), cy + (B - t / 2) * Math.cos(w)];
    };
    // the middle line from the toe (angle 0) to the heel, measured so the holes sit evenly along it
    const ende = Math.PI - Math.acos(k / Bu), lauf: [number, number, number][] = [];
    for (let i = 0, l = 0, [qx, qy] = mittel(0); i <= 200; i++) {
      const [mx, my] = mittel((ende * i) / 200); l += Math.hypot(mx - qx, my - qy); qx = mx; qy = my; lauf.push([l, mx, my]);
    }
    for (const s of [-1, 1]) for (let n = 0; n < p.nails; n++) {
      const ziel = (0.3 + (0.55 * n) / 3) * lauf[200][0], [, mx, py] = lauf.find(([l]) => l >= ziel)!, px = s * mx;
      const x = Math.floor(px + 8), y0 = Math.floor(py), y = unten ? H - 1 - y0 : y0;
      if (!b.alpha(x, y) || gesetzt.some(([gx, gy]) => Math.max(Math.abs(gx - x), Math.abs(gy - y)) < 2)) continue;
      gesetzt.push([x, y]); b.set(x, y, c.deep);
    }
    // centre the drawing in the frame, then put the glint on the lit pixel nearest the top left
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const mitte = new Pixels(W, H);
    mitte.blit(b, Math.floor((W - 1 - x0 - x1) / 2), Math.floor((H - 1 - y0 - y1) / 2));
    const hellTon = c.light.join();
    let gx = 0, gy = 0, best = Infinity;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (mitte.get(x, y).join() === hellTon && x + y < best) { best = x + y; gx = x; gy = y; }
    return (animation, _d, f) => {
      const bild = new Pixels(W, H); bild.blit(mitte, 0, 0);
      const g = animation === "shine" ? [0, 1, 2, 1][f] : 0;
      if (g >= 1) bild.set(gx, gy, WEISS);
      if (g >= 2 && mitte.alpha(gx, gy + 1)) bild.set(gx, gy + 1, mixRGBA(c.light, WEISS, 0.5));
      return bild;
    };
  },
});
