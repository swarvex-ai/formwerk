import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { largest } from "../shared";

export const sprout = defineIcon({
  id: "sprout",
  category: "objects",
  title: { de: "Keimling", en: "Sprout" },
  description: {
    de: "Ein junger Keimling mit zwei Keimblättern auf einem kurzen Stängel, der aus einem Erdhügel wächst, für Wachstum, Anfang, Natur und Gärten.",
    en: "A young sprout with two seed leaves on a short stem, growing out of a mound of soil, for growth, beginnings, nature and gardens.",
  },
  params: {
    stem: {
      type: "number",
      min: 0.6,
      max: 1.4,
      step: 0.1,
      default: 1,
      label: { de: "Stängel", en: "Stem" },
      describe: {
        de: "Länge des Stängels im Verhältnis zu einem Blatt: 0,6 ein gerade gekeimter Sämling, 1 üblich, 1,4 ein hochgeschossener Keimling.",
        en: "Length of the stem as a share of one leaf: 0.6 a seedling just come up, 1 usual, 1.4 a tall, leggy sprout.",
      },
    },
    spread: {
      type: "number",
      min: 50,
      max: 80,
      step: 5,
      default: 60,
      label: { de: "Öffnung", en: "Spread" },
      describe: {
        de: "Winkel jedes Blatts zur Senkrechten in Grad: 50 steil wie ein V, 60 üblich, 80 fast waagerecht ausgebreitet.",
        en: "Angle of each leaf from the vertical in degrees: 50 steep like a V, 60 usual, 80 spread out almost level.",
      },
    },
    breadth: {
      type: "number",
      min: 0.4,
      max: 0.65,
      step: 0.05,
      default: 0.5,
      label: { de: "Breite", en: "Breadth" },
      describe: {
        de: "Breite eines Blatts im Verhältnis zu seiner Länge: 0,4 schmal wie bei Gras oder Zwiebeln, 0,5 üblich, 0,65 rund wie bei Kresse oder Bohnen.",
        en: "Width of a leaf as a share of its length: 0.4 narrow as on grass or onions, 0.5 usual, 0.65 round as on cress or beans.",
      },
    },
    soil: {
      type: "boolean",
      default: true,
      label: { de: "Erde", en: "Soil" },
      describe: {
        de: "Ein flacher Erdhügel, aus dem der Stängel wächst; ohne steht der Keimling frei.",
        en: "A low mound of soil the stem grows out of; without it the sprout stands on its own.",
      },
    },
  },
  presets: {
    seedling: { label: { de: "Sämling", en: "Seedling" }, values: { stem: 0.7, spread: 55 } },
    cress: { label: { de: "Kresse", en: "Cress" }, values: { breadth: 0.65, spread: 70, stem: 1.2 } },
    growth: { label: { de: "Wachstum", en: "Growth" }, values: { soil: false, style: "filled" } },
  },
  build(p, pen) {
    const N = 20, theta = (p.spread * Math.PI) / 180;
    const keimling = (L: number): Part[] => {
      const teile: Part[] = [];
      const blatt = (s: number) => {
        // The leaf runs from the stem tip (0, 0) outwards and up, its sides at a right angle to the centre line
        const ux = s * Math.sin(theta), uy = -Math.cos(theta), nx = -uy, ny = ux;
        const links: Pt[] = [], rechts: Pt[] = [];
        for (let i = 0; i <= N; i++) {
          const t = i / N, w = (p.breadth * L / 2) * Math.sin(Math.PI * t);
          links.push([ux * t * L + nx * w, uy * t * L + ny * w]); rechts.push([ux * t * L - nx * w, uy * t * L - ny * w]);
        }
        const umriss = [...links, ...rechts.slice(1, -1).reverse()];
        // Tip and base are solid up to where the leaf is wide enough for paper at 24 px, as on the leaf icon
        const weit = pen.width * 1.15 + 1.25, offen = (i: number) => Math.hypot(links[i][0] - rechts[i][0], links[i][1] - rechts[i][1]) >= weit;
        // A leaf too narrow for more than a sliver of paper is solid
        if (p.breadth * L < weit + 1.2) { teile.push(dot(polygon(...umriss))); return; }
        let a = 1, b = N - 1;
        while (a < N / 2 && !offen(a)) a++;
        while (b > N / 2 && !offen(b)) b--;
        teile.push(area(polygon(...umriss)), dot(polygon(...links.slice(0, a + 1), ...rechts.slice(1, a + 1).reverse())), dot(polygon(...links.slice(b, N + 1), ...rechts.slice(b, N).reverse())));
      };
      blatt(-1); blatt(1);
      const fuss = p.stem * L;
      if (p.soil) {
        // A low mound of soil, solid in every style: half an ellipse on a flat base, the stem enters at its top
        const rx = Math.max(0.8 * L, 3), ry = Math.max(0.3 * rx, pen.width + 1.25), boden = fuss + ry;
        const huegel: Pt[] = [];
        for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; huegel.push([-rx * Math.cos(a), boden - ry * Math.sin(a)]); }
        teile.push(dot(polygon(...huegel)));
      }
      // The stem starts half a pen above the leaf base, so narrow steep leaves stay joined to it
      teile.push(stroke(line([0, -pen.width / 2], [0, fuss])));
      return teile;
    };
    return largest(4, 20, pen, keimling);
  },
});
