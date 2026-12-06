import { Pixels, ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const coatHanger = defineSprite({
  id: "coat-hanger", category: "items",
  title: { de: "Kleiderbügel", en: "Coat hanger" },
  description: {
    de: "Ein Kleiderbügel als Pixel-Symbol für Garderoben, Kleiderläden, Wäschereien und Inventare: oben ein Haken, darunter zwei abfallende Schultern, aus Draht, Holz oder Kunststoff, mit einer Hosenstange oder ohne. 16 × 16 Pixel.",
    en: "A coat hanger as a pixel icon for wardrobes, clothes shops, laundries and inventories: a hook on top and two sloping shoulders below it, made of wire, wood or plastic, with a trouser bar or without. 16 × 16 pixels.",
  },
  params: {
    kind: { type: "choice", options: ["wire", "wooden", "plastic"], default: "wooden", label: { de: "Art", en: "Kind" },
      labels: { wire: { de: "Draht", en: "wire" }, wooden: { de: "Holz", en: "wooden" }, plastic: { de: "Kunststoff", en: "plastic" } },
      describe: { de: "Woraus der Bügel ist: dünner Draht wie aus der Reinigung, ein breiter Holzbügel mit Metallhaken oder ein Kunststoffbügel, dessen Haken dieselbe Farbe hat.", en: "What the hanger is made of: thin wire as from the dry cleaner's, a broad wooden hanger with a metal hook, or a plastic hanger whose hook has the same colour." } },
    width: { type: "integer", min: 10, max: 14, default: 14, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite von Schulter zu Schulter in Pixeln: 10 ein Kinderbügel, 12 mittel, 14 füllt das Bild.", en: "Width from shoulder to shoulder in pixels: 10 a child's hanger, 12 medium, 14 fills the frame." } },
    slope: { type: "integer", min: 3, max: 6, default: 5, label: { de: "Schräge", en: "Slope" },
      describe: { de: "Wie viele Pixel die Schultern vom Haken bis zu den Enden abfallen: 3 flach, 5 üblich, 6 steil. Ein Drahtbügel fällt 2 Pixel mehr ab, damit sein Dreieck offen bleibt.", en: "How many pixels the shoulders drop from the hook to their ends: 3 flat, 5 usual, 6 steep. A wire hanger drops 2 pixels more so that its triangle stays open." } },
    bar: { type: "boolean", default: true, label: { de: "Hosenstange", en: "Trouser bar" },
      describe: { de: "An: eine Stange quer unter den Schultern, über die man Hosen hängt; beim Drahtbügel schließt sie das Dreieck. Aus: nur Haken und Schultern.", en: "On: a bar across below the shoulders to hang trousers over; on a wire hanger it closes the triangle. Off: only the hook and the shoulders." } },
    colour: { type: "color", default: "#b07a44", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Bügels (beim Holzbügel ohne den Haken): #b07a44 helles Holz, #5c3a22 dunkles Holz, #9aa3ab blanker Draht, #2f6fb0 blauer Kunststoff.", en: "Colour of the hanger (on a wooden one, not the hook): #b07a44 light wood, #5c3a22 dark wood, #9aa3ab bare wire, #2f6fb0 blue plastic." } },
  },
  presets: {
    "dry-cleaner": { label: { de: "Drahtbügel", en: "Wire hanger" }, values: { kind: "wire", colour: "#9aa3ab" } },
    shop: { label: { de: "Ladenbügel", en: "Shop hanger" }, values: { kind: "plastic", bar: false, colour: "#2f6fb0" } },
    child: { label: { de: "Kinderbügel", en: "Child's hanger" }, values: { width: 10, slope: 3, bar: false, colour: "#e0b070" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const ton = ramp(p.colour), haken = p.kind === "wooden" ? ramp("#9aa3ab") : ton;
    const draht = p.kind === "wire", dick = draht ? 1 : 2;
    // Rows from the top: hook curl 0–2, neck 3, shoulders from row 4 down to their ends at row 3 + slope (wire: 2 rows
    // lower, so that the triangle inside stays open after the outline)
    const halb = (p.width - 1) / 2, mx = 7.5, neck = 3, ende = neck + p.slope + (draht ? 2 : 0);
    const tinte = new Map<string, RGBA>();
    const setze = (x: number, y: number, c: RGBA) => { if (x >= 0 && y >= 0 && x < W && y < H) tinte.set(`${x},${y}`, c); };
    // Hook: a shaft rising at the centre column, curling over to the left with its tip pointing down
    const sx = 8;
    for (let y = 1; y <= neck; y++) setze(sx, y, haken.light);
    setze(7, 0, haken.light); setze(6, 0, haken.light); setze(5, 1, haken.light); setze(5, 2, haken.base);
    // Wire: a twisted neck in a darker tone where the hook meets the shoulders
    if (draht) { setze(7, neck, haken.base); setze(8, neck, haken.base); }
    // Shoulders: from beside the neck down to their ends, `dick` rows thick, lit on top
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? 7 : 8, x1 = Math.round(mx + s * halb);
      const n = Math.abs(x1 - x0);
      for (let i = 0; i <= n; i++) {
        const x = x0 + s * i, t = i / n;
        const y = Math.round(neck + 1 + (ende - neck - 1) * t);
        setze(x, y, ton.light);
        for (let k = 1; k < dick; k++) setze(x, y + k, i === n ? ton.dark : ton.base);
      }
      // Wire bends down at each end to meet the bar
      if (draht && p.bar) setze(x1, ende + 1, ton.base);
    }
    if (p.bar) {
      const yb = draht ? ende + 1 : ende + 3, xa = Math.round(mx - halb) + (draht ? 0 : 1), xb = Math.round(mx + halb) - (draht ? 0 : 1);
      for (let x = xa; x <= xb; x++) setze(x, yb, draht ? ton.base : haken.light);
      // Wooden and plastic: thin struts from the shoulder ends down to the bar
      if (!draht) for (const x of [xa, xb]) setze(x, yb - 1, haken.base);
    }
    return () => {
      const b = new Pixels(W, H);
      for (const [k, c] of tinte) { const [x, y] = k.split(",").map(Number); b.set(x, y, c); }
      // Centre the drawing in the frame
      let x0 = W, x1 = 0, y0 = H, y1 = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const mitte = new Pixels(W, H);
      mitte.blit(b, Math.floor((W - 1 - x0 - x1) / 2), Math.floor((H - 1 - y0 - y1) / 2));
      return mitte;
    };
  },
});
