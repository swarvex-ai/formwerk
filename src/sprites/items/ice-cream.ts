import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const WAFFEL = ramp("#d9a35a"), SOSSE = ramp("#5a3020"), KIRSCHE = ramp("#d0283a"), STIEL = hex("#4a6a2a");
const STREUSEL = [hex("#ff5a8a"), hex("#4aa8ff"), hex("#ffe14a"), hex("#7ad85a")];
const SORTEN: Record<string, string> = { vanilla: "#f2e2b0", strawberry: "#f08aa6", chocolate: "#8a5434", pistachio: "#a8cf7a" };
// mixed: from the bottom up chocolate, vanilla, strawberry, like Neapolitan ice cream
const GEMISCHT = ["chocolate", "vanilla", "strawberry"];

// scoops as rows from the top: L light, B base, D dark, K deep, . empty. The bottom scoop is 10 wide, overhangs the cone and
// has a lumpy lower edge; every scoop above it is 8 wide and its lowest row, a dark crease, covers the top row of the one below
const UNTEN = ["...LLBB...", ".LLLBBBBD.", "LBBBBBBBDD", "DBDBDDBDBD"];
const OBEN = ["..LLBB..", ".LBBBBD.", "LBBBBBDD", "DKDKKDKD"];

export const iceCream = defineSprite({
  id: "ice-cream", category: "items",
  title: { de: "Eis", en: "Ice cream" },
  description: {
    de: "Eis als Pixel-Symbol für Eisdielen, Strand, Sommer, Jahrmarkt und Inventare: eine bis drei Kugeln in einer Waffel oder einem Becher, in Vanille, Erdbeere, Schokolade, Pistazie oder gemischt, mit Streuseln, Schokoladensoße oder einer Kirsche obenauf. Im Lauf \"drip\" läuft ein Tropfen herab. 16 × 16 Pixel.",
    en: "Ice cream as a pixel icon for ice cream parlours, beaches, summer, fairs and inventories: one to three scoops in a cone or a cup, vanilla, strawberry, chocolate, pistachio or mixed, with sprinkles, chocolate sauce running down its sides, or a cherry with a stalk on top. In the \"drip\" loop a drop runs down. 16 × 16 pixels.",
  },
  params: {
    container: { type: "choice", options: ["cone", "cup"], default: "cone", label: { de: "Behälter", en: "Container" },
      labels: { cone: { de: "Waffel", en: "cone" }, cup: { de: "Becher", en: "cup" } },
      describe: { de: "Eine spitze Waffel mit Rautenmuster oder ein Pappbecher in der Becherfarbe mit hellem Rand.", en: "A pointed cone with a diamond pattern, or a paper cup in the cup colour with a pale rim." } },
    scoops: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Kugeln", en: "Scoops" },
      describe: { de: "Wie viele Kugeln übereinander sitzen: 1 eine kleine Portion, 2 üblich, 3 ein hoher Turm.", en: "How many scoops sit one on top of the other: 1 a small portion, 2 usual, 3 a tall tower." } },
    length: { type: "integer", min: 4, max: 7, default: 6, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Waffel in Pixeln, der Becher ist ein Pixel niedriger: 4 kurz, 6 üblich, 7 lang; bei drei Kugeln oder einer Kirsche bleibt sie so kurz, wie das Bild Platz hat.", en: "Length of the cone in pixels, the cup is one pixel lower: 4 short, 6 usual, 7 long; with three scoops or a cherry it stays as short as the picture has room for." } },
    flavour: { type: "choice", options: ["vanilla", "strawberry", "chocolate", "pistachio", "mixed"], default: "mixed", label: { de: "Sorte", en: "Flavour" },
      labels: { vanilla: { de: "Vanille", en: "vanilla" }, strawberry: { de: "Erdbeere", en: "strawberry" }, chocolate: { de: "Schokolade", en: "chocolate" }, pistachio: { de: "Pistazie", en: "pistachio" }, mixed: { de: "gemischt", en: "mixed" } },
      describe: { de: "Sorte aller Kugeln: Vanille hellgelb, Erdbeere rosa, Schokolade braun, Pistazie hellgrün; gemischt von unten nach oben Schokolade, Vanille und Erdbeere wie Fürst-Pückler-Eis.", en: "Flavour of every scoop: vanilla pale yellow, strawberry pink, chocolate brown, pistachio pale green; mixed from the bottom up chocolate, vanilla and strawberry like Neapolitan ice cream." } },
    topping: { type: "choice", options: ["none", "sprinkles", "sauce", "cherry"], default: "none", label: { de: "Belag", en: "Topping" },
      labels: { none: { de: "keiner", en: "none" }, sprinkles: { de: "Streusel", en: "sprinkles" }, sauce: { de: "Soße", en: "sauce" }, cherry: { de: "Kirsche", en: "cherry" } },
      describe: { de: "Was auf der obersten Kugel liegt: nichts, bunte Streusel, Schokoladensoße, die an den Seiten herabläuft, oder eine rote Kirsche mit Stiel.", en: "What sits on the top scoop: nothing, coloured sprinkles, chocolate sauce running down its sides, or a red cherry with a stalk." } },
    cup: { type: "color", default: "#3a8ad0", label: { de: "Becher", en: "Cup" },
      describe: { de: "Farbe des Bechers: #3a8ad0 blau, #e0607e rosa, #f0b030 gelb; ohne Wirkung bei einer Waffel.", en: "Colour of the cup: #3a8ad0 blue, #e0607e pink, #f0b030 yellow; no effect with a cone." } },
  },
  presets: {
    triple: { label: { de: "Dreierturm", en: "Triple" }, values: { scoops: 3, flavour: "mixed", topping: "sprinkles" } },
    sundae: { label: { de: "Eisbecher", en: "Sundae" }, values: { container: "cup", scoops: 2, flavour: "vanilla", topping: "cherry", cup: "#e0607e" } },
    pistachio: { label: { de: "Pistazie mit Soße", en: "Pistachio with sauce" }, values: { scoops: 1, length: 7, flavour: "pistachio", topping: "sauce" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "drip", frames: 4, fps: 4, loop: true }],
  grounded: false,
  build(p) {
    const n = p.scoops as number, sorte = (k: number): Ramp => ramp(SORTEN[p.flavour === "mixed" ? GEMISCHT[k] : (p.flavour as string)]);
    const becher = ramp(p.cup), kirsche = p.topping === "cherry";
    // rows from the top: the cherry's stalk (1), the scoops (4 + 3 per further scoop), the cone or cup; all of it within rows 1–14
    const kugeln = 4 + 3 * (n - 1), lang = Math.min(p.container === "cone" ? p.length : Math.max(4, p.length - 1), 14 - kugeln - (kirsche ? 1 : 0));
    const ton = (r: Ramp, c: string): RGBA | null => c === "L" ? r.light : c === "B" ? r.base : c === "D" ? r.dark : c === "K" ? r.deep : null;
    return (animation: string, _d: string, frame: number) => {
      const b = new Pixels(W, H), y0 = 1 + (kirsche ? 1 : 0), boden = y0 + kugeln;
      // the cone: a pale rim, then rows that narrow to 2 pixels, with a diamond pattern; the cup: a pale rim 10 wide,
      // then a body narrowing from 8 to 6
      for (let i = 0; i < lang; i++) {
        const y = boden + i;
        if (p.container === "cone") {
          const w = i === 0 ? 8 : 2 * Math.round((8 - (6 * i) / (lang - 1)) / 2), l = 8 - w / 2, r = 7 + w / 2;
          for (let x = l; x <= r; x++) {
            const raute = i > 0 && ((x + y) % 3 === 0 || (x - y + 30) % 3 === 0);
            b.set(x, y, x === r ? WAFFEL.dark : i === 0 ? WAFFEL.light : raute ? WAFFEL.dark : x === l ? WAFFEL.light : WAFFEL.base);
          }
        } else {
          const w = i === 0 ? 10 : 8 - Math.round((2 * (i - 1)) / Math.max(1, lang - 2)), l = 8 - Math.ceil(w / 2), r = l + w - 1;
          for (let x = l; x <= r; x++) {
            const r0 = i === 0 ? ramp("#f2ede2") : becher;
            b.set(x, y, x === r || i === lang - 1 ? r0.dark : x === l ? r0.light : r0.base);
          }
        }
      }
      // the scoops from the bottom up: the lowest row of each upper scoop is a dark crease over the top of the one below
      for (let k = 0; k < n; k++) {
        const reihen = k === 0 ? UNTEN : OBEN, oben = boden - 4 - 3 * k, r = sorte(k);
        const sosse = p.topping === "sauce" && k === n - 1;
        reihen.forEach((reihe, j) => [...reihe].forEach((c, i) => {
          const t = ton(sosse && (j === 0 || (j === 1 && i % 3 !== 2) || (j === 2 && i % 4 === 1)) ? SOSSE : r, c);
          if (t) b.set(8 - reihe.length / 2 + i, oben + j, t);
        }));
      }
      const spitze = boden - 4 - 3 * (n - 1);
      if (p.topping === "sprinkles") [[6, 1], [9, 1], [7, 2], [10, 2]].forEach(([x, dy], i) => b.set(x, spitze + dy, STREUSEL[i]));
      if (kirsche) {
        // the cherry sits in the top of the scoop, its stalk above it
        b.set(8, spitze - 1, STIEL);
        b.set(7, spitze, KIRSCHE.light); b.set(8, spitze, KIRSCHE.base); b.set(7, spitze + 1, KIRSCHE.base); b.set(8, spitze + 1, KIRSCHE.dark);
      }
      // drip: a drop of the bottom scoop swells at its edge, runs down the front and falls off
      if (animation === "drip" && frame > 0) {
        const tropfen = sorte(0), x = 6;
        for (let dy = frame === 3 ? 2 : 0; dy <= Math.min(frame, 2); dy++) b.set(x, boden + dy, dy === Math.min(frame, 2) ? tropfen.dark : tropfen.base);
      }
      // centre the picture
      let x0 = W, x1 = 0, ya = H, yb = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); ya = Math.min(ya, y); yb = Math.max(yb, y); }
      const mitte = new Pixels(W, H);
      mitte.blit(b, Math.floor((W - 1 - x0 - x1) / 2), Math.floor((H - 1 - ya - yb) / 2));
      return mitte;
    };
  },
});
