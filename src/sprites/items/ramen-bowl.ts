import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const NUDEL = ramp("#f0d27a"), EI = hex("#f8f4ea"), DOTTER = ramp("#f09a2a"), NORI = ramp("#2f4034");
const FLEISCH = ramp("#c98a72"), LAUCH = hex("#7cc04e"), STAEBCHEN = ramp("#c99a5e");
const BRUEHE: Record<string, string> = { shoyu: "#a8642e", miso: "#c8873e", tonkotsu: "#e6d2b0", shio: "#e2c27a" };

export const ramenBowl = defineSprite({
  id: "ramen-bowl", category: "items",
  title: { de: "Ramen-Schüssel", en: "Ramen bowl" },
  description: {
    de: "Eine Schüssel Ramen als Pixel-Symbol für Inventare, Nudelbars, Garküchen und Kochspiele: schräg von oben eine Schüssel mit Brühe und gelben Nudeln, darauf ein halbes Ei, Schweinebauch-Scheiben, ein Blatt Nori am hinteren Rand und Frühlingszwiebeln, auf Wunsch mit Essstäbchen, die schräg aus der Schüssel ragen. 16 × 16 Pixel.",
    en: "A bowl of ramen as a pixel icon for inventories, noodle bars, street kitchens and cooking games: seen from slightly above, a bowl with broth and yellow noodles, topped with half an egg, slices of pork belly, a sheet of nori at the back rim and spring onions, with chopsticks rising out of the bowl if you like. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 12, max: 14, default: 14, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Schüssel am Rand in Pixeln: 12 eine kleine Schale, 14 eine große Ramen-Schüssel, die das Bild füllt.", en: "Width of the bowl at the rim in pixels: 12 a small bowl, 14 a large ramen bowl that fills the frame." } },
    depth: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Tiefe", en: "Depth" },
      describe: { de: "Wie hoch die Wand der Schüssel unter dem Rand ist, in Pixeln: 2 eine flache Schale, 3 üblich, 4 eine tiefe Schüssel.", en: "How tall the wall of the bowl is below the rim, in pixels: 2 a shallow bowl, 3 usual, 4 a deep bowl." } },
    broth: { type: "choice", options: ["shoyu", "miso", "tonkotsu", "shio"], default: "shoyu", label: { de: "Brühe", en: "Broth" },
      labels: { shoyu: { de: "Sojasoße", en: "shoyu" }, miso: { de: "Miso", en: "miso" }, tonkotsu: { de: "Schweineknochen", en: "tonkotsu" }, shio: { de: "Salz", en: "shio" } },
      describe: { de: "Die Brühe: Sojasoße dunkelbraun und klar, Miso goldbraun, Schweineknochen (Tonkotsu) cremig weiß, Salz (Shio) hellgolden.", en: "The broth: shoyu dark brown and clear, miso golden brown, tonkotsu (pork bone) creamy white, shio (salt) pale gold." } },
    slices: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Fleischscheiben", en: "Pork slices" },
      describe: { de: "Wie viele runde Scheiben Schweinebauch vorn auf den Nudeln liegen: 0 keine (vegetarisch), 1 üblich, 2 eine große Portion.", en: "How many round slices of pork belly lie on the noodles at the front: 0 none (vegetarian), 1 usual, 2 a large serving." } },
    egg: { type: "boolean", default: true, label: { de: "Ei", en: "Egg" },
      describe: { de: "An: ein halbes gekochtes Ei mit orangem Dotter rechts auf den Nudeln. Aus: kein Ei.", en: "On: half a boiled egg with an orange yolk on the right of the noodles. Off: no egg." } },
    nori: { type: "boolean", default: true, label: { de: "Nori", en: "Nori" },
      describe: { de: "An: ein dunkelgrünes Blatt Seetang, das hinten links aus der Brühe über den Rand ragt. Aus: kein Seetang.", en: "On: a dark green sheet of seaweed standing up out of the broth at the back left, over the rim. Off: no seaweed." } },
    chopsticks: { type: "boolean", default: true, label: { de: "Essstäbchen", en: "Chopsticks" },
      describe: { de: "An: zwei Essstäbchen aus Holz, die rechts aus der Schüssel nach oben ragen. Aus: keine Stäbchen.", en: "On: two wooden chopsticks rising out of the bowl to the upper right. Off: no chopsticks." } },
    colour: { type: "color", default: "#c23a2e", label: { de: "Schüsselfarbe", en: "Bowl colour" },
      describe: { de: "Farbe der Schüssel außen: #c23a2e roter Lack, #2a2a30 schwarzer Lack, #e8e4da weißes Porzellan, #3a5f9a blaues Porzellan.", en: "Colour of the outside of the bowl: #c23a2e red lacquer, #2a2a30 black lacquer, #e8e4da white porcelain, #3a5f9a blue porcelain." } },
  },
  presets: {
    "shoyu-ramen": { label: { de: "Shoyu-Ramen", en: "Shoyu ramen" }, values: { broth: "shoyu" } },
    "tonkotsu-ramen": { label: { de: "Tonkotsu-Ramen", en: "Tonkotsu ramen" }, values: { broth: "tonkotsu", slices: 2, colour: "#2a2a30" } },
    "miso-bowl": { label: { de: "Kleine Miso-Schale", en: "Small miso bowl" }, values: { broth: "miso", width: 12, depth: 2, slices: 0, chopsticks: false, colour: "#e8e4da" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const schale = ramp(p.colour), bruehe = ramp(BRUEHE[p.broth]);
    // The rim is an ellipse seen from above at a slant; the wall hangs below its front half and narrows to the foot on row 13
    const cx = 7.5, rx = p.width / 2, ry = 4, cy = 12.6 - ry - p.depth;
    const ellipse = (x: number, y: number, mx: number, my: number, r: number, q: number) => ((x - mx) / r) ** 2 + ((y - my) / q) ** 2 <= 1;
    const scheibe = (b: Pixels, mx: number, my: number) => {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (!ellipse(x + 0.5, y + 0.5, mx, my, 1.7, 1.2)) continue;
        // pork belly: a pale core with a darker browned edge on the lower right
        b.set(x, y, x + 0.5 - mx + (y + 0.5 - my) > 0.9 ? FLEISCH.dark : x + 0.5 < mx && y + 0.5 < my ? FLEISCH.light : FLEISCH.base);
      }
    };
    return () => {
      const b = new Pixels(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const px = x + 0.5, py = y + 0.5;
        const aussen = ellipse(px, py, cx, cy, rx, ry), innen = ellipse(px, py, cx, cy, rx - 1, ry - 1);
        const t = (py - cy) / (ry + p.depth), wand = py > cy && t < 1 && Math.abs(px - cx) <= rx * Math.sqrt(1 - 0.7 * t * t);
        if (innen) {
          // noodle strands in waves, broth showing between them
          const welle = (x + 2 * y + 64) % 4;
          b.set(x, y, welle === 0 ? bruehe.base : welle === 3 ? NUDEL.light : NUDEL.base);
        } else if (aussen) {
          b.set(x, y, py < cy ? schale.dark : schale.light); // the inside of the back wall, the lit lip at the front
        } else if (wand) {
          b.set(x, y, px - cx > 0.4 * rx || py > cy + ry + p.depth - 1.5 ? schale.dark : schale.base);
        }
      }
      for (let x = Math.round(cx - rx / 2 + 1); x <= Math.round(cx + rx / 2 - 1); x++) b.set(x, 13, schale.deep);
      // the broth pools along the back edge of the noodles
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (ellipse(x + 0.5, y + 0.5, cx, cy, rx - 1, ry - 1) && !ellipse(x + 0.5, y - 0.5, cx, cy, rx - 1, ry - 1)) b.set(x, y, bruehe.dark);
      }
      if (p.chopsticks) {
        // two sticks rising to the upper right, the near one lighter
        for (const [x0, y0, x1, y1, ton] of [[9, cy, 12, 1, STAEBCHEN.light], [11, cy, 14, 1, STAEBCHEN.dark]] as const) {
          const n = 24;
          for (let i = 0; i <= n; i++) b.set(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), ton);
        }
      }
      if (p.nori) {
        const x0 = Math.round(cx - rx + 2), top = Math.max(1, Math.round(cy - ry - 1));
        for (let y = top; y <= Math.round(cy + 0.5); y++) for (let x = x0; x < x0 + 3; x++) b.set(x, y, x === x0 ? NORI.light : x === x0 + 2 ? NORI.dark : NORI.base);
      }
      if (p.slices > 0) scheibe(b, cx - 1.2, cy + 1.4);
      if (p.slices > 1) scheibe(b, cx - 3.6, cy + 0.6);
      if (p.egg) {
        const mx = cx + rx * 0.42, my = cy + 0.9;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          if (!ellipse(x + 0.5, y + 0.5, mx, my, 1.9, 1.4)) continue;
          b.set(x, y, Math.abs(x + 0.5 - mx) < 1 && Math.abs(y + 0.5 - my) < 0.8 ? (x + 0.5 < mx ? DOTTER.light : DOTTER.base) : EI);
        }
      }
      for (const [dx, dy] of [[0.5, -2], [2.5, -1.5], [-0.5, 0.5], [1.5, 2.5]]) b.set(Math.floor(cx + dx), Math.floor(cy + dy), LAUCH);
      return b;
    };
  },
});
