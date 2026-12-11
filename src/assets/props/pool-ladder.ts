import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

type P2 = [number, number];

/** Points of a bend about the centre c (z, y) with radius r from angle a0 to a1 (radians), about every 15°. */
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

export const poolLadder = defineAsset({
  id: "pool-ladder", category: "props",
  title: { de: "Beckenleiter", en: "Pool ladder" },
  description: {
    de: "Eine Einstiegsleiter aus Edelstahl für das Schwimmbecken: zwei gebogene Handläufe, die vom Beckenboden über den Beckenrand reichen und auf dem Beckenumgang verankert sind, dazwischen Stufen aus Edelstahl oder Kunststoff und Gummipuffer zur Beckenwand. Der Ursprung liegt auf dem Beckenboden, die Beckenwand liegt hinten.",
    en: "A stainless steel pool ladder: two bent hand rails that rise from the pool floor over the edge of the pool and are anchored on the deck, with steel or plastic treads between them and rubber bumpers against the pool wall. The origin is on the pool floor, the pool wall is at the back.",
  },
  params: {
    depth: { type: "number", label: { de: "Beckentiefe", en: "Pool depth" }, min: 0.9, max: 1.6, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Höhe des Beckenrands über dem Beckenboden an der Leiter: 0,9 m im Nichtschwimmerbecken, 1,2 m in einem Gartenpool, 1,6 m am tiefen Ende.", en: "Height of the deck above the pool floor at the ladder: 0.9 m in a learner pool, 1.2 m in a garden pool, 1.6 m at the deep end." } },
    rise: { type: "number", label: { de: "Griffhöhe", en: "Rail height" }, min: 0.5, max: 0.9, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Wie hoch die Handläufe über den Beckenrand reichen: 0,5 m niedrig, 0,75 m üblich, 0,9 m hoch.", en: "How high the hand rails reach above the deck: 0.5 m low, 0.75 m usual, 0.9 m tall." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.45, max: 0.65, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Abstand der beiden Handläufe: 0,45 m schmal, 0,55 m üblich, 0,65 m breit.", en: "Distance between the two hand rails: 0.45 m narrow, 0.55 m usual, 0.65 m wide." } },
    steps: { type: "number", label: { de: "Stufen", en: "Steps" }, min: 2, max: 5, step: 1, default: 3,
      describe: { de: "Anzahl der Stufen unter dem Beckenrand: 2 in flachem Wasser, 3 üblich, 5 am tiefen Ende.", en: "Number of treads below the deck: 2 in shallow water, 3 usual, 5 at the deep end." } },
    reach: { type: "number", label: { de: "Ausladung", en: "Reach" }, min: 0.3, max: 0.7, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Wie weit die Handläufe über den Beckenumgang nach hinten reichen, bis zu ihren Ankern: 0,3 m kurz, 0,45 m üblich, 0,7 m weit.", en: "How far back over the deck the hand rails reach to their anchors: 0.3 m short, 0.45 m usual, 0.7 m long." } },
    treads: { type: "choice", label: { de: "Stufen aus", en: "Treads" }, options: ["steel", "plastic"],
      labels: { steel: { de: "Edelstahl", en: "Stainless steel" }, plastic: { de: "Kunststoff", en: "Plastic" } }, default: "steel",
      describe: { de: "Woraus die Stufen sind: Edelstahl wie die Handläufe oder farbiger, rutschfester Kunststoff.", en: "What the treads are made of: stainless steel like the rails, or coloured non-slip plastic." } },
    colour: { type: "color", label: { de: "Stufenfarbe", en: "Tread colour" }, default: "#e6e2d6",
      describe: { de: "Farbe der Kunststoffstufen: Weiß #e6e2d6, Grau #8a8f94, Blau #3a7fb8.", en: "Colour of the plastic treads: white #e6e2d6, grey #8a8f94, blue #3a7fb8." } },
    bumpers: { type: "boolean", label: { de: "Wandpuffer", en: "Wall bumpers" }, default: true,
      describe: { de: "Gummipuffer an beiden Handläufen, die die Leiter gegen die Beckenwand abstützen.", en: "Rubber bumpers on both rails that rest the ladder against the pool wall." } },
  },
  presets: {
    "garden-pool": { label: { de: "Gartenpool", en: "Garden pool" }, values: { depth: 1.2, treads: "plastic" } },
    "public-pool": { label: { de: "Hallenbad", en: "Public pool" }, values: { depth: 1.35, width: 0.6, steps: 4, reach: 0.55 } },
    "deep-end": { label: { de: "Tiefes Ende", en: "Deep end" }, values: { depth: 1.6, steps: 5, rise: 0.85 } },
    "learner-pool": { label: { de: "Nichtschwimmerbecken", en: "Learner pool" }, values: { depth: 0.9, steps: 2, width: 0.5, rise: 0.6, treads: "plastic", colour: "#3a7fb8" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 4000, drawCalls: 3 },
  build(p) {
    const edelstahl = material("metal", "#c9cdd2", 1);
    const gummi = material("plastic", "#2a2b2c", 1);
    const stufe = p.treads === "plastic" ? material("plastic", p.colour, 1) : edelstahl;
    const t = new Parts();
    const D = p.depth, h = D + p.rise, xr = p.width / 2, rr = 0.022, R = 0.12, zb = -p.reach;
    // The pool wall is at z = -0.1; each rail rises at z = 0, bends back over the deck and down to its anchor at z = -reach
    const pfad: P2[] = [[0, 0.03], ...bend([-R, h - R], R, 0, Math.PI / 2), ...bend([zb + R, h - R], R, Math.PI / 2, Math.PI), [zb, D]];
    for (const s of [-1, 1]) {
      t.add(edelstahl, tube(pfad, rr, s * xr));
      // Rubber foot on the pool floor and a round anchor plate on the deck
      t.add(gummi, turned([[0, 0], [rr + 0.012, 0], [rr + 0.012, 0.05], [0, 0.05]], 14, s * xr, 0, 0));
      t.add(edelstahl, turned([[0, 0], [rr + 0.03, 0], [rr + 0.03, 0.006], [rr + 0.004, 0.014], [rr, 0.03]], 14, s * xr, D, zb));
    }
    // Treads between the rails, spread evenly below the deck
    const n = Math.round(p.steps), sp = Math.min(0.3, (D - 0.15) / n);
    for (let i = 1; i <= n; i++) t.add(stufe, rounded(2 * xr, 0.035, 0.1, 0.008, 0, D - i * sp, 0.02, 2));
    if (p.bumpers) {
      const yb = D - (n - 0.5) * sp;
      for (const s of [-1, 1]) {
        t.add(edelstahl, tube([[0, yb], [-0.07, yb]], 0.01, s * xr));
        t.add(gummi, rounded(0.05, 0.05, 0.03, 0.01, s * xr, yb, -0.085, 2));
      }
    }
    return t.group();
  },
});
