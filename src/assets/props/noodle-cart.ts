import { CylinderGeometry, DoubleSide, TorusGeometry, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const noodleCart = defineAsset({
  id: "noodle-cart", category: "props",
  title: { de: "Nudelwagen", en: "Noodle cart" },
  description: {
    de: "Ein hölzerner Imbisswagen für Nudelsuppe, wie er abends an Straßenecken und auf Nachtmärkten steht: ein Kasten aus Brettern auf zwei großen Speichenrädern, vorn eine Theke zum Essen, darüber ein Dach aus Brettern auf vier Pfosten. Vom vorderen Balken hängt ein geteilter Stoffvorhang, an der Dachkante leuchten Papierlaternen.",
    en: "A wooden street stall cart for noodle soup, as it stands at street corners and night markets in the evening: a box of boards on two large spoked wheels, a counter to eat at in front, and above it a roof of boards on four posts. A split cloth curtain hangs from the front beam, and paper lanterns glow at the edge of the roof.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.4, max: 2.4, step: 0.01, default: 1.8, unit: "m",
      describe: { de: "Länge des Kastens zwischen den Rädern: 1,4 m ein kleiner Wagen für einen Koch, 1,8 m üblich, 2,4 m ein langer Wagen mit Platz für sechs Gäste.", en: "Length of the box between the wheels: 1.4 m a small cart for one cook, 1.8 m usual, 2.4 m a long cart with room for six guests." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.7, max: 1.1, step: 0.01, default: 0.85, unit: "m",
      describe: { de: "Tiefe des Kastens von vorn nach hinten, ohne die Theke: 0,7 m schmal, 0,85 m üblich, 1,1 m tief.", en: "Depth of the box from front to back, without the counter: 0.7 m narrow, 0.85 m usual, 1.1 m deep." } },
    counter: { type: "number", label: { de: "Theke", en: "Counter" }, min: 0.85, max: 1.05, step: 0.01, default: 0.95, unit: "m",
      describe: { de: "Höhe der Arbeitsplatte und der Theke über dem Boden: 0,85 m zum Sitzen auf niedrigen Hockern, 0,95 m üblich, 1,05 m zum Essen im Stehen.", en: "Height of the worktop and the counter above the floor: 0.85 m for sitting on low stools, 0.95 m usual, 1.05 m for eating standing up." } },
    eave: { type: "number", label: { de: "Dachhöhe", en: "Roof height" }, min: 1.9, max: 2.4, step: 0.01, default: 2.1, unit: "m",
      describe: { de: "Höhe der vorderen Pfosten bis unter das Dach: 1,9 m niedrig, man bückt sich unter dem Vorhang durch, 2,1 m üblich, 2,4 m hoch.", en: "Height of the front posts up to the roof: 1.9 m low, you duck under the curtain, 2.1 m usual, 2.4 m high." } },
    roof: { type: "choice", label: { de: "Dach", en: "Roof" }, options: ["gable", "flat"], labels: { gable: { de: "Giebel", en: "Gable" }, flat: { de: "Flach", en: "Flat" } }, default: "gable",
      describe: { de: "Giebel: zwei Dachflächen mit einem First über der Mitte des Wagens. Flach: eine Fläche, die nach vorn leicht abfällt.", en: "Gable: two roof planes with a ridge over the middle of the cart. Flat: one plane that falls slightly to the front." } },
    wheelRadius: { type: "number", label: { de: "Radradius", en: "Wheel radius" }, min: 0.3, max: 0.5, step: 0.01, default: 0.4, unit: "m",
      describe: { de: "Radius der beiden Holzräder mit Eisenreifen an den Enden des Kastens: 0,3 m klein, 0,4 m üblich, 0,5 m große Räder bis über die Theke.", en: "Radius of the two wooden wheels with iron tyres at the ends of the box: 0.3 m small, 0.4 m usual, 0.5 m large wheels reaching above the counter." } },
    curtain: { type: "integer", label: { de: "Vorhang", en: "Curtain" }, min: 0, max: 5, default: 3,
      describe: { de: "In wie viele Bahnen der Stoffvorhang am vorderen Balken geteilt ist: 0 kein Vorhang, 3 üblich, 5 schmale Bahnen.", en: "How many panels the cloth curtain on the front beam is split into: 0 no curtain, 3 usual, 5 narrow panels." } },
    lanterns: { type: "integer", label: { de: "Laternen", en: "Lanterns" }, min: 0, max: 2, default: 2,
      describe: { de: "Wie viele runde Papierlaternen vorn an der Dachkante hängen: 0 keine, 1 rechts, 2 an beiden Ecken.", en: "How many round paper lanterns hang from the front edge of the roof: 0 none, 1 on the right, 2 at both corners." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a5f3c",
      describe: { de: "Farbe des Holzes: Zeder #8a5f3c, dunkel gebeizt #5a3a24, helle Kiefer #c09468.", en: "Colour of the wood: cedar #8a5f3c, dark stained #5a3a24, light pine #c09468." } },
    cloth: { type: "color", label: { de: "Stoff", en: "Cloth" }, default: "#2c3a66",
      describe: { de: "Farbe des Vorhangs: Indigo #2c3a66, Rot #a8302c, Schwarz #26262a, Ungebleicht #e4dcc8.", en: "Colour of the curtain: indigo #2c3a66, red #a8302c, black #26262a, unbleached #e4dcc8." } },
    lantern: { type: "color", label: { de: "Laterne", en: "Lantern" }, default: "#e0482c",
      describe: { de: "Farbe des leuchtenden Papiers der Laternen: Rot #e0482c, Orange #f08a3a, Weiß #f2e6c8.", en: "Colour of the glowing paper of the lanterns: red #e0482c, orange #f08a3a, white #f2e6c8." } },
  },
  presets: {
    "night-market": { label: { de: "Nachtmarkt", en: "Night market" }, values: { length: 2.1, curtain: 4, cloth: "#a8302c", lantern: "#f08a3a" } },
    "street-corner": { label: { de: "Straßenecke", en: "Street corner" }, values: { length: 1.5, depth: 0.75, roof: "flat", wheelRadius: 0.34, curtain: 2, lanterns: 1, wood: "#5a3a24", cloth: "#26262a" } },
    festival: { label: { de: "Volksfest", en: "Festival" }, values: { eave: 2.3, wheelRadius: 0.48, curtain: 5, wood: "#c09468", cloth: "#e4dcc8", lantern: "#e0482c" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p) {
    // Four draw calls: wood, cloth, the glowing lantern paper and iron (tyres, axle stubs, lantern caps and cords). The
    // box is drawn solid but is a shell of boards, so the wood gets an effective density
    const holz = material("wood", p.wood, 0.5, 110, { grain: "part" }), stoff = material("paint", p.cloth, 1, 600, { plain: true });
    const papier = material("glow", p.lantern), eisen = material("iron", "#2e2c2a", 1, undefined, { rust: 0.2 });
    stoff.side = DoubleSide;
    const t = new Parts();
    const L = p.length, D = p.depth, H = p.counter, E = p.eave, r = p.wheelRadius;
    const yb = 0.14, fuge = 0.003, pf = 0.07, zf = D / 2 - pf / 2, xp = L / 2 - pf / 2;

    // The box on four feet: a carcass with upright boards in front, a worktop on top that overhangs a little
    for (const x of [-1, 1]) for (const z of [-1, 1]) t.add(holz, rounded(0.08, yb + 0.01, 0.08, 0.008, x * (L / 2 - 0.06), (yb + 0.01) / 2, z * (D / 2 - 0.06)));
    t.add(holz, grained(rounded(L, H - 0.03 - yb, D, 0.01, 0, (H - 0.03 + yb) / 2, 0), "y"));
    const n = Math.max(4, Math.round(L / 0.16)), bb = (L - 0.02 - (n - 1) * fuge) / n, bh = H - 0.06 - yb;
    for (let i = 0; i < n; i++) t.add(holz, grained(rounded(bb, bh, 0.02, 0.004, -L / 2 + 0.01 + bb / 2 + i * (bb + fuge), yb + 0.015 + bh / 2, D / 2 + 0.008, 1), "y"));
    t.add(holz, grained(rounded(L + 0.04, 0.035, D + 0.06, 0.006, 0, H - 0.0175, 0.01), "x"));

    // The counter for the guests: a thick board at worktop height in front of the box, on three brackets
    const zt = D / 2 + 0.04 + 0.13;
    t.add(holz, grained(rounded(L + 0.04, 0.04, 0.26, 0.008, 0, H - 0.02, zt), "x"));
    for (const x of [-L / 2 + 0.12, 0, L / 2 - 0.12]) t.add(holz, grained(rounded(0.04, 0.14, 0.24, 0.006, x, H - 0.11, zt - 0.01), "z"));

    // Four posts from the worktop to the roof, a beam along the front and the back, and the roof of boards on them.
    // dach(z) is the underside of the roof boards at depth z; the posts and beams reach up to it
    const steig = p.roof === "gable" ? 0.32 : 0.12, ov = 0.28, ovx = 0.16;
    const dach = (z: number) => (p.roof === "gable" ? E + steig * (1 - Math.abs(z) / zf) : E + (steig * (zf - z)) / (2 * zf));
    for (const x of [-xp, xp]) for (const z of [-zf, zf]) {
      const top = dach(z) - 0.004;
      t.add(holz, grained(rounded(pf, top - H, pf, 0.008, x, (H + top) / 2, z), "y"));
    }
    const balken = 0.1;
    for (const z of [-zf, zf]) t.add(holz, grained(rounded(L - 2 * pf, balken, 0.06, 0.006, 0, dach(z) - 0.004 - balken / 2, z), "x"));
    // Roof boards along x, laid side by side down each plane; each plane runs from the ridge (or the back edge) to the
    // front edge, ov beyond the posts
    const planes: [number, number][] = p.roof === "gable" ? [[0, zf + ov], [0, -zf - ov]] : [[-zf - ov * 0.6, zf + ov]];
    for (const [z0, z1] of planes) {
      const y0 = dach(z0), y1 = dach(z1), lang = Math.hypot(z1 - z0, y1 - y0), a = Math.atan2(y0 - y1, Math.abs(z1 - z0));
      const k = Math.max(3, Math.round(lang / 0.16)), b = (lang - (k - 1) * fuge) / k, s = Math.sign(z1 - z0);
      for (let i = 0; i < k; i++) {
        const v = (b / 2 + i * (b + fuge)) / lang, z = z0 + (z1 - z0) * v, y = y0 + (y1 - y0) * v;
        // rotateX(+a) tilts a board down towards +z; the back plane takes the side's sign
        const g = grained(rounded(L + 2 * ovx, 0.022, b, 0.004, 0, 0, 0, 1), "x").rotateX(s * a);
        t.add(holz, g.translate(0, y + 0.011 / Math.cos(a), z));
      }
    }
    if (p.roof === "gable") t.add(holz, grained(rounded(L + 2 * ovx + 0.02, 0.05, 0.09, 0.01, 0, dach(0) + 0.03, 0), "x"));

    // The curtain: panels of cloth hanging in front of the front beam, a hand's width apart, rippling a little
    if (p.curtain > 0) {
      const w = L - 2 * pf - 0.04, c = p.curtain, gap = 0.025, pw = (w - (c - 1) * gap) / c;
      const yo = dach(zf) - 0.004 - 0.02, hl = Math.min(0.5, 0.45 * (E - H)), zc = zf + 0.03 + 0.004;
      for (let i = 0; i < c; i++) {
        const x0 = -w / 2 + i * (pw + gap);
        t.add(stoff, grid(8, 4, (u, v) => new Vector3(x0 + pw * u, yo - hl * v, zc + 0.012 * v * Math.sin(u * Math.PI * 2 + i)), () => new Vector3(0, 0, 1)));
      }
    }

    // Paper lanterns: round, with ribs, a dark cap at top and bottom, each hanging on a cord from the front edge of
    // the roof, in front of the curtain
    const rl = 0.13, hl = 0.36, zl = zf + 0.03 + 0.06 + rl;
    const xs = p.lanterns === 2 ? [-1, 1] : p.lanterns === 1 ? [1] : [];
    for (const s of xs) {
      const x = s * (L / 2 - 0.22), oben = dach(zl) - 0.1, unten = oben - hl;
      const prof: [number, number][] = [[0, 0]];
      for (let j = 0; j <= 10; j++) prof.push([Math.max(0.05, rl * Math.sin((Math.PI * j) / 10)), (hl * j) / 10]);
      prof.push([0, hl]);
      t.add(papier, turned(prof, 24, x, unten, zl));
      for (let j = 2; j <= 8; j += 2) t.add(eisen, new TorusGeometry(Math.max(0.05, rl * Math.sin((Math.PI * j) / 10)) + 0.002, 0.003, 4, 24).rotateX(Math.PI / 2).translate(x, unten + (hl * j) / 10, zl));
      for (const y of [unten - 0.012, oben - 0.018]) t.add(eisen, turned([[0, 0], [0.065, 0], [0.065, 0.03], [0, 0.03]], 16, x, y, zl));
      t.post(eisen, 0.004, dach(zl) - oben + 0.02, x, oben + 0.008, zl, 6);
    }

    // The wheels at both ends on stub axles: an iron tyre round a wooden rim, eight spokes and a hub
    for (const s of [-1, 1]) {
      const x = s * (L / 2 + 0.07), tr = 0.02, rim = 0.045;
      t.add(eisen, new TorusGeometry(r - tr, tr, 8, 48).rotateY(Math.PI / 2).translate(x, r, 0));
      t.add(holz, new TorusGeometry(r - 2 * tr - rim / 2 + 0.004, rim / 2, 8, 48).rotateY(Math.PI / 2).translate(x, r, 0));
      t.add(holz, new CylinderGeometry(0.07, 0.07, 0.12, 16).rotateZ(Math.PI / 2).translate(x, r, 0));
      t.add(eisen, new CylinderGeometry(0.025, 0.025, 0.2, 10).rotateZ(Math.PI / 2).translate(s * (L / 2 + 0.06), r, 0));
      const ls = r - 2 * tr - rim + 0.01 - 0.06;
      for (let k = 0; k < 8; k++) {
        const phi = (k * Math.PI) / 4, m = 0.06 + ls / 2;
        t.add(holz, new CylinderGeometry(0.016, 0.02, ls + 0.02, 8).rotateX(phi).translate(x, r + Math.cos(phi) * m, Math.sin(phi) * m));
      }
    }
    return t.group();
  },
});
