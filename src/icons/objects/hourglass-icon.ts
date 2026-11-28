import { line, polygon } from "../../core/vector";
import { area, defineIcon, detail, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const hourglassIcon = defineIcon({
  id: "hourglass-icon",
  category: "objects",
  title: { de: "Sanduhr", en: "Hourglass" },
  description: {
    de: "Eine Sanduhr mit Sand in zwei Glaskolben, zwischen Platten oder in einem Gestell, für Warten, Laden, Zeitlimits, Runden und Fristen.",
    en: "An hourglass with sand in two glass bulbs, between plates or in a stand, for waiting, loading, time limits, turns and deadlines.",
  },
  params: {
    height: {
      type: "number",
      min: 14,
      max: 20,
      step: 0.5,
      default: 18,
      label: { de: "Höhe", en: "Height" },
      describe: {
        de: "Höhe des Glases in Rasterpunkten (von 24): 14 klein, 18 üblich, 20 so hoch wie möglich.",
        en: "Height of the glass in grid units (of 24): 14 small, 18 usual, 20 as tall as it gets.",
      },
    },
    width: {
      type: "number",
      min: 0.5,
      max: 0.8,
      step: 0.05,
      default: 0.65,
      label: { de: "Breite", en: "Width" },
      describe: {
        de: "Breite der Kolben als Anteil der Höhe: 0,5 schmal, 0,65 üblich, 0,8 breit.",
        en: "Width of the bulbs as a share of the height: 0.5 slim, 0.65 usual, 0.8 wide.",
      },
    },
    sand: {
      type: "number",
      min: 0,
      max: 1,
      step: 0.05,
      default: 0.5,
      label: { de: "Sand", en: "Sand" },
      describe: {
        de: "Wie viel Sand schon unten angekommen ist: 0 ganz oben (Zeit beginnt), 0,5 halb, 1 ganz unten (Zeit ist um).",
        en: "How much sand has already run into the bottom: 0 all on top (time starts), 0.5 half, 1 all at the bottom (time is up).",
      },
    },
    frame: {
      type: "choice",
      options: ["none", "plates", "stand"],
      default: "plates",
      label: { de: "Fassung", en: "Frame" },
      labels: {
        none: { de: "Ohne", en: "None" },
        plates: { de: "Platten", en: "Plates" },
        stand: { de: "Gestell", en: "Stand" },
      },
      describe: {
        de: "Nur das Glas, dazu eine Platte oben und unten, oder dazu noch zwei Pfosten an den Seiten.",
        en: "Only the glass, plus one plate at the top and bottom, or those plus two posts at the sides.",
      },
    },
  },
  presets: {
    start: { label: { de: "Beginn", en: "Start" }, values: { sand: 0 } },
    done: { label: { de: "Abgelaufen", en: "Time up" }, values: { sand: 1 } },
    stand: { label: { de: "Im Gestell", en: "In a stand" }, values: { frame: "stand", width: 0.55 } },
    plain: { label: { de: "Nur Glas", en: "Glass only" }, values: { frame: "none" } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const glas = (h: number): Part[] => {
      const g = p.width * h / 2, yt = -h / 2, yb = h / 2;
      let n = hw + 0.6;
      for (let i = 0; i < 4; i++) n = hw * Math.hypot(1, (g - n) / (h / 2)) + 0.6;
      const parts: Part[] = [area(polygon([-g, yt], [g, yt], [n, 0], [g, yb], [-g, yb], [-n, 0]))];
      const d = hw + CLEAR, sec = Math.hypot(1, (g - n) / (h / 2));
      const innen = (y: number) => n + (g - n) * Math.abs(y) / (h / 2) - d * sec;
      const eng = (h / 2) * (0.6 + d * sec - n) / (g - n);
      const flaeche = (a: number, b: number) => (innen(a) + innen(b)) * Math.abs(b - a);
      // `a` starts on the rim (wide) side, `b` on the neck side, so the loop keeps the area bracket valid.
      const pegel = (hals: number, rand: number, anteil: number): number => {
        let a = rand, b = hals;
        const ziel = anteil * flaeche(rand, hals);
        for (let i = 0; i < 30; i++) {
          const m = (a + b) / 2;
          if (flaeche(rand, m) < ziel) a = m; else b = m;
        }
        return a;
      };
      const stueck = (y0: number, y1: number) => {
        if (y1 - y0 < 1) return;
        parts.push(detail(polygon([-innen(y0), y0], [innen(y0), y0], [innen(y1), y1], [-innen(y1), y1]), true));
      };
      // Top bulb empties from the top: sand sits at its bottom, next to the neck.
      if (p.sand < 1) stueck(pegel(-eng, -h / 2 + d, p.sand), -eng);
      // Bottom bulb fills from its floor: sand rests on the floor, next to the neck.
      if (p.sand > 0) stueck(pegel(eng, h / 2 - d, p.sand), h / 2 - d);
      if (p.frame !== "none") {
        const q = p.frame === "stand" ? g + pen.width + CLEAR : g + 1.5;
        parts.push(stroke(line([-q, yt], [q, yt])), stroke(line([-q, yb], [q, yb])));
        if (p.frame === "stand") for (const s of [-1, 1]) parts.push(stroke(line([s * q, yt], [s * q, yb])));
      }
      return parts;
    };
    return largest(10, p.height, pen, glas);
  },
});
