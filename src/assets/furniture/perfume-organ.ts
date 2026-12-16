import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Matrix4, Shape, Vector3, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const perfumeOrgan = defineAsset({
  id: "perfume-organ", category: "furniture",
  title: { de: "Duftorgel", en: "Perfume organ" },
  description: {
    de: "Die Duftorgel eines Parfümeurs für Parfümerie, Labor und Duftmanufaktur: ein gerader oder halbrund geschwungener Schreibtisch, hinter dessen Arbeitsfläche Stufen wie Ränge im Theater aufsteigen, dicht besetzt mit kleinen Flakons aus braunem und hellem Glas mit Messingkappen; auf Wunsch eine Messingwaage und ein Becher mit Riechstreifen.",
    en: "A perfumer's organ for a perfumery, a laboratory or a fragrance workshop: a straight or curved desk with tiers rising behind its work top like the rows of a theatre, packed with small bottles of brown and pale glass with brass caps; a brass balance and a cup of paper blotters if you like.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 1, max: 3.2, step: 0.05, default: 2.4, unit: "m",
      describe: { de: "Breite über alles, von einem Ende der Rückwand zum anderen: 1,2 m eine kleine Orgel für eine Duftbar, 2,4 m üblich, 3,2 m die große Orgel eines Parfümhauses; ein starker Bogen legt sich nie enger als 0,5 m um den Stuhl, dann wird die Orgel breiter.", en: "Overall width, from one end of the back board to the other: 1.2 m a small organ for a scent bar, 2.4 m usual, 3.2 m the big organ of a perfume house; a strong curve never bends tighter than 0.5 m round the chair, and the organ then grows wider." } },
    curve: { type: "number", label: { de: "Bogen", en: "Curve" }, min: 0, max: 180, step: 5, default: 120, unit: "°",
      describe: { de: "Wie weit sich der Tisch um den Parfümeur herum biegt: 0° gerade, 120° ein weiter Bogen, 180° ein Halbkreis, in dessen Mitte er sitzt.", en: "How far the desk bends round the perfumer: 0° straight, 120° a wide arc, 180° a half circle with the perfumer sitting in its middle." } },
    tiers: { type: "number", label: { de: "Stufen", en: "Tiers" }, min: 2, max: 5, step: 1, default: 4,
      describe: { de: "Zahl der Stufen mit Flakons hinter der Arbeitsfläche: 2 für eine niedrige Orgel, 4 üblich, 5 für eine hohe Wand aus Düften.", en: "Number of tiers of bottles behind the work top: 2 for a low organ, 4 usual, 5 for a tall wall of scents." } },
    depth: { type: "number", label: { de: "Arbeitsfläche", en: "Work top" }, min: 0.3, max: 0.6, step: 0.05, default: 0.45, unit: "m",
      describe: { de: "Tiefe der freien Arbeitsfläche vor der untersten Stufe: 0,3 m knapp, 0,45 m üblich, 0,6 m Platz für Waage, Becher und Notizbuch.", en: "Depth of the free work top in front of the lowest tier: 0.3 m tight, 0.45 m usual, 0.6 m room for a balance, a cup and a notebook." } },
    balance: { type: "boolean", label: { de: "Waage", en: "Balance" }, default: true,
      describe: { de: "Eine kleine Balkenwaage aus Messing mit zwei Schalen links auf der Arbeitsfläche.", en: "A small brass beam balance with two pans on the left of the work top." } },
    blotters: { type: "boolean", label: { de: "Riechstreifen", en: "Blotters" }, default: true,
      describe: { de: "Ein Messingbecher mit einem Fächer aus weißen Riechstreifen rechts auf der Arbeitsfläche, und drei Streifen, die daneben liegen.", en: "A brass cup holding a fan of white paper blotters on the right of the work top, with three strips lying beside it." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a3a24",
      describe: { de: "Farbe des Holzes: Nussbaum #5a3a24, Mahagoni #6e3424, helle Eiche #a98a62, schwarz lackiert #2a2624.", en: "Colour of the wood: walnut #5a3a24, mahogany #6e3424, light oak #a98a62, black lacquer #2a2624." } },
    glass: { type: "color", label: { de: "Glas", en: "Glass" }, default: "#8a5426",
      describe: { de: "Farbe der dunklen Flakons, etwa jeder dritte ist hell: Braunglas #8a5426, Blauglas #2e4a78, Grünglas #3e5a34.", en: "Colour of the dark bottles, about every third one is pale: amber #8a5426, cobalt blue #2e4a78, green #3e5a34." } },
  },
  presets: {
    grasse: { label: { de: "Grasse", en: "Grasse" }, values: { width: 3.2, curve: 180, tiers: 5, depth: 0.5, wood: "#6e3424" } },
    atelier: { label: { de: "Atelier", en: "Studio" }, values: { width: 1.4, curve: 0, tiers: 3, balance: false, wood: "#a98a62", glass: "#2e4a78" } },
    "scent-bar": { label: { de: "Duftbar", en: "Scent bar" }, values: { width: 1.2, curve: 60, tiers: 2, depth: 0.35, balance: false, wood: "#2a2624" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 45000, drawCalls: 5 },
  build(p, seed) {
    const holz = material("wood", p.wood, 1, 300), messing = material("metal", "#b8963e");
    const dunkel = material("plastic", p.glass, 1, 1200), hell = material("plastic", "#cfd6c4", 1, 1200), papier = material("paint", "#f2eee2", 1, 700);
    const t = new Parts();
    const H = 0.76, tt = 0.035, top = H - tt, rise = 0.11, tread = 0.085, n = p.tiers, depth = p.depth;
    const back = depth + n * tread, boardT = 0.02, crest = H + n * rise + 0.16;
    // `width` spans the back board; the front edge of the work top is an arc of `curve` degrees through x = 0, z = 0, its centre in front (+z);
    // s runs along that edge, d backwards away from the centre. Straight below half a degree.
    const A = (p.curve * Math.PI) / 180, bent = A > 0.009, Rc = bent ? Math.max(0.5, p.width / 2 / Math.sin(A / 2) - back - boardT) : 0;
    const L = bent ? Rc * A : p.width, segs = Math.max(2, Math.ceil(p.curve / 5));
    const at = (s: number, d: number) => bent ? new Vector3(Math.sin(s / Rc) * (Rc + d), 0, Rc - Math.cos(s / Rc) * (Rc + d)) : new Vector3(s, 0, -d);
    // A frame at s: local x points backwards (away from the centre), local z along the edge, local y up
    const frame = (s: number, d: number, y: number) => {
      const f = bent ? s / Rc : 0, u = new Vector3(Math.sin(f), 0, -Math.cos(f)), w = new Vector3(Math.cos(f), 0, Math.sin(f));
      const o = at(s, d);
      return new Matrix4().makeBasis(u, new Vector3(0, 1, 0), w).setPosition(o.x, y, o.z);
    };
    // Centre the footprint on the origin
    let z0 = Infinity, z1 = -Infinity;
    for (let i = 0; i <= segs; i++) for (const d of [-0.02, back + boardT + 0.015]) { const q = at(-L / 2 + (L * i) / segs, d); z0 = Math.min(z0, q.z); z1 = Math.max(z1, q.z); }
    const zc = (z0 + z1) / 2, put = (g: BufferGeometry) => g.translate(0, 0, -zc);
    // A curved slab between d0 and d1 (backwards), y0 and y1, over the edge from s0 to s1
    const slab = (d0: number, d1: number, y0: number, y1: number, s0 = -L / 2, s1 = L / 2) => {
      const sh = new Shape(), m = Math.max(1, Math.round((segs * (s1 - s0)) / L));
      for (let i = 0; i <= m; i++) { const q = at(s0 + ((s1 - s0) * i) / m, d0); i ? sh.lineTo(q.x, -q.z) : sh.moveTo(q.x, -q.z); }
      for (let i = m; i >= 0; i--) { const q = at(s0 + ((s1 - s0) * i) / m, d1); sh.lineTo(q.x, -q.z); }
      return put(new ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y0, 0));
    };
    // Desk: the work top over two end panels, a back panel and a shallow apron under the front edge
    t.add(holz, slab(-0.02, back + boardT + 0.015, top, H, -L / 2 - 0.02, L / 2 + 0.02));
    for (const e of [-1, 1]) t.add(holz, put(rounded(back + boardT - 0.04, top, 0.025, 0.003, (back + boardT) / 2 + 0.01, top / 2, 0, 2).applyMatrix4(frame(e * (L / 2 - 0.0125), 0, 0))));
    t.add(holz, slab(back + boardT - 0.02, back + boardT, 0, top, -L / 2 + 0.025, L / 2 - 0.025));
    t.add(holz, slab(0.01, 0.03, top - 0.08, top, -L / 2 + 0.025, L / 2 - 0.025));
    // Tiers rising like steps behind the work top, a back board above them and cheeks at both ends
    for (let k = 0; k < n; k++) t.add(holz, slab(depth + k * tread, back, H + k * rise, H + (k + 1) * rise));
    t.add(holz, slab(back, back + boardT, H, crest));
    const cheek = new Shape();
    cheek.moveTo(depth - 0.01, H);
    for (let k = 0; k < n; k++) { cheek.lineTo(depth + k * tread - 0.01, H + (k + 1) * rise + 0.03); cheek.lineTo(depth + (k + 1) * tread - 0.01, H + (k + 1) * rise + 0.03); }
    cheek.lineTo(back + boardT, crest);
    cheek.lineTo(back + boardT, H);
    for (const e of [-1, 1]) {
      const g = new ExtrudeGeometry(cheek, { depth: 0.022, bevelEnabled: false }).translate(0, 0, e > 0 ? 0 : -0.022);
      t.add(holz, put(g.applyMatrix4(frame(e * (L / 2 + 0.002), 0, 0))));
    }
    // Bottles on every tier from their own random stream: a body, a shoulder, a neck and a brass cap; one in three pale
    const r = rng(seed + 1);
    for (let k = 0; k < n; k++) {
      const d = depth + k * tread + tread / 2, len = bent ? (L * (Rc + d)) / Rc : L, y = H + (k + 1) * rise;
      let s = -len / 2 + 0.03;
      for (;;) {
        const rb = 0.016 + r() * 0.008, h = 0.06 + r() * 0.05 + (k === n - 1 ? 0.02 : 0), pale = r() < 0.33;
        if (s + 2 * rb > len / 2 - 0.03) break;
        const sc = bent ? ((s + rb) * Rc) / (Rc + d) : s + rb, m = frame(sc, d, y), rn = rb * 0.42;
        t.add(pale ? hell : dunkel, put(turned([[rb, 0], [rb, h * 0.7], [rb * 0.55, h * 0.84], [rn, h * 0.86], [rn, h * 0.9]], 6, (r() - 0.5) * 0.02).applyMatrix4(m)));
        t.add(messing, put(turned([[rn * 1.3, h * 0.88], [rn * 1.3, h], [0.0001, h]], 6).applyMatrix4(m)));
        s += 2 * rb + 0.01 + r() * 0.012;
      }
    }
    if (p.balance) {
      // A beam balance on a block: a post, a beam along the edge and two pans hanging from it on rods
      const m = frame(-L * 0.28, depth * 0.5, H);
      t.add(holz, put(rounded(0.09, 0.025, 0.2, 0.004, 0, 0.0125, 0, 2).applyMatrix4(m)));
      t.add(messing, put(new CylinderGeometry(0.005, 0.007, 0.2, 8).translate(0, 0.125, 0).applyMatrix4(m)));
      t.add(messing, put(rounded(0.008, 0.008, 0.24, 0.002, 0, 0.225, 0, 1).applyMatrix4(m)));
      for (const e of [-1, 1]) {
        t.add(messing, put(new CylinderGeometry(0.0015, 0.0015, 0.17, 4).translate(0, 0.14, e * 0.115).applyMatrix4(m)));
        t.add(messing, put(turned([[0.0001, 0.04], [0.045, 0.04], [0.05, 0.054], [0.0001, 0.05]], 16, 0, 0, e * 0.115).applyMatrix4(m)));
      }
    }
    if (p.blotters) {
      // A brass cup with a fan of paper blotters and three strips lying beside it
      const m = frame(L * 0.28, depth * 0.55, H), q = rng(seed + 2);
      t.add(messing, put(turned([[0.0001, 0], [0.028, 0], [0.03, 0.08], [0.026, 0.08], [0.0001, 0.07]], 16).applyMatrix4(m)));
      for (let i = 0; i < 7; i++) {
        const a = (i - 3) * 0.09 + (q() - 0.5) * 0.04, tilt = (q() - 0.5) * 0.12;
        t.add(papier, put(rounded(0.0008, 0.15, 0.007, 0.0002, 0, 0.075, 0, 1).rotateZ(tilt).rotateX(a).translate(0, 0.02, 0).applyMatrix4(m)));
      }
      for (let i = 0; i < 3; i++) t.add(papier, put(new BoxGeometry(0.15, 0.0008, 0.007).rotateY(0.3 + i * 0.25 + (q() - 0.5) * 0.1).translate(-0.02 - i * 0.012, 0.0004, -0.11 - i * 0.02).applyMatrix4(m)));
    }
    return t.group();
  },
});
