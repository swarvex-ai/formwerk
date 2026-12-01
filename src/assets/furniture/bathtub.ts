import { CylinderGeometry, SphereGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

export const bathtub = defineAsset({
  id: "bathtub", category: "furniture",
  title: { de: "Badewanne", en: "Bathtub" },
  description: {
    de: "Eine frei stehende Badewanne aus Gusseisen: außen lackiert, innen weiß emailliert, mit gerolltem Rand, einem schrägen Rückenteil oder zwei schrägen Enden, auf Löwenfüßen, Kugelfüßen oder einem Sockel, mit zwei Standhähnen, Abfluss und Wasser.",
    en: "A freestanding cast-iron bathtub: painted outside, white enamel inside, with a rolled rim, one sloped back end or two sloped ends, on claw feet, ball feet or a plinth, with two pillar taps, a drain and water.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.4, max: 1.9, step: 0.01, default: 1.7, unit: "m",
      describe: { de: "Länge über den Rand: 1,4 m eine kurze Wanne, 1,7 m üblich, 1,85 m eine große Wanne für zwei.", en: "Length over the rim: 1.4 m a short tub, 1.7 m usual, 1.85 m a large tub for two." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.66, max: 0.86, step: 0.01, default: 0.76, unit: "m",
      describe: { de: "Breite über den Rand: 0,68 m schmal, 0,76 m üblich, 0,84 m breit.", en: "Width over the rim: 0.68 m narrow, 0.76 m usual, 0.84 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.55, max: 0.8, step: 0.01, default: 0.66, unit: "m",
      describe: { de: "Höhe des Rands über dem Boden, Füße eingerechnet: 0,58 m niedrig, 0,66 m üblich, 0,76 m eine tiefe Wanne.", en: "Height of the rim above the floor, feet included: 0.58 m low, 0.66 m usual, 0.76 m a deep tub." } },
    ends: { type: "choice", label: { de: "Enden", en: "Ends" }, options: ["single", "double"],
      labels: { single: { de: "ein Rückenteil", en: "single" }, double: { de: "zwei Rückenteile", en: "double" } }, default: "single",
      describe: { de: "Ein schräges Rückenteil links und die Hähne am steilen Fußende rechts, oder zwei schräge Enden und die Hähne in der Mitte der hinteren Seite.", en: "One sloped back end on the left with the taps at the steep foot end on the right, or two sloped ends with the taps in the middle of the back side." } },
    feet: { type: "choice", label: { de: "Füße", en: "Feet" }, options: ["claw", "ball", "plinth"],
      labels: { claw: { de: "Löwenfüße", en: "claw feet" }, ball: { de: "Kugelfüße", en: "ball feet" }, plinth: { de: "Sockel", en: "plinth" } }, default: "claw",
      describe: { de: "Worauf die Wanne steht: vier Löwenfüße mit Krallen um eine Kugel, vier glatte Kugelfüße oder ein lackierter Sockel bis zum Boden.", en: "What the tub stands on: four claw feet gripping a ball, four plain ball feet or a painted plinth down to the floor." } },
    taps: { type: "boolean", label: { de: "Hähne", en: "Taps" }, default: true,
      describe: { de: "Zwei Standhähne auf dem Rand, warm und kalt, mit Kreuzgriff und Auslauf in die Wanne.", en: "Two pillar taps on the rim, hot and cold, with a cross handle and a spout into the tub." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.01, default: 0.5,
      describe: { de: "Wasserstand: 0 leer, 0,5 halb voll, 1 voll bis eine Handbreit unter den Rand.", en: "Water level: 0 empty, 0.5 half full, 1 full to a hand's width below the rim." } },
    colour: { type: "color", label: { de: "Farbe außen", en: "Outside colour" }, default: "#34443c",
      describe: { de: "Lack der Außenseite und des Sockels: Flaschengrün #34443c, Weiß #ece8df, Ochsenblut #6a2a26, Schwarz #222222.", en: "Paint of the outside and the plinth: bottle green #34443c, white #ece8df, oxblood #6a2a26, black #222222." } },
    fittings: { type: "color", label: { de: "Beschläge", en: "Fittings" }, default: "#c8a24a",
      describe: { de: "Metall der Füße, Hähne und des Abflusses: Messing #c8a24a, Chrom #c8ccd0, Schwarz #2a2a2a.", en: "Metal of the feet, taps and drain: brass #c8a24a, chrome #c8ccd0, black #2a2a2a." } },
    waterColour: { type: "color", label: { de: "Wasser", en: "Water colour" }, default: "#9cc2cc",
      describe: { de: "Farbe des Wassers: #9cc2cc klares Wasser, #c8d4d6 Schaumbad.", en: "Colour of the water: #9cc2cc clear water, #c8d4d6 a bubble bath." } },
  },
  presets: {
    clawfoot: { label: { de: "Löwenfüße", en: "Clawfoot" }, values: { ends: "single", feet: "claw", colour: "#34443c", fittings: "#c8a24a" } },
    "double-ended": { label: { de: "Doppelwanne", en: "Double-ended" }, values: { length: 1.8, ends: "double", feet: "ball", colour: "#ece8df", fittings: "#c8ccd0" } },
    plinth: { label: { de: "Auf Sockel", en: "On a plinth" }, values: { ends: "double", feet: "plinth", colour: "#6a2a26", fittings: "#c8ccd0", fill: 0.7 } },
    small: { label: { de: "Kleine Wanne", en: "Small tub" }, values: { length: 1.4, width: 0.68, height: 0.58, fill: 0.3 } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the painted outside (and plinth), the white enamel inside, the metal fittings and the water
    const lack = material("paint", p.colour, 1, 7200), emaille = material("paint", "#f3f0e8", 1, 7200), metall = material("metal", p.fittings, 1, 8500);
    const t = new Parts();
    const L2 = p.length / 2, W2 = p.width / 2, H = p.height;
    const rr = 0.026, wall = 0.022, rc = 0.07;
    const yb = p.feet === "plinth" ? 0.1 : 0.15, yf = yb + wall, Hr = H - rr, depth = Hr - yf;
    // Plan: a superellipse (exponent 3, between an oval and a rounded box); a point at angle θ is (cx + A·c, B·s)
    const n = 3, NU = 96;
    const sx = (th: number) => Math.sign(Math.cos(th)) * Math.abs(Math.cos(th)) ** (2 / n);
    const sz = (th: number) => Math.sign(Math.sin(th)) * Math.abs(Math.sin(th)) ** (2 / n);
    // The inner wall slopes in towards the floor: the ends by ex, the sides by ez. A single tub has a long sloped back
    // at −x (0.36 m) and a steep foot end at +x (0.1 m), so its floor sits shifted towards +x
    const backIn = p.ends === "single" ? 0.36 : 0.26, footIn = p.ends === "single" ? 0.1 : 0.26;
    const ex = (backIn + footIn) / 2, ez = 0.1, shift = (backIn - footIn) / 2;
    type Row = { A: number; B: number; cx: number; y: number };
    // Inner wall at depth fraction q (0 at the rim centre height Hr, 1 at the floor yf), `off` outward
    const wallAt = (q: number, off = 0): Row => ({ A: L2 - 2 * rr - q * ex + off, B: W2 - 2 * rr - q * ez + off, cx: q * shift, y: Hr - q * depth });
    const at = (r: Row, th: number) => new Vector3(r.cx + r.A * sx(th), r.y, r.B * sz(th));
    const lerp = (a: Row, b: Row, k: number): Row => ({ A: a.A + (b.A - a.A) * k, B: a.B + (b.B - a.B) * k, cx: a.cx + (b.cx - a.cx) * k, y: a.y + (b.y - a.y) * k });
    // f(u, v) interpolates between the rows, so grid() can probe its orientation between them
    const surface = (rows: Row[]) => (u: number, v: number) => {
      const s = v * (rows.length - 1), i = Math.min(rows.length - 2, Math.floor(s));
      return at(lerp(rows[i], rows[i + 1], s - i), 2 * Math.PI * u);
    };
    // A rounded corner from the wall row a to the floor: a quadratic curve through the foot of the wall line, ending
    // r further in on the floor
    const corner = (a: Row, foot: Row, r: number, steps: number): Row[] => {
      const c = { ...foot, A: foot.A - r, B: foot.B - r };
      return Array.from({ length: steps }, (_, k) => {
        const s = (k + 1) / steps;
        return lerp(lerp(a, foot, s), lerp(foot, c, s), s);
      });
    };

    // Enamel: over the rolled rim (a round bead of radius rr from its underside, over the top, down its inner side),
    // down the inner wall, round the corner, across the floor to the centre
    const inner: Row[] = [];
    for (let k = 0; k <= 12; k++) {
      const phi = (-90 + 22.5 * k) * Math.PI / 180, e = rr - rr * Math.cos(phi);
      inner.push({ A: L2 - e, B: W2 - e, cx: 0, y: Hr + rr * Math.sin(phi) });
    }
    const qc = 1 - rc / depth;
    for (let k = 1; k <= 5; k++) inner.push(wallAt((qc * k) / 5));
    const floor = wallAt(1);
    inner.push(...corner(wallAt(qc), floor, rc, 4));
    inner.push({ A: 0, B: 0, cx: shift, y: yf });
    const axis = (q: Vector3) => new Vector3(q.x, 0, q.z);
    t.add(emaille, grid(NU, inner.length - 1, surface(inner), (q) => axis(q).negate()));

    // Paint: from the underside of the bead in under it to the outer wall (the inner wall `wall` further out), down,
    // round the corner and across the underside at yb to the centre
    const qOut = (y: number) => (Hr - y) / depth;
    const outer: Row[] = [{ A: L2 - rr, B: W2 - rr, cx: 0, y: Hr - rr }];
    const qTop = qOut(Hr - rr), qBot = qOut(yb), rco = rc + wall, qco = qBot - rco / depth;
    for (let k = 0; k <= 5; k++) outer.push(wallAt(qTop + ((qco - qTop) * k) / 5, wall));
    const under = wallAt(qBot, wall);
    outer.push(...corner(wallAt(qco, wall), under, rco, 4), { A: 0, B: 0, cx: under.cx, y: yb });
    t.add(lack, grid(NU, outer.length - 1, surface(outer), axis));

    // Stand: four feet under the corners of the underside, or a plinth inset from the underside's outline
    const footA = under.A * 0.74, footB = under.B * 0.56;
    if (p.feet === "plinth") {
      const pA = under.A * 0.82, pB = under.B * 0.78;
      const rows: Row[] = [
        { A: pA + 0.025, B: pB + 0.025, cx: under.cx, y: 0 }, { A: pA + 0.025, B: pB + 0.025, cx: under.cx, y: 0.025 },
        { A: pA, B: pB, cx: under.cx, y: 0.045 }, { A: pA, B: pB, cx: under.cx, y: yb + 0.01 },
      ];
      t.add(lack, grid(NU, rows.length - 1, surface(rows), (q) => new Vector3(q.x - under.cx, 0, q.z)));
    } else {
      const k = yb / 0.15;
      for (const [fx, fz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const x = under.cx + fx * footA, z = fz * footB;
        if (p.feet === "claw") {
          // A ball on the floor, an ankle, a leg flaring to a pad under the tub; three claws over the ball, outward
          t.add(metall, turned([[0.001, 0], [0.02, 0.004], [0.028, 0.018], [0.027, 0.032], [0.018, 0.044], [0.014, 0.06 * k], [0.018, 0.09 * k], [0.03, 0.12 * k], [0.046, yb - 0.004], [0.046, yb + 0.01], [0.001, yb + 0.01]], 20, x, 0, z));
          const out = Math.atan2(fz * 0.6, fx);
          for (const d of [-0.7, 0, 0.7]) {
            const a = out + d;
            t.add(metall, new SphereGeometry(1, 10, 6).scale(0.008, 0.024, 0.01).rotateZ(0.35).rotateY(-a).translate(x + 0.026 * Math.cos(a), 0.026, z + 0.026 * Math.sin(a)));
          }
        } else {
          t.add(metall, turned([[0.001, 0], [0.028, 0.004], [0.042, 0.025], [0.04, 0.05], [0.026, 0.07], [0.02, 0.09 * k], [0.024, 0.12 * k], [0.038, yb - 0.004], [0.038, yb + 0.01], [0.001, yb + 0.01]], 20, x, 0, z));
        }
      }
    }

    // Taps: two pillars on the top of the bead, 0.18 m apart, with a cross handle and a spout towards the tub's middle
    const rimX = (z: number) => (L2 - rr) * Math.max(0, 1 - Math.abs(z / (W2 - rr)) ** n) ** (1 / n);
    const rimZ = (x: number) => (W2 - rr) * Math.max(0, 1 - Math.abs(x / (L2 - rr)) ** n) ** (1 / n);
    if (p.taps) {
      for (const s of [-1, 1]) {
        const [x, z, dx, dz] = p.ends === "single" ? [rimX(s * 0.09), s * 0.09, -1, 0] : [s * 0.09, -rimZ(s * 0.09), 0, 1];
        t.add(metall, turned([[0.001, H - 0.004], [0.024, H - 0.004], [0.024, H + 0.006], [0.015, H + 0.014], [0.014, H + 0.1], [0.018, H + 0.11], [0.012, H + 0.122], [0.001, H + 0.122]], 18, x, 0, z));
        // Cross handle: two crossed bars on a short stem
        t.add(metall, new CylinderGeometry(0.005, 0.005, 0.02, 8).translate(x, H + 0.13, z));
        for (const r of [0, Math.PI / 2]) t.add(metall, new CylinderGeometry(0.005, 0.005, 0.07, 8).rotateZ(Math.PI / 2).rotateY(r + Math.PI / 4).translate(x, H + 0.14, z));
        // Spout: a tube from the pillar towards the inside, bending down at its tip
        const sl = 0.07, a = Math.atan2(dz, dx);
        t.add(metall, new CylinderGeometry(0.008, 0.009, sl, 10).rotateZ(Math.PI / 2).rotateY(-a).translate(x + dx * sl / 2, H + 0.075, z + dz * sl / 2));
        t.add(metall, new CylinderGeometry(0.008, 0.008, 0.025, 10).translate(x + dx * sl, H + 0.068, z + dz * sl));
      }
    }
    // Drain: a metal disc on the floor, under the taps' end of a single tub, in the middle of a double one
    const drainX = p.ends === "single" ? floor.cx + (floor.A - rc) * 0.7 : 0;
    t.add(metall, new CylinderGeometry(0.03, 0.03, 0.004, 20).translate(drainX, yf + 0.001, 0));

    // Water: a level surface following the inner wall at its height, up to a hand's width below the rim
    if (p.fill >= 0.02) {
      const wy = yf + 0.01 + p.fill * (Hr - 0.1 - yf - 0.01);
      const wallRows = inner.slice(12, -1);
      let i = 0;
      while (i < wallRows.length - 2 && wallRows[i + 1].y > wy) i++;
      const a = wallRows[i], b = wallRows[i + 1], edge = lerp(a, b, (a.y - wy) / (a.y - b.y));
      const rows: Row[] = [{ A: 0, B: 0, cx: edge.cx, y: wy }, { ...edge, A: edge.A / 2, B: edge.B / 2 }, { ...edge, A: edge.A - 0.002, B: edge.B - 0.002 }];
      t.add(material("paint", p.waterColour), grid(NU, 2, surface(rows), () => new Vector3(0, 1, 0)));
    }

    return t.group();
  },
});
