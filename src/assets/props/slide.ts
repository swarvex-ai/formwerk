import { BufferGeometry, CylinderGeometry, Quaternion, Shape, ShapeGeometry, Vector2, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

/** A round tube of radius r from a to b. */
function tube(r: number, a: Vector3, b: Vector3, segments = 10) {
  const d = b.clone().sub(a), g = new CylinderGeometry(r, r, d.length(), segments);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

export const slide = defineAsset({
  id: "slide", category: "props",
  title: { de: "Rutsche", en: "Slide" },
  description: {
    de: "Eine Spielplatzrutsche: eine Plattform auf vier Stahlpfosten, eine Leiter oder Treppe hinauf und eine Rutschbahn mit Seitenwänden, die unten flach ausläuft.",
    en: "A playground slide: a platform on four steel posts, a ladder or stairs up to it, and a chute with side walls that runs out flat at the bottom.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.8, max: 2, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Höhe der Plattform über dem Boden: 0,8 m für Kleinkinder, 1,2 m üblich, 2 m eine hohe Rutsche.", en: "Height of the platform above the floor: 0.8 m for toddlers, 1.2 m usual, 2 m a tall slide." } },
    angle: { type: "number", label: { de: "Neigung", en: "Slope" }, min: 25, max: 40, step: 1, default: 34, unit: "°",
      describe: { de: "Neigung der Rutschbahn: 25° gemächlich, 34° üblich, 40° schnell.", en: "Slope of the chute: 25° gentle, 34° usual, 40° fast." } },
    width: { type: "number", label: { de: "Bahnbreite", en: "Chute width" }, min: 0.4, max: 0.7, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Innere Breite der Rutschbahn: 0,4 m schmal, 0,5 m üblich, 0,7 m breit genug für zwei kleine Kinder.", en: "Inner width of the chute: 0.4 m narrow, 0.5 m usual, 0.7 m wide enough for two small children." } },
    sides: { type: "number", label: { de: "Seitenwände", en: "Side walls" }, min: 0.1, max: 0.3, step: 0.01, default: 0.18, unit: "m",
      describe: { de: "Höhe der Seitenwände über der Bahn: 0,1 m flach, 0,18 m üblich, 0,3 m hoch.", en: "Height of the side walls above the chute floor: 0.1 m low, 0.18 m usual, 0.3 m high." } },
    access: { type: "choice", label: { de: "Aufstieg", en: "Access" }, options: ["ladder", "steps"],
      labels: { ladder: { de: "Leiter", en: "Ladder" }, steps: { de: "Treppe", en: "Steps" } }, default: "ladder",
      describe: { de: "Wie man hinaufkommt: eine steile Leiter mit Sprossen oder eine flachere Treppe mit Holzstufen.", en: "How you climb up: a steep ladder with rungs, or a flatter stair with wooden treads." } },
    rails: { type: "boolean", label: { de: "Geländer", en: "Rails" }, default: true,
      describe: { de: "Geländer an beiden Seiten der Plattform und eine Haltestange über dem Einstieg in die Bahn.", en: "Rails on both sides of the platform and a grab bar above the start of the chute." } },
    chute: { type: "choice", label: { de: "Bahn", en: "Chute" }, options: ["plastic", "steel"],
      labels: { plastic: { de: "Kunststoff", en: "Plastic" }, steel: { de: "Edelstahl", en: "Stainless steel" } }, default: "plastic",
      describe: { de: "Woraus die Rutschbahn ist: farbiger Kunststoff oder blanker Edelstahl.", en: "What the chute is made of: coloured plastic or bare stainless steel." } },
    colour: { type: "color", label: { de: "Bahnfarbe", en: "Chute colour" }, default: "#e0b22e",
      describe: { de: "Farbe der Kunststoffbahn: Gelb #e0b22e, Rot #c0392b, Grün #4f9a3a.", en: "Colour of the plastic chute: yellow #e0b22e, red #c0392b, green #4f9a3a." } },
    steel: { type: "color", label: { de: "Gestell", en: "Frame" }, default: "#2f5d9a",
      describe: { de: "Farbe von Pfosten, Leiter und Geländer: Blau #2f5d9a, Grün #3d6b3a, Grau #6a6e72.", en: "Colour of the posts, ladder and rails: blue #2f5d9a, green #3d6b3a, grey #6a6e72." } },
  },
  presets: {
    playground: { label: { de: "Spielplatz", en: "Playground" }, values: { access: "ladder" } },
    toddler: { label: { de: "Für Kleinkinder", en: "Toddler" }, values: { height: 0.8, angle: 28, width: 0.45, sides: 0.22, access: "steps", colour: "#4f9a3a", steel: "#e0b22e" } },
    tall: { label: { de: "Hohe Rutsche", en: "Tall slide" }, values: { height: 2, angle: 38, colour: "#c0392b" } },
    park: { label: { de: "Stadtpark", en: "City park" }, values: { chute: "steel", steel: "#3d6b3a", access: "steps", height: 1.4 } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 3 },
  build(p) {
    const holz = material("wood", "#b0844e", 1, undefined, { grain: "part" });
    const stahl = material("metal", p.steel, 1);
    const bahn = p.chute === "steel" ? material("metal", "#c9cdd2", 1) : material("plastic", p.colour, 1);
    const t = new Parts();
    const H = p.height, a = (p.angle * Math.PI) / 180, w = p.width, hs = p.sides, th = 0.03, rp = 0.03;
    const D = 0.6, Wd = w + 2 * th + 0.04, zp = Wd / 2 + rp, tb = 0.04;
    const steil = ((p.access === "steps" ? 52 : 76) * Math.PI) / 180;

    // Chute floor centreline in x-y: a straight slope from the platform edge, an arc, a flat run-out at height e
    const e = 0.28, R = 0.7, Lr = 0.5, ca = Math.cos(a), sa = Math.sin(a);
    const xb = R * sa + (H - e - R * (1 - ca)) / Math.tan(a), xt = xb - R * sa, yt = e + R - R * ca;
    const L1 = Math.hypot(xt, H - yt), L2 = R * a, S = L1 + L2 + Lr;
    const x0 = -D - H / Math.tan(steil), ox = -(x0 + xb + Lr) / 2;
    const bahnPunkt = (s: number): [Vector3, Vector3] => {
      if (s <= L1) return [new Vector3(ox + s * ca, H - s * sa, 0), new Vector3(sa, ca, 0)];
      if (s <= L1 + L2) {
        const f = a - (s - L1) / R;
        return [new Vector3(ox + xb - R * Math.sin(f), e + R - R * Math.cos(f), 0), new Vector3(Math.sin(f), Math.cos(f), 0)];
      }
      return [new Vector3(ox + xb + s - L1 - L2, e, 0), new Vector3(0, 1, 0)];
    };
    // Cross-section (z, up) as a closed loop from the outer bottom middle round to it again; corners doubled for sharp edges
    const ecken: [number, number][] = [[-w / 2 - th, -th], [-w / 2 - th, hs], [-w / 2, hs], [-w / 2, 0], [w / 2, 0], [w / 2, hs], [w / 2 + th, hs], [w / 2 + th, -th]];
    const profil: [number, number][] = [[0, -th]];
    for (const c of ecken.slice(0, 4)) profil.push(c, c);
    profil.push([0, 0]);
    for (const c of ecken.slice(4)) profil.push(c, c);
    profil.push([0, -th]);
    const n = profil.length - 1;
    const punkt = (q: number, r: number, s: number) => { const [c, up] = bahnPunkt(s); return c.addScaledVector(up, r).setZ(q); };
    t.add(bahn, grid(n, 48, (u, v) => {
      const k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k;
      return punkt(profil[k][0] + (profil[k + 1][0] - profil[k][0]) * f, profil[k][1] + (profil[k + 1][1] - profil[k][1]) * f, v * S);
    }, () => new Vector3(0, 1, 0)));
    // End caps: the U section at both ends
    const form = new Shape(ecken.map(([q, r]) => new Vector2(q, r)));
    for (const [s, aus] of [[0, -1], [S, 1]] as const) {
      const g: BufferGeometry = new ShapeGeometry(form);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) { const v = punkt(pos.getX(i), pos.getY(i), s); pos.setXYZ(i, v.x, v.y, v.z); }
      const idx = g.index!, A = new Vector3().fromBufferAttribute(pos, idx.getX(0)), B = new Vector3().fromBufferAttribute(pos, idx.getX(1)), C = new Vector3().fromBufferAttribute(pos, idx.getX(2));
      const nrm = B.clone().sub(A).cross(C.clone().sub(A)), tang = s === 0 ? new Vector3(ca, -sa, 0) : new Vector3(1, 0, 0);
      if (nrm.dot(tang) * aus < 0) for (let i = 0; i < idx.count; i += 3) { const k = idx.getX(i + 1); idx.setX(i + 1, idx.getX(i + 2)); idx.setX(i + 2, k); }
      g.computeVertexNormals();
      t.add(bahn, g);
    }

    // Platform on four posts; the chute starts at its +x edge
    t.add(holz, grained(rounded(D, tb, Wd, 0.008, ox - D / 2, H - tb / 2, 0, 2), "x"));
    const oben = H + (p.rails ? 0.7 : 0.05);
    for (const x of [ox - D + rp, ox - rp]) for (const sz of [-1, 1]) t.add(stahl, tube(rp, new Vector3(x, 0, sz * zp), new Vector3(x, oben, sz * zp)));
    for (const sz of [-1, 1]) t.add(stahl, tube(0.02, new Vector3(ox - D + rp, H - tb - 0.03, sz * zp), new Vector3(ox - rp, H - tb - 0.03, sz * zp)));
    if (p.rails) {
      for (const sz of [-1, 1]) for (const y of [H + 0.35, H + 0.68]) t.add(stahl, tube(0.02, new Vector3(ox - D + rp, y, sz * zp), new Vector3(ox - rp, y, sz * zp)));
      t.add(stahl, tube(0.02, new Vector3(ox - rp, H + 0.6, -zp), new Vector3(ox - rp, H + 0.6, zp)));
    }

    // Chute support under the run-out
    const xs = ox + xb + Lr * 0.6, zs = w / 2 + th - 0.03;
    for (const sz of [-1, 1]) t.add(stahl, tube(0.025, new Vector3(xs, 0, sz * zs), new Vector3(xs, e - th, sz * zs)));
    t.add(stahl, tube(0.02, new Vector3(xs, 0.08, -zs), new Vector3(xs, 0.08, zs)));

    // Ladder or stairs from the floor up to the platform's -x edge
    const xf = ox + x0, zl = Wd / 2 - 0.02;
    for (const sz of [-1, 1]) t.add(stahl, tube(0.025, new Vector3(xf, 0, sz * zl), new Vector3(ox - D, H, sz * zl)));
    const stufen = Math.max(2, Math.round(H / (p.access === "steps" ? 0.2 : 0.28)));
    for (let k = 1; k < stufen; k++) {
      const y = (k * H) / stufen, x = xf + (y / H) * (ox - D - xf);
      if (p.access === "steps") t.add(holz, grained(rounded(0.2, 0.03, 2 * zl, 0.005, x, y, 0, 1), "z"));
      else t.add(stahl, tube(0.016, new Vector3(x, y, -zl), new Vector3(x, y, zl), 8));
    }
    return t.group();
  },
});
