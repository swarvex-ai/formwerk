import { line, polygon, rect, translate } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { CLEAR, EDGE, fits, partsBox } from "../shared";

export const book = defineIcon({
  id: "book", category: "objects",
  title: { de: "Buch", en: "Book" },
  description: {
    de: "Ein Buch zum Lesen, Lernen und Nachschlagen, geschlossen mit Buchrücken und Seitenblock oder aufgeschlagen mit zwei Seiten, mit Zeilen und Lesebändchen.",
    en: "A book for reading, learning and reference, closed with a spine and page block or open with two pages, with lines and a ribbon bookmark.",
  },
  params: {
    width: { type: "number", min: 13, max: 21.5, step: 0.5, default: 16, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Buches in Rasterpunkten (von 24): 14 schmal wie ein Taschenbuch, 16 üblich, 21 für ein aufgeschlagenes Buch.", en: "Width of the book in grid units (of 24): 14 narrow like a paperback, 16 usual, 21 for an open book." } },
    height: { type: "number", min: 12, max: 21.5, step: 0.5, default: 19, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Einbands oder der Seiten: 19 üblich für ein geschlossenes Buch, 14 flach für ein aufgeschlagenes.", en: "Height of the cover or the pages: 19 usual for a closed book, 14 flat for an open one." } },
    open: { type: "boolean", default: false, label: { de: "Aufgeschlagen", en: "Open" },
      describe: { de: "Zwei Seiten links und rechts der Mitte statt des geschlossenen Einbands, etwa für Lesen oder eine Anleitung.", en: "Two pages left and right of the middle instead of the closed cover, for reading or a manual." } },
    lines: { type: "boolean", default: true, label: { de: "Zeilen", en: "Lines" },
      describe: { de: "Titelzeilen auf dem Einband oder Textzeilen auf den Seiten; ohne wirkt das Buch schlichter.", en: "Title lines on the cover or text lines on the pages; without, the book looks plainer." } },
    bookmark: { type: "boolean", default: false, label: { de: "Lesebändchen", en: "Bookmark" },
      describe: { de: "Ein Lesebändchen hängt unten aus dem Buch, etwa für Lesezeichen oder eine gemerkte Stelle.", en: "A ribbon hangs out of the bottom of the book, for bookmarks or a saved place." } },
  },
  presets: {
    book: { label: { de: "Buch", en: "Book" }, values: { open: false, lines: true } },
    "open-book": { label: { de: "Aufgeschlagen", en: "Open book" }, values: { open: true, width: 21, height: 15 } },
    bookmarks: { label: { de: "Lesezeichen", en: "Bookmarks" }, values: { bookmark: true, lines: false } },
  },
  build(p, pen) {
    const pw = pen.width, frei = 24 - 2 * EDGE - pw;
    // Clear space from an outline or a detail to the next one. A detail ends on the outline; filled, it runs right
    // through it, so its cut leaves no sliver of the outline or of a sharp corner's tip
    const rand = pw + CLEAR, schnitt = p.style === "filled" ? pw : 0;
    const band = p.bookmark ? Math.max(2.5, pw + 1.5) : 0;
    // Drawn at f times its size; the cuts running past the outline (ueber) take no room
    const zeichne = (f: number, ueber: number) => {
      const w = f * Math.min(p.width, frei), h = f * Math.min(p.height, frei - band - 0.5);
      const links = -w / 2, rechts = w / 2, teile: Part[] = [];
      if (!p.open) {
        // A cover with the spine on the left and the page block along the bottom
        const ruecken = links + rand, seiten = h - rand;
        teile.push(area(rect(links, 0, w, h, 1.5)));
        teile.push(detail(line([ruecken, -ueber], [ruecken, h + ueber])));
        teile.push(detail(line([ruecken, seiten], [rechts + ueber, seiten])));
        if (p.lines) {
          const x0 = ruecken + rand, x1 = rechts - rand;
          for (let k = 0, y = rand + 1; k < 2 && y <= seiten - rand && x1 - x0 >= pw; k++, y += rand)
            teile.push(detail(line([x0, y], [k ? x0 + (x1 - x0) * 0.6 : x1, y])));
        }
        if (p.bookmark) {
          const x = rechts - Math.max(3, w * 0.25);
          teile.push(stroke(line([x, h], [x, h + band])));
        }
      } else {
        // Two pages that dip towards the middle, with the fold as a line
        const d = Math.min(1.5, h * 0.1);
        teile.push(area(polygon([0, d], [rechts, 0], [rechts, h], [0, h + d], [links, h], [links, 0])));
        teile.push(detail(line([0, d - ueber], [0, h + d + ueber])));
        if (p.lines) {
          for (const s of [-1, 1]) {
            const xi = s * rand, xa = s * (w / 2 - rand);
            if (Math.abs(xa - xi) < pw) continue;
            // Each line follows the slope of the top edge
            const kante = (x: number) => d * (1 - Math.abs(x) / (w / 2));
            for (let k = 0, o = rand + 0.4; k < 3 && o <= h - rand; k++, o += rand + 0.2)
              teile.push(detail(line([xi, kante(xi) + o], [xa, kante(xa) + o])));
          }
        }
        if (p.bookmark) {
          // The ribbon hangs from the right page, clear of the fold's cut
          const x = Math.max(rand + pw, w * 0.22), y = h + d * (1 - x / (w / 2));
          teile.push(stroke(line([x, y], [x, y + band])));
        }
      }
      return teile;
    };
    // The dip of the open pages and sharp corners reach further, so the book is drawn as large as still fits
    let f = 1;
    if (!fits(zeichne(1, 0), pen)) {
      let a = 0.5, b = 1;
      for (let i = 0; i < 20; i++) { const m = (a + b) / 2; if (fits(zeichne(m, 0), pen)) a = m; else b = m; }
      f = a;
    }
    const [x0, y0, x1, y1] = partsBox(zeichne(f, 0), pen), dx = 12 - (x0 + x1) / 2, dy = 12 - (y0 + y1) / 2;
    return zeichne(f, schnitt).map((t) => ({ ...t, shape: translate(t.shape, dx, dy) }));
  },
});
