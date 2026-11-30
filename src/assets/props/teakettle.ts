import { BufferGeometry, CatmullRomCurve3, CylinderGeometry, Quaternion, TubeGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

/** Turns a part built upright about the y axis so its axis runs along `dir`, then moves its foot to `at` */
const along = (g: BufferGeometry, dir: Vector3, at: Vector3): BufferGeometry =>
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize())).translate(at.x, at.y, at.z);

export const teakettle = defineAsset({
  id: "teakettle", category: "props",
  title: { de: "Wasserkessel", en: "Tea kettle" },
  description: {
    de: "Ein Wasserkessel für Herd und Feuer, für Küchen, Hütten und Lager: ein runder Körper mit Deckel und Knauf, ein Ausguss vorn, wahlweise mit Pfeife, und ein Bügel über dem Deckel oder ein Griff hinten.",
    en: "A kettle for the stove or the fire, for kitchens, cabins and camps: a round body with a lid and knob, a spout at the front, with a whistle if you like, and a bow over the lid or a handle at the back.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.12, max: 0.26, step: 0.01, default: 0.17, unit: "m",
      describe: { de: "Höhe des Körpers ohne Deckel und Griff: 0,12 m ein kleiner Kessel für eine Kanne Tee, 0,17 m ein Kessel mit 2 Litern, 0,25 m ein großer Kessel für den Herd.", en: "Height of the body without the lid and handle: 0.12 m a small kettle for one pot of tea, 0.17 m a 2-litre kettle, 0.25 m a large stove kettle." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.07, max: 0.13, step: 0.005, default: 0.105, unit: "m",
      describe: { de: "Radius an der breitesten Stelle: 0,07 m ein schmaler Kessel, 0,105 m üblich, 0,13 m ein breiter Kessel, der viel Hitze aufnimmt.", en: "Radius at the widest point: 0.07 m a slim kettle, 0.105 m usual, 0.13 m a wide kettle that takes up a lot of heat." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["dome", "drum", "round"], labels: { dome: { de: "Glocke", en: "Dome" }, drum: { de: "Trommel", en: "Drum" }, round: { de: "Bauchig", en: "Round" } }, default: "dome",
      describe: { de: "Glocke: breit unten und nach oben eingezogen wie der klassische Pfeifkessel; Trommel: fast gerade Wand mit runder Schulter; bauchig: unten schmaler, in der Mitte am breitesten wie ein alter Kupferkessel.", en: "Dome: wide at the bottom and drawn in towards the top like the classic whistling kettle; drum: an almost straight wall with a round shoulder; round: narrower at the bottom and widest in the middle like an old copper kettle." } },
    spout: { type: "choice", label: { de: "Ausguss", en: "Spout" }, options: ["straight", "swan"], labels: { straight: { de: "Gerade", en: "Straight" }, swan: { de: "Schwanenhals", en: "Swan neck" } }, default: "straight",
      describe: { de: "Ein kurzer, gerader Ausguss, der sich nach oben verjüngt, oder ein langer, dünner Schwanenhals tief vom Körper, mit dem man Kaffee langsam aufgießt.", en: "A short straight spout that narrows towards its tip, or a long, thin swan neck from low on the body for pouring coffee slowly." } },
    reach: { type: "number", label: { de: "Ausladung", en: "Reach" }, min: 0.04, max: 0.16, step: 0.01, default: 0.07, unit: "m",
      describe: { de: "Wie weit die Spitze des Ausgusses vor der Wand steht: 0,04 m ein kurzer Stutzen, 0,07 m üblich, 0,15 m ein langer Schwanenhals.", en: "How far the spout tip stands out in front of the wall: 0.04 m a short stub, 0.07 m usual, 0.15 m a long swan neck." } },
    handle: { type: "choice", label: { de: "Griff", en: "Handle" }, options: ["bow", "back"], labels: { bow: { de: "Bügel", en: "Bow" }, back: { de: "Hinten", en: "Back" } }, default: "bow",
      describe: { de: "Ein fester Bügel von Seite zu Seite über den Deckel mit Griffstück oben, oder ein Griff hinten an der Wand wie bei einer Kanne.", en: "A fixed bow from side to side over the lid with a grip on top, or a handle on the back of the wall like on a jug." } },
    whistle: { type: "boolean", label: { de: "Pfeife", en: "Whistle" }, default: true,
      describe: { de: "Eine Pfeifkappe auf der Spitze des Ausgusses mit einer kleinen Lasche zum Hochklappen; ohne sie endet der Ausguss offen.", en: "A whistle cap on the spout tip with a small tab to flip it up; without it the spout ends open." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#b8342c",
      describe: { de: "Farbe des Körpers: rotes Email #b8342c, Edelstahl #b8bcc0, Kupfer #b0703a, weißes Email #e8e4da.", en: "Colour of the body: red enamel #b8342c, stainless steel #b8bcc0, copper #b0703a, white enamel #e8e4da." } },
    grip: { type: "color", label: { de: "Griffe", en: "Grips" }, default: "#1e1e1e",
      describe: { de: "Farbe von Griffstück, Knauf und Pfeifenlasche: schwarzer Kunststoff #1e1e1e, Holz #6e4a2e.", en: "Colour of the grip, the knob and the whistle tab: black plastic #1e1e1e, wood #6e4a2e." } },
  },
  presets: {
    whistling: { label: { de: "Pfeifkessel", en: "Whistling kettle" }, values: { shape: "dome", spout: "straight", whistle: true, handle: "bow" } },
    "pour-over": { label: { de: "Kaffeekessel", en: "Pour-over kettle" }, values: { height: 0.13, radius: 0.08, shape: "drum", spout: "swan", reach: 0.11, handle: "back", whistle: false, colour: "#b8bcc0" } },
    copper: { label: { de: "Kupferkessel", en: "Copper kettle" }, values: { height: 0.2, radius: 0.12, shape: "round", reach: 0.09, whistle: false, colour: "#b0703a", grip: "#6e4a2e" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 4000, drawCalls: 2 },
  build(p, seed) {
    const z = rng(seed), h = p.height, r = p.radius, seg = 32;
    const blech = material("metal", p.colour), griff = material("plastic", p.grip);
    const t = new Parts();

    // Body: a turned profile with a rounded heel; the shape sets the radius over the height (u from 0 at the floor to 1)
    const rc = Math.max(0.035, 0.42 * r);
    const rf = (u: number): number => p.shape === "dome" ? r - (r - rc) * Math.pow(u, 1.5)
      : p.shape === "drum" ? (u < 0.8 ? r * (1 - 0.06 * u) : rc + (0.952 * r - rc) * Math.cos(((u - 0.8) / 0.2) * Math.PI / 2))
      : rc + (r - rc) * Math.sin(Math.PI * (0.25 + 0.75 * u));
    const k = Math.min(0.012, 0.12 * r);
    const profil: [number, number][] = [[0, 0], [rf(0) - k, 0]];
    for (let i = 1; i <= 3; i++) { const a = (i / 3) * Math.PI / 2; profil.push([rf(0) - k + k * Math.sin(a), k - k * Math.cos(a)]); }
    for (let i = 1; i <= 16; i++) { const u = i / 16; profil.push([rf(u), Math.max(k + 0.002, u * h)]); }
    profil.push([rc + 0.004, h + 0.003], [rc, h + 0.004], [rc - 0.003, h - 0.008], [0, h - 0.008]);
    t.add(blech, turned(profil, seg).rotateY(z() * Math.PI));

    // Lid: a shallow dome resting on the rim, with a turned knob in the grip colour
    const yl = h + 0.004;
    t.add(blech, turned([[rc - 0.003, yl - 0.003], [rc + 0.003, yl], [rc + 0.002, yl + 0.003], [0.75 * rc, yl + 0.009], [0.35 * rc, yl + 0.014], [0, yl + 0.015]], seg));
    const kn = yl + 0.013;
    t.add(griff, turned([[0, kn], [0.011, kn], [0.008, kn + 0.007], [0.013, kn + 0.017], [0.011, kn + 0.023], [0.005, kn + 0.026], [0, kn + 0.026]], 16));

    // Spout at +z: a tapered straight cone from the lower wall, or a thin swan neck from low on the body;
    // its tip always ends a little above the rim so the kettle can be filled to the top
    const tipY = h + 0.012;
    let tip: Vector3, dir: Vector3, rt: number;
    if (p.spout === "straight") {
      const ys = 0.32 * h, fuss = new Vector3(0, ys, rf(0.32) - 0.012);
      tip = new Vector3(0, tipY, rf(0.32) + p.reach);
      dir = tip.clone().sub(fuss).normalize();
      const L = tip.distanceTo(fuss), r0 = Math.max(0.014, 0.17 * r);
      rt = Math.max(0.008, 0.5 * r0);
      t.add(blech, along(new CylinderGeometry(rt, r0, L, 16, 1, true).translate(0, L / 2, 0), dir, fuss));
    } else {
      const ys = 0.14 * h, zb = rf(0.14) - 0.008, d = p.reach + 0.008;
      tip = new Vector3(0, tipY, zb + d);
      const kurve = new CatmullRomCurve3([
        new Vector3(0, ys, zb),
        new Vector3(0, ys + 0.12 * (tipY - ys), zb + 0.45 * d),
        new Vector3(0, ys + 0.55 * (tipY - ys), zb + 0.8 * d),
        new Vector3(0, tipY - 0.012, zb + 0.95 * d),
        tip,
      ]);
      rt = Math.max(0.0055, 0.065 * r);
      t.add(blech, new TubeGeometry(kurve, 32, rt, 10, false));
      dir = kurve.getTangent(1);
    }
    if (p.whistle) {
      // Whistle: a closed cap over the tip with a tab on top to flip it up
      const cap = rt + 0.004, lc = Math.max(0.018, 2.2 * cap);
      t.add(blech, along(turned([[rt - 0.001, -0.006], [cap, -0.006], [cap, lc - 0.004], [cap - 0.003, lc], [0, lc]], 16), dir, tip));
      const oben = new Vector3(0, 1, 0).sub(dir.clone().multiplyScalar(dir.y)).normalize();
      const mitte = tip.clone().addScaledVector(dir, 0.5 * lc).addScaledVector(oben, cap + 0.0035);
      t.add(griff, along(new CylinderGeometry(0.0035, 0.0035, lc, 8), dir, mitte));
    } else {
      // Open tip: a small rolled lip, open in the middle so the bore shows
      t.add(blech, along(turned([[rt - 0.0015, -0.006], [rt + 0.0015, 0], [rt + 0.0015, 0.003], [rt - 0.0015, 0.003], [rt - 0.0015, -0.006]], 16), dir, tip));
    }

    // Handle: a metal bow from side to side over the lid (clear of the spout) with a grip on top, or a jug handle on the back wall
    if (p.handle === "bow") {
      const ya = 0.86 * h, za = rf(0.86) - 0.004, top = kn + 0.026 + Math.max(0.05, 0.3 * h), zg = Math.max(0.035, 0.45 * za);
      const pts: [number, number][] = [[ya, -za], [ya + 0.4 * (top - ya), -1.15 * za], [top, -1.05 * zg], [top, -0.4 * zg], [top, 0.4 * zg], [top, 1.05 * zg], [ya + 0.4 * (top - ya), 1.15 * za], [ya, za]];
      t.add(blech, new TubeGeometry(new CatmullRomCurve3(pts.map(([y, zz]) => new Vector3(zz, y, 0))), 40, 0.0035, 8, false));
      t.add(griff, turned([[0, -zg], [0.008, -zg], [0.011, -0.8 * zg], [0.012, 0], [0.011, 0.8 * zg], [0.008, zg], [0, zg]], 16).rotateZ(Math.PI / 2).translate(0, top, 0));
    } else {
      const yo = 0.82 * h, yu = 0.3 * h, zo = rf(0.82) - 0.004, zu = rf(0.3) - 0.004, aus = Math.max(0.045, 0.35 * r);
      const pts: [number, number][] = [[yo, -zo], [yo + 0.01, -zo - 0.6 * aus], [0.5 * (yo + yu) + 0.02, -Math.max(zo, zu) - aus], [yu + 0.02, -zu - 0.6 * aus], [yu, -zu]];
      t.add(griff, new TubeGeometry(new CatmullRomCurve3(pts.map(([y, zz]) => new Vector3(0, y, zz))), 28, Math.max(0.008, 0.08 * r), 10, false));
    }

    return t.group();
  },
});
