import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const PAPIER = ramp("#f2ede2");

export const popcorn = defineSprite({
  id: "popcorn", category: "items",
  title: { de: "Popcorn", en: "Popcorn" },
  description: {
    de: "Popcorn als Pixel-Symbol für Kino, Jahrmarkt, Imbiss und Inventar: ein gestreifter Becher, eine Papiertüte oder eine Schachtel, oben ein gewölbter Berg aus Popcorn, mit Butter gelb oder hell. 16 × 16 Pixel.",
    en: "Popcorn as a pixel icon for cinemas, fairs, snack bars and inventories: a striped bucket, a paper bag or a box with a domed heap of popcorn on top, yellow with butter or pale. 16 × 16 pixels.",
  },
  params: {
    container: { type: "choice", options: ["bucket", "bag", "box"], default: "bucket", label: { de: "Behälter", en: "Container" },
      labels: { bucket: { de: "Becher", en: "bucket" }, bag: { de: "Tüte", en: "bag" }, box: { de: "Schachtel", en: "box" } },
      describe: { de: "Worin das Popcorn ist: ein Becher mit senkrechten Streifen, der nach unten schmaler wird, wie im Kino; eine gerade Papiertüte mit einem farbigen Band; oder eine Schachtel mit zwei Laschen, die an den Seiten hochstehen.", en: "What the popcorn is in: a bucket with upright stripes that narrows towards the bottom, as at the cinema; a straight paper bag with a coloured band; or a box with two flaps standing up at its sides." } },
    height: { type: "integer", min: 6, max: 8, default: 8, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Behälters in Pixeln: 6 eine kleine Portion, 7 mittel, 8 ein großer Becher.", en: "Height of the container in pixels: 6 a small portion, 7 medium, 8 a large bucket." } },
    width: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Breite", en: "Width" },
      describe: { de: "Halbe Breite des Behälters oben in Pixeln: 4 schmal, 5 üblich, 6 ein breiter Familienbecher.", en: "Half the width of the container at the top in pixels: 4 narrow, 5 usual, 6 a wide family bucket." } },
    heap: { type: "integer", min: 1, max: 3, default: 3, label: { de: "Haufen", en: "Heap" },
      describe: { de: "Wie viele Reihen Popcorn über den Rand ragen: 1 knapp voll, 2 ein kleiner Berg, 3 ein hoher, gewölbter Berg.", en: "How many rows of popcorn rise above the rim: 1 just full, 2 a small heap, 3 a tall, domed heap." } },
    butter: { type: "boolean", default: true, label: { de: "Butter", en: "Butter" },
      describe: { de: "An: gelbes Popcorn mit Butter. Aus: helles, cremefarbenes Popcorn, gesalzen oder mit Zucker.", en: "On: yellow popcorn with butter. Off: pale, cream-coloured popcorn, salted or sweet." } },
    colour: { type: "color", default: "#c8282e", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Streifen, des Bands oder der Schachtel: #c8282e Kinorot, #2f5fb0 Blau, #2e8b4a Grün.", en: "Colour of the stripes, the band or the box: #c8282e cinema red, #2f5fb0 blue, #2e8b4a green." } },
  },
  presets: {
    cinema: { label: { de: "Kinobecher", en: "Cinema bucket" }, values: { container: "bucket", height: 8, width: 6, heap: 3 } },
    fair: { label: { de: "Jahrmarkt", en: "Fair bag" }, values: { container: "bag", width: 4, heap: 2, butter: false, colour: "#2f5fb0" } },
    snack: { label: { de: "Kleine Schachtel", en: "Snack box" }, values: { container: "box", height: 6, width: 4, heap: 2 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const farbe = ramp(p.colour), mais = ramp(p.butter ? "#f2c94c" : "#e8d49a");
    const boden = 14, rand = boden - p.height + 1, hw = p.width;
    // halbe Breite je Zeile des Behälters, von oben nach unten: der Becher wird nach unten um zwei Pixel schmaler
    const breite = (i: number) => p.container === "bucket" ? hw - Math.round(2 * i / (p.height - 1)) : hw;
    return () => {
      const b = new Pixels(W, H);
      // Popcorn: Reihen runder Puffs, jede Reihe kürzer, die unterste steckt halb im Behälter
      const puffs: [number, number][] = [];
      for (let k = p.heap - 1; k >= 0; k--) {
        const halb = hw - 0.5 - 1.5 * k, n = Math.max(1, Math.floor(2 * halb / 3) + 1);
        for (let i = 0; i < n; i++) {
          const cx = Math.round(n === 1 ? 7.5 : 7.5 - halb + 2 * halb * i / (n - 1)), cy = rand - 1 - 2 * k - ((i + k) % 3 === 1 ? 1 : 0);
          puffs.push([cx, cy]);
        }
      }
      for (const [cx, cy] of puffs) {
        // drei mal drei Pixel ohne die oberen Ecken: oben und links hell, unten rechts dunkel
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (dy < 0 && dx !== 0) continue;
          b.set(cx + dx, cy + dy, dy < 0 || (dx < 0 && dy === 0) ? mais.light : dy > 0 && dx >= 0 ? mais.dark : mais.base);
        }
      }
      // Behälter
      for (let i = 0; i < p.height; i++) {
        const y = rand + i, w = breite(i), l = 8 - w, r = 7 + w;
        for (let x = l; x <= r; x++) {
          const u = (x - l + 0.5) / (r - l + 1), rechts = x === r, links = x === l;
          if (p.container === "bucket") {
            // sieben Streifen, vier farbige und drei weiße, die nach unten zusammenlaufen; oben ein weißer Rand
            const streifen = Math.floor(u * 7) % 2 === 0, ton = i === 0 ? PAPIER : streifen ? farbe : PAPIER;
            b.set(x, y, rechts ? ton.dark : links ? ton.light : ton.base);
          } else if (p.container === "bag") {
            // weiße Tüte mit einem farbigen Band in der Mitte
            const band = i >= Math.floor(p.height / 2) - 1 && i <= Math.floor(p.height / 2), ton = band ? farbe : PAPIER;
            b.set(x, y, rechts ? ton.dark : links ? ton.light : ton.base);
          } else {
            // Schachtel in der Farbe, vorn ein helles Schild
            const schild = i >= 2 && i <= p.height - 3 && x > l + 1 && x < r - 1, ton = schild ? PAPIER : farbe;
            b.set(x, y, rechts || i === p.height - 1 ? ton.dark : links ? ton.light : ton.base);
          }
        }
      }
      // Schachtel: zwei Laschen stehen an den Seiten über den Rand hoch
      if (p.container === "box") for (const s of [-1, 1]) {
        const x0 = s < 0 ? 8 - hw : 7 + hw;
        b.set(x0 + s, rand - 1, s < 0 ? farbe.light : farbe.dark);
        b.set(x0 + s, rand - 2, s < 0 ? farbe.light : farbe.dark);
      }
      // Mitte des Bilds
      let x0 = W, x1 = 0, y0 = H, y1 = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const mitte = new Pixels(W, H);
      mitte.blit(b, Math.floor((W - 1 - x0 - x1) / 2), Math.floor((H - 1 - y0 - y1) / 2));
      return mitte;
    };
  },
});
