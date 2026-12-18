import { BoxGeometry, ExtrudeGeometry, Shape, type BufferGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const draftingTable = defineAsset({
  id: "drafting-table", category: "furniture",
  title: { de: "Zeichentisch", en: "Drafting table" },
  description: {
    de: "Ein Zeichentisch aus Holz für Kartenzeichner, Architekten und Ingenieure: ein schräges Zeichenbrett mit Stiftleiste auf zwei Holzböcken, seitlich Holzbögen, die in eisernen Klemmen festgestellt werden, darauf eine Karte, gehalten von Gewichten oder Reißzwecken, und eine Reißschiene; an der rechten Seite eine Ablage mit Tintenfass. Das Brett klappt als bewegliches Teil „board“ steiler.",
    en: "A wooden drafting table for map makers, architects and engineers: a sloping drawing board with a pencil ledge on two wooden trestles, wooden quadrants at the sides locked in iron clamps, a map sheet on it held by weights or drawing pins, and a T-square; a small shelf with an inkwell at the right side. The board tilts steeper as the movable part \"board\".",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.75, max: 1, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Höhe der vorderen Brettkante über dem Boden: 0,75 m zum Zeichnen im Sitzen, 0,9 m üblich auf einem hohen Hocker, 1 m zum Zeichnen im Stehen.", en: "Height of the front edge of the board above the floor: 0.75 m for drawing seated, 0.9 m usual on a tall stool, 1 m for drawing standing." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.8, max: 1.5, step: 0.01, default: 1.2, unit: "m",
      describe: { de: "Breite des Zeichenbretts: 0,8 m ein kleines Brett für die Schule, 1,2 m üblich, 1,5 m für große Seekarten und Baupläne.", en: "Width of the drawing board: 0.8 m a small board for school, 1.2 m usual, 1.5 m for large sea charts and building plans." } },
    depth: { type: "number", label: { de: "Brettlänge", en: "Board depth" }, min: 0.6, max: 1, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Länge des Bretts von der Stiftleiste bis zur hinteren Kante, entlang der Schräge: 0,6 m knapp, 0,8 m üblich, 1 m für große Bögen.", en: "Length of the board from the pencil ledge to the back edge, along the slope: 0.6 m short, 0.8 m usual, 1 m for large sheets." } },
    tilt: { type: "number", label: { de: "Neigung", en: "Tilt" }, min: 0, max: 30, step: 1, default: 15, unit: "°",
      describe: { de: "Neigung des Bretts gegen die Waagerechte im Ruhezustand: 0° flach wie ein Kartentisch, 15° üblich, 30° steil wie beim Architekten.", en: "Slope of the board against the horizontal at rest: 0° flat like a chart table, 15° usual, 30° steep as an architect uses it." } },
    hold: { type: "choice", label: { de: "Halter", en: "Holder" }, options: ["weights", "pins", "none"],
      labels: { weights: { de: "Gewichte", en: "Weights" }, pins: { de: "Reißzwecken", en: "Drawing pins" }, none: { de: "keine Karte", en: "no map" } }, default: "weights",
      describe: { de: "Was die Karte auf dem Brett hält: vier Messinggewichte an den Ecken wie beim Kartenzeichner, vier Reißzwecken wie beim Architekten, oder es liegt keine Karte auf dem Brett.", en: "What holds the map on the board: four brass weights at the corners as a map maker uses, four drawing pins as an architect uses, or no map lies on the board." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a5232",
      describe: { de: "Farbe des Holzes: Nussbaum #7a5232, dunkle Eiche #4a3420, helle Buche #b08850.", en: "Colour of the wood: walnut #7a5232, dark oak #4a3420, light beech #b08850." } },
    paper: { type: "color", label: { de: "Papier", en: "Paper" }, default: "#e4d4a8",
      describe: { de: "Farbe der Karte: altes Papier #e4d4a8, weißer Zeichenkarton #f0eee6, vergilbtes Pergament #d2bc88.", en: "Colour of the map: old paper #e4d4a8, white drawing card #f0eee6, yellowed parchment #d2bc88." } },
  },
  presets: {
    "chart-room": { label: { de: "Kartenraum", en: "Chart room" }, values: { height: 0.95, width: 1.4, depth: 0.9, tilt: 6, colour: "#4a3420", paper: "#d2bc88" } },
    architect: { label: { de: "Architekt", en: "Architect" }, values: { width: 1.4, tilt: 28, hold: "pins", colour: "#b08850", paper: "#f0eee6" } },
    school: { label: { de: "Schule", en: "School" }, values: { height: 0.78, width: 0.85, depth: 0.62, tilt: 20, hold: "pins" } },
  },
  rig: { board: { label: { de: "Brett", en: "Board" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 70 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p) {
    // Five draw calls: the trestles and the iron standing, the board with its ruler, the map and the brass moving
    const holz = material("wood", p.colour, 1, 650, { grain: "part" }), eisen = material("iron", "#2c2925", 2, 7200, { rust: 0.15 });
    const papier = material("paint", p.paper, 1, 700), messing = material("metal", "#a88a48", 1, 8400);
    const t = new Parts();
    const W = p.width, D = p.depth, H = p.height, a = (p.tilt * Math.PI) / 180, th = 0.025;
    // Quadrants under the sides of the board, centred on the hinge; the trestle rails reach back past their clamps
    const R = Math.min(0.45, 0.55 * D), Lr = Math.max(R + 0.06, 0.75 * D * Math.cos(a)), zf = Lr / 2, xr = W / 2 - 0.07;
    // The trestles: a rail under each side of the board, two splayed legs, a foot beam on the floor
    const yr = H - 0.03, rh = 0.06;
    for (const s of [-1, 1]) {
      const x = s * xr;
      t.add(holz, grained(rounded(0.05, rh, Lr + 0.04, 0.004, x, yr - rh / 2, zf - Lr / 2), "z"));
      for (const [zt, zb] of [[zf - 0.03, zf + 0.06], [zf - Lr + 0.03, zf - Lr - 0.06]]) {
        const hl = yr - rh, l = Math.hypot(hl - 0.06, zb - zt);
        const bein = grained(rounded(0.05, l + 0.03, 0.05, 0.004), "y").rotateX(Math.atan2(zt - zb, hl - 0.06));
        t.add(holz, bein.translate(x, 0.06 + (hl - 0.06) / 2, (zt + zb) / 2));
      }
      t.add(holz, grained(rounded(0.07, 0.06, Lr + 0.26, 0.006, x, 0.03, zf - Lr / 2), "z"));
    }
    // Stretchers between the trestles: one low on the foot beams, one under the back of the rails
    t.add(holz, grained(rounded(2 * xr + 0.05, 0.08, 0.04, 0.004, 0, 0.1, zf - Lr / 2), "x"));
    t.add(holz, grained(rounded(2 * xr, 0.05, 0.03, 0.004, 0, yr - rh - 0.025, zf - Lr + 0.03), "x"));
    // Quadrants: a wooden arc hangs from each side of the board and slides through an iron clamp on the rail, 8° below the hinge
    const qc = (-8 * Math.PI) / 180, zq = zf - R * Math.cos(qc), yq = H + R * Math.sin(qc), xa = W / 2 - 0.014;
    for (const s of [-1, 1]) {
      t.add(eisen, new BoxGeometry(xa + 0.02 - xr - 0.02, 0.05, 0.04).translate(s * (xr + 0.02 + (xa + 0.02 - xr - 0.02) / 2), yq, zq));
      // A wing nut on the clamp
      t.add(eisen, turned([[0.0005, 0], [0.012, 0], [0.012, 0.014], [0.0005, 0.014]], 8).rotateZ(-s * Math.PI / 2).translate(s * (xa + 0.018), yq, zq));
      // The hinge: an iron bolt through the rail at the front edge of the board
      t.add(eisen, turned([[0.0005, 0], [0.011, 0], [0.011, 0.07], [0.0005, 0.07]], 10).rotateZ(Math.PI / 2).translate(s * xr + 0.035, H - 0.03, zf));
    }
    // A small shelf on the right trestle with an inkwell
    const sx0 = xr - 0.025, sx1 = W / 2 + 0.2;
    t.add(holz, grained(rounded(sx1 - sx0, 0.02, 0.2, 0.003, (sx0 + sx1) / 2, yr - 0.07, zf - 0.08), "x"));
    t.add(holz, grained(rounded(0.03, 0.05, 0.16, 0.003, sx1 - 0.03, yr - 0.105, zf - 0.08), "z"));
    t.add(eisen, turned([[0.0005, 0], [0.032, 0], [0.034, 0.012], [0.03, 0.04], [0.014, 0.048], [0.013, 0.06], [0.0005, 0.06]], 14).translate((sx0 + sx1) / 2 + 0.04, yr - 0.06, zf - 0.08));
    // The board tilts about its front lower edge; u runs up the slope, n out of the board's face
    const brett = t.moving("board", 0, H, zf, { max: 70 - p.tilt });
    const put = (g: BufferGeometry, x: number, u: number, n: number) => g.rotateX(a).translate(x, H + u * Math.sin(a) + n * Math.cos(a), zf - u * Math.cos(a) + n * Math.sin(a));
    brett.add(holz, put(grained(rounded(W, th, D, 0.005), "x"), 0, D / 2, th / 2));
    // Cleats under the board resting on the rails, and the pencil ledge along the front edge
    for (const s of [-1, 1]) brett.add(holz, put(grained(rounded(0.05, 0.034, D, 0.004), "z"), s * xr, D / 2, -0.017));
    brett.add(holz, put(grained(rounded(W, th + 0.018, 0.022, 0.004), "x"), 0, -0.011, (th + 0.018) / 2));
    // The quadrant arcs, from the board down through 80°, so they still pass the clamps with the board raised fully
    const arc = new Shape(), r0 = R - 0.02, r1 = R + 0.02, a0 = a - (80 * Math.PI) / 180;
    for (let i = 0; i <= 16; i++) { const q = a0 + ((a - a0) * i) / 16; if (i) arc.lineTo(r1 * Math.cos(q), r1 * Math.sin(q)); else arc.moveTo(r1 * Math.cos(q), r1 * Math.sin(q)); }
    for (let i = 16; i >= 0; i--) { const q = a0 + ((a - a0) * i) / 16; arc.lineTo(r0 * Math.cos(q), r0 * Math.sin(q)); }
    arc.closePath();
    for (const s of [-1, 1]) brett.add(holz, grained(new ExtrudeGeometry(arc, { depth: 0.012, bevelEnabled: false }).rotateY(Math.PI / 2).translate(s * xa - 0.006, H, zf), "z"));
    if (p.hold !== "none") {
      // The map: one sheet turned a little on the board, with a T-square across it
      const sw = W - 0.26, sd = D - 0.2, uc = D / 2 + 0.03, dreh = 0.025;
      brett.add(papier, put(new BoxGeometry(sw, 0.002, sd).rotateY(dreh), 0.01, uc, th + 0.001));
      for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const lx = (cx * (sw / 2 - 0.035)), lu = (cz * (sd / 2 - 0.035));
        const x = 0.01 + lx * Math.cos(dreh) + lu * Math.sin(dreh), u = uc - (-lx * Math.sin(dreh) + lu * Math.cos(dreh));
        const g = p.hold === "weights"
          ? turned([[0.0005, 0], [0.024, 0], [0.024, 0.022], [0.012, 0.026], [0.008, 0.034], [0.011, 0.042], [0.0005, 0.044]], 14)
          : turned([[0.0005, 0], [0.008, 0], [0.008, 0.002], [0.005, 0.005], [0.0005, 0.006]], 10);
        brett.add(messing, put(g, x, u, th + 0.002));
      }
      const ub = 0.38 * D, lb = 0.72 * W;
      brett.add(holz, put(grained(rounded(0.022, 0.05, 0.3, 0.003), "z"), -W / 2 - 0.011, ub, th - 0.012));
      brett.add(holz, put(grained(new BoxGeometry(lb, 0.004, 0.05), "x"), -W / 2 + lb / 2, ub, th + 0.005));
    }
    return t.group();
  },
});
