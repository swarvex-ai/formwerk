import { hex, Pixels, ramp } from "../../core/pixels";
import { rng } from "../../core/rng";
import { defineSprite } from "../define";

const W = 16, H = 16;
const HOLZ = ramp("#6b4630"), DAMPF = ramp("#d8dce4"), EIWEISS = hex("#f4f1e8"), DOTTER = hex("#f2b31c");

export const cookware = defineSprite({
  id: "cookware", category: "items",
  title: { de: "Kochgeschirr", en: "Cookware" },
  description: {
    de: "Eine Pfanne, ein Stieltopf oder ein Suppentopf als Pixel-Symbol für Küchen, Lager, Kochspiele und Inventar: Größe, Deckel, Inhalt und Metall frei wählbar; im Köcheln steigt Dampf auf, Blasen platzen, das Ei brutzelt oder der Deckel klappert. 16 × 16 Pixel.",
    en: "A frying pan, a saucepan or a stockpot as a pixel icon for kitchens, camps, cooking games and inventories: size, lid, contents and metal as you like; simmering, steam rises, bubbles pop, the egg sizzles or the lid rattles. 16 × 16 pixels.",
  },
  params: {
    kind: { type: "choice", options: ["pan", "saucepan", "stockpot"], default: "saucepan", label: { de: "Art", en: "Kind" },
      labels: { pan: { de: "Pfanne", en: "frying pan" }, saucepan: { de: "Stieltopf", en: "saucepan" }, stockpot: { de: "Suppentopf", en: "stockpot" } },
      describe: { de: "Welches Geschirr: eine flache Pfanne mit langem Holzstiel, ein Stieltopf (3 Pixel hoch) mit Stiel, oder ein hoher Suppentopf (5 Pixel) mit zwei Henkeln.", en: "Which piece: a flat frying pan with a long wooden handle, a saucepan (3 pixels tall) with a handle, or a tall stockpot (5 pixels) with two loop handles." } },
    size: { type: "integer", min: 7, max: 11, default: 9, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Geschirrs in Pixeln ohne Stiel und Henkel: 7 ein kleiner Topf, 9 üblich, 11 ein großer, der fast das ganze Bild füllt.", en: "Width of the piece in pixels, without handle or loops: 7 a small pot, 9 usual, 11 a large one that nearly fills the frame." } },
    lid: { type: "boolean", default: false, label: { de: "Deckel", en: "Lid" },
      describe: { de: "An: ein gewölbter Deckel mit Knauf deckt den Inhalt zu; im Köcheln hebt er sich und Dampf zischt seitlich heraus. Aus: offen, man sieht den Inhalt.", en: "On: a domed lid with a knob covers the contents; simmering, it lifts and steam hisses out at the side. Off: open, the contents show." } },
    contents: { type: "choice", options: ["empty", "stew", "egg"], default: "stew", label: { de: "Inhalt", en: "Contents" },
      labels: { empty: { de: "leer", en: "empty" }, stew: { de: "Eintopf", en: "stew" }, egg: { de: "Spiegelei", en: "fried egg" } },
      describe: { de: "Was darin ist: leer (man sieht den dunklen Boden), Eintopf oder Suppe in der Farbe darunter, oder ein Spiegelei.", en: "What is inside: empty (the dark bottom shows), stew or soup in the colour below, or a fried egg." } },
    metal: { type: "color", default: "#8e949e", label: { de: "Metall", en: "Metal" },
      describe: { de: "Farbe des Metalls: Stahl #8e949e, Kupfer #c27a4a, Gusseisen #4a4c52, rote Emaille #b8433a.", en: "Colour of the metal: steel #8e949e, copper #c27a4a, cast iron #4a4c52, red enamel #b8433a." } },
    food: { type: "color", default: "#a8552e", label: { de: "Speise", en: "Food" },
      describe: { de: "Farbe des Eintopfs: Braun #a8552e für Gulasch, Orange #e08a2c für Kürbissuppe, Grün #6f9a3a für Erbsensuppe.", en: "Colour of the stew: brown #a8552e for goulash, orange #e08a2c for pumpkin soup, green #6f9a3a for pea soup." } },
  },
  presets: {
    "fried-egg": { label: { de: "Spiegelei", en: "Fried egg" }, values: { kind: "pan", size: 9, contents: "egg", metal: "#4a4c52" } },
    "soup-pot": { label: { de: "Suppentopf", en: "Soup pot" }, values: { kind: "stockpot", size: 10, food: "#e08a2c" } },
    "copper-pan": { label: { de: "Kupfertopf", en: "Copper pan" }, values: { kind: "saucepan", lid: true, metal: "#c27a4a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "simmer", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p, seed) {
    const blech = ramp(p.metal), speise = ramp(p.food);
    const stiel = p.kind !== "stockpot", hoehe = p.kind === "pan" ? 2 : p.kind === "saucepan" ? 3 : 5, tief = p.kind === "pan" ? 3 : 2;
    // left and right column of the body; pans and saucepans sit left so the handle fits on the right
    const l = stiel ? 1 + ((11 - p.size) >> 1) : 8 - (p.size >> 1) - (p.size & 1), r = l + p.size - 1;
    const boden = 14, rand = boden - hoehe - tief - 1, vorn = rand + tief + 1; // rand: back rim, then the rows inside, then the front rim
    const r1 = rng(seed);
    const blasen = [0, 1, 2, 3].map(() => ({ x: l + 2 + Math.floor(r1() * (p.size - 4)), y: rand + 1 + Math.floor(r1() * tief) }));
    return (animation, _d, f) => {
      const b = new Pixels(W, H), kocht = animation === "simmer";
      // the body: light down the left, dark down the right, a deep bottom row; the pan flares out to its rim
      for (let y = vorn + 1; y <= boden; y++) {
        const ein = p.kind === "pan" && y === boden ? 1 : 0;
        for (let x = l + ein; x <= r - ein; x++)
          b.set(x, y, y === boden ? blech.deep : x === l + ein ? blech.light : x === r - ein ? blech.dark : blech.base);
      }
      // the handle: wood from the rim to the right edge for pans and saucepans, two loops for the stockpot
      if (stiel) { for (let x = r + 1; x <= 14; x++) b.set(x, rand + 2 - (x > r + 2 ? 1 : 0), x === r + 1 ? blech.dark : HOLZ.base); b.set(14, rand + 1, HOLZ.dark); }
      else for (const x of [l - 1, r + 1]) { b.set(x, rand + 4, blech.dark); b.set(x, rand + 5, blech.dark); }
      // the opening: back rim, the rows inside (three in a pan, two otherwise), front rim
      for (let x = l + 1; x <= r - 1; x++) b.set(x, rand, blech.light);
      for (let y = rand + 1; y < vorn; y++) { b.set(l, y, blech.light); b.set(r, y, blech.dark); }
      for (let x = l; x <= r; x++) b.set(x, vorn, blech.base);
      for (let y = rand + 1; y < vorn; y++) for (let x = l + 1; x <= r - 1; x++)
        b.set(x, y, p.contents === "stew" ? (y === rand + 1 ? speise.base : speise.dark) : y === rand + 1 ? blech.deep : blech.dark);
      if (p.contents === "egg") {
        // one fried egg: a white that fills the middle of the pan, the yolk a little left of centre
        const ex = l + 2, ew = p.size - 4;
        for (let y = rand + 1; y < vorn; y++) for (let x = ex + (y === rand + 1 ? 1 : 0); x < ex + ew - (y === vorn - 1 ? 1 : 0); x++) b.set(x, y, EIWEISS);
        const gx = ex + Math.max(1, (ew >> 1) - 1); b.rect(gx, rand + 1 + (tief > 2 ? 1 : 0), 2, 1, DOTTER);
      }
      // the lid: a dome over the opening with a knob; it lifts by a row in frames 1 and 3 of the simmer
      const hebt = kocht && f % 2 === 1 && p.lid ? 1 : 0;
      if (p.lid) {
        const y0 = rand - hebt;
        for (let x = l + 1; x <= r - 1; x++) for (let y = rand + 1; y < vorn; y++) b.set(x, y, hebt ? blech.deep : blech.dark);
        for (let x = l; x <= r; x++) b.set(x, y0 + 1, x === l ? blech.light : x === r ? blech.dark : blech.base);
        for (let x = l + 1; x <= r - 1; x++) b.set(x, y0, blech.light);
        for (let x = l + 2; x <= r - 2; x++) b.set(x, y0 - 1, x === l + 2 ? blech.light : blech.base);
        const mx = (l + r) >> 1; b.set(mx, y0 - 2, blech.deep); b.set(mx + 1, y0 - 2, blech.deep);
      }
      if (!kocht) return b;
      if (p.lid) {
        // steam hisses out under the lifted lid and rises beside it, on the left and, without a handle there, on the right
        if (hebt) for (const x of stiel ? [l - 1] : [l - 1, r + 1]) if (x >= 1 && x <= 14) { b.set(x, rand, DAMPF.base); b.set(x, rand - 1, DAMPF.light); }
        return b;
      }
      // open: a bubble pops in the stew, the egg spits fat, and two wisps of steam rise and sway
      if (p.contents === "stew") b.set(blasen[f].x, blasen[f].y, speise.light);
      if (p.contents === "egg") b.set(f % 2 ? r - 1 : l + 1, rand - 1 - (f >> 1), EIWEISS);
      // each wisp: four pixels, the upper two swaying to one side, lifted every other frame; two wisps sway together and
      // stay four columns apart, a small piece has one in the middle
      const wisps = p.size >= 9 ? [l + 2, r - 2] : [(l + r) >> 1];
      for (const [i, wx] of wisps.entries()) {
        const g = (f + i) % 4, unten = rand - 1 - (g % 2), d = f < 2 ? 1 : -1;
        for (let k = 0; k < 4; k++) {
          const y = unten - k, x = wx + (k >= 2 ? d : 0);
          if (y >= 1) b.set(x, y, k < 2 ? DAMPF.base : DAMPF.light);
        }
      }
      return b;
    };
  },
});
