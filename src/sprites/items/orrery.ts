import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
// Planets in the order they are added: a blue one with the moon, a small red one inside it, a green one outside;
// colour, size in pixels, orbit half-width, revolutions per loop, starting angle
const PLANETEN: { farbe: Ramp; d: number; rx: number; runden: number; start: number }[] = [
  { farbe: ramp("#4f86c6"), d: 2, rx: 4.5, runden: 1, start: 2.6 },
  { farbe: ramp("#d0683e"), d: 1, rx: 3.5, runden: 2, start: 0.4 },
  { farbe: ramp("#6aa86a"), d: 2, rx: 5.5, runden: 1, start: 4.6 },
];
const MOND = ramp("#c8c8d0");

export const orrery = defineSprite({
  id: "orrery", category: "items",
  title: { de: "Planetenmodell", en: "Orrery" },
  description: {
    de: "Ein Planetenmodell aus Messing als Pixel-Symbol für Sternwarten, Gelehrtenstuben, Inventare und Rätsel: in der Mitte die Sonne auf einem dünnen Stab, um sie kreisen ein bis drei Planeten an dünnen Armen, der blaue auf Wunsch mit Mond. Im Idle-Lauf drehen sich die Planeten. 16 × 16 Pixel.",
    en: "A brass orrery as a pixel icon for observatories, scholars' studies, inventories and puzzles: the sun on a thin rod in the middle, one to three planets circling it on thin arms, the blue one with a moon if you like. In the idle loop the planets turn. 16 × 16 pixels.",
  },
  params: {
    planets: { type: "integer", min: 1, max: 3, default: 3, label: { de: "Planeten", en: "Planets" },
      describe: { de: "Wie viele Planeten um die Sonne kreisen: 1 nur der blaue (ein einfaches Lehrmodell), 2 dazu ein kleiner roter innen, 3 dazu ein grüner außen (ein volles Tischmodell). Der rote ist 1 Pixel groß, die anderen 2 Pixel.", en: "How many planets circle the sun: 1 only the blue one (a simple teaching model), 2 adds a small red one inside, 3 adds a green one outside (a full desk model). The red one is 1 pixel, the others 2 pixels." } },
    tilt: { type: "choice", options: ["flat", "tilted"], default: "tilted", label: { de: "Neigung", en: "Tilt" },
      labels: { flat: { de: "flach", en: "flat" }, tilted: { de: "geneigt", en: "tilted" } },
      describe: { de: "Wie man auf die Bahnen blickt: flach fast von der Seite (Bahnen 1 bis 2 Pixel hoch), geneigt schräg von oben (Bahnen 2 bis 3 Pixel hoch).", en: "How you look at the orbits: flat almost from the side (orbits 1 to 2 pixels high), tilted at a slant from above (orbits 2 to 3 pixels high)." } },
    stand: { type: "choice", options: ["pedestal", "tripod"], default: "pedestal", label: { de: "Gestell", en: "Stand" },
      labels: { pedestal: { de: "Sockel", en: "pedestal" }, tripod: { de: "Dreibein", en: "tripod" } },
      describe: { de: "Sockel ist ein dünner Stab auf einem gestuften Fuß, 7 Pixel breit; Dreibein sind drei schräge Beine unter dem Stab.", en: "Pedestal is a thin rod on a stepped foot 7 pixels wide; tripod is three slanted legs under the rod." } },
    moon: { type: "boolean", default: true, label: { de: "Mond", en: "Moon" },
      describe: { de: "Ein 1 Pixel großer Mond, der den blauen Planeten umrundet.", en: "A 1-pixel moon circling the blue planet." } },
    sun: { type: "color", default: "#ffd23f", label: { de: "Sonne", en: "Sun" },
      describe: { de: "Farbe der Sonnenkugel: #ffd23f goldgelb, #e8763a orange, #f0e0a0 blass.", en: "Colour of the sun ball: #ffd23f golden yellow, #e8763a orange, #f0e0a0 pale." } },
    metal: { type: "color", default: "#b8903a", label: { de: "Metall", en: "Metal" },
      describe: { de: "Farbe von Stab, Fuß und Armen: #b8903a Messing, #a8683a Kupfer, #8a8c94 Stahl.", en: "Colour of the rod, foot and arms: #b8903a brass, #a8683a copper, #8a8c94 steel." } },
  },
  presets: {
    brass: { label: { de: "Messing", en: "Brass" }, values: { metal: "#b8903a", stand: "pedestal" } },
    "teaching-model": { label: { de: "Lehrmodell", en: "Teaching model" }, values: { planets: 1, tilt: "flat", moon: true, metal: "#8a8c94" } },
    copper: { label: { de: "Kupfer", en: "Copper" }, values: { metal: "#a8683a", stand: "tripod", sun: "#f8e08a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 8, fps: 6, loop: true }],
  grounded: true,
  build(p) {
    const metall = ramp(p.metal), sonne = ramp(p.sun);
    const cx = 7.5, cy = 6.5, ry = p.tilt === "tilted" ? 0.55 : 0.3;
    const dreibein = p.stand === "tripod";

    // A thin arm from the sun out to (x, y), one pixel at a time
    const arm = (b: Pixels, x: number, y: number) => {
      const n = Math.ceil(Math.hypot(x - cx, y - cy));
      for (let i = 1; i <= n; i++) b.set(Math.floor(cx + (x - cx) * i / n), Math.floor(cy + (y - cy) * i / n), metall.dark);
    };

    return (_animation, _direction, f) => {
      const b = new Pixels(W, H);
      // the stand: a thin rod under the sun on a stepped foot or three legs
      if (dreibein) {
        b.rect(7, 9, 1, 4, metall.base);
        for (let i = 0; i < 3; i++) { b.set(6 - i, 12 + i, metall.base); b.set(8 + i, 12 + i, metall.dark); }
        b.rect(7, 13, 1, 2, metall.dark);
      } else {
        b.rect(7, 9, 1, 4, metall.base);
        b.part(5, 12, 5, 2, metall, true);
        b.part(4, 14, 7, 1, metall);
      }
      // where every planet is in this frame; the far half of each orbit goes behind the sun
      const lage = PLANETEN.slice(0, p.planets).map((pl) => {
        const w = pl.start + (2 * Math.PI * pl.runden * f) / 8;
        return { pl, w, x: cx + pl.rx * Math.cos(w), y: cy + pl.rx * ry * Math.sin(w) };
      });
      const planet = (l: (typeof lage)[number], i: number) => {
        arm(b, l.x, l.y);
        const x0 = Math.round(l.x - l.pl.d / 2), y0 = Math.round(l.y - l.pl.d / 2);
        if (l.pl.d === 1) b.set(x0, y0, l.pl.farbe.light);
        else b.part(x0, y0, 2, 2, l.pl.farbe);
        if (p.moon && i === 0) {
          // the moon goes round its planet twice per loop: above, beside, below, beside
          const m = [[0, -1], [2, 0], [0, 2], [-1, 0]][f % 4];
          const mx = x0 + (m[0] === 2 ? l.pl.d : m[0]), my = y0 + (m[1] === 2 ? l.pl.d : m[1]);
          b.set(Math.min(14, Math.max(1, mx)), Math.min(14, Math.max(1, my)), MOND.light);
        }
      };
      lage.forEach((l, i) => { if (Math.sin(l.w) < 0) planet(l, i); });
      b.ellipse(cx, cy, 2.5, 2.5, sonne);
      lage.forEach((l, i) => { if (Math.sin(l.w) >= 0) planet(l, i); });
      return b;
    };
  },
});
