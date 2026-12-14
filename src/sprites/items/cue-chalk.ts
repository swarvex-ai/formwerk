import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const cueChalk = defineSprite({
  id: "cue-chalk", category: "items",
  title: { de: "Billardkreide", en: "Cue chalk" },
  description: {
    de: "Ein Würfel Billardkreide als Pixel-Symbol für Inventare, Billardzimmer, Kneipen und Spielhallen: oben die blanke Kreide mit einer Mulde, wo der Queue sie abgerieben hat, an den Seiten auf Wunsch eine Papierhülle mit Streifen. 16 × 16 Pixel.",
    en: "A cube of cue chalk as a pixel icon for inventories, billiard rooms, pubs and arcades: the bare chalk on top with a hollow where the cue tip has worn it, and a paper wrapper with a band around the sides if you like. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 5, max: 9, default: 7, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Vorderseite in Pixeln: 5 ein kleiner Würfel, 7 üblich, 9 ein großer.", en: "Width of the front in pixels: 5 a small cube, 7 usual, 9 a big one." } },
    height: { type: "integer", min: 4, max: 9, default: 6, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe der Vorderseite in Pixeln: 4 ein flaches, fast aufgebrauchtes Stück, 6 üblich, 9 ein hoher Block.", en: "Height of the front in pixels: 4 a flat piece that is nearly used up, 6 usual, 9 a tall block." } },
    wear: { type: "choice", options: ["new", "used", "worn"], default: "used", label: { de: "Abnutzung", en: "Wear" },
      labels: { new: { de: "neu", en: "new" }, used: { de: "benutzt", en: "used" }, worn: { de: "abgenutzt", en: "worn" } },
      describe: { de: "Wie weit die Kreide oben abgerieben ist: neu mit glatter Oberseite, benutzt mit einer flachen Mulde, abgenutzt mit einer tiefen Mulde bis an die Vorderkante.", en: "How far the chalk is worn on top: new with a flat top, used with a shallow hollow, worn with a deep hollow out to the front edge." } },
    wrapper: { type: "boolean", default: true, label: { de: "Papierhülle", en: "Wrapper" },
      describe: { de: "An: die Seiten in einer Papierhülle mit einem Streifen in der Kreidefarbe, wie im Laden. Aus: ein blanker Kreidewürfel.", en: "On: the sides in a paper wrapper with a band in the chalk colour, as sold. Off: a bare cube of chalk." } },
    colour: { type: "color", default: "#2f6cc4", label: { de: "Kreide", en: "Chalk" },
      describe: { de: "Farbe der Kreide: #2f6cc4 blau wie üblich, #3a9a5a grün, #c43a3a rot, #e0e0d8 weiß.", en: "Colour of the chalk: #2f6cc4 blue as usual, #3a9a5a green, #c43a3a red, #e0e0d8 white." } },
    paper: { type: "color", default: "#e8e2cc", label: { de: "Papier", en: "Paper" },
      describe: { de: "Farbe der Papierhülle: #e8e2cc cremeweiß, #d8b040 gold, #30303a schwarz.", en: "Colour of the paper wrapper: #e8e2cc cream, #d8b040 gold, #30303a black." } },
  },
  presets: {
    "new-cube": { label: { de: "Neuer Würfel", en: "New cube" }, values: { wear: "new", height: 7 } },
    "pub-chalk": { label: { de: "Kneipenkreide", en: "Pub chalk" }, values: { wear: "worn", height: 4, wrapper: false } },
    "green-chalk": { label: { de: "Grüne Kreide", en: "Green chalk" }, values: { colour: "#3a9a5a", paper: "#d8b040" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const kreide = ramp(p.colour), papier = p.wrapper ? ramp(p.paper) : kreide;
    const a = p.size, h = p.height, d = a >= 6 ? 4 : 3;
    // Seen from the front, above and the right: the top as a slanted strip of d rows, each one pixel further right
    const x0 = Math.floor((W - a - d) / 2), y0 = Math.floor((H - h - d) / 2), y1 = y0 + d;
    // The band on the wrapper: two rows across the middle of the sides
    const band = (j: number) => p.wrapper && h >= 5 && (j === Math.floor(h / 2) - 1 || j === Math.floor(h / 2));
    // The hollow on top: an ellipse in the middle of the top, deeper and wider when worn
    const tief = p.wear === "worn", hw = p.wear === "new" ? 0 : (a - 2) / 2 - (tief ? 0 : 1), hv = tief ? d / 2 : (d - 1) / 2;
    const mulde = (x: number, r: number) => {
      if (!hw) return false;
      const u = (x - (x0 + d - r + (a - 1) / 2)) / hw, v = (r - (d - 1) / 2 - (tief ? 0.5 : 0)) / hv;
      return u * u + v * v < 1;
    };
    return () => {
      const b = new Pixels(W, H);
      // The right side, darker, each column one row higher
      for (let k = 1; k <= d; k++) for (let j = 1; j < h; j++) b.set(x0 + a - 1 + k, y1 - k + j, band(j) ? kreide.dark : papier.dark);
      // The front
      for (let j = 0; j < h; j++) for (let i = 0; i < a; i++) b.set(x0 + i, y1 + j, band(j) ? kreide.base : papier.base);
      // The top, bare chalk: light, the hollow in it shadowed where its wall faces away from the light
      for (let r = 0; r < d; r++) for (let i = 0; i < a; i++) {
        const x = x0 + d - r + i, y = y0 + r;
        b.set(x, y, !mulde(x, r) ? kreide.light : !mulde(x - 1, r - 1) || !mulde(x, r - 1) ? kreide.dark : kreide.base);
      }
      // A worn hollow breaks through the front edge: the first row of the front dips with it
      if (tief) for (let i = 0; i < a; i++) if (mulde(x0 + i, d)) b.set(x0 + i, y1, kreide.base);
      return b;
    };
  },
});
