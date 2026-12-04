import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLANZ = hex("#ffffff");

export const bandage = defineSprite({
  id: "bandage", category: "items",
  title: { de: "Verband", en: "Bandage" },
  description: {
    de: "Ein Pflaster oder eine Mullbinde als Pixel-Symbol für Inventar, Heilung, Arztspiele und Gesundheits-Apps: ein schräges Pflaster mit hellem Wundkissen in der Mitte, oder eine liegende Rolle Mullbinde mit gewickelten Lagen, deren Ende ein Stück abgewickelt ist. 16 × 16 Pixel.",
    en: "A plaster or a gauze bandage as a pixel icon for inventories, healing, doctor games and health apps: a slanted plaster with a light wound pad in the middle, or a lying roll of gauze with its wound layers, its end partly unwound. 16 × 16 pixels.",
  },
  params: {
    style: { type: "choice", options: ["plaster", "roll"], default: "plaster", label: { de: "Art", en: "Kind" },
      labels: { plaster: { de: "Pflaster", en: "plaster" }, roll: { de: "Mullbinde", en: "gauze roll" } },
      describe: { de: "Ein Pflaster, schräg von unten links nach oben rechts, oder eine liegende Rolle Mullbinde, die runde Seite nach vorn links.", en: "A plaster, slanting from the bottom left to the top right, or a lying roll of gauze, its round side to the front left." } },
    length: { type: "integer", min: 10, max: 14, default: 13, label: { de: "Länge", en: "Length" },
      describe: { de: "Beim Pflaster die Breite im Bild in Pixeln: 10 ein kurzes, 13 üblich, 14 ein langes. Bei der Rolle, wie weit sie hinter der runden Seite nach rechts reicht: 9 Pixel weniger, also 1 bis 5, so weit es passt.", en: "For the plaster its width in the frame in pixels: 10 a short one, 13 usual, 14 a long one. For the roll how far it reaches to the right behind its round side: 9 pixels less, so 1 to 5, as far as it fits." } },
    width: { type: "integer", min: 5, max: 8, default: 6, label: { de: "Breite", en: "Width" },
      describe: { de: "Beim Pflaster die Breite quer zum Streifen, in schrägen Pixelreihen: 5 schmal, 6 üblich, 8 ein breites Pflaster für das Knie. Bei der Rolle der Durchmesser der runden Seite: 1 Pixel mehr, also 6 bis 9.", en: "For the plaster the width across the strip, in slanted pixel rows: 5 narrow, 6 usual, 8 a wide plaster for a knee. For the roll the diameter of its round side: 1 pixel more, so 6 to 9." } },
    pad: { type: "integer", min: 1, max: 4, default: 2, label: { de: "Wundkissen", en: "Pad" },
      describe: { de: "Länge des hellen Wundkissens in der Mitte des Pflasters: 1 ein kleines Kissen, 2 üblich, 4 fast bis zu den Enden; an jedem Ende bleiben mindestens 2 Pixel zum Kleben. Bei der Rolle ohne Wirkung.", en: "Length of the light wound pad in the middle of the plaster: 1 a small pad, 2 usual, 4 almost to the ends; at least 2 pixels stay sticky at each end. No effect on the roll." } },
    tail: { type: "integer", min: 0, max: 4, default: 3, label: { de: "Abgewickelt", en: "Unwound" },
      describe: { de: "Wie viele Pixel das Ende der Mullbinde unten nach rechts abgewickelt ist: 0 eine neue, fest gewickelte Rolle, 3 üblich, 4 ein langes Ende; so viel, wie in das Bild passt. Beim Pflaster ohne Wirkung.", en: "How many pixels the end of the gauze is unwound to the right at the bottom: 0 a new, tightly wound roll, 3 usual, 4 a long end; as much as fits the frame. No effect on the plaster." } },
    holes: { type: "boolean", default: true, label: { de: "Löcher", en: "Holes" },
      describe: { de: "An: kleine Luftlöcher auf den Klebeflächen des Pflasters, bei der Rolle die gewickelten Lagen als Ring auf der runden Seite (ab Breite 7). Aus: glatt.", en: "On: small air holes on the sticky ends of the plaster; on the roll, the wound layers as a ring on its round side (from width 7). Off: smooth." } },
    colour: { type: "color", default: "#d9a77a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Pflasters oder der Binde: hautfarben #d9a77a, weiß #eeeae2 wie Mull, blau #7cc4e8 oder rosa #f0a0b8 wie ein Kinderpflaster.", en: "Colour of the plaster or the bandage: skin tone #d9a77a, white #eeeae2 like gauze, blue #7cc4e8 or pink #f0a0b8 like a children's plaster." } },
  },
  presets: {
    plaster: { label: { de: "Pflaster", en: "Plaster" }, values: { style: "plaster", length: 13, width: 6, pad: 2 } },
    "knee-plaster": { label: { de: "Kniepflaster", en: "Knee plaster" }, values: { style: "plaster", length: 14, width: 8, pad: 3 } },
    "kids-plaster": { label: { de: "Kinderpflaster", en: "Children's plaster" }, values: { style: "plaster", length: 11, width: 5, colour: "#7cc4e8", holes: false } },
    "gauze-roll": { label: { de: "Mullbinde", en: "Gauze roll" }, values: { style: "roll", length: 12, width: 7, tail: 4, colour: "#eeeae2" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), kissen = ramp("#f4f0e6");
    return () => {
      const b = new Pixels(W, H);
      if (p.style === "plaster") {
        // On the diagonal: s counts the slanted rows across the strip, t the steps along it (x - y, two per pixel)
        const w = p.width, s0 = -Math.floor((w - 1) / 2), s1 = s0 + w - 1;
        const T = p.length - 1 - Math.floor((w - 1) / 2), r = (w - 1) / 2, sm = (s0 + s1) / 2;
        // The pad leaves at least two pixels of sticky end on each side
        const P = Math.min(2 * p.pad - 1, T - r - 2);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const s = x + y - 15, t = x - y;
          if (s < s0 || s > s1) continue;
          // Rounded ends: a half circle of the strip's width at each end
          const ueber = Math.abs(t) - (T - r);
          if (ueber > 0 && ueber * ueber + (s - sm) * (s - sm) * 2 > r * r * 2 + 0.5) continue;
          const imKissen = Math.abs(t) <= P && s > s0 && s < s1;
          const z = imKissen ? kissen : c;
          let farbe = s === s0 || (imKissen && s === s0 + 1) ? z.light : s === s1 || (imKissen && s === s1 - 1) ? z.dark : z.base;
          // The pad's ends are a darker line across the strip
          if (imKissen && Math.abs(t) === P) farbe = z.dark;
          // Air holes along the middle of the sticky ends
          if (!imKissen && p.holes && s === Math.round(sm) && Math.abs(t) - P >= 3 && (Math.abs(t) - P - 3) % 4 <= 1 && Math.abs(t) <= T - r + 1) farbe = c.dark;
          b.set(x, y, farbe);
        }
        return b;
      }
      // The roll lies on its side: the round face with the wound layers in front, the rest of the roll to the right behind it
      const d = p.width + 1, R = d / 2, lang = Math.min(p.length - 9, 14 - d);
      const tail = Math.min(p.tail, 14 - d - lang);
      const x0 = Math.round((W - d - lang - tail) / 2), y0 = Math.round((H - d) / 2);
      const cx = x0 + R, cy = y0 + R, unten = y0 + d - 1;
      // The body behind: light top row, dark bottom row, its far end rounded like the face
      for (let y = y0; y <= unten; y++) for (let x = Math.floor(cx); x < x0 + d + lang; x++) {
        const dx = (x + 0.5 - (cx + lang)) / R, dy = (y + 0.5 - cy) / R;
        if (x + 0.5 > cx + lang && dx * dx + dy * dy > 1) continue;
        b.set(x, y, y === y0 ? c.light : y === unten ? c.dark : c.base);
      }
      // The unwound end: a strip two rows high lying flat to the right of the roll
      for (let k = 0; k < tail; k++) {
        const x = x0 + d + lang + k;
        b.set(x, unten - 1, c.light);
        b.set(x, unten, c.dark);
      }
      // The face: light, with a dark rim on its right half against the body, the layers as a ring, the hollow core
      for (let y = y0; y <= unten; y++) for (let x = x0; x < x0 + d; x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy);
        if (r > R) continue;
        let farbe = r > R - 1 && dx > -0.5 ? c.dark : c.light;
        if (p.holes && R >= 4 && Math.abs(r - R * 0.62) < 0.5) farbe = c.base;
        if (r < 1.1) farbe = c.deep;
        b.set(x, y, farbe);
      }
      b.set(Math.floor(cx - R * 0.5), Math.floor(cy - R * 0.5), GLANZ);
      return b;
    };
  },
});
