import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const LOCH = hex("#14121a"), GLANZ = hex("#ffffff"), PIN = hex("#f2eee4"), STREIFEN = hex("#c8323a"), SCHATTEN = hex("#b8b0a2");

// The pin from the side, one row per string from the top: '#' body, 'r' red stripe
const KEGEL = [".##.", "####", "####", ".##.", ".rr.", "rrrr", "####", "####", "####", "####", "####", ".##.", ".##."];

export const bowlingBall = defineSprite({
  id: "bowling-ball", category: "items",
  title: { de: "Bowlingkugel", en: "Bowling ball" },
  description: {
    de: "Eine Bowlingkugel als Pixel-Symbol für Inventare, Bowlingbahnen, Freizeitparks und Sportspiele: eine glänzende Kugel mit Fingerlöchern, einfarbig, marmoriert oder gesprenkelt, wahlweise vor einem Kegel. Im Rollen-Loop dreht sie sich mit ihren Löchern. 16 × 16 Pixel.",
    en: "A bowling ball as a pixel icon for inventories, bowling alleys, amusement parks and sports games: a glossy ball with finger holes, plain, marbled or speckled, if wanted in front of a pin. In the roll loop it turns with its holes. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 9, max: 13, default: 12, label: { de: "Größe", en: "Size" },
      describe: { de: "Durchmesser der Kugel in Pixeln: 9 eine kleine Kugel für Kinder oder Duckpin, 12 üblich, 13 füllt das Bild; vor einem Kegel höchstens 10.", en: "Diameter of the ball in pixels: 9 a small ball for children or duckpin, 12 usual, 13 fills the picture; in front of a pin at most 10." } },
    holes: { type: "choice", options: ["three", "two", "none"], default: "three", label: { de: "Löcher", en: "Holes" },
      labels: { three: { de: "drei", en: "three" }, two: { de: "zwei", en: "two" }, none: { de: "keine", en: "none" } },
      describe: { de: "Drei Löcher wie beim Zehn-Kegel-Bowling (zwei Fingerlöcher nebeneinander, das Daumenloch darunter), zwei Fingerlöcher, oder keine wie bei den kleinen Kugeln für Duckpin und Candlepin.", en: "Three holes as in tenpin bowling (two finger holes side by side, the thumb hole below), two finger holes, or none as on the small balls for duckpin and candlepin." } },
    pattern: { type: "choice", options: ["plain", "swirl", "speckle"], default: "plain", label: { de: "Muster", en: "Pattern" },
      labels: { plain: { de: "einfarbig", en: "plain" }, swirl: { de: "marmoriert", en: "swirl" }, speckle: { de: "gesprenkelt", en: "speckle" } },
      describe: { de: "Einfarbig glänzend, mit geschwungenen Schlieren in der zweiten Farbe wie bei Kugeln aus Kunstharz, oder mit Sprenkeln in der zweiten Farbe.", en: "Plain and glossy, with curving streaks in the second colour as on resin balls, or with speckles in the second colour." } },
    pin: { type: "boolean", default: false, label: { de: "Kegel", en: "Pin" },
      describe: { de: "Ein weißer Kegel mit rotem Streifen steht links hinter der Kugel; die Kugel rückt dafür nach rechts unten.", en: "A white pin with a red stripe stands on the left behind the ball; the ball moves to the bottom right for it." } },
    colour: { type: "color", default: "#2a3a8c", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Kugel: #2a3a8c blau, #23252b schwarz, #8a2a3a weinrot, #3f7a4a grün.", en: "Colour of the ball: #2a3a8c blue, #23252b black, #8a2a3a burgundy, #3f7a4a green." } },
    second: { type: "color", default: "#9a6ad8", label: { de: "Zweite Farbe", en: "Second colour" },
      describe: { de: "Farbe der Schlieren oder Sprenkel: #9a6ad8 violett, #e8a03a orange, #d8d8e0 silbern.", en: "Colour of the streaks or speckles: #9a6ad8 violet, #e8a03a orange, #d8d8e0 silver." } },
  },
  presets: {
    "house-ball": { label: { de: "Hauskugel", en: "House ball" }, values: { pattern: "plain", colour: "#2a3a8c" } },
    reactive: { label: { de: "Profikugel", en: "Reactive" }, values: { pattern: "swirl", colour: "#3a1a5a", second: "#d85aa8" } },
    duckpin: { label: { de: "Duckpin", en: "Duckpin" }, values: { size: 9, holes: "none", pattern: "speckle", colour: "#8a2a3a", second: "#e8c070" } },
    strike: { label: { de: "Strike", en: "Strike" }, values: { size: 10, pin: true, pattern: "plain", colour: "#23252b" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "roll", frames: 4, fps: 10, loop: true }],
  grounded: false,
  build(p) {
    const k = ramp(p.colour), z = ramp(p.second);
    const d = p.pin ? Math.min(10, p.size) : p.size, r = d / 2;
    // Alone the ball sits in the middle; with the pin at the bottom right
    const x0 = p.pin ? 15 - d : Math.floor((16 - d) / 2), y0 = p.pin ? 15 - d : x0;
    const cx = x0 + r, cy = y0 + r;
    // Holes and pattern in the ball's own coordinates (radius 1), turned a quarter turn clockwise per roll frame
    const loecher: [number, number][] = p.holes === "none" ? [] : p.holes === "two" ? [[-0.55, -0.1], [-0.15, -0.5]] : [[-0.55, -0.1], [-0.15, -0.5], [0.32, 0.22]];
    const flecken: [number, number][] = [[0.55, -0.25], [-0.6, 0.45], [0.05, 0.7], [0.65, 0.45], [0.3, -0.65], [-0.2, 0.25], [0.15, -0.1]];
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const q = animation === "roll" ? f : 0;
      // Turning (u, v) by q quarter turns clockwise on screen
      const dreh = (u: number, v: number): [number, number] => q === 0 ? [u, v] : q === 1 ? [-v, u] : q === 2 ? [-u, -v] : [v, -u];
      if (p.pin) {
        KEGEL.forEach((zeile, j) => [...zeile].forEach((c, i) => {
          if (c === ".") return;
          const rand = i === 0 || zeile[i - 1] === ".", rechts = i === 3 || zeile[i + 1] === ".";
          b.set(1 + i, 2 + j, c === "r" ? STREIFEN : rand ? GLANZ : rechts ? SCHATTEN : PIN);
        }));
      }
      for (let y = y0; y < y0 + d; y++) for (let x = x0; x < x0 + d; x++) {
        const dx = (x + 0.5 - cx) / r, dy = (y + 0.5 - cy) / r, q2 = dx * dx + dy * dy;
        if (q2 > 1.02) continue;
        const seite = dx * 0.6 + dy * 0.8;
        let t: Ramp = k;
        // The pattern turns with the ball: back into the ball's own coordinates
        const [u, v] = q === 0 ? [dx, dy] : q === 1 ? [dy, -dx] : q === 2 ? [-dx, -dy] : [-dy, dx];
        if (p.pattern === "swirl") {
          const w = Math.atan2(v, u) * 2 + Math.sqrt(u * u + v * v) * 5.5;
          if (Math.sin(w) > 0.55) t = z;
        }
        b.set(x, y, q2 > 0.62 && seite > 0.3 ? t.deep : q2 > 0.5 && seite > 0.05 ? t.dark : seite < -0.55 && q2 > 0.2 ? t.light : t.base);
      }
      // A finger hole is 2 × 2 near-black pixels with a light lower lip (1 pixel on the smallest balls)
      const gross = d >= 10 ? 2 : 1;
      const plaetze = loecher.map(([u, v]): [number, number] => { const [a, c] = dreh(u, v); return [Math.round(cx + a * r - gross / 2), Math.round(cy + c * r - gross / 2)]; });
      for (const [hx, hy] of plaetze) {
        b.rect(hx, hy, gross, gross, LOCH);
        if (gross === 2) b.rect(hx, hy + 2, 2, 1, k.light);
      }
      // Speckles keep a pixel clear of every hole, so they do not read as more holes
      if (p.pattern === "speckle") for (const [u, v] of flecken) {
        const [a, c] = dreh(u, v), sx = Math.floor(cx + a * r), sy = Math.floor(cy + c * r);
        if (!plaetze.some(([hx, hy]) => sx >= hx - 1 && sx <= hx + gross && sy >= hy - 1 && sy <= hy + gross + 1)) b.set(sx, sy, z.base);
      }
      // The glint on the upper left
      b.set(Math.floor(cx - r * 0.5), Math.floor(cy - r * 0.55), GLANZ);
      return b;
    };
  },
});
