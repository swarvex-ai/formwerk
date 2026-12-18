import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Shape, TorusGeometry, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

const GRAD = Math.PI / 180;

/** A point at angle phi (radians, 0 straight down, positive to the right) and radius r about the pivot */
const um = (phi: number, r: number): [number, number] => [Math.sin(phi) * r, -Math.cos(phi) * r];

/** A flat band of the arc from radius r0 to r1 and angle a0 to a1, dz thick from z0 forward, about the pivot at y */
function sektor(r0: number, r1: number, a0: number, a1: number, y: number, z0: number, dz: number, seg: number): BufferGeometry {
  const s = new Shape();
  for (let i = 0; i <= seg; i++) { const [x, yy] = um(a0 + ((a1 - a0) * i) / seg, r1); if (i) s.lineTo(x, yy); else s.moveTo(x, yy); }
  for (let i = seg; i >= 0; i--) { const [x, yy] = um(a0 + ((a1 - a0) * i) / seg, r0); s.lineTo(x, yy); }
  return new ExtrudeGeometry(s, { depth: dz, bevelEnabled: false, curveSegments: 1 }).translate(0, y, z0);
}

/** A flat bar in the frame plane from a to b (x, y), w wide and dz thick from z0 forward */
function stab(a: [number, number], b: [number, number], w: number, z0: number, dz: number): BufferGeometry {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return new BoxGeometry(l, w, dz).rotateZ(Math.atan2(b[1] - a[1], b[0] - a[0])).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z0 + dz / 2);
}

export const sextant = defineAsset({
  id: "sextant", category: "props",
  title: { de: "Sextant", en: "Sextant" },
  description: {
    de: "Ein Sextant aus Messing für Kartenraum, Schiffskajüte, Navigationsschule und Museum: ein Rahmen mit dem Gradbogen unten, der Alhidade mit Spiegel und Trommel, dem Horizontspiegel und dem Fernrohr, aufrecht am Holzgriff auf einem Ständer. Die Alhidade schwenkt als bewegliches Teil „arm“ über den Bogen.",
    en: "A brass sextant for a chart room, a ship's cabin, a navigation school or a museum: a frame with the graduated arc at the bottom, the index arm with its mirror and drum, the horizon mirror and the telescope, upright by its wooden handle on a stand. The index arm swings over the arc as the movable part \"arm\".",
  },
  params: {
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.12, max: 0.25, step: 0.005, default: 0.16, unit: "m",
      describe: { de: "Abstand vom Drehpunkt oben bis zum Gradbogen: 0,12 m ein kleiner Taschensextant, 0,16 m üblich auf Schiffen, 0,25 m ein großes altes Instrument.", en: "Distance from the pivot at the top to the graduated arc: 0.12 m a small pocket sextant, 0.16 m usual on ships, 0.25 m a large old instrument." } },
    arc: { type: "number", label: { de: "Bogen", en: "Arc" }, min: 45, max: 75, step: 1, default: 60, unit: "°",
      describe: { de: "Wie weit der Gradbogen reicht: 45° ein Oktant, 60° ein Sextant, 72° ein Quintant; der Bogen misst Winkel bis zum Doppelten davon.", en: "How far the graduated arc reaches: 45° an octant, 60° a sextant, 72° a quintant; the arc measures angles up to twice that." } },
    reading: { type: "number", label: { de: "Ablesung", en: "Reading" }, min: 0, max: 140, step: 1, default: 40, unit: "°",
      describe: { de: "Auf welchem Winkel die Alhidade in der Ruhestellung steht, als Höhe über dem Horizont: 0° an der Nullmarke, 40° die Mittagssonne im März in Deutschland, 120° am Ende eines Sextanten; begrenzt durch den Bogen.", en: "Which angle the index arm rests at, as the height above the horizon: 0° at the zero mark, 40° the noon sun in March in Germany, 120° at the end of a sextant; limited by the arc." } },
    telescope: { type: "number", label: { de: "Fernrohr", en: "Telescope" }, min: 0.06, max: 0.2, step: 0.005, default: 0.12, unit: "m",
      describe: { de: "Länge des Fernrohrs: 0,06 m ein kurzes Rohr für den Horizont, 0,12 m üblich, 0,2 m ein langes Sternfernrohr.", en: "Length of the telescope: 0.06 m a short tube for the horizon, 0.12 m usual, 0.2 m a long star telescope." } },
    post: { type: "number", label: { de: "Ständer", en: "Stand" }, min: 0.03, max: 0.3, step: 0.01, default: 0.08, unit: "m",
      describe: { de: "Abstand vom Sockel bis unter den Gradbogen: 0,03 m dicht über dem Sockel, 0,08 m üblich in einer Vitrine, 0,3 m hoch auf einer Säule.", en: "Gap from the base up to the bottom of the arc: 0.03 m just above the base, 0.08 m usual in a display case, 0.3 m high on a column." } },
    frame: { type: "choice", label: { de: "Rahmen", en: "Frame" }, options: ["bars", "circles"],
      labels: { bars: { de: "Streben", en: "Bars" }, circles: { de: "Ringe", en: "Circles" } }, default: "circles",
      describe: { de: "Streben: zwei Seitenstreben, eine Mittelstrebe und eine Querstrebe wie an schlichten Instrumenten; Ringe: zwei Ringe zwischen den Streben wie am klassischen Messingsextanten.", en: "Bars: two side bars, a middle bar and a cross bar as on plain instruments; circles: two rings between the bars as on the classic brass sextant." } },
    base: { type: "choice", label: { de: "Sockel", en: "Base" }, options: ["round", "square"],
      labels: { round: { de: "rund", en: "Round" }, square: { de: "eckig", en: "Square" } }, default: "round",
      describe: { de: "Form des hölzernen Sockels: rund gedrechselt oder ein eckiger Block mit gerundeten Kanten.", en: "Shape of the wooden base: turned round, or a square block with rounded edges." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#b8913a",
      describe: { de: "Farbe von Rahmen, Alhidade und Fernrohr: Messing #b8913a, Bronze #8c6a3a, schwarz lackiert #26282c.", en: "Colour of the frame, the index arm and the telescope: brass #b8913a, bronze #8c6a3a, black lacquer #26282c." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a3420",
      describe: { de: "Farbe von Griff und Sockel: Nussbaum #5a3420, Mahagoni #6a2e1e, Ebenholz #2a1e18.", en: "Colour of the handle and the base: walnut #5a3420, mahogany #6a2e1e, ebony #2a1e18." } },
  },
  presets: {
    navy: { label: { de: "Marinesextant", en: "Navy sextant" }, values: { radius: 0.16, arc: 60, frame: "circles", colour: "#b8913a", wood: "#5a3420" } },
    octant: { label: { de: "Oktant", en: "Octant" }, values: { radius: 0.22, arc: 45, reading: 30, telescope: 0.07, frame: "bars", base: "square", colour: "#8c6a3a", wood: "#2a1e18" } },
    modern: { label: { de: "Moderner Sextant", en: "Modern sextant" }, values: { radius: 0.14, arc: 60, reading: 60, telescope: 0.16, frame: "bars", colour: "#26282c", wood: "#6a2e1e" } },
  },
  rig: { arm: { label: { de: "Alhidade", en: "Index arm" }, type: "rotate", axis: [0, 0, -1], min: 0, max: 75 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p) {
    const t = new Parts();
    // Frame parts are thin castings; the mirrors are silvered glass
    const rahmen = material("metal", p.colour, 1, 8500), silber = material("metal", "#d6dade", 1, 2500);
    const holz = material("wood", p.wood, 4, 700);
    const R = p.radius, span = p.arc * GRAD, h = span / 2;
    const hb = 0.03, zf = 0.04, yP = hb + p.post + R + 0.04;
    // Arm angles: 0 on the scale lies at the right end of the arc; the arm turns to the left (clockwise from the front)
    // by half the reading, up to the left end. The arc and the bars reach a little past both ends
    const phi0 = h, weg = p.arc;
    const a = Math.min(p.reading / 2, weg), phiR = phi0 - a * GRAD;
    const P: [number, number] = [0, yP], at = (phi: number, r: number): [number, number] => { const [x, y] = um(phi, r); return [x, yP + y]; };

    // Base and post up into the handle
    if (p.base === "round") {
      const rb = 0.06 + 0.2 * R;
      t.add(holz, turned([[0.001, 0], [rb, 0], [rb, hb * 0.45], [rb * 0.92, hb * 0.6], [rb * 0.88, hb * 0.8], [rb * 0.7, hb], [0.001, hb]], 28));
    } else {
      const sb = 0.11 + 0.36 * R;
      t.add(holz, rounded(sb, hb, sb * 0.8, 0.006, 0, hb / 2, 0));
    }
    const yG0 = yP - 0.55 * R - 0.05, yG1 = yG0 + 0.1;
    t.add(rahmen, turned([[0.001, hb - 0.004], [0.016, hb - 0.004], [0.016, hb + 0.004], [0.006, hb + 0.01], [0.006, yG0 + 0.012], [0.001, yG0 + 0.012]], 14));
    // Handle behind the frame, held by two brackets
    t.add(holz, turned([[0.001, yG0], [0.011, yG0], [0.014, yG0 + 0.012], [0.015, yG0 + 0.05], [0.014, yG1 - 0.012], [0.011, yG1], [0.001, yG1]], 14));
    for (const y of [yG0 + 0.01, yG1 - 0.01]) t.add(rahmen, new BoxGeometry(0.012, 0.01, zf - 0.008).translate(0, y, (zf - 0.008) / 2 + 0.006));

    // Frame: the arc, two side bars, the middle bar, and a cross bar or two rings, all in one plane
    const zr = zf - 0.003, dr = 0.006, ende = h + 6 * GRAD, hs = h + 5 * GRAD;
    t.add(rahmen, sektor(R - 0.014, R + 0.006, -ende, ende, yP, zr, dr, Math.ceil(p.arc / 2)));
    for (const s of [-1, 1]) t.add(rahmen, stab(P, at(s * hs, R - 0.008), 0.012, zr, dr));
    t.add(rahmen, stab(P, at(0, R - 0.008), 0.01, zr, dr));
    if (p.frame === "bars") {
      const y = 0.55 * R;
      t.add(rahmen, stab(at(-hs, y / Math.cos(hs)), at(hs, y / Math.cos(hs)), 0.009, zr, dr));
    } else {
      // Each ring sits midway between the middle bar and a side bar and touches both
      const rc = 0.6 * R, rr = rc * Math.sin(hs / 2);
      for (const s of [-1, 1]) { const [x, y] = at((s * hs) / 2, rc); t.add(rahmen, new TorusGeometry(rr, 0.0035, 6, 28).translate(x, y, zf)); }
    }
    // A pivot boss behind the frame
    t.add(rahmen, new CylinderGeometry(0.012, 0.012, 0.008, 18).rotateX(Math.PI / 2).translate(0, yP, zr - 0.004));
    // Silver scale on the front of the arc, a line every 5° of reading, longer every 10°
    t.add(silber, sektor(R - 0.006, R + 0.004, -h - 3 * GRAD, h + 3 * GRAD, yP, zf + 0.002, 0.0012, Math.ceil(p.arc / 2)));
    for (let r = -5; r <= 2 * weg + 1e-6; r += 5) {
      const phi = phi0 - (r / 2) * GRAD, lang = r % 10 === 0;
      t.add(rahmen, stab(at(phi, lang ? R - 0.006 : R - 0.002), at(phi, R + 0.004), 0.0012, zf + 0.0028, 0.0006));
    }

    // Horizon mirror on the left bar; the telescope looks at it from the right, level, along -x
    const sH = 0.45 * R, H = at(-hs, sH / Math.cos(hs));
    const d1 = [P[0] - H[0], P[1] - H[1]], l1 = Math.hypot(d1[0], d1[1]);
    const n2 = [d1[0] / l1 + 1, d1[1] / l1], ln = Math.hypot(n2[0], n2[1]);
    // The mirror line is across its normal; the silvered face looks along n2, between the pivot and the telescope
    const wH = Math.atan2(n2[1] / ln, n2[0] / ln) - Math.PI / 2, zm = zf + 0.028;
    const spiegel = (w: number, b: number, hz: number, s: number) => new BoxGeometry(b, 0.002, hz).rotateZ(w).translate(-Math.sin(w) * s, Math.cos(w) * s, 0);
    t.add(silber, spiegel(wH, 0.032, 0.036, 0.001).translate(H[0], H[1], zm));
    t.add(rahmen, spiegel(wH, 0.036, 0.04, -0.0015).translate(H[0], H[1], zm));
    t.add(rahmen, spiegel(wH, 0.036, zm - 0.02 - zf, -0.0015).translate(H[0], H[1], zf + (zm - 0.02 - zf) / 2));

    // Telescope: a tube level with the horizon mirror, on a lug and a rising piece outside the right bar
    const wr = hs, rb = [Math.cos(wr), Math.sin(wr)];
    const yT = H[1], xb = Math.tan(wr) * (yP - yT);
    const lug: [number, number] = [xb + rb[0] * 0.016, yT + rb[1] * 0.016];
    t.add(rahmen, stab([xb, yT], [lug[0] + rb[0] * 0.008, lug[1] + rb[1] * 0.008], 0.014, zr, dr));
    const rt = 0.0105, zt = zf + 0.03;
    t.add(rahmen, new BoxGeometry(0.012, 0.012, zt - rt - zf + 0.002).translate(lug[0], lug[1], zf + (zt - rt - zf) / 2));
    const L = p.telescope, x0 = Math.max(H[0] + 0.026, lug[0] - 0.6 * L);
    const rohr = turned([
      [0.001, 0], [rt + 0.002, 0], [rt + 0.002, 0.014], [rt, 0.016], [rt, L * 0.55], [rt * 0.8, L * 0.6], [rt * 0.75, L - 0.012],
      [rt * 0.95, L - 0.01], [rt * 0.95, L], [0.001, L],
    ], 16);
    t.add(rahmen, rohr.rotateZ(-Math.PI / 2).translate(x0, yT, zt));
    t.add(rahmen, new TorusGeometry(rt + 0.001, 0.002, 6, 16).rotateY(Math.PI / 2).translate(lug[0], yT, zt));
    t.add(rahmen, new BoxGeometry(0.012, Math.abs(lug[1] - yT) + 0.006, 0.006).translate(lug[0], (lug[1] + yT) / 2, zt - rt));

    // Index arm: from the pivot over the arc, a clamp round the arc, the micrometer drum and the index mirror on top
    const arm = t.moving("arm", 0, yP, zf, { min: -a, max: weg - a });
    const u = um(phiR, 1), q = [-u[1], u[0]];
    const s = new Shape(), lA = R + 0.012, pt = (l: number, w: number): [number, number] => [u[0] * l + q[0] * w, yP + u[1] * l + q[1] * w];
    for (const [i, [l, w]] of ([[-0.016, -0.013], [lA, -0.008], [lA, 0.008], [-0.016, 0.013]] as const).entries()) { const [x, y] = pt(l, w); if (i) s.lineTo(x, y); else s.moveTo(x, y); }
    arm.add(rahmen, new ExtrudeGeometry(s, { depth: 0.005, bevelEnabled: false }).translate(0, 0, zf + 0.0033));
    arm.add(rahmen, new CylinderGeometry(0.014, 0.014, 0.006, 20).rotateX(Math.PI / 2).translate(0, yP, zf + 0.009));
    const [xc, yc] = pt(R - 0.002, 0);
    arm.add(rahmen, new BoxGeometry(0.026, 0.024, 0.02).rotateZ(phiR).translate(xc, yc, zf - 0.002));
    const [xd, yd] = pt(R + 0.024, 0);
    arm.add(rahmen, new CylinderGeometry(0.013, 0.013, 0.012, 20).rotateZ(phiR).translate(xd, yd, zf + 0.004));
    arm.add(rahmen, new CylinderGeometry(0.004, 0.004, 0.03, 8).rotateZ(phiR).translate(xd, yd, zf + 0.004));
    // The index mirror is parallel to the horizon mirror at 0 and turns with the arm; its silver faces the horizon mirror
    const wI = wH - a * GRAD;
    arm.add(silber, spiegel(wI, 0.042, 0.04, -0.001).translate(0, yP, zm + 0.002));
    arm.add(rahmen, spiegel(wI, 0.046, 0.044, 0.0015).translate(0, yP, zm + 0.002));
    return t.group();
  },
});
