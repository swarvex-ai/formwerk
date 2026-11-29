import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHUHE = ramp("#3a2a30"), AUGE = hex("#201828"), SEIL = ramp("#c8b07a"), STEIN = ramp("#8c8c94"), HOLZ = ramp("#9a7044"), KRAUT = ramp("#5a9e3c");
// grind: where the pestle sits in each frame (x, y offset): up-left, up-right, down-right, down-left
const KREIS = [[-1, -1], [0, -1], [0, 0], [-1, 0]];

export const herbalist = defineSprite({
  id: "herbalist", category: "characters",
  title: { de: "Kräuterkundige", en: "Herbalist" },
  description: {
    de: "Eine Heilkundige im langen Umhang mit Kapuze, Tasche an der Hüfte und einem Kräuterzweig, in vier Richtungen mit Stehen, Laufen und Mörsern: beim Mörsern hält sie einen kleinen Mörser vor dem Bauch und lässt den Stößel kreisen. Kapuze, Tasche, Kräuter und alle Farben frei wählbar. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A healer in a long hooded cloak with a satchel at the hip and a sprig of herbs, in four directions standing, walking and grinding: when grinding she holds a small mortar in front of the belly and circles the pestle in it. Hood, satchel, herbs and every colour as you like. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    hood: { type: "choice", options: ["up", "down"], default: "up", label: { de: "Kapuze", en: "Hood" },
      labels: { up: { de: "auf", en: "up" }, down: { de: "unten", en: "down" } },
      describe: { de: "Kapuze über dem Kopf (Gesicht im Schatten, Haar verdeckt) oder auf den Schultern (Haar sichtbar, eine Falte von 1 Pixel hinter dem Hals).", en: "The hood over the head (face in its shadow, hair hidden) or down on the shoulders (hair showing, a 1-pixel hood fold behind the neck)." } },
    satchel: { type: "boolean", default: true, label: { de: "Tasche", en: "Satchel" },
      describe: { de: "Eine Tasche an der rechten Hüfte, mit einem Riemen schräg über die Brust von der linken Schulter; von hinten sieht man nur den Riemen.", en: "A satchel on the right hip with a strap across the chest from the left shoulder; from behind only the strap shows." } },
    herbs: { type: "boolean", default: true, label: { de: "Kräuter", en: "Herbs" },
      describe: { de: "Ein grüner Zweig von 3 Pixeln, der aus der Tasche ragt, oder ohne Tasche aus dem Gürtel.", en: "A green sprig of 3 pixels sticking out of the satchel, or out of the belt when there is no satchel." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, nur bei abgesetzter Kapuze sichtbar.", en: "Colour of the hair, seen only with the hood down." } },
    cloak: { type: "color", default: "#4e6a44", label: { de: "Umhang", en: "Cloak" },
      describe: { de: "Farbe von Umhang und Kapuze, meist Wolle in Grün, Braun oder ungebleichtem Leinen.", en: "Colour of the cloak and hood, usually wool in green, brown or unbleached linen." } },
    satchelColour: { type: "color", default: "#7a5634", label: { de: "Taschenfarbe", en: "Satchel colour" },
      describe: { de: "Farbe von Tasche und Riemen, meist Leder.", en: "Colour of the satchel and its strap, usually leather." } },
  },
  presets: {
    herbalist: { label: { de: "Kräuterkundige", en: "Herbalist" }, values: { hood: "up" } },
    healer: { label: { de: "Heilerin", en: "Healer" }, values: { hood: "down", cloak: "#e2dccb", satchelColour: "#8a3a32" } },
    druid: { label: { de: "Druide", en: "Druid" }, values: { cloak: "#5a4630", herbs: true, satchel: false } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "grind", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), mantel = ramp(p.cloak), h = ramp(p.hairColour), t = ramp(p.satchelColour);
    // hair and satchel without a highlight, so the sheet keeps to a small palette
    const haar = { ...h, light: h.base }, tasche = { ...t, light: t.base };
    const kapuze = p.hood === "up", trageTasche = p.satchel, kraut = p.herbs;

    // A small grey bowl, 4 × 3, with its dark opening on top; x, y its top-left pixel
    const moerser = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 4, 2, STEIN.base); b.rect(x + 1, y, 2, 1, STEIN.deep);
      b.rect(x + 1, y + 2, 2, 1, STEIN.deep);
    };
    // The pestle: a 1 × 3 stick from (x, y) down into the bowl
    const stoessel = (b: Pixels, x: number, y: number) => { b.set(x, y, HOLZ.light); b.set(x, y + 1, HOLZ.light); b.set(x, y + 2, HOLZ.dark); };
    // A 3-pixel sprig growing up and to the side from (x, y)
    const zweig = (b: Pixels, x: number, y: number, seite: number) => { b.set(x, y, KRAUT.dark); b.set(x, y - 1, KRAUT.base); b.set(x + seite, y - 2, KRAUT.base); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", mahlen = animation === "grind";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : !mahlen && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, saum = gehen ? [1, 0, -1, 0][f] : 0;
      // the satchel hangs on the far (right) hip and peeks out behind the cloak
      if (trageTasche) { b.part(5, 19 + hub, 4, 4, tasche); if (kraut) zweig(b, 6, 18 + hub, -1); }
      b.part(10 - schritt, 29, 3, 2, SCHUHE); b.part(12 + schritt, 29, 3, 2, SCHUHE);
      b.part(7 + saum, 21, 10, 8, mantel);
      b.part(8, 15 + hub, 8, 8, mantel);
      b.rect(8, 18 + hub, 8, 1, SEIL.base);
      if (kraut && !trageTasche) zweig(b, 9, 17 + hub, -1);
      // head: the hood over it, or bare with the hood folded at the back of the neck
      if (kapuze) { b.part(8, 7 + hub, 10, 10, mantel, true); b.part(13, 9 + hub, 5, 6, haut, true); b.rect(13, 9 + hub, 5, 1, mantel.dark); }
      else {
        b.part(9, 9 + hub, 8, 7, haut, true);
        b.rect(9, 8 + hub, 7, 2, haar.base); b.part(8, 9 + hub, 3, 5, haar);
        b.rect(8, 16 + hub, 2, 1, mantel.dark);
      }
      b.set(15, 11 + hub, AUGE);
      // the strap runs over the near (left) shoulder towards the far hip
      if (trageTasche) for (let y = 15; y < 18; y++) b.set(y < 17 ? 12 : 11, y + hub, tasche.dark);
      if (mahlen) {
        const [dx, dy] = KREIS[f], px = 20 + dx, py = 17 + dy;
        // the near arm reaches forward to the pestle, the far hand holds the mortar from below
        moerser(b, 18, 18 + hub); stoessel(b, px, py); b.rect(18, 21 + hub, 3, 1, haut.dark);
        b.part(11, 15 + hub, 4, 3, mantel); b.part(14, py - 1, px - 15, 2, mantel); b.rect(px - 1, py - 1, 2, 1, haut.base);
      } else {
        const sw = gehen ? -schritt / 2 : 0;
        b.part(11 + sw, 15 + hub, 3, 5, mantel); b.part(11 + sw, 20 + hub, 3, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", mahlen = animation === "grind", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : !mahlen && f === 1 ? 1 : 0;
      // her right side: screen left seen from the front, screen right seen from behind
      const sx = (x: number, w: number) => (hinten ? W - x - w : x);
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0, saum = gehen ? [-1, 0, 1, 0][f] : 0;
      b.part(8, 29 + links, 3, 2, SCHUHE); b.part(13, 29 + rechts, 3, 2, SCHUHE);
      b.part(6 + saum, 21, 12, 8, mantel);
      b.part(7, 15 + hub, 10, 8, mantel);
      b.rect(7, 18 + hub, 10, 1, SEIL.base);
      // head
      if (kapuze) {
        b.part(6, 6 + hub, 12, 11, mantel, true);
        if (hinten) b.rect(11, 6 + hub, 2, 8, mantel.dark);
        else { b.part(9, 9 + hub, 6, 6, haut, true); b.rect(9, 9 + hub, 6, 1, mantel.dark); }
      } else if (hinten) {
        b.part(8, 8 + hub, 8, 8, haar, true);
        b.rect(7, 16 + hub, 10, 1, mantel.dark);
      } else {
        b.part(8, 9 + hub, 8, 7, haut, true);
        b.part(8, 7 + hub, 8, 3, haar);
        b.rect(7, 16 + hub, 10, 1, mantel.dark);
      }
      if (!hinten) { b.set(10, 12 + hub, AUGE); b.set(13, 12 + hub, AUGE); b.rect(11, 14 + hub, 2, 1, haut.dark); }
      // the strap from her left shoulder down to the satchel on her right hip
      if (trageTasche) for (let i = 0; i < 7; i++) b.set(sx(15 - i, 1), 15 + hub + Math.round((i * 3) / 6), tasche.dark);
      if (trageTasche && !hinten) { b.part(7, 19 + hub, 4, 4, tasche); b.rect(7, 19 + hub, 4, 1, tasche.dark); }
      if (kraut && !hinten) zweig(b, trageTasche ? 8 : 9, trageTasche ? 18 + hub : 17 + hub, -1);
      if (mahlen) {
        const [dx, dy] = KREIS[f];
        if (hinten) {
          // from behind only the elbows show, the pestle arm's elbow follows the circle
          b.part(5, 16 + hub, 2, 3, mantel); b.part(17 + dx, 16 + hub + dy, 2, 3, mantel);
        } else {
          const px = 12 + dx, py = 18 + dy;
          b.part(16, 15 + hub, 2, 4, mantel); b.part(14, 19 + hub, 2, 2, haut);
          moerser(b, 10, 18 + hub); stoessel(b, px, py);
          b.part(6, 15 + hub, 2, 3, mantel); b.rect(8, py, px - 9, 1, mantel.dark);
          b.set(px - 1, py - 1, haut.base); b.set(px, py - 1, haut.base);
        }
      } else {
        const sw = gehen ? [-1, 0, 1, 0][f] : 0;
        b.part(5, 15 + hub + sw, 2, 5, mantel); b.part(4, 20 + hub + sw, 3, 2, haut);
        b.part(17, 15 + hub - sw, 2, 5, mantel); b.part(17, 20 + hub - sw, 3, 2, haut);
      }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
