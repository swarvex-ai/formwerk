import { circle, onCircle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, hole, type Part } from "../define";
import { largest } from "../shared";

export const palette = defineIcon({
  id: "palette", category: "objects",
  title: { de: "Farbpalette", en: "Palette" },
  description: {
    de: "Eine Malerpalette mit Farbklecksen und einer Kerbe oder einem Loch für den Daumen, für Farben, Farbschemata, Design, Malen und Kunst.",
    en: "A painter's palette with dabs of paint and a notch or hole for the thumb, for colours, colour themes, design, painting and art.",
  },
  params: {
    aspect: { type: "number", min: 0.7, max: 1, step: 0.05, default: 0.8, label: { de: "Form", en: "Shape" },
      describe: { de: "Höhe der Palette im Verhältnis zur Breite: 0,7 ein flaches Oval wie eine Holzpalette, 0,8 üblich, 1 rund wie das Paletten-Symbol vieler Apps.", en: "Height of the palette as a share of its width: 0.7 a flat oval like a wooden palette, 0.8 usual, 1 round like the palette symbol of many apps." } },
    grip: { type: "choice", options: ["notch", "hole", "none"], default: "notch", label: { de: "Griff", en: "Grip" },
      labels: { notch: { de: "Kerbe", en: "Notch" }, hole: { de: "Daumenloch", en: "Thumb hole" }, none: { de: "Ohne", en: "None" } },
      describe: { de: "Wo der Daumen die Palette hält, unten rechts: eine runde Kerbe im Rand wie bei den meisten Paletten-Symbolen, ein rundes Daumenloch wie bei einer Holzpalette, oder nichts.", en: "Where the thumb holds the palette, at the bottom right: a round notch in the edge like most palette symbols, a round thumb hole like on a wooden palette, or nothing." } },
    dabs: { type: "choice", options: ["3", "4", "5"], default: "4", label: { de: "Farbkleckse", en: "Dabs" },
      labels: { "3": { de: "Drei", en: "Three" }, "4": { de: "Vier", en: "Four" }, "5": { de: "Fünf", en: "Five" } },
      describe: { de: "Anzahl der runden Farbkleckse im Bogen über die Palette: 3 groß und gut lesbar, 4 üblich, 5 kleiner. Mit Daumenloch und kräftigem Strich werden es weniger, wenn sie sonst zu eng am Loch lägen.", en: "Number of round dabs of paint in an arc across the palette: 3 large and easy to read, 4 usual, 5 smaller. With a thumb hole and a heavy stroke there are fewer when they would crowd the hole." } },
  },
  presets: {
    artist: { label: { de: "Künstler", en: "Artist" }, values: { aspect: 0.75, grip: "hole", dabs: "5" } },
    app: { label: { de: "App", en: "App" }, values: { aspect: 1 } },
    simple: { label: { de: "Einfach", en: "Simple" }, values: { dabs: "3", grip: "none" } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const brett = (w: number): Part[] => {
      const rx = w / 2, ry = rx * p.aspect;
      const rand = (deg: number): Pt => { const [x, y] = onCircle([0, 0], 1, deg); return [x * rx, y * ry]; };
      // The notch is a round bite centred on the edge at the lower right, 125° from the top
      const rb = p.grip === "notch" ? Math.max(hw + 0.9, 0.16 * w) : 0, mb = rand(125);
      const draussen = (q: Pt) => Math.hypot(q[0] - mb[0], q[1] - mb[1]) >= rb;
      const umriss: Pt[] = [];
      let von = 0, bis = 0;
      for (let i = 0; i < 360; i++) {
        const q = rand(125 + i);
        if (rb && !draussen(q)) { if (!von) continue; break; }
        if (!von) von = 125 + i;
        bis = 125 + i;
      }
      for (let d = von; d < bis - 2; d += 6) umriss.push(rand(d));
      umriss.push(rand(bis));
      if (rb) {
        // Back along the bite from where the edge leaves it to where it enters it, inside the palette
        const a0 = Math.atan2(rand(bis)[0] - mb[0], -(rand(bis)[1] - mb[1])) * 180 / Math.PI;
        let a1 = Math.atan2(rand(von)[0] - mb[0], -(rand(von)[1] - mb[1])) * 180 / Math.PI;
        while (a1 > a0) a1 -= 360;
        for (let k = 1; k < 8; k++) umriss.push(onCircle(mb, rb, a0 + ((a1 - a0) * k) / 8));
      }
      const teile: Part[] = [area(polygon(...umriss))];
      // Paper between two inked things stays at least LUFT wide, so nothing closes up at 24 px
      const LUFT = 1.1;
      // The thumb hole sits low on the right, LUFT in from the rim
      const rh = hw + 0.8, mh = ((q: Pt): Pt => [q[0] * (rx - rh - 2 * hw - LUFT - 0.2), q[1] * (ry - rh - 2 * hw - LUFT - 0.2)])(onCircle([0, 0], 1, 140));
      // The dabs hug the rim on the side away from the grip, spaced evenly along the arc (by length, so they do not bunch
      // at the ends of a flat oval) and as large as their spacing allows; with a thumb hole the arc is narrower, and
      // there are fewer dabs when they would still crowd the hole
      const kleckse = (n: number): [number, Pt[]] => {
        const spann = (n === 3 ? 120 : n === 4 ? 165 : 200) - (p.grip === "hole" ? 30 : 0);
        const lage = (rd: number): Pt[] => {
          const m = hw + LUFT + rd + 0.2, pt = (d: number): Pt => { const q = onCircle([0, 0], 1, 305 - spann / 2 + d * spann); return [q[0] * (rx - m), q[1] * (ry - m)]; };
          const len: number[] = [0];
          for (let i = 1; i <= 60; i++) { const p0 = pt((i - 1) / 60), p1 = pt(i / 60); len.push(len[i - 1] + Math.hypot(p1[0] - p0[0], p1[1] - p0[1])); }
          return Array.from({ length: n }, (_, k) => {
            const ziel = (len[60] * k) / (n - 1), i = Math.max(1, len.findIndex((l) => l >= ziel - 1e-9));
            return pt((i - 1 + (ziel - len[i - 1]) / Math.max(1e-9, len[i] - len[i - 1])) / 60);
          });
        };
        const passt = (r: number) => lage(r).every((q, k, l) => k === 0 || Math.hypot(q[0] - l[k - 1][0], q[1] - l[k - 1][1]) >= 2 * r + LUFT);
        let rd = 0.17 * w;
        while (rd > 0.9 && !passt(rd)) rd -= 0.05;
        return [rd, lage(rd)];
      };
      const frei = ([rd, l]: [number, Pt[]]) => p.grip !== "hole" || l.every((c) => Math.hypot(c[0] - mh[0], c[1] - mh[1]) >= rh + hw + LUFT + rd);
      let n = Number(p.dabs), k = kleckse(n);
      while (n > 3 && !frei(k)) k = kleckse(--n);
      for (const c of k[1]) teile.push(detail(circle(c, k[0]), true));
      if (p.grip === "hole") teile.push(hole(circle(mh, rh)));
      return teile;
    };
    return largest(12, 21, pen, brett);
  },
});
