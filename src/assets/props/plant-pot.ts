import { CircleGeometry, Shape, ShapeGeometry, Vector3, type Material } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

// A petal from the centre outwards (as in flowers.ts): narrow at the base, widest past the middle, both faces built
function petal(t: Parts, m: Material, c: Vector3, angle: number, r0: number, len: number, w: number, e0: number, curl: number) {
  const ca = Math.cos(angle), sa = Math.sin(angle), px = -sa, pz = ca;
  const at = (u: number, v: number) => {
    // radial distance and height along the curled midline, summed in small steps
    let rho = r0, y = 0;
    for (let k = 0; k < 8; k++) { const e = e0 + curl * ((k + 0.5) / 8) * v; rho += Math.cos(e) * len * v / 8; y += Math.sin(e) * len * v / 8; }
    const half = w * Math.pow(Math.sin(Math.PI * (0.12 + 0.88 * v)), 0.6) * (u * 2 - 1);
    // cupped across: the edges stand a little higher than the midrib
    const hoch = Math.abs(u * 2 - 1) * w * 0.25;
    return new Vector3(c.x + ca * rho + px * half, c.y + y + hoch, c.z + sa * rho + pz * half);
  };
  t.add(m, grid(2, 4, at, () => new Vector3(0, 1, 0)));
  t.add(m, grid(2, 4, at, () => new Vector3(0, -1, 0)));
}

export const plantPot = defineAsset({
  id: "plant-pot", category: "props",
  title: { de: "Blumentopf", en: "Plant pot" },
  description: {
    de: "Ein Blumentopf aus Ton für Fensterbänke, Gärten, Balkone und Gewächshäuser: ein konischer Topf mit dickem Rand auf einem Untersetzer, mit Erde gefüllt, leer, mit einer buschigen Kräuterpflanze oder mit blühenden Blumen.",
    en: "A clay plant pot for windowsills, gardens, balconies and greenhouses: a tapered pot with a thick rim on a saucer, filled with soil, empty, with a bushy herb or with flowering plants.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.06, max: 0.5, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Höhe des Topfs ohne Untersetzer: 0,07 m ein Anzuchttopf, 0,16 m ein Topf für die Fensterbank, 0,45 m ein großer Kübel.", en: "Height of the pot without the saucer: 0.07 m a seedling pot, 0.16 m a windowsill pot, 0.45 m a large tub." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.035, max: 0.3, step: 0.005, default: 0.085, unit: "m",
      describe: { de: "Außenradius am oberen Rand: 0,04 m ein Anzuchttopf, 0,085 m ein Topf für die Fensterbank, 0,25 m ein großer Kübel.", en: "Outer radius at the rim: 0.04 m a seedling pot, 0.085 m a windowsill pot, 0.25 m a large tub." } },
    taper: { type: "number", label: { de: "Verjüngung", en: "Taper" }, min: 0.55, max: 1, step: 0.01, default: 0.75,
      describe: { de: "Radius am Boden als Anteil des Radius oben: 0,6 stark konisch, 0,75 ein üblicher Blumentopf, 1 gerade Wände wie ein Kübel.", en: "Radius at the foot as a share of the radius at the top: 0.6 strongly tapered, 0.75 a usual plant pot, 1 straight walls like a tub." } },
    saucer: { type: "boolean", label: { de: "Untersetzer", en: "Saucer" }, default: true,
      describe: { de: "Ein flacher Untersetzer aus demselben Ton unter dem Topf, der das Gießwasser auffängt.", en: "A shallow saucer of the same clay under the pot that catches the water." } },
    plant: { type: "choice", label: { de: "Pflanze", en: "Plant" }, options: ["none", "herb", "flowers"], default: "herb",
      labels: { none: { de: "Keine", en: "None" }, herb: { de: "Kraut", en: "Herb" }, flowers: { de: "Blumen", en: "Flowers" } },
      describe: { de: "Was im Topf wächst: nur Erde, ein buschiges Kraut aus vielen Blättern wie Basilikum, oder Blätter mit Blüten an Stielen darüber.", en: "What grows in the pot: bare soil, a bushy herb of many leaves like basil, or leaves with blossoms on stems above them." } },
    plantSize: { type: "number", label: { de: "Pflanzengröße", en: "Plant size" }, min: 0.05, max: 0.6, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Höhe der Pflanze über der Erde: 0,06 m ein Keimling, 0,2 m ein Basilikum, 0,5 m eine große Kübelpflanze; höchstens dreimal so hoch wie Topfhöhe und Radius zusammen.", en: "Height of the plant above the soil: 0.06 m a seedling, 0.2 m a basil plant, 0.5 m a large tub plant; at most three times the pot height and radius together." } },
    colour: { type: "color", label: { de: "Tonfarbe", en: "Clay colour" }, default: "#b5623c",
      describe: { de: "Farbe des Tons: Terrakotta #b5623c, heller Ton #c98a5a, grau glasiert #7d8580.", en: "Colour of the clay: terracotta #b5623c, light clay #c98a5a, grey glazed #7d8580." } },
    flowerColour: { type: "color", label: { de: "Blütenfarbe", en: "Blossom colour" }, default: "#d8415a",
      describe: { de: "Farbe der Blüten (nur bei Blumen): Rot #d8415a, Gelb #f0c419, Weiß #f4f1e8, Violett #8a6ad0.", en: "Colour of the blossoms (flowers only): red #d8415a, yellow #f0c419, white #f4f1e8, violet #8a6ad0." } },
  },
  presets: {
    basil: { label: { de: "Basilikum", en: "Basil" }, values: { plant: "herb" } },
    geranium: { label: { de: "Geranie", en: "Geranium" }, values: { plant: "flowers", plantSize: 0.26, flowerColour: "#d8415a" } },
    seedling: { label: { de: "Anzuchttopf", en: "Seedling pot" }, values: { height: 0.07, radius: 0.04, taper: 0.8, saucer: false, plantSize: 0.06 } },
    tub: { label: { de: "Kübel", en: "Tub" }, values: { height: 0.42, radius: 0.24, taper: 0.85, plant: "none", colour: "#7d8580" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p, seed) {
    const z = rng(seed), h = p.height, R = p.radius, seg = 32;
    const ton = material("stone", p.colour, 2);
    const t = new Parts();
    // saucer: a shallow dish of the same clay under the pot
    const rb = R * p.taper, wall = Math.max(0.006, R * 0.08);
    const sh = p.saucer ? Math.max(0.012, h * 0.1) : 0, sr = rb * 1.3 + 0.008;
    if (p.saucer) t.add(ton, turned([[0, 0], [sr - 0.004, 0], [sr, sh], [sr - 0.005, sh], [sr - 0.008, 0.005], [0, 0.005]], seg));
    const y0 = p.saucer ? 0.005 : 0;
    // pot: tapered wall, thick rim band, open at the top down to the soil
    const rim = Math.min(0.05, h * 0.16), rr = R + Math.max(0.003, R * 0.04), yr = y0 + h - rim;
    const at = (y: number) => rb + (R - rb) * ((y - y0) / (h - rim));
    const ys = y0 + h - Math.max(0.012, h * 0.1), ri = at(Math.min(ys, yr)) - wall;
    t.add(ton, turned([[0, y0], [rb - 0.002, y0], [rb, y0 + 0.003], [R, yr], [rr, yr + 0.002], [rr, y0 + h], [R - wall, y0 + h], [R - wall, yr], [ri, ys - 0.002]], seg));
    // soil: a flat disk just below the rim, covering the open top
    const erde = material("stone", "#4a3526", 4);
    t.add(erde, new CircleGeometry(ri + 0.001, seg).rotateX(-Math.PI / 2).translate(0, ys, 0));
    if (p.plant === "none") return t.group();
    // plant: thin stems leaning outwards with pairs of oval leaves
    const laub = material("leaf", "#4f8f3a", 1, 200, { plain: true });
    const S = Math.min(p.plantSize, 3 * (h + R));
    const w = Math.max(0.012, Math.min(0.09, S * 0.34));
    const rs = Math.max(0.0015, Math.min(0.005, S * 0.012));
    const blatt = new Shape();
    blatt.moveTo(0, 0);
    blatt.quadraticCurveTo(0.5, 0.3, 0.2, 0.85);
    blatt.quadraticCurveTo(0, 1.05, -0.2, 0.85);
    blatt.quadraticCurveTo(-0.5, 0.3, 0, 0);
    const vorn = new ShapeGeometry(blatt, 3);
    function leaf(c: Vector3, yaw: number, neig: number, l: number) {
      for (const seite of [0, 1]) {
        let g = vorn.clone().scale(l * 0.62, l, 1);
        if (seite === 1) g.scale(-1, 1, -1);
        t.add(laub, g.rotateX(-neig).rotateY(yaw).translate(c.x, c.y, c.z));
      }
    }
    const stems = Math.round(4 + 3 * Math.min(1, S / 0.3));
    const weit = Math.min(ri * 0.7, S * 0.3);
    const tops: Vector3[] = [];
    for (let i = 0; i < stems; i++) {
      const a = (i / stems) * Math.PI * 2 + z() * 0.8;
      const hs = S * (0.65 + 0.25 * z());
      const lean = weit * (0.6 + 0.8 * z());
      const fuss = new Vector3(Math.cos(a) * weit * 0.25, ys - 0.002, Math.sin(a) * weit * 0.25);
      const mid = (v: number) => new Vector3(fuss.x + Math.cos(a) * lean * v, ys + hs * v, fuss.z + Math.sin(a) * lean * v);
      // the stem: a thin round tube from the soil up to the tip
      t.add(laub, grid(5, 3, (u, v) => { const c = mid(v), b = u * Math.PI * 2, r = rs * (1 - 0.4 * v); return new Vector3(c.x + Math.cos(b) * r, c.y, c.z + Math.sin(b) * r) }, (q) => { const c = mid(0.5); return new Vector3(q.x - c.x, 0, q.z - c.z) }));
      const nodes = Math.max(3, Math.round(hs / Math.max(0.02, w * 0.6)));
      const dreh = z() * Math.PI;
      for (let k = 1; k <= nodes; k++) {
        const v = (k - 0.6) / (nodes - 0.6);
        const c = mid(v);
        const l = w * (1.2 - 0.45 * v) * (0.85 + 0.3 * z());
        for (const s2 of [0, 1]) leaf(c, dreh + k * Math.PI / 2 + s2 * Math.PI, 1.15 - 0.55 * v + 0.2 * z(), l);
      }
      tops.push(mid(1));
    }
    // flowers: small five-petal clusters at the stem tips, drawn from their own stream
    if (p.plant === "flowers") {
      const q = rng(seed + 1);
      const bluete = material("paint", p.flowerColour);
      const B = Math.max(0.018, Math.min(0.06, S * 0.18));
      for (const top of tops) {
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2 + q();
          const c = new Vector3(top.x + Math.cos(a) * B * 0.45, top.y + B * (0.1 + 0.25 * q()), top.z + Math.sin(a) * B * 0.45);
          for (let j = 0; j < 5; j++) petal(t, bluete, c, (j / 5) * Math.PI * 2 + q() * 0.3, B * 0.08, B * 0.42 * (0.9 + 0.2 * q()), B * 0.2, 0.3, 0.4);
        }
      }
    }
    return t.group();
  },
});
