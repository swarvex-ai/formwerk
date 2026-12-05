import { CylinderGeometry, Quaternion, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

/** One ski lying on the floor along z, its centre line at x0: a curled tip at +z, a low tail, a waist under the binding. */
function ski(L: number, waist: number, sidecut: number, tip: number, x0: number) {
  const tipLen = 0.15 * L, tailLen = 0.07 * L, zF = L / 2 - tipLen, zT = -L / 2 + tailLen, tail = Math.min(0.03, 0.3 * tip);
  const zb = -0.04 * L, zS = zF + 0.3 * tipLen, zW = -L / 2 + 0.5 * tailLen, wMax = waist + sidecut;
  // Height of the running surface and its slope along z
  const rise = (z: number) => z > zF ? tip * ((z - zF) / tipLen) ** 2 : z < zT ? tail * ((zT - z) / tailLen) ** 2 : 0;
  const slope = (z: number) => z > zF ? (2 * tip * (z - zF)) / tipLen ** 2 : z < zT ? (-2 * tail * (zT - z)) / tailLen ** 2 : 0;
  const thick = (z: number) => 0.007 + 0.009 * Math.cos((Math.PI * (z - zb)) / (L * 1.1));
  const width = (z: number) => {
    if (z >= zS) return wMax * (0.45 + 0.55 * Math.cos((Math.PI / 2) * ((z - zS) / (L / 2 - zS)) ** 1.5));
    if (z >= zb) return waist + sidecut * ((z - zb) / (zS - zb)) ** 2;
    if (z >= zW) return waist + 0.8 * sidecut * ((zb - z) / (zb - zW)) ** 2;
    return (waist + 0.8 * sidecut) * (0.8 + 0.2 * Math.cos((Math.PI / 2) * ((zW - z) / (zW + L / 2)) ** 2));
  };
  // More stations at the ends, where the ski bends and narrows
  const zAt = (v: number) => -L / 2 + L * (v - (0.6 * Math.sin(2 * Math.PI * v)) / (2 * Math.PI));
  const frame = (v: number) => {
    const z = zAt(v), d = slope(z), l = Math.hypot(1, d);
    return { z, y: rise(z), tz: 1 / l, ty: d / l, t: thick(z), w: width(z) };
  };
  // A point across the ski (a: 0 left to 1 right) and through it (k: 0 base to 1 top)
  const at = (v: number, a: number, k: number) => {
    const f = frame(v);
    return new Vector3(x0 + (a - 0.5) * f.w, f.y + k * f.t * f.tz, f.z - k * f.t * f.ty);
  };
  const nv = 48;
  const ends = (v: number, s: number) => { const f = frame(v); return () => new Vector3(0, s * f.ty, s * f.tz); };
  return mergeGeometries([
    grid(2, nv, (u, v) => at(v, u, 1), () => new Vector3(0, 1, 0)),
    grid(1, nv, (u, v) => at(v, u, 0), () => new Vector3(0, -1, 0)),
    grid(1, nv, (u, v) => at(v, 0, u), () => new Vector3(-1, 0, 0)),
    grid(1, nv, (u, v) => at(v, 1, u), () => new Vector3(1, 0, 0)),
    grid(1, 1, (u, v) => at(0, u, v), ends(0, -1)),
    grid(1, 1, (u, v) => at(1, u, v), ends(1, 1)),
  ])!;
}

/** A cylinder from point a to point b, radii ra at a and rb at b. */
function rod(a: Vector3, b: Vector3, ra: number, rb: number, segments: number) {
  const d = b.clone().sub(a), g = new CylinderGeometry(rb, ra, d.length(), segments);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

export const skis = defineAsset({
  id: "skis", category: "props",
  title: { de: "Ski", en: "Skis" },
  description: {
    de: "Ein Paar Ski nebeneinander auf dem Boden, mit aufgebogener Spitze, Taillierung und Alpin- oder Langlaufbindung, auf Wunsch mit zwei Stöcken daneben.",
    en: "A pair of skis lying side by side, with curled tips, a narrower waist and alpine or cross-country bindings, with two poles beside them if wanted.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.2, max: 2.1, step: 0.05, default: 1.7, unit: "m",
      describe: { de: "Länge eines Skis: 1,2 m für Kinder, 1,7 m üblich für Erwachsene, 2 m ein Langlaufski.", en: "Length of one ski: 1.2 m for children, 1.7 m usual for adults, 2 m a cross-country ski." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.045, max: 0.12, step: 0.005, default: 0.075, unit: "m",
      describe: { de: "Breite unter der Bindung: 0,045 m ein Langlaufski, 0,075 m ein Pistenski, 0,11 m ein Tiefschneeski.", en: "Width under the binding: 0.045 m a cross-country ski, 0.075 m a piste ski, 0.11 m a powder ski." } },
    sidecut: { type: "number", label: { de: "Taillierung", en: "Sidecut" }, min: 0, max: 0.045, step: 0.005, default: 0.035, unit: "m",
      describe: { de: "Wie viel breiter die Schaufel vorn ist als die Mitte: 0 gerade wie ein Langlaufski, 0,035 m ein Carvingski.", en: "How much wider the shovel at the front is than the waist: 0 straight like a cross-country ski, 0.035 m a carving ski." } },
    tip: { type: "number", label: { de: "Spitze", en: "Tip" }, min: 0.03, max: 0.12, step: 0.005, default: 0.06, unit: "m",
      describe: { de: "Wie hoch die Spitze über dem Boden aufgebogen ist: 0,03 m flach, 0,06 m üblich, 0,12 m ein Tiefschneeski.", en: "How high the tip curls up above the floor: 0.03 m flat, 0.06 m usual, 0.12 m a powder ski." } },
    binding: { type: "choice", label: { de: "Bindung", en: "Binding" }, options: ["alpine", "nordic", "none"],
      labels: { alpine: { de: "Alpin", en: "Alpine" }, nordic: { de: "Langlauf", en: "Cross-country" }, none: { de: "Keine", en: "None" } }, default: "alpine",
      describe: { de: "Alpin: Vorder- und Fersenbacken auf einer Platte; Langlauf: nur ein Zehenteil mit Führungsschiene; oder keine Bindung.", en: "Alpine: a toe piece and a heel piece on a plate; cross-country: only a toe piece with a guide rail; or no binding." } },
    poles: { type: "boolean", label: { de: "Stöcke", en: "Poles" }, default: true,
      describe: { de: "Zwei Skistöcke mit Griff und Teller, die rechts neben den Ski liegen.", en: "Two ski poles with grips and baskets lying to the right of the skis." } },
    color: { type: "color", label: { de: "Ski", en: "Skis" }, default: "#d23c2c",
      describe: { de: "Farbe der Skioberseite: Rot #d23c2c, Blau #2a5fa8, Weiß #e8e8e4, Gelb #e0b02a.", en: "Colour of the ski tops: red #d23c2c, blue #2a5fa8, white #e8e8e4, yellow #e0b02a." } },
    gear: { type: "color", label: { de: "Bindung und Griffe", en: "Bindings and grips" }, default: "#26282c",
      describe: { de: "Farbe der Bindungen, Stockgriffe und Teller: meist Schwarz #26282c oder Grau #7a7e84.", en: "Colour of the bindings, pole grips and baskets: usually black #26282c or grey #7a7e84." } },
  },
  presets: {
    kids: { label: { de: "Kinderski", en: "Kids skis" }, values: { length: 1.2, width: 0.07, color: "#e0b02a" } },
    "cross-country": { label: { de: "Langlauf", en: "Cross-country" }, values: { length: 2, width: 0.045, sidecut: 0.005, tip: 0.04, binding: "nordic", color: "#2a5fa8" } },
    powder: { label: { de: "Tiefschnee", en: "Powder" }, values: { length: 1.85, width: 0.11, sidecut: 0.025, tip: 0.11, color: "#e8e8e4" } },
    bare: { label: { de: "Ohne Bindung", en: "Bare" }, values: { binding: "none", poles: false } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 4000, drawCalls: 3 },
  build(p) {
    const L = p.length, wMax = p.width + p.sidecut, zb = -0.04 * L, t = new Parts();
    const deck = material("plastic", p.color), gear = material("plastic", p.gear), stahl = material("metal", "#a4a9b0");
    // Top of the ski in the flat middle, where the binding sits
    const top = (z: number) => 0.007 + 0.009 * Math.cos((Math.PI * (z - zb)) / (L * 1.1));
    const xs = wMax / 2 + 0.015;
    for (const s of [-1, 1]) {
      const x = s * xs;
      t.add(deck, ski(L, p.width, p.sidecut, p.tip, x));
      const w = p.width;
      if (p.binding === "alpine") {
        t.add(gear, rounded(w - 0.01, 0.012, 0.36, 0.004, x, top(zb) + 0.004, zb - 0.02));
        t.add(gear, rounded(w - 0.005, 0.045, 0.08, 0.01, x, top(zb + 0.13) + 0.0205, zb + 0.13));
        t.add(gear, rounded(w - 0.005, 0.065, 0.1, 0.012, x, top(zb - 0.17) + 0.0305, zb - 0.17));
      } else if (p.binding === "nordic") {
        t.add(gear, rounded(Math.min(0.06, w + 0.01), 0.03, 0.07, 0.01, x, top(zb + 0.12) + 0.013, zb + 0.12));
        t.add(gear, rounded(0.02, 0.01, 0.3, 0.003, x, top(zb - 0.06) + 0.003, zb - 0.06));
      }
    }
    if (p.poles) {
      // Two poles beside the right ski, each resting on its basket and its grip
      const Lp = Math.min(1.45, Math.max(0.85, 0.72 * L)), rb = 0.045, rg = 0.016, aB = 0.09, aG = Lp - 0.075;
      for (const k of [0, 1]) {
        const x = xs + wMax / 2 + 0.07 + k * 0.1;
        const yB = rb + 0.001, yG = rg + 0.001;
        const pt = (a: number) => new Vector3(x, yB + ((yG - yB) * (a - aB)) / (aG - aB), -Lp / 2 + a);
        t.add(stahl, rod(pt(0.02), pt(Lp - 0.1), 0.009, 0.009, 10));
        t.add(stahl, rod(pt(0), pt(0.03), 0.002, 0.008, 8));
        t.add(gear, rod(pt(aB - 0.004), pt(aB + 0.004), rb, rb, 16));
        t.add(gear, rod(pt(Lp - 0.15), pt(Lp), rg * 0.9, rg, 12));
      }
    }
    return t.group();
  },
});
