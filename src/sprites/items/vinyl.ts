import { hex, mixRGBA, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const LOCH = hex("#101012"), GLANZ = hex("#d8dce4");

export const vinyl = defineSprite({
  id: "vinyl", category: "items",
  title: { de: "Schallplatte", en: "Vinyl record" },
  description: {
    de: "Eine Schallplatte als Pixel-Symbol für Inventare, Plattenläden, Musikzimmer und Musik-Apps: eine schwarze Scheibe mit Rillen, einem farbigen Etikett mit Mittelloch und einem hellen Glanz, auf Wunsch halb aus ihrer Hülle gezogen. Im Lauf \"spin\" dreht sich das Etikett. 16 × 16 Pixel.",
    en: "A vinyl record as a pixel icon for inventories, record shops, music rooms and music apps: a black disc with grooves, a coloured label with a centre hole and a light shine, optionally pulled halfway out of its sleeve. In the \"spin\" loop the label turns. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 5, max: 7, default: 7, label: { de: "Größe", en: "Size" },
      describe: { de: "Radius der Platte in Pixeln: 7 eine große Langspielplatte, die das Bild füllt, 5 eine kleine Single.", en: "Radius of the record in pixels: 7 a big long-player that fills the frame, 5 a small single." } },
    label: { type: "integer", min: 3, max: 4, default: 3, label: { de: "Etikett", en: "Label" },
      describe: { de: "Radius des Etiketts in Pixeln: 3 wie bei den meisten Platten, 4 ein großes Etikett wie bei vielen Singles.", en: "Radius of the label in pixels: 3 as on most records, 4 a large label as on many singles." } },
    grooves: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Rillenringe", en: "Groove rings" },
      describe: { de: "Wie viele hellere Ringe zwischen den Liedern zu sehen sind: 0 eine glatte Scheibe, 1 oder 2 Pausen zwischen den Stücken.", en: "How many lighter rings between the songs show: 0 a smooth disc, 1 or 2 gaps between the tracks." } },
    sleeve: { type: "boolean", default: false, label: { de: "Hülle", en: "Sleeve" },
      describe: { de: "Ob die Platte halb aus einer quadratischen Papphülle ragt (links unten) oder frei liegt.", en: "Whether the record sticks halfway out of a square card sleeve (bottom left) or lies on its own." } },
    disc: { type: "color", default: "#26262c", label: { de: "Platte", en: "Disc" },
      describe: { de: "Farbe der Scheibe: #26262c schwarz wie üblich, #b8323a rotes oder #3a62b8 blaues Sammlervinyl.", en: "Colour of the disc: #26262c black as usual, #b8323a red or #3a62b8 blue collector's vinyl." } },
    colour: { type: "color", default: "#e0a030", label: { de: "Etikettfarbe", en: "Label colour" },
      describe: { de: "Farbe des Etiketts: #e0a030 orange, #d8d0b8 cremeweiß, #3aa070 grün.", en: "Colour of the label: #e0a030 orange, #d8d0b8 cream, #3aa070 green." } },
    cover: { type: "color", default: "#4a78c0", label: { de: "Hüllenfarbe", en: "Sleeve colour" },
      describe: { de: "Farbe der Hülle: #4a78c0 blau, #d84a3a rot, #e8e0cc weiße Schutzhülle.", en: "Colour of the sleeve: #4a78c0 blue, #d84a3a red, #e8e0cc plain white sleeve." } },
  },
  presets: {
    "long-player": { label: { de: "Langspielplatte", en: "Long-player" }, values: { size: 7, grooves: 2, colour: "#d8d0b8" } },
    single: { label: { de: "Single", en: "Single" }, values: { size: 6, label: 4, grooves: 0, colour: "#3aa070" } },
    "in-sleeve": { label: { de: "In der Hülle", en: "In its sleeve" }, values: { sleeve: true, cover: "#d84a3a" } },
    "red-vinyl": { label: { de: "Rotes Vinyl", en: "Red vinyl" }, values: { disc: "#b8323a", colour: "#e8e0cc", grooves: 2 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "spin", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const platte = ramp(p.disc), etikett = ramp(p.colour), huelle = ramp(p.cover);
    const R = p.sleeve ? 5 : p.size, L = p.sleeve ? 3 : Math.min(p.label, p.size - 2);
    // The centre of the record, between pixels; with a sleeve the record sits up and right of the sleeve's middle
    const cx = p.sleeve ? 10 : 8, cy = p.sleeve ? 6 : 8;
    // The grooves between tracks: rings evenly between the label and the rim
    const ringe = Array.from({ length: p.grooves }, (_, i) => L + 1 + ((R - L - 1) * (i + 1)) / (p.grooves + 1));
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // The disc: dark at the rim, a lighter ring per groove, the shine as two opposed wedges along the diagonal
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy);
        if (d > R + 0.3 || d <= L) continue;
        const winkel = Math.abs(Math.atan2(dy, dx) + Math.PI / 4) % Math.PI, glanz = Math.min(winkel, Math.PI - winkel) < 0.32;
        let c = d > R - 0.7 ? platte.deep : platte.base;
        if (ringe.some(r => Math.abs(d - r) < 0.5)) c = mixRGBA(platte.base, platte.light, 0.55);
        if (glanz && d > L + 1 && d <= R - 0.7) c = d > (L + R) / 2 + 0.5 ? mixRGBA(platte.light, GLANZ, 0.5) : platte.light;
        b.set(x, y, c);
      }
      // The label with its centre hole and one printed mark that turns a quarter each frame of the spin
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
        if (d <= L + 0.3) b.set(x, y, d > L - 0.7 ? etikett.dark : etikett.base);
      }
      const [mx, my] = [[-1, -2], [1, -1], [0, 1], [-2, 0]][animation === "spin" ? f : 0];
      b.set(cx + mx, cy + my, etikett.deep);
      b.rect(cx - 1, cy - 1, 2, 2, LOCH);
      if (p.sleeve) {
        // The sleeve in front: a square of card at the bottom left, light along its top and left edge, the opening on the right
        const x0 = 1, y0 = 6, s = 9;
        for (let y = y0; y < y0 + s; y++) for (let x = x0; x < x0 + s; x++)
          b.set(x, y, y === y0 + s - 1 || x === x0 + s - 1 ? huelle.deep : y === y0 || x === x0 ? huelle.light : huelle.base);
        // A printed square on the front
        b.rect(x0 + 2, y0 + 2, 5, 5, huelle.dark);
        b.rect(x0 + 3, y0 + 3, 3, 3, etikett.base);
      }
      return b;
    };
  },
});
