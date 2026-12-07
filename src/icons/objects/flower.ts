import { circle, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, largest } from "../shared";

export const flower = defineIcon({
  id: "flower", category: "objects",
  title: { de: "Blume", en: "Flower" },
  description: {
    de: "Eine Blume mit runden Blütenblättern um eine Mitte auf einem Stängel, mit einem oder zwei Blättern daran; für Gärten, Blumenläden, Frühling, Natur und Geschenke.",
    en: "A flower with round petals around a centre on a stem, with one or two leaves on it; for gardens, florists, spring, nature and gifts.",
  },
  params: {
    petals: { type: "integer", min: 5, max: 8, default: 6, label: { de: "Blütenblätter", en: "Petals" },
      describe: { de: "Wie viele Blütenblätter um die Mitte stehen: 5 wie bei einer Wildrose, 6 üblich, 8 wie bei einer kleinen Margerite.", en: "How many petals stand around the centre: 5 as on a wild rose, 6 usual, 8 as on a small daisy." } },
    stem: { type: "number", min: 0.3, max: 0.5, step: 0.05, default: 0.45, label: { de: "Stängel", en: "Stem" },
      describe: { de: "Länge des Stängels als Anteil der ganzen Höhe: 0,3 eine große Blüte auf kurzem Stiel, 0,45 üblich, 0,5 eine kleine Blüte auf langem Stiel.", en: "Length of the stem as a share of the whole height: 0.3 a large bloom on a short stem, 0.45 usual, 0.5 a small bloom on a long stem." } },
    leaves: { type: "choice", options: ["none", "one", "two"], default: "one", label: { de: "Blätter", en: "Leaves" },
      labels: { none: { de: "Keine", en: "None" }, one: { de: "Eins", en: "One" }, two: { de: "Zwei", en: "Two" } },
      describe: { de: "Blätter am Stängel: keine, eins nach rechts oder zwei, nach beiden Seiten.", en: "Leaves on the stem: none, one to the right, or two, one to each side." } },
    centre: { type: "boolean", default: true, label: { de: "Mitte", en: "Centre" },
      describe: { de: "Eine runde Mitte in der Blüte, voll gezeichnet; in der gefüllten Form ausgespart.", en: "A round centre in the bloom, drawn solid; cut out in the filled style." } },
  },
  presets: {
    daisy: { label: { de: "Margerite", en: "Daisy" }, values: { petals: 8, stem: 0.5, leaves: "two" } },
    "wild-rose": { label: { de: "Wildrose", en: "Wild rose" }, values: { petals: 5, stem: 0.35 } },
    bloom: { label: { de: "Blüte", en: "Bloom" }, values: { stem: 0.3, leaves: "none", style: "filled" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, n = p.petals;
    const blume = (H: number): Part[] => {
      // The bloom's centre at (0, 0) with outer radius R; the petals are a wave on the outline whose valleys run round,
      // with a petal at the bottom where the stem leaves; more petals get shallower waves, so the notches stay open at 24 px
      const R = (H * (1 - p.stem)) / 2, tief = 0.22 * Math.min(1, 7 / n) ** 2, N = 12 * n;
      const r = (a: number) => R * (1 - (tief * (1 - Math.cos(n * a))) / 2);
      const umriss = Array.from({ length: N }, (_, i): Pt => { const a = (2 * Math.PI * i) / N; return [r(a) * Math.sin(a), r(a) * Math.cos(a)]; });
      const tal = R * (1 - tief), fuss = R + H * p.stem;
      const teile: Part[] = [area(polygon(...umriss))];
      // The centre is a solid disc with a clear ring of paper between it and the valleys
      const rc = Math.min(0.34 * R, tal - pen.width - CLEAR);
      if (p.centre && rc > 0.6) teile.push(detail(circle([0, 0], rc), true));
      // The stem starts on the outline at the bottom petal, so it joins the bloom in every style
      teile.push(stroke(line([0, R], [0, fuss])));
      // A solid leaf leaves the stem level along its top edge (no acute wedge of paper above it) and curves up to a tip
      const blatt = (s: number) => {
        const L = Math.max(0.75 * R, pen.width + 3), yb = R + hw + CLEAR + 0.35 * (fuss - R - hw - CLEAR);
        const b = Math.max(0.4 * L, pen.width), tip: Pt = [s * L, yb - 0.5 * L];
        const bez = (a: Pt, c: Pt, e: Pt) => Array.from({ length: 9 }, (_, i): Pt => { const t = i / 8, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * e[0], u * u * a[1] + 2 * u * t * c[1] + t * t * e[1]]; });
        const oben = bez([0, yb], [s * 0.5 * L, yb - 0.05 * L], tip), untere = bez(tip, [s * 0.8 * L, yb + 0.55 * L], [0, yb + b]);
        teile.push(dot(polygon(...oben, ...untere.slice(1, -1), [0, yb + b])));
      };
      if (p.leaves !== "none") blatt(1);
      if (p.leaves === "two") blatt(-1);
      return teile;
    };
    return largest(8, 21.5, pen, blume);
  },
});
