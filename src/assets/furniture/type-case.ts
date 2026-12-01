import { BoxGeometry, BufferGeometry, CylinderGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

// Compartment widths per row of a California job case, back row first: lower case on the left two thirds
const LOWER = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 2, 2, 2, 1, 1, 2, 2],
  [1, 1, 2, 2, 2, 1, 1, 2, 2],
  [2, 2, 2, 2, 4, 2, 2],
  [2, 2, 2, 2, 4, 2, 2],
  [2, 2, 3, 4, 3, 2],
];

export const typeCase = defineAsset({
  id: "type-case", category: "furniture",
  title: { de: "Setzkasten-Regal", en: "Type case cabinet" },
  description: { de: "Schrank einer Druckerei mit einem Stapel flacher Setzkästen als Schubladen und einer schrägen Arbeitsplatte, auf der ein offener Setzkasten mit Fächern voller Bleilettern liegt; der oberste Kasten lässt sich herausziehen.", en: "A print shop cabinet with a stack of shallow type cases as drawers and a sloping top on which an open case lies, its compartments full of lead type; the top case slides out." },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.7, max: 1.2, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Breite des Schranks: 0,9 m für einen üblichen Setzkasten, 1,2 m für einen breiten Doppelkasten.", en: "Width of the cabinet: 0.9 m for a usual type case, 1.2 m for a wide double case." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.9, max: 1.2, step: 0.01, default: 1.05, unit: "m",
      describe: { de: "Höhe der Vorderkante der Arbeitsplatte: 1,05 m zum Setzen im Stehen, 0,9 m für einen niedrigen Schrank.", en: "Height of the front edge of the top: 1.05 m for setting type standing up, 0.9 m for a low cabinet." } },
    cases: { type: "integer", label: { de: "Kästen", en: "Cases" }, min: 6, max: 20, default: 12,
      describe: { de: "Zahl der Setzkästen übereinander im Schrank: 12 üblich, 20 flache Kästen in einem vollen Regal; nur der oberste bewegt sich (bewegliches Teil „case“).", en: "Number of type cases stacked in the cabinet: 12 usual, 20 shallow cases in a full rack; only the top one moves (movable part \"case\")." } },
    slant: { type: "number", label: { de: "Neigung", en: "Slant" }, min: 0, max: 20, step: 1, default: 12, unit: "°",
      describe: { de: "Neigung der Arbeitsplatte nach vorn: 12° damit der Setzer in alle Fächer greift, 0° für eine flache Ablage.", en: "Forward tilt of the top: 12° so the compositor reaches every compartment, 0° for a flat shelf." } },
    layout: { type: "choice", label: { de: "Einteilung", en: "Layout" }, options: ["california", "grid"], labels: { california: { de: "Kalifornischer Kasten", en: "California job case" }, grid: { de: "gleiche Fächer", en: "even grid" } }, default: "california",
      describe: { de: "Fächer der Kästen: der kalifornische Kasten mit großen Fächern für häufige Kleinbuchstaben links und 49 gleichen für Großbuchstaben rechts, oder 7 × 14 gleiche Fächer.", en: "Compartments of the cases: the California job case with large compartments for common lower-case letters on the left and 49 even ones for capitals on the right, or 7 × 14 even ones." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.05, default: 0.7,
      describe: { de: "Anteil der Fächer mit Lettern: 0,7 in einer Werkstatt in Betrieb, 0 für leere Kästen.", en: "Share of compartments holding type: 0.7 in a working shop, 0 for empty cases." } },
    color: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#8a6440",
      describe: { de: "Farbe des Holzes von Schrank und Kästen: Eiche hell, Nussbaum dunkel.", en: "Colour of the wood of the cabinet and the cases: light for oak, dark for walnut." } },
  },
  presets: {
    "job-cabinet": { label: { de: "Setzerschrank", en: "Job cabinet" }, values: { cases: 16, slant: 12, layout: "california", fill: 0.8, color: "#9a7248" } },
    "type-rack": { label: { de: "Flaches Letternregal", en: "Flat type rack" }, values: { height: 0.95, cases: 20, slant: 0, layout: "grid", color: "#6e4e34" } },
    "empty-cases": { label: { de: "Leere Kästen", en: "Empty cases" }, values: { cases: 8, fill: 0, color: "#a8865e" } },
  },
  rig: { case: { label: { de: "Setzkasten", en: "Type case" }, type: "slide", axis: [0, 0, 1], min: 0, max: 0.42 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 24000, drawCalls: 4 },
  build(p, seed) {
    const holz = material("wood", p.color, 1, undefined, { grain: "part" }), metall = material("metal", "#6c6b68");
    const t = new Parts();
    const W = p.width, D = Math.min(0.55, Math.max(0.4, W * 0.5)), H = p.height, st = 0.02, r = 0.002;
    const a = (p.slant * Math.PI) / 180, steig = Math.tan(a);
    // Carcass: plinth set back, two sides whose top follows the slope, bottom, back up to the slope, rail under the top
    t.add(holz, grained(rounded(W - 0.04, 0.08, D - 0.04, r, 0, 0.04, -0.01, 2), "x"));
    for (const s of [-1, 1]) {
      const g = rounded(st, H, D, r, s * (W / 2 - st / 2), H / 2, 0, 2), pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) if (pos.getY(i) > H / 2) pos.setY(i, pos.getY(i) + (D / 2 - pos.getZ(i)) * steig);
      t.add(holz, g);
    }
    t.add(holz, grained(rounded(W - 2 * st, st, D - st, r, 0, 0.08 + st / 2, st / 2, 2), "x"));
    const hb = H + D * steig;
    t.add(holz, rounded(W - 2 * st, hb - 0.08, st, r, 0, 0.08 + (hb - 0.08) / 2, -D / 2 + st / 2, 2));
    t.add(holz, grained(rounded(W - 2 * st, 0.03, st, r, 0, H - 0.015, D / 2 - st / 2, 2), "x"));

    // Plain boxes for the many small parts of a case keep the triangles low
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    // A case: tray with rim, floor, dividers and lead type heaped in some compartments (own random stream per case)
    const kasten = (w: number, d: number, h: number, zufall: () => number): BufferGeometry[][] => {
      const holzG: BufferGeometry[] = [], typG: BufferGeometry[] = [];
      const rand = 0.012, boden = 0.006, steg = 0.004, wi = w - 2 * rand, di = d - 2 * rand, hs = h - boden - 0.003;
      holzG.push(grained(blk(w, boden, d, 0, boden / 2, 0), "x"));
      for (const s of [-1, 1]) {
        holzG.push(grained(blk(rand, h, d, s * (w / 2 - rand / 2), h / 2, 0), "z"));
        holzG.push(grained(blk(wi, h, rand, 0, h / 2, s * (d / 2 - rand / 2)), "x"));
      }
      const reihen = p.layout === "grid" ? Array.from({ length: 7 }, () => Array<number>(14).fill(1)) : LOWER.map((z) => {
        const summe = z.reduce((u, v) => u + v, 0);
        return [...z.map((v) => (v / summe) * 2 * 7), ...Array<number>(7).fill(1)];
      });
      const dz = di / reihen.length;
      reihen.forEach((reihe, j) => {
        const z0 = -di / 2 + j * dz, summe = reihe.reduce((u, v) => u + v, 0);
        if (j > 0) holzG.push(grained(blk(wi, hs, steg, 0, boden + hs / 2, z0), "x"));
        let x = -wi / 2;
        reihe.forEach((v, i) => {
          const bw = (v / summe) * wi;
          if (i > 0) holzG.push(grained(blk(steg, hs, dz, x, boden + hs / 2, z0 + dz / 2), "z"));
          // Lead type heaped unevenly: blocks about 3 cm across, each of its own height
          if (zufall() < p.fill) {
            const nx = Math.max(1, Math.round(bw / 0.03)), nz = Math.max(1, Math.round(dz / 0.03)), ex = (bw - steg) / nx, ez = (dz - steg) / nz;
            const th = hs * (0.2 + 0.45 * zufall());
            for (let u = 0; u < nx; u++) for (let v = 0; v < nz; v++) {
              const hh = th * (0.75 + 0.5 * zufall());
              typG.push(blk(ex - 0.001, hh, ez - 0.001, x + steg / 2 + (u + 0.5) * ex, boden + hh / 2, z0 + steg / 2 + (v + 0.5) * ez));
            }
          }
          x += bw;
        });
      });
      return [holzG, typG];
    };
    const legen = (teil: Parts, gruppen: BufferGeometry[][], f: (g: BufferGeometry) => BufferGeometry) => {
      for (const g of gruppen[0]) teil.add(holz, f(g));
      for (const g of gruppen[1]) teil.add(metall, f(g));
    };

    // Sloping top: a board on the sides with a ledge at the front, an open case lying on it
    const lb = W, bd = D / Math.cos(a), tb = 0.018, kd = Math.min(bd - 0.05, D - 0.02), kh = 0.04;
    const schraeg = (g: BufferGeometry) => g.rotateX(a).translate(0, H, D / 2);
    t.add(holz, grained(schraeg(rounded(lb, tb, bd, r, 0, tb / 2, -bd / 2, 2)), "x"));
    t.add(holz, grained(schraeg(rounded(lb - 0.04, 0.025, 0.02, r, 0, tb + 0.0125, -0.01, 2)), "x"));
    legen(t, kasten(W - 0.06, kd, kh, rng(seed + 1)), (g) => schraeg(g.translate(0, tb, -0.02 - kd / 2)));

    // Fronts of the stacked cases with a label holder and a half-round pull; only the top case is a whole tray
    const y0 = 0.08 + st, y1 = H - 0.03, zoll = (y1 - y0) / p.cases, fh = zoll - 0.004, ft = 0.012, zf = D / 2 - ft / 2;
    const fw = W - 2 * st - 0.002, ziehen = (teil: Parts, y: number) => {
      const lh = Math.min(0.02, fh * 0.32), pr = Math.min(0.01, fh * 0.2), len = Math.min(0.09, fw * 0.12);
      teil.add(metall, blk(len * 0.8, lh, 0.003, 0, y + fh * 0.18, D / 2 + 0.0015));
      teil.add(metall, new CylinderGeometry(pr, pr, len, 10).rotateZ(Math.PI / 2).translate(0, y - fh * 0.2, D / 2));
    };
    const tiefe = D - st - 0.01, kh0 = Math.min(fh, 0.06), yk = y1 - zoll / 2;
    const s1 = t.moving("case", 0, yk, D / 2, { max: Math.round(0.8 * tiefe * 100) / 100 });
    s1.add(holz, grained(blk(fw, fh, ft, 0, yk, zf), "x"));
    ziehen(s1, yk);
    legen(s1, kasten(fw - 0.004, tiefe - ft, kh0, rng(seed + 2)), (g) => g.translate(0, yk - fh / 2, zf - ft / 2 - (tiefe - ft) / 2));
    for (let i = 1; i < p.cases; i++) {
      const y = y1 - zoll * (i + 0.5);
      t.add(holz, grained(blk(fw, fh, ft, 0, y, zf), "x"));
      ziehen(t, y);
    }
    return t.group();
  },
});
