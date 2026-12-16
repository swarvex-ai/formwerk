import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
// Width of the crown in pixels: narrow for the tall top hat
const KRONE: Record<string, number> = { "top-hat": 6, bowler: 8, boater: 8 };

// Rows of the hat, one character per pixel: T the top of the crown, c its side, n the ribbon, r the brim seen from
// above, u its dark front edge; the crown spans the middle KRONE columns, the brim reaches `rand` columns past it
function zeilen(style: string, hoehe: number, rand: number, band: boolean) {
  const k = KRONE[style], w = k + 2 * rand, out: string[] = [];
  const reihe = (krone: string, seite: string, inset = 0) =>
    seite.repeat(rand) + ".".repeat(inset) + krone.repeat(k - 2 * inset) + ".".repeat(inset) + seite.repeat(rand);
  const n = band ? "n" : "c";
  if (style === "bowler") {
    out.push(reihe("T", ".", 2), reihe("T", ".", 1));
    for (let i = 0; i < 1 + hoehe; i++) out.push(reihe("c", "."));
  } else {
    out.push(reihe("T", ".", 1), ".".repeat(rand) + "c" + "T".repeat(k - 2) + "c" + ".".repeat(rand));
    for (let i = 0; i < (style === "boater" ? hoehe : 2 + hoehe); i++) out.push(reihe("c", "."));
  }
  const baender = style === "bowler" ? 1 : 2;
  for (let i = 0; i < baender; i++) out.push(reihe(n, "."));
  // The brim: a flat ellipse for the boater, curled up at both ends for the top hat and the bowler
  const letzte = out.length - 1;
  const setze = (y: number, x: number, ch: string) => { out[y] = out[y].slice(0, x) + ch + out[y].slice(x + 1); };
  if (style === "boater") {
    for (let x = 1; x < rand; x++) { setze(letzte - 1, x, "r"); setze(letzte - 1, w - 1 - x, "r"); }
    for (let x = 0; x < rand; x++) { setze(letzte, x, "r"); setze(letzte, w - 1 - x, "r"); }
    out.push("r".repeat(w), "." + "u".repeat(w - 2) + ".");
  } else {
    setze(letzte - 1, 0, "r"); setze(letzte - 1, w - 1, "r");
    for (let x = 0; x < rand; x++) { setze(letzte, x, "r"); setze(letzte, w - 1 - x, "r"); }
    out.push("." + "r".repeat(w - 2) + ".", ".." + "u".repeat(w - 4) + "..");
  }
  return out;
}

export const hat = defineSprite({
  id: "hat", category: "items",
  title: { de: "Hut", en: "Hat" },
  description: {
    de: "Ein Hut von vorn und leicht von oben als Pixel-Symbol für Inventare, Kostüme, Hutläden und Zauberer: ein hoher Zylinder, eine runde Melone oder ein flacher Strohhut, mit Hutband und Krempe. 16 × 16 Pixel.",
    en: "A hat seen from the front and a little from above as a pixel icon for inventories, costumes, hat shops and magicians: a tall top hat, a round bowler or a flat straw boater, with a ribbon and a brim. 16 × 16 pixels.",
  },
  params: {
    style: { type: "choice", options: ["top-hat", "bowler", "boater"], default: "top-hat", label: { de: "Form", en: "Style" },
      labels: { "top-hat": { de: "Zylinder", en: "top hat" }, bowler: { de: "Melone", en: "bowler" }, boater: { de: "Strohhut", en: "boater" } },
      describe: { de: "Form des Huts: ein hoher Zylinder mit gerader Krone, eine Melone mit runder Kuppel oder ein flacher Strohhut mit breiter, gerader Krempe.", en: "Shape of the hat: a tall top hat with a straight crown, a bowler with a round dome or a flat straw boater with a wide, straight brim." } },
    height: { type: "integer", min: 0, max: 4, default: 2, label: { de: "Höhe", en: "Height" },
      describe: { de: "Wie viele Pixel die Krone höher ist als die niedrigste Form: 0 niedrig, 2 üblich, 4 ein hoher Zauberhut beim Zylinder.", en: "How many pixels taller the crown is than the lowest form: 0 low, 2 usual, 4 a tall magician's hat for the top hat." } },
    brim: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Krempe", en: "Brim" },
      describe: { de: "Wie weit die Krempe auf jeder Seite über die Krone ragt, in Pixeln: 1 schmal wie bei der Melone, 2 üblich, 3 breit wie beim Strohhut.", en: "How far the brim reaches past the crown on each side, in pixels: 1 narrow as on a bowler, 2 usual, 3 wide as on a boater." } },
    band: { type: "boolean", default: true, label: { de: "Hutband", en: "Ribbon" },
      describe: { de: "An: ein Band in eigener Farbe läuft unten um die Krone. Aus: die Krone ist ganz aus Filz oder Stroh.", en: "On: a ribbon in its own colour runs round the bottom of the crown. Off: the crown is all felt or straw." } },
    colour: { type: "color", default: "#34343c", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe von Filz oder Stroh: Schwarz #34343c, Grau #8a8c92, Braun #6a4a32, Stroh #d8b866.", en: "Colour of the felt or straw: black #34343c, grey #8a8c92, brown #6a4a32, straw #d8b866." } },
    ribbon: { type: "color", default: "#8a2a34", label: { de: "Bandfarbe", en: "Ribbon colour" },
      describe: { de: "Farbe des Hutbands: Weinrot #8a2a34, Marineblau #2a3c78, Schwarz #22222a.", en: "Colour of the ribbon: wine red #8a2a34, navy #2a3c78, black #22222a." } },
  },
  presets: {
    magician: { label: { de: "Zauberhut", en: "Magician's hat" }, values: { height: 4, brim: 2 } },
    bowler: { label: { de: "Melone", en: "Bowler" }, values: { style: "bowler", height: 1, brim: 2, ribbon: "#22222a" } },
    boater: { label: { de: "Strohhut", en: "Boater" }, values: { style: "boater", height: 0, brim: 3, colour: "#d8b866", ribbon: "#2a3c78" } },
    ascot: { label: { de: "Grauer Zylinder", en: "Grey top hat" }, values: { colour: "#8a8c92", ribbon: "#22222a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const filz = ramp(p.colour), band = ramp(p.ribbon);
    const rows = zeilen(p.style, p.height, p.brim, p.band);
    const k = KRONE[p.style], breite = k + 2 * p.brim;
    // Light from the upper left: a lit column on the crown, the right side in shade, the brim lit but for its right end
    const erste = rows.findIndex((r) => r.includes("c") && !r.includes("T"));
    const farbe = (ch: string, x: number, y: number) => {
      const rx = x - p.brim;
      if (ch === "T") return rx <= 0 || rx >= k - 1 ? filz.base : filz.light;
      if (ch === "c" || ch === "n") {
        const t = ch === "n" ? band : filz;
        return rx === 1 && y > erste ? t.light : rx >= k - 2 ? t.dark : t.base;
      }
      if (ch === "r") return x >= breite - Math.max(2, p.brim) ? filz.base : filz.light;
      if (ch === "u") return filz.dark;
      return null;
    };
    return () => {
      const c = new Pixels(20, 20);
      rows.forEach((row, y) => [...row].forEach((ch, x) => { const f = farbe(ch, x, y); if (f) c.set(x, y, f); }));
      // Centre the drawing in the frame
      let X0 = 20, X1 = 0, Y0 = 20, Y1 = 0;
      for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (c.alpha(x, y)) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
      const out = new Pixels(W, H);
      out.blit(c, Math.floor((W - 1 - X0 - X1) / 2), Math.floor((H - 1 - Y0 - Y1) / 2));
      return out;
    };
  },
});
