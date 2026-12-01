import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const HOLZ = ramp("#c49a68");

export const sewingKit = defineSprite({
  id: "sewing-kit", category: "items",
  title: { de: "Nähzeug", en: "Sewing kit" },
  description: {
    de: "Nähzeug als Pixel-Symbol für Inventar, Schneiderei und Handarbeit: ein Fingerhut mit Grübchen, ein Knopf mit Löchern oder eine Garnrolle mit Faden und Nadel, mit kurzem Glanz. 16 × 16 Pixel.",
    en: "A sewing kit item as a pixel icon for inventories, tailors and crafts: a thimble with dimples, a button with holes, or a spool of thread with a needle, with a brief glint. 16 × 16 pixels.",
  },
  params: {
    kind: { type: "choice", options: ["thimble", "button", "spool"], default: "spool", label: { de: "Art", en: "Kind" },
      labels: { thimble: { de: "Fingerhut", en: "thimble" }, button: { de: "Knopf", en: "button" }, spool: { de: "Garnrolle", en: "spool" } },
      describe: { de: "Ein Fingerhut aus Metall von der Seite, ein runder Knopf von vorn oder eine Holzrolle mit aufgewickeltem Garn.", en: "A metal thimble from the side, a round button from the front, or a wooden spool with thread wound on it." } },
    size: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Größe", en: "Size" },
      describe: { de: "Halbe Breite in Pixeln: 4 ein kleines Teil, 5 üblich, 6 füllt fast das ganze Feld.", en: "Half the width in pixels: 4 a small item, 5 usual, 6 fills almost the whole frame." } },
    holes: { type: "choice", options: ["2", "4"], default: "4", label: { de: "Löcher", en: "Holes" },
      labels: { "2": { de: "zwei", en: "two" }, "4": { de: "vier", en: "four" } },
      describe: { de: "Nur beim Knopf: zwei Löcher nebeneinander wie bei einem Hemdknopf oder vier wie bei einem Mantelknopf.", en: "Button only: two holes side by side as on a shirt button, or four as on a coat button." } },
    needle: { type: "boolean", default: true, label: { de: "Nadel und Faden", en: "Needle and thread" },
      describe: { de: "Bei der Garnrolle eine schräg im Garn steckende Nadel und ein lose hängendes Fadenende; beim Knopf ein Faden, der durch die Löcher genäht ist.", en: "On the spool, a needle stuck slantwise in the thread and a loose end hanging down; on the button, a thread stitched through the holes." } },
    colour: { type: "color", default: "#c0392b", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe von Garn und Knopf: #c0392b rot, #2e5aa8 blau, #f2ead8 weiß, #8a5a3a ein Hornknopf.", en: "Colour of the thread and the button: #c0392b red, #2e5aa8 blue, #f2ead8 white, #8a5a3a a horn button." } },
    metal: { type: "color", default: "#c9ced6", label: { de: "Metall", en: "Metal" },
      describe: { de: "Farbe von Fingerhut und Nadel: #c9ced6 Silber oder Stahl, #d8b04a Messing.", en: "Colour of the thimble and the needle: #c9ced6 silver or steel, #d8b04a brass." } },
  },
  presets: {
    thimble: { label: { de: "Fingerhut", en: "Thimble" }, values: { kind: "thimble" } },
    "coat-button": { label: { de: "Mantelknopf", en: "Coat button" }, values: { kind: "button", colour: "#8a5a3a", holes: "4", size: 6, needle: false } },
    "shirt-button": { label: { de: "Hemdknopf", en: "Shirt button" }, values: { kind: "button", colour: "#f2ead8", holes: "2", size: 4 } },
    spool: { label: { de: "Garnrolle", en: "Spool" }, values: { kind: "spool", colour: "#2e5aa8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), m = ramp(p.metal), weiss = hex("#ffffff"), s = p.size;
    // Shading by column: light on the left two columns, dark on the right two
    const spalte = (x: number, links: number, rechts: number, r: Ramp) => x < links + 2 ? r.light : x > rechts - 2 ? r.dark : r.base;
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      let gx = 8, gy = 8;
      if (p.kind === "thimble") {
        // Side view: a rolled rim at the bottom, a body that narrows a little upwards and a domed top, dimpled all over
        const hoch = Math.round(1.5 * s + 3), unten = 13, oben = unten - hoch + 1;
        for (let y = oben; y <= unten; y++) {
          const r = y - oben, ein = r === 0 ? 2 : r === 1 ? 1 : r < hoch / 2 ? 1 : 0, rand = y >= unten - 1;
          const l = 8 - s + ein - (rand ? 1 : 0), re = 8 + s - 1 - ein + (rand ? 1 : 0);
          for (let x = l; x <= re; x++) {
            let col = spalte(x, l, re, m);
            if (rand) col = y === unten - 1 ? (x > re - 1 ? m.base : m.light) : x > re - 2 ? m.deep : m.dark;
            else if (r > 0 && x > l + 1 && x < re - 1 && (x + y) % 2 === 0 && y % 2 === 0) col = m.dark;
            b.set(x, y, col);
          }
        }
        gx = 8 - s + 2; gy = oben + 2;
      } else if (p.kind === "button") {
        // From the front: a raised rim round a flat dished face, with two or four holes in the middle
        const r = s + 1;
        b.ellipse(8, 8, r, r, c);
        b.ellipse(8, 8, r - 1.5, r - 1.5, { ...c, light: c.dark, dark: c.light });
        const loecher: [number, number][] = p.holes === "2" ? [[6, 7], [9, 7], [6, 8], [9, 8]] : [[6, 6], [9, 6], [6, 9], [9, 9]];
        for (const [x, y] of loecher) b.set(x, y, c.deep);
        if (p.needle) {
          // The thread stitched through the holes: a bar between two holes, two parallel bars between four
          const faden = ramp(p.colour === "#f2ead8" ? "#6a6058" : "#f2ead8");
          if (p.holes === "2") { b.rect(7, 7, 2, 1, faden.light); b.rect(7, 8, 2, 1, faden.base); }
          else { b.rect(7, 6, 2, 1, faden.light); b.rect(7, 9, 2, 1, faden.base); }
        }
        gx = 8 - Math.round(r * 0.5); gy = 8 - Math.round(r * 0.6);
      } else {
        // Side view: wooden flanges at top and bottom, the wound thread between them with the winding as rows
        const hoch = Math.round(1.6 * s + 3), unten = 13, oben = unten - hoch + 1;
        b.part(8 - s - 1, oben, 2 * s + 2, 2, HOLZ, true);
        b.part(8 - s - 1, unten - 1, 2 * s + 2, 2, HOLZ, true);
        const l = 8 - s + 1, re = 8 + s - 2;
        for (let y = oben + 2; y <= unten - 2; y++) for (let x = l; x <= re; x++) b.set(x, y, (y - oben) % 2 === 1 && x >= l + 2 && x <= re - 2 ? c.dark : spalte(x, l, re, c));
        gx = l + 1; gy = oben + 3;
        if (p.needle) {
          // A needle stuck slantwise through the winding, its eye up and to the right, and a loose thread end
          const n = Math.min(hoch - 5, 2 * s - 2);
          for (let k = 0; k < n; k++) b.set(l + 2 + k, unten - 3 - Math.round(k * (hoch - 6) / Math.max(1, n - 1)), k === n - 1 ? m.dark : m.light);
          for (let y = oben + 4; y <= Math.min(12, oben + 4 + Math.ceil(s / 2) + 1); y++) b.set(re + 1, y, c.base);
        }
      }
      // The glint: a little star that flares up and fades in the shine animation
      const g = animation === "shine" ? [0, 1, 2, 1][f] : 0;
      if (g >= 1) b.set(gx, gy, weiss);
      if (g >= 2) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (b.alpha(gx + dx, gy + dy) > 0) b.set(gx + dx, gy + dy, weiss);
      return b;
    };
  },
});
