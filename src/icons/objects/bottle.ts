import { circle, onCircle, polygon, rect, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const bottle = defineIcon({
  id: "bottle", category: "objects",
  title: { de: "Flasche", en: "Bottle" },
  description: {
    de: "Eine Flasche von der Seite mit langem Hals: eine Weinflasche mit hohen oder abfallenden Schultern oder eine bauchige Flasche, mit Korken, Kapsel oder Kronkorken und auf Wunsch mit Etikett; für Wein, Getränke, Weinkeller, Glashütten, Einkaufslisten und Pfand.",
    en: "A bottle seen from the side with a long neck: a wine bottle with high or sloping shoulders or a round-bellied bottle, with a cork, a foil capsule or a crown cap and a label if wanted; for wine, drinks, cellars, glassworks, shopping lists and bottle deposits.",
  },
  params: {
    shape: { type: "choice", options: ["bordeaux", "burgundy", "round"], default: "bordeaux", label: { de: "Form", en: "Shape" },
      labels: { bordeaux: { de: "Hohe Schultern", en: "High shoulders" }, burgundy: { de: "Abfallende Schultern", en: "Sloping shoulders" }, round: { de: "Bauchig", en: "Round belly" } },
      describe: { de: "Form des Körpers: gerade Wände mit kurzen, runden Schultern wie eine Bordeauxflasche, lang abfallende Schultern wie eine Burgunderflasche, oder ein runder Bauch wie eine Likörflasche.", en: "Shape of the body: straight sides with short round shoulders like a Bordeaux bottle, long sloping shoulders like a Burgundy bottle, or a round belly like a liqueur bottle." } },
    height: { type: "number", min: 14, max: 20, step: 0.5, default: 19.5, label: { de: "Höhe", en: "Height" },
      describe: { de: "Gesamthöhe mit Verschluss in Rasterpunkten (von 24): 14 gedrungen wie eine kleine Flasche, 19,5 üblich, 20 so hoch wie möglich.", en: "Total height with the closure in grid units (of 24): 14 squat like a small bottle, 19.5 usual, 20 as tall as it gets." } },
    width: { type: "number", min: 6, max: 11, step: 0.5, default: 8, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Körpers in Rasterpunkten (von 24): 6 schlank, 8 üblich, 11 breit und bauchig.", en: "Width of the body in grid units (of 24): 6 slim, 8 usual, 11 wide and bulky." } },
    neck: { type: "number", min: 0.1, max: 0.35, step: 0.05, default: 0.2, label: { de: "Hals", en: "Neck" },
      describe: { de: "Länge des Halses als Anteil der Höhe: 0,1 kurz wie eine Saftflasche, 0,2 wie eine Weinflasche, 0,35 lang wie eine Likörflasche.", en: "Length of the neck as a share of the height: 0.1 short like a juice bottle, 0.2 like a wine bottle, 0.35 long like a liqueur bottle." } },
    closure: { type: "choice", options: ["cork", "capsule", "crown"], default: "cork", label: { de: "Verschluss", en: "Closure" },
      labels: { cork: { de: "Korken", en: "Cork" }, capsule: { de: "Kapsel", en: "Capsule" }, crown: { de: "Kronkorken", en: "Crown cap" } },
      describe: { de: "Was oben auf dem Hals sitzt: ein Korken, der herausschaut, eine lange Kapsel über dem Hals wie bei Wein, oder ein flacher Kronkorken wie bei Bier.", en: "What sits on top of the neck: a cork sticking out, a long foil capsule over the neck as on wine, or a flat crown cap as on beer." } },
    label: { type: "boolean", default: true, label: { de: "Etikett", en: "Label" },
      describe: { de: "Ein Etikett auf dem Körper: ein Band von Wand zu Wand auf geraden Flaschen, ein runder Fleck auf der bauchigen.", en: "A label on the body: a band from side to side on straight bottles, a round patch on the round-bellied one." } },
  },
  presets: {
    "red-wine": { label: { de: "Rotwein", en: "Red wine" }, values: { shape: "bordeaux", closure: "capsule" } },
    burgundy: { label: { de: "Burgunder", en: "Burgundy" }, values: { shape: "burgundy", width: 8.5, closure: "cork" } },
    beer: { label: { de: "Bierflasche", en: "Beer bottle" }, values: { shape: "burgundy", width: 7, neck: 0.15, closure: "crown" } },
    liqueur: { label: { de: "Likör", en: "Liqueur" }, values: { shape: "round", width: 10, neck: 0.35, label: false } },
  },
  build(p, pen) {
    const hw = pen.width / 2, w = p.width, m = hw + CLEAR;
    const flasche = (h: number): Part[] => {
      // Top of the ink box at y = 0 (centre line of the top of the closure), bottom at y = h, centred on x = 0
      const nw = Math.max(w * 0.38, pen.width + 1.5), parts: Part[] = [];
      // The closure; the neck starts at kh
      let kh: number;
      if (p.closure === "cork") {
        kh = pen.width + 0.8;
        const cw = Math.max(pen.width + 0.4, nw * 0.7);
        parts.push(dot(rect(-cw / 2, 0, cw, kh + hw, Math.min(0.4, cw / 4))));
      } else if (p.closure === "capsule") {
        kh = Math.max(pen.width + 1.3, p.neck * h * 0.5);
        const kw = nw + 0.8;
        parts.push(area(rect(-kw / 2, 0, kw, kh, Math.min(0.6, kh / 3))));
      } else {
        kh = pen.width + 0.6;
        const kw = nw + 1.2;
        parts.push(dot(rect(-kw / 2, 0, kw, kh, 0)));
      }
      const r = Math.min(2, w * 0.2);
      const hals = Math.min(kh + p.neck * h, h - r - 3);
      const ecke = (s: number) => Array.from({ length: 5 }, (_, i): Pt => {
        const [x, y] = onCircle([w / 2 - r, h - r], r, 90 + i * 22.5);
        return [s * x, y];
      });
      let seite: (s: number) => Pt[], koerper: number;
      if (p.shape === "round") {
        // A belly of width w whose top meets the neck at y = hals
        const a = w / 2, s0 = Math.sqrt(1 - (nw / w) ** 2), b = (h - hals) / (1 + s0), cy = h - b, f0 = Math.asin(nw / w);
        seite = (s) => Array.from({ length: 13 }, (_, i): Pt => {
          const f = f0 + ((Math.PI - f0) * i) / 12;
          return [s * a * Math.sin(f), cy - b * Math.cos(f)];
        });
        koerper = cy;
        parts.push(area(polygon([-nw / 2, kh], [nw / 2, kh], ...seite(1), ...seite(-1).reverse().slice(1))));
        const rl = Math.min(2.5, a - m - 0.75, b - m - 0.75);
        if (p.label && rl >= 1) parts.push(detail(circle([0, cy + b * 0.1], rl), true));
        return parts;
      }
      // Shoulders: a short quarter round (bordeaux) or a long cosine slope (burgundy), then the straight side
      const breit = (w - nw) / 2;
      const sh = Math.min(p.shape === "bordeaux" ? Math.max(2, breit * 1.1) : Math.max(3, breit * 2), h - r - hals - 1);
      const schulter = (s: number) => Array.from({ length: 7 }, (_, i): Pt => {
        const t = i / 6;
        const e = p.shape === "bordeaux" ? [Math.sin((t * Math.PI) / 2), 1 - Math.cos((t * Math.PI) / 2)] : [(1 - Math.cos(Math.PI * t)) / 2, t];
        return [s * (nw / 2 + breit * e[0]), hals + sh * e[1]];
      });
      koerper = hals + sh;
      parts.push(area(polygon([-nw / 2, kh], [nw / 2, kh], ...schulter(1), ...ecke(1), ...ecke(-1).reverse(), ...schulter(-1).reverse())));
      // The label: a band across the straight side from wall to wall (a hair into the stroke, so no seam shows), clear of
      // the bottom
      const oben = koerper + (p.shape === "bordeaux" ? 0.5 : 0), unten = h - hw - CLEAR - 0.5, lw = w / 2 - hw + 0.1;
      const lh = Math.min((unten - oben) * 0.6, 5);
      if (p.label && lh >= 1.5) parts.push(detail(rect(-lw, oben + (unten - oben - lh) / 2, 2 * lw, lh), true));
      return parts;
    };
    return largest(10, p.height, pen, flasche);
  },
});
