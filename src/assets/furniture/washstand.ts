import { CylinderGeometry, TorusGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const washstand = defineAsset({
  id: "washstand", category: "furniture",
  title: { de: "Waschtisch", en: "Washstand" },
  description: {
    de: "Ein Waschtisch aus Holz für Schlafzimmer, Gasthaus und Badezimmer vor dem fließenden Wasser: gedrechselte Beine, eine Marmorplatte mit Rückwand, eine Waschschüssel mit Wasserkrug aus Porzellan, Handtuchstangen an den Seiten, ein Ablagebrett unten und eine Schublade, die sich als bewegliches Teil „drawer“ herausziehen lässt.",
    en: "A wooden washstand for a bedroom, an inn or a bathroom before running water: turned legs, a marble top with a splashback, a china basin and water jug, towel rails at the sides, a shelf below and a drawer that pulls out as the movable part \"drawer\".",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.7, max: 1.1, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Breite der Platte: 0,7 m ein kleiner Waschtisch für eine Kammer, 0,9 m üblich, 1,1 m ein breiter fürs Gasthaus.", en: "Width of the top: 0.7 m a small stand for a box room, 0.9 m usual, 1.1 m a wide one for an inn." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.4, max: 0.55, step: 0.01, default: 0.46, unit: "m",
      describe: { de: "Tiefe der Platte von vorn nach hinten: 0,4 m schmal, 0,46 m üblich, 0,55 m tief.", en: "Depth of the top from front to back: 0.4 m narrow, 0.46 m usual, 0.55 m deep." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.72, max: 0.86, step: 0.01, default: 0.78, unit: "m",
      describe: { de: "Höhe der Platte über dem Boden: 0,74 m niedrig, 0,78 m üblich, 0,84 m hoch.", en: "Height of the top above the floor: 0.74 m low, 0.78 m usual, 0.84 m high." } },
    splash: { type: "number", label: { de: "Rückwand", en: "Splashback" }, min: 0, max: 0.3, step: 0.01, default: 0.18, unit: "m",
      describe: { de: "Höhe der Marmorrückwand hinter der Platte: 0 keine, 0,18 m üblich, 0,3 m hoch.", en: "Height of the marble splashback behind the top: 0 none, 0.18 m usual, 0.3 m tall." } },
    basin: { type: "number", label: { de: "Schüssel", en: "Basin" }, min: 0.15, max: 0.22, step: 0.01, default: 0.19, unit: "m",
      describe: { de: "Radius der Waschschüssel; der Krug wächst mit: 0,15 m eine kleine Schüssel, 0,19 m üblich, 0,22 m eine große.", en: "Radius of the basin; the jug grows with it: 0.15 m a small basin, 0.19 m usual, 0.22 m a large one." } },
    jug: { type: "choice", label: { de: "Krug", en: "Jug" }, options: ["basin", "side", "none"],
      labels: { basin: { de: "in der Schüssel", en: "in the basin" }, side: { de: "daneben", en: "beside it" }, none: { de: "keiner", en: "none" } }, default: "basin",
      describe: { de: "Wo der Wasserkrug steht: in der Schüssel wie nach dem Aufräumen, rechts daneben auf der Platte, oder kein Krug.", en: "Where the water jug stands: in the basin as when tidied away, to the right of it on the top, or no jug." } },
    drawer: { type: "boolean", label: { de: "Schublade", en: "Drawer" }, default: true,
      describe: { de: "Eine Schublade in der Zarge vorn unter der Platte, mit gedrechseltem Knopf.", en: "A drawer in the front rail under the top, with a turned knob." } },
    shelf: { type: "boolean", label: { de: "Ablage", en: "Shelf" }, default: true,
      describe: { de: "Ein Ablagebrett zwischen den Beinen knapp über dem Boden, für den Nachttopf oder einen zweiten Krug.", en: "A shelf between the legs just above the floor, for a chamber pot or a second jug." } },
    rails: { type: "boolean", label: { de: "Handtuchstangen", en: "Towel rails" }, default: true,
      describe: { de: "Eine gedrechselte Handtuchstange an jeder Seite, an zwei Armen von den Beinen.", en: "A turned towel rail on each side, held on two arms from the legs." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a3a22",
      describe: { de: "Farbe des Holzes: Nussbaum #5a3a22, Mahagoni #6a2e1e, Kiefer #b08850.", en: "Colour of the wood: walnut #5a3a22, mahogany #6a2e1e, pine #b08850." } },
    top: { type: "color", label: { de: "Platte", en: "Top" }, default: "#dedad2",
      describe: { de: "Farbe der Steinplatte und der Rückwand: weißer Marmor #dedad2, grauer Marmor #9a9a96, Schiefer #4e5256.", en: "Colour of the stone top and splashback: white marble #dedad2, grey marble #9a9a96, slate #4e5256." } },
    china: { type: "color", label: { de: "Porzellan", en: "China" }, default: "#f2efe8",
      describe: { de: "Farbe von Schüssel und Krug: weißes Porzellan #f2efe8, Creme #e8dcc0, blasses Blau #b8c8d8.", en: "Colour of the basin and jug: white china #f2efe8, cream #e8dcc0, pale blue #b8c8d8." } },
  },
  presets: {
    victorian: { label: { de: "Gründerzeit", en: "Victorian" }, values: { splash: 0.22, colour: "#6a2e1e", top: "#dedad2" } },
    cottage: { label: { de: "Bauernkammer", en: "Cottage" }, values: { width: 0.72, splash: 0, basin: 0.16, jug: "side", rails: false, colour: "#b08850", top: "#4e5256", china: "#e8dcc0" } },
    inn: { label: { de: "Gasthaus", en: "Inn" }, values: { width: 1.05, depth: 0.5, basin: 0.21, drawer: false, top: "#9a9a96" } },
  },
  rig: { drawer: { label: { de: "Schublade", en: "Drawer" }, type: "slide", axis: [0, 0, 1], min: 0, max: 0.3 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 9000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the wood frame, the stone top and splashback, the china, and the drawer
    const holz = material("wood", p.colour, 1, 600, { grain: "part" }), stein = material("stone", p.top, 2, 2700), porzellan = material("paint", p.china, 1, 2400);
    const t = new Parts();
    const W = p.width, D = p.depth, H = p.height, tt = 0.03, Wf = W - 0.06, Df = D - 0.05, ah = 0.12;
    const yu = H - tt, lx = Wf / 2 - 0.025, lz = Df / 2 - 0.025;
    // Top: a stone slab overhanging the frame by 3 cm at the sides and in front; the splashback stands on its back edge
    t.add(stein, rounded(W, tt, D, 0.006, 0, H - tt / 2, 0));
    if (p.splash >= 0.01) t.add(stein, rounded(W, p.splash, 0.02, 0.006, 0, H + p.splash / 2, -D / 2 + 0.01));
    // Four turned legs from the floor to the underside of the top: a foot, a long taper, a ring under the rails
    const hl = yu;
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      t.add(holz, grained(turned([[0.001, 0], [0.016, 0], [0.02, 0.025], [0.016, 0.05], [0.018, 0.07], [0.024, hl * 0.45], [0.02, hl - ah - 0.02], [0.024, hl - ah - 0.01], [0.022, hl - ah],
        [0.022, hl], [0.001, hl]], 14, sx * lx, 0, sz * lz), "y"));
    }
    // Rails (the apron) under the top: back and sides whole; the front with an opening for the drawer
    const ya = yu - ah / 2, ra = 0.002;
    t.add(holz, grained(rounded(Wf - 0.05, ah, 0.02, ra, 0, ya, -lz), "x"));
    for (const s of [-1, 1]) t.add(holz, grained(rounded(0.02, ah, Df - 0.05, ra, s * lx, ya, 0), "z"));
    const zf = Df / 2 - 0.01, dw = Wf - 0.2, dh = ah - 0.03;
    if (p.drawer) {
      for (const s of [-1, 1]) t.add(holz, grained(rounded((Wf - dw) / 2 - 0.025, ah, 0.02, ra, s * (dw / 2 + (Wf - dw) / 4 - 0.0125), ya, zf), "x"));
      for (const y of [yu - 0.0075, yu - ah + 0.0075]) t.add(holz, grained(rounded(dw, 0.015, 0.02, ra, 0, y, zf), "x"));
      // Drawer: a front flush with the rails, a box behind it and a turned knob; it slides out along +z
      const yd = ya, fz = Df / 2 - 0.009, bd = Df - 0.08, bz = fz - 0.009 - bd / 2, bw = dw - 0.012, bh = dh - 0.012, wall = 0.01;
      const sl = t.moving("drawer", 0, yd, fz, { max: Math.round(0.75 * bd * 100) / 100 });
      sl.add(holz, grained(rounded(dw - 0.004, dh, 0.018, ra, 0, yd, fz), "x"));
      for (const s of [-1, 1]) sl.add(holz, grained(rounded(wall, bh, bd, ra, s * (bw / 2 - wall / 2), yd - 0.004, bz), "z"));
      sl.add(holz, grained(rounded(bw - 2 * wall, wall, bd, ra, 0, yd - 0.004 - bh / 2 + wall / 2, bz), "x"));
      sl.add(holz, grained(rounded(bw - 2 * wall, bh, wall, ra, 0, yd - 0.004, bz - bd / 2 + wall / 2), "x"));
      sl.add(holz, turned([[0.001, 0], [0.008, 0], [0.006, 0.01], [0.013, 0.018], [0.012, 0.026], [0.001, 0.028]], 12).rotateX(Math.PI / 2).translate(0, yd, fz + 0.009));
    } else {
      t.add(holz, grained(rounded(Wf - 0.05, ah, 0.02, ra, 0, ya, zf), "x"));
    }
    // Shelf: a board between the legs, 14 cm above the floor
    if (p.shelf) t.add(holz, grained(rounded(2 * lx + 0.02, 0.018, 2 * lz + 0.02, ra, 0, 0.14, 0), "x"));
    // Towel rails: a turned rod along z outside each side, on two arms from the front and back legs
    if (p.rails) {
      const yr = yu - ah - 0.06, out = 0.07, lr = 2 * lz + 0.08;
      for (const s of [-1, 1]) {
        const xr = s * (lx + out);
        t.add(holz, grained(turned([[0.001, 0], [0.012, 0], [0.012, 0.012], [0.009, 0.02], [0.009, lr - 0.02], [0.012, lr - 0.012], [0.012, lr], [0.001, lr]], 10)
          .rotateX(Math.PI / 2).translate(xr, yr, -lr / 2), "z"));
        for (const z of [-lz, lz]) t.add(holz, grained(turned([[0.008, 0], [0.008, out]], 8).rotateZ(-Math.PI / 2).translate(s > 0 ? lx : -lx - out, yr, z), "x"));
      }
    }
    // Basin: a china bowl on a foot ring, its rim rolled out; the jug stands in it, beside it or not at all
    const rb = p.basin, hb = 0.6 * rb, xj = W / 2 - 0.11, xb = p.jug === "side" ? Math.min(0, xj - 0.11 - rb) : 0, zb = 0.01;
    t.add(porzellan, turned([[0.001, 0], [0.5 * rb, 0], [0.5 * rb, 0.012], [0.78 * rb, 0.35 * hb], [0.96 * rb, 0.8 * hb], [rb, hb], [rb + 0.012, hb + 0.004], [rb + 0.01, hb + 0.01],
      [rb - 0.008, hb + 0.006], [0.92 * rb, 0.8 * hb], [0.74 * rb, 0.38 * hb], [0.45 * rb, 0.028], [0.001, 0.026]], 32, xb, H, zb));
    if (p.jug !== "none") {
      // Jug: a foot, a round belly, a narrow neck and a flared lip; a handle on the right (+x), a pinched spout on the left
      const hj = 1.45 * rb, [x0, y0, z0] = p.jug === "side" ? [xj, H, zb] : [xb, H + 0.026, zb];
      t.add(porzellan, turned([[0.001, 0], [0.2 * hj, 0], [0.21 * hj, 0.03 * hj], [0.3 * hj, 0.25 * hj], [0.32 * hj, 0.4 * hj], [0.26 * hj, 0.62 * hj], [0.18 * hj, 0.76 * hj], [0.16 * hj, 0.86 * hj],
        [0.2 * hj, hj], [0.18 * hj, hj], [0.14 * hj, 0.88 * hj], [0.001, 0.8 * hj]], 24, x0, y0, z0));
      t.add(porzellan, new TorusGeometry(0.2 * hj, 0.03 * hj, 8, 16, Math.PI).rotateZ(-Math.PI / 2).translate(x0 + 0.17 * hj, y0 + 0.56 * hj, z0));
      t.add(porzellan, new CylinderGeometry(0.035 * hj, 0.09 * hj, 0.1 * hj, 12).scale(1, 1, 0.7).rotateZ(Math.PI / 2 - 0.45).translate(x0 - 0.22 * hj, y0 + 0.97 * hj, z0));
    }
    return t.group();
  },
});
