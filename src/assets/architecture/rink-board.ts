import { BoxGeometry, BufferGeometry, DoubleSide, PlaneGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const rinkBoard = defineAsset({
  id: "rink-board", category: "architecture",
  title: { de: "Bande", en: "Rink boards" },
  description: {
    de: "Ein Stück Eisbahnbande für Eishockeyhallen und Eislaufbahnen: weiße Wand mit gelber Trittleiste unten und Handlauf oben, dahinter ein Stahlrahmen mit Streben zum Boden, darüber auf Wunsch Plexiglasscheiben zwischen Pfosten oder ohne Pfosten; gerade oder als Eckbogen, mit einer Spielerbanktür, die nach hinten aufschwingt.",
    en: "A section of ice rink boards for hockey arenas and skating rinks: a white wall with a yellow kick plate at the bottom and a cap rail on top, a steel frame with braces to the floor behind it, and if you like acrylic glass panes above, between posts or seamless; straight or as a corner curve, with a player bench door that swings back.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 2, max: 8, step: 0.1, default: 6, unit: "m",
      describe: { de: "Länge des Stücks entlang der Bande, in Felder von etwa 2 m geteilt: 6 m üblich, 2 m ein einzelnes Feld, 8 m ein langes Stück.", en: "Length of the section along the boards, split into bays of about 2 m: 6 m usual, 2 m a single bay, 8 m a long section." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.9, max: 1.22, step: 0.01, default: 1.07, unit: "m",
      describe: { de: "Höhe der Bande über dem Eis: 1,07 m im Eishockey, 0,9 m an einer Lauffläche für Kinder, 1,22 m an manchen Hallen.", en: "Height of the boards above the ice: 1.07 m in ice hockey, 0.9 m at a children's skating area, 1.22 m in some arenas." } },
    glass: { type: "number", label: { de: "Glashöhe", en: "Glass height" }, min: 0, max: 2.4, step: 0.05, default: 1.5, unit: "m",
      describe: { de: "Höhe der Scheiben über der Bande: 1,5 m an den Längsseiten, 2,4 m hinter den Toren, 0 ohne Glas wie auf einer offenen Eisbahn.", en: "Height of the panes above the boards: 1.5 m along the sides, 2.4 m behind the goals, 0 for no glass as on an open rink." } },
    framing: { type: "choice", label: { de: "Scheibenhalter", en: "Glass framing" }, options: ["posts", "seamless"],
      labels: { posts: { de: "Pfosten", en: "Posts" }, seamless: { de: "ohne Pfosten", en: "Seamless" } }, default: "posts",
      describe: { de: "Pfosten: schmale Metallpfosten zwischen den Scheiben. Ohne Pfosten: die Scheiben stehen dicht nebeneinander, nur unten gehalten.", en: "Posts: slim metal posts between the panes. Seamless: the panes stand close together, held only at the bottom." } },
    bend: { type: "number", label: { de: "Bogen", en: "Bend" }, min: 0, max: 90, step: 1, default: 0, unit: "°",
      describe: { de: "Wie weit sich das Stück zum Eis hin biegt: 0° gerade, 90° eine ganze Ecke der Eisbahn.", en: "How far the section curves towards the ice: 0° straight, 90° a whole corner of the rink." } },
    door: { type: "boolean", label: { de: "Tür", en: "Door" }, default: false,
      describe: { de: "An: im mittleren Feld eine 0,9 m breite Tür zur Spielerbank (bei gerader Felderzahl im Feld rechts der Mitte), ohne Glas darüber; sie schwingt nach hinten auf (bewegliches Teil „door“).", en: "On: a 0.9 m wide door to the player bench in the middle bay (with an even number of bays, the bay right of the centre), with no glass above it; it swings back (movable part \"door\")." } },
    boardColour: { type: "color", label: { de: "Bandenfarbe", en: "Board colour" }, default: "#f1f1ec",
      describe: { de: "Farbe der Bandenwand: #f1f1ec weiß, #dfe6ea bläuliches Weiß, #2f5d8a blau auf einer Freiluftbahn.", en: "Colour of the board face: #f1f1ec white, #dfe6ea bluish white, #2f5d8a blue on an outdoor rink." } },
    trimColour: { type: "color", label: { de: "Leistenfarbe", en: "Trim colour" }, default: "#e8c21c",
      describe: { de: "Farbe von Trittleiste und Handlauf: #e8c21c gelb, #f1f1ec weiß, #2a5bb0 blau.", en: "Colour of the kick plate and the cap rail: #e8c21c yellow, #f1f1ec white, #2a5bb0 blue." } },
  },
  presets: {
    "hockey-side": { label: { de: "Längsseite", en: "Hockey side" }, values: { glass: 1.5 } },
    "hockey-end": { label: { de: "Hinter dem Tor", en: "Behind the goal" }, values: { glass: 2.4, length: 8 } },
    corner: { label: { de: "Ecke", en: "Corner" }, values: { bend: 90, length: 8, glass: 2.4, framing: "seamless" } },
    "bench-door": { label: { de: "Spielerbank", en: "Bench door" }, values: { length: 4, glass: 0, door: true } },
    "open-rink": { label: { de: "Freiluftbahn", en: "Open rink" }, values: { glass: 0, height: 0.9, boardColour: "#2f5d8a", trimColour: "#f1f1ec" } },
  },
  rig: { door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 90 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 6 },
  build(p) {
    // Draw calls: boards, trim, steel, glass; the door adds its board and trim
    const wand = material("plastic", p.boardColour, 1, 300), leiste = material("plastic", p.trimColour, 1, 300);
    const stahl = material("metal", "#8c9196", 1, 1500), glas = material("glass", "#d8e8ee");
    glas.side = DoubleSide;
    const t = new Parts();
    const L = p.length, H = p.height, G = p.glass >= 0.05 ? p.glass : 0, D = 0.06, cap = 0.035, kick = 0.25;
    // The boards follow an arc of `bend` degrees towards the ice (+z); s runs along the boards from -L/2 to L/2
    const th = (p.bend * Math.PI) / 180, R = th > 1e-3 ? L / th : Infinity;
    const at = (s: number): [number, number, number] => (R === Infinity ? [s, 0, 0] : [R * Math.sin(s / R), 0, R * (1 - Math.cos(s / R))]);
    const n = Math.max(1, Math.round(L / 2)), w = L / n, tuer = p.door ? Math.floor(n / 2) : -1;
    // A facet is the chord from s0 to s1; f() moves geometry built along local x (z towards the ice) onto it
    const facet = (s0: number, s1: number) => {
      const a = at(s0), b = at(s1), len = Math.hypot(b[0] - a[0], b[2] - a[2]), phi = Math.atan2(b[2] - a[2], b[0] - a[0]);
      return { len, f: (g: BufferGeometry) => g.rotateY(-phi).translate((a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2) };
    };
    const box = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    // One stretch of wall from x0 to x1 in facet coordinates: board, kick plate, cap rail and two back rails
    const wandStueck = (into: Parts | ReturnType<Parts["moving"]>, f: (g: BufferGeometry) => BufferGeometry, x0: number, x1: number, rahmen: boolean, y0 = 0) => {
      const l = x1 - x0, m = (x0 + x1) / 2;
      into.add(wand, f(box(l, H - cap - y0, D, m, y0 + (H - cap - y0) / 2, 0)));
      into.add(leiste, f(box(l, kick - y0, 0.012, m, y0 + (kick - y0) / 2, D / 2 + 0.006)));
      into.add(leiste, f(rounded(l, cap, rahmen ? 0.15 : D + 0.012, 0.008, m, H - cap / 2, rahmen ? -0.015 : 0.006, 1)));
      if (rahmen) for (const y of [0.12, H - 0.12]) into.add(stahl, f(box(l, 0.04, 0.03, m, y, -D / 2 - 0.015)));
    };
    const joints: number[] = [];
    for (let i = 0; i < n; i++) {
      const s0 = -L / 2 + i * w, s1 = s0 + w;
      joints.push(s0);
      if (i === tuer) {
        // The door bay stays one flat chord: two short walls beside a 0.9 m opening, the door hinged on the left at the back
        const { len, f } = facet(s0, s1), d = Math.min(0.9, len - 0.6);
        wandStueck(t, f, -len / 2 - 0.005, -d / 2, true);
        wandStueck(t, f, d / 2, len / 2 + 0.005, true);
        const a = at(s0), b = at(s1), phi = Math.atan2(b[2] - a[2], b[0] - a[0]), c = [(a[0] + b[0]) / 2, (a[2] + b[2]) / 2];
        const hx = -d / 2 + 0.01, hz = -D / 2;
        const g = t.moving("door", c[0] + hx * Math.cos(phi) - hz * Math.sin(phi), 0, c[1] + hx * Math.sin(phi) + hz * Math.cos(phi));
        wandStueck(g, f, -d / 2 + 0.01, d / 2 - 0.01, false, 0.015);
        // Two hinge plates on the left jamb and a latch on the right
        for (const y of [0.25, H - 0.3]) t.add(stahl, f(box(0.06, 0.1, 0.006, -d / 2, y, -D / 2 - 0.003)));
        t.add(stahl, f(box(0.05, 0.06, 0.008, d / 2, H * 0.6, -D / 2 - 0.004)));
        continue;
      }
      // Curved bays are split into facets of at most 4°, so boards and panes hug the arc
      const m = R === Infinity ? 1 : Math.max(1, Math.ceil(w / R / ((4 * Math.PI) / 180)));
      for (let k = 0; k < m; k++) {
        const { len, f } = facet(s0 + (k * w) / m, s0 + ((k + 1) * w) / m);
        wandStueck(t, f, -len / 2 - 0.004, len / 2 + 0.004, true);
        // The panes stand in the cap rail; with posts they stop 3 cm short of each post
        if (G > 0) {
          const l0 = k === 0 && p.framing === "posts" ? 0.03 : 0.005, l1 = k === m - 1 && p.framing === "posts" ? 0.03 : 0.005;
          const pw = len - l0 - l1;
          t.add(glas, f(new PlaneGeometry(pw, G + 0.02).translate(-len / 2 + l0 + pw / 2, H - 0.02 + (G + 0.02) / 2, -0.02)));
        }
      }
    }
    joints.push(L / 2);
    // At every bay joint an upright with a brace to a foot plate 0.5 m behind, and a glass post on the cap rail
    for (const s of joints) {
      const e = 0.01, { f } = facet(s - e, s + e);
      t.add(stahl, f(box(0.05, H - cap - 0.02, 0.04, 0, (H - cap - 0.02) / 2, -D / 2 - 0.05)));
      const y1 = 0.65 * H, z1 = -D / 2 - 0.07, z0 = -0.55, ln = Math.hypot(y1, z1 - z0);
      t.add(stahl, f(box(0.04, 0.03, ln, 0, 0, 0).rotateX(-Math.atan2(y1, z1 - z0)).translate(0, y1 / 2, (z0 + z1) / 2)));
      t.add(stahl, f(box(0.12, 0.008, 0.14, 0, 0.004, z0)));
      if (G > 0 && p.framing === "posts") t.add(stahl, f(box(0.05, G + 0.01, 0.05, 0, H + (G + 0.01) / 2, -0.02)));
    }
    return t.group();
  },
});
