import { BufferGeometry, CylinderGeometry, Float32BufferAttribute, Quaternion, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

type P2 = [number, number];

/** A straight round tube of radius r from a to b. */
function rod(r: number, a: Vector3, b: Vector3, segments = 10) {
  const d = b.clone().sub(a), g = new CylinderGeometry(r, r, d.length(), segments);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

/** Points of a bend about the centre c with radius r from angle a0 to a1 (radians), about every 15°. */
function bend(c: P2, r: number, a0: number, a1: number): P2[] {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / (Math.PI / 12)));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as P2;
  });
}

/** A bent round tube of radius r along (z, y) points in the plane x = const, 12 sides, open ends. */
function tube(path: P2[], r: number, x: number): BufferGeometry {
  const pts = path.map(([z, y]) => new Vector3(x, y, z)), side = new Vector3(1, 0, 0);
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

export const divingBoard = defineAsset({
  id: "diving-board", category: "props",
  title: { de: "Sprungbrett", en: "Diving board" },
  description: {
    de: "Ein Sprungbrett am Beckenrand eines Schwimmbads: ein langes, federndes Brett mit rutschfestem Belag, hinten an einem Gelenk befestigt und vorne auf einer Walze gelagert, auf einem Stahlgestell oder einem Betonsockel, mit Handläufen zu beiden Seiten.",
    en: "A diving board at the edge of a swimming pool: a long springy board with a non-slip top, hinged at the back and resting on a roller, on a steel frame or a concrete pedestal, with hand rails on both sides.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 2.4, max: 4.9, step: 0.01, default: 3.6, unit: "m",
      describe: { de: "Länge des Bretts zum Wasser hin (entlang +z): 2,4 m ein kurzes Brett am Hotelpool, 3,6 m im Freibad, 4,88 m ein Wettkampfbrett.", en: "Length of the board towards the water (along +z): 2.4 m a short board at a hotel pool, 3.6 m at an outdoor pool, 4.88 m a competition board." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.45, max: 0.6, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Breite des Bretts: 0,5 m bei Wettkampfbrettern, 0,6 m bei breiten Freizeitbrettern.", en: "Width of the board: 0.5 m on competition boards, 0.6 m on wide leisure boards." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 1, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Höhe der Brettoberseite über dem Beckenrand: 0,3 m ein flaches Brett, 0,6 m im Freibad, 1 m das Einmeterbrett.", en: "Height of the top of the board above the pool deck: 0.3 m a low board, 0.6 m at an outdoor pool, 1 m the one-metre springboard." } },
    fulcrum: { type: "number", label: { de: "Walze", en: "Fulcrum" }, min: 0.25, max: 0.45, step: 0.01, default: 0.33,
      describe: { de: "Abstand der Walze vom hinteren Gelenk als Anteil der Brettlänge: 0,25 federt weich, 0,33 üblich, 0,45 hart.", en: "Distance of the roller from the rear hinge as a share of the board length: 0.25 springs softly, 0.33 usual, 0.45 stiff." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Stand" }, options: ["frame", "pedestal"], default: "frame",
      labels: { frame: { de: "Stahlgestell", en: "steel frame" }, pedestal: { de: "Betonsockel", en: "concrete pedestal" } },
      describe: { de: "Worauf das Brett steht: ein Gestell aus Stahlrohr mit einem Bock unter der Walze, oder ein Betonsockel mit zwei Stahlwangen für Gelenk und Walze.", en: "What the board stands on: a steel tube frame with a trestle under the roller, or a concrete pedestal with two steel cheeks for the hinge and the roller." } },
    rails: { type: "boolean", label: { de: "Handläufe", en: "Hand rails" }, default: true,
      describe: { de: "Ein gebogener Handlauf aus Edelstahl auf jeder Seite über dem hinteren Teil des Bretts, wie am Einmeterbrett.", en: "A bent stainless steel hand rail on each side above the rear part of the board, as on a one-metre springboard." } },
    board: { type: "color", label: { de: "Brett", en: "Board" }, default: "#f0efe9",
      describe: { de: "Farbe des Bretts: Weiß #f0efe9, Hellgrau #c9ccce, Blau #2f6fb0.", en: "Colour of the board: white #f0efe9, light grey #c9ccce, blue #2f6fb0." } },
    tread: { type: "color", label: { de: "Belag", en: "Tread" }, default: "#2f6fb0",
      describe: { de: "Farbe des rutschfesten Belags oben auf dem Brett: Blau #2f6fb0, Sand #cdbb8e, Grün #3f8f6a.", en: "Colour of the non-slip tread on top of the board: blue #2f6fb0, sand #cdbb8e, green #3f8f6a." } },
    frame: { type: "color", label: { de: "Gestell", en: "Frame" }, default: "#2f6fb0",
      describe: { de: "Farbe von Gestell, Wangen und Walze: Blau #2f6fb0, Weiß #e8e8e4, Grau #6d7378.", en: "Colour of the frame, cheeks and roller: blue #2f6fb0, white #e8e8e4, grey #6d7378." } },
  },
  presets: {
    "outdoor-pool": { label: { de: "Freibad", en: "Outdoor pool" }, values: { length: 3.6, height: 0.6, stand: "frame" } },
    springboard: { label: { de: "Einmeterbrett", en: "One-metre springboard" }, values: { length: 4.88, height: 1, stand: "pedestal", tread: "#cdbb8e", frame: "#6d7378" } },
    "hotel-pool": { label: { de: "Hotelpool", en: "Hotel pool" }, values: { length: 2.4, width: 0.6, height: 0.35, rails: false, tread: "#3f8f6a", frame: "#e8e8e4" } },
  },
  rig: { bounce: { label: { de: "Federn", en: "Bounce" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 4 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p) {
    // Hollow aluminium board and hollow tubes drawn solid: effective densities
    const brett = material("paint", p.board, 1, 300), belag = material("plastic", p.tread, 1);
    const gestell = material("metal", p.frame, 1, 1200), edelstahl = material("metal", "#c9ced3", 1, 1200);
    const t = new Parts();
    const L = p.length, w = p.width, H = p.height, tb = 0.06, tt = 0.006, rf = 0.05;
    // Rear hinge and roller sit symmetric about the origin; the board starts 0.1 m behind the hinge
    const zh = (-p.fulcrum * L) / 2, zf = (p.fulcrum * L) / 2, z0 = zh - 0.1;
    const unter = H - tt - tb, yh = unter + tb / 2, yf = unter - rf;
    const xs = w / 2 + 0.06, rt = 0.025;

    if (p.stand === "frame") {
      for (const s of [-1, 1]) {
        const x = s * xs;
        // Floor rail, rear post up to the hinge, a trestle of two legs under the roller
        t.add(gestell, rod(rt, new Vector3(x, rt, zh - 0.15), new Vector3(x, rt, zf + 0.3)));
        t.add(gestell, rod(rt, new Vector3(x, rt, zh), new Vector3(x, yh, zh)));
        for (const dz of [-0.3, 0.3]) t.add(gestell, rod(rt, new Vector3(x, rt, zf + dz), new Vector3(x, yf, zf)));
      }
      for (const z of [zh - 0.12, zf + 0.27]) t.add(gestell, rod(rt, new Vector3(-xs, rt, z), new Vector3(xs, rt, z)));
    } else {
      // Concrete pedestal with chamfered edges; two steel cheeks on it carry the hinge and the roller
      const top = Math.max(0.05, yf - rf - 0.06);
      t.add(material("stone", "#b9b4aa", 1, undefined, { moss: 0 }), rounded(2 * xs, top, zf - zh + 0.6, 0.02, 0, top / 2, 0, 2));
      for (const s of [-1, 1]) {
        const x = s * (w / 2 + 0.03);
        t.add(gestell, rounded(0.02, yh + 0.04 - top, 0.16, 0.004, x, (top + yh + 0.04) / 2, zh, 1));
        t.add(gestell, rounded(0.02, yf + 0.03 - top, 0.22, 0.004, x, (top + yf + 0.03) / 2, zf, 1));
      }
    }
    // Hinge axle and roller across the stand
    t.add(gestell, rod(0.02, new Vector3(-xs - 0.03, yh, zh), new Vector3(xs + 0.03, yh, zh), 12));
    t.add(gestell, rod(rf, new Vector3(-xs + 0.02, yf, zf), new Vector3(xs - 0.02, yf, zf), 16));

    if (p.rails) {
      // An upside-down U beside the board on each side, on round foot plates, its top 0.85 m above the board
      const xr = w / 2 + 0.13, rr = 0.022, top = H + 0.85, rb = 0.15, za = zh - 0.25, ze = zf - 0.1;
      for (const s of [-1, 1]) {
        const path: P2[] = [[za, 0], ...bend([za + rb, top - rb], rb, Math.PI, Math.PI / 2), ...bend([ze - rb, top - rb], rb, Math.PI / 2, 0), [ze, 0]];
        t.add(edelstahl, tube(path, rr, s * xr));
        for (const z of [za, ze]) t.add(edelstahl, turned([[0, 0], [rr + 0.04, 0], [rr + 0.04, 0.008], [rr + 0.005, 0.014], [rr, 0.03]], 16, s * xr, 0, z));
      }
    }

    // The board lifts off the roller about the rear hinge
    const feder = t.moving("bounce", 0, yh, zh);
    feder.add(brett, rounded(w, tb, L, 0.02, 0, yh, z0 + L / 2, 2));
    feder.add(belag, rounded(w - 0.04, tt * 2, L - 0.12, tt * 0.9, 0, unter + tb, z0 + L / 2 + 0.02, 1));
    return t.group();
  },
});
