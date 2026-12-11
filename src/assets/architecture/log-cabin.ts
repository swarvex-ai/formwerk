import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, DoubleSide, Matrix4, PlaneGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const logCabin = defineAsset({
  id: "log-cabin", category: "architecture",
  title: { de: "Blockhütte", en: "Log cabin" },
  description: {
    de: "Eine kleine Blockhütte aus waagrecht gestapelten Rundstämmen auf einem Sockel aus Feldsteinen. An den Ecken greifen die Stämme ineinander und stehen über, die Fugen sind hell verputzt. Vorn eine Brettertür, die nach außen aufschwingt (bewegliches Teil „door“), ein Fenster mit Sprossenkreuz, ein Satteldach mit Schindeln oder Brettern und auf Wunsch ein Kamin aus Stein an der Giebelseite.",
    en: "A small log cabin of round logs stacked lying on a fieldstone footing. At the corners the logs notch over each other and stick out, the gaps between them are filled with pale chinking. At the front a board door that swings outwards (movable part \"door\"), a window with a cross of glazing bars, a gable roof of shingles or boards and optionally a stone chimney at the gable end.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 3.2, max: 7, step: 0.1, default: 4.6, unit: "m",
      describe: { de: "Länge der Vorderwand von Ecke zu Ecke (Mitte der Stämme): 3,4 m eine Trapperhütte, 4,6 m üblich, 7 m ein Jagdhaus.", en: "Length of the front wall from corner to corner (log centres): 3.4 m a trapper's hut, 4.6 m usual, 7 m a hunting lodge." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 2.8, max: 5.5, step: 0.1, default: 3.6, unit: "m",
      describe: { de: "Länge der Giebelwände von vorn nach hinten: 3 m klein, 3,6 m üblich, 5,5 m mit zwei Räumen.", en: "Length of the gable walls from front to back: 3 m small, 3.6 m usual, 5.5 m with two rooms." } },
    height: { type: "number", label: { de: "Wandhöhe", en: "Wall height" }, min: 2.2, max: 3, step: 0.05, default: 2.5, unit: "m",
      describe: { de: "Höhe der Traufe über dem Boden, Sockel eingeschlossen: 2,2 m niedrig mit kleiner Tür, 2,5 m üblich, 3 m hoch.", en: "Height of the eaves above the ground, footing included: 2.2 m low with a small door, 2.5 m usual, 3 m tall." } },
    log: { type: "number", label: { de: "Stammdicke", en: "Log diameter" }, min: 0.18, max: 0.36, step: 0.01, default: 0.26, unit: "m",
      describe: { de: "Durchmesser der Rundstämme: 0,2 m dünne Fichten, 0,26 m üblich, 0,35 m mächtige Kiefern.", en: "Diameter of the round logs: 0.2 m thin spruce, 0.26 m usual, 0.35 m mighty pines." } },
    overhang: { type: "number", label: { de: "Eckenüberstand", en: "Corner overhang" }, min: 0.15, max: 0.45, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Wie weit die Stammenden an den Ecken über die Wand hinausragen: 0,15 m knapp, 0,3 m üblich, 0,45 m lang und urig.", en: "How far the log ends stick out past the wall at the corners: 0.15 m trim, 0.3 m usual, 0.45 m long and rustic." } },
    pitch: { type: "number", label: { de: "Dachneigung", en: "Roof pitch" }, min: 25, max: 50, step: 1, default: 38, unit: "°",
      describe: { de: "Neigung der Dachflächen: 25° flach, 38° üblich, 50° steil für viel Schnee.", en: "Slope of the roof planes: 25° flat, 38° usual, 50° steep for heavy snow." } },
    roof: { type: "choice", label: { de: "Dach", en: "Roof" }, options: ["shingles", "boards"],
      labels: { shingles: { de: "Schindeln", en: "Shingles" }, boards: { de: "Bretter", en: "Boards" } }, default: "shingles",
      describe: { de: "Dachdeckung: gespaltene Holzschindeln in versetzten Reihen oder senkrechte Bretter mit Deckleisten über den Fugen.", en: "Roof covering: split wooden shingles in staggered rows, or boards running down the slope with battens over the joints." } },
    windows: { type: "choice", label: { de: "Fenster", en: "Windows" }, options: ["front", "both", "none"],
      labels: { front: { de: "Vorn", en: "Front" }, both: { de: "Vorn und Giebel", en: "Front and gable" }, none: { de: "Keine", en: "None" } }, default: "front",
      describe: { de: "Fenster vorn rechts neben der Tür, dazu eines in der rechten Giebelwand, oder keine Fenster (dann sitzt die Tür in der Mitte).", en: "A window at the front right of the door, another one in the right gable wall too, or no windows (then the door sits in the middle)." } },
    chimney: { type: "boolean", label: { de: "Kamin", en: "Chimney" }, default: true,
      describe: { de: "Ein Kamin aus Feldsteinen außen an der linken Giebelwand, der neben dem Dach bis über den First reicht.", en: "A fieldstone chimney outside the left gable wall, rising beside the roof to above the ridge." } },
    logs: { type: "color", label: { de: "Stämme", en: "Logs" }, default: "#8a6644",
      describe: { de: "Farbe der Stämme, Tür und Rahmen: #8a6644 Kiefer, #a8875e frisch geschält, #6e6458 grau verwittert.", en: "Colour of the logs, door and frames: #8a6644 pine, #a8875e freshly peeled, #6e6458 weathered grey." } },
    roofColour: { type: "color", label: { de: "Dachfarbe", en: "Roof colour" }, default: "#5e5248",
      describe: { de: "Farbe der Schindeln oder Dachbretter: #5e5248 verwittert, #8a6a4a neue Zedernschindeln, #4a4038 dunkel.", en: "Colour of the shingles or roof boards: #5e5248 weathered, #8a6a4a new cedar shingles, #4a4038 dark." } },
  },
  presets: {
    "trapper-cabin": { label: { de: "Trapperhütte", en: "Trapper's cabin" }, values: { width: 3.4, depth: 3, height: 2.25, log: 0.22, overhang: 0.4, windows: "none" } },
    "settler-cabin": { label: { de: "Siedlerhütte", en: "Settler's cabin" }, values: { width: 5.2, depth: 4, log: 0.3, pitch: 32, roof: "boards", logs: "#a8875e", roofColour: "#8a6a4a" } },
    "hunting-lodge": { label: { de: "Jagdhaus", en: "Hunting lodge" }, values: { width: 7, depth: 5.2, height: 2.9, log: 0.34, pitch: 42, windows: "both" } },
    "alpine-hut": { label: { de: "Almhütte", en: "Alpine hut" }, values: { width: 4.2, depth: 3.6, pitch: 28, overhang: 0.2, roof: "boards", chimney: false, logs: "#6e6458", roofColour: "#4a4038" } },
  },
  rig: { door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 110 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 60000, drawCalls: 6 },
  build(p, seed) {
    // The roof stays plain: its hundreds of shingles or boards would crowd the baked texture atlas and blur every pattern
    const holz = material("wood", p.logs, 0.5, 500, { grain: "part" }), dach = material("wood", p.roofColour, 1, 500, { plain: true });
    const stein = material("stone", "#8a8578", 1, 2400, { moss: 0.3 }), fuge = material("paint", "#c8bfae", 1, 1500, { plain: true });
    const glas = material("glass", "#d8e8ec");
    glas.side = DoubleSide;
    const t = new Parts();
    const W = p.width, D = p.depth, d = p.log, r = d / 2, ov = p.overhang, a = (p.pitch * Math.PI) / 180;
    // Courses: logs of one wall lie c apart; the side walls sit half a course higher, so the logs cross at the corners
    const c = 0.9 * d, hp = 0.25, y0 = hp + 0.9 * r;
    const nx = Math.max(6, Math.round((p.height - r - y0) / c) + 1), yTop = y0 + (nx - 1) * c, yE = yTop + r;
    const roofY = (z: number) => yE + (D / 2 - Math.abs(z)) * Math.tan(a);
    // Openings: the door on the front, a window right of it, a second window in the right gable wall
    const fenster = p.windows !== "none", dx = fenster ? -W / 4 : 0, dw = 0.9, wx = W / 4, ww = 0.62, ys = hp + 0.85, wh = 0.72;
    const dt = Math.min(hp + 1.95, yE - 1.4 * c);
    type Loch = { a0: number; a1: number; y0: number; y1: number; lo: number; hi: number };
    const vorn: Loch[] = [{ a0: dx - dw / 2, a1: dx + dw / 2, y0: 0, y1: dt, lo: hp, hi: Infinity }];
    if (fenster) vorn.push({ a0: wx - ww / 2, a1: wx + ww / 2, y0: ys, y1: ys + wh, lo: -Infinity, hi: Infinity });
    const seite: Loch[] = p.windows === "both" ? [{ a0: -ww / 2, a1: ww / 2, y0: ys, y1: ys + wh, lo: -Infinity, hi: Infinity }] : [];
    // One log from a to b along x or z at height y, with its pith on the axis so the cut ends show rings
    const stamm = (ax: "x" | "z", q: number, y: number, a0: number, a1: number) => {
      if (a1 - a0 < 0.06) return;
      const m = (a0 + a1) / 2, g = new CylinderGeometry(r, r, a1 - a0, 14).rotateZ(Math.PI / 2);
      if (ax === "z") g.rotateY(-Math.PI / 2);
      const pos: [number, number, number] = ax === "x" ? [m, y, q] : [q, y, m];
      t.add(holz, grained(g.translate(...pos), ax, pos));
    };
    // Chinking under a log down to the log below it in the same wall, set back inside the log line
    const fugen = (ax: "x" | "z", q: number, y: number, a0: number, a1: number) => {
      if (a1 - a0 < 0.06) return;
      const g = ax === "x" ? new BoxGeometry(a1 - a0, c, r) : new BoxGeometry(r, c, a1 - a0);
      t.add(fuge, ax === "x" ? g.translate((a0 + a1) / 2, y - c / 2, q) : g.translate(q, y - c / 2, (a0 + a1) / 2));
    };
    // A course: the log is cut where it crosses an opening; the opening's real edges are the nearest uncut logs.
    // Its chinking stays between the corners and leaves out openings that the log below was cut for.
    const reihe = (ax: "x" | "z", q: number, y: number, a0: number, a1: number, innen: number, loecher: Loch[]) => {
      let s = a0, f = Math.max(a0, -innen);
      const schnitt = (l: Loch, yy: number) => yy + r > l.y0 + 0.02 && yy - r < l.y1;
      for (const l of [...loecher].sort((u, v) => u.a0 - v.a0)) {
        if (schnitt(l, y)) { stamm(ax, q, y, s, l.a0); s = l.a1; }
        else if (y < l.y0) l.lo = Math.max(l.lo, y + r); else l.hi = Math.min(l.hi, y - r);
        if (schnitt(l, y) || schnitt(l, y - c)) { fugen(ax, q, y, f, l.a0); f = l.a1; }
      }
      stamm(ax, q, y, s, a1);
      fugen(ax, q, y, f, Math.min(a1, innen));
    };
    // Front and back walls: full courses from the footing to the eaves, crossing out at the corners
    for (let k = 0; k < nx; k++) {
      const y = y0 + k * c;
      reihe("x", D / 2, y, -W / 2 - ov, W / 2 + ov, W / 2 - r, vorn);
      reihe("x", -D / 2, y, -W / 2 - ov, W / 2 + ov, W / 2 - r, []);
    }
    // Gable walls: half a course higher; above the eaves each log ends under the roof plane
    for (let k = 0; ; k++) {
      const y = y0 + c / 2 + k * c, e = Math.min(D / 2 + ov, D / 2 - (y + r - yE) / Math.tan(a) - 0.02);
      if (e < 2 * r) break;
      reihe("z", -W / 2, y, -e, e, D / 2 - r, []);
      reihe("z", W / 2, y, -e, e, D / 2 - r, seite);
    }
    // Footing: a row of fieldstones under every wall, higher under the gable walls
    const steine = (ax: "x" | "z", q: number, a0: number, a1: number, h: number) => {
      const z = rng(seed + 2 + Math.round(q * 10) + (ax === "x" ? 0 : 50));
      for (let s = a0; s < a1 - 0.05;) {
        const l = Math.min(a1 - s, 0.3 + 0.25 * z()), hh = h * (0.92 + 0.08 * z()), b = d * (1 + 0.2 * z());
        const g = rounded(ax === "x" ? l - 0.015 : b, hh, ax === "x" ? b : l - 0.015, 0.04, 0, hh / 2, 0, 1);
        t.add(stein, ax === "x" ? g.translate(s + l / 2, 0, q) : g.translate(q, 0, s + l / 2));
        s += l;
      }
    };
    for (const s of [-1, 1]) steine("x", s * D / 2, -W / 2 - r, W / 2 + r, hp + 0.02);
    for (const s of [-1, 1]) steine("z", s * W / 2, -D / 2 + r, D / 2 - r, hp + c / 2 + 0.02);
    // Floor boards inside, level with the top of the footing
    t.add(holz, grained(new BoxGeometry(W - d, 0.04, D - d).translate(0, hp - 0.02, 0), "x"));
    // Purlins and ridge log under the roof, from gable overhang to gable overhang
    const go = 0.25, L = W + 2 * ov + 2 * go;
    for (const z of [-D / 4, 0, D / 4]) stamm("x", z, roofY(z) - r / Math.cos(a), -L / 2, L / 2);
    // Roof: a deck on each side, then shingles or boards and battens, barge boards at the gable ends, a ridge cap
    const eo = 0.4, Q = (D / 2 + eo) / Math.cos(a);
    for (const s of [-1, 1]) {
      const E = new Vector3(0, yE - eo * Math.tan(a), s * (D / 2 + eo)), N = new Vector3(0, Math.cos(a), s * Math.sin(a));
      const U = new Vector3(0, Math.sin(a), -s * Math.cos(a)), M = new Matrix4().makeBasis(new Vector3(-s, 0, 0), N, U).setPosition(E);
      const platte = (g: BufferGeometry, x: number, o: number, q: number, tilt = 0) => t.add(dach, g.rotateX(tilt).translate(x, o, q).applyMatrix4(M));
      platte(new BoxGeometry(L, 0.03, Q), 0, 0.015, Q / 2);
      if (p.roof === "shingles") {
        const z = rng(seed + 7 + s), e = 0.17, sl = 0.42, th = 0.016, n = Math.ceil((Q - 0.05) / e);
        for (let i = 0; i < n; i++) {
          const q0 = i * e, len = Math.min(sl, Q - q0 + 0.02);
          for (let x = -L / 2; x < L / 2 - 0.04;) {
            const w = Math.min(L / 2 - x, 0.12 + 0.16 * z());
            platte(new BoxGeometry(w - 0.01, th, len), x + w / 2, 0.03 + 1.6 * th, q0 + len / 2, (1.3 * th) / len);
            x += w;
          }
        }
      } else {
        const n = Math.round(L / 0.2), bw = L / n;
        for (let i = 0; i < n; i++) platte(new BoxGeometry(bw - 0.012, 0.025, Q), -L / 2 + bw * (i + 0.5), 0.0425, Q / 2);
        for (let i = 1; i < n; i++) platte(new BoxGeometry(0.06, 0.025, Q), -L / 2 + bw * i, 0.0675, Q / 2);
      }
      for (const x of [-L / 2 - 0.015, L / 2 + 0.015]) platte(new BoxGeometry(0.03, 0.2, Q + 0.02), x, -0.02, Q / 2 + 0.01);
      platte(new BoxGeometry(L + 0.06, 0.03, 0.2), 0, 0.11, Q - 0.07);
    }
    // Casings: jambs, head and sill boards through the wall fill each opening to its real edges
    const rahmen = (l: Loch, ax: "x" | "z", q: number) => {
      const y1 = Math.min(l.hi, yE), yb = Math.max(l.lo, hp), f = 0.06, tief = d + 0.02;
      const box = (w: number, h: number, m: number, y: number, g: "x" | "y") => {
        const b = ax === "x" ? new BoxGeometry(w, h, tief).translate(m, y, q) : new BoxGeometry(tief, h, w).translate(q, y, m);
        t.add(holz, grained(b, g === "y" ? "y" : ax));
      };
      for (const m of [l.a0 + f / 2, l.a1 - f / 2]) box(f, y1 - yb, m, (y1 + yb) / 2, "y");
      box(l.a1 - l.a0, y1 - l.y1, (l.a0 + l.a1) / 2, (y1 + l.y1) / 2, "x");
      if (l.lo > -Infinity && l.y0 > 0) box(l.a1 - l.a0 + 0.08, l.y0 - yb, (l.a0 + l.a1) / 2, (l.y0 + yb) / 2, "x");
      return { y1: l.y1, yb: l.y0 > 0 ? l.y0 : hp };
    };
    // Windows: a pane in the middle of the wall with a cross of glazing bars
    const scheibe = (l: Loch, ax: "x" | "z", q: number) => {
      rahmen(l, ax, q);
      const iw = l.a1 - l.a0 - 0.12, ih = l.y1 - l.y0, m = (l.a0 + l.a1) / 2, ym = (l.y0 + l.y1) / 2;
      const g = new PlaneGeometry(iw, ih);
      t.add(glas, ax === "x" ? g.translate(m, ym, q) : g.rotateY(Math.PI / 2).translate(q, ym, m));
      const b1 = ax === "x" ? new BoxGeometry(0.035, ih, 0.05).translate(m, ym, q) : new BoxGeometry(0.05, ih, 0.035).translate(q, ym, m);
      const b2 = ax === "x" ? new BoxGeometry(iw, 0.035, 0.05).translate(m, ym, q) : new BoxGeometry(0.05, 0.035, iw).translate(q, ym, m);
      t.add(holz, grained(b1, "y")); t.add(holz, grained(b2, ax));
    };
    if (fenster) scheibe(vorn[1], "x", D / 2);
    if (p.windows === "both") scheibe(seite[0], "z", W / 2);
    // Door: darker boards; it hangs on the outer face over the opening and swings outwards about its left edge
    const tl = vorn[0], { y1: dTop } = rahmen(tl, "x", D / 2), zf = D / 2 + r + 0.003, x0 = tl.a0 - 0.03, x1 = tl.a1 + 0.03;
    const tuer = t.moving("door", x0, 0, zf + 0.04), brett = material("wood", "#" + new Color(p.logs).multiplyScalar(0.72).getHexString(), 0.5, 500, { grain: "part" });
    const nb = 5, bw = (x1 - x0) / nb;
    for (let i = 0; i < nb; i++) tuer.add(brett, grained(new BoxGeometry(bw - 0.008, dTop + 0.03 - hp, 0.035).translate(x0 + bw * (i + 0.5), (dTop + 0.03 + hp) / 2, zf + 0.0175), "y"));
    for (const y of [hp + 0.3, dTop - 0.3]) tuer.add(brett, grained(new BoxGeometry(x1 - x0 - 0.1, 0.12, 0.03).translate((x0 + x1) / 2, y, zf + 0.05), "x"));
    tuer.add(brett, grained(new CylinderGeometry(0.02, 0.025, 0.07, 10).rotateX(Math.PI / 2).translate(x1 - 0.12, hp + 1.0, zf + 0.07), "z"));
    // Chimney: fieldstone courses outside the left gable wall, a wide stack up to the eaves, then a flue past the ridge
    if (p.chimney) {
      const z = rng(seed + 11), xi = -W / 2 - r + 0.02, top = roofY(0) + 0.7, flueX = -L / 2 - 0.05;
      for (let y = 0, i = 0; y < top - 0.05; i++) {
        const h = Math.min(0.2 + 0.06 * z(), top - y), unten = y < yE - 0.3;
        const xa = unten ? Math.min(xi - 1.0, flueX - 0.65) : flueX - 0.55, xb = unten ? xi : flueX, zw = unten ? 0.95 : 0.6;
        const k2 = i % 2 === 0 ? 2 : 3;
        for (let j = 0; j < k2; j++) {
          const z0 = -zw / 2 + (zw * j) / k2, z1 = -zw / 2 + (zw * (j + 1)) / k2, ein = 0.01 * z();
          t.add(stein, rounded(xb - xa - ein, h, z1 - z0 - 0.012, 0.035, (xa + xb) / 2, y + h / 2, (z0 + z1) / 2, 1));
        }
        y += h;
      }
    }
    return t.group();
  },
});
