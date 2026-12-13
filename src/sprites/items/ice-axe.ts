import { hex, Pixels, ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#b8c2cc"), WEISS = hex("#ffffff"), GRIFF = ramp("#4a4a54");

export const iceAxe = defineSprite({
  id: "ice-axe", category: "items",
  title: { de: "Eispickel", en: "Ice axe" },
  description: {
    de: "Ein Eispickel als Pixel-Symbol für Inventar, Bergsteigen und Klettern: ein schräger Schaft von unten links nach oben rechts mit einer Stahlspitze unten, oben quer darauf der Kopf mit einer gebogenen Haue nach links oben und einer Schaufel oder einem Hammer nach rechts unten, wahlweise mit Handschlaufe. Im Lauf \"shine\" wandert ein Glanz die Haue entlang. 16 × 16 Pixel.",
    en: "An ice axe as a pixel icon for inventories, mountaineering and climbing: a slanted shaft from bottom left to top right with a steel spike at the bottom, across its top the head with a curved pick towards the top left and an adze or a hammer towards the bottom right, optionally with a wrist leash. In the \"shine\" loop a glint runs along the pick. 16 × 16 pixels.",
  },
  params: {
    shaft: { type: "integer", min: 5, max: 8, default: 7, label: { de: "Schaftlänge", en: "Shaft length" },
      describe: { de: "Länge des Schafts unter dem Kopf in Pixeln entlang der Schräge, ohne die Spitze: 5 ein kurzes Eisgerät zum Steileisklettern, 7 ein Pickel für Gletschertouren, 8 ein langer Wanderpickel.", en: "Length of the shaft below the head in pixels along the slant, without the spike: 5 a short ice tool for steep ice, 7 an axe for glacier tours, 8 a long walking axe." } },
    pick: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Haue", en: "Pick" },
      describe: { de: "Wie weit die Haue vom Kopf absteht, in Pixeln: 3 kurz, 4 üblich, 5 lang; beim längsten Schaft und gerader Haue wird sie eins kürzer, damit alles ins Bild passt.", en: "How far the pick reaches out from the head, in pixels: 3 short, 4 usual, 5 long; with the longest shaft and a straight pick it gets one shorter so that everything fits." } },
    droop: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Krümmung", en: "Droop" },
      describe: { de: "Wie viele Pixel die Spitze der Haue zum Schaft hin gebogen ist: 0 fast gerade wie beim klassischen Pickel, 1 üblich, 2 stark gebogen wie beim Eisgerät.", en: "How many pixels the tip of the pick curves towards the shaft: 0 almost straight as on a classic axe, 1 usual, 2 strongly curved as on an ice tool." } },
    back: { type: "choice", options: ["adze", "hammer"], default: "adze", label: { de: "Rückseite", en: "Back" },
      labels: { adze: { de: "Schaufel", en: "adze" }, hammer: { de: "Hammer", en: "hammer" } },
      describe: { de: "Rückseite des Kopfes: eine breite Schaufel zum Stufenschlagen wie beim Pickel, oder ein Hammerkopf zum Einschlagen von Eisschrauben und Haken.", en: "Back of the head: a broad adze for cutting steps as on a mountaineering axe, or a hammer head for driving in ice screws and pegs." } },
    leash: { type: "boolean", default: false, label: { de: "Handschlaufe", en: "Leash" },
      describe: { de: "An: eine Handschlaufe hängt in der Mitte rechts am Schaft. Aus: der Schaft ist frei.", en: "On: a wrist leash hangs from the middle of the shaft on its right. Off: the shaft is bare." } },
    grip: { type: "boolean", default: true, label: { de: "Griff", en: "Grip" },
      describe: { de: "An: ein dunkler Gummigriff über der Spitze. Aus: der Schaft ist bis unten gleich.", en: "On: a dark rubber grip above the spike. Off: the shaft is the same all the way down." } },
    shaftColour: { type: "color", default: "#2c6fb0", label: { de: "Schaft", en: "Shaft" },
      describe: { de: "Farbe des Schafts: #2c6fb0 blau eloxiertes Aluminium, #e0a020 gelb, #a86a38 Esche bei alten Pickeln.", en: "Colour of the shaft: #2c6fb0 blue anodised aluminium, #e0a020 yellow, #a86a38 ash on old axes." } },
    strap: { type: "color", default: "#d03a30", label: { de: "Schlaufe", en: "Strap" },
      describe: { de: "Farbe der Handschlaufe: #d03a30 rot, #e8c020 gelb, #303438 schwarz; ohne Schlaufe ohne Wirkung.", en: "Colour of the wrist leash: #d03a30 red, #e8c020 yellow, #303438 black; no effect without a leash." } },
  },
  presets: {
    "walking-axe": { label: { de: "Wanderpickel", en: "Walking axe" }, values: { shaft: 8, droop: 0, leash: true, grip: false } },
    "ice-tool": { label: { de: "Eisgerät", en: "Ice tool" }, values: { shaft: 5, pick: 5, droop: 2, back: "hammer", shaftColour: "#e0a020" } },
    classic: { label: { de: "Alter Holzpickel", en: "Classic wooden axe" }, values: { shaft: 8, pick: 4, droop: 0, grip: false, shaftColour: "#a86a38" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const s = ramp(p.shaftColour), g = ramp(p.strap);
    // Drawn on the diagonals a = x + y and c = x − y: the shaft runs along a = 0..1 from the spike (c = −shaft) up to
    // the head at c = 0; the head lies across it along c = 1..3, the pick towards small a, the back towards large a
    // A long shaft with a straight pick would leave the frame: the pick then gets one pixel shorter
    const S = 2 * p.shaft, P = 2 * Math.min(p.pick, 12 - p.shaft + p.droop), hang = (a: number) => Math.round(2 * p.droop * (-a / P) ** 2);
    // The pick's band at a: its lower and upper diagonal
    const band = (a: number) => { const h = hang(a), dick = a > -P / 2 ? 3 : a > -P + 2 ? 2 : 1; return [1 - h, 1 - h + dick - 1]; };
    // Glint on the pick in frame f: from the head out to the tip, on the highest diagonal that has a pixel at a
    const glanz = (f: number) => {
      for (let a = -2 - Math.round(((P - 3) * f) / 3); ; a++) {
        const [u, o] = band(a), c = (a + o) & 1 ? o - 1 : o;
        if (c >= u) return [a, c];
      }
    };
    const farbe = (a: number, c: number, f: number, shine: boolean): RGBA | null => {
      // Shaft: light on the upper left (a = 0); steel ferrule and spike at the bottom, a dark grip above them
      if (a >= 0 && a <= 1 && c <= 0 && c >= -S) {
        if (c <= -S + 2) return a === 0 ? STAHL.light : STAHL.dark;
        const griff = p.grip && c <= -S + 2 + 2 * Math.max(2, Math.round(p.shaft / 3));
        return griff ? (a === 0 ? GRIFF.base : GRIFF.dark) : a === 0 ? s.light : s.base;
      }
      if (a === 0 && c === -S - 2) return STAHL.base;
      // Head block over the shaft, three diagonals thick
      if (a >= -1 && a <= 2 && c >= 1 && c <= 3) return c === 3 ? STAHL.light : c === 2 ? STAHL.base : STAHL.dark;
      // Pick: sinks by droop towards the tip and thins to one diagonal; teeth in the deep tone on its lower edge
      if (a < -1 && a >= -P) {
        const [unten, oben] = band(a);
        if (c > oben || c < unten) return null;
        if (shine) { const [ga, gc] = glanz(f); if (a === ga && c === gc) return WEISS; }
        if (c === oben) return unten === oben ? STAHL.base : STAHL.light;
        if (c === unten) return a % 4 === 0 ? STAHL.deep : STAHL.dark;
        return STAHL.base;
      }
      // Back: an adze widening to a flat edge, or a hammer block
      if (p.back === "adze" && a > 2 && a <= 6) {
        if (a >= 5) return c >= 0 && c <= 3 ? (c === 3 ? STAHL.light : c === 0 ? STAHL.dark : STAHL.base) : null;
        return c >= 1 && c <= 3 ? (c === 3 ? STAHL.light : c === 1 ? STAHL.dark : STAHL.base) : null;
      }
      if (p.back === "hammer" && a > 2 && a <= 5) {
        if (a >= 4) return c >= -1 && c <= 4 ? (c >= 4 ? STAHL.light : c <= 0 ? STAHL.deep : STAHL.dark) : null;
        return c >= 1 && c <= 3 ? STAHL.dark : null;
      }
      // Leash: a strap from the middle of the shaft hanging down along its right side
      if (p.leash) {
        const m = -p.shaft;
        if ((a === 2 && c >= m - 3 && c <= m) || (a === 3 && c >= m - 6 && c <= m - 1)) return c <= m - 3 ? g.dark : g.base;
      }
      return null;
    };
    const bild = (f: number, shine: boolean) => {
      const punkte: [number, number, RGBA][] = [];
      for (let a = -20; a <= 20; a++) for (let c = -20; c <= 20; c++) {
        if ((a + c) & 1) continue;
        const k = farbe(a, c, f, shine);
        if (k) punkte.push([(a + c) / 2, (a - c) / 2, k]);
      }
      return punkte;
    };
    // Centre the still drawing once and reuse the offset for every frame
    const ruhe = bild(0, false);
    const xs = ruhe.map((q) => q[0]), ys = ruhe.map((q) => q[1]);
    const dx = Math.floor((15 - Math.min(...xs) - Math.max(...xs)) / 2), dy = Math.floor((15 - Math.min(...ys) - Math.max(...ys)) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      for (const [x, y, k] of bild(f, animation === "shine")) b.set(x + dx, y + dy, k);
      return b;
    };
  },
});
