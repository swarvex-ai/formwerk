import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { CLEAR, inkRadius, largest } from "../shared";

export const vaseIcon = defineIcon({
  id: "vase-icon", category: "objects",
  title: { de: "Vase", en: "Vase" },
  description: {
    de: "Ein Tongefäß von der Seite: eine Vase mit Hals und Fuß, eine Amphore mit zwei Henkeln oder ein Krug mit Henkel und Ausguss, auf Wunsch mit einem Zierband; für Töpferei, Keramik, Museen, Antike und Dekoration.",
    en: "A clay vessel seen from the side: a vase with neck and foot, an amphora with two handles or a jug with a handle and a spout, with a decorative band if wanted; for pottery, ceramics, museums, antiquity and decoration.",
  },
  params: {
    shape: { type: "choice", options: ["vase", "amphora", "jug"], default: "vase", label: { de: "Form", en: "Shape" },
      labels: { vase: { de: "Vase", en: "Vase" }, amphora: { de: "Amphore", en: "Amphora" }, jug: { de: "Krug", en: "Jug" } },
      describe: { de: "Eine Vase ohne Henkel mit dem Bauch unten, eine Amphore mit zwei Henkeln vom Hals zur Schulter und schmalem Fuß, oder ein Krug mit einem Henkel rechts und einem Ausguss links.", en: "A vase without handles with its belly low, an amphora with two handles from neck to shoulder and a narrow foot, or a jug with one handle on the right and a spout on the left." } },
    height: { type: "number", min: 14, max: 20, step: 0.5, default: 19, label: { de: "Höhe", en: "Height" },
      describe: { de: "Gesamthöhe in Rasterpunkten (von 24): 14 gedrungen wie eine kleine Schale mit Hals, 19 üblich, 20 so hoch wie möglich.", en: "Total height in grid units (of 24): 14 squat like a small pot with a neck, 19 usual, 20 as tall as it gets." } },
    belly: { type: "number", min: 9, max: 14, step: 0.5, default: 12, label: { de: "Bauch", en: "Belly" },
      describe: { de: "Breite an der weitesten Stelle in Rasterpunkten (von 24): 9 schlank, 12 üblich, 14 bauchig; eine Amphore höchstens drei Viertel so breit wie hoch.", en: "Width at the widest point in grid units (of 24): 9 slim, 12 usual, 14 round-bellied; an amphora at most three quarters of its height." } },
    neck: { type: "number", min: 0.25, max: 0.5, step: 0.05, default: 0.35, label: { de: "Hals", en: "Neck" },
      describe: { de: "Breite des Halses als Anteil der Bauchbreite: 0,25 ein enger Hals wie an einer Flaschenvase, 0,35 üblich, 0,5 ein weiter Hals wie an einem Krug.", en: "Width of the neck as a share of the belly width: 0.25 a narrow neck like on a bottle vase, 0.35 usual, 0.5 a wide neck like on a jug." } },
    band: { type: "boolean", default: true, label: { de: "Zierband", en: "Band" },
      describe: { de: "Ein waagrechtes Band um den Bauch, wie ein aufgemalter Streifen.", en: "A horizontal band round the belly, like a painted stripe." } },
  },
  presets: {
    vase: { label: { de: "Vase", en: "Vase" }, values: { shape: "vase" } },
    amphora: { label: { de: "Amphore", en: "Amphora" }, values: { shape: "amphora", belly: 13, neck: 0.3 } },
    jug: { label: { de: "Krug", en: "Jug" }, values: { shape: "jug", neck: 0.45, band: false } },
  },
  build(p, pen) {
    const hw = pen.width / 2;
    const gefaess = (h: number): Part[] => {
      // An amphora is never wider than three quarters of its height, or its ears spread into a flat dish
      const B = p.shape === "amphora" ? Math.min(p.belly, 0.75 * h) : p.belly, nw = Math.max(B * p.neck, p.shape === "jug" ? 2 * pen.width + 1.5 : pen.width + 1.5);
      // Top of the lip at y = 0, foot at y = h; the half width w(y) runs smoothly between the key heights
      const amph = p.shape === "amphora", krug = p.shape === "jug";
      const lip = Math.max(pen.width + 0.6, 0.08 * h), halsEnde = (amph ? 0.36 : krug ? 0.22 : 0.32) * h;
      const bauchY = (amph ? 0.5 : krug ? 0.6 : 0.62) * h, fuss = (amph ? 0.28 : krug ? 0.62 : 0.5) * B;
      const lw = nw + 1.6;
      const keys: [number, number][] = [[0, lw / 2], [lip, nw / 2], [halsEnde, nw / 2], [bauchY, B / 2], [h, fuss / 2]];
      const w = (y: number) => {
        for (let i = 1; i < keys.length; i++) if (y <= keys[i][0]) {
          const [y0, a] = keys[i - 1], [y1, b] = keys[i], t = (y - y0) / (y1 - y0), e = (1 - Math.cos(Math.PI * t)) / 2;
          return a + (b - a) * e;
        }
        return fuss / 2;
      };
      const ys = [0, ...Array.from({ length: 4 }, (_, i) => (lip * (i + 1)) / 4), ...Array.from({ length: 6 }, (_, i) => lip + ((halsEnde - lip) * (i + 1)) / 6),
        ...Array.from({ length: 10 }, (_, i) => halsEnde + ((bauchY - halsEnde) * (i + 1)) / 10), ...Array.from({ length: 10 }, (_, i) => bauchY + ((h - bauchY) * (i + 1)) / 10)];
      const rechts = ys.map((y): Pt => [w(y), y]);
      const links = ys.map((y): Pt => [-w(y), y]);
      // The jug's spout: the lip on the left draws out to a point, its underside running straight down to the neck
      if (krug) links.splice(0, 3, [-(lw / 2 + 1.4), -0.4]);
      // The inside of the spout's point would show as a sliver of paper at 24 px: it is solid along the rim until the
      // neck is a clear gap below it
      const spitze: Part[] = [];
      if (krug) {
        const [t, u] = [links[0], links[1]], xe = u[0] + pen.width + CLEAR, ye = t[1] + ((xe - t[0]) / (rechts[0][0] - t[0])) * (rechts[0][1] - t[1]);
        spitze.push(dot(polygon(t, [xe, ye], u)));
      }
      const teile: Part[] = [area(polygon(...rechts, ...links.reverse())), ...spitze];
      // Shortest distance from a point to a polyline
      const abstand = ([x, y]: Pt, linie: readonly Pt[]) => Math.min(...linie.slice(1).map((b, i) => {
        const a = linie[i], vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy || 1)));
        return Math.hypot(x - a[0] - t * vx, y - a[1] - t * vy);
      }));
      let griff: Pt[] = [];
      const henkel = (s: number) => {
        if (amph) {
          // An ear from the rim (level with it, so no pocket opens under the lip), bowing out past the shoulder and
          // onto it square, along the side's normal, so no thin wedge closes on either side at 24 px. On a squat
          // amphora it reaches down the shoulder, so the hole inside it stays open
          const y1 = hw, y2 = Math.max(halsEnde + (bauchY - halsEnde) * 0.8, y1 + 2 * pen.width + 1.4), xa = lw / 2 - hw / 2, xb = w(y2) - hw / 2;
          const xo = Math.max(...Array.from({ length: 9 }, (_, i) => w(y1 + ((y2 - y1) * i) / 8)), lw / 2) + pen.width + CLEAR;
          const d = 0.05, sl = (w(y2 + d) - w(y2 - d)) / (2 * d), n = Math.hypot(1, sl), k = 1.4 * (xo - xb);
          const c1: Pt = [xo + 0.3 * (xo - xa), y1], c2: Pt = [xb + k / n, y2 - (k * sl) / n];
          const pts = Array.from({ length: 13 }, (_, i): Pt => { const t = i / 12, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
            return [a * xa + b * c1[0] + c * c2[0] + e * xb, a * y1 + b * c1[1] + c * c2[1] + e * y2]; });
          griff = pts;
          return stroke(line(...pts.map(([x, y]): Pt => [s * x, y])));
        }
        // The jug's handle: level with the rim (no pocket opens under the lip), out, down and back in onto the side;
        // the lower bend ends before the side, so the handle meets it square and no thin wedge closes at 24 px
        const y2 = bauchY;
        const xo = Math.max(B / 2 + pen.width + CLEAR, w(y2) + pen.width + CLEAR, nw / 2 + pen.width + CLEAR + 0.8);
        // The upper bend shrinks until it stays clear of a shoulder that swells out below it
        const bogen = (r: number) => Array.from({ length: 4 }, (_, i): Pt => { const a = (Math.PI / 2) * ((i + 1) / 4); return [xo - r + r * Math.sin(a), r - r * Math.cos(a)]; });
        let r = Math.min(xo - lw / 2, y2 / 2) * 0.8;
        while (r > 0.3 && bogen(r).some((q) => abstand(q, rechts) < pen.width + CLEAR)) r *= 0.9;
        const rb = Math.max(0.2, Math.min(r, xo - w(y2) - hw));
        const pts: Pt[] = [[lw / 2 - hw / 2, 0], [xo - r, 0], ...bogen(r)];
        pts.push([xo, y2 - rb]);
        for (let i = 1; i <= 4; i++) { const a = (Math.PI / 2) * (i / 4); pts.push([xo - rb * (1 - Math.cos(a)), y2 - rb + rb * Math.sin(a)]); }
        pts.push([w(y2) - hw / 2, y2]);
        griff = pts;
        return stroke(line(...pts.map(([x, y]): Pt => [s * x, y])));
      };
      if (amph) teile.push(henkel(1), henkel(-1));
      if (krug) teile.push(henkel(1));
      if (p.band) {
        // The band's ends keep clear of the outline also where the side curves in above or below it, and of the end of
        // a handle: measured to the lines themselves, not only across
        const yb = bauchY + (krug ? 0.12 * h : 0), frei = hw + inkRadius(pen) + CLEAR + (p.style === "filled" ? 0.75 : 0);
        let x = w(yb) - frei;
        while (x > 1 && Math.min(abstand([x, yb], rechts), griff.length ? abstand([x, yb], griff) : Infinity) < frei) x -= 0.1;
        if (x > 1) teile.push(detail(line([-x, yb], [x, yb])));
      }
      return teile;
    };
    return largest(10, p.height, pen, gefaess);
  },
});
