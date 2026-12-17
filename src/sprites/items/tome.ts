import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const PAPIER = ramp("#ece4d0"), SCHRIFT = hex("#5a5048");

export const tome = defineSprite({
  id: "tome", category: "items",
  title: { de: "Foliant", en: "Tome" },
  description: {
    de: "Ein dickes, geschlossenes Buch als Pixel-Symbol für Inventare, Bibliotheken, Zauberer und Buchbinder: ein Ledereinband mit Rücken und Bünden, der Buchblock rechts und unten sichtbar, mit Eckbeschlägen, einer Schließe, einem Edelstein oder einem Titelschild und auf Wunsch einem Lesebändchen. 16 × 16 Pixel.",
    en: "A thick, closed book as a pixel icon for inventories, libraries, wizards and bookbinders: a leather cover with a spine and raised bands, the page block showing at the right and the bottom, with corner fittings, a clasp, a gem or a title label and optionally a ribbon bookmark. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie viele Pixel der Einband breiter und höher ist als der kleinste: 0 ein Oktavband (8 Pixel breit), 2 ein Foliant (10 breit).", en: "How many pixels the cover is wider and taller than the smallest: 0 an octavo (8 pixels wide), 2 a folio (10 wide)." } },
    pages: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Dicke", en: "Thickness" },
      describe: { de: "Wie viele Pixel der Buchblock rechts und unten hinter dem Einband hervorschaut: 1 ein dünnes Heft, 3 ein dicker Wälzer.", en: "How many pixels the page block shows at the right and the bottom behind the cover: 1 a thin volume, 3 a thick tome." } },
    fittings: { type: "choice", options: ["plain", "corners", "clasp"], default: "corners", label: { de: "Beschläge", en: "Fittings" },
      labels: { plain: { de: "keine", en: "none" }, corners: { de: "Eckbeschläge", en: "corner pieces" }, clasp: { de: "Ecken und Schließe", en: "corners and clasp" } },
      describe: { de: "Metall am Einband: keines, Beschläge an den beiden äußeren Ecken, oder dazu eine Schließe, die rechts über den Buchblock greift.", en: "Metal on the cover: none, pieces on the two outer corners, or those plus a clasp reaching over the page block on the right." } },
    emblem: { type: "choice", options: ["gem", "label", "none"], default: "gem", label: { de: "Schmuck", en: "Decoration" },
      labels: { gem: { de: "Edelstein", en: "gem" }, label: { de: "Titelschild", en: "title label" }, none: { de: "keiner", en: "none" } },
      describe: { de: "Was mitten auf dem Einband sitzt: ein Edelstein in einer Metallfassung, ein helles Schild mit zwei Zeilen Titel, oder nichts.", en: "What sits in the middle of the cover: a gem in a metal setting, a light label with two lines of title, or nothing." } },
    ribbon: { type: "boolean", default: false, label: { de: "Lesebändchen", en: "Ribbon" },
      describe: { de: "Ein Lesebändchen hängt unten zwei Pixel aus dem Buch; der Einband wird dafür um einen Pixel niedriger.", en: "A ribbon bookmark hangs two pixels out of the bottom of the book; the cover gets one pixel lower for it." } },
    cover: { type: "color", default: "#7a2a2a", label: { de: "Einband", en: "Cover" },
      describe: { de: "Farbe des Leders: Rot #7a2a2a, Braun #7a5434, Violett #553a78, Grün #3e5a46.", en: "Colour of the leather: red #7a2a2a, brown #7a5434, purple #553a78, green #3e5a46." } },
    metal: { type: "color", default: "#d0a848", label: { de: "Metall", en: "Metal" },
      describe: { de: "Farbe der Beschläge, der Schließe und der Fassung: Messing #d0a848, Silber #c4c8cc, Eisen #6c6c74.", en: "Colour of the corner pieces, the clasp and the setting: brass #d0a848, silver #c4c8cc, iron #6c6c74." } },
    gem: { type: "color", default: "#3a8ad0", label: { de: "Edelstein", en: "Gem" },
      describe: { de: "Farbe des Edelsteins und des Lesebändchens: Blau #3a8ad0, Rot #d03a4a, Grün #3ab070.", en: "Colour of the gem and the ribbon: blue #3a8ad0, red #d03a4a, green #3ab070." } },
  },
  presets: {
    spellbook: { label: { de: "Zauberbuch", en: "Spellbook" }, values: { pages: 3, fittings: "clasp", cover: "#553a78", gem: "#3ab070" } },
    ledger: { label: { de: "Kontobuch", en: "Ledger" }, values: { size: 2, pages: 1, fittings: "plain", emblem: "label", cover: "#7a5434" } },
    chronicle: { label: { de: "Chronik", en: "Chronicle" }, values: { size: 2, pages: 3, emblem: "none", ribbon: true, cover: "#3e5a46", metal: "#c4c8cc", gem: "#d03a4a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.cover), m = ramp(p.metal), g = ramp(p.gem), t = p.pages as number;
    const w = 8 + (p.size as number), h = Math.min(w + 1, 13 - t - (p.ribbon ? 1 : 0));
    return () => {
      const b = new Pixels(20, 20);
      const x0 = 2, y0 = 2, x1 = x0 + w - 1, y1 = y0 + h - 1;
      // The back cover, offset down and right by the thickness of the page block
      b.rect(x0 + t + 1, y0 + t + 1, w - 1, h - 1, c.deep);
      // The page block in layers, light and shaded in turn, so the edges read as pages
      for (let k = t; k >= 1; k--) b.rect(x0 + k, y0 + k, w - 1, h - 1, k % 2 ? PAPIER.base : PAPIER.dark);
      // The ribbon hangs out of the bottom of the page block
      if (p.ribbon) { const rx = x0 + Math.floor(w / 2) + t; b.set(rx, y1 + t + 1, g.base); b.set(rx, y1 + t + 2, g.dark); b.set(rx + 1, y1 + t + 2, g.dark); }
      // The front cover: leather with a dark spine on the left and light raised bands across it
      b.rect(x0, y0, w, h, c.base);
      b.rect(x0 + 1, y0, 1, h, c.light);
      b.rect(x0, y0, 1, h, c.dark);
      b.rect(x1, y0 + 1, 1, h - 1, c.dark);
      b.rect(x0 + 1, y1, w - 1, 1, c.dark);
      for (let y = y0 + 2; y < y1 - 1; y += 3) b.set(x0, y, c.light);
      // Corner pieces on the two outer corners, the clasp across the right edge onto the page block
      if (p.fittings !== "plain") {
        b.set(x1, y0, m.light); b.set(x1 - 1, y0, m.base); b.set(x1, y0 + 1, m.base);
        b.set(x1, y1, m.dark); b.set(x1 - 1, y1, m.base); b.set(x1, y1 - 1, m.dark);
      }
      const my = y0 + Math.floor((h - 1) / 2);
      if (p.fittings === "clasp") for (let x = x1 - 1; x <= x1 + t + 1; x++) { b.set(x, my, x === x1 - 1 ? m.light : m.base); b.set(x, my + 1, m.dark); }
      // The decoration in the middle of the cover
      const cx = x0 + 1 + Math.floor((w - 2) / 2);
      if (p.emblem === "gem") {
        b.set(cx - 1, my, m.base); b.set(cx + 1, my + 1, m.dark); b.set(cx, my - 1, m.light); b.set(cx, my + 2, m.dark);
        b.set(cx - 1, my + 1, m.base); b.set(cx + 1, my, m.base);
        b.set(cx, my, g.light); b.set(cx, my + 1, g.dark);
      } else if (p.emblem === "label") {
        const lx = x0 + 2, lw = w - 3, ly = y0 + 2;
        b.rect(lx, ly, lw, 5, PAPIER.base);
        b.rect(lx + lw - 1, ly, 1, 5, PAPIER.dark);
        b.rect(lx + 1, ly + 1, lw - 3, 1, SCHRIFT);
        b.rect(lx + 1, ly + 3, Math.max(2, lw - 4), 1, SCHRIFT);
      }
      // Centre the drawing in the frame
      let X0 = 20, X1 = 0, Y0 = 20, Y1 = 0;
      for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (b.alpha(x, y)) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
      const out = new Pixels(W, H);
      out.blit(b, Math.floor((W - 1 - X0 - X1) / 2), Math.floor((H - 1 - Y0 - Y1) / 2));
      return out;
    };
  },
});
