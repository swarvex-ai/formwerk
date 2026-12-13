import { BoxGeometry, BufferGeometry, CylinderGeometry, ExtrudeGeometry, Shape, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// Letters as strokes in a unit cell (0 to 1 wide and high), read from outside along their arm
const BUCHSTABEN: Record<string, [number, number, number, number][]> = {
  N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
  E: [[0, 0, 0, 1], [0, 1, 0.85, 1], [0, 0.5, 0.7, 0.5], [0, 0, 0.85, 0]],
  S: [[0.95, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 0.95, 0.5], [0.95, 0.5, 0.95, 0], [0.95, 0, 0, 0]],
  W: [[0, 1, 0.25, 0], [0.25, 0, 0.5, 0.6], [0.5, 0.6, 0.75, 0], [0.75, 0, 1, 1]],
};

// Cockerel facing +x, standing on y = 0, about 1 wide and 1 high
const HAHN: [number, number][] = [
  [0.02, 0], [0.16, 0], [0.1, 0.2], [0.24, 0.27], [0.36, 0.42], [0.38, 0.6], [0.46, 0.7], [0.62, 0.72], [0.47, 0.78],
  [0.5, 0.88], [0.43, 0.85], [0.42, 0.95], [0.36, 0.87], [0.32, 0.96], [0.28, 0.84], [0.24, 0.72], [0.19, 0.55],
  [0.02, 0.46], [-0.18, 0.5], [-0.34, 0.96], [-0.48, 0.88], [-0.47, 0.62], [-0.41, 0.36], [-0.28, 0.2], [-0.06, 0.17],
];

const flach = (pts: [number, number][], d: number): BufferGeometry => {
  const s = new Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  return new ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -d / 2);
};

export const weathervane = defineAsset({
  id: "weathervane", category: "props",
  title: { de: "Wetterfahne", en: "Weathervane" },
  description: {
    de: "Eine Wetterfahne auf einem Holzpfosten im Garten, auf dem Hof oder an der Wetterstation: ein Pfeil oder ein Hahn auf einem Pfeil dreht sich auf einer Eisenstange über einem festen Kreuz mit den Buchstaben N, E, S und W (E für East, Osten). Die Pfeilspitze zeigt in die Richtung, aus der der Wind kommt. Die Fahne dreht sich als bewegliches Teil \"vane\" um die Stange.",
    en: "A weathervane on a wooden post in a garden, on a farm or at a weather station: an arrow, or a cockerel on an arrow, turns on an iron rod above a fixed cross with the letters N, E, S and W. The arrow's tip points to where the wind comes from. The vane turns about the rod as the movable part \"vane\".",
  },
  params: {
    height: { type: "number", label: { de: "Pfostenhöhe", en: "Post height" }, min: 1, max: 4, step: 0.05, default: 2.2, unit: "m",
      describe: { de: "Höhe des Holzpfostens bis zur Eisenstange: 1 m auf einer Mauer oder im Beet, 2,2 m im Garten, 4 m frei über Hecken und Dächern.", en: "Height of the wooden post up to the iron rod: 1 m on a wall or in a flower bed, 2.2 m in a garden, 4 m clear above hedges and roofs." } },
    span: { type: "number", label: { de: "Kreuzbreite", en: "Cross span" }, min: 0.4, max: 1.2, step: 0.05, default: 0.7, unit: "m",
      describe: { de: "Breite des Richtungskreuzes von Buchstabe zu Buchstabe: 0,4 m klein, 0,7 m im Garten, 1,2 m auf einer Scheune.", en: "Width of the direction cross from letter to letter: 0.4 m small, 0.7 m in a garden, 1.2 m on a barn." } },
    length: { type: "number", label: { de: "Fahnenlänge", en: "Vane length" }, min: 0.5, max: 1.4, step: 0.05, default: 0.9, unit: "m",
      describe: { de: "Länge des Pfeils von der Spitze bis zum Ende der Fahne: 0,5 m klein, 0,9 m üblich, 1,4 m auf einem Kirchturm oder einer Scheune.", en: "Length of the arrow from its tip to the end of the tail: 0.5 m small, 0.9 m usual, 1.4 m on a church tower or a barn." } },
    figure: { type: "choice", label: { de: "Figur", en: "Figure" }, options: ["arrow", "cockerel"],
      labels: { arrow: { de: "Pfeil", en: "Arrow" }, cockerel: { de: "Hahn", en: "Cockerel" } }, default: "cockerel",
      describe: { de: "Was sich dreht: nur ein Pfeil mit breiter Fahne am Ende, oder ein Hahn, der auf dem Pfeil steht.", en: "What turns: an arrow alone with a broad tail, or a cockerel standing on the arrow." } },
    letters: { type: "boolean", label: { de: "Buchstaben", en: "Letters" }, default: true,
      describe: { de: "Ob an den Enden des Kreuzes die Himmelsrichtungen als N, E, S und W stehen; ohne sie enden die Arme in kleinen Kugeln.", en: "Whether the ends of the cross carry the compass letters N, E, S and W; without them the arms end in small balls." } },
    iron: { type: "color", label: { de: "Eisen", en: "Iron" }, default: "#2a2826",
      describe: { de: "Farbe von Fahne, Kreuz und Stange: schwarz geschmiedet #2a2826, Grünspan auf Kupfer #5f9e88, rot gestrichen #8a2c22.", en: "Colour of the vane, the cross and the rod: forged black #2a2826, copper verdigris #5f9e88, painted red #8a2c22." } },
    ball: { type: "color", label: { de: "Kugel", en: "Ball" }, default: "#c9a03a",
      describe: { de: "Farbe der Kugel über dem Kreuz: vergoldet #c9a03a, Kupfer #b87333, schwarz #2a2826.", en: "Colour of the ball above the cross: gilded #c9a03a, copper #b87333, black #2a2826." } },
    post: { type: "color", label: { de: "Pfosten", en: "Post" }, default: "#7a5a3a",
      describe: { de: "Farbe des Holzpfostens: Eiche #7a5a3a, grau verwittert #8c8a84, weiß gestrichen #e8e6e0.", en: "Colour of the wooden post: oak #7a5a3a, weathered grey #8c8a84, painted white #e8e6e0." } },
  },
  presets: {
    farm: { label: { de: "Bauernhof", en: "Farm" }, values: { height: 3, span: 0.9, length: 1.1, figure: "cockerel", iron: "#8a2c22", post: "#8c8a84" } },
    station: { label: { de: "Wetterstation", en: "Weather station" }, values: { height: 3.5, span: 0.6, length: 0.8, figure: "arrow", post: "#e8e6e0", ball: "#2a2826" } },
    copper: { label: { de: "Kupfer", en: "Copper" }, values: { figure: "cockerel", iron: "#5f9e88", ball: "#b87333" } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { height: 1.2, span: 0.4, length: 0.55, figure: "arrow", letters: false } },
  },
  rig: { vane: { label: { de: "Fahne", en: "Vane" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 3000, drawCalls: 4 },
  build(p) {
    // Forged parts are flat bars and thin sheet, drawn solid; the post is a square timber
    const eisen = material("iron", p.iron, 4, 1500, { rust: 0.2 }), t = new Parts();
    const holz = material("wood", p.post, 1, 600, { grain: "y" }), gold = material("metal", p.ball, 1, 1500);
    const H = p.height, b = 0.1, A = p.span / 2;
    // Post with a chamfered cap, on a low stepped foot so it stands on its own
    t.add(holz, rounded(0.3, 0.06, 0.3, 0.01, 0, 0.03, 0));
    t.add(holz, rounded(b, H - 0.06, b, 0.008, 0, 0.06 + (H - 0.06) / 2, 0));
    t.add(holz, turned([[0.001, H], [0.07, H], [0.07, H + 0.02], [0.03, H + 0.05], [0.001, H + 0.05]], 4).rotateY(Math.PI / 4));
    // The rod rises from the cap; the cross sits 0.18 m above the post, the ball clear above its letters
    const hb = 0.07 + 0.05 * p.span, rk = 0.035 + 0.02 * p.length;
    const yk = H + 0.18, yb = yk + hb + 0.05 + rk, yv = yb + rk + 0.1 + 0.04 * p.length, rs = 0.008;
    t.add(eisen, new CylinderGeometry(rs, rs, yv - H - 0.04, 8).translate(0, (H + 0.04 + yv) / 2, 0));
    t.add(eisen, turned([[0.001, yk - 0.03], [0.022, yk - 0.03], [0.022, yk + 0.03], [0.001, yk + 0.03]], 12));
    t.add(gold, new SphereGeometry(rk, 16, 10).translate(0, yb, 0));
    // Four arms: N at +z (the front), E at −x, S at −z, W at +x, so the cross reads as a map from above
    const richtungen: [string, number, number][] = [["N", 0, 1], ["E", -1, 0], ["S", 0, -1], ["W", 1, 0]];
    const st = 0.012;
    for (const [z, ax, az] of richtungen) {
      const ende = p.letters ? A : A - 0.02;
      t.add(eisen, new BoxGeometry(st, st, ende).translate(0, yk, ende / 2).rotateY(Math.atan2(ax, az)));
      if (!p.letters) { t.add(eisen, new SphereGeometry(0.02, 10, 6).translate(ax * A, yk, az * A)); continue; }
      // Each letter stands across its arm and reads correctly from outside: its right is (az, 0, −ax)
      const breit = z === "W" ? 1.25 * hb : 0.8 * hb;
      for (const [x0, y0, x1, y1] of BUCHSTABEN[z]) {
        const u0 = (x0 - 0.5) * breit, u1 = (x1 - 0.5) * breit, v0 = (y0 - 0.5) * hb, v1 = (y1 - 0.5) * hb;
        const l = Math.hypot(u1 - u0, v1 - v0) + st, w = Math.atan2(v1 - v0, u1 - u0);
        const g = new BoxGeometry(l, st, 0.008).rotateZ(w).translate((u0 + u1) / 2, (v0 + v1) / 2, 0);
        // Letter plane: u along the right axis, v up, the face normal along the arm
        g.rotateY(Math.atan2(ax, az));
        t.add(eisen, g.translate(ax * A, yk + hb * 0.5 + st, az * A));
      }
    }
    // The vane: an arrow along x, its tip at +x; it turns about the rod a little behind its middle
    const L = p.length, d = 0.006, dreh = t.moving("vane", 0, yv, 0);
    const xs = 0.42 * L, xe = -0.58 * L, sp = 0.13 * L, fh = 0.12 + 0.1 * L;
    dreh.add(eisen, turned([[0.001, yv - 0.04], [0.016, yv - 0.04], [0.016, yv + 0.02], [0.001, yv + 0.02]], 10));
    dreh.add(eisen, new BoxGeometry(xs - xe, 0.014, 0.01).translate((xs + xe) / 2, yv, 0));
    dreh.add(eisen, flach([[xs + sp, 0], [xs - 0.02, 0.45 * sp], [xs + 0.01, 0], [xs - 0.02, -0.45 * sp]], d).translate(0, yv, 0));
    // The tail: a broad sheet with a notched end, larger than the tip so the vane turns into the wind
    const k = 0.5 * fh;
    dreh.add(eisen, flach([[xe + 0.32 * L, 0], [xe + 0.12 * L, k], [xe, k], [xe + 0.07 * L, 0], [xe, -k], [xe + 0.12 * L, -k]], d).translate(0, yv, 0));
    if (p.figure === "cockerel") {
      const s = 0.42 * L;
      dreh.add(eisen, flach(HAHN.map(([x, y]) => [x * s - 0.04 * L, y * s]), d).translate(0, yv + 0.006, 0));
    }
    return t.group();
  },
});
