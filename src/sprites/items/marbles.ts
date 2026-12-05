import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLANZ = hex("#ffffff");

export const marbles = defineSprite({
  id: "marbles", category: "items",
  title: { de: "Murmeln", en: "Marbles" },
  description: {
    de: "Glasmurmeln als Pixel-Symbol für Inventare, Spielplätze, Kinderzimmer und Sammelspiele: ein kleines Häufchen Murmeln in zwei Farben, einfarbig oder mit Katzenauge, wahlweise vor einem Stoffbeutel mit Zugband. Anzahl, Größe und Farben sind wählbar. 16 × 16 Pixel.",
    en: "Glass marbles as a pixel icon for inventories, playgrounds, children's rooms and collecting games: a small pile of marbles in two colours, plain or with a cat's eye, if wanted in front of a cloth pouch with a drawstring. Number, size and colours can be set. 16 × 16 pixels.",
  },
  params: {
    count: { type: "integer", min: 1, max: 6, default: 4, label: { de: "Anzahl", en: "Count" },
      describe: { de: "Wie viele Murmeln es sind: 1 eine einzelne Murmel, 2 nebeneinander, 3 ein kleines Dreieck, 4 bis 6 ein Haufen in Stufen.", en: "How many marbles there are: 1 a single marble, 2 side by side, 3 a small triangle, 4 to 6 a pile in tiers." } },
    size: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Größe", en: "Size" },
      describe: { de: "Durchmesser einer Murmel in Pixeln: 4 kleine Murmeln, 5 üblich, 6 große Klicker; große Murmeln liegen enger übereinander.", en: "Diameter of one marble in pixels: 4 small marbles, 5 usual, 6 big shooters; big marbles overlap more." } },
    pattern: { type: "choice", options: ["cats-eye", "plain"], default: "cats-eye", label: { de: "Muster", en: "Pattern" },
      labels: { "cats-eye": { de: "Katzenauge", en: "cat's eye" }, plain: { de: "einfarbig", en: "plain" } },
      describe: { de: "Katzenauge mit einem schrägen Farbstreifen im Glas, oder einfarbiges Glas mit Glanzpunkt.", en: "A cat's eye with a slanted coloured streak in the glass, or plain glass with a glint." } },
    pouch: { type: "boolean", default: false, label: { de: "Beutel", en: "Pouch" },
      describe: { de: "Ein Stoffbeutel mit Zugband steht links hinter den Murmeln, als wären sie herausgerollt; davor liegen höchstens drei Murmeln.", en: "A cloth pouch with a drawstring stands on the left behind the marbles, as if they had rolled out; at most three marbles lie in front of it." } },
    colour: { type: "color", default: "#3f78e0", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe jeder zweiten Murmel: #3f78e0 blau, #2fb36a grün, #e0405e rot, #f0b429 gelb.", en: "Colour of every other marble: #3f78e0 blue, #2fb36a green, #e0405e red, #f0b429 yellow." } },
    second: { type: "color", default: "#e0405e", label: { de: "Zweite Farbe", en: "Second colour" },
      describe: { de: "Farbe der übrigen Murmeln und des Streifens im Katzenauge: #e0405e rot, #f0b429 gelb, #9a5ad8 violett.", en: "Colour of the other marbles and of the cat's eye streak: #e0405e red, #f0b429 yellow, #9a5ad8 violet." } },
    cloth: { type: "color", default: "#8a5a3a", label: { de: "Stoff", en: "Cloth" },
      describe: { de: "Farbe des Beutels: #8a5a3a braunes Leder, #c8b48a Leinen, #2f4f7a blauer Samt.", en: "Colour of the pouch: #8a5a3a brown leather, #c8b48a linen, #2f4f7a blue velvet." } },
  },
  presets: {
    "cats-eyes": { label: { de: "Katzenaugen", en: "Cat's eyes" }, values: { count: 5, pattern: "cats-eye", colour: "#3f78e0", second: "#f0b429" } },
    shooter: { label: { de: "Großer Klicker", en: "Shooter" }, values: { count: 1, size: 6, pattern: "cats-eye", colour: "#2fb36a", second: "#f0b429" } },
    pouch: { label: { de: "Murmelbeutel", en: "Marble pouch" }, values: { count: 3, size: 4, pouch: true, pattern: "plain" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const a = ramp(p.colour), z = ramp(p.second), stoff = ramp(p.cloth), d = p.size;
    const r = d / 2, rand = d === 4 ? 1.2 : 1.05;
    const drin = (i: number, j: number, grenze: number) => { const dx = (i + 0.5 - r) / r, dy = (j + 0.5 - r) / r; return dx * dx + dy * dy <= grenze; };
    // One marble with its top-left at (x, y): a disc with cut corners, light top left, dark rim bottom right, a glint
    const murmel = (b: Pixels, x: number, y: number, c: Ramp, streif: Ramp) => {
      // Where it lies over a marble behind it, a deep ring one pixel outside its edge keeps the two apart
      for (let j = -1; j <= d; j++) for (let i = -1; i <= d; i++)
        if (!drin(i, j, rand) && drin(i, j, rand * 1.9) && b.alpha(x + i, y + j)) b.set(x + i, y + j, c.deep);
      for (let j = 0; j < d; j++) for (let i = 0; i < d; i++) {
        if (!drin(i, j, rand)) continue;
        const dx = (i + 0.5 - r) / r, dy = (j + 0.5 - r) / r, q = dx * dx + dy * dy, seite = dx * 0.6 + dy * 0.8;
        b.set(x + i, y + j, q > 0.5 && seite > 0.25 ? c.dark : seite < -0.5 ? c.light : c.base);
      }
      // The cat's eye: a short slanted streak in the middle of the glass, in the other colour
      if (p.pattern === "cats-eye") {
        const m = Math.floor((d - 1) / 2);
        b.set(x + m, y + d - 1 - m, streif.base);
        b.set(x + m + 1, y + d - 2 - m, streif.light);
        if (d === 6) b.set(x + m + 2, y + d - 3 - m, streif.base);
      }
      b.set(x + 1, y + 1, GLANZ);
    };
    return () => {
      const b = new Pixels(W, H);
      // Tiers from the bottom: up to 3, then 2 in the gaps, then 1; marbles overlap when three would not fit in 14 pixels
      const schritt = Math.min(d, (14 - d) / 2), hoch = Math.min(d - 1, Math.floor((14 - d) / 2));
      const plaetze: [number, number][] = [];
      [3, 2, 1].forEach((n, k) => { for (let i = 0; i < n; i++) plaetze.push([i * schritt + (k * schritt) / 2, k]); });
      // With the pouch at most three lie in front of it; the rest are still inside
      const n = p.pouch ? Math.min(3, p.count) : p.count;
      const liste: [number, number][] = n === 1 ? [[0, 0]] : n === 2 ? [[0, 0], [schritt, 0]]
        : n === 3 ? [[0, 0], [schritt, 0], [schritt / 2, 1]] : plaetze.slice(0, n);
      const breit = liste.reduce((m, [px]) => Math.max(m, px), 0) + d, stufen = liste.reduce((m, [, k]) => Math.max(m, k), 0);
      const hoehe = d + stufen * hoch;
      // Without a pouch the pile is centred; with one it lies at the bottom right, in front of the pouch
      const x0 = p.pouch ? 15 - breit : 1 + (14 - breit) / 2;
      const boden = p.pouch ? 14 : Math.floor(1 + (14 + hoehe) / 2) - 1;
      if (p.pouch) {
        // The pouch: a round bag on the left, gathered at the neck under a drawstring, with a frilled top
        const cx = 5, oben = 3;
        for (let y = oben + 3; y <= 14; y++) {
          const t = (y - oben - 3) / (14 - oben - 3), hw = Math.round(2 + 2 * Math.sin(Math.min(1, 0.25 + t) * Math.PI * 0.75)) - (y === 14 ? 1 : 0);
          for (let x = cx - hw; x < cx + hw; x++) b.set(x, y, x === cx - hw || (x === cx - hw + 1 && y < 10) ? stoff.light : x === cx + hw - 1 || y === 14 ? stoff.dark : stoff.base);
        }
        b.rect(cx - 2, oben + 1, 4, 1, stoff.base);
        b.set(cx - 2, oben + 1, stoff.light);
        b.set(cx - 2, oben, stoff.light);
        b.set(cx, oben, stoff.base);
        b.set(cx + 1, oben, stoff.dark);
        b.rect(cx - 2, oben + 2, 4, 1, z.dark);
        b.set(cx + 2, oben + 3, z.base);
        b.set(cx + 3, oben + 4, z.base);
      }
      // Back tiers first, so the front marbles lie over them
      for (let k = stufen; k >= 0; k--) liste.forEach(([px, kk], i) => {
        if (kk !== k) return;
        const erste = (i + kk) % 2 === 0;
        murmel(b, Math.round(x0 + px), boden - d + 1 - kk * hoch, erste ? a : z, erste ? z : a);
      });
      return b;
    };
  },
});
