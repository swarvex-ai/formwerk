import { hex, Pixels, ramp } from "../../core/pixels";
import { rng } from "../../core/rng";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLANZ = hex("#ffffff");

export const soap = defineSprite({
  id: "soap", category: "items",
  title: { de: "Seife", en: "Soap" },
  description: {
    de: "Ein Stück Seife als Pixel-Symbol für Inventar, Badezimmer und Hygiene-Apps: ein Riegel oder ein ovales Stück von schräg oben, mit hellerer Oberseite, auf Wunsch mit eingeprägter Rille, in einer Seifenschale und mit Schaumblasen. Im Lauf \"foam\" steigen die Blasen auf. 16 × 16 Pixel.",
    en: "A bar of soap as a pixel icon for inventories, bathrooms and hygiene apps: a bar or an oval cake seen from above at an angle, with a lighter top, a stamped groove if you like, in a soap dish and with foam bubbles. In the \"foam\" loop the bubbles rise. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 8, max: 12, default: 10, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Seife in Pixeln: 8 ein kleines Gästeseifchen, 10 üblich, 12 ein großer Riegel Kernseife.", en: "Length of the soap in pixels: 8 a small guest soap, 10 usual, 12 a big bar of household soap." } },
    depth: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Tiefe", en: "Depth" },
      describe: { de: "Wie tief die Oberseite von schräg oben wirkt, in Pixelzeilen: 2 schmal, 3 üblich, 4 ein breites Stück.", en: "How deep the top looks from above at an angle, in pixel rows: 2 narrow, 3 usual, 4 a wide cake." } },
    thickness: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Dicke", en: "Thickness" },
      describe: { de: "Höhe der Vorderseite in Pixelzeilen: 2 ein abgenutztes, dünnes Stück, 3 üblich, 4 ein neuer, dicker Riegel.", en: "Height of the front in pixel rows: 2 a worn, thin piece, 3 usual, 4 a new, thick bar." } },
    shape: { type: "choice", options: ["bar", "oval"], default: "bar", label: { de: "Form", en: "Shape" },
      labels: { bar: { de: "Riegel", en: "bar" }, oval: { de: "oval", en: "oval" } },
      describe: { de: "Form der Seife: ein Riegel mit abgerundeten Ecken, oder ein ovales Stück wie eine Feinseife.", en: "Shape of the soap: a bar with rounded corners, or an oval cake like a fine toilet soap." } },
    stamp: { type: "boolean", default: true, label: { de: "Prägung", en: "Stamp" },
      describe: { de: "An: eine eingeprägte Rille längs über die Mitte der Oberseite (ab Länge 9 und Tiefe 3). Aus: eine glatte, benutzte Seife.", en: "On: a stamped groove along the middle of the top (from length 9 and depth 3). Off: a smooth, used soap." } },
    dish: { type: "boolean", default: true, label: { de: "Seifenschale", en: "Soap dish" },
      describe: { de: "An: die Seife liegt in einer flachen Porzellanschale, 4 Pixel breiter als die Seife (bei Länge 12 nur 2). Aus: sie liegt frei.", en: "On: the soap lies in a flat china dish, 4 pixels wider than the soap (2 at length 12). Off: it lies on its own." } },
    bubbles: { type: "integer", min: 0, max: 5, default: 3, label: { de: "Blasen", en: "Bubbles" },
      describe: { de: "Schaumblasen über der Seife: 0 eine trockene Seife, 3 üblich, 5 viel Schaum.", en: "Foam bubbles above the soap: 0 a dry soap, 3 usual, 5 lots of foam." } },
    colour: { type: "color", default: "#f0a8c0", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Seife: #f0a8c0 rosa, #a8d8a0 grün wie Olivenseife, #f0e0b0 cremefarben, #a0c8f0 blau.", en: "Colour of the soap: #f0a8c0 pink, #a8d8a0 green like olive soap, #f0e0b0 cream, #a0c8f0 blue." } },
  },
  presets: {
    rose: { label: { de: "Rosenseife", en: "Rose soap" }, values: { colour: "#f0a8c0", shape: "oval", stamp: true } },
    household: { label: { de: "Kernseife", en: "Household soap" }, values: { colour: "#f0e0b0", length: 12, thickness: 4, dish: false, bubbles: 0 } },
    guest: { label: { de: "Gästeseife", en: "Guest soap" }, values: { colour: "#a0c8f0", length: 8, depth: 2, thickness: 2, shape: "oval", stamp: false } },
    lather: { label: { de: "Eingeseift", en: "Lathered" }, values: { colour: "#a8d8a0", thickness: 2, stamp: false, bubbles: 5 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "foam", frames: 4, fps: 4, loop: true }],
  grounded: false,
  build(p, seed) {
    const seife = ramp(p.colour), schale = ramp("#d8dce4"), blase = ramp("#e4f2fc");
    const L = p.length, D = p.depth, T = p.thickness;
    const x0 = Math.floor((W - L) / 2);
    // Unterkante der Seife: in der Schale eine Zeile höher
    const unten = p.dish ? 12 : 13, oben = unten - T - D + 1;
    // Blasen: Spalte, Startzeile und Größe aus einem eigenen Zufallsstrom
    const r = rng(seed + 1);
    const blasen = Array.from({ length: p.bubbles }, (_, i) => ({
      x: x0 + 1 + Math.round(((i + 0.25 + 0.5 * r()) / p.bubbles) * (L - 3)),
      phase: (i * 3 + Math.floor(r() * 2)) % 4,
      gross: i % 2 === 0,
    }));
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // Seifenschale: Rand breiter als die Seife (bei Länge 12 nur 1 Pixel je Seite), darunter ein schmaler Fuß
      if (p.dish) {
        const u = Math.min(2, x0 - 1);
        b.rect(x0 - u, 12, L + 2 * u, 1, schale.light);
        b.rect(x0 - u, 13, L + 2 * u, 1, schale.base);
        b.set(x0 - u, 12, schale.base);
        b.set(x0 + L - 1 + u, 12, schale.base);
        b.rect(x0, 14, L, 1, schale.dark);
      }
      // Eine Zeile der Seife: beim Riegel nur die Ecken gerundet, beim Oval nach außen schmaler
      const zeile = (y: number, i: number, n: number, c: (typeof seife)[keyof typeof seife]) => {
        const rand = i === 0 || i === n - 1;
        const ein = p.shape === "oval" ? (rand ? 2 : i === 1 || i === n - 2 ? 1 : 0) : rand ? 1 : 0;
        b.rect(x0 + ein, y, L - 2 * ein, 1, c);
      };
      // Oberseite hell, Vorderseite mittel, unterste Zeile dunkel
      for (let i = 0; i < D; i++) zeile(oben + i, i, D + T, seife.light);
      for (let i = 0; i < T; i++) zeile(oben + D + i, D + i, D + T, i === T - 1 ? seife.dark : seife.base);
      // Glanzpunkt vorn links auf der Oberseite
      b.set(x0 + (p.shape === "oval" ? 2 : 1), oben + (D > 2 ? 1 : 0), GLANZ);
      // Prägung: eine Rille längs über die Oberseite
      if (p.stamp && L >= 9 && D >= 3) {
        b.rect(x0 + 3, oben + 1, L - 6, 1, seife.base);
        if (D >= 4) b.rect(x0 + 3, oben + 2, L - 6, 1, seife.base);
      }
      // Schaumblasen sitzen auf der Oberseite und steigen im Lauf "foam" eine Zeile pro Bild, dann beginnen sie unten neu
      for (const bl of blasen) {
        const schritt = animation === "foam" ? (bl.phase + f) % 4 : bl.phase;
        const y = oben - schritt;
        if (bl.gross) {
          b.rect(bl.x, y - 1, 2, 2, blase.base);
          b.set(bl.x, y - 1, GLANZ);
        } else b.set(bl.x, y, blase.light);
      }
      return b;
    };
  },
});
