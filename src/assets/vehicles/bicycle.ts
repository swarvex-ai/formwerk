import { BoxGeometry, BufferGeometry, CylinderGeometry, ExtrudeGeometry, Float32BufferAttribute, Quaternion, Shape, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

type P2 = [number, number];

/** A part along the line a → b (geometry built along +y). */
function along(g: BufferGeometry, a: Vector3, b: Vector3) {
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return g.applyQuaternion(q).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

/** A closed straight tube of radius r from a to b. */
function rod(r: number, a: Vector3, b: Vector3, sides = 10) {
  return along(new CylinderGeometry(r, r, a.distanceTo(b), sides), a, b);
}

/**
 * A round tube of radius r along a path in one plane: `path` gives (s, y) points, `at` places them in the asset and
 * `side` is the normal of the plane. 12 sides with smooth normals; the ends stay open (they sit in other parts).
 */
function tube(path: P2[], r: number, at: (s: number, y: number) => Vector3, side: Vector3): BufferGeometry {
  const pts: Vector3[] = [];
  for (const [s, y] of path) {
    const p = at(s, y);
    if (!pts.length || pts[pts.length - 1].distanceTo(p) > 1e-6) pts.push(p);
  }
  const S = 12, pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
  let len = 0;
  pts.forEach((p, i) => {
    if (i) len += p.distanceTo(pts[i - 1]);
    const t = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize();
    const n2 = new Vector3().crossVectors(t, side);
    for (let k = 0; k <= S; k++) {
      const a = (2 * Math.PI * k) / S;
      const d = side.clone().multiplyScalar(Math.cos(a)).addScaledVector(n2, Math.sin(a));
      pos.push(p.x + r * d.x, p.y + r * d.y, p.z + r * d.z);
      nor.push(d.x, d.y, d.z);
      uv.push(len / (2 * Math.PI * r), k / S);
    }
  });
  for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k < S; k++) {
    const a = i * (S + 1) + k, b = a + S + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/** Points of a bend about the centre c with radius r from angle a0 to a1 (radians), about every 15°. */
function bend(c: P2, r: number, a0: number, a1: number): P2[] {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 12)));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as P2;
  });
}

/** A chain sprocket with `teeth` teeth of outer radius r, 4 mm thick, its axle along x at x, y, z. */
function sprocket(r: number, teeth: number, x: number, y: number, z: number) {
  const form = new Shape();
  for (let k = 0; k < 2 * teeth; k++) {
    const rr = k % 2 ? r - 0.005 : r, w = (k * Math.PI) / teeth;
    if (k) form.lineTo(rr * Math.cos(w), rr * Math.sin(w));
    else form.moveTo(rr * Math.cos(w), rr * Math.sin(w));
  }
  return new ExtrudeGeometry(form, { depth: 0.004, bevelEnabled: false }).translate(0, 0, -0.002).rotateY(Math.PI / 2).translate(x, y, z);
}

/** A mudguard: a strip 3 mm thick and w wide around the hub at y, z, radius r, from angle a0 to a1 (0 is +z, 90° up). */
function guard(r: number, w: number, a0: number, a1: number, y: number, z: number) {
  const form = new Shape(), n = 24;
  for (let k = 0; k <= n; k++) {
    const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180;
    if (k) form.lineTo(r * Math.cos(a), r * Math.sin(a));
    else form.moveTo(r * Math.cos(a), r * Math.sin(a));
  }
  for (let k = n; k >= 0; k--) {
    const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180;
    form.lineTo((r + 0.003) * Math.cos(a), (r + 0.003) * Math.sin(a));
  }
  return new ExtrudeGeometry(form, { depth: w, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -w / 2).rotateY(-Math.PI / 2).translate(0, y, z);
}

// The head tube leans back 20° from upright; its axis runs through the front hub, so the front wheel steers about it
const HEAD = (70 * Math.PI) / 180;

export const bicycle = defineAsset({
  id: "bicycle", category: "vehicles",
  title: { de: "Fahrrad", en: "Bicycle" },
  description: {
    de: "Ein Fahrrad für Straße, Stadt und Gelände: ein Rahmen aus Rohren, als Diamantrahmen oder mit tiefem Einstieg, zwei Räder mit Speichen, Kette und Kurbeln, ein gerader, geschwungener oder Rennlenker; mit Schutzblechen und Gepäckträger.",
    en: "A bicycle for the road, the town and off-road: a frame of tubes, a diamond frame or a step-through, two spoked wheels, a chain and cranks, flat, swept-back or drop handlebars; with mudguards and a rear rack.",
  },
  params: {
    frame: { type: "choice", label: { de: "Rahmen", en: "Frame" }, options: ["diamond", "step-through"],
      labels: { diamond: { de: "Diamant", en: "Diamond" }, "step-through": { de: "Tiefer Einstieg", en: "Step-through" } }, default: "diamond",
      describe: { de: "Diamant: Oberrohr, Unterrohr und Sitzrohr bilden ein Dreieck, wie bei Renn- und Bergrädern. Tiefer Einstieg: ein tief geschwungenes Rohr statt des Oberrohrs, wie bei Stadträdern.", en: "Diamond: the top tube, down tube and seat tube make a triangle, as on road and mountain bikes. Step-through: one low swept tube instead of the top tube, as on town bikes." } },
    bars: { type: "choice", label: { de: "Lenker", en: "Handlebars" }, options: ["flat", "swept", "drop"],
      labels: { flat: { de: "Gerade", en: "Flat" }, swept: { de: "Geschwungen", en: "Swept-back" }, drop: { de: "Rennlenker", en: "Drop" } }, default: "flat",
      describe: { de: "Gerade wie am Bergrad, nach hinten geschwungen und hoch wie am Stadtrad, oder ein Rennlenker, dessen Enden nach vorn und unten biegen.", en: "Flat as on a mountain bike, swept back and high as on a town bike, or drop bars whose ends curve forward and down as on a road bike." } },
    diameter: { type: "number", label: { de: "Raddurchmesser", en: "Wheel diameter" }, min: 0.4, max: 0.74, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Durchmesser der Räder mit Reifen: 0,4 m (16 Zoll) für Kinder, 0,7 m (28 Zoll) üblich, 0,74 m (29 Zoll) am Bergrad.", en: "Diameter of the wheels with their tyres: 0.4 m (16 inch) for children, 0.7 m (28 inch) usual, 0.74 m (29 inch) on a mountain bike." } },
    tyre: { type: "number", label: { de: "Reifenbreite", en: "Tyre width" }, min: 0.023, max: 0.065, step: 0.001, default: 0.035, unit: "m",
      describe: { de: "Breite der Reifen: 0,025 m am Rennrad, 0,035 m üblich, 0,06 m am Bergrad.", en: "Width of the tyres: 0.025 m on a road bike, 0.035 m usual, 0.06 m on a mountain bike." } },
    size: { type: "number", label: { de: "Rahmenhöhe", en: "Frame size" }, min: 0.3, max: 0.6, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Länge des Sitzrohrs vom Tretlager bis oben: 0,3 m an Kinderrädern, 0,5 m üblich, 0,6 m für große Fahrer; ein größerer Rahmen ist auch länger.", en: "Length of the seat tube from the bottom bracket to its top: 0.3 m on children's bikes, 0.5 m usual, 0.6 m for tall riders; a larger frame is longer too." } },
    post: { type: "number", label: { de: "Sattelstütze", en: "Seat post" }, min: 0.05, max: 0.3, step: 0.01, default: 0.14, unit: "m",
      describe: { de: "Wie weit die Sattelstütze aus dem Rahmen ragt: 0,05 m tief, 0,14 m üblich, 0,3 m für lange Beine.", en: "How far the seat post sticks out of the frame: 0.05 m low, 0.14 m usual, 0.3 m for long legs." } },
    mudguards: { type: "boolean", label: { de: "Schutzbleche", en: "Mudguards" }, default: false,
      describe: { de: "Schutzbleche in der Rahmenfarbe über beiden Rädern, wie am Stadtrad.", en: "Mudguards in the frame colour over both wheels, as on a town bike." } },
    rack: { type: "boolean", label: { de: "Gepäckträger", en: "Rear rack" }, default: false,
      describe: { de: "Ein Gepäckträger aus Stahlrohr über dem Hinterrad, auf Streben zur Hinterachse.", en: "A rack of steel rod above the rear wheel, on struts down to the rear axle." } },
    color: { type: "color", label: { de: "Rahmenfarbe", en: "Frame colour" }, default: "#2f5d9a",
      describe: { de: "Farbe von Rahmen, Gabel und Schutzblechen: Blau #2f5d9a, Rot #c0392b, Dunkelgrün #2f5d43, Schwarz #2a2b2e.", en: "Colour of the frame, fork and mudguards: blue #2f5d9a, red #c0392b, dark green #2f5d43, black #2a2b2e." } },
  },
  presets: {
    town: { label: { de: "Stadtrad", en: "Town bike" }, values: { frame: "step-through", bars: "swept", tyre: 0.042, size: 0.46, mudguards: true, rack: true, color: "#2f5d43" } },
    road: { label: { de: "Rennrad", en: "Road bike" }, values: { bars: "drop", tyre: 0.025, size: 0.54, post: 0.18, color: "#c0392b" } },
    mountain: { label: { de: "Bergrad", en: "Mountain bike" }, values: { diameter: 0.74, tyre: 0.06, size: 0.44, post: 0.2, color: "#2a2b2e" } },
    kids: { label: { de: "Kinderrad", en: "Kids bike" }, values: { bars: "swept", diameter: 0.4, tyre: 0.05, size: 0.3, post: 0.06, mudguards: true, color: "#d9b04a" } },
  },
  rig: {
    steer: { label: { de: "Lenken", en: "Steer" }, type: "rotate", axis: [0, Math.sin(HEAD), -Math.cos(HEAD)], min: -45, max: 45 },
    wheel: { label: { de: "Hinterrad", en: "Rear wheel" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 360 },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 8 },
  build(p) {
    // Thin tubes and hollow rims drawn solid: effective densities give a bicycle's 10 to 18 kg
    const lack = material("metal", p.color, 1, 1100), chrom = material("metal", "#c9cdd2", 1, 1100), gummi = material("plastic", "#26262b", 1, 700);
    const t = new Parts(), R = p.diameter / 2, W = p.tyre, L = p.size;
    // Bottom bracket a little below the hubs (not below 0.2 m), cranks a quarter of the wheel, at most 0.17 m
    const yb = Math.max(R - 0.06, 0.2), crank = Math.min(0.17, 0.25 * p.diameter);
    const xh = Math.max(0.065, W / 2 + 0.03), xb = Math.max(0.035, W / 2 + 0.012), chain = xh + 0.008;
    // Seat tube at 73°; the rear hub far enough back that the tyre clears it
    const st = new Vector3(0, Math.sin((73 * Math.PI) / 180), -Math.cos((73 * Math.PI) / 180));
    const zr = -Math.max(0.33, (R + 0.035 + st.z * -(R - yb)) / st.y);
    // Head tube: its axis runs up from the front hub; the crown clears the tyre, a larger frame is taller and longer
    const ax = new Vector3(0, Math.sin(HEAD), -Math.cos(HEAD));
    const sb = R + 0.045, hl = 0.09 + 0.3 * (L - 0.3);
    const reach = 0.2 + 0.4 * R + 0.2 * (L - 0.3);
    const zf = Math.max(reach + (sb + hl) * Math.cos(HEAD), Math.sqrt((R + 0.14) ** 2 - (R - yb) ** 2));
    const hub = new Vector3(0, R, zf), at = (s: number) => hub.clone().addScaledVector(ax, s);
    const bb = new Vector3(0, yb, 0), seat = (s: number) => bb.clone().addScaledVector(st, s);
    const kopf0 = at(sb), kopf1 = at(sb + hl);
    // Frame: head tube, seat tube, bottom bracket shell, down tube; a top tube or one low swept tube
    t.add(lack, rod(0.021, kopf0.clone().addScaledVector(ax, -0.01), kopf1, 14));
    t.add(lack, rod(0.016, bb, seat(L), 12));
    t.add(lack, rod(0.022, new Vector3(-xb - 0.006, yb, 0), new Vector3(xb + 0.006, yb, 0), 14));
    if (p.frame === "diamond") {
      t.add(lack, rod(0.019, bb, at(sb + 0.03), 12));
      t.add(lack, rod(0.016, seat(L - 0.04), at(sb + hl - 0.03), 12));
    } else {
      const h = at(sb + hl * 0.55), path: P2[] = [];
      for (let k = 0; k <= 12; k++) {
        const u = k / 12, c: P2 = [h.z - 0.16, yb + 0.06];
        path.push([2 * u * (1 - u) * c[0] + u * u * h.z, (1 - u) ** 2 * yb + 2 * u * (1 - u) * c[1] + u * u * h.y]);
      }
      t.add(lack, tube(path, 0.021, (s, y) => new Vector3(0, y, s), new Vector3(1, 0, 0)));
    }
    // Stays to the rear axle: chain stays from the bottom bracket, seat stays from near the top of the seat tube
    const oben = seat(Math.max(L - 0.06, 0.2));
    for (const s of [-1, 1]) {
      const achse = new Vector3(s * xh, R, zr);
      t.add(lack, rod(0.009, new Vector3(s * xb, yb, -0.01), achse, 8));
      t.add(lack, rod(0.008, new Vector3(s * 0.012, oben.y, oben.z), achse, 8));
    }
    // Seat post and saddle: a padded teardrop with its nose to the front (+z)
    const top = seat(L + p.post);
    t.add(chrom, rod(0.0135, seat(L - 0.05), top, 12));
    t.add(chrom, rod(0.019, seat(L - 0.02), seat(L + 0.01), 14));
    const form = new Shape();
    for (let k = 0; k < 32; k++) {
      const w = (k / 32) * Math.PI * 2, z = 0.02 + 0.13 * Math.sin(w), hw = 0.072 - 0.034 * ((z + 0.11) / 0.26);
      const c = Math.cos(w), x = hw * Math.sign(c) * Math.abs(c) ** 0.6;
      if (k) form.lineTo(x, -z);
      else form.moveTo(x, -z);
    }
    t.add(chrom, rounded(0.03, 0.016, 0.16, 0.004, 0, top.y + 0.006, top.z + 0.02));
    t.add(gummi, new ExtrudeGeometry(form, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.01, bevelSegments: 3, curveSegments: 1 })
      .rotateX(-Math.PI / 2).translate(0, top.y + 0.028, top.z + 0.02));
    // Drive on the right (+x): chainring, chain to the rear sprocket, cranks level with the pedals front and back
    const rk = 0.09, rs = 0.035;
    t.add(chrom, sprocket(rk, 40, chain, yb, 0));
    for (const s of [-1, 1]) {
      const a = new Vector3(chain, yb + s * (rk - 0.004), 0), b = new Vector3(chain, R + s * (rs - 0.004), zr);
      t.add(chrom, along(new BoxGeometry(0.006, a.distanceTo(b), 0.008), a, b));
    }
    const xk = chain + 0.014;
    t.add(chrom, rod(0.01, new Vector3(-xk, yb, 0), new Vector3(xk, yb, 0), 10));
    for (const s of [-1, 1]) {
      t.add(chrom, rounded(0.012, 0.022, crank + 0.03, 0.004, s * xk, yb, s * crank / 2));
      t.add(gummi, rounded(0.08, 0.02, 0.06, 0.005, s * (xk + 0.046), yb, s * crank));
    }
    // A wheel: tyre, rim, hub and 32 spokes from both hub flanges, alternating sides
    const rad = (w: Parts, z: number) => {
      const th = W * 0.85, rc = R - th / 2, reifen: P2[] = [];
      for (let k = 0; k <= 16; k++) { const a = -Math.PI / 2 + (k / 16) * Math.PI * 2; reifen.push([rc + (th / 2) * Math.cos(a), (W / 2) * Math.sin(a)]); }
      w.add(gummi, turned(reifen, 40).rotateZ(Math.PI / 2).translate(0, R, z));
      const ri = rc - th / 2 - 0.016, rb = Math.max(0.011, W * 0.36);
      w.add(chrom, turned([[ri, -rb], [rc - th / 2 + 0.003, -rb], [rc - th / 2 + 0.003, rb], [ri, rb], [ri, -rb]], 40).rotateZ(Math.PI / 2).translate(0, R, z));
      const hx = xh - 0.004;
      w.add(chrom, turned([[0, -xh - 0.012], [0.006, -xh - 0.012], [0.006, -hx], [0.02, -hx], [0.02, -hx + 0.006], [0.012, -hx + 0.01], [0.012, hx - 0.01], [0.02, hx - 0.006], [0.02, hx], [0.006, hx], [0.006, xh + 0.012], [0, xh + 0.012]], 16).rotateZ(Math.PI / 2).translate(0, R, z));
      for (let k = 0; k < 32; k++) {
        const a = (k / 32) * Math.PI * 2, s = k % 2 ? 1 : -1;
        const p0 = new Vector3(s * (hx - 0.003), R + 0.018 * Math.cos(a), z + 0.018 * Math.sin(a));
        const p1 = new Vector3(0, R + (ri + 0.002) * Math.cos(a + 0.12), z + (ri + 0.002) * Math.sin(a + 0.12));
        w.add(chrom, along(new CylinderGeometry(0.0012, 0.0012, p0.distanceTo(p1), 4, 1, true), p0, p1));
      }
    };
    const hinten = t.moving("wheel", 0, R, zr);
    rad(hinten, zr);
    hinten.add(chrom, sprocket(rs, 16, chain, R, zr));
    // Steering: fork legs along the head axis down to the front hub, the stem and the handlebars
    const lenk = t.moving("steer", hub.x, hub.y, hub.z);
    rad(lenk, zf);
    const xf = Math.max(0.05, W / 2 + 0.02);
    lenk.add(lack, rounded(2 * xf + 0.03, 0.035, 0.05, 0.008, kopf0.x, kopf0.y - 0.006, kopf0.z));
    for (const s of [-1, 1]) lenk.add(lack, rod(0.012, at(sb - 0.01).setX(s * xf), new Vector3(s * xf, R, zf), 10));
    const schaft = kopf1.clone().addScaledVector(ax, 0.04);
    lenk.add(chrom, rod(0.015, kopf1.clone().addScaledVector(ax, -0.01), schaft, 12));
    const vorbau = p.bars === "swept" ? new Vector3(0, schaft.y + 0.09, schaft.z + 0.03) : new Vector3(0, schaft.y + 0.015, schaft.z + (p.bars === "drop" ? 0.1 : 0.08));
    lenk.add(chrom, rod(0.014, schaft.clone().addScaledVector(ax, -0.015), vorbau, 12));
    const x = new Vector3(1, 0, 0), yv = new Vector3(0, 1, 0);
    if (p.bars === "flat") {
      lenk.add(chrom, rod(0.011, new Vector3(-0.3, vorbau.y, vorbau.z), new Vector3(0.3, vorbau.y, vorbau.z), 10));
      for (const s of [-1, 1]) lenk.add(gummi, rod(0.016, new Vector3(s * 0.19, vorbau.y, vorbau.z), new Vector3(s * 0.31, vorbau.y, vorbau.z), 12));
    } else if (p.bars === "swept") {
      // Out from the stem, then back towards the rider: a path in the level plane through the stem
      for (const s of [-1, 1]) {
        const path: P2[] = [[0, 0], [0.1, 0], ...bend([0.1, -0.1], 0.1, Math.PI / 2, -0.1), [0.21, -0.2]];
        lenk.add(chrom, tube(path, 0.011, (u, v) => new Vector3(s * u, vorbau.y, vorbau.z + v), yv));
        lenk.add(gummi, rod(0.016, new Vector3(s * 0.2, vorbau.y, vorbau.z - 0.12), new Vector3(s * 0.211, vorbau.y, vorbau.z - 0.212), 12));
      }
    } else {
      // Drop bars: straight across the top, each end bends forward and down, then back, wrapped in tape
      lenk.add(chrom, rod(0.012, new Vector3(-0.21, vorbau.y, vorbau.z), new Vector3(0.21, vorbau.y, vorbau.z), 10));
      for (const s of [-1, 1]) {
        const path: P2[] = [[-0.01, 0], [0.04, 0], ...bend([0.04, -0.075], 0.075, Math.PI / 2, -Math.PI / 2), [-0.04, -0.15]];
        lenk.add(gummi, tube(path, 0.013, (u, v) => new Vector3(s * 0.21, vorbau.y + v, vorbau.z + u), x));
        // Plugs close both open ends of the tape
        lenk.add(gummi, rod(0.0135, new Vector3(s * 0.21, vorbau.y, vorbau.z - 0.016), new Vector3(s * 0.21, vorbau.y, vorbau.z), 12));
        lenk.add(gummi, rod(0.0135, new Vector3(s * 0.21, vorbau.y - 0.15, vorbau.z - 0.05), new Vector3(s * 0.21, vorbau.y - 0.15, vorbau.z - 0.035), 12));
      }
    }
    // Mudguards in the frame colour: the front one turns with the fork
    if (p.mudguards) {
      const mw = W + 0.016;
      lenk.add(lack, guard(R + 0.012, mw, -30, 115, R, zf));
      t.add(lack, guard(R + 0.012, mw, 60, 200, R, zr));
      // Stays from the low ends of the guards to the axles, a bracket from the front guard up to the fork crown
      const ende = (a: number, z: number, s: number) => new Vector3(s * (mw / 2 + 0.002), R + (R + 0.014) * Math.sin((a * Math.PI) / 180), z + (R + 0.014) * Math.cos((a * Math.PI) / 180));
      for (const s of [-1, 1]) {
        t.add(lack, rod(0.004, ende(195, zr, s), new Vector3(s * xh, R, zr), 6));
        lenk.add(lack, rod(0.004, ende(-25, zf, s), new Vector3(s * xf, R, zf), 6));
      }
      lenk.add(lack, rod(0.006, at(R + 0.01), at(sb - 0.01), 8));
    }
    // Rear rack: a deck of rods above the wheel, struts down to the axle and forward to the seat stays
    if (p.rack) {
      const yp = 2 * R + 0.055, z0 = zr - 0.17, z1 = zr + 0.13, xr = 0.065;
      for (const xx of [-xr, -xr / 3, xr / 3, xr]) t.add(chrom, rod(0.005, new Vector3(xx, yp, z0), new Vector3(xx, yp, z1), 6));
      for (const zz of [z0, z1]) t.add(chrom, rod(0.005, new Vector3(-xr, yp, zz), new Vector3(xr, yp, zz), 6));
      const u = Math.min(1, Math.max(0, (yp - R) / (oben.y - R)));
      for (const s of [-1, 1]) {
        t.add(chrom, rod(0.005, new Vector3(s * xr, yp, z0 + 0.01), new Vector3(s * xh, R, zr), 6));
        const stay = new Vector3(s * xh, R, zr).lerp(new Vector3(s * 0.012, oben.y, oben.z), u);
        t.add(chrom, rod(0.004, new Vector3(s * xr, yp, z1), stay, 6));
      }
    }
    return t.group();
  },
});
