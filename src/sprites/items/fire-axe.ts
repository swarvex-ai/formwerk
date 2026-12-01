import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#cfd6dd"), WEISS = hex("#ffffff"), GRIFF = ramp("#2a2a30");

export const fireAxe = defineSprite({
  id: "fire-axe", category: "items",
  title: { de: "Feuerwehraxt", en: "Fire axe" },
  description: {
    de: "Eine Feuerwehraxt als Pixel-Symbol für Inventar, Feuerwehr und Rettung: ein aufrechter Stiel, oben ein lackierter Kopf mit blanker Schneide links und einem Spitzhaken oder einem flachen Nacken rechts. Im Lauf \"shine\" wandert ein Glanz die Schneide hinab. 16 × 16 Pixel.",
    en: "A fire axe as a pixel icon for inventories, fire brigades and rescue: an upright handle, at the top a painted head with a bare edge on the left and a pick or a flat poll on the right. In the \"shine\" loop a glint runs down the edge. 16 × 16 pixels.",
  },
  params: {
    handle: { type: "integer", min: 6, max: 9, default: 9, label: { de: "Stiellänge", en: "Handle length" },
      describe: { de: "Länge des Stiels unter dem Kopf in Pixelzeilen: 6 ein kurzes Handbeil, 9 eine lange Feuerwehraxt; bei langer Schneide wird er kürzer, damit alles ins Bild passt.", en: "Length of the handle below the head in pixel rows: 6 a short hatchet, 9 a long fire axe; with a long edge it gets shorter so that everything fits." } },
    edge: { type: "integer", min: 4, max: 8, default: 6, label: { de: "Schneide", en: "Edge" },
      describe: { de: "Höhe der Schneide in Pixeln: 4 schmal wie ein Beil, 6 üblich, 8 breit wie eine Bartaxt.", en: "Height of the edge in pixels: 4 narrow as on a hatchet, 6 usual, 8 wide as on a bearded axe." } },
    reach: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Blattlänge", en: "Blade reach" },
      describe: { de: "Wie weit das Blatt links vom Stiel absteht, in Pixeln: 2 kurz, 3 üblich, 4 lang.", en: "How far the blade sticks out left of the handle, in pixels: 2 short, 3 usual, 4 long." } },
    back: { type: "choice", options: ["pick", "flat"], default: "pick", label: { de: "Nacken", en: "Back" },
      labels: { pick: { de: "Spitzhaken", en: "pick" }, flat: { de: "flach", en: "flat" } },
      describe: { de: "Rückseite des Kopfes: ein spitzer Haken zum Aufbrechen wie bei der Feuerwehraxt, oder ein flacher Nacken wie bei einer Holzaxt.", en: "Back of the head: a pointed pick for breaking things open as on a fire axe, or a flat poll as on a wood axe." } },
    spike: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Hakenlänge", en: "Pick length" },
      describe: { de: "Länge des Spitzhakens rechts in Pixeln: 2 kurz, 4 lang; beim flachen Nacken ohne Wirkung.", en: "Length of the pick on the right in pixels: 2 short, 4 long; no effect with a flat back." } },
    grip: { type: "boolean", default: true, label: { de: "Griff", en: "Grip" },
      describe: { de: "An: ein dunkler Gummigriff am unteren Ende des Stiels. Aus: der Stiel ist bis unten gleich.", en: "On: a dark rubber grip at the lower end of the handle. Off: the handle is the same all the way down." } },
    head: { type: "color", default: "#c8282a", label: { de: "Kopf", en: "Head" },
      describe: { de: "Lackfarbe des Kopfes: #c8282a Feuerwehrrot, #3a3a40 schwarz, #8a8f96 blanker Stahl.", en: "Paint colour of the head: #c8282a fire-brigade red, #3a3a40 black, #8a8f96 bare steel." } },
    wood: { type: "color", default: "#a86a38", label: { de: "Stiel", en: "Handle" },
      describe: { de: "Farbe des Stiels: #a86a38 Esche, #e0b030 gelbe Glasfaser, #6a4028 dunkles Hickory.", en: "Colour of the handle: #a86a38 ash, #e0b030 yellow fibreglass, #6a4028 dark hickory." } },
  },
  presets: {
    "fire-axe": { label: { de: "Feuerwehraxt", en: "Fire axe" }, values: { back: "pick", grip: true } },
    "rescue-axe": { label: { de: "Rettungsaxt", en: "Rescue axe" }, values: { handle: 8, edge: 5, spike: 4, wood: "#e0b030" } },
    "wood-axe": { label: { de: "Holzaxt", en: "Wood axe" }, values: { edge: 7, reach: 4, back: "flat", grip: false, head: "#8a8f96", wood: "#6a4028" } },
    hatchet: { label: { de: "Beil", en: "Hatchet" }, values: { handle: 6, edge: 4, reach: 2, back: "flat", grip: false, head: "#3a3a40" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const k = ramp(p.head), s = ramp(p.wood);
    // The edge grows from the eye's three rows; the beard below gets the odd row
    const extra = p.edge - 3, auf = Math.floor(extra / 2), ab = extra - auf;
    // Rows 1 to 14 are free: the handle gets shorter when the edge would push the head out of the frame
    const stiel = Math.min(p.handle, 14 - 3 - auf);
    const hoehe = 3 + auf + stiel, oben = 1 + Math.floor((14 - hoehe) / 2), cy = oben + auf + 1;
    const unten = cy + 1 + stiel;
    const kante = 6 - p.reach;
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // Handle: two columns, light on the left; the grip covers its lower third
      const griff = p.grip ? Math.max(2, Math.round(stiel / 3)) : 0;
      for (let y = cy + 2; y <= unten; y++) {
        const g = y > unten - griff;
        b.set(7, y, g ? GRIFF.base : s.light); b.set(8, y, g ? GRIFF.dark : s.base);
      }
      // Eye: a 4 × 3 block around the handle, light on top, dark at the bottom
      for (let x = 6; x <= 9; x++) { b.set(x, cy - 1, k.light); b.set(x, cy, k.base); b.set(x, cy + 1, k.dark); }
      // Blade: each column further left reaches higher and lower; the outermost column is bare steel
      for (let d = 1; d <= p.reach; d++) {
        const x = 6 - d, o = cy - 1 - Math.round((auf * d) / p.reach), u = cy + 1 + Math.round((ab * d) / p.reach);
        for (let y = o; y <= u; y++) {
          const c = x === kante ? (y === o ? STAHL.light : STAHL.base) : y === o ? k.light : y === u ? k.dark : k.base;
          b.set(x, y, c);
        }
      }
      // Back: a pick tapering to a steel point a little below the middle, or a flat poll two columns wide
      if (p.back === "pick") {
        for (let j = 0; j < p.spike; j++) {
          const x = 10 + j, spitze = j === p.spike - 1;
          if (spitze) b.set(x, cy + 1, STAHL.base);
          else if (j === 0) { b.set(x, cy - 1, k.light); b.set(x, cy, k.base); b.set(x, cy + 1, k.dark); }
          else { b.set(x, cy, k.base); b.set(x, cy + 1, k.dark); }
        }
      } else {
        for (let y = cy - 1; y <= cy + 1; y++) { b.set(10, y, y === cy + 1 ? k.dark : k.base); b.set(11, y, k.dark); }
      }
      // Glint: runs down the edge over the four frames
      if (animation === "shine") {
        const o = cy - 1 - auf, u = cy + 1 + ab, y = o + Math.round(((u - o) * f) / 3);
        b.set(kante, y, WEISS);
      }
      return b;
    };
  },
});
