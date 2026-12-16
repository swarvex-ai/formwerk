import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#9aa3ad"), HOLZ = ramp("#8a5a34"), MESSING = ramp("#c9a245");
const HEISS = { deep: ramp("#b8361c").base, dark: ramp("#e0601e").base, base: ramp("#f59a2a").base, light: ramp("#ffe08a").base };

export const blowpipe = defineSprite({
  id: "blowpipe", category: "items",
  title: { de: "Glasmacherpfeife", en: "Blowpipe" },
  description: {
    de: "Eine Glasmacherpfeife als Pixel-Symbol für Glashütten, Werkstätten, Handwerksspiele und Inventare: ein langes Stahlrohr, schräg von unten links nach oben rechts, mit einem Holzgriff am Mundende und vorne einem Klumpen Glas, glühend heiß oder schon abgekühlt. 16 × 16 Pixel.",
    en: "A glassblower's blowpipe as a pixel icon for glassworks, workshops, crafting games and inventories: a long steel tube running from the bottom left to the top right, with a wooden grip at the mouth end and a gather of glass at the far end, glowing hot or already cooled. 16 × 16 pixels.",
  },
  params: {
    gather: { type: "integer", min: 0, max: 3, default: 2, label: { de: "Glasposten", en: "Gather" },
      describe: { de: "Wie groß der Glasklumpen vorne am Rohr ist: 0 ein leeres Rohr, 1 ein kleiner erster Posten, 2 üblich, 3 ein großer Posten für eine Vase.", en: "How big the lump of glass on the far end is: 0 a bare pipe, 1 a small first gather, 2 usual, 3 a big gather for a vase." } },
    grip: { type: "integer", min: 0, max: 4, default: 3, label: { de: "Griff", en: "Grip" },
      describe: { de: "Wie lang der Holzgriff am Mundende ist, in Pixeln entlang des Rohrs: 0 ein blankes Rohr, 3 üblich, 4 ein langer Griff.", en: "How long the wooden grip at the mouth end is, in pixels along the pipe: 0 a bare tube, 3 usual, 4 a long grip." } },
    mouthpiece: { type: "boolean", default: true, label: { de: "Mundstück", en: "Mouthpiece" },
      describe: { de: "Ob am unteren Ende ein Mundstück aus Messing sitzt, in das der Glasmacher bläst.", en: "Whether a brass mouthpiece sits on the lower end for the glassblower to blow into." } },
    heat: { type: "choice", options: ["hot", "cooled"], default: "hot", label: { de: "Glas", en: "Glass" },
      labels: { hot: { de: "glühend", en: "hot" }, cooled: { de: "abgekühlt", en: "cooled" } },
      describe: { de: "Das Glas: glühend heiß orange und gelb, frisch aus dem Ofen, oder abgekühlt und durchscheinend in seiner eigenen Farbe.", en: "The glass: glowing hot orange and yellow, fresh from the furnace, or cooled and clear in its own colour." } },
    glass: { type: "color", default: "#6fb8a8", label: { de: "Glasfarbe", en: "Glass colour" },
      describe: { de: "Farbe des abgekühlten Glases: #6fb8a8 grünliches Waldglas, #5a8fd0 Kobaltblau, #9fd0dc fast klar, #b04a5a Rubinrot.", en: "Colour of the cooled glass: #6fb8a8 greenish forest glass, #5a8fd0 cobalt blue, #9fd0dc nearly clear, #b04a5a ruby red." } },
  },
  presets: {
    "first-gather": { label: { de: "Erster Posten", en: "First gather" }, values: { gather: 1 } },
    "vase-gather": { label: { de: "Posten für eine Vase", en: "Vase gather" }, values: { gather: 3, grip: 4 } },
    "cobalt-glass": { label: { de: "Kobaltglas", en: "Cobalt glass" }, values: { heat: "cooled", glass: "#5a8fd0" } },
    "bare-pipe": { label: { de: "Leere Pfeife", en: "Bare pipe" }, values: { gather: 0, mouthpiece: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const glas = p.heat === "hot" ? HEISS : ramp(p.glass);
    // drawn on exact diagonals: c = x − y runs along the pipe from the mouth end (bottom left) to the far end
    // (top right), a = x + y − 15 across it; the pipe is the two rows a = 0 (lit) and a = 1 (shaded)
    const ende = -12, mund = p.mouthpiece ? ende + 2 : ende, griff = mund + 2 * p.grip;
    // the gather is a round disc of 4, 5 or 7 pixels on the pipe's axis (x + y = 15.5), centred on a pixel when odd
    const breite = [0, 4, 5, 7][p.gather], r = [0, 1.6, 2.3, 3.3][p.gather], halb = breite % 2 ? 0 : 0.5;
    const posten = (x: number, y: number, k: number) => r > 0 && (x - k - halb) ** 2 + (y - 15.5 + k + halb) ** 2 <= r * r;
    // it sits as far out as the frame allows: every pixel of it inside the empty ring
    let k = 14;
    const passt = (k: number) => { for (let y = -8; y < H + 8; y++) for (let x = -8; x < W + 8; x++) if (posten(x, y, k) && (x < 1 || y < 1 || x > W - 2 || y > H - 2)) return false; return true; };
    while (!passt(k)) k--;
    const px = k + halb, py = 15.5 - k - halb, mitte = px - py, spitze = p.gather === 0 ? 11 : mitte;
    const zeichne = () => {
      const b = new Pixels(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const c = x - y, a = x + y - 15;
        if (c >= ende && c <= spitze && (a === 0 || a === 1)) {
          const ton = c < mund ? MESSING : c < griff ? HOLZ : STAHL;
          b.set(x, y, a === 0 ? ton.light : ton.dark);
        }
        // the mouthpiece and the grip are a pixel thicker than the steel tube
        if (c >= ende && c < griff && (a === -1 || a === 2)) b.set(x, y, a === -1 ? (c < mund ? MESSING : HOLZ).base : (c < mund ? MESSING : HOLZ).deep);
        if (posten(x, y, k)) {
          // lit from the upper left: a bright spot off centre, the rim on the lower right dark, then deep
          const rand = !posten(x - 1, y, k) || !posten(x + 1, y, k) || !posten(x, y - 1, k) || !posten(x, y + 1, k);
          const hell = Math.hypot(x - px + 0.45 * r, y - py + 0.45 * r) < 0.5 * r;
          const ton = rand && x - px + y - py > 0 ? (x - px + y - py > 0.6 * r ? "deep" : "dark") : hell ? "light" : "base";
          b.set(x, y, glas[ton]);
        }
      }
      return b;
    };
    // centred once on its bounding box
    const roh = zeichne();
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (roh.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const dx = Math.floor((W - 1 - x0 - x1) / 2), dy = Math.floor((H - 1 - y0 - y1) / 2);
    return () => {
      const b = new Pixels(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (roh.alpha(x, y)) b.set(x + dx, y + dy, roh.get(x, y));
      return b;
    };
  },
});
