import { BoxGeometry, CylinderGeometry, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const stevensonScreen = defineAsset({
  id: "stevenson-screen", category: "props",
  title: { de: "Wetterhütte", en: "Stevenson screen" },
  description: {
    de: "Eine weiß gestrichene Wetterhütte (Thermometerhütte) auf vier Beinen, wie sie an jeder Wetterstation steht: ein Holzkasten mit schräg gestellten Lamellen an allen Seiten, damit Luft durchzieht und keine Sonne hineinfällt, unter einem doppelten Dach. Innen hängen die Thermometer in etwa 2 m Höhe. Die Lamellentür vorn klappt als bewegliches Teil \"door\" nach unten auf.",
    en: "A white-painted Stevenson screen on four legs, as it stands at every weather station: a wooden box with slanted louvres on every side, so air flows through and no sunlight falls in, under a double roof. Inside, the thermometers hang about 2 m above the ground. The louvred door at the front folds down as the movable part \"door\".",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 1.2, step: 0.05, default: 0.8, unit: "m",
      describe: { de: "Breite des Kastens von Seite zu Seite: 0,5 m eine kleine Hütte für zwei Thermometer, 0,8 m die übliche Größe, 1,2 m eine große Hütte mit Schreibgeräten.", en: "Width of the box from side to side: 0.5 m a small screen for two thermometers, 0.8 m the usual size, 1.2 m a large screen with recording instruments." } },
    height: { type: "number", label: { de: "Kastenhöhe", en: "Box height" }, min: 0.4, max: 0.9, step: 0.05, default: 0.6, unit: "m",
      describe: { de: "Höhe des Kastens ohne Dach und Beine: 0,4 m niedrig, 0,6 m üblich, 0,9 m hoch.", en: "Height of the box without roof and legs: 0.4 m low, 0.6 m usual, 0.9 m tall." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.3, max: 0.7, step: 0.05, default: 0.5, unit: "m",
      describe: { de: "Tiefe des Kastens von der Tür bis zur Rückwand: 0,3 m flach, 0,5 m üblich, 0,7 m tief.", en: "Depth of the box from the door to the back wall: 0.3 m shallow, 0.5 m usual, 0.7 m deep." } },
    stand: { type: "number", label: { de: "Beinhöhe", en: "Leg height" }, min: 0.6, max: 1.4, step: 0.05, default: 1.1, unit: "m",
      describe: { de: "Höhe vom Boden bis zum Kastenboden: 1,1 m bringt die Thermometer auf die üblichen 1,25 bis 2 m über dem Gras, 0,6 m eine niedrige Schulhütte, 1,4 m über hohem Schnee.", en: "Height from the ground to the floor of the box: 1.1 m puts the thermometers at the usual 1.25 to 2 m above the grass, 0.6 m a low school screen, 1.4 m above deep snow." } },
    pitch: { type: "number", label: { de: "Lamellenabstand", en: "Louvre pitch" }, min: 0.03, max: 0.07, step: 0.005, default: 0.045, unit: "m",
      describe: { de: "Abstand der schrägen Lamellen übereinander: 0,03 m fein und dicht, 0,045 m üblich, 0,07 m grob.", en: "Spacing of the slanted louvres one above the other: 0.03 m fine and close, 0.045 m usual, 0.07 m coarse." } },
    roof: { type: "choice", label: { de: "Dach", en: "Roof" }, options: ["gable", "slope"],
      labels: { gable: { de: "Satteldach", en: "Gable" }, slope: { de: "Pultdach", en: "Single slope" } }, default: "gable",
      describe: { de: "Form des oberen Dachs über der Decke: ein Satteldach mit First von links nach rechts, oder ein Pultdach, das nach hinten abfällt.", en: "Shape of the outer roof above the ceiling: a gable with its ridge from left to right, or a single slope falling to the back." } },
    thermometers: { type: "boolean", label: { de: "Thermometer", en: "Thermometers" }, default: true,
      describe: { de: "Ob innen ein Gestell mit zwei stehenden Thermometern (trocken und feucht) und zwei liegenden (Höchst- und Tiefstwert) hängt; zu sehen bei offener Tür.", en: "Whether a frame inside holds two upright thermometers (dry and wet bulb) and two lying ones (maximum and minimum); seen with the door open." } },
    colour: { type: "color", label: { de: "Anstrich", en: "Paint" }, default: "#f2f1ec",
      describe: { de: "Farbe des Kastens und des Dachs: weiß #f2f1ec wie vorgeschrieben, vergilbt #ddd6c2, hellgrau #c9ccc8.", en: "Colour of the box and the roof: white #f2f1ec as required, yellowed #ddd6c2, light grey #c9ccc8." } },
    legs: { type: "color", label: { de: "Beine", en: "Legs" }, default: "#e8e6df",
      describe: { de: "Farbe des Holzgestells: weiß gestrichen #e8e6df, grau verwittert #8c8a84, braunes Holz #7a5a3a.", en: "Colour of the wooden stand: painted white #e8e6df, weathered grey #8c8a84, brown wood #7a5a3a." } },
  },
  presets: {
    school: { label: { de: "Schulgarten", en: "School garden" }, values: { width: 0.6, height: 0.5, stand: 0.7, roof: "slope", legs: "#7a5a3a" } },
    small: { label: { de: "Klein", en: "Small" }, values: { width: 0.5, height: 0.45, depth: 0.35, stand: 1.2, roof: "slope" } },
    large: { label: { de: "Groß", en: "Large" }, values: { width: 1.15, height: 0.8, depth: 0.65, stand: 0.9, pitch: 0.05 } },
    weathered: { label: { de: "Verwittert", en: "Weathered" }, values: { colour: "#ddd6c2", legs: "#8c8a84", thermometers: false } },
  },
  rig: { door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 100 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p) {
    // Painted boards for the box, plain wood for the stand; thin slats are drawn as they are, so no density override
    const farbe = material("paint", p.colour), holz = material("wood", p.legs, 1, 600, { grain: "y" }), t = new Parts();
    const W = p.width, D = p.depth, Hb = p.height, y0 = p.stand, th = 0.012;
    // Stand: four legs under the corners, bearers along z on top of them, and rails low down between the legs
    const lw = 0.06, lx = W / 2 - lw / 2, lz = D / 2 - lw / 2, yr = 0.3 * y0;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(holz, rounded(lw, y0 - 0.04, lw, 0.006, sx * lx, (y0 - 0.04) / 2, sz * lz));
    for (const sx of [-1, 1]) {
      t.add(holz, rounded(lw, 0.04, D, 0.006, sx * lx, y0 - 0.02, 0));
      t.add(holz, rounded(0.035, 0.05, D - 2 * lw + 0.004, 0.005, sx * lx, yr, 0));
    }
    for (const sz of [-1, 1]) t.add(holz, rounded(W - 2 * lw + 0.004, 0.05, 0.035, 0.005, 0, yr + 0.06, sz * lz));
    // Slatted floor: boards along x with gaps between them, a little narrower than the box so no face meets a post face
    const nb = Math.max(3, Math.round(D / 0.12)), bw = (D - (nb - 1) * 0.012) / nb;
    for (let i = 0; i < nb; i++) t.add(farbe, rounded(W - 0.01, 0.02, bw, 0.003, 0, y0 + 0.01, -D / 2 + bw / 2 + i * (bw + 0.012)));
    // Corner posts from the floor to the ceiling
    const pw = 0.04, px = W / 2 - pw / 2, pz = D / 2 - pw / 2, ya = y0 + 0.02, yc = y0 + Hb;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(farbe, rounded(pw, yc - ya, pw, 0.004, sx * px, (ya + yc) / 2, sz * pz));
    // Louvres: slats at 45°, each one's outer edge lower than its inner edge so rain runs off outwards; they overlap
    // in height so no sunlight passes straight through
    const n = Math.max(3, Math.floor((yc - ya - 0.03) / p.pitch)), dy = (yc - ya - 0.03) / n, s = dy * 1.6;
    const lagen = (f: (y: number) => void) => { for (let i = 0; i < n; i++) f(ya + 0.015 + (i + 0.5) * dy); };
    lagen((y) => {
      for (const sx of [-1, 1]) t.add(farbe, new BoxGeometry(s, th, D - 2 * pw + 0.004).rotateZ(-sx * Math.PI / 4).translate(sx * px, y, 0));
      t.add(farbe, new BoxGeometry(W - 2 * pw + 0.004, th, s).rotateX(-Math.PI / 4).translate(0, y, -pz));
    });
    // Ceiling board on the posts, then the outer roof on spacer blocks, with an air gap between the two
    const o = 0.06, g = 0.05, rt = 0.02, yd = yc + 0.02;
    t.add(farbe, rounded(W + 0.02, 0.02, D + 0.02, 0.004, 0, yc + 0.01, 0));
    const klotz = (z: number, h: number) => { for (const x of [-px, 0, px]) t.add(farbe, new BoxGeometry(0.04, h, 0.04).translate(x, yd + h / 2, z)); };
    if (p.roof === "gable") {
      const a = (22 * Math.PI) / 180, l = (D / 2 + o) / Math.cos(a);
      for (const sz of [-1, 1]) {
        // Each half rises from the eaves to the ridge along x at z = 0
        const zc = (sz * (D / 2 + o)) / 2, yu = yd + g + (D / 2 - Math.abs(zc)) * Math.tan(a);
        t.add(farbe, new BoxGeometry(W + 2 * o, rt, l).rotateX(sz * a).translate(0, yu + rt / (2 * Math.cos(a)), zc));
        klotz(sz * (D / 2 - 0.02), g + 0.02 * Math.tan(a));
      }
      const yf = yd + g + (D / 2) * Math.tan(a) + rt / Math.cos(a);
      t.add(farbe, rounded(W + 2 * o, 0.03, 0.05, 0.006, 0, yf, 0));
    } else {
      // Single slope, high at the door and low at the back
      const a = (12 * Math.PI) / 180, l = (D + 2 * o) / Math.cos(a), yu = yd + g + (D / 2) * Math.tan(a);
      t.add(farbe, new BoxGeometry(W + 2 * o, rt, l).rotateX(-a).translate(0, yu + rt / (2 * Math.cos(a)), 0));
      klotz(D / 2 - 0.02, g + (D - 0.02) * Math.tan(a));
      klotz(-D / 2 + 0.02, g + 0.02 * Math.tan(a));
    }
    if (p.thermometers) {
      // A frame of two uprights and two crossbars a little behind the middle; thermometers in front of the crossbars
      const glas = material("glass", "#dfeef0"), rot = material("paint", "#c0392b");
      const fx = 0.3 * W, fz = -0.08, yo = ya + 0.62 * (yc - ya), yu = ya + 0.3 * (yc - ya);
      for (const sx of [-1, 1]) t.add(farbe, new BoxGeometry(0.025, yc - ya, 0.025).translate(sx * fx, (ya + yc) / 2, fz));
      for (const y of [yo, yu]) t.add(farbe, new BoxGeometry(2 * fx + 0.025, 0.03, 0.02).translate(0, y, fz + 0.0225));
      // Upright dry and wet bulb, bulb down; the red column shows through the glass
      const lt = 0.42 * (yc - ya), zt = fz + 0.0325 + 0.007;
      for (const sx of [-1, 1]) {
        const x = sx * 0.12 * W, yb = yo - lt / 2;
        t.add(glas, new CylinderGeometry(0.006, 0.006, lt, 10).translate(x, yo, zt));
        t.add(rot, new SphereGeometry(0.009, 10, 6).translate(x, yb, zt));
        t.add(rot, new CylinderGeometry(0.0025, 0.0025, lt * (sx < 0 ? 0.55 : 0.45), 6).translate(x, yb + lt * (sx < 0 ? 0.275 : 0.225), zt));
      }
      // Maximum and minimum thermometer lying along x on the lower crossbar, one above the other
      const lq = 0.5 * W;
      for (const k of [0, 1]) {
        const y = yu - 0.008 + k * 0.016;
        t.add(glas, new CylinderGeometry(0.006, 0.006, lq, 10).rotateZ(Math.PI / 2).translate(0, y, zt));
        t.add(rot, new SphereGeometry(0.009, 10, 6).translate(-lq / 2, y, zt));
        t.add(rot, new CylinderGeometry(0.0025, 0.0025, lq * 0.5, 6).rotateZ(Math.PI / 2).translate(-lq / 4, y, zt));
      }
    }
    // Door: a louvred panel between the front posts, hinged along its lower edge so it folds down towards you
    const dz = pz, dw = W - 2 * pw - 0.004, st = 0.035, dh = yc - ya - 0.004;
    const tuer = t.moving("door", 0, ya, D / 2);
    for (const sx of [-1, 1]) tuer.add(farbe, rounded(st, dh, 0.025, 0.003, sx * (dw / 2 - st / 2), ya + dh / 2, dz));
    for (const y of [ya + 0.02, ya + dh - 0.02]) tuer.add(farbe, rounded(dw - 2 * st + 0.004, 0.04, 0.025, 0.003, 0, y, dz));
    const nd = Math.max(2, Math.floor((dh - 0.08) / p.pitch)), dd = (dh - 0.08) / nd;
    for (let i = 0; i < nd; i++) tuer.add(farbe, new BoxGeometry(dw - 2 * st + 0.004, th, dd * 1.6).rotateX(Math.PI / 4).translate(0, ya + 0.04 + (i + 0.5) * dd, dz));
    // A turned knob near the top of the door
    tuer.add(farbe, turned([[0.001, 0], [0.008, 0], [0.006, 0.012], [0.014, 0.022], [0.012, 0.03], [0.001, 0.03]], 10).rotateX(Math.PI / 2).translate(0, ya + dh - 0.06, dz + 0.0125));
    return t.group();
  },
});
