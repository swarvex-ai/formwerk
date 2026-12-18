import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const WEISS = hex("#ffffff"), ZWINGE = ramp("#c89a3c");

export const drawknife = defineSprite({
  id: "drawknife", category: "items",
  title: { de: "Zugmesser", en: "Drawknife" },
  description: {
    de: "Ein Zugmesser als Pixel-Symbol für Inventare, Böttcher, Stellmacher und Holzwerkstätten: eine lange, leicht durchhängende Stahlklinge mit heller Schneide oben, an beiden Enden steigt ein gedrechselter Holzgriff mit Messingzwinge auf. Im Lauf \"shine\" wandert ein Glanz die Schneide entlang. 16 × 16 Pixel.",
    en: "A drawknife as a pixel icon for inventories, coopers, wheelwrights and woodworking shops: a long, slightly sagging steel blade with a bright edge along its top, at both ends a turned wooden handle with a brass ferrule rising up. In the \"shine\" loop a glint runs along the edge. 16 × 16 pixels.",
  },
  params: {
    blade: { type: "integer", min: 8, max: 12, default: 10, label: { de: "Klingenlänge", en: "Blade length" },
      describe: { de: "Länge der Klinge von Griff zu Griff in Pixeln: 8 ein kleines Schnitzmesser, 10 üblich, 12 ein breites Böttchermesser.", en: "Length of the blade from handle to handle in pixels: 8 a small carving knife, 10 usual, 12 a wide cooper's knife." } },
    bend: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Biegung", en: "Bend" },
      describe: { de: "Wie viele Pixel die Mitte der Klinge tiefer liegt als ihre Enden: 0 gerade, 1 leicht gebogen wie die meisten, 2 stark gebogen wie ein Hohlzugmesser für Fassdauben.", en: "How many pixels the middle of the blade sits lower than its ends: 0 straight, 1 slightly curved like most, 2 strongly curved like a hollowing knife for barrel staves." } },
    handles: { type: "choice", options: ["upright", "splayed"], default: "splayed", label: { de: "Griffe", en: "Handles" },
      labels: { upright: { de: "senkrecht", en: "upright" }, splayed: { de: "gespreizt", en: "splayed" } },
      describe: { de: "Stellung der Griffe: senkrecht nach oben wie beim Schnitzmesser, oder schräg nach außen gespreizt wie bei den meisten Zugmessern; an langen Klingen endet die Spreizung am Bildrand.", en: "Angle of the handles: straight up as on a carving knife, or splayed outwards as on most drawknives; on long blades the splay stops at the edge of the frame." } },
    grip: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Grifflänge", en: "Handle length" },
      describe: { de: "Länge der Holzgriffe in Pixelzeilen samt Zwinge: 3 kurze Knäufe, 4 üblich, 5 lange Griffe.", en: "Length of the wooden handles in pixel rows including the ferrule: 3 short knobs, 4 usual, 5 long handles." } },
    wood: { type: "color", default: "#a8683a", label: { de: "Holz", en: "Wood" },
      describe: { de: "Farbe der Griffe: #a8683a Buche, #6a4024 Nussbaum, #c89858 Esche.", en: "Colour of the handles: #a8683a beech, #6a4024 walnut, #c89858 ash." } },
    steel: { type: "color", default: "#a0aab4", label: { de: "Stahl", en: "Steel" },
      describe: { de: "Farbe der Klinge: #a0aab4 blanker Stahl, #5a5e66 geschwärzter Stahl, #8a7a6a angelaufen.", en: "Colour of the blade: #a0aab4 bright steel, #5a5e66 blackened steel, #8a7a6a tarnished." } },
  },
  presets: {
    cooper: { label: { de: "Böttchermesser", en: "Cooper's knife" }, values: { blade: 12, bend: 2, grip: 5 } },
    carving: { label: { de: "Schnitzmesser", en: "Carving knife" }, values: { blade: 8, bend: 0, handles: "upright", grip: 3, wood: "#6a4024" } },
    old: { label: { de: "Altes Zugmesser", en: "Old drawknife" }, values: { steel: "#8a7a6a", wood: "#c89858" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const s = ramp(p.steel), h = ramp(p.wood);
    const L = p.blade as number, k = p.bend as number, G = p.grip as number, spreiz = p.handles === "splayed";
    const cx = 12, x0 = cx - Math.floor(L / 2), x1 = x0 + L - 1, yb = 15;
    // Rows the blade sags at column x: a parabola, k in the middle, 0 at the ends
    const hub = (x: number) => Math.round(k * (1 - ((x - (x0 + x1) / 2) / ((L - 1) / 2)) ** 2));
    // Splayed handles lean out half a pixel per row, but never past 14 columns in all
    const raum = Math.floor((14 - L) / 2) - 1;
    const bild = (f: number, shine: boolean) => {
      const b = new Pixels(24, 24);
      for (let x = x0; x <= x1; x++) {
        // The bevelled edge light on top, the back below
        const y = yb + hub(x);
        b.set(x, y, s.light); b.set(x, y + 1, s.base);
      }
      for (const z of [-1, 1]) {
        // The handle rises from the blade's end: a brass ferrule, then two columns of turned wood, the end grain dark
        const xe = z < 0 ? x0 : x1;
        for (let i = 0; i < G; i++) {
          const y = yb - 1 - i, x = xe + (spreiz ? z * Math.min(raum, Math.floor(i / 2)) : 0);
          const c = i === 0 ? ZWINGE : h;
          if (i === G - 1) { b.set(x, y, h.dark); b.set(x + z, y, h.deep); continue; }
          b.set(x, y, c.light); b.set(x + z, y, c.dark);
        }
      }
      if (shine) {
        // A white glint on the edge, from the left handle to the right over the four frames
        const x = x0 + 1 + Math.round((f * (L - 3)) / 3);
        b.set(x, yb + hub(x), WEISS);
      }
      return b;
    };
    const ruhe = bild(0, false);
    let X0 = 24, X1 = 0, Y0 = 24, Y1 = 0;
    for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (ruhe.alpha(x, y)) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
    const dx = Math.floor((W - 1 - X0 - X1) / 2), dy = Math.floor((H - 1 - Y0 - Y1) / 2);
    return (animation, _d, f) => {
      const out = new Pixels(W, H);
      out.blit(bild(f, animation === "shine"), dx, dy);
      return out;
    };
  },
});
