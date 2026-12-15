import { BufferGeometry, CylinderGeometry, DoubleSide, Float32BufferAttribute, IcosahedronGeometry, PlaneGeometry, Vector3 } from "three";
import { mergeVertices, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

const TAU = Math.PI * 2;

export const saunaStove = defineAsset({
  id: "sauna-stove", category: "props",
  title: { de: "Saunaofen", en: "Sauna stove" },
  description: {
    de: "Ein Holzofen für Saunahütten und Dampfbäder: ein schwarzer Stahlkorpus auf vier kurzen Füßen, vorn eine Feuertür, die nach links aufgeht (bewegliches Teil „door“), darunter die Aschenlade, oben ein Haufen Saunasteine in einem Gitterkorb oder einer flachen Schale und hinten das Ofenrohr.",
    en: "A wood-fired stove for sauna cabins and steam rooms: a black steel body on four short feet, a fire door at the front that swings open to the left (movable part \"door\"), the ash drawer below it, a heap of sauna stones on top in a cage of steel bars or a flat tray, and the flue pipe at the back.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.35, max: 0.6, step: 0.01, default: 0.46, unit: "m",
      describe: { de: "Breite und Tiefe des quadratischen Korpus: 0,35 m ein kleiner Ofen für zwei Personen, 0,46 m üblich in einer Familiensauna, 0,6 m ein großer Ofen für eine Vereinssauna.", en: "Width and depth of the square body: 0.35 m a small stove for two, 0.46 m usual in a family sauna, 0.6 m a large stove for a club sauna." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.5, max: 0.9, step: 0.01, default: 0.66, unit: "m",
      describe: { de: "Höhe vom Boden bis zur Deckplatte unter den Steinen: 0,5 m niedrig, 0,66 m üblich, 0,9 m ein hoher Ofen mit großem Brennraum.", en: "Height from the floor to the top plate under the stones: 0.5 m low, 0.66 m usual, 0.9 m a tall stove with a large firebox." } },
    stones: { type: "number", label: { de: "Steinhöhe", en: "Stone height" }, min: 0.1, max: 0.35, step: 0.01, default: 0.22, unit: "m",
      describe: { de: "Wie hoch die Steine über der Deckplatte liegen: 0,1 m eine dünne Schicht, 0,22 m üblich, 0,35 m ein großer Steinhaufen, der lange Wärme hält.", en: "How high the stones lie above the top plate: 0.1 m a thin layer, 0.22 m usual, 0.35 m a big heap that holds the heat for long." } },
    stoneSize: { type: "number", label: { de: "Steingröße", en: "Stone size" }, min: 0.07, max: 0.12, step: 0.005, default: 0.08, unit: "m",
      describe: { de: "Größe eines Steins: 0,07 m kleine Steine für einen kleinen Ofen, 0,08 m üblich, 0,12 m grobe Brocken.", en: "Size of one stone: 0.07 m small stones for a small stove, 0.08 m usual, 0.12 m coarse lumps." } },
    basket: { type: "choice", label: { de: "Steinkorb", en: "Stone basket" }, options: ["cage", "tray"], default: "cage",
      labels: { cage: { de: "Gitterkorb", en: "Cage" }, tray: { de: "Schale", en: "Tray" } },
      describe: { de: "Ein Gitterkorb hält die Steine zwischen senkrechten Stahlstäben bis zur vollen Höhe, eine Schale ist ein niedriger Rand, über dem die Steine zu einem Haufen aufgeschüttet sind.", en: "A cage holds the stones between upright steel bars to the full height; a tray is a low rim with the stones heaped above it." } },
    window: { type: "boolean", label: { de: "Sichtfenster", en: "Window" }, default: false,
      describe: { de: "Ein Glasfenster in der Feuertür, durch das man das Feuer sieht.", en: "A glass window in the fire door to watch the fire through." } },
    chimney: { type: "number", label: { de: "Ofenrohr", en: "Flue pipe" }, min: 0, max: 1.4, step: 0.05, default: 0.6, unit: "m",
      describe: { de: "Länge des Ofenrohrs über den Steinen, hinten in der Mitte: 0 für keins (das Rohr geht hinten in die Wand), 0,6 m bis zu einer niedrigen Saunadecke, 1,4 m bis unter ein hohes Dach.", en: "Length of the flue pipe above the stones, at the back in the middle: 0 for none (the flue goes into the wall at the back), 0.6 m up to a low sauna ceiling, 1.4 m up to a high roof." } },
    colour: { type: "color", label: { de: "Ofen", en: "Stove" }, default: "#2b2b2d",
      describe: { de: "Farbe des Ofens: schwarzer Ofenlack #2b2b2d, Anthrazit #43464a, Edelstahl #a9adb1.", en: "Colour of the stove: black stove paint #2b2b2d, anthracite #43464a, stainless steel #a9adb1." } },
    stoneColour: { type: "color", label: { de: "Steine", en: "Stones" }, default: "#6f6c67",
      describe: { de: "Farbe der Saunasteine: grauer Olivindiabas #6f6c67, dunkler Peridotit #4d5048, heller Granit #9a948a.", en: "Colour of the sauna stones: grey olivine diabase #6f6c67, dark peridotite #4d5048, light granite #9a948a." } },
  },
  presets: {
    cabin: { label: { de: "Hüttensauna", en: "Cabin sauna" }, values: { width: 0.4, height: 0.6, basket: "tray", stones: 0.16, chimney: 0.9 } },
    club: { label: { de: "Vereinssauna", en: "Club sauna" }, values: { width: 0.58, height: 0.8, stones: 0.32, stoneSize: 0.1, window: true, chimney: 0.8 } },
    steel: { label: { de: "Edelstahlofen", en: "Steel stove" }, values: { colour: "#a9adb1", stoneColour: "#4d5048", window: true, chimney: 0 } },
  },
  rig: { door: { label: { de: "Feuertür", en: "Fire door" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 100 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 24000, drawCalls: 5 },
  build(p, seed) {
    // Four draw calls: steel, stones, the door and its window. Sheet steel drawn solid: an effective density for a 4 mm box
    const stahl = material("metal", p.colour, 1, 450);
    const stein = material("stone", p.stoneColour, 4, 1600);
    const t = new Parts(), W = p.width, H = p.height, zf = W / 2, c = p.stoneSize, r = rng(seed);

    // Four short square feet under the corners, the body above them with a top plate overhanging 10 mm
    const fuss = 0.05;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(stahl, rounded(0.04, fuss, 0.04, 0.004, sx * (W / 2 - 0.04), fuss / 2, sz * (W / 2 - 0.04)));
    t.add(stahl, rounded(W, H - fuss - 0.012, W, 0.01, 0, (fuss + H - 0.012) / 2, 0, 3));
    t.add(stahl, rounded(W + 0.02, 0.012, W + 0.02, 0.003, 0, H - 0.006, 0));

    // The fire door in the upper part of the front, hinged on its left edge; a frame round it on the body
    const dw = Math.min(0.3, W - 0.12), dh = Math.min(0.26, 0.42 * (H - fuss)), dy = H - 0.06 - dh / 2, x0 = -dw / 2;
    t.add(stahl, rounded(dw + 0.04, dh + 0.04, 0.006, 0.003, 0, dy, zf + 0.003));
    // Ash drawer under the door with a pull
    const ah = Math.min(0.08, 0.5 * (dy - dh / 2 - fuss - 0.03)), ay = fuss + 0.03 + ah / 2;
    t.add(stahl, rounded(dw, ah, 0.008, 0.003, 0, ay, zf + 0.004));
    t.add(stahl, rounded(0.08, 0.012, 0.02, 0.004, 0, ay, zf + 0.014));
    const door = t.moving("door", x0, dy, zf + 0.012);
    if (p.window) {
      // A door frame of four bars round the pane; the pane lies just inside the frame
      const b = 0.045;
      door.add(stahl, rounded(dw, b, 0.012, 0.003, 0, dy + dh / 2 - b / 2, zf + 0.012));
      door.add(stahl, rounded(dw, b, 0.012, 0.003, 0, dy - dh / 2 + b / 2, zf + 0.012));
      for (const s of [-1, 1]) door.add(stahl, rounded(b, dh - 2 * b + 0.002, 0.012, 0.003, s * (dw / 2 - b / 2), dy, zf + 0.012));
      const glas = material("glass", "#3a2c22");
      glas.side = DoubleSide;
      door.add(glas, new PlaneGeometry(dw - 2 * b + 0.004, dh - 2 * b + 0.004).translate(0, dy, zf + 0.012));
    } else {
      door.add(stahl, rounded(dw, dh, 0.012, 0.003, 0, dy, zf + 0.012));
      // An air slide: three slots across the lower part of the door
      for (let i = 0; i < 3; i++) door.add(stahl, rounded(0.012, 0.05, 0.006, 0.002, -0.025 + i * 0.025, dy - dh / 2 + 0.05, zf + 0.021));
    }
    // A coiled steel handle on the right of the door that stays cool, on two studs
    const hx = dw / 2 - 0.035;
    for (const s of [-1, 1]) door.add(stahl, new CylinderGeometry(0.005, 0.005, 0.03, 8).rotateX(Math.PI / 2).translate(hx, dy + s * 0.04, zf + 0.03));
    door.add(stahl, new CylinderGeometry(0.009, 0.009, 0.1, 12).translate(hx, dy, zf + 0.045));

    // The stone basket on the top plate: upright flat bars all round with a band at the top, or a low tray rim
    const top = H, Wi = W - 0.03, cage = p.basket === "cage", rim = cage ? p.stones : 0.04;
    const n = Math.max(4, Math.round(W / 0.055));
    for (let i = 0; i < n; i++) {
      const u = -W / 2 + (W / n) * (i + 0.5);
      for (const s of [-1, 1]) {
        t.add(stahl, rounded(0.018, rim, 0.005, 0.0015, u, top + rim / 2, s * (W / 2 - 0.0025), 1));
        t.add(stahl, rounded(0.005, rim, 0.018, 0.0015, s * (W / 2 - 0.0025), top + rim / 2, u, 1));
      }
    }
    for (const s of [-1, 1]) {
      t.add(stahl, rounded(W + 0.01, 0.02, 0.005, 0.0015, 0, top + rim - 0.01, s * (W / 2 + 0.0025), 1));
      t.add(stahl, rounded(0.005, 0.02, W + 0.01, 0.0015, s * (W / 2 + 0.0025), top + rim - 0.01, 0, 1));
    }

    // The flue pipe at the back in the middle, from the top plate up through the stones
    const pr = 0.06, pz = -W / 2 + pr + 0.03;
    if (p.chimney > 0) t.add(stahl, turned([[pr + 0.012, 0], [pr + 0.012, 0.03], [pr, 0.04], [pr, p.stones + p.chimney], [0, p.stones + p.chimney]], 24, 0, top, pz));

    // The stones on a lattice: in the cage level to its top with a slight crown, in the tray heaped over the rim.
    // Only the stones that show are drawn (an empty lattice place next to them), over a hidden core of stone
    const heap = (x: number, z: number) => {
      const d = Math.min(1, Math.max(Math.abs(x), Math.abs(z)) / (Wi / 2));
      return cage ? p.stones + 0.25 * c * (1 - d * d) : rim + (p.stones - rim) * (1 - d * d);
    };
    const nx = Math.max(3, Math.floor(Wi / (0.9 * c))), step = Wi / nx, ly = 0.75 * c, nk = Math.ceil((p.stones + c) / ly);
    const frei = (i: number, k: number, j: number): boolean => {
      if (i < 0 || j < 0 || i >= nx || j >= nx || k < 0) return true;
      const x = -Wi / 2 + step * (i + 0.5), z = -Wi / 2 + step * (j + 0.5), y = 0.4 * c + k * ly;
      if (p.chimney > 0 && Math.hypot(x, z - pz) < pr) return true;
      return y > heap(x, z) - 0.35 * c;
    };
    const v = new Vector3();
    for (let k = 0; k < nk; k++) for (let i = 0; i < nx; i++) for (let j = 0; j < nx; j++) {
      if (frei(i, k, j)) continue;
      const zeigt = frei(i - 1, k, j) || frei(i + 1, k, j) || frei(i, k + 1, j) || frei(i, k, j - 1) || frei(i, k, j + 1);
      // Every place draws its random numbers, shown or not, so the stones keep their shapes when the heap changes
      const a = r() * TAU, b = r() * TAU, gr = 0.5 + 0.14 * r(), fl = 0.62 + 0.25 * r(), jx = (r() - 0.5) * 0.3, jz = (r() - 0.5) * 0.3, jy = (r() - 0.5) * 0.2;
      const beulen = [r(), r(), r(), r(), r(), r()];
      if (!zeigt) continue;
      // Stones open to the top get a finer shape; those seen only from the side, through the bars, a coarser one
      let g: BufferGeometry = new IcosahedronGeometry(1, frei(i, k + 1, j) ? 1 : 0);
      g.deleteAttribute("normal");
      g.deleteAttribute("uv");
      g = mergeVertices(g);
      const pos = g.attributes.position;
      for (let q = 0; q < pos.count; q++) {
        v.fromBufferAttribute(pos, q);
        const w = 1 + 0.16 * Math.sin(3 * v.x + 6 * beulen[0]) * Math.cos(3 * v.z + 6 * beulen[1]) + 0.12 * Math.sin(4 * v.y + 6 * beulen[2]);
        pos.setXYZ(q, v.x * w * (0.9 + 0.2 * beulen[3]), v.y * w * fl, v.z * w * (0.9 + 0.2 * beulen[4]));
      }
      g = toCreasedNormals(g, (45 * Math.PI) / 180);
      const uv = new Float32Array(g.attributes.position.count * 2);
      for (let q = 0; q < g.attributes.position.count; q++) {
        v.fromBufferAttribute(g.attributes.position, q).normalize();
        uv[2 * q] = 0.5 + Math.atan2(v.z, v.x) / TAU; uv[2 * q + 1] = 0.5 + Math.asin(Math.max(-1, Math.min(1, v.y))) / Math.PI;
      }
      g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
      let x = -Wi / 2 + step * (i + 0.5 + jx), z = -Wi / 2 + step * (j + 0.5 + jz);
      // Stones next to the flue pipe are pushed out to lie against it, and stay inside the basket
      const dp = Math.hypot(x, z - pz), lim = Wi / 2 - 0.4 * c;
      if (p.chimney > 0 && dp < pr + 0.45 * c) { const f = (pr + 0.45 * c) / Math.max(1e-6, dp); x *= f; z = pz + (z - pz) * f; }
      x = Math.max(-lim, Math.min(lim, x)); z = Math.max(-lim, Math.min(lim, z));
      g.rotateY(a).rotateZ(0.3 * Math.sin(b)).scale(gr * c, gr * c, gr * c).translate(x, top + 0.4 * c + (k + jy) * ly, z);
      t.add(stein, g);
    }
    // The hidden core under the shown stones, so no gap between them looks into the empty basket
    const kern = Math.max(0.01, Math.min(p.stones, rim) - 0.6 * c);
    t.add(stein, rounded(Wi - 1.2 * c, kern, Wi - 1.2 * c, 0.005, 0, top + kern / 2, 0));
    return t.group();
  },
});
