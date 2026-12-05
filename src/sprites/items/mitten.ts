import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
// The heart on the back of the hand, a large one and a small one ("x" is inked)
const GROSS = [".x.x.", "xxxxx", ".xxx.", "..x.."], KLEIN = ["x.x", "xxx", ".x."];

export const mitten = defineSprite({
  id: "mitten", category: "items",
  title: { de: "Fäustling", en: "Mitten" },
  description: {
    de: "Ein gestrickter Fäustling als Pixel-Symbol für Inventare, Winterspiele, Läden und Kleidung: eine Hand mit abgesetztem Daumen und geripptem Bündchen, glatt, mit zwei Streifen, mit Punkten oder einem Herz, auf Wunsch als Paar. 16 × 16 Pixel.",
    en: "A knitted mitten as a pixel icon for inventories, winter games, shops and clothing: a hand with a separate thumb and a ribbed cuff, plain, with two stripes, with dots or a heart, and as a pair if you like. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 8, max: 10, default: 9, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Hand über dem Bündchen in Pixeln: 8 ein kurzer Kinderfäustling, 9 üblich, 10 ein langer Fäustling.", en: "Length of the hand above the cuff in pixels: 8 a short child's mitten, 9 usual, 10 a long mitten." } },
    width: { type: "integer", min: 6, max: 8, default: 7, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Hand ohne Daumen in Pixeln: 6 schmal, 7 üblich, 8 ein dicker Arbeitsfäustling.", en: "Width of the hand without the thumb in pixels: 6 narrow, 7 usual, 8 a thick work mitten." } },
    cuff: { type: "integer", min: 2, max: 3, default: 3, label: { de: "Bündchen", en: "Cuff" },
      describe: { de: "Höhe des gerippten Bündchens in Pixelzeilen: 2 kurz, 3 ein langes Bündchen über dem Handgelenk.", en: "Height of the ribbed cuff in pixel rows: 2 short, 3 a long cuff over the wrist." } },
    thumb: { type: "choice", options: ["close", "spread"], default: "close", label: { de: "Daumen", en: "Thumb" },
      labels: { close: { de: "anliegend", en: "close" }, spread: { de: "abgespreizt", en: "spread" } },
      describe: { de: "Haltung des Daumens: anliegend an der Hand, oder abgespreizt mit einer Lücke zur Hand, wie beim Greifen.", en: "How the thumb sits: close to the hand, or spread with a gap to the hand, as when gripping." } },
    pattern: { type: "choice", options: ["plain", "stripes", "dots", "heart"], default: "stripes", label: { de: "Muster", en: "Pattern" },
      labels: { plain: { de: "glatt", en: "plain" }, stripes: { de: "Streifen", en: "stripes" }, dots: { de: "Punkte", en: "dots" }, heart: { de: "Herz", en: "heart" } },
      describe: { de: "Muster auf dem Handrücken in der Musterfarbe: glatt, zwei Streifen über dem Bündchen, verstreute Punkte wie ein Norwegermuster, oder ein Herz.", en: "Pattern on the back of the hand in the pattern colour: plain, two stripes above the cuff, scattered dots like a Nordic knit, or a heart." } },
    pair: { type: "boolean", default: false, label: { de: "Paar", en: "Pair" },
      describe: { de: "An: ein zweiter Fäustling liegt etwas höher und rechts dahinter. Aus: ein einzelner Fäustling.", en: "On: a second mitten lies a little higher behind it, to the right. Off: a single mitten." } },
    wool: { type: "color", default: "#c0392b", label: { de: "Wolle", en: "Wool" },
      describe: { de: "Farbe der Wolle: #c0392b rot, #2c4a7a dunkelblau, #3a7a4a grün, #8a8580 grau.", en: "Colour of the wool: #c0392b red, #2c4a7a dark blue, #3a7a4a green, #8a8580 grey." } },
    patternColour: { type: "color", default: "#f2ece0", label: { de: "Musterfarbe", en: "Pattern colour" },
      describe: { de: "Farbe des Musters: #f2ece0 wollweiß, #e8c040 gelb, #2a2a30 fast schwarz.", en: "Colour of the pattern: #f2ece0 off-white, #e8c040 yellow, #2a2a30 nearly black." } },
  },
  presets: {
    nordic: { label: { de: "Norweger", en: "Nordic" }, values: { pattern: "dots", wool: "#2c4a7a" } },
    "child-pair": { label: { de: "Kinderpaar", en: "Child's pair" }, values: { length: 8, width: 6, cuff: 2, pattern: "heart", pair: true, wool: "#d0507a" } },
    work: { label: { de: "Arbeitsfäustling", en: "Work mitten" }, values: { width: 8, thumb: "spread", pattern: "plain", wool: "#8a8580" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const wolle = ramp(p.wool), muster = ramp(p.patternColour);
    const L = p.length, B = p.width, C = p.cuff, weit = p.thumb === "spread" ? 1 : 0, paar = p.pair ? Math.min(4, 12 - weit - B) : 0, hoch = p.pair ? 1 : 0;
    // Centre the drawing: the thumb reaches 2 (spread 3) pixels left of the hand, the pair 3 or 4 right and 1 up
    const breite = 2 + weit + B + paar, hoehe = L + C + hoch;
    const links = Math.floor((W - breite) / 2) + 2 + weit, unten = Math.floor((H + hoehe) / 2) - 1;
    // One mitten into its own layer: hand left column x, cuff bottom row y
    const faeustling = (x: number, y: number) => {
      const m = new Pixels(W, H), oben = y - C - L + 1, daumen = oben + Math.round(L * 0.35), fuss = y - C;
      const reihe = (j: number) => j === 0 ? (B >= 7 ? 2 : 1) : j === 1 && B >= 7 ? 1 : 0;
      // The hand, rounded at the fingertips: light along the top and left, dark along the right
      for (let j = 0; j < L; j++) {
        const e = reihe(j);
        for (let i = e; i < B - e; i++) {
          const kante = j === 0 || i === reihe(j - 1) - 1 || i < reihe(j - 1);
          m.set(x + i, oben + j, i === B - 1 - e ? wolle.dark : i === e || kante ? wolle.light : wolle.base);
        }
      }
      // The thumb on the left, narrowing into the hand at its base; spread, its tip leans out with a gap
      for (let yy = daumen; yy < fuss; yy++) {
        const k = yy - daumen, aus = weit && k < 2 ? 1 : 0;
        if (k === 0) { m.set(x - 2 - aus, yy, wolle.light); continue; }
        if (yy < fuss - 1) m.set(x - 2 - aus, yy, wolle.light);
        m.set(x - 1 - aus, yy, k === 1 && !weit ? wolle.dark : wolle.base);
      }
      // The pattern on the back of the hand
      const ton = (i: number) => i === 0 ? muster.light : i === B - 1 ? muster.dark : muster.base;
      if (p.pattern === "stripes") for (let i = 0; i < B; i++) {
        m.set(x + i, fuss - 3, ton(i)); m.set(x + i, fuss - 1, ton(i));
      }
      if (p.pattern === "dots") for (let j = 2; j < L; j += 2) for (let i = 1; i < B - 1; i++)
        if ((i + j / 2) % 3 === 1) m.set(x + i, oben + j, muster.base);
      if (p.pattern === "heart") {
        const form = B >= 7 ? GROSS : KLEIN, hx = x + Math.floor((B - form[0].length) / 2), hy = oben + 2;
        form.forEach((zeile, j) => [...zeile].forEach((c, i) => { if (c === "x") m.set(hx + i, hy + j, muster.base); }));
      }
      // The ribbed cuff: ribs in two tones
      const r0 = 1, r1 = B >= 7 ? B - 2 : B - 1;
      for (let j = 0; j < C; j++) for (let i = r0; i <= r1; i++)
        m.set(x + i, fuss + 1 + j, i === r1 ? wolle.deep : (i - r0) % 2 ? wolle.dark : j === 0 ? wolle.light : wolle.base);
      return m;
    };
    return () => {
      const b = new Pixels(W, H);
      if (paar) b.blit(faeustling(links + paar, unten - hoch), 0, 0);
      const vorn = faeustling(links, unten);
      // A deep ring where the front mitten lies over the one behind, so the two do not merge
      if (paar) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (vorn.alpha(x, y) || !b.alpha(x, y)) continue;
        if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => vorn.alpha(x + dx, y + dy))) b.set(x, y, wolle.deep);
      }
      b.blit(vorn, 0, 0);
      return b;
    };
  },
});
