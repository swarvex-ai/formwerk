import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const ticket = defineIcon({
  id: "ticket",
  category: "objects",
  title: { de: "Ticket", en: "Ticket" },
  description: {
    de: "Eine Fahr- oder Eintrittskarte mit Kerben, einer gestrichelten Abrisslinie und zwei Zeilen Aufdruck, für Fahrkarten, Kino, Konzerte, Veranstaltungen und Buchungen.",
    en: "A travel or admission ticket with notches, a dashed tear-off line and two printed lines, for train tickets, cinema, concerts, events and bookings.",
  },
  params: {
    length: {
      type: "number", min: 14, max: 21.5, step: 0.5, default: 20,
      label: { de: "Länge", en: "Length" },
      describe: {
        de: "Länge der Karte in Rasterpunkten (von 24): 14 klein, 20 üblich, 21,5 so lang wie möglich.",
        en: "Length of the ticket in grid units (of 24): 14 small, 20 usual, 21.5 as long as it gets.",
      },
    },
    height: {
      type: "number", min: 0.5, max: 0.7, step: 0.1, default: 0.6,
      label: { de: "Höhe", en: "Height" },
      describe: {
        de: "Höhe als Anteil der Länge: 0,5 schmal wie eine Kinokarte, 0,6 üblich, 0,7 hoch wie eine alte Eintrittskarte.",
        en: "Height as a share of the length: 0.5 narrow like a cinema ticket, 0.6 usual, 0.7 tall like an old admission ticket.",
      },
    },
    notch: {
      type: "choice", options: ["sides", "stub", "corners"], default: "sides",
      label: { de: "Kerben", en: "Notches" },
      labels: {
        sides: { de: "An den Enden", en: "At the ends" },
        stub: { de: "An der Abrisslinie", en: "At the tear-off line" },
        corners: { de: "In den Ecken", en: "In the corners" },
      },
      describe: {
        de: "Wo die Karte ausgestanzt ist: halbrunde Kerben mitten in beiden Enden, oben und unten an der Abrisslinie, oder Viertelkreise in allen vier Ecken.",
        en: "Where the ticket is punched: half-round notches in the middle of both ends, at the top and bottom of the tear-off line, or quarter circles in all four corners.",
      },
    },
    mark: {
      type: "choice", options: ["lines", "none"], default: "lines",
      label: { de: "Aufdruck", en: "Print" },
      labels: { lines: { de: "Zeilen", en: "Lines" }, none: { de: "Ohne", en: "None" } },
      describe: {
        de: "Was auf dem großen Teil der Karte steht: zwei Zeilen Text (eine, wenn die Karte niedrig ist) oder nichts.",
        en: "What is printed on the large part of the ticket: two lines of text (one when the ticket is low) or nothing.",
      },
    },
  },
  presets: {
    train: { label: { de: "Fahrkarte", en: "Train ticket" }, values: { notch: "sides" } },
    cinema: { label: { de: "Kinokarte", en: "Cinema ticket" }, values: { notch: "stub", mark: "none", height: 0.5 } },
    admission: { label: { de: "Eintritt", en: "Admission" }, values: { notch: "corners", mark: "none", height: 0.7 } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const karte = (w: number): Part[] => {
      const h = w * p.height, x0 = 12 - w / 2, y0 = 12 - h / 2, x1 = x0 + w, y1 = y0 + h;
      // Stub notches leave clear space between them across the ticket
      const rn = p.notch === "stub" ? Math.min(Math.max(hw + 1.1, h * 0.2), (h - pen.width - 1.5) / 2) : Math.max(hw + 1.1, h * 0.15);
      // The tear-off line, a third from the right end and clear of the notches there
      const xs = Math.min(x1 - w * 0.3, p.notch === "stub" ? x1 : x1 - rn - pen.width - CLEAR);
      const bogen = (c: Pt, von: number, bis: number): Pt[] =>
        Array.from({ length: 9 }, (_, j): Pt => {
          const a = ((von + ((bis - von) * j) / 8) * Math.PI) / 180;
          return [c[0] + rn * Math.cos(a), c[1] + rn * Math.sin(a)];
        });
      let rand: Pt[];
      if (p.notch === "sides") {
        rand = [[x0, y0], [x1, y0], ...bogen([x1, 12], 270, 90), [x1, y1], [x0, y1], ...bogen([x0, 12], 90, -90)];
      } else if (p.notch === "stub") {
        rand = [[x0, y0], ...bogen([xs, y0], 180, 0), [x1, y0], [x1, y1], ...bogen([xs, y1], 0, -180), [x0, y1]];
      } else {
        rand = [...bogen([x0, y0], 90, 0), ...bogen([x1, y0], 180, 90), ...bogen([x1, y1], 270, 180), ...bogen([x0, y1], 360, 270)];
      }
      const parts: Part[] = [area(polygon(...rand))];
      // Dashes of the tear-off line between the notches, or between the edges
      const oben = (p.notch === "stub" ? y0 + rn : y0) + hw + 1.5, unten = (p.notch === "stub" ? y1 - rn : y1) - hw - 1.5;
      const luecke = CLEAR + 0.3, lang = unten - oben, n = Math.min(3, Math.floor((lang + luecke) / (pen.width + 1.5 + luecke)));
      const strich = n > 0 ? (lang - (n - 1) * luecke) / n : 0;
      for (let i = 0; i < n; i++) {
        const a = oben + i * (strich + luecke) + hw;
        parts.push(detail(line([xs, a], [xs, a + strich - pen.width])));
      }
      // The print sits in the large part, clear of the edge, the notches and the tear-off line
      const ix0 = x0 + hw + CLEAR + (p.notch === "stub" ? 0 : rn), ix1 = xs - pen.width - CLEAR - (p.notch === "stub" ? rn : 0);
      const iy0 = y0 + hw + CLEAR, iy1 = y1 - hw - CLEAR;
      const iw = ix1 - ix0 - hw, ih = iy1 - iy0 - pen.width;
      const cy = (iy0 + iy1) / 2;
      if (p.mark === "lines" && iw >= 3 && ih >= 0) {
        // Two lines of text when they fit one above the other with clear space between, otherwise one
        const abstand = pen.width + CLEAR + 0.3, zwei = ih >= abstand;
        const ya = zwei ? cy - abstand / 2 : cy;
        parts.push(detail(line([ix0 + hw, ya], [ix1, ya])));
        if (zwei) parts.push(detail(line([ix0 + hw, ya + abstand], [ix1 - iw * 0.35, ya + abstand])));
      }
      return parts;
    };
    return largest(10, p.length, pen, karte);
  },
});
