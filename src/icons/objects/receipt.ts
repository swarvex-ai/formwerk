import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const receipt = defineIcon({
  id: "receipt",
  category: "objects",
  title: { de: "Kassenbon", en: "Receipt" },
  description: {
    de: "Ein Kassenbon, ein schmaler Papierstreifen mit gezacktem Abriss und gedruckten Zeilen und einer Summe, für Einkäufe, Rechnungen, Bestellungen, Spesen und Kassen.",
    en: "A till receipt, a narrow strip of paper with a zigzag tear and printed lines and a total, for purchases, bills, orders, expenses and checkouts.",
  },
  params: {
    length: {
      type: "number", min: 16, max: 21, step: 0.5, default: 20,
      label: { de: "Länge", en: "Length" },
      describe: {
        de: "Länge des Bons von oben nach unten in Rasterpunkten (von 24): 16 kurz, 20 üblich, 21 so lang wie möglich.",
        en: "Length of the receipt from top to bottom in grid units (of 24): 16 short, 20 usual, 21 as long as it gets.",
      },
    },
    width: {
      type: "number", min: 0.5, max: 0.8, step: 0.05, default: 0.7,
      label: { de: "Breite", en: "Width" },
      describe: {
        de: "Breite als Anteil der Länge: 0,5 schmal wie ein Bon aus dem Kartenterminal, 0,7 üblich, 0,8 breit wie eine Rechnung.",
        en: "Width as a share of the length: 0.5 narrow like a slip from a card terminal, 0.7 usual, 0.8 wide like a bill.",
      },
    },
    teeth: {
      type: "integer", min: 3, max: 6, default: 4,
      label: { de: "Zacken", en: "Teeth" },
      describe: {
        de: "Wie viele Zacken der Abriss über die Breite hat: 3 grob, 4 üblich, 6 fein.",
        en: "How many teeth the tear has across the width: 3 coarse, 4 usual, 6 fine.",
      },
    },
    edge: {
      type: "choice", options: ["bottom", "both"], default: "bottom",
      label: { de: "Abriss", en: "Tear" },
      labels: { bottom: { de: "Unten", en: "At the bottom" }, both: { de: "Oben und unten", en: "Top and bottom" } },
      describe: {
        de: "Wo der Bon gezackt abgerissen ist: nur unten (oben gerade abgeschnitten) oder oben und unten.",
        en: "Where the receipt is torn off with teeth: only at the bottom (cut straight at the top) or at the top and the bottom.",
      },
    },
    print: {
      type: "choice", options: ["total", "lines", "none"], default: "total",
      label: { de: "Aufdruck", en: "Print" },
      labels: {
        total: { de: "Zeilen mit Summe", en: "Lines with a total" },
        lines: { de: "Zeilen", en: "Lines" },
        none: { de: "Ohne", en: "None" },
      },
      describe: {
        de: "Was auf dem Bon steht: Posten als Zeilen links und darunter rechtsbündig die Summe, nur Zeilen verschiedener Länge, oder nichts. Ein kurzer Bon hat weniger Zeilen.",
        en: "What is printed on the receipt: items as lines on the left with the total under them on the right, only lines of different lengths, or nothing. A short receipt has fewer rows.",
      },
    },
  },
  presets: {
    shop: { label: { de: "Einkauf", en: "Shopping" }, values: { width: 0.6, print: "total" } },
    card: { label: { de: "Kartenbeleg", en: "Card slip" }, values: { width: 0.55, print: "lines", teeth: 3 } },
    bill: { label: { de: "Rechnung", en: "Bill" }, values: { width: 0.8, edge: "both", teeth: 5 } },
  },
  build(p, pen) {
    const bon = (h: number): Part[] => {
      const w = h * p.width, x0 = 12 - w / 2, y0 = 12 - h / 2, x1 = x0 + w, y1 = y0 + h;
      // Teeth with right-angled tips, as deep as half a tooth is wide; fewer when they would close up
      const zahl = Math.max(2, Math.min(p.teeth, Math.floor(w / (pen.width + 1.2))));
      const tw = w / zahl, d = tw / 2;
      const zacken = (y: number, s: number): Pt[] =>
        Array.from({ length: zahl }, (_, i): Pt => [x1 - (i + 0.5) * tw, y + s * d]).flatMap((t, i): Pt[] =>
          i < zahl - 1 ? [t, [x1 - (i + 1) * tw, y]] : [t]);
      const oben = p.edge === "both" ? y0 + d : y0, unten = y1 - d;
      const rand: Pt[] = [[x1, oben], [x1, unten], ...zacken(unten, 1), [x0, unten], [x0, oben]];
      if (p.edge === "both") rand.push(...zacken(oben, -1).reverse());
      const parts: Part[] = [area(polygon(...rand))];
      if (p.print === "none") return parts;
      // The print sits clear of the sides and of the teeth (a sharp valley reaches 0.42 half strokes further in)
      const ix0 = x0 + pen.width + CLEAR, ix1 = x1 - pen.width - CLEAR, iw = ix1 - ix0, tal = pen.width * 0.21 + 0.1;
      const iy0 = oben + pen.width + CLEAR + (p.edge === "both" ? tal : 0), iy1 = unten - pen.width - CLEAR - tal;
      const abstand = pen.width + CLEAR + 0.8;
      const n = iw < 1.5 || iy1 < iy0 ? 0 : Math.min(4, Math.floor((iy1 - iy0) / abstand) + 1);
      const laenge = [1, 0.6, 0.85, 0.45];
      for (let i = 0; i < n; i++) {
        const y = iy0 + i * abstand, lang = Math.max(1.5, iw * laenge[i]);
        // The total is the last row, flush with the right side
        if (p.print === "total" && n > 1 && i === n - 1) parts.push(detail(line([ix1 - Math.max(1.5, iw * 0.5), y], [ix1, y])));
        else parts.push(detail(line([ix0, y], [ix0 + lang, y])));
      }
      return parts;
    };
    return largest(10, p.length, pen, bon);
  },
});
