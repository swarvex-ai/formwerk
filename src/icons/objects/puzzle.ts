import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, type Part } from "../define";
import { CLEAR, largest } from "../shared";

// What each side of the piece has, clockwise from the top: a knob (tab), a socket or a straight edge
const SIDES = { corner: ["tab", "tab", "flat", "flat"], edge: ["tab", "tab", "socket", "flat"], single: ["flat", "tab", "flat", "socket"] } as const;

export const puzzle = defineIcon({
  id: "puzzle",
  category: "objects",
  title: { de: "Puzzleteil", en: "Puzzle piece" },
  description: {
    de: "Ein Puzzleteil mit runden Nasen und Buchten, für Erweiterungen, Plug-ins, Module, Integrationen, Rätsel und Spiele.",
    en: "A jigsaw puzzle piece with round knobs and sockets, for extensions, plug-ins, modules, integrations, puzzles and games.",
  },
  params: {
    size: {
      type: "number", min: 16, max: 21.5, step: 0.5, default: 20,
      label: { de: "Größe", en: "Size" },
      describe: {
        de: "Größe des Teils mit seinen Nasen in Rasterpunkten (von 24): 16 klein, 20 üblich, 21,5 so groß wie möglich.",
        en: "Size of the piece with its knobs in grid units (of 24): 16 small, 20 usual, 21.5 as large as it gets.",
      },
    },
    knob: {
      type: "number", min: 0.16, max: 0.24, step: 0.01, default: 0.2,
      label: { de: "Nase", en: "Knob" },
      describe: {
        de: "Halbmesser des runden Kopfs der Nasen als Anteil der Seitenlänge: 0,16 klein und zierlich, 0,2 üblich, 0,24 groß und kräftig.",
        en: "Radius of the round head of the knobs as a share of the side: 0.16 small and dainty, 0.2 usual, 0.24 large and bold.",
      },
    },
    round: {
      type: "number", min: 0, max: 2, step: 0.5, default: 1,
      label: { de: "Rundung", en: "Rounding" },
      describe: {
        de: "Rundung der vier Ecken des Teils in Rasterpunkten: 0 eckig gestanzt, 1 leicht gerundet, 2 weich wie ein Kinderpuzzle.",
        en: "Rounding of the four corners of the piece in grid units: 0 square cut, 1 slightly rounded, 2 soft like a children's puzzle.",
      },
    },
    cut: {
      type: "choice", options: ["corner", "edge", "single"], default: "corner",
      label: { de: "Zuschnitt", en: "Cut" },
      labels: {
        corner: { de: "Zwei Nasen", en: "Two knobs" },
        edge: { de: "Nasen und Bucht", en: "Knobs and socket" },
        single: { de: "Nase und Bucht", en: "Knob and socket" },
      },
      describe: {
        de: "Was die Seiten haben: Nasen oben und rechts mit zwei geraden Seiten, dazu unten eine Bucht, oder nur rechts eine Nase und links eine Bucht.",
        en: "What the sides have: knobs at the top and right with two straight sides, plus a socket at the bottom, or only a knob on the right and a socket on the left.",
      },
    },
  },
  presets: {
    plugin: { label: { de: "Erweiterung", en: "Plug-in" }, values: { cut: "corner" } },
    jigsaw: { label: { de: "Puzzle", en: "Jigsaw" }, values: { cut: "edge", knob: 0.22, round: 0.5 } },
    toy: { label: { de: "Kinderpuzzle", en: "Toy puzzle" }, values: { cut: "single", knob: 0.24, round: 2 } },
  },
  build(p, pen) {
    const seiten = SIDES[p.cut as keyof typeof SIDES];
    // The neck is wide enough for clear paper inside it; the head is wider than the neck, but leaves clear paper
    // between a socket's head and the rounded corners beside it
    const knopf = (s: number) => {
      const w = Math.max(p.knob * s * 0.55, (pen.width + CLEAR + 0.3) / 2);
      const r = Math.max(Math.min(p.knob * s, s / 2 - pen.width - CLEAR - 0.4 * Math.min(p.round, s * 0.15)), w * 1.25);
      return { w, r, h: Math.sqrt(r * r - w * w), hals: Math.max(0.6, pen.width * 0.35) };
    };
    const teil = (s: number): Part[] => {
      const x0 = 12 - s / 2, y0 = 12 - s / 2, x1 = x0 + s, y1 = y0 + s;
      const { w, r, h, hals } = knopf(s);
      const rc = Math.min(p.round, s * 0.15);
      const ecken: Pt[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      const rand: Pt[] = [];
      for (let i = 0; i < 4; i++) {
        const a = ecken[i], b = ecken[(i + 1) % 4], d: Pt = [(b[0] - a[0]) / s, (b[1] - a[1]) / s], n: Pt = [d[1], -d[0]];
        // The corner at a, rounded by rc
        if (rc > 0) {
          const e = ecken[(i + 3) % 4], c: Pt = [a[0] + d[0] * rc + (e[0] - a[0]) / s * rc, a[1] + d[1] * rc + (e[1] - a[1]) / s * rc];
          for (let j = 0; j <= 4; j++) {
            const t = (j / 4) * (Math.PI / 2), u = Math.cos(t), v = Math.sin(t);
            rand.push([c[0] + rc * ((a[0] - e[0]) / s * v - d[0] * u), c[1] + rc * ((a[1] - e[1]) / s * v - d[1] * u)]);
          }
        } else rand.push(a);
        if (seiten[i] === "flat") continue;
        // A knob bulges out, a socket in: neck from the middle of the side, then the round head the long way round
        const g = seiten[i] === "tab" ? 1 : -1, m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const at = (u: number, v: number): Pt => [m[0] + d[0] * u + g * n[0] * v, m[1] + d[1] * u + g * n[1] * v];
        rand.push(at(-w, 0), at(-w, hals));
        const von = Math.atan2(-h, -w), weg = 2 * Math.PI - (Math.atan2(-h, w) - von);
        for (let j = 1; j < 16; j++) {
          const f = von - (j / 16) * weg;
          rand.push(at(r * Math.cos(f), hals + h + r * Math.sin(f)));
        }
        rand.push(at(w, hals), at(w, 0));
      }
      return [area(polygon(...rand))];
    };
    // The side for which the piece with one knob across it measures the size from ink to ink
    let seite = p.size;
    for (let i = 0; i < 4; i++) { const k = knopf(seite); seite = p.size - pen.width - (k.hals + k.h + k.r); }
    // A socket leaves clear paper beside its head and up to the opposite side, so a small piece with a heavy stroke grows
    const k = knopf(seite), mindest = Math.max(k.hals + k.h + k.r, 2 * k.r) + 2 * pen.width + 2 * CLEAR;
    return largest(6, Math.max(mindest, seite), pen, teil);
  },
});
