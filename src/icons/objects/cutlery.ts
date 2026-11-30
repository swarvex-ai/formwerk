import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const cutlery = defineIcon({
  id: "cutlery", category: "objects",
  title: { de: "Besteck", en: "Cutlery" },
  description: {
    de: "Zwei Besteckteile nebeneinander, Gabel und Messer, Gabel und Löffel oder Messer und Löffel, für Restaurants, Essen, Speisekarten, Kantinen und Küchen.",
    en: "Two pieces of cutlery side by side, a fork and knife, a fork and spoon or a knife and spoon, for restaurants, meals, menus, canteens and kitchens.",
  },
  params: {
    set: { type: "choice", options: ["fork-knife", "fork-spoon", "knife-spoon"], default: "fork-knife", label: { de: "Besteckteile", en: "Pieces" },
      labels: { "fork-knife": { de: "Gabel und Messer", en: "Fork and knife" }, "fork-spoon": { de: "Gabel und Löffel", en: "Fork and spoon" }, "knife-spoon": { de: "Messer und Löffel", en: "Knife and spoon" } },
      describe: { de: "Welche zwei Teile nebeneinander liegen, links und rechts wie am gedeckten Tisch: Gabel und Messer für ein Restaurant, Gabel und Löffel für Essen allgemein, Messer und Löffel für Suppe.", en: "Which two pieces lie side by side, left and right as at a laid table: fork and knife for a restaurant, fork and spoon for food in general, knife and spoon for soup." } },
    length: { type: "number", min: 14, max: 20, step: 0.5, default: 18, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Besteckteile in Rasterpunkten (von 24): 14 kurz und gedrungen, 18 üblich, 20 lang über fast die ganze Höhe.", en: "Length of the pieces in grid units (of 24): 14 short and stubby, 18 usual, 20 long over almost the whole height." } },
    head: { type: "number", min: 0.35, max: 0.5, step: 0.05, default: 0.4, label: { de: "Kopf", en: "Head" },
      describe: { de: "Anteil von Zinken, Klinge und Laffe an der ganzen Länge: 0,35 ein langer Griff, 0,4 üblich, 0,5 halb Kopf, halb Griff.", en: "Share of the tines, blade and bowl in the whole length: 0.35 a long handle, 0.4 usual, 0.5 half head, half handle." } },
    tines: { type: "choice", options: ["3", "4"], default: "4", label: { de: "Zinken", en: "Tines" },
      labels: { "3": { de: "Drei", en: "Three" }, "4": { de: "Vier", en: "Four" } },
      describe: { de: "Zinken der Gabel: vier wie an einer Tafelgabel, drei schmaler wie an einer Kuchengabel; ohne Gabel ohne Wirkung.", en: "Tines of the fork: four as on a dinner fork, three and narrower as on a cake fork; no effect without a fork." } },
  },
  presets: {
    restaurant: { label: { de: "Restaurant", en: "Restaurant" }, values: { set: "fork-knife" } },
    meal: { label: { de: "Mahlzeit", en: "Meal" }, values: { set: "fork-spoon", tines: "3" } },
    soup: { label: { de: "Suppe", en: "Soup" }, values: { set: "knife-spoon", head: 0.45 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, n = Number(p.tines);
    // Tines spaced so the paper between them reads at 24 px; blade and bowl just wide enough to show their inside
    const teilung = pen.width + 1.1, bw = pen.width + 1.5, rx = hw + 1.5;
    const breite = { fork: (n - 1) * teilung, knife: bw, spoon: 2 * rx };
    const stueck = (art: "fork" | "knife" | "spoon", x: number, L: number): Part[] => {
      const h = p.head * L, griff = (gx: number) => stroke(line([gx, h], [gx, L]));
      if (art === "fork") {
        // The outer tines run into a U that ends in the handle; the inner tines stop where they meet it
        const W = breite.fork / 2, t = 0.5 * h, u = (xx: number) => t + (h - t) * Math.sqrt(Math.max(0, 1 - (xx / W) ** 2));
        const teile: Part[] = [stroke(line([x - W, 0], ...Array.from({ length: 13 }, (_, i): Pt => {
          const a = Math.PI - (Math.PI * i) / 12;
          return [x + W * Math.cos(a), t + (h - t) * Math.sin(a)];
        }), [x + W, 0]))];
        for (let k = 1; k < n - 1; k++) { const xx = -W + k * teilung; teile.push(stroke(line([x + xx, 0], [x + xx, u(xx)]))); }
        return [...teile, griff(x)];
      }
      if (art === "knife") {
        // A straight back that runs on into the handle; the edge leaves the round tip level, and the blade, longer than
        // the fork's head, narrows into the handle at its foot
        const l = x - bw / 2, kh = Math.min(0.6, p.head + 0.15) * L, bauch = 0.35 * kh;
        const kante = Array.from({ length: 9 }, (_, i): Pt => { const a = (Math.PI / 2) * (i / 8); return [l + bw * Math.sin(a), bauch * (1 - Math.cos(a))]; });
        return [area(polygon([l, kh], [l, 0], ...kante.slice(1), [l + bw, 0.75 * kh], [l + 0.45 * bw, kh])), stroke(line([l, kh], [l, L]))];
      }
      const ry = h / 2;
      return [area(polygon(...Array.from({ length: 24 }, (_, i): Pt => [x + rx * Math.sin((Math.PI * i) / 12), ry - ry * Math.cos((Math.PI * i) / 12)]))), griff(x)];
    };
    const [a, b] = p.set.split("-") as ("fork" | "knife" | "spoon")[];
    // The ink of the two pieces keeps a clear space between them
    const abstand = breite[a] / 2 + breite[b] / 2 + pen.width + CLEAR + 0.25;
    return largest(8, p.length, pen, (L) => [...stueck(a, 0, L), ...stueck(b, abstand, L)]);
  },
});
