import { Shape, ShapeGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const raisedBed = defineAsset({
  id: "raised-bed", category: "props",
  title: { de: "Hochbeet", en: "Raised bed" },
  description: {
    de: "Ein Hochbeet aus Brettern für Gärten, Höfe und Schulgärten: ein Rahmen aus liegenden Brettern an vier Eckpfosten, mit Erde gefüllt und mit Reihen junger Pflanzen.",
    en: "A raised bed made of boards for gardens, yards and school gardens: a frame of lying boards on four corner posts, filled with soil and planted with rows of young plants.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.8, max: 3, step: 0.01, default: 1.6, unit: "m",
      describe: { de: "Länge entlang x: 1 m ein kleines Beet, 1,6 m üblich, 2,5 m ein langes Gemüsebeet.", en: "Length along x: 1 m a small bed, 1.6 m usual, 2.5 m a long vegetable bed." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 1.2, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Breite entlang z: 0,6 m schmal, 0,8 m üblich, 1,2 m von beiden Seiten zu bearbeiten.", en: "Width along z: 0.6 m narrow, 0.8 m usual, 1.2 m worked from both sides." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.15, max: 0.8, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Höhe vom Boden bis zur Oberkante der Bretter: 0,15 m eine Beeteinfassung, 0,45 m üblich, 0,8 m zum Arbeiten im Stehen.", en: "Height from the floor to the top of the boards: 0.15 m a bed edging, 0.45 m usual, 0.8 m for working standing up." } },
    rows: { type: "integer", label: { de: "Reihen", en: "Rows" }, min: 0, max: 4, default: 3,
      describe: { de: "Pflanzreihen entlang der Länge: 0 nur Erde, 3 üblich, 4 dicht bepflanzt.", en: "Rows of plants along the length: 0 bare soil, 3 usual, 4 densely planted." } },
    plantSize: { type: "number", label: { de: "Pflanzengröße", en: "Plant size" }, min: 0.04, max: 0.25, step: 0.01, default: 0.12, unit: "m",
      describe: { de: "Höhe und Breite einer Pflanze: 0,05 m frisch gekeimt, 0,12 m junger Salat, 0,22 m kräftige Pflanzen.", en: "Height and spread of one plant: 0.05 m just sprouted, 0.12 m young lettuce, 0.22 m sturdy plants." } },
    colour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#8a6a48",
      describe: { de: "Farbe der Bretter: frisches Lärchenholz #a07a50, üblich #8a6a48, verwittert grau #7a746a.", en: "Colour of the boards: fresh larch #a07a50, usual #8a6a48, weathered grey #7a746a." } },
  },
  presets: {
    vegetable: { label: { de: "Gemüsebeet", en: "Vegetable bed" }, values: { rows: 3 } },
    edging: { label: { de: "Beeteinfassung", en: "Bed edging" }, values: { height: 0.15, length: 2, width: 1, rows: 4, plantSize: 0.06 } },
    "standing-height": { label: { de: "Arbeitshöhe", en: "Standing height" }, values: { height: 0.8, length: 1.2, width: 0.7, rows: 2, plantSize: 0.2, colour: "#7a746a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 16000, drawCalls: 3 },
  build(p, seed) {
    const L = p.length, W = p.width, H = p.height;
    const bretter = material("wood", p.colour, 1, undefined, { grain: "level" });
    const erde = material("stone", "#4a3526");
    const laub = material("leaf", "#5a9a3e", 1, 200, { plain: true });
    const t = new Parts();
    // Courses of lying boards: the long boards run the full length, the short boards butt between them
    const d = 0.025, post = 0.06, n = Math.max(1, Math.ceil(H / 0.15 - 0.05)), bh = H / n;
    for (let i = 0; i < n; i++) {
      const y = (i + 0.5) * bh;
      for (const s of [-1, 1]) {
        t.add(bretter, rounded(L, bh - 0.004, d, 0.004, 0, y, s * (W / 2 - d / 2)));
        t.add(bretter, rounded(d, bh - 0.004, W - 2 * d, 0.004, s * (L / 2 - d / 2), y, 0));
      }
    }
    // Four corner posts inside the frame, their tops 3 cm above the rim
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(bretter, rounded(post, H + 0.03, post, 0.006, sx * (L / 2 - d - post / 2), (H + 0.03) / 2, sz * (W / 2 - d - post / 2)));
    // Soil filled to 4 cm below the rim
    const ys = H - 0.04;
    t.add(erde, rounded(L - 2 * d, ys, W - 2 * d, 0.01, 0, ys / 2, 0));
    if (p.rows > 0) {
      // Rows of rosettes, five tilted leaves each, between the posts
      const z = rng(seed), S = p.plantSize;
      const blatt = new Shape();
      blatt.moveTo(0, 0);
      blatt.quadraticCurveTo(0.45, 0.35, 0.18, 0.85);
      blatt.quadraticCurveTo(0, 1.05, -0.18, 0.85);
      blatt.quadraticCurveTo(-0.45, 0.35, 0, 0);
      const vorn = new ShapeGeometry(blatt, 3);
      const innenL = L - 2 * d - 2 * post, innenW = W - 2 * d - 2 * post;
      const schritt = Math.max(0.14, 1.4 * S), proReihe = Math.max(1, Math.floor(innenL / schritt));
      for (let r = 0; r < p.rows; r++) {
        const zr = p.rows === 1 ? 0 : -innenW / 2 + 0.4 * S + (r / (p.rows - 1)) * (innenW - 0.8 * S);
        for (let k = 0; k < proReihe; k++) {
          const x = -innenL / 2 + (k + 0.5) * (innenL / proReihe);
          const gr = S * (0.8 + 0.4 * z()), dreh = z() * 2 * Math.PI;
          for (let b = 0; b < 5; b++) {
            const yaw = dreh + (b / 5) * 2 * Math.PI, neig = 0.5 + 0.4 * z();
            // Leaves are one-sided: a mirrored back face shows each leaf from both sides
            for (const seite of [0, 1]) {
              const g = vorn.clone().scale(0.7 * gr, gr, 1);
              if (seite === 1) g.scale(-1, 1, -1);
              t.add(laub, g.rotateX(-neig).rotateY(yaw).translate(x, ys, zr));
            }
          }
        }
      }
    }
    return t.group();
  },
});
