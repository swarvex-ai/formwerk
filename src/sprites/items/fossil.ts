import { Pixels, ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const fossil = defineSprite({
  id: "fossil", category: "items",
  title: { de: "Fossil", en: "Fossil" },
  description: {
    de: "Ein Fossil als Pixel-Symbol für Museen, Ausgrabungen, Sammlungen, Lernspiele und Inventare: ein Ammonit, ein spiralig eingerolltes Gehäuse, oder ein Trilobit mit Kopfschild, Rumpfgliedern und Schwanzschild, lose oder in einer Gesteinsplatte. 16 × 16 Pixel.",
    en: "A fossil as a pixel icon for museums, digs, collections, learning games and inventories: an ammonite, a shell coiled in a spiral, or a trilobite with a head shield, body segments and a tail shield, loose or set in a slab of rock. 16 × 16 pixels.",
  },
  params: {
    kind: { type: "choice", options: ["ammonite", "trilobite"], default: "ammonite", label: { de: "Art", en: "Kind" },
      labels: { ammonite: { de: "Ammonit", en: "ammonite" }, trilobite: { de: "Trilobit", en: "trilobite" } },
      describe: { de: "Welches Fossil: ein Ammonit, ein spiralig eingerolltes Gehäuse, oder ein Trilobit, ein längliches Gliedertier mit drei Längsstreifen.", en: "Which fossil: an ammonite, a shell coiled in a spiral, or a trilobite, an oblong segmented animal with three lengthwise lobes." } },
    size: { type: "integer", min: 10, max: 14, default: 13, label: { de: "Größe", en: "Size" },
      describe: { de: "Größe des Fossils in Pixeln: 10 klein, 13 üblich, 14 füllt das Bild. In einer Platte bleibt es höchstens 11 groß, damit Stein darum bleibt.", en: "Size of the fossil in pixels: 10 small, 13 usual, 14 fills the picture. In a slab it stays at most 11, so that rock shows around it." } },
    whorls: { type: "integer", min: 1, max: 2, default: 2, label: { de: "Windungen", en: "Whorls" },
      describe: { de: "Wie viele Windungen der Ammonit innen zeigt: 1 eine weite Windung um die Mitte, 2 eng eingerollt. Ein kleiner Ammonit unter 13 Pixeln zeigt nur eine. Ohne Wirkung beim Trilobiten.", en: "How many whorls the ammonite shows inside: 1 one wide whorl round the centre, 2 tightly coiled. A small ammonite under 13 pixels shows only one. No effect on a trilobite." } },
    segments: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Glieder", en: "Segments" },
      describe: { de: "Wie viele Rumpfglieder der Trilobit zwischen Kopf- und Schwanzschild hat: 3 kurz und gedrungen, 4 üblich, 5 lang; ein kleiner Trilobit bekommt so viele, wie Platz haben (bei Größe 10 und 11 drei, bei 12 und 13 vier). Ohne Wirkung beim Ammoniten.", en: "How many body segments the trilobite has between head and tail shield: 3 short and stocky, 4 usual, 5 long; a small trilobite gets as many as fit (three at size 10 and 11, four at 12 and 13). No effect on an ammonite." } },
    slab: { type: "boolean", default: false, label: { de: "Gesteinsplatte", en: "Slab" },
      describe: { de: "An: das Fossil liegt eingebettet in einer unregelmäßigen Steinplatte mit dunklem Rand um den Abdruck. Aus: lose.", en: "On: the fossil sits embedded in an irregular slab of rock with a dark rim round the imprint. Off: loose." } },
    colour: { type: "color", default: "#c8a070", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Fossils: #c8a070 sandbraun, #d4b040 goldener Pyrit, #8a8a92 grauer Schiefer.", en: "Colour of the fossil: #c8a070 sandy brown, #d4b040 golden pyrite, #8a8a92 grey shale." } },
    stone: { type: "color", default: "#8c8a80", label: { de: "Stein", en: "Stone" },
      describe: { de: "Farbe der Gesteinsplatte: #8c8a80 grauer Kalkstein, #b09a78 Sandstein, #5a5a62 dunkler Schiefer; ohne Wirkung ohne Platte.", en: "Colour of the slab: #8c8a80 grey limestone, #b09a78 sandstone, #5a5a62 dark shale; no effect without a slab." } },
  },
  presets: {
    trilobite: { label: { de: "Trilobit", en: "Trilobite" }, values: { kind: "trilobite", size: 14, segments: 5, colour: "#8a8a92" } },
    pyrite: { label: { de: "Pyrit-Ammonit", en: "Pyrite ammonite" }, values: { size: 14, whorls: 1, colour: "#d4b040" } },
    "slab-find": { label: { de: "Fund in der Platte", en: "Find in a slab" }, values: { kind: "trilobite", slab: true, stone: "#5a5a62", colour: "#d8c8a8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const ton = ramp(p.colour), stein = ramp(p.stone);
    const S = p.slab ? Math.min(p.size as number, 11) : (p.size as number);
    // the fossil's pixels as tones; the slab is drawn behind them afterwards
    const fossil = new Map<string, RGBA>();
    const setz = (x: number, y: number, c: RGBA) => fossil.set(`${x},${y}`, c);
    if (p.kind === "ammonite") {
      // an Archimedean spiral: the groove between the whorls runs s pixels further out each turn, sampled finely so
      // that it is one unbroken line; the outer edge is the groove one whorl further out, so it steps in at the
      // aperture on the left
      // as many whorls as fit with the turns at least 1.85 pixels apart
      const R = S / 2, w = Math.max(1, Math.min(p.whorls as number, Math.floor((R - 0.4) / 1.85) - 1)), s = (R - 0.4) / (w + 1);
      const rand = (a: number) => 0.4 + (s * (a / (2 * Math.PI) + w)) + 0.5;
      const rille = new Set<string>();
      for (let a = 0; a <= w * 2 * Math.PI; a += 0.004) {
        const r = 0.4 + (s * a) / (2 * Math.PI);
        rille.add(`${Math.floor(8 - r * Math.cos(a))},${Math.floor(8 - r * Math.sin(a))}`);
      }
      const winkel = (x: number, y: number) => (Math.atan2(-(y + 0.5 - 8), -(x + 0.5 - 8)) + 2 * Math.PI) % (2 * Math.PI);
      const schale = (x: number, y: number) => Math.hypot(x + 0.5 - 8, y + 0.5 - 8) <= rand(winkel(x, y));
      const drin = (x: number, y: number) => schale(x, y) && !rille.has(`${x},${y}`);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (!schale(x, y)) continue;
        // each whorl a tube lit from the top left: light where it ends above or left, dark below or right
        setz(x, y, rille.has(`${x},${y}`) ? ton.deep : !drin(x, y - 1) || !drin(x - 1, y) ? ton.light : !drin(x, y + 1) || !drin(x + 1, y) ? ton.dark : ton.base);
      }
    } else {
      // a trilobite seen from above, head up, from rows: a head shield one pixel wider than the body on each side
      // (a raised glabella four wide, two dark eyes, a dark back border), body segments as ridges with a dark furrow
      // between each two, a tail shield that narrows in two rows. The middle lobe two pixels wide runs from head to
      // tail with a dark furrow on either side of it on the ridges
      const hw = S >= 12 ? 4 : 3, n = Math.min(p.segments as number, Math.floor((S - 4) / 2)), hoch = 4 + 2 * n;
      const y0 = 1 + Math.floor((14 - hoch) / 2);
      const reihe = (y: number, b: number, farbe: (x: number, m: number) => RGBA) => {
        for (let x = 8 - b; x < 8 + b; x++) setz(x, y, x === 8 - b ? ton.light : x === 7 + b ? ton.dark : farbe(x, Math.abs(x + 0.5 - 8)));
      };
      reihe(y0, hw - 1, (_x, m) => m < 2 ? ton.light : ton.base);
      reihe(y0 + 1, hw + 1, (_x, m) => m < 2 ? ton.light : Math.abs(m - 2.5) < 0.6 ? ton.deep : ton.base);
      reihe(y0 + 2, hw + 1, (_x, m) => m < 1 ? ton.base : ton.dark);
      for (let i = 0; i < 2 * n - 1; i++) {
        const y = y0 + 3 + i;
        if (i % 2 === 0) reihe(y, hw, (_x, m) => m < 1 ? ton.light : m < 2 ? ton.dark : ton.base);
        else for (let x = 8 - hw; x < 8 + hw; x++) setz(x, y, Math.abs(x + 0.5 - 8) < 1 ? ton.base : ton.deep);
        // the genal spines run back from the head's corners beside the first segments
        if (i < 2) { setz(7 - hw, y, ton.light); setz(8 + hw, y, ton.dark); }
      }
      reihe(y0 + 2 + 2 * n, hw - 1, (_x, m) => m < 1 ? ton.light : ton.base);
      reihe(y0 + 3 + 2 * n, hw - 2, () => ton.base);
    }
    // centre the fossil by its outermost pixels (the spiral is lopsided)
    let x0 = W, x1 = 0, ya = H, yb = 0;
    for (const k of fossil.keys()) { const [x, y] = k.split(",").map(Number); x0 = Math.min(x0, x); x1 = Math.max(x1, x); ya = Math.min(ya, y); yb = Math.max(yb, y); }
    const ox = Math.floor((W - 1 - x0 - x1) / 2), oy = Math.floor((H - 1 - ya - yb) / 2);
    const mitte = new Map<string, RGBA>();
    for (const [k, c] of fossil) { const [x, y] = k.split(",").map(Number); mitte.set(`${x + ox},${y + oy}`, c); }
    return () => {
      const b = new Pixels(W, H);
      if (p.slab) {
        // an irregular slab: an octagon with cut corners of different sizes, a light top edge and a dark bottom edge
        const ecken = [3, 1, 2, 4];
        const drin = (x: number, y: number) => {
          if (x < 1 || x > 14 || y < 2 || y > 13) return false;
          const l = x - 1, r = 14 - x, o = y - 2, u = 13 - y;
          return l + o >= ecken[0] && r + o >= ecken[1] && r + u >= ecken[2] && l + u >= ecken[3];
        };
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (drin(x, y))
          b.set(x, y, !drin(x, y + 1) || !drin(x + 1, y) ? stein.dark : !drin(x, y - 1) || !drin(x - 1, y) ? stein.light : stein.base);
        // a dark rim round the imprint
        for (const k of mitte.keys()) {
          const [x, y] = k.split(",").map(Number);
          for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!mitte.has(`${x + ax},${y + ay}`) && drin(x + ax, y + ay)) b.set(x + ax, y + ay, stein.deep);
        }
      }
      for (const [k, c] of mitte) { const [x, y] = k.split(",").map(Number); b.set(x, y, c); }
      return b;
    };
  },
});
