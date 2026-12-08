import { CylinderGeometry, ExtrudeGeometry, Path, Shape } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const pizzaOven = defineAsset({
  id: "pizza-oven", category: "architecture",
  title: { de: "Pizzaofen", en: "Pizza oven" },
  description: {
    de: "Ein Holzofen für Pizza nach neapolitanischer Art: eine flache, verputzte Kuppel auf einer Herdplatte in Arbeitshöhe, vorn ein gemauerter Bogen mit niedrigem Mund und einem Abzugsrohr darüber, darunter ein gemauerter Unterbau oder ein Stahlgestell mit Brennholz. Für Pizzerien, Gärten, Höfe und Dorffeste.",
    en: "A wood-fired oven for Neapolitan pizza: a low rendered dome on a hearth slab at working height, at the front a masonry arch with a low mouth and a flue pipe above it, underneath a masonry base or a steel stand with firewood. For pizzerias, gardens, courtyards and village fairs.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.9, max: 1.6, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Äußerer Durchmesser der Kuppel: 0,9 m bei einem Gartenofen, 1,2 m üblich, 1,5 m in einer Pizzeria.", en: "Outer diameter of the dome: 0.9 m a garden oven, 1.2 m usual, 1.5 m in a pizzeria." } },
    height: { type: "number", label: { de: "Kuppelhöhe", en: "Dome height" }, min: 0.4, max: 0.8, step: 0.05, default: 0.55, unit: "m",
      describe: { de: "Höhe der Kuppel über der Herdplatte: 0,45 m flach wie in Neapel, 0,55 m üblich, 0,75 m hoch gewölbt.", en: "Height of the dome above the hearth slab: 0.45 m low as in Naples, 0.55 m usual, 0.75 m a high vault." } },
    hearth: { type: "number", label: { de: "Herdhöhe", en: "Hearth height" }, min: 0.8, max: 1.2, step: 0.05, default: 1, unit: "m",
      describe: { de: "Höhe der Herdplatte über dem Boden, die Arbeitshöhe am Mund: 0,9 m im Garten, 1,0 m üblich, 1,1 m in einer Pizzeria.", en: "Height of the hearth slab above the floor, the working height at the mouth: 0.9 m in a garden, 1.0 m usual, 1.1 m in a pizzeria." } },
    mouth: { type: "number", label: { de: "Mundbreite", en: "Mouth width" }, min: 0.35, max: 0.6, step: 0.05, default: 0.5, unit: "m",
      describe: { de: "Breite des Mundes, durch den die Pizza auf dem Schieber hineingeht, auf höchstens 0,4 × Durchmesser begrenzt: 0,4 m schmal, 0,5 m üblich, 0,6 m weit.", en: "Width of the mouth the pizza goes in on the peel, clamped to at most 0.4 × diameter: 0.4 m narrow, 0.5 m usual, 0.6 m wide." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Base" }, options: ["masonry", "steel"], labels: { masonry: { de: "Gemauert", en: "Masonry" }, steel: { de: "Stahlgestell", en: "Steel stand" } }, default: "masonry",
      describe: { de: "Was die Herdplatte trägt: ein gemauerter Block mit einem Bogen vorn für das Holz oder ein Gestell aus Stahlrohr mit einem Holzboden unten.", en: "What carries the hearth slab: a masonry block with an arch at the front for the wood, or a stand of steel tube with a wood shelf below." } },
    wood: { type: "boolean", label: { de: "Brennholz", en: "Firewood" }, default: true,
      describe: { de: "Gespaltene Scheite unter der Herdplatte, die Schnittflächen nach vorn, oder ein leerer Unterbau.", en: "Split logs under the hearth slab with their cut ends to the front, or an empty base." } },
    fire: { type: "boolean", label: { de: "Feuer", en: "Fire" }, default: true,
      describe: { de: "Glut im Mund oder ein kalter, dunkler Mund.", en: "Glowing embers in the mouth, or a cold dark mouth." } },
    colour: { type: "color", label: { de: "Kuppelfarbe", en: "Dome colour" }, default: "#b8533a",
      describe: { de: "Farbe des Kuppelputzes: Ziegelrot #b8533a, gekalkt #e6dcc8, Grau #8f8a82.", en: "Colour of the dome render: brick red #b8533a, whitewashed #e6dcc8, grey #8f8a82." } },
    masonry: { type: "color", label: { de: "Mauerwerk", en: "Masonry" }, default: "#8c7a68",
      describe: { de: "Farbe von Bogen, Herdplatte und gemauertem Unterbau: Tuffstein #8c7a68, roter Ziegel #9a4c36, heller Kalkstein #cfc4b0.", en: "Colour of the arch, the hearth slab and the masonry base: tuff #8c7a68, red brick #9a4c36, pale limestone #cfc4b0." } },
  },
  presets: {
    napoletano: { label: { de: "Neapolitanisch", en: "Neapolitan" }, values: { diameter: 1.4, height: 0.45, hearth: 1.05, mouth: 0.5 } },
    garden: { label: { de: "Gartenofen", en: "Garden oven" }, values: { diameter: 0.9, height: 0.5, hearth: 0.9, mouth: 0.4, stand: "steel", colour: "#8f8a82" } },
    pizzeria: { label: { de: "Pizzeria", en: "Pizzeria" }, values: { diameter: 1.6, height: 0.6, hearth: 1.1, mouth: 0.6, colour: "#e6dcc8", masonry: "#9a4c36" } },
    cold: { label: { de: "Kalt", en: "Cold" }, values: { fire: false, wood: false } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p, seed) {
    const r = rng(seed);
    const kuppel = material("stone", p.colour, 1, undefined, { moss: 0 });
    const mauer = material("stone", p.masonry, 1.5, undefined, { moss: 0 });
    const mund = p.fire ? material("glow", "#ff7a2a") : material("stone", "#2a2826", 4, undefined, { moss: 0 });
    const stahl = material("metal", "#3a3a3c");
    const holz = material("wood", "#8a6440", 4, undefined, { grain: "part" });
    const t = new Parts();

    const dia = p.diameter, rad = dia / 2, h = p.height, top = p.hearth;
    const slabT = 0.1, W = dia + 0.2, land = 0.25; // slab side, landing in front of the mouth
    const sh = top - slabT; // height of the base under the slab

    // 1. Hearth slab: square under the dome, reaching `land` further to the front as a landing for the peel
    t.add(mauer, rounded(W, slabT, W + land, 0.015, 0, top - slabT / 2, land / 2));

    // 2. Base: a masonry block with an arched log store open at the front, or a steel stand with a shelf
    let fachW: number, fachY: number, fachH: number, fachZ0: number, fachZ1: number; // where the logs go
    if (p.stand === "masonry") {
      const wt = 0.12;
      for (const s of [-1, 1]) t.add(mauer, rounded(wt, sh, W, 0.012, s * (W / 2 - wt / 2), sh / 2, 0));
      t.add(mauer, rounded(W - 2 * wt, sh, wt, 0.012, 0, sh / 2, -W / 2 + wt / 2));
      // Front wall with a round-headed opening; its straight sides keep at least 0.15 m
      const iw = W - 2 * wt, aw = Math.min(iw - 0.16, 2 * (sh - 0.23)), yS = sh - 0.08 - aw / 2;
      const front = new Shape();
      front.moveTo(-iw / 2, 0); front.lineTo(iw / 2, 0); front.lineTo(iw / 2, sh); front.lineTo(-iw / 2, sh); front.closePath();
      const loch = new Path();
      loch.moveTo(-aw / 2, 0); loch.lineTo(-aw / 2, yS); loch.absarc(0, yS, aw / 2, Math.PI, 0, true); loch.lineTo(aw / 2, 0); loch.closePath();
      front.holes.push(loch);
      const fg = new ExtrudeGeometry(front, { depth: wt, bevelEnabled: false, curveSegments: 16 });
      fg.translate(0, 0, W / 2 - wt);
      t.add(mauer, fg);
      fachW = aw; fachY = 0; fachH = yS; fachZ0 = -W / 2 + wt; fachZ1 = W / 2 - 0.02;
    } else {
      const leg = 0.05, inset = 0.06, shelfY = 0.18, x0 = W / 2 - inset - leg / 2;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.box(stahl, leg, sh, leg, sx * x0, sh / 2, sz * x0);
      for (const y of [shelfY, sh - 0.03]) {
        for (const s of [-1, 1]) {
          t.box(stahl, 2 * x0, 0.04, 0.04, 0, y, s * x0);
          t.box(stahl, 0.04, 0.04, 2 * x0, s * x0, y, 0);
        }
      }
      t.box(stahl, 2 * x0, 0.01, 2 * x0, 0, shelfY + 0.025, 0);
      fachW = 2 * x0 - 0.1; fachY = shelfY + 0.03; fachH = sh - 0.1 - fachY; fachZ0 = -x0 + 0.02; fachZ1 = x0 + 0.04;
    }

    // 3. Firewood: split logs lying front to back in layers, cut ends to the front
    if (p.wood) {
      const lr = 0.055, len = Math.min(0.5, fachZ1 - fachZ0), zc = fachZ1 - len / 2;
      const across = Math.max(1, Math.floor(fachW / (2 * lr + 0.01)));
      const layers = Math.max(1, Math.min(4, Math.floor((fachH - 0.02) / (1.8 * lr))));
      for (let j = 0; j < layers; j++) {
        const n = across - (j % 2), x0 = -(n - 1) * (lr + 0.005);
        for (let i = 0; i < n; i++) {
          const x = x0 + i * 2 * (lr + 0.005), y = fachY + lr + j * 1.55 * lr, z = zc + (r() * 2 - 1) * 0.02;
          const g = new CylinderGeometry(lr, lr, len, 7).rotateX(Math.PI / 2).rotateZ(r() * Math.PI).translate(x, y, z);
          t.add(holz, grained(g, "z", [x, y, z]));
        }
      }
    }

    // 4. Dome: a half-ellipse turned profile from the slab top to a point at the crown
    const profil: [number, number][] = [];
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * (Math.PI / 2);
      profil.push([rad * Math.cos(a), h * Math.sin(a)]);
    }
    t.add(kuppel, turned(profil, 48, 0, top, 0));

    // 5. Front arch: a masonry block reaching out of the dome, with a low mouth whose head is a flat segment
    const m = Math.min(p.mouth, 0.4 * dia), mouthH = Math.min(0.62 * h, 0.75 * m), seite = 0.55 * mouthH;
    const rise = mouthH - seite, R = (m * m / 4 + rise * rise) / (2 * rise), cy = mouthH - R, a = Math.atan2(seite - cy, m / 2);
    // One outline open at the bottom, an arch rather than a block with a hole (a hole near the outline closes under
    // the bevel); each arc starts where its straight side ends, so no point repeats. The outer edge follows the mouth
    // 0.12 m further out, so the arch has a curved top.
    const rw = 0.12, zB = rad - 0.2, zF = rad + 0.22, aO = Math.atan2(seite + rw - cy, m / 2 + rw), RO = Math.hypot(m / 2 + rw, seite + rw - cy);
    const bogen = new Shape();
    bogen.moveTo(-m / 2 - rw, 0); bogen.lineTo(-m / 2, 0);
    bogen.absarc(0, cy, R, Math.PI - a, a, true); bogen.lineTo(m / 2, 0); bogen.lineTo(m / 2 + rw, 0);
    bogen.absarc(0, cy, RO, aO, Math.PI - aO, false); bogen.closePath();
    const fase = 0.012;
    const bg = new ExtrudeGeometry(bogen, { depth: zF - zB - 2 * fase, bevelEnabled: true, bevelSize: fase, bevelThickness: fase, bevelOffset: -fase, bevelSegments: 1, curveSegments: 16 });
    bg.translate(0, top, zB + fase);
    t.add(mauer, bg);

    // 6. Mouth: a plate just in front of the dome base inside the arch, embers or a cold dark hearth
    // The bottom edge comes first: absarc right after moveTo drops the moveTo point
    const mf = new Shape();
    mf.moveTo(m / 2, 0); mf.lineTo(-m / 2, 0); mf.absarc(0, cy, R, Math.PI - a, a, true); mf.closePath();
    const mg = new ExtrudeGeometry(mf, { depth: 0.02, bevelEnabled: false, curveSegments: 16 });
    mg.translate(0, top, rad + 0.01);
    t.add(mund, mg);

    // 7. Flue: a steel pipe standing on the arch with a conical cap
    const fr = 0.075, fh = 0.7, fz = (zB + zF) / 2, fy = top + cy + RO - 0.03;
    t.add(stahl, turned([[fr + 0.02, 0], [fr + 0.02, 0.04], [fr, 0.04], [fr, fh]], 20, 0, fy, fz));
    t.add(stahl, turned([[fr, fh + 0.04], [fr + 0.06, fh + 0.04], [fr + 0.06, fh + 0.06], [0, fh + 0.16]], 20, 0, fy, fz));
    for (const s of [-1, 1]) t.box(stahl, 0.01, 0.06, 0.01, s * (fr - 0.005), fy + fh + 0.02, fz);

    return t.group();
  },
});
