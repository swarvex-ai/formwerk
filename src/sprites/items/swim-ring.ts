import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const swimRing = defineSprite({
  id: "swim-ring", category: "items",
  title: { de: "Schwimmring", en: "Swim ring" },
  description: {
    de: "Ein aufblasbarer Schwimmring oder ein Rettungsring als Pixel-Symbol für Inventare, Freibäder, Strände und Schiffe: ein runder Schlauch mit Loch, von vorn oder flach auf dem Wasser liegend, in bunten Feldern, mit vier Querbändern wie ein Rettungsring oder einfarbig mit Ventil. Im Schaukel-Loop wiegt er sich auf kleinen Wellen, im Dreh-Loop dreht er sich langsam. 16 × 16 Pixel.",
    en: "An inflatable swim ring or a life ring as a pixel icon for inventories, pools, beaches and ships: a round tube with a hole, seen from the front or lying flat on the water, in bright sections, with four bands across like a life ring, or in one colour with a valve. In the bob loop it rocks on small waves, in the spin loop it slowly turns. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 9, max: 13, default: 12, label: { de: "Größe", en: "Size" },
      describe: { de: "Außendurchmesser des Rings in Pixeln: 9 ein kleiner Kinderring neben anderen Dingen, 12 üblich, 13 füllt das Bild.", en: "Outer diameter of the ring in pixels: 9 a small children's ring beside other things, 12 usual, 13 fills the picture." } },
    tube: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Schlauch", en: "Tube" },
      describe: { de: "Dicke des Schlauchs in Pixeln: 2 ein schlanker Rettungsring, 3 üblich, 4 ein dicker Schwimmring für Kinder. Das Loch bleibt immer mindestens 4 Pixel weit.", en: "Thickness of the tube in pixels: 2 a slim life ring, 3 usual, 4 a fat children's swim ring. The hole always stays at least 4 pixels wide." } },
    view: { type: "choice", options: ["front", "lying"], default: "front", label: { de: "Ansicht", en: "View" },
      labels: { front: { de: "von vorn", en: "from the front" }, lying: { de: "liegend", en: "lying" } },
      describe: { de: "Der Ring aufrecht von vorn gesehen, wie an der Wand oder in der Hand, oder flach liegend schräg von oben, wie auf dem Wasser; dann ist er etwas mehr als halb so hoch wie breit.", en: "The ring upright seen from the front, as on a wall or in the hand, or lying flat seen from above at a slant, as on the water; then it is a little more than half as tall as it is wide." } },
    pattern: { type: "choice", options: ["sections", "bands", "plain"], default: "sections", label: { de: "Muster", en: "Pattern" },
      labels: { sections: { de: "Felder", en: "sections" }, bands: { de: "vier Bänder", en: "four bands" }, plain: { de: "einfarbig", en: "plain" } },
      describe: { de: "Acht Felder abwechselnd in beiden Farben wie bei einem Badering, vier schmale Querbänder in der zweiten Farbe wie bei einem Rettungsring, oder einfarbig mit einem kleinen Ventil.", en: "Eight sections alternating in both colours as on a beach ring, four narrow bands across in the second colour as on a life ring, or one colour with a small valve." } },
    colour: { type: "color", default: "#e8452e", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Hauptfarbe des Schlauchs: #e8452e rot wie ein Rettungsring, #f0c030 gelb, #f07ab0 rosa, #3a9ad8 blau.", en: "Main colour of the tube: #e8452e red as on a life ring, #f0c030 yellow, #f07ab0 pink, #3a9ad8 blue." } },
    second: { type: "color", default: "#f4f2ec", label: { de: "Zweite Farbe", en: "Second colour" },
      describe: { de: "Farbe der Felder, Bänder und des Ventils: #f4f2ec weiß, #3a9ad8 blau zu Gelb, #40c0a0 türkis zu Rosa.", en: "Colour of the sections, bands and the valve: #f4f2ec white, #3a9ad8 blue with yellow, #40c0a0 turquoise with pink." } },
  },
  presets: {
    "life-ring": { label: { de: "Rettungsring", en: "Life ring" }, values: { pattern: "bands", size: 13, tube: 3 } },
    "beach-ring": { label: { de: "Badering", en: "Beach ring" }, values: { colour: "#f0c030", second: "#3a9ad8", tube: 4, size: 13 } },
    "kids-ring": { label: { de: "Kinderring", en: "Children's ring" }, values: { pattern: "plain", colour: "#f07ab0", size: 10, tube: 3 } },
    "pool-float": { label: { de: "Auf dem Wasser", en: "On the water" }, values: { view: "lying", colour: "#40c0a0", second: "#f4f2ec", tube: 4, size: 13 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [
    { name: "idle", frames: 1, fps: 1, loop: true },
    { name: "bob", frames: 4, fps: 6, loop: true },
    { name: "spin", frames: 4, fps: 8, loop: true },
  ],
  grounded: false,
  build(p) {
    const a = ramp(p.colour), b = ramp(p.second);
    const d = p.size, R = d / 2;
    // The hole stays at least 4 pixels wide, so the outline leaves a clear hole in it
    const t = Math.min(p.tube, Math.floor(R) - 2), rin = (R - t) / R;
    // Lying, the ring is squashed to a little more than half its width
    const h = p.view === "lying" ? Math.round(d * 0.62) + 1 : d, sy = h / d;
    const x0 = Math.floor((W - d) / 2), top = Math.floor((H - 1 - h) / 2);
    return (animation, _d, f) => {
      const bild = new Pixels(W, H);
      // Bob: down one pixel and back up; spin: the pattern turns a sixteenth of a circle per frame, anticlockwise
      const cx = x0 + d / 2, cy = top + h / 2 + (animation === "bob" ? [0, 1, 1, 0][f] : 0);
      const phase = animation === "spin" ? (f * Math.PI) / 8 : 0;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const ux = (x + 0.5 - cx) / R, uy = (y + 0.5 - cy) / (R * sy), rho = Math.hypot(ux, uy);
        if (rho > 1.04 || rho < rin - 0.02) continue;
        // Across the tube: -1 at the hole, +1 at the outer edge; light from the upper left falls on both rims as on a torus
        const s = Math.max(-1, Math.min(1, ((rho - rin) / (1 - rin)) * 2 - 1));
        const ang = Math.atan2(uy, ux), nz = Math.sqrt(1 - s * s);
        const licht = -(Math.cos(ang) * s * 0.6 + Math.sin(ang) * s * 0.8) * 0.9 + nz * 0.35;
        const ton: keyof Ramp = licht > 0.5 ? "light" : licht > 0.05 ? "base" : licht > -0.45 ? "dark" : "deep";
        const w = ang + phase;
        let r = a;
        if (p.pattern === "sections") {
          if (((Math.floor(w / (Math.PI / 4)) % 2) + 2) % 2 === 1) r = b;
        } else if (p.pattern === "bands") {
          // Four bands on the diagonals, about two pixels wide in the middle of the tube
          const m = (((w - Math.PI / 4) % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2);
          if (Math.min(m, Math.PI / 2 - m) < 1.05 / ((R * (1 + rin)) / 2)) r = b;
        }
        bild.set(x, y, r[ton]);
      }
      if (p.pattern === "plain") {
        // The valve: one light pixel in the middle of the tube, low on the right, turning with the ring
        const va = Math.PI / 4 - phase, rm = (R * (1 + rin)) / 2;
        bild.set(Math.floor(cx + Math.cos(va) * rm), Math.floor(cy + Math.sin(va) * rm * sy), b.light);
      }
      return bild;
    };
  },
});
