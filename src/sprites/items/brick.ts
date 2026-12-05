import { Pixels, ramp } from "../../core/pixels";
import { rng } from "../../core/rng";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const brick = defineSprite({
  id: "brick", category: "items",
  title: { de: "Ziegelstein", en: "Brick" },
  description: {
    de: "Ein Ziegelstein als Pixel-Symbol für Inventare, Baustellen, Aufbauspiele und Handwerk: ein bis drei Steine aufeinander, schräg von oben mit heller Oberseite und dunkler Stirnseite, glatt, gelocht oder mit Mulde, auf Wunsch mit Mörtelfugen. 16 × 16 Pixel.",
    en: "A brick as a pixel icon for inventories, building sites, city builders and crafts: one to three bricks on top of each other, seen from above at an angle with a light top and a dark end, plain, with holes or with a frog, and with mortar joints if you like. 16 × 16 pixels.",
  },
  params: {
    count: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Anzahl", en: "Count" },
      describe: { de: "Wie viele Steine aufeinander liegen: 1 ein einzelner Stein, 2 üblich, 3 ein kleiner Stapel; jeder Stein liegt um ein Pixel versetzt.", en: "How many bricks lie on top of each other: 1 a single brick, 2 usual, 3 a small stack; each brick is shifted by one pixel." } },
    length: { type: "integer", min: 8, max: 11, default: 10, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge eines Steins in Pixeln: 8 ein kurzer Stein, 10 üblich, 11 ein langer Klinker.", en: "Length of one brick in pixels: 8 a short brick, 10 usual, 11 a long clinker brick." } },
    thickness: { type: "integer", min: 2, max: 3, default: 3, label: { de: "Dicke", en: "Thickness" },
      describe: { de: "Höhe der Vorderseite eines Steins in Pixelzeilen: 2 ein flacher Pflasterklinker, 3 ein normaler Mauerziegel.", en: "Height of the front of one brick in pixel rows: 2 a flat paving brick, 3 an ordinary building brick." } },
    depth: { type: "integer", min: 2, max: 3, default: 3, label: { de: "Tiefe", en: "Depth" },
      describe: { de: "Wie tief die Oberseite von schräg oben wirkt, in Pixelzeilen: 2 schmal, 3 breit genug für Löcher oder eine Mulde.", en: "How deep the top looks from above at an angle, in pixel rows: 2 narrow, 3 wide enough for holes or a frog." } },
    top: { type: "choice", options: ["plain", "holes", "frog"], default: "plain", label: { de: "Oberseite", en: "Top" },
      labels: { plain: { de: "glatt", en: "plain" }, holes: { de: "Löcher", en: "holes" }, frog: { de: "Mulde", en: "frog" } },
      describe: { de: "Oberseite des obersten Steins (ab Tiefe 3): glatt, mit drei Löchern wie ein Lochziegel, oder mit einer flachen Mulde wie ein Handstrichziegel.", en: "Top of the uppermost brick (from depth 3): plain, with three holes like a perforated brick, or with a shallow frog like a hand-made brick." } },
    mortar: { type: "boolean", default: false, label: { de: "Mörtel", en: "Mortar" },
      describe: { de: "An: eine graue Mörtelfuge zwischen den Steinen, die vorn etwas hervorquillt. Aus: lose gestapelte Steine.", en: "On: a grey mortar joint between the bricks, squeezed out a little at the front. Off: loosely stacked bricks." } },
    colour: { type: "color", default: "#b5502e", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Ziegels: #b5502e roter Ziegel, #d8b070 gelber Klinker, #8a3a2a dunkler Klinker, #9a9a94 grauer Kalksandstein.", en: "Colour of the brick: #b5502e red brick, #d8b070 yellow clinker, #8a3a2a dark clinker, #9a9a94 grey sand-lime brick." } },
  },
  presets: {
    single: { label: { de: "Einzelner Ziegel", en: "Single brick" }, values: { count: 1, top: "holes" } },
    wall: { label: { de: "Gemauert", en: "Laid in mortar" }, values: { count: 3, thickness: 3, mortar: true } },
    clinker: { label: { de: "Gelbe Klinker", en: "Yellow clinkers" }, values: { count: 3, length: 11, thickness: 2, depth: 2, colour: "#d8b070" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p, seed) {
    const stein = ramp(p.colour), moertel = ramp("#c8c4b8");
    const L = p.length, T = p.thickness, D = p.depth, n = p.count, fuge = p.mortar ? 1 : 0;
    // The top leans one pixel to the right per row, so the right end shows as a face D - 1 wide
    const breite = L + D - 1 + (n > 1 ? 1 : 0), hoehe = n * T + (n - 1) * fuge + D;
    const x0 = Math.floor((W - breite) / 2), unten = Math.floor((H + hoehe) / 2) - 1;
    // Specks on the front faces come from their own random stream
    const r = rng(seed + 1);
    const flecken = Array.from({ length: n }, () => [Math.floor(r() * (L - 3)) + 1, Math.floor(r() * T)]);
    return () => {
      const b = new Pixels(W, H);
      // Bricks from the bottom up; every second one shifted one pixel to the right
      for (let k = 0; k < n; k++) {
        const x = x0 + (k % 2), vorn = unten - k * (T + fuge) - T + 1, oben = vorn - D;
        // Top face: rows from the back (shifted right) to the front edge
        for (let i = 0; i < D; i++) b.rect(x + D - 1 - i, oben + i, L, 1, stein.light);
        // Front face, its bottom row dark
        for (let j = 0; j < T; j++) b.rect(x, vorn + j, L, 1, j === T - 1 ? stein.dark : stein.base);
        // Right end: a slanted face in the dark tone
        for (let j = 0; j < T; j++) for (let i = 1; i < D; i++) b.set(x + L - 1 + i, vorn + j - i, stein.dark);
        for (let i = 1; i < D; i++) b.set(x + L - 1 + i, oben + D - 1 - i, stein.light);
        // A light speck on the front, like sand in the clay
        const [fx, fy] = flecken[k];
        if (fy < T - 1) b.set(x + fx, vorn + fy, stein.light);
        // Mortar joint: the bed under the next brick, squeezed out at the front
        if (fuge && k < n - 1) b.rect(x + (k + 1) % 2, vorn - 1, L, 1, moertel.base);
        if (k < n - 1) continue;
        // Top of the uppermost brick
        if (D >= 3 && p.top === "holes") for (const t of [0.25, 0.5, 0.75]) {
          const hx = x + 1 + Math.round(t * (L - 2)) - 1;
          b.set(hx, oben + 1, stein.deep);
        }
        if (D >= 3 && p.top === "frog") {
          b.rect(x + 3, oben + 1, L - 5, 1, stein.dark);
        }
      }
      return b;
    };
  },
});
