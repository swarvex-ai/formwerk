import { ExtrudeGeometry, Shape, SphereGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid } from "../shapes";

export const laundryBasket = defineAsset({
  id: "laundry-basket", category: "props",
  title: { de: "Wäschekorb", en: "Laundry basket" },
  description: {
    de: "Ein Wäschekorb aus Kunststoff für Bad, Waschküche und Waschsalon: eine Wanne zwischen Oval und abgerundetem Rechteck, nach unten etwas schmaler, mit Reihen von Schlitzen in den Längsseiten, einem Griffloch unter dem Rand an jedem Ende und einem umlaufenden Rand; darin ein Haufen Wäsche mit ein paar Stücken in einer zweiten Farbe obenauf.",
    en: "A plastic laundry basket for the bathroom, utility room and laundromat: a tub between an oval and a rounded rectangle, a little narrower at the bottom, with rows of slots in the long sides, a hand hole below the rim at each end and a lip all round; inside, a heap of laundry with a few pieces in a second colour on top.",
  },
  params: {
    width: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.4, max: 0.7, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Länge von Griff zu Griff: 0,45 m ein kleiner Korb, 0,6 m ein üblicher Wäschekorb, 0,7 m ein großer.", en: "Length from handle to handle: 0.45 m a small basket, 0.6 m a usual laundry basket, 0.7 m a large one." } },
    depth: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.3, max: 0.5, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Breite von Längsseite zu Längsseite: 0,32 m schmal, 0,42 m üblich, 0,5 m breit.", en: "Width from long side to long side: 0.32 m narrow, 0.42 m usual, 0.5 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.2, max: 0.4, step: 0.01, default: 0.27, unit: "m",
      describe: { de: "Höhe bis zum Rand: 0,22 m eine flache Wanne, 0,27 m üblich, 0,38 m ein hoher Korb.", en: "Height to the rim: 0.22 m a shallow tub, 0.27 m usual, 0.38 m a tall basket." } },
    taper: { type: "number", label: { de: "Verjüngung", en: "Taper" }, min: 0, max: 0.2, step: 0.01, default: 0.1,
      describe: { de: "Um wie viel der Boden kleiner als der Rand ist, als Anteil: 0 gerade Wände, 0,1 üblich, 0,2 deutlich schräg, damit sich Körbe stapeln lassen.", en: "How much smaller the bottom is than the rim, as a fraction: 0 straight walls, 0.1 usual, 0.2 clearly sloped so baskets nest." } },
    corners: { type: "number", label: { de: "Ecken", en: "Corners" }, min: 2, max: 5, step: 0.1, default: 3.5,
      describe: { de: "Form des Grundrisses: 2 ein Oval, 3,5 ein Rechteck mit weich gerundeten Ecken, 5 fast eckig.", en: "Shape of the plan: 2 an oval, 3.5 a rectangle with softly rounded corners, 5 almost square-cornered." } },
    rows: { type: "integer", label: { de: "Schlitzreihen", en: "Slot rows" }, min: 0, max: 4, default: 3,
      describe: { de: "Reihen von Schlitzen in den Längsseiten: 0 eine geschlossene Wanne, 3 üblich, 4 ein luftiger Korb.", en: "Rows of slots in the long sides: 0 a closed tub, 3 usual, 4 an airy basket." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.01, default: 0.6,
      describe: { de: "Wie voll der Korb mit Wäsche ist: 0 leer, 0,6 gut gefüllt, 1 ein Haufen über den Rand hinaus.", en: "How full the basket is with laundry: 0 empty, 0.6 well filled, 1 a heap above the rim." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#4f8fc9",
      describe: { de: "Farbe des Kunststoffs: Blau #4f8fc9, Weiß #e6e8e8, Grau #8a8f94, Rosa #d98aa6.", en: "Colour of the plastic: blue #4f8fc9, white #e6e8e8, grey #8a8f94, pink #d98aa6." } },
    laundry: { type: "color", label: { de: "Wäsche", en: "Laundry" }, default: "#e4ded2",
      describe: { de: "Farbe des Wäschehaufens: #e4ded2 helle Bettwäsche, #6d7f99 Jeans.", en: "Colour of the heap of laundry: #e4ded2 light bed linen, #6d7f99 denim." } },
    laundry2: { type: "color", label: { de: "Wäsche 2", en: "Laundry 2" }, default: "#c0504d",
      describe: { de: "Farbe der Stücke obenauf: #c0504d ein rotes Hemd, #e2c45a gelbe Handtücher.", en: "Colour of the pieces on top: #c0504d a red shirt, #e2c45a yellow towels." } },
  },
  presets: {
    full: { label: { de: "Voll", en: "Full" }, values: { fill: 0.85 } },
    empty: { label: { de: "Leer", en: "Empty" }, values: { fill: 0, colour: "#e6e8e8" } },
    "oval-tub": { label: { de: "Ovale Wanne", en: "Oval tub" }, values: { width: 0.55, height: 0.24, taper: 0.05, corners: 2, rows: 0, fill: 0.4, colour: "#d98aa6" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 18000, drawCalls: 3 },
  build(p, seed) {
    const A = p.width / 2, B = p.depth / 2, h = p.height, th = 0.004, floorT = 0.006;
    const s = (y: number) => 1 - p.taper * (1 - y / h);
    const e = 2 / p.corners;
    const sp = (c: number) => Math.sign(c) * Math.pow(Math.abs(c), e);
    // The plan is a superellipse; u runs once round it by arc length, from +x (one handle) through +z. Positions are
    // interpolated between dense samples: near the axes the angle changes slowly along the straight sides
    const N = 512, cx: number[] = [], cz: number[] = [], len: number[] = [0];
    for (let i = 0; i <= N; i++) {
      const a = (2 * Math.PI * i) / N;
      cx.push(sp(Math.cos(a))); cz.push(sp(Math.sin(a)));
      if (i) len.push(len[i - 1] + Math.hypot(A * (cx[i] - cx[i - 1]), B * (cz[i] - cz[i - 1])));
    }
    const perim = len[N];
    // A point of the wall at u and height y, d inwards from the outer face (negative: outside it)
    const P = (u: number, y: number, d: number) => {
      const L = (((u % 1) + 1) % 1) * perim;
      let lo = 0, hi = N;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (len[m] <= L) lo = m; else hi = m; }
      const f = (L - len[lo]) / Math.max(1e-9, len[hi] - len[lo]), k = s(y);
      return new Vector3((A * k - d) * (cx[lo] + f * (cx[hi] - cx[lo])), y, (B * k - d) * (cz[lo] + f * (cz[hi] - cz[lo])));
    };
    const raus = (q: Vector3) => new Vector3(q.x / (A * A), 0, q.z / (B * B));
    const plastik = material("plastic", p.colour, 1, 300);
    const t = new Parts();

    // One closed piece of wall between u0..u1 and y0..y1: outer and inner face, top, bottom and both cut sides
    const piece = (u0: number, u1: number, y0: number, y1: number) => {
      if (u1 - u0 < 1e-6 || y1 - y0 < 1e-6) return;
      const nu = Math.max(1, Math.ceil((u1 - u0) * 160)), ring = u1 - u0 > 0.999;
      const U = (u: number) => u0 + (u1 - u0) * u, Y = (v: number) => y0 + (y1 - y0) * v;
      t.add(plastik, grid(nu, 1, (u, v) => P(U(u), Y(v), 0), raus));
      t.add(plastik, grid(nu, 1, (u, v) => P(U(u), Y(v), th), (q) => raus(q).negate()));
      t.add(plastik, grid(nu, 1, (u, v) => P(U(u), y1, th * v), () => new Vector3(0, 1, 0)));
      t.add(plastik, grid(nu, 1, (u, v) => P(U(u), y0, th * v), () => new Vector3(0, -1, 0)));
      if (ring) return;
      for (const [uu, sg] of [[u0, -1], [u1, 1]] as const) {
        const tan = P(uu + 0.001, (y0 + y1) / 2, 0).sub(P(uu - 0.001, (y0 + y1) / 2, 0)).multiplyScalar(sg);
        t.add(plastik, grid(1, 1, (u, v) => P(uu, Y(v), th * u), () => tan));
      }
    };

    // Floor plate inside the wall
    const sh = new Shape(), k0 = s(0);
    for (let i = 0; i < 96; i++) {
      const a = (2 * Math.PI * i) / 96, x = (A * k0 - th) * sp(Math.cos(a)), z = (B * k0 - th) * sp(Math.sin(a));
      if (i === 0) sh.moveTo(x, z); else sh.lineTo(x, z);
    }
    t.add(plastik, new ExtrudeGeometry(sh, { depth: floorT, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, floorT, 0));

    // Wall: a band at the foot, the ends solid with a hand hole below the rim, the long sides with rows of slots
    const b0 = 0.045, t0 = 0.05, bar = 0.012;
    const hl = Math.min(0.12, 0.7 * B), z = (hl / 2 + 0.035) / perim;
    const hy1 = h - 0.025, hy0 = hy1 - 0.035, hu = hl / 2 / perim;
    piece(0, 1, 0, b0);
    for (const c of [0, 0.5]) {
      piece(c - z, c + z, b0, hy0);
      piece(c - z, c + z, hy1, h);
      piece(c - z, c - hu, hy0, hy1);
      piece(c + hu, c + z, hy0, hy1);
    }
    const ym0 = b0, ym1 = h - t0;
    for (const c of [z, 0.5 + z]) {
      const L = 0.5 - 2 * z;
      piece(c, c + L, ym1, h);
      if (p.rows === 0) { piece(c, c + L, ym0, ym1); continue; }
      const k = Math.max(2, Math.round((L * perim) / 0.05)), pw = (L / k) * 0.45;
      const rowH = (ym1 - ym0 - (p.rows - 1) * bar) / p.rows;
      for (let r = 0; r < p.rows; r++) {
        const y0 = ym0 + r * (rowH + bar);
        if (r > 0) piece(c, c + L, y0 - bar, y0);
        for (let j = 0; j <= k; j++) piece(c + (j * L) / k - (j ? pw / 2 : 0), c + (j * L) / k + (j < k ? pw / 2 : 0), y0, y0 + rowH);
      }
    }
    // The lip round the rim, wider over the hand holes
    const lipT = 0.008;
    const lip = (u: number) => {
      const w = (x: number) => Math.max(0, 1 - Math.abs(x) / z);
      const du = ((u % 0.5) + 0.5) % 0.5;
      return 0.01 + 0.012 * Math.max(w(du), w(du - 0.5));
    };
    t.add(plastik, grid(160, 1, (u, v) => P(u, h, -lip(u) * v), () => new Vector3(0, 1, 0)));
    t.add(plastik, grid(160, 1, (u, v) => P(u, h - lipT, -lip(u) * v), () => new Vector3(0, -1, 0)));
    t.add(plastik, grid(160, 1, (u, v) => P(u, h - lipT + lipT * v, -lip(u)), raus));

    // Laundry: a crumpled heap filling the basket to its level, and a few crumpled pieces on top
    if (p.fill >= 0.02) {
      const tuch = material("paint", p.laundry, 1, 150, { plain: true });
      const tuch2 = material("paint", p.laundry2, 1, 150, { plain: true });
      const r1 = rng(seed);
      // Folds: ridges running in random directions, each a sharp crest (0.5 − |sin|) a few centimetres apart
      const waves = Array.from({ length: 8 }, () => { const d = r1() * Math.PI, f = 18 + r1() * 26; return { fx: f * Math.cos(d), fz: f * Math.sin(d), ph: r1() * 6.3, a: 0.006 + r1() * 0.008 }; });
      const crumple = (x: number, zz: number) => waves.reduce((acc, w) => acc + w.a * (0.5 - Math.abs(Math.sin(w.fx * x + w.fz * zz + w.ph))), 0);
      const yL = floorT + p.fill * (h - floorT - 0.015), hump = 0.02 + 0.07 * p.fill, gap = th + 0.003;
      const heap = (u: number, v: number) => {
        const q = P(u, yL, gap), m = Math.min(1, v);
        const x = q.x * m, zz = q.z * m;
        return new Vector3(x, Math.max(floorT + 0.002, yL + hump * (1 - m * m) + crumple(x, zz) * Math.min(1, 4 * (1 - m) + 0.2)), zz);
      };
      t.add(tuch, grid(120, 18, (u, v) => heap(u, 1 - v), () => new Vector3(0, 1, 0)));
      // The side of the heap down to the floor, seen through the slots; its top meets the heap's edge
      t.add(tuch, grid(96, 1, (u, v) => P(u, floorT, gap).lerp(heap(u, 1), v), raus));
      const r2 = rng(seed + 1);
      for (let i = 0; i < 3; i++) {
        const u = r2(), m = 0.15 + r2() * 0.45, c = heap(u, m);
        const sx = 0.05 + r2() * 0.04, sz = 0.035 + r2() * 0.03, sy = 0.014 + r2() * 0.008;
        const g = new SphereGeometry(1, 14, 8), pos = g.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          const x = pos.getX(j), y = pos.getY(j), zz = pos.getZ(j), n = 1 + 0.18 * Math.sin(5 * x + 3 * zz + i) * Math.cos(4 * zz - 2 * x);
          pos.setXYZ(j, x * sx * n, y * sy * n, zz * sz * n);
        }
        g.computeVertexNormals();
        t.add(tuch2, g.rotateY(r2() * 6.3).translate(c.x, c.y + sy * 0.4, c.z));
      }
    }
    return t.group();
  },
});
