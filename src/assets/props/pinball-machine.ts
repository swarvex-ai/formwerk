import { BoxGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, PlaneGeometry, Shape, Vector2 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const pinballMachine = defineAsset({
  id: "pinball-machine", category: "props",
  title: { de: "Flipperautomat", en: "Pinball machine" },
  description: {
    de: "Ein Flipperautomat für Spielhallen, Kneipen und Spielzimmer: ein langer Kasten auf vier Stahlbeinen mit einem schrägen Spielfeld unter Glas, zwei Flippern vorn und leuchtenden Pilzen oben, hinten der hohe Kopf mit der leuchtenden Rückscheibe, vorn die Münztür und der Abzug für die Kugel.",
    en: "A pinball machine for arcades, pubs and game rooms: a long cabinet on four steel legs with a sloping playfield under glass, two flippers at the front and glowing bumpers further up, the tall backbox with its glowing backglass at the back, and the coin door and the ball plunger at the front.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.62, max: 0.8, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Breite des Kastens: 0,62 m ein schmaler alter Automat, 0,7 m üblich, 0,8 m ein breiter Automat.", en: "Width of the cabinet: 0.62 m a narrow old machine, 0.7 m usual, 0.8 m a wide-body machine." } },
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.15, max: 1.45, step: 0.01, default: 1.3, unit: "m",
      describe: { de: "Länge des Kastens von der Vorderkante bis zur Rückwand: 1,15 m kurz, 1,3 m üblich, 1,45 m ein langes Spielfeld.", en: "Length of the cabinet from the front edge to the back: 1.15 m short, 1.3 m usual, 1.45 m a long playfield." } },
    slope: { type: "number", label: { de: "Neigung", en: "Slope" }, min: 3, max: 8, step: 0.5, default: 6.5, unit: "°",
      describe: { de: "Wie steil das Spielfeld nach hinten ansteigt: 3° flach wie bei alten Automaten, 6,5° üblich, 8° steil für schnelle Kugeln.", en: "How steeply the playfield rises towards the back: 3° flat as on old machines, 6.5° usual, 8° steep for fast balls." } },
    backbox: { type: "number", label: { de: "Kopfhöhe", en: "Backbox height" }, min: 0.55, max: 0.95, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Höhe des Kopfs mit der Rückscheibe über dem Kasten: 0,55 m ein flacher alter Kopf, 0,8 m üblich, 0,95 m ein hoher Kopf mit großer Scheibe.", en: "Height of the backbox with the backglass above the cabinet: 0.55 m a low old backbox, 0.8 m usual, 0.95 m a tall backbox with a large backglass." } },
    bumpers: { type: "number", label: { de: "Pilze", en: "Bumpers" }, min: 1, max: 5, step: 1, default: 3,
      describe: { de: "Leuchtende Pilze im oberen Spielfeld, von denen die Kugel abprallt: 1 ein einzelner, 3 üblich im Dreieck, 5 ein voller Haufen.", en: "Glowing bumpers in the upper playfield that the ball bounces off: 1 a single one, 3 usual in a triangle, 5 a full cluster." } },
    colour: { type: "color", label: { de: "Kasten", en: "Cabinet" }, default: "#b8232f",
      describe: { de: "Farbe von Kasten und Kopf: Rot #b8232f, Schwarz #222326, Holzbraun #6b4a2e, Blau #2b4fa0.", en: "Colour of the cabinet and the backbox: red #b8232f, black #222326, wood brown #6b4a2e, blue #2b4fa0." } },
    playfield: { type: "color", label: { de: "Spielfeld", en: "Playfield" }, default: "#2f6fd0",
      describe: { de: "Farbe des Spielfelds unter dem Glas: Blau #2f6fd0, Gelb #e8c35a, Violett #7a3fc4, Grün #2f9a5a.", en: "Colour of the playfield under the glass: blue #2f6fd0, yellow #e8c35a, violet #7a3fc4, green #2f9a5a." } },
    glow: { type: "color", label: { de: "Leuchten", en: "Lights" }, default: "#ffd24a",
      describe: { de: "Leuchtfarbe der Rückscheibe, der Pilzkappen, der Münzschlitze und der Flipperknöpfe: Gelb #ffd24a, Orange #ffb43a, Pink #ff4fa3.", en: "Glow colour of the backglass, the bumper caps, the coin slots and the flipper buttons: yellow #ffd24a, orange #ffb43a, pink #ff4fa3." } },
  },
  presets: {
    "electro-mechanical": { label: { de: "Elektromechanisch", en: "Electro-mechanical" }, values: { width: 0.64, slope: 4, backbox: 0.58, bumpers: 4, colour: "#6b4a2e", playfield: "#e8c35a" } },
    "wide-body": { label: { de: "Breitbau", en: "Wide body" }, values: { width: 0.78, length: 1.42, backbox: 0.9, bumpers: 5, colour: "#222326", playfield: "#7a3fc4", glow: "#ff4fa3" } },
    "home": { label: { de: "Für zu Hause", en: "Home" }, values: { width: 0.64, length: 1.18, backbox: 0.62, bumpers: 2, playfield: "#2f9a5a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 5000, drawCalls: 5 },
  build(p) {
    // Five draw calls: the painted cabinet and backbox, the playfield, steel fittings, the lights and the glass.
    // Mostly a hollow wooden box: about 230 kg per cubic metre
    const kasten = material("paint", p.colour, 1, 230), feld = material("paint", p.playfield, 1, 230, { plain: true });
    const stahl = material("metal", "#b4b7bc"), licht = material("glow", p.glow), glas = material("glass", "#dcecf0");
    glas.side = DoubleSide;
    const t = new Parts();
    const W = p.width, Lc = p.length, zf = Lc / 2, zb = -Lc / 2, sw = 0.02, iw = W - 2 * sw;
    const s = (p.slope * Math.PI) / 180, y0 = 0.62, ytf = 0.88, bd = 0.24, zk = zb + bd;
    const ytb = ytf + (zf - zk) * Math.tan(s), pf = 0.07;

    // The side profile (z, y): the top edge rises from the front to the backbox, the playfield lies pf below it
    const platte = (pts: [number, number][], w: number, x: number) =>
      new ExtrudeGeometry(new Shape(pts.map(([z, y]) => new Vector2(-z, y))), { depth: w, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x, 0, 0);
    const innen: [number, number][] = [[zb, y0], [zf, y0], [zf, ytf], [zf - sw, ytf], [zf - sw, ytf - pf], [zk, ytb - pf], [zk, ytb], [zb, ytb]];
    t.add(kasten, platte(innen, iw, -iw / 2));
    const wand: [number, number][] = [[zb, y0], [zf, y0], [zf, ytf], [zk, ytb], [zb, ytb]];
    for (const k of [-1, 1]) t.add(kasten, platte(wand, sw, k > 0 ? iw / 2 : -W / 2));

    // A point on the playfield: d back from its front edge, x across, lifted h above it
    const lp = (zf - sw - zk) / Math.cos(s);
    const feldPunkt = (x: number, d: number, h: number): [number, number, number] =>
      [x, ytf - pf + d * Math.sin(s) + h * Math.cos(s), zf - sw - d * Math.cos(s) + h * Math.sin(s)];

    // The playfield, the glass over it and the steel rails on the side walls
    {
      const [, y, z] = feldPunkt(0, lp / 2, 0.004);
      t.add(feld, new BoxGeometry(iw, 0.008, lp).rotateX(s).translate(0, y, z));
      const [, gy, gz] = feldPunkt(0, lp / 2, pf - 0.012);
      t.add(glas, new PlaneGeometry(iw, lp).rotateX(-Math.PI / 2 + s).translate(0, gy, gz));
      const [, ry, rz] = feldPunkt(0, lp / 2, pf + 0.006);
      for (const k of [-1, 1]) t.add(stahl, rounded(sw + 0.006, 0.012, lp, 0.004).rotateX(s).translate(k * (W / 2 - sw / 2), ry, rz));
      // The lockdown bar across the front edge
      t.add(stahl, rounded(W + 0.01, 0.022, 0.07, 0.006, 0, ytf + 0.011, zf - 0.03));
    }

    // Two flippers near the front, turned in towards the drain
    for (const k of [-1, 1]) {
      const [fx, fy, fz] = feldPunkt(k * 0.085, 0.16, 0.014);
      t.add(stahl, new BoxGeometry(0.075, 0.02, 0.022).translate(-k * 0.0375, 0, 0).rotateY(k * 0.45).rotateX(s).translate(fx, fy, fz));
    }
    // Two glowing slingshots above the flippers, triangles that point at the drain
    for (const k of [-1, 1]) {
      const [gx, gy, gz] = feldPunkt(k * (iw / 2 - 0.09), 0.3, 0.003);
      const dreieck = new Shape([new Vector2(0, 0), new Vector2(0, 0.14), new Vector2(-k * 0.05, 0.03)]);
      t.add(licht, new ExtrudeGeometry(dreieck, { depth: 0.022, bevelEnabled: false }).rotateX(-Math.PI / 2).rotateX(s).translate(gx, gy, gz));
    }
    // The bumpers in the upper playfield: a steel body under a glowing cap
    const n = Math.round(p.bumpers), sp = Math.min(0.1, iw * 0.15);
    const lagen: [number, number][][] = [[[0, 0]], [[-1, 0], [1, 0]], [[-1, 0], [1, 0], [0, -1]], [[-1, 0], [1, 0], [0, -1], [0, 1]],
      [[-1, 0], [1, 0], [0, -1], [-1.6, 1], [1.6, 1]]];
    for (const [u, v] of lagen[n - 1]) {
      const d = lp * 0.62 + v * sp;
      const [bx, by, bz] = feldPunkt(u * sp, d, 0.025);
      t.add(stahl, new CylinderGeometry(0.035, 0.04, 0.05, 16).rotateX(s).translate(bx, by, bz));
      const [, cy, cz] = feldPunkt(u * sp, d, 0.056);
      t.add(licht, new CylinderGeometry(0.044, 0.044, 0.012, 16).rotateX(s).translate(bx, cy, cz));
    }

    // The plunger at the front right, and a glowing flipper button on each side wall
    t.add(stahl, new CylinderGeometry(0.007, 0.007, 0.08, 8).rotateX(Math.PI / 2).translate(iw / 2 - 0.05, ytf - 0.09, zf + 0.04));
    t.add(stahl, new CylinderGeometry(0.018, 0.018, 0.03, 12).rotateX(Math.PI / 2).translate(iw / 2 - 0.05, ytf - 0.09, zf + 0.085));
    for (const k of [-1, 1]) t.add(licht, new CylinderGeometry(0.014, 0.014, 0.016, 12).rotateZ(Math.PI / 2).translate(k * (W / 2 + 0.008), ytf - 0.07, zf - 0.12));

    // The coin door on the front: a steel plate with two glowing coin slots
    {
      const dw = Math.min(0.3, iw - 0.16), dh = 0.18, dy = y0 + 0.12;
      t.add(stahl, rounded(dw, dh, 0.012, 0.004, -0.04, dy, zf + 0.006));
      for (const k of [-1, 1]) t.add(licht, rounded(0.04, 0.06, 0.008, 0.003, -0.04 + k * dw * 0.25, dy + 0.02, zf + 0.014));
    }

    // Four steel legs with levelling feet under the corners
    for (const kx of [-1, 1]) for (const kz of [-1, 1]) {
      const x = kx * (W / 2 - 0.03), z = kz > 0 ? zf - 0.06 : zb + 0.06;
      t.add(stahl, new BoxGeometry(0.05, y0 - 0.02, 0.05).translate(x, 0.02 + (y0 - 0.02) / 2, z));
      t.add(stahl, new CylinderGeometry(0.022, 0.022, 0.02, 12).translate(x, 0.01, z));
    }

    // The backbox on the back of the cabinet: the glowing backglass above a steel speaker strip
    {
      const bh = p.backbox;
      t.add(kasten, rounded(W, bh, bd, 0.01, 0, ytb + bh / 2, zb + bd / 2));
      const gh = bh - 0.17;
      t.add(licht, new BoxGeometry(W - 0.08, gh, 0.004).translate(0, ytb + bh - 0.04 - gh / 2, zk + 0.002));
      t.add(stahl, rounded(W - 0.08, 0.08, 0.006, 0.003, 0, ytb + 0.07, zk + 0.003));
    }
    return t.group();
  },
});
