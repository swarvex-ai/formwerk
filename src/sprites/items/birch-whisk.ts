import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const LAUB: Record<string, string> = { fresh: "#5f9e3a", dried: "#8f8a3e", autumn: "#d2a032" };
const ZWEIG = ramp("#7a5034");

export const birchWhisk = defineSprite({
  id: "birch-whisk", category: "items",
  title: { de: "Birkenquast", en: "Birch whisk" },
  description: {
    de: "Ein Birkenquast als Pixel-Symbol für Saunen, Badehäuser, Kräuterläden und Inventare: ein dichter Busch grüner Birkenblätter, unten zu einem Griff aus kahlen Zweigen zusammengebunden. Frisch, getrocknet oder herbstlich gelb, rund oder als breiter Fächer. 16 × 16 Pixel.",
    en: "A birch whisk as a pixel icon for saunas, bath houses, herb shops and inventories: a dense bush of green birch leaves, tied together at the bottom into a handle of bare twigs. Fresh, dried or autumn yellow, round or as a wide fan. 16 × 16 pixels.",
  },
  params: {
    spread: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Breite", en: "Spread" },
      describe: { de: "Halbe Breite des Blätterbuschs in Pixeln: 4 ein schmaler Quast, 5 üblich, 6 ein großer, buschiger Quast.", en: "Half the width of the leafy bush in pixels: 4 a slim whisk, 5 usual, 6 a large, bushy whisk." } },
    handle: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Griff", en: "Handle" },
      describe: { de: "Wie lang der Griff aus kahlen Zweigen unter dem Band ist, in Pixeln: 2 kurz, 3 üblich, 4 ein langer Griff.", en: "How long the handle of bare twigs below the binding is, in pixels: 2 short, 3 usual, 4 a long handle." } },
    shape: { type: "choice", options: ["round", "fan"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "rund", en: "round" }, fan: { de: "Fächer", en: "fan" } },
      describe: { de: "Die Form des Buschs: rund wie ein Ei, am breitesten in der Mitte, oder als Fächer, oben breit und gerade abgeschnitten.", en: "The shape of the bush: round like an egg, widest in the middle, or a fan, wide and cut straight at the top." } },
    leaves: { type: "choice", options: ["fresh", "dried", "autumn"], default: "fresh", label: { de: "Blätter", en: "Leaves" },
      labels: { fresh: { de: "frisch", en: "fresh" }, dried: { de: "getrocknet", en: "dried" }, autumn: { de: "Herbstlaub", en: "autumn" } },
      describe: { de: "Die Blätter: frisch im Sommer gebunden sattgrün, getrocknet für den Winter olivgrün, im Herbst gelb.", en: "The leaves: fresh, tied in summer, rich green; dried for the winter, olive green; in autumn, yellow." } },
    binding: { type: "color", default: "#d8c8a0", label: { de: "Band", en: "Binding" },
      describe: { de: "Farbe des Bands um den Griff: #d8c8a0 Bindfaden, #7a5034 ein Zweig, #c23a2e rotes Band, #3a5f9a blaues Band.", en: "Colour of the binding round the handle: #d8c8a0 twine, #7a5034 a twig, #c23a2e red ribbon, #3a5f9a blue ribbon." } },
  },
  presets: {
    "summer-whisk": { label: { de: "Frischer Quast", en: "Summer whisk" }, values: { leaves: "fresh" } },
    "winter-whisk": { label: { de: "Getrockneter Quast", en: "Winter whisk" }, values: { leaves: "dried", spread: 4, binding: "#7a5034" } },
    "fan-whisk": { label: { de: "Fächerquast", en: "Fan whisk" }, values: { shape: "fan", spread: 6, handle: 2, binding: "#c23a2e" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const laub = ramp(LAUB[p.leaves]), band = ramp(p.binding);
    // drawn on exact diagonals: c = x − y runs along the whisk from the handle end (bottom left) to the tip (top right),
    // a = x + y − 15 across it; the frame inside its empty ring is the diamond |a| + |c| <= 13
    const ende = -11, hals = ende + 2 * p.handle, unten = hals + 2, breit = 1.1 * p.spread;
    const form = (t: number) => p.shape === "fan"
      ? (0.25 + 0.75 * t) * Math.min(1, Math.sqrt(Math.max(0, 1 - t) / 0.15))
      : Math.sin(Math.PI * Math.min(1, t) ** 1.36) ** 0.6;
    const halb = (c: number, oben: number) => Math.max(2, breit * form((c - unten) / (oben - unten)));
    // the longest bush that still fits the frame
    let spitze = 12.5;
    const passt = (o: number) => { for (let c = unten; c <= o; c += 0.25) if (Math.abs(c) + halb(c, o) > 12.9) return false; return true; };
    while (!passt(spitze)) spitze -= 0.25;
    return () => {
      const b = new Pixels(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const c = x - y, a = x + y - 15;
        // the handle: twigs along the axis, lit on the upper left, then the binding across it
        if (c >= ende && c < hals && Math.abs(a) <= 2) b.set(x, y, a < 0 ? ZWEIG.light : a === 0 ? ZWEIG.base : ZWEIG.dark);
        if (c >= hals && c < unten && Math.abs(a) <= 3) b.set(x, y, a < 0 ? band.light : a === 0 ? band.base : band.dark);
        if (c >= unten && c <= spitze) {
          const hw = halb(c, spitze);
          if (Math.abs(a) > hw) continue;
          // leaves of four pixels along the axis in rows of three across, offset from row to row
          const i = (((c + 2 * Math.floor((a + 30) / 3)) % 4) + 4) % 4;
          if (Math.abs(a) > hw - 1.5 && i === 0) continue; // leaf tips make a serrated edge
          const rechts = a > 1;
          const ton = i === 1 ? (rechts ? "base" : "light") : i === 3 ? ((a + 30) % 3 === 2 ? "deep" : "dark") : rechts ? "dark" : "base";
          b.set(x, y, laub[ton]);
        }
      }
      return b;
    };
  },
});
