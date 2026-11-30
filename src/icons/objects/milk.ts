import { circle, onCircle, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const milk = defineIcon({
  id: "milk", category: "objects",
  title: { de: "Milch", en: "Milk" },
  description: {
    de: "Eine Milchflasche mit Deckel oder eine Milchtüte mit Giebel und Falz, gefüllt bis zu einer gewellten Linie oder mit rundem Etikett; für Milch, Molkereien, Frühstück, Einkaufslisten und Hinweise auf Laktose.",
    en: "A milk bottle with a cap or a gable-top milk carton with its seal, filled up to a wavy line or with a round label; for milk, dairies, breakfast, shopping lists and lactose notes.",
  },
  params: {
    vessel: { type: "choice", options: ["bottle", "carton"], default: "bottle", label: { de: "Gefäß", en: "Vessel" },
      labels: { bottle: { de: "Flasche", en: "Bottle" }, carton: { de: "Tüte", en: "Carton" } },
      describe: { de: "Eine Glasflasche mit Schultern, schmalem Hals und Deckel, oder eine Milchtüte von der Seite mit spitzem Giebel und Falz obenauf.", en: "A glass bottle with shoulders, a narrow neck and a cap, or a milk carton seen from the side with a pointed gable and the seal on top." } },
    height: { type: "number", min: 14, max: 20, step: 0.5, default: 19, label: { de: "Höhe", en: "Height" },
      describe: { de: "Gesamthöhe mit Deckel oder Falz in Rasterpunkten (von 24): 14 gedrungen wie eine kleine Flasche, 19 üblich, 20 so hoch wie möglich.", en: "Total height with cap or seal in grid units (of 24): 14 squat like a small bottle, 19 usual, 20 as tall as it gets." } },
    width: { type: "number", min: 7, max: 11, step: 0.5, default: 9, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Körpers in Rasterpunkten (von 24): 7 schlank wie eine Halbliterflasche, 9 üblich, 11 breit wie eine Literpackung.", en: "Width of the body in grid units (of 24): 7 slim like a half-litre bottle, 9 usual, 11 wide like a litre carton." } },
    mark: { type: "choice", options: ["none", "level", "label"], default: "level", label: { de: "Zeichen", en: "Mark" },
      labels: { none: { de: "Ohne", en: "None" }, level: { de: "Füllstand", en: "Level" }, label: { de: "Etikett", en: "Label" } },
      describe: { de: "Was im Körper zu sehen ist: nichts, die Milch bis zu einer gewellten Linie oder ein rundes Etikett in der Mitte.", en: "What shows inside the body: nothing, the milk up to a wavy line, or a round label in the middle." } },
  },
  presets: {
    bottle: { label: { de: "Milchflasche", en: "Milk bottle" }, values: { vessel: "bottle", mark: "level" } },
    carton: { label: { de: "Milchtüte", en: "Milk carton" }, values: { vessel: "carton", mark: "label", width: 10 } },
    "small-bottle": { label: { de: "Kleine Flasche", en: "Small bottle" }, values: { height: 15, width: 7.5, mark: "none" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, w = p.width, m = hw + CLEAR;
    const gefaess = (h: number): Part[] => {
      // Top of the ink box at y = 0 (centre line of the top stroke), bottom at y = h, centred on x = 0
      const r = Math.min(2, w * 0.2);
      const ecke = (s: number) => Array.from({ length: 5 }, (_, i): Pt => {
        const [x, y] = onCircle([w / 2 - r, h - r], r, 90 + i * 22.5);
        return [s * x, y];
      });
      const parts: Part[] = [];
      let koerper: number;
      if (p.vessel === "bottle") {
        // A cap a little wider than the neck, the neck, shoulders curving out to the body
        const kh = pen.width + 1.3, nw = Math.max(w * 0.5, pen.width + 1.5), kw = nw + 0.8;
        const hals = kh + Math.max(1, h * 0.08), schulter = Math.max(2.5, (w - nw) * 1.1);
        koerper = hals + schulter;
        const bogen = (s: number) => Array.from({ length: 7 }, (_, i): Pt => {
          const t = i / 6, e = (1 - Math.cos(Math.PI * t)) / 2;
          return [s * (nw / 2 + ((w - nw) / 2) * e), hals + schulter * t];
        });
        parts.push(area(polygon([-nw / 2, kh], [nw / 2, kh], ...bogen(1), ...ecke(1), ...ecke(-1).reverse(), ...bogen(-1).reverse())));
        parts.push(area(rect(-kw / 2, 0, kw, kh, Math.min(0.8, kh / 3))));
      } else {
        // The gable rises from the sides to a ridge; the seal stands on the ridge as a solid tab
        const f = Math.max(2, pen.width + 0.6), giebel = w * 0.32, fw = pen.width + 0.4;
        koerper = f + giebel;
        parts.push(area(polygon([0, f], [w / 2, koerper], ...ecke(1), ...ecke(-1).reverse(), [-w / 2, koerper])));
        parts.push(dot(rect(-fw / 2, 0, fw, f + hw)));
      }
      // Inside the body, clear of its outline
      const innen = w / 2 - m, oben = koerper + m, unten = h - m;
      if (p.mark === "level" && unten - oben > 2) {
        const yl = oben + (unten - oben) * 0.2, a = 0.6, ri = Math.max(0.3, r - m);
        const welle = Array.from({ length: 9 }, (_, i): Pt => [-innen + (2 * innen * i) / 8, yl + a * Math.sin((2 * Math.PI * i) / 8)]);
        const boden = (s: number) => Array.from({ length: 5 }, (_, i): Pt => {
          const [x, y] = onCircle([innen - ri, unten - ri], ri, 90 + i * 22.5);
          return [s * x, y];
        });
        parts.push(detail(polygon(...welle, ...boden(1), ...boden(-1).reverse()), true));
      }
      if (p.mark === "label") {
        // A solid dot closes onto the outline at 24 px when it is only CLEAR away: it keeps 0.75 more
        const rl = Math.min(2.5, innen - 0.75, (unten - oben) / 2 - 0.75);
        if (rl >= 1) parts.push(detail(circle([0, (oben + unten) / 2], rl), true));
      }
      return parts;
    };
    return largest(10, p.height, pen, gefaess);
  },
});
