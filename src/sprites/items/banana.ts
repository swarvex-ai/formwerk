import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STIEL = ramp("#7a5a32"), MARKE = ramp("#3f7fd0");
const SCHALE: Record<string, string> = { green: "#a6c94a", ripe: "#f2d046", spotted: "#eec443" };

export const banana = defineSprite({
  id: "banana", category: "items",
  title: { de: "Banane", en: "Banana" },
  description: {
    de: "Eine Banane oder eine kleine Staude als Pixel-Symbol für Zoo, Markt, Küche und Inventare: gebogen, mit braunem Stiel und dunkler Spitze, grün, reif gelb oder gelb mit braunen Flecken, auf Wunsch mit einem Aufkleber. 16 × 16 Pixel.",
    en: "A banana or a small bunch as a pixel icon for zoos, markets, kitchens and inventories: curved, with a brown stalk and a dark tip, green, ripe yellow or yellow with brown spots, with a sticker if you like. 16 × 16 pixels.",
  },
  params: {
    count: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Anzahl", en: "Count" },
      describe: { de: "Wie viele Bananen an einem Stiel hängen: 1 eine einzelne Banane, 2 oder 3 eine kleine Staude, fächerförmig übereinander.", en: "How many bananas hang from one stalk: 1 a single banana, 2 or 3 a small bunch, fanned out over each other." } },
    length: { type: "integer", min: 10, max: 14, default: 13, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge einer Banane in Pixeln von der Spitze bis zum Stiel: 10 eine kleine Babybanane, 14 eine lange Obstbanane.", en: "Length of one banana in pixels from the tip to the stalk: 10 a small baby banana, 14 a long dessert banana." } },
    curve: { type: "choice", options: ["slight", "deep"], default: "slight", label: { de: "Biegung", en: "Curve" },
      labels: { slight: { de: "leicht", en: "slight" }, deep: { de: "stark", en: "deep" } },
      describe: { de: "Wie stark die Banane gebogen ist: leicht wie eine gerade Obstbanane oder stark wie eine Mondsichel.", en: "How strongly the banana bends: slightly like a straight dessert banana, or deeply like a crescent moon." } },
    ripeness: { type: "choice", options: ["green", "ripe", "spotted"], default: "ripe", label: { de: "Reife", en: "Ripeness" },
      labels: { green: { de: "grün", en: "green" }, ripe: { de: "reif", en: "ripe" }, spotted: { de: "gefleckt", en: "spotted" } },
      describe: { de: "Farbe der Schale: grün und noch unreif, reif gelb, oder gelb mit braunen Flecken und sehr süß.", en: "Colour of the peel: green and not yet ripe, ripe yellow, or yellow with brown spots and very sweet." } },
    sticker: { type: "boolean", default: false, label: { de: "Aufkleber", en: "Sticker" },
      describe: { de: "An: ein kleiner blauer Aufkleber mit hellem Rand klebt mitten auf der vorderen Banane, wie im Supermarkt.", en: "On: a small blue sticker with a light edge sits in the middle of the front banana, as in the supermarket." } },
  },
  presets: {
    single: { label: { de: "Einzeln", en: "Single" }, values: { count: 1, ripeness: "ripe" } },
    bunch: { label: { de: "Staude", en: "Bunch" }, values: { count: 3, length: 12 } },
    overripe: { label: { de: "Überreif", en: "Overripe" }, values: { count: 1, ripeness: "spotted", curve: "deep" } },
    supermarket: { label: { de: "Supermarkt", en: "Supermarket" }, values: { count: 2, length: 14, sticker: true } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const s = ramp(SCHALE[p.ripeness]), n = p.count, dicke = 1.85 + 0.25 * (p.length - 10) / 4;
    // draws the banana or bunch at length L into a larger canvas and returns it with its bounding box
    const zeichne = (L: number) => {
      const sag = p.curve === "deep" ? 0.3 * L : 0.17 * L;
      // canonical banana: tip at u = 0, stalk end at u = L, the middle sagging down by sag (a smile); halb is half the
      // thickness, tapering to both ends
      const mitte = (t: number) => sag * (1 - (2 * t - 1) ** 2);
      const halb = (t: number) => dicke * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.04))), 0.55);
      const gross = new Pixels(3 * W, 3 * H), fest = new Set<number>();
      // each banana turns about the stalk tip; the bunch fans downwards, the steepest at the back, the front one flattest
      for (let i = 0; i < n; i++) {
        const w = -0.3 - (n - 1 - i) * 0.58, c = Math.cos(w), si = Math.sin(w);
        const male = new Set<number>();
        const bild = (u: number, v: number) => [Math.floor((u - L - 1.5) * c - v * si + 1.5 * W), Math.floor((u - L - 1.5) * si + v * c + 1.5 * H)];
        for (let y = 0; y < 3 * H; y++) for (let x = 0; x < 3 * W; x++) {
          // pixel centre relative to the stalk tip, turned back into the canonical frame
          const px = x + 0.5 - 1.5 * W, py = y + 0.5 - 1.5 * H;
          const u = L + 1.5 + px * c + py * si, v = -px * si + py * c, t = u / L;
          let farbe;
          if (t >= 0 && t <= 1) {
            const d = (v - mitte(t)) / halb(t);
            if (Math.abs(d) > 1 || halb(t) < 0.35) continue;
            farbe = d < -0.3 ? s.light : d > 0.45 ? s.dark : s.base;
            if (t < 0.08) farbe = STIEL.deep;
            // brown spots scattered over the middle of the peel
            else if (p.ripeness === "spotted" && Math.abs(d) < 0.8 && t > 0.15 && t < 0.9 && (x * 7 + y * 3 + i * 2) % 6 === 0) farbe = STIEL.base;
          } else if (u > L && u <= L + 1.6 && Math.abs(v) < 0.8) farbe = STIEL.base;
          else continue;
          male.add(y * 3 * W + x);
          gross.set(x, y, farbe);
        }
        // the sticker: two blue pixels with a light one before them, in the middle of the front banana
        if (p.sticker && i === n - 1) {
          const [sx, sy] = bild(0.5 * L, mitte(0.5));
          gross.set(sx - 1, sy, MARKE.light); gross.set(sx, sy, MARKE.base); gross.set(sx + 1, sy, MARKE.base);
        }
        // a deep seam where this banana lies over one behind it
        for (const k of male) {
          const x = k % (3 * W), y = Math.floor(k / (3 * W));
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const q = (y + dy) * 3 * W + x + dx;
            if (fest.has(q) && !male.has(q)) gross.set(x + dx, y + dy, s.deep);
          }
        }
        for (const k of male) fest.add(k);
      }
      let x0 = 3 * W, x1 = 0, y0 = 3 * H, y1 = 0;
      for (let y = 0; y < 3 * H; y++) for (let x = 0; x < 3 * W; x++) if (gross.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      return { gross, x0, x1, y0, y1 };
    };
    // a long or deeply curved bunch is drawn a little shorter until it fits inside the free outer ring
    let L = p.length, z = zeichne(L);
    while (z.x1 - z.x0 > W - 3 || z.y1 - z.y0 > H - 3) z = zeichne(L -= 0.5);
    // centre the drawing in the frame
    const b = new Pixels(W, H);
    b.blit(z.gross, Math.floor((W - 1 - z.x0 - z.x1) / 2), Math.floor((H - 1 - z.y0 - z.y1) / 2));
    return () => new Pixels(W, H, new Uint8ClampedArray(b.data));
  },
});
