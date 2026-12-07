import { Quaternion, Vector3, type BufferGeometry, type Material } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

// A geometry built standing on the origin along +y, tilted towards `dir` and moved to `at`
function place(g: BufferGeometry, dir: Vector3, at: Vector3) {
  return g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize())).translate(at.x, at.y, at.z);
}

// A leaf from the stem outwards, both faces built: narrow at the base, widest past the middle, drooping to its tip
function leaf(t: Parts, m: Material, at: Vector3, yaw: number, len: number, w: number, rise: number) {
  const ca = Math.cos(yaw), sa = Math.sin(yaw);
  const f = (u: number, v: number) => {
    const half = w * Math.sin(Math.PI * (0.1 + 0.9 * v)) * (u * 2 - 1), d = len * v;
    return new Vector3(at.x + ca * d - sa * half, at.y + d * rise - len * 0.35 * v * v, at.z + sa * d + ca * half);
  };
  t.add(m, grid(1, 3, f, () => new Vector3(0, 1, 0)));
  t.add(m, grid(1, 3, f, () => new Vector3(0, -1, 0)));
}

export const flowerStand = defineAsset({
  id: "flower-stand", category: "props",
  title: { de: "Blumenstand", en: "Flower stand" },
  description: {
    de: "Ein Blumenstand vor einem Blumenladen oder auf dem Markt: eine Holzstellage mit Stufen, auf jeder Stufe eine Reihe Zinkeimer voller Schnittblumen, dazwischen Eimer mit grünem Beiwerk.",
    en: "A flower stand outside a florist's or at a market: a stepped wooden staging with a row of zinc buckets on every step, full of cut flowers, with buckets of greenery between them.",
  },
  params: {
    tiers: { type: "integer", label: { de: "Stufen", en: "Tiers" }, min: 1, max: 3, default: 3,
      describe: { de: "Zahl der Stufen von vorn nach hinten: 1 ein einzelnes Bord, 3 eine volle Stellage vor dem Laden.", en: "Number of steps from front to back: 1 a single shelf, 3 a full staging outside the shop." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 2, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Breite der Stellage: 0,6 m neben einer Tür, 1,2 m ein üblicher Stand, 2 m vor einem Schaufenster.", en: "Width of the staging: 0.6 m beside a door, 1.2 m a usual stand, 2 m along a shop window." } },
    rise: { type: "number", label: { de: "Stufenhöhe", en: "Step rise" }, min: 0.15, max: 0.4, step: 0.01, default: 0.28, unit: "m",
      describe: { de: "Höhenunterschied von Stufe zu Stufe: 0,15 m flach gestaffelt, 0,28 m üblich, 0,4 m steil wie eine Treppe.", en: "Height from one step to the next: 0.15 m gently stepped, 0.28 m usual, 0.4 m steep like a stair." } },
    buckets: { type: "integer", label: { de: "Eimer je Stufe", en: "Buckets per tier" }, min: 1, max: 6, default: 4,
      describe: { de: "Eimer in einer Reihe auf jeder Stufe; sie werden schmaler, wenn viele auf eine schmale Stellage kommen.", en: "Buckets in a row on every step; they get narrower when many share a narrow staging." } },
    stems: { type: "integer", label: { de: "Stiele je Eimer", en: "Stems per bucket" }, min: 3, max: 10, default: 8,
      describe: { de: "Blumen in einem Eimer: 3 ein paar Reste am Abend, 8 ein voller Eimer, 10 ein dichter Strauß.", en: "Flowers in one bucket: 3 a few left in the evening, 8 a full bucket, 10 a dense bunch." } },
    stemLength: { type: "number", label: { de: "Stiellänge", en: "Stem length" }, min: 0.2, max: 0.7, step: 0.01, default: 0.32, unit: "m",
      describe: { de: "Wie weit die Blumen über den Eimerrand ragen: 0,2 m kurze Tulpen, 0,4 m Rosen, 0,7 m Rittersporn oder Gladiolen.", en: "How far the flowers stand above the bucket rim: 0.2 m short tulips, 0.4 m roses, 0.7 m larkspur or gladioli." } },
    bloom: { type: "choice", label: { de: "Blüten", en: "Blooms" }, options: ["mixed", "tulip", "rose", "daisy"], default: "mixed",
      labels: { mixed: { de: "Gemischt", en: "Mixed" }, tulip: { de: "Tulpen", en: "Tulips" }, rose: { de: "Rosen", en: "Roses" }, daisy: { de: "Margeriten", en: "Daisies" } },
      describe: { de: "Form der Blüten: geschlossene Tulpenkelche, runde Rosenköpfe, flache Margeriten oder von Eimer zu Eimer gemischt.", en: "Shape of the blooms: closed tulip cups, round rose heads, flat daisies, or mixed from bucket to bucket." } },
    greenery: { type: "number", label: { de: "Grün", en: "Greenery" }, min: 0, max: 0.6, step: 0.05, default: 0.25,
      describe: { de: "Anteil der Eimer mit grünem Beiwerk statt Blumen: 0 nur Blumen, 0,25 jeder vierte Eimer, 0,6 vor allem Grün.", en: "Share of the buckets holding greenery instead of flowers: 0 only flowers, 0.25 every fourth bucket, 0.6 mostly green." } },
    colour: { type: "color", label: { de: "Blütenfarbe", en: "Bloom colour" }, default: "#d8415a",
      describe: { de: "Farbe der Blüten: Rot #d8415a, Rosa #ec8fb0, Gelb #f0c419, Weiß #f4f1e8, Violett #8a6ad0.", en: "Colour of the blooms: red #d8415a, pink #ec8fb0, yellow #f0c419, white #f4f1e8, violet #8a6ad0." } },
    woodColour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#9a6b3f",
      describe: { de: "Farbe der Stellage: Kiefer #9a6b3f, verwittert #8a8478, grün gestrichen #3f6b4a.", en: "Colour of the staging: pine #9a6b3f, weathered #8a8478, painted green #3f6b4a." } },
  },
  presets: {
    "tulip-stand": { label: { de: "Tulpenstand", en: "Tulip stand" }, values: { bloom: "tulip", stemLength: 0.3, colour: "#ec5a3c", greenery: 0 } },
    "rose-bench": { label: { de: "Rosenbank", en: "Rose bench" }, values: { tiers: 1, width: 1, buckets: 3, bloom: "rose", stemLength: 0.5, colour: "#c8203a", greenery: 0.3 } },
    "market-staging": { label: { de: "Marktstellage", en: "Market staging" }, values: { width: 1.8, buckets: 6, bloom: "daisy", colour: "#f4f1e8", woodColour: "#8a8478", greenery: 0.35 } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 30000, drawCalls: 4 },
  build(p, seed) {
    const r = rng(seed), g = rng(seed + 1), t = new Parts();
    const holz = material("wood", p.woodColour, 1, undefined, { grain: "level" });
    // The buckets are drawn solid: a thin zinc sheet with water a hand deep weighs about 600 kg per m³ of their volume
    const zink = material("metal", "#9aa0a6", 1, 600);
    const gruen = material("leaf", "#3f7a3a", 1, 200, { plain: true });
    const bluete = material("paint", p.colour);
    const n = p.tiers, W = p.width, step = 0.34, D = n * step, brett = 0.022, bein = 0.045;
    // Shelf tops from the front (lowest) to the back
    const hoehe = (i: number) => 0.3 + i * p.rise;
    const vorn = (i: number) => D / 2 - i * step;

    // Legs at every step edge on both sides (and in the middle of a wide stand), each as tall as the shelf it carries
    const xs = W > 1.3 ? [-1, 0, 1] : [-1, 1];
    for (let k = 0; k <= n; k++) {
      const h = hoehe(Math.min(k, n - 1)) - brett, z = k === n ? vorn(k) + bein / 2 : vorn(k) - bein / 2;
      for (const s of xs) t.box(holz, bein, h, bein, s * (W / 2 - bein / 2), h / 2, z);
    }
    for (let i = 0; i < n; i++) {
      const y = hoehe(i), z0 = vorn(i), z1 = vorn(i + 1);
      // Bearers under the shelf from leg to leg, and the boards across them
      for (const s of xs) t.box(holz, bein * 0.8, 0.06, step - 0.002, s * (W / 2 - bein / 2), y - brett - 0.03, (z0 + z1) / 2);
      const k = 3, b = (step - 0.012 * (k - 1)) / k;
      for (let j = 0; j < k; j++) t.box(holz, W, brett, b, 0, y - brett / 2, z0 - b / 2 - j * (b + 0.012));
      // A lath along the front edge keeps the buckets on the step
      t.box(holz, W, 0.05, 0.018, 0, y + 0.015, z0 - 0.009);
      // A rail under the front boards between the legs
      t.box(holz, W - 2 * bein, 0.07, 0.02, 0, y - brett - 0.035, z0 - 0.01);
    }

    const tulpe = turned([[0, 0], [0.45, 0.15], [0.62, 0.55], [0.6, 0.95], [0.42, 1.25], [0.2, 1.3], [0, 1.22]], 7);
    const rose = turned([[0, 0], [0.5, 0.1], [0.8, 0.45], [0.82, 0.8], [0.6, 1.05], [0.25, 1.15], [0, 1.08]], 8);
    const formen = ["tulip", "rose", "daisy"] as const;
    const nb = p.buckets;
    for (let i = 0; i < n; i++) {
      // Buckets as large as the step and the share of the width allow, taller towards the back
      const rb = Math.min(0.14, step * 0.4, (W - 2 * bein) / nb * 0.44), hb = rb * 2.6, y0 = hoehe(i), zc = vorn(i) - step / 2 + 0.01;
      for (let j = 0; j < nb; j++) {
        const xc = -W / 2 + bein + (W - 2 * bein) * (j + 0.5) / nb;
        // Zinc bucket: a closed turned body with a rolled rim and a shallow well under the stems
        const rf = rb * 0.72, top = y0 + hb;
        t.add(zink, turned([[0, 0], [rf, 0], [rf + 0.004, 0.006], [rb * 0.86, hb * 0.5], [rb, hb - 0.008], [rb + 0.004, hb - 0.004], [rb + 0.002, hb], [rb - 0.006, hb], [rb * 0.6, hb - 0.03], [0, hb - 0.035]], 14, xc, y0, zc));
        const art = g() < p.greenery ? "green" : p.bloom === "mixed" ? formen[(i + j) % 3] : p.bloom;
        const L = p.stemLength * (0.85 + 0.1 * i), B = 0.034 + 0.003 * i;
        for (let k = 0; k < p.stems; k++) {
          // Stems fan out from the middle of the bucket: the outer ones lean further
          const a = (k / p.stems) * Math.PI * 2 + r() * 0.6, d = k === 0 ? 0 : rb * (0.3 + 0.5 * r());
          const ox = Math.cos(a) * d, oz = Math.sin(a) * d, len = L * (0.9 + 0.2 * r());
          const fuss = new Vector3(xc + ox * 0.8, top - 0.04, zc + oz * 0.8);
          const dir = new Vector3(ox / rb * 0.35, 1, oz / rb * 0.35).normalize();
          const kopf = fuss.clone().addScaledVector(dir, len);
          t.add(gruen, place(turned([[0.003, 0], [0.0025, len]], 3), dir, fuss));
          if (art === "green") {
            // Greenery: a spray of leaves along the stem
            for (let q = 0; q < 4; q++) {
              const at = fuss.clone().addScaledVector(dir, len * (0.35 + 0.17 * q));
              leaf(t, gruen, at, a + q * 2.1 + r(), 0.07 + 0.03 * r(), 0.022, 0.6);
            }
            continue;
          }
          if (k % 2 === 0) leaf(t, gruen, fuss.clone().addScaledVector(dir, len * 0.45), a + r(), len * 0.3, art === "tulip" ? 0.018 : 0.012, 0.8);
          if (art === "tulip") t.add(bluete, place(tulpe.clone().scale(B, B * 1.1, B), dir, kopf));
          else if (art === "rose") t.add(bluete, place(rose.clone().scale(B * 1.1, B, B * 1.1), dir, kopf));
          else {
            // A daisy: a flat ring of petals in a slight cup, both faces, around a green button
            const np = 10, R = B * 1.3;
            const f = (u: number, v: number) => {
              const w = u * Math.PI * 2, rr = R * (0.18 + 0.82 * v) * (v === 1 ? 0.75 + 0.25 * Math.abs(Math.cos(w * np / 2)) : 1);
              return new Vector3(Math.cos(w) * rr, v * v * R * 0.25, Math.sin(w) * rr);
            };
            t.add(bluete, place(grid(np * 2, 1, f, () => new Vector3(0, 1, 0)), dir, kopf));
            t.add(bluete, place(grid(np * 2, 1, f, () => new Vector3(0, -1, 0)), dir, kopf));
            t.add(gruen, place(turned([[0, 0], [B * 0.32, 0.002], [B * 0.25, B * 0.2], [0, B * 0.26]], 6), dir, kopf));
          }
        }
      }
    }
    return t.group();
  },
});
