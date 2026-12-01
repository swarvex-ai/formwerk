import { BufferGeometry, ExtrudeGeometry, Matrix4, Shape, Vector2, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid } from "../shapes";

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Piecewise linear through the points (x, y), held flat outside them
const lerp = (k: [number, number][], x: number) => {
  if (x <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (x <= k[i][0]) {
    const [x0, y0] = k[i - 1], [x1, y1] = k[i];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return k[k.length - 1][1];
};
const TAU = Math.PI * 2;

export const boots = defineAsset({
  id: "boots", category: "props",
  title: { de: "Stiefel", en: "Boots" },
  description: {
    de: "Ein Paar Lederstiefel für Schusterwerkstatt, Flur, Stall und Lager: Schaft vom Knöchelschuh bis zum Reitstiefel, runde, spitze oder eckige Kappe, Absatz und Sohle mit Rand, auf Wunsch geschnürt. Sie stehen nebeneinander, mit gespreizten Spitzen oder einzeln.",
    en: "A pair of leather boots for a cobbler's shop, a hallway, a stable or a store: a shaft from ankle boot to riding boot, a round, pointed or square toe, a heel and a sole with a welt, laced if wanted. They stand side by side, with their toes turned out, or alone.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.22, max: 0.32, step: 0.01, default: 0.28, unit: "m",
      describe: { de: "Länge der Sohle: 0,24 m ein kleiner Damenstiefel (Größe 37), 0,28 m ein Herrenstiefel (Größe 43), 0,31 m sehr groß (Größe 47).", en: "Length of the sole: 0.24 m a small women's boot (EU 37), 0.28 m a men's boot (EU 43), 0.31 m very large (EU 47)." } },
    shaft: { type: "number", label: { de: "Schafthöhe", en: "Shaft height" }, min: 0.1, max: 0.45, step: 0.01, default: 0.18, unit: "m",
      describe: { de: "Höhe des Schafts über der Sohle: 0,1 m ein Knöchelschuh, 0,18 m ein Arbeitsstiefel, 0,3 m ein Wadenstiefel, 0,42 m ein Reitstiefel bis unters Knie.", en: "Height of the shaft above the sole: 0.1 m an ankle boot, 0.18 m a work boot, 0.3 m a calf boot, 0.42 m a riding boot up to below the knee." } },
    heel: { type: "number", label: { de: "Absatz", en: "Heel" }, min: 0, max: 0.06, step: 0.005, default: 0.025, unit: "m",
      describe: { de: "Höhe des Absatzes unter der Ferse: 0 flach wie ein Gummistiefel, 0,025 m ein Arbeitsstiefel, 0,04 m ein Reitstiefel, 0,06 m ein hoher Damenabsatz.", en: "Height of the heel under the back of the foot: 0 flat like a rubber boot, 0.025 m a work boot, 0.04 m a riding boot, 0.06 m a high women's heel." } },
    toe: { type: "choice", label: { de: "Kappe", en: "Toe" }, options: ["round", "pointed", "square"],
      labels: { round: { de: "Rund", en: "Round" }, pointed: { de: "Spitz", en: "Pointed" }, square: { de: "Eckig", en: "Square" } }, default: "round",
      describe: { de: "Form der Spitze von oben: rund wie ein Arbeitsstiefel, spitz wie ein Cowboy- oder Damenstiefel, eckig wie ein Westernstiefel.", en: "Shape of the toe from above: round like a work boot, pointed like a cowboy or women's boot, square like a western boot." } },
    laces: { type: "boolean", label: { de: "Schnürung", en: "Laces" }, default: true,
      describe: { de: "Ein: Schnürsenkel quer über Rist und Schaft vorne; aus: ein glatter Schaft zum Hineinschlüpfen.", en: "On: laces across the instep and up the front of the shaft; off: a plain shaft to pull on." } },
    pair: { type: "choice", label: { de: "Aufstellung", en: "Placement" }, options: ["pair", "splayed", "single"],
      labels: { pair: { de: "Paar nebeneinander", en: "Pair side by side" }, splayed: { de: "Paar, Spitzen gespreizt", en: "Pair, toes turned out" }, single: { de: "Einzelner Stiefel", en: "Single boot" } }, default: "pair",
      describe: { de: "Paar: zwei Stiefel parallel nebeneinander; gespreizt: Spitzen um 12° nach außen, der linke 4 cm zurück; einzeln: nur der rechte Stiefel.", en: "Pair: two boots side by side; splayed: toes turned out by 12°, the left one 4 cm back; single: only the right boot." } },
    leather: { type: "color", label: { de: "Leder", en: "Leather" }, default: "#6a4428",
      describe: { de: "Farbe des Oberleders: Braun #6a4428, Schwarz #2a2420, Ochsenblut #5a2420, Hellbraun #9a6a3e.", en: "Colour of the upper: brown #6a4428, black #2a2420, oxblood #5a2420, tan #9a6a3e." } },
    sole: { type: "color", label: { de: "Sohle", en: "Sole" }, default: "#3a2a1e",
      describe: { de: "Farbe von Sohle, Absatz und Futter: dunkles Leder #3a2a1e, Gummi #222222, helles Sohlleder #a07850.", en: "Colour of the sole, heel and lining: dark leather #3a2a1e, rubber #222222, pale sole leather #a07850." } },
    lace: { type: "color", label: { de: "Senkel", en: "Lace" }, default: "#c8b48a",
      describe: { de: "Farbe der Schnürsenkel (nur geschnürt): Hanf #c8b48a, Schwarz #1e1a18, Rot #8a2a20.", en: "Colour of the laces (laced only): hemp #c8b48a, black #1e1a18, red #8a2a20." } },
  },
  presets: {
    "work-boots": { label: { de: "Arbeitsstiefel", en: "Work boots" }, values: { shaft: 0.18 } },
    "riding-boots": { label: { de: "Reitstiefel", en: "Riding boots" }, values: { shaft: 0.42, heel: 0.035, laces: false, leather: "#2a2420", sole: "#1e1a18", pair: "splayed" } },
    "ankle-boots": { label: { de: "Damenstiefeletten", en: "Ankle boots" }, values: { length: 0.24, shaft: 0.11, heel: 0.055, toe: "pointed", laces: false, leather: "#5a2420" } },
    "western-boot": { label: { de: "Westernstiefel", en: "Western boot" }, values: { shaft: 0.3, heel: 0.045, toe: "square", laces: false, leather: "#9a6a3e", pair: "single" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 20000, drawCalls: 3 },
  build(p) {
    const L = p.length, s = L / 0.28, hl = p.heel, st = 0.013 * s, welt = 0.004 * s, W = 0.37 * L;
    const y0 = hl + st, top = y0 + Math.max(p.shaft, 0.1 * s);
    const leder = material("paint", p.leather, 1, 900), sohle = material("paint", p.sole, 1, 1000), t = new Parts();
    const senkel = material("paint", p.lace);

    // Foot along t from the back (0) to the toe (1); the heel block ends at tH, the sole bends down to the floor by the ball
    const tH = 0.27, zt = (q: number) => -L / 2 + q * L, tz = (z: number) => (z + L / 2) / L;
    const toe = p.toe as string;
    const fw = (q: number) => {
      let g = lerp([[0, 0.66], [0.35, 0.62], [0.68, 1], [0.8, 0.97]], q);
      const u = Math.min(1, Math.max(0, (q - 0.8) / 0.2));
      if (toe === "round") g *= Math.sqrt(1 - u * u);
      else if (toe === "pointed") g *= Math.sqrt(1 - u ** 1.4) * (1 - 0.6 * u);
      else g *= Math.sqrt(1 - u ** 6);
      if (q < 0.1) g *= Math.sqrt(Math.max(0, 1 - ((0.1 - q) / 0.1) ** 2));
      return (W / 2) * g;
    };
    const fh = (q: number) => {
      const tip = toe === "square" ? 0.96 : 0.9;
      const h = lerp([[0.12, 0.085], [0.42, 0.08], [0.62, 0.058], [0.8, 0.042], [tip, toe === "pointed" ? 0.026 : 0.032]], q) * s;
      return q <= tip ? h : h * Math.sqrt(Math.max(0, 1 - ((q - tip) / (1 - tip)) ** 2));
    };
    // The shaft: an ellipse round the heel, narrowest at the ankle, wider at the calf, leaning a little forward
    const a0 = 0.042 * s, b0 = 0.058 * s, zc0 = -L / 2 + b0 + 0.002 * s;
    const sa = (y: number) => {
      const yy = y - y0;
      return 1 - 0.08 * smooth(0, 0.1 * s, yy) + 0.2 * smooth(0.14 * s, 0.34, yy);
    };
    const sz = (y: number) => zc0 + 0.06 * (y - y0);
    const bend = (v: Vector3) => {
      const q = tz(v.z);
      v.y -= hl * smooth(tH, 0.68, q) - 0.012 * s * smooth(0.82, 1, q);
      return v;
    };

    // One boot in its own frame (heel at -z, toe at +z), then turned and moved into place as a whole
    const boot = (side: number, place: Matrix4) => {
      const add = (m: typeof leder, g: BufferGeometry) => t.add(m, g.applyMatrix4(place));
      // Toes lean a little to the inside of the pair (the big toe's side)
      const xo = (q: number) => -side * 0.008 * s * smooth(0.5, 1, q);
      const at = bend;

      // Upper over the foot: a closed cross-section (a flat bottom on the sole, a full arch over it); inside the shaft it
      // is pressed onto the shaft wall, so nothing pokes into the open boot
      const nf = 44;
      const foot = (u: number, v: number) => {
        const q = 0.12 + 0.88 * Math.sin((Math.PI * v) / 2);
        const w = fw(q), h = fh(q), f = TAU * u - Math.PI / 2;
        const c = Math.cos(f), sn = Math.sin(f);
        let x = sn >= 0 ? w * Math.sign(c) * Math.abs(c) ** 0.7 : w * c, y = sn >= 0 ? y0 + h * sn ** 0.8 : y0;
        x += xo(q);
        let z = zt(q);
        const k = sa(y), ra = a0 * k - 0.001, rb = b0 * k - 0.001, dz = z - sz(y);
        const e = (x / ra) ** 2 + (dz / rb) ** 2;
        if (e < 1) {
          const m = 1 / Math.sqrt(Math.max(e, 1e-6));
          x *= m; z = sz(y) + dz * m;
        }
        return at(new Vector3(x, y, z));
      };
      add(leder, grid(36, nf, foot, () => new Vector3(0, 1, 0)));

      // Shaft wall outside, rim, lining inside and the insole at the bottom
      const ring = (u: number, y: number, d: number) => {
        const f = TAU * u, k = sa(y);
        return new Vector3((a0 * k - d) * Math.cos(f), y, sz(y) + (b0 * k - d) * Math.sin(f));
      };
      const ns = Math.max(8, Math.round((top - y0) / (0.02 * s)));
      const th = 0.004 * s, sole0 = y0 + 0.012 * s;
      add(leder, grid(40, ns, (u, v) => at(ring(u, y0 + (top - y0) * v, 0)), (q) => new Vector3(q.x, 0, q.z - zc0)));
      add(leder, grid(40, 1, (u, v) => at(ring(u, top, th * v)), () => new Vector3(0, 1, 0)));
      add(sohle, grid(40, ns, (u, v) => at(ring(u, sole0 + (top - sole0) * v, th)), (q) => new Vector3(-q.x, 0, zc0 - q.z)));
      add(sohle, grid(40, 3, (u, v) => {
        const r = ring(u, sole0, th);
        return at(new Vector3(r.x * (1 - v), sole0, zc0 + (r.z - zc0) * (1 - v)));
      }, () => new Vector3(0, 1, 0)));

      // Sole: the outline of upper and shaft, widened by the welt, then the heel block under the back
      const n = 40, right: Vector2[] = [];
      for (let i = 0; i <= n; i++) {
        const q = (1 - Math.cos((Math.PI * i) / n)) / 2, z = zt(q), dz = z - zc0;
        const shaftW = Math.abs(dz) < b0 ? a0 * Math.sqrt(1 - (dz / b0) ** 2) : 0;
        right.push(new Vector2(Math.max(fw(q), shaftW), z));
      }
      const out: Vector2[] = [];
      const ring2 = [...right.map((v, i) => new Vector2(xo(tz(v.y)) + v.x, v.y)), ...right.slice(1, -1).reverse().map((v) => new Vector2(xo(tz(v.y)) - v.x, v.y))];
      for (let i = 0; i < ring2.length; i++) {
        const a = ring2[(i - 1 + ring2.length) % ring2.length], b = ring2[(i + 1) % ring2.length];
        const d = new Vector2(b.y - a.y, a.x - b.x).normalize().multiplyScalar(welt);
        out.push(ring2[i].clone().sub(d));
      }
      // Orientation of the outline is fixed: the offset must point away from the centre line
      const c0 = out[Math.floor(n / 2)];
      if (c0.x < ring2[Math.floor(n / 2)].x) for (let i = 0; i < out.length; i++) out[i] = ring2[i].clone().multiplyScalar(2).sub(out[i]);
      const slab = (pts: Vector2[], depth: number, yb: number) => {
        const g: BufferGeometry = new ExtrudeGeometry(new Shape(pts.map((v) => new Vector2(v.x, -v.y))), { depth, bevelEnabled: false, curveSegments: 1 });
        g.rotateX(-Math.PI / 2).translate(0, yb, 0);
        const pos = g.getAttribute("position"), v = new Vector3();
        for (let i = 0; i < pos.count; i++) { at(v.fromBufferAttribute(pos, i)); pos.setXYZ(i, v.x, v.y, v.z); }
        g.computeVertexNormals();
        return g;
      };
      add(sohle, slab(out, st, hl));
      if (hl > 0.001) {
        const zh = zt(tH), back = out.filter((v) => v.y < zh);
        add(sohle, slab(back, hl, 0));
      }

      // Laces: thin strips lying on the instep and on the front of the shaft
      if (p.laces) {
        const lw = 0.0045 * s, off = 0.0015 * s;
        for (let q = 0.46; q <= 0.57; q += 0.045) {
          const w = fw(q), h = fh(q);
          add(senkel, grid(10, 1, (u, v) => {
            const f = Math.PI / 2 + (u - 0.5) * 1.1, c = Math.cos(f), sn = Math.sin(f);
            return at(new Vector3(xo(q) + w * Math.sign(c) * Math.abs(c) ** 0.7, y0 + h * sn ** 0.8 + off, zt(q) + (v - 0.5) * lw));
          }, () => new Vector3(0, 1, 0)));
        }
        for (let y = y0 + 0.1 * s; y < top - 0.015 * s; y += 0.02 * s) {
          add(senkel, grid(10, 1, (u, v) => {
            const yy = y + (v - 0.5) * lw;
            return at(ring((0.25 + (u - 0.5) * 0.17), yy, -off));
          }, (q) => new Vector3(0, 0, 1)));
        }
      }
    };

    const gap = W / 2 + welt + 0.012 * s;
    if (p.pair === "single") boot(1, new Matrix4());
    else {
      // Splayed: each boot turns about its heel, toes outwards, and the left one stands back
      const turn = p.pair === "splayed" ? (12 * Math.PI) / 180 : 0, back = p.pair === "splayed" ? 0.04 : 0;
      for (const side of [-1, 1]) {
        const m = new Matrix4().makeTranslation(side * gap, 0, -L / 2 + back / 2 - (side < 0 ? back : 0))
          .multiply(new Matrix4().makeRotationY(side * turn)).multiply(new Matrix4().makeTranslation(0, 0, L / 2));
        boot(side, m);
      }
    }
    return t.group();
  },
});
