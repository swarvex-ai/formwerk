import { hex, Pixels, ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
// the phases of the three bumps on the outline, one set per form
const FORMEN = [[0.4, 2.1, 4.0], [1.9, 0.3, 2.6], [3.1, 4.4, 1.2], [5.2, 1.4, 3.7]];
// where the pits sit, as a fraction of the radius, in the order they are added
const GRUBEN = [[-0.36, -0.2], [0.24, 0.3], [0.42, -0.34], [-0.2, 0.52], [-0.02, -0.5]];

export const meteorite = defineSprite({
  id: "meteorite", category: "items",
  title: { de: "Meteorit", en: "Meteorite" },
  description: {
    de: "Ein Meteorit als Pixel-Symbol für Weltraumspiele, Museen, Sammlungen und Inventare: ein dunkler, unregelmäßiger Stein mit Dellen, kalt mit einem metallischen Glanz, glühend heiß mit leuchtenden Rissen, oder im Fall mit einem feurigen Schweif. 16 × 16 Pixel.",
    en: "A meteorite as a pixel icon for space games, museums, collections and inventories: a dark, irregular stone with dents, cold with a metallic glint, glowing hot with bright cracks, or falling with a fiery tail. 16 × 16 pixels.",
  },
  params: {
    state: { type: "choice", options: ["cold", "glowing", "falling"], default: "cold", label: { de: "Zustand", en: "State" },
      labels: { cold: { de: "kalt", en: "cold" }, glowing: { de: "glühend", en: "glowing" }, falling: { de: "im Fall", en: "falling" } },
      describe: { de: "Kalt: ein dunkler Stein, auf dem ein Glanzpunkt blinkt. Glühend: frisch eingeschlagen, Risse und Dellen leuchten und pulsieren. Im Fall: kleiner, mit einem flackernden Feuerschweif nach oben rechts.", en: "Cold: a dark stone with a glint that twinkles. Glowing: freshly landed, cracks and dents glow and pulse. Falling: smaller, with a flickering tail of fire towards the top right." } },
    size: { type: "integer", min: 8, max: 12, default: 11, label: { de: "Größe", en: "Size" },
      describe: { de: "Breite des Steins in Pixeln: 8 ein kleiner Brocken, 12 füllt das Bild. Im Fall bleibt er höchstens 8 breit, damit der Schweif Platz hat.", en: "Width of the stone in pixels: 8 a small lump, 12 fills the picture. When falling it stays at most 8 wide, so that the tail fits." } },
    lumps: { type: "integer", min: 0, max: 3, default: 2, label: { de: "Buckel", en: "Lumps" },
      describe: { de: "Wie unregelmäßig der Umriss ist: 0 fast rund wie ein Kiesel, 3 knollig mit tiefen Einbuchtungen.", en: "How irregular the outline is: 0 almost round like a pebble, 3 knobbly with deep hollows." } },
    form: { type: "integer", min: 1, max: 4, default: 1, label: { de: "Form", en: "Form" },
      describe: { de: "Welcher von vier Steinen: jede Zahl legt die Buckel an andere Stellen, so dass mehrere Meteoriten verschieden aussehen.", en: "Which of four stones: each number puts the lumps in other places, so that several meteorites look different." } },
    pits: { type: "integer", min: 0, max: 5, default: 3, label: { de: "Dellen", en: "Pits" },
      describe: { de: "Wie viele daumengroße Dellen die Oberfläche hat, wie sie beim Flug durch die Luft ausschmelzen: 0 glatt, 5 stark genarbt. Ein kleiner Stein bekommt so viele, wie Platz haben.", en: "How many thumb-sized dents the surface has, melted out on the flight through the air: 0 smooth, 5 heavily pitted. A small stone gets as many as fit." } },
    colour: { type: "color", default: "#4a4540", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Steins: #4a4540 dunkles Steinmeteorit-Grau, #5a4a3c rostbraun, #6a6e76 Eisenmeteorit-Grau.", en: "Colour of the stone: #4a4540 dark stony grey, #5a4a3c rusty brown, #6a6e76 iron meteorite grey." } },
    glow: { type: "color", default: "#ff7a1a", label: { de: "Glut", en: "Glow" },
      describe: { de: "Farbe der Glut in Rissen, Dellen und Schweif: #ff7a1a orange, #ff4a2a rot, #6ad0ff blau für ein fremdes Gestein. Ohne Wirkung, wenn der Stein kalt ist.", en: "Colour of the glow in cracks, dents and tail: #ff7a1a orange, #ff4a2a red, #6ad0ff blue for an alien rock. No effect when the stone is cold." } },
  },
  presets: {
    museum: { label: { de: "Im Museum", en: "Museum piece" }, values: { state: "cold", size: 12, lumps: 3, form: 3, pits: 5, colour: "#6a6e76" } },
    impact: { label: { de: "Gerade eingeschlagen", en: "Fresh impact" }, values: { state: "glowing", form: 2, pits: 2 } },
    shooting: { label: { de: "Sternschnuppe", en: "Shooting star" }, values: { state: "falling", lumps: 1, pits: 1, glow: "#ffb02a" } },
    "alien-rock": { label: { de: "Fremdes Gestein", en: "Alien rock" }, values: { state: "glowing", form: 3, colour: "#3e3a52", glow: "#6ad0ff" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const s = ramp(p.colour), g = ramp(p.glow), weiss = hex("#fff4d8");
    const fall = p.state === "falling", heiss = p.state !== "cold";
    const breite = fall ? Math.min(p.size, 8) : p.size;
    const rx = breite / 2, ry = rx * 0.82, ph = FORMEN[p.form - 1];
    // the outline: an ellipse with three bumps whose depth grows with lumps
    const r = (a: number) => 1 + 0.075 * p.lumps * (Math.sin(2 * a + ph[0]) + 0.7 * Math.sin(3 * a + ph[1]) + 0.45 * Math.sin(5 * a + ph[2])) / 2.15;
    const stein = new Map<string, RGBA>();
    const key = (x: number, y: number) => `${x},${y}`;
    const C = 24;
    // the stone lies tilted, its long axis rising to the right, so it does not read as a bowl
    const cs = Math.cos(0.38), sn = Math.sin(0.38);
    const lage = (x: number, y: number) => { const ax = x + 0.5 - C, ay = y + 0.5 - C; return [(ax * cs - ay * sn) / rx, (ax * sn + ay * cs) / ry]; };
    const roh = (x: number, y: number) => { const [dx, dy] = lage(x, y); return Math.hypot(dx, dy) <= r(Math.atan2(dy, dx)); };
    // single pixels sticking out of the outline read as a knob: keep only pixels with two neighbours inside
    const voll = new Set<string>();
    for (let y = 0; y < 2 * C; y++) for (let x = 0; x < 2 * C; x++) if (roh(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => roh(x + a, y + b)).length >= 2) voll.add(key(x, y));
    const drin = (x: number, y: number) => voll.has(key(x, y));
    for (let y = 0; y < 2 * C; y++) for (let x = 0; x < 2 * C; x++) {
      if (!drin(x, y)) continue;
      const dx = (x + 0.5 - C) / rx, dy = (y + 0.5 - C) / ry, [ux, uy] = lage(x, y), q = Math.min(1, Math.hypot(ux, uy) / r(Math.atan2(uy, ux)));
      // shaded like a ball lit from the top left, edges by their neighbours
      const nz = Math.sqrt(Math.max(0, 1 - q * q)), i = (-0.5 * dx - 0.6 * dy) / Math.max(q, 0.01) * q + 0.65 * nz;
      let c = i > 0.7 ? s.light : i > 0.25 ? s.base : i > -0.2 ? s.dark : s.deep;
      if (!drin(x + 1, y) || !drin(x, y + 1)) c = s.deep;
      else if ((!drin(x - 1, y) || !drin(x, y - 1)) && c !== s.deep) c = s.light;
      stein.set(key(x, y), c);
    }
    // pits: a dark upper left and a lit lower right inside each dent; small stones get fewer
    const gruben: [number, number][] = [];
    const n = Math.min(p.pits, breite <= 8 ? 2 : breite <= 10 ? 4 : 5);
    for (const [fx, fy] of GRUBEN.slice(0, n)) {
      const gx = Math.round(C - 0.5 + fx * rx), gy = Math.round(C - 0.5 + fy * ry);
      if (![[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [2, 0], [0, 2]].every(([a, b]) => stein.has(key(gx + a, gy + b)))) continue;
      gruben.push([gx, gy]);
    }
    // cracks of the glowing stone: short zigzags from the middle towards the lower right and the left
    const risse: [number, number][] = [];
    if (p.state === "glowing") {
      for (const [sx, sy, wx, wy] of [[0, 0, 1, 1], [0, 0, -1, 0]]) {
        let x = C - 1 + sx, y = C - 1 + sy;
        for (let k = 0; k < Math.floor(rx * 0.9); k++) {
          x += k % 2 ? wx : wx || (k % 4 ? 1 : 0); y += k % 2 ? 0 : wy || (k % 4 === 2 ? 1 : 0);
          const ring = [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => stein.has(key(x + a, y + b)));
          if (!ring) break;
          risse.push([x, y]);
        }
      }
    }
    // the falling stone: its lower left front white hot, a tail up to the top right along the diagonal that flickers in
    // length and in its light core
    const schweif = (f: number) => {
      const t = new Map<string, RGBA>();
      if (!fall) return t;
      const lang = 8 + (f % 2), halb = rx * 0.9;
      for (let y = 0; y < 2 * C; y++) for (let x = 0; x < 2 * C; x++) {
        const dx = x + 0.5 - C, dy = y + 0.5 - C, u = (dx - dy) / Math.SQRT2, v = (dx + dy) / Math.SQRT2;
        if (u < 0 || u > lang + rx) continue;
        const b = halb * (1 - u / (lang + rx + 1)) ** 0.8;
        if (Math.abs(v) > b) continue;
        const m = Math.abs(v) / b, w = u / (lang + rx);
        t.set(key(x, y), w > 0.7 || m > 0.65 ? g.dark : m < 0.4 && w < [0.45, 0.3, 0.55, 0.35][f] ? g.light : g.base);
      }
      return t;
    };
    const bild = (f: number, glanz: boolean) => {
      const m = new Map<string, RGBA>(schweif(f));
      for (const [k, c] of stein) {
        const [x, y] = k.split(",").map(Number), dx = (x + 0.5 - C) / rx, dy = (y + 0.5 - C) / ry;
        // the front of a falling stone glows: white at the very front, glow behind
        const vorn = (dy - dx) / Math.SQRT2;
        const rand = !stein.has(key(x - 1, y)) || !stein.has(key(x, y + 1));
        if (fall && rand && vorn > 0.3) m.set(k, vorn > 0.75 ? weiss : g.light);
        else if (fall && vorn > 0.5) m.set(k, g.dark);
        else m.set(k, c);
      }
      for (const [x, y] of gruben) {
        m.set(key(x, y), heiss ? g.dark : s.deep); m.set(key(x + 1, y), heiss ? g.base : s.dark);
        m.set(key(x, y + 1), heiss ? g.base : s.dark); m.set(key(x + 1, y + 1), heiss ? (glanz ? g.light : g.base) : s.light);
      }
      risse.forEach(([x, y], k) => m.set(key(x, y), (k + f) % 3 === 0 ? weiss : glanz ? g.light : g.base));
      // the cold stone's glint, twinkling on its lit upper left
      if (!heiss && f > 0) {
        const gx = Math.round(C - 0.5 - 0.45 * rx), gy = Math.round(C - 0.5 - 0.5 * ry);
        m.set(key(gx, gy), weiss);
        if (f === 2) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (stein.has(key(gx + a, gy + b))) m.set(key(gx + a, gy + b), s.light);
      }
      return m;
    };
    // centre the still frame by its outermost pixels and keep that offset for every frame
    let x0 = 99, x1 = 0, y0 = 99, y1 = 0;
    for (const k of bild(0, false).keys()) { const [x, y] = k.split(",").map(Number); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const ox = Math.floor((W - 1 - x0 - x1) / 2), oy = Math.floor((H - 1 - y0 - y1) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      for (const [k, c] of bild(animation === "shine" ? f : 0, animation === "shine" && f % 2 === 1)) {
        const [x, y] = k.split(",").map(Number);
        b.set(x + ox, y + oy, c);
      }
      return b;
    };
  },
});
