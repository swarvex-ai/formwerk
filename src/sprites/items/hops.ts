import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STIEL = ramp("#5a7a2e"), LAUB = ramp("#4f8a32");
// A hop leaf, three lobes with a pointed middle one, stalk at the bottom right: d dark edge, b base, l light, v vein
const BLATT = [
  "..bl..",
  ".bblb.",
  "lbvbbd",
  "bbvbdd",
  ".bbvd.",
  "...dv.",
];

// One hop cone, widest a little above the middle, tapering to a blunt point at the bottom. Returns its pixels, so a cone
// drawn later in front of it can be ringed.
function zapfen(b: Pixels, mx: number, oben: number, h: number, w: number, c: ReturnType<typeof ramp>) {
  const A = w / 2, cy = oben + h * 0.42, Bu = cy - oben, Bd = oben + h - cy, out = new Set<number>();
  const halb = (py: number) => {
    if (py < cy) { const u = (cy - py) / Bu; return u >= 1 ? -1 : A * Math.pow(1 - u * u, 0.6); }
    const u = (py - cy) / Bd; return u >= 1 ? -1 : A * Math.pow(1 - u * u, 0.55) * (1 - 0.35 * u);
  };
  // bracts in rows three pixels tall, four wide, every other row offset by two: a zigzag dark lip per row, the tips
  // pointing down; the pixel under a lip is the lit top of the bract below
  const Z = [1, 2, 2, 1], P = 3;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const px = x + 0.5 - mx, py = y + 0.5, hw = halb(py);
    if (hw < 0 || Math.abs(px) > hw) continue;
    const s = y - oben, r = Math.floor(s / P), t = s - P * r, z = Z[(((x + (r % 2 ? 2 : 0)) % 4) + 4) % 4];
    const seite = px / Math.max(hw, 0.5), hell = seite < -0.3, schatten = seite > 0.45;
    const zt = (t - z + P) % P;
    // a bract tip sticks out at the sides: the lip pixel on the silhouette edge is cut, so the edge turns jagged
    if (zt === 0 && s > 1 && Math.abs(px) > hw - 1) continue;
    let f;
    if (s === 0) f = c.light;
    else if (zt === 0 && s > 1) f = seite > 0 ? c.deep : c.dark;
    else if (zt === 1) f = schatten ? c.base : c.light;
    else f = hell ? c.light : schatten ? c.dark : c.base;
    b.set(x, y, f); out.add(y * W + x);
  }
  return out;
}

export const hops = defineSprite({
  id: "hops", category: "items",
  title: { de: "Hopfen", en: "Hops" },
  description: {
    de: "Hopfen als Pixel-Symbol für Inventare, Brauereien, Höfe und Kräuterläden: eine hellgrüne Hopfendolde aus Reihen von Schuppenblättern, die nach unten spitz zulaufen, an einem kurzen Stiel, oder zwei Dolden an einem gegabelten Stiel, auf Wunsch mit einem dunkelgrünen Hopfenblatt. Frisch oder getrocknet. 16 × 16 Pixel.",
    en: "Hops as a pixel icon for inventories, breweries, farms and herb shops: a pale green hop cone of rows of bracts tapering to a point at the bottom, on a short stalk, or two cones on a forked stalk, optionally with a dark green hop leaf. Fresh or dried. 16 × 16 pixels.",
  },
  params: {
    style: { type: "choice", options: ["cone", "pair"], default: "cone", label: { de: "Form", en: "Form" },
      labels: { cone: { de: "eine Dolde", en: "one cone" }, pair: { de: "zwei Dolden", en: "two cones" } },
      describe: { de: "Eine große Dolde an einem kurzen Stiel, oder zwei kleinere Dolden an einem gegabelten Stiel, die rechte etwas höher und dahinter.", en: "One large cone on a short stalk, or two smaller cones on a forked stalk, the right one a little higher and behind." } },
    size: { type: "integer", min: 8, max: 11, default: 10, label: { de: "Größe", en: "Size" },
      describe: { de: "Höhe einer Dolde in Pixeln: 8 klein, 10 üblich, 11 füllt das Bild. Mit Blatt höchstens 10; zwei Dolden sind 2 Pixel kleiner, aber mindestens 7, mit Blatt immer 7.", en: "Height of one cone in pixels: 8 small, 10 usual, 11 fills the frame. With the leaf at most 10; two cones are 2 pixels smaller but at least 7, with the leaf always 7." } },
    leaf: { type: "boolean", default: true, label: { de: "Blatt", en: "Leaf" },
      describe: { de: "Ein dunkelgrünes, dreilappiges Hopfenblatt oben links am Stiel.", en: "A dark green, three-lobed hop leaf at the top left of the stalk." } },
    colour: { type: "color", default: "#9cc24a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Dolden: #9cc24a frisch geerntet, #b8c860 reif und gelblich, #c2b45a getrocknet.", en: "Colour of the cones: #9cc24a freshly picked, #b8c860 ripe and yellowish, #c2b45a dried." } },
  },
  presets: {
    "small-hop": { label: { de: "Kleine Dolde", en: "Small hop" }, values: { size: 8 } },
    "dried-hop": { label: { de: "Getrockneter Hopfen", en: "Dried hop" }, values: { size: 11, leaf: false, colour: "#c2b45a" } },
    "hop-pair": { label: { de: "Zwei Dolden", en: "Pair of hops" }, values: { style: "pair", size: 11, leaf: false } },
    "hop-sprig": { label: { de: "Hopfenzweig", en: "Hop sprig" }, values: { style: "pair", leaf: true, colour: "#b8c860" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), b = new Pixels(W, H);
    const blatt = (x0: number, y0: number) => BLATT.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch !== ".") b.set(x0 + x, y0 + y, ch === "d" ? LAUB.dark : ch === "l" ? LAUB.light : ch === "v" ? LAUB.deep : LAUB.base);
    }));
    if (p.style === "cone") {
      // the leaf first, so the cone lies over its stalk end; the stalk bends up to the right
      const h = Math.min(p.size, p.leaf ? 10 : 11), w = Math.round(h * 0.75), oben = 15 - h;
      if (p.leaf) blatt(2, oben - 4);
      zapfen(b, 8, oben, h, w, c);
      b.set(8, oben - 1, STIEL.base); b.set(9, oben - 2, STIEL.base); b.set(9, oben - 3, STIEL.light);
    } else {
      // two cones on a forked stalk, the right one a little higher and behind, ringed deep where the front one covers it
      const h = Math.max(7, Math.min(p.size - 2, p.leaf ? 7 : 9)), w = Math.round(h * 0.7), oben = 15 - h;
      const hinten = zapfen(b, 11, oben - 2, h, w, c);
      const vorn = zapfen(b, 5, oben, h, w, c);
      for (const k of hinten) if (!vorn.has(k) && [1, -1, W, -W].some(d => vorn.has(k + d))) b.set(k % W, Math.floor(k / W), c.deep);
      b.set(5, oben - 1, STIEL.base); b.set(6, oben - 2, STIEL.base); b.set(10, oben - 3, STIEL.base); b.set(9, oben - 4, STIEL.base);
      b.set(7, oben - 3, STIEL.base); b.set(8, oben - 4, STIEL.light); b.set(8, oben - 5, STIEL.light);
      if (p.leaf) blatt(1, oben - 7);
    }
    // centre the drawing in the frame
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const bild = new Pixels(W, H);
    bild.blit(b, Math.floor((W - 1 - x0 - x1) / 2), Math.floor((H - 1 - y0 - y1) / 2));
    return () => bild;
  },
});
