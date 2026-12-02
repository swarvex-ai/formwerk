import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, gap, stroke, type Part } from "../define";
import { CLEAR, largest, solidTip, tipDepth } from "../shared";

export const bookmark = defineIcon({
  id: "bookmark", category: "objects",
  title: { de: "Lesezeichen", en: "Bookmark" },
  description: {
    de: "Ein Lesezeichen als Band mit eingekerbtem Ende für Merken, Speichern und Favoriten: allein oder mit einem zweiten dahinter, frei oder an einer Buchseite hängend.",
    en: "A bookmark as a ribbon with a notched end for saving, keeping and favourites: alone or with a second one behind it, free or hanging from the edge of a page.",
  },
  params: {
    width: { type: "number", min: 7, max: 13, step: 0.5, default: 10, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Bandes in Rasterpunkten (von 24): 7 schmal wie ein Lesebändchen, 10 üblich, 13 breit wie eine Karte.", en: "Width of the ribbon in grid units (of 24): 7 narrow like a ribbon marker, 10 usual, 13 wide like a card." } },
    height: { type: "number", min: 13, max: 20, step: 0.5, default: 18, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge des Bandes von oben bis zu den Spitzen in Rasterpunkten: 13 kurz wie eine Lasche, 18 üblich, 20 lang.", en: "Length of the ribbon from the top to its points in grid units: 13 short like a tab, 18 usual, 20 long." } },
    notch: { type: "number", min: 0, max: 6, step: 0.5, default: 4, label: { de: "Kerbe", en: "Notch" },
      describe: { de: "Wie tief die Kerbe am unteren Ende einschneidet, in Rasterpunkten: 0 gerade abgeschnitten, 4 üblich, 6 tief mit spitzen Zipfeln; höchstens halb so tief wie das Band breit ist.", en: "How deep the notch cuts into the lower end, in grid units: 0 cut straight, 4 usual, 6 deep with sharp tails; at most half as deep as the ribbon is wide." } },
    stack: { type: "boolean", default: false, label: { de: "Zwei Bänder", en: "Two ribbons" },
      describe: { de: "An: ein zweites Band liegt nach oben rechts versetzt hinter dem ersten, für eine Liste von Lesezeichen. Aus: ein einzelnes Band.", en: "On: a second ribbon lies behind the first, shifted up and to the right, for a list of bookmarks. Off: a single ribbon." } },
    page: { type: "boolean", default: false, label: { de: "Buchseite", en: "Page" },
      describe: { de: "An: das Band hängt von einer waagerechten Linie herab, der Oberkante einer Buchseite; nur bei einem einzelnen Band. Aus: es steht frei.", en: "On: the ribbon hangs from a level line, the top edge of a page; only with a single ribbon. Off: it stands on its own." } },
  },
  presets: {
    save: { label: { de: "Merken", en: "Save" }, values: { width: 10, notch: 4 } },
    bookmarks: { label: { de: "Lesezeichen", en: "Bookmarks" }, values: { stack: true, width: 9, height: 17 } },
    ribbon: { label: { de: "Lesebändchen", en: "Ribbon marker" }, values: { width: 7, height: 17, notch: 3.5, page: true } },
    tab: { label: { de: "Lasche", en: "Tab" }, values: { width: 12, height: 14, notch: 3, style: "filled" } },
  },
  build(p, pen) {
    // The second ribbon sits this far up and to the right; the page edge is drawn only for a single ribbon
    const versatz = Math.max(3.5, pen.width + CLEAR + 1.5), seite = p.page && !p.stack;
    const zeichne = (f: number): Part[] => {
      const w = p.width * f, h = p.height * f, n = Math.min(p.notch * f, w / 2), oben = seite ? pen.width / 2 : 0;
      // The ribbon's outline from the top left, clockwise; a notch shallower than 0.5 is cut straight
      const band = (x: number, y: number): Pt[] => n < 0.5
        ? [[x, y + oben], [x + w, y + oben], [x + w, y + h], [x, y + h]]
        : [[x, y + oben], [x + w, y + oben], [x + w, y + h], [x + w / 2, y + h - n], [x, y + h]];
      // The narrow inside of each tail is solid where it would close up at 24 px
      const zipfel = (b: Pt[]): Part[] => n < 0.5 || tipDepth(b[1], b[2], b[3], pen) < 0.6 ? [] :
        [dot(solidTip(b[1], b[2], b[3], pen)), dot(solidTip(b[3], b[4], b[0], pen))];
      const teile: Part[] = [], vorn = band(0, 0);
      if (p.stack) {
        const hinten = band(versatz, -versatz);
        teile.push(area(polygon(...hinten)), ...zipfel(hinten), gap(polygon(...vorn), CLEAR, true));
      }
      teile.push(area(polygon(...vorn)), ...zipfel(vorn));
      // The page edge reaches past the ribbon on both sides
      if (seite) teile.push(stroke(line([-3, 0], [w + 3, 0])));
      return teile;
    };
    return largest(0.5, 1, pen, zeichne);
  },
});
