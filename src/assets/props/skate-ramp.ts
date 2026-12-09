import { CylinderGeometry, ExtrudeGeometry, Shape, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const skateRamp = defineAsset({
  id: "skate-ramp", category: "props",
  title: { de: "Skaterampe", en: "Skate ramp" },
  description: {
    de: "Eine Rampe für den Skatepark: eine gebogene oder gerade Fahrfläche aus Sperrholz zwischen zwei gestrichenen Seitenwänden, oben ein Podest mit einem Stahlrohr an der Kante; als Quarterpipe, Bank oder kleine Absprungrampe.",
    en: "A ramp for a skate park: a curved or straight plywood riding surface between two painted side walls, a deck on top with a steel pipe along the edge; as a quarter pipe, a bank or a small kicker.",
  },
  params: {
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["quarter", "bank", "kicker"],
      labels: { quarter: { de: "Quarterpipe", en: "Quarter pipe" }, bank: { de: "Bank, gerade Schräge", en: "Bank, straight slope" }, kicker: { de: "Absprungrampe ohne Podest", en: "Kicker without deck" } }, default: "quarter",
      describe: { de: "Die Form der Fahrfläche: eine Quarterpipe biegt sich im Viertelkreis nach oben, eine Bank steigt gerade an, eine Absprungrampe ist gebogen und endet ohne Podest an einer senkrechten Rückwand.", en: "The shape of the riding surface: a quarter pipe curves up along a quarter circle, a bank rises in a straight slope, a kicker is curved and ends at an upright back wall without a deck." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 2, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Höhe der Oberkante über dem Boden: 0,4 m eine Absprungrampe, 1,2 m eine Quarterpipe im Park, 2 m eine hohe Rampe mit senkrechtem Stück oben.", en: "Height of the top edge above the floor: 0.4 m a kicker, 1.2 m a park quarter pipe, 2 m a tall ramp with an upright part at the top." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 1, max: 3.5, step: 0.05, default: 1.8, unit: "m",
      describe: { de: "Radius der Krümmung: 1,2 m eng und steil, 1,8 m üblich, 3 m weich und lang. Ist die Rampe höher als der Radius, endet sie oben senkrecht.", en: "Radius of the curve: 1.2 m tight and steep, 1.8 m usual, 3 m smooth and long. A ramp taller than its radius ends upright at the top." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 1.2, max: 4, step: 0.05, default: 2.4, unit: "m",
      describe: { de: "Breite der Fahrfläche: 1,2 m eine Platte, 2,4 m üblich, 4 m eine breite Rampe für mehrere Fahrer.", en: "Width of the riding surface: 1.2 m one sheet, 2.4 m usual, 4 m a wide ramp for several riders." } },
    deck: { type: "number", label: { de: "Podest", en: "Deck" }, min: 0.3, max: 1.5, step: 0.05, default: 0.9, unit: "m",
      describe: { de: "Tiefe des Podests oben, auf dem man steht und losfährt: 0,3 m schmal, 0,9 m üblich, 1,5 m breit. Eine Absprungrampe hat keins.", en: "Depth of the deck on top where riders stand and drop in: 0.3 m narrow, 0.9 m usual, 1.5 m wide. A kicker has none." } },
    coping: { type: "boolean", label: { de: "Coping", en: "Coping" }, default: true,
      describe: { de: "Ein Stahlrohr entlang der Oberkante, über das man mit den Achsen rutscht.", en: "A steel pipe along the top edge that riders grind with their trucks." } },
    top: { type: "choice", label: { de: "Belag", en: "Surface" }, options: ["plywood", "skatelite"],
      labels: { plywood: { de: "Sperrholz", en: "Plywood" }, skatelite: { de: "Kunststoffplatte", en: "Skatelite" } }, default: "plywood",
      describe: { de: "Woraus die Fahrfläche ist: helles Sperrholz mit Maserung oder eine glatte, dunkle Kunststoffplatte.", en: "What the riding surface is made of: light plywood with its grain, or a smooth dark composite sheet." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#c8a46e",
      describe: { de: "Farbe von Sperrholz oder Platte: Birke #c8a46e, verwittert #9a8a70, Kunststoff dunkel #3a3634.", en: "Colour of the plywood or sheet: birch #c8a46e, weathered #9a8a70, dark composite #3a3634." } },
    sides: { type: "color", label: { de: "Seitenwände", en: "Side walls" }, default: "#2f5d9a",
      describe: { de: "Anstrich der Seitenwände und der Rückwand: Blau #2f5d9a, Rot #b8402e, Schwarz #2a2a2c, Grau #7a7e82.", en: "Paint of the side walls and the back wall: blue #2f5d9a, red #b8402e, black #2a2a2c, grey #7a7e82." } },
  },
  presets: {
    "quarter-pipe": { label: { de: "Quarterpipe", en: "Quarter pipe" }, values: { shape: "quarter" } },
    "vert": { label: { de: "Hohe Rampe", en: "Vert ramp" }, values: { height: 2, radius: 1.6, width: 3.6, deck: 1.2, top: "skatelite", wood: "#3a3634", sides: "#2a2a2c" } },
    "bank": { label: { de: "Bank", en: "Bank" }, values: { shape: "bank", height: 0.9, width: 1.8, deck: 0.6, sides: "#7a7e82" } },
    "kicker": { label: { de: "Absprungrampe", en: "Kicker" }, values: { shape: "kicker", height: 0.45, radius: 1.4, width: 1.2, coping: false, sides: "#b8402e" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 3000, drawCalls: 3 },
  build(p) {
    const belag = p.top === "skatelite" ? material("plastic", p.wood, 1, 1300) : material("wood", p.wood, 1, 650, { grain: "part" });
    const farbe = material("paint", p.sides, 1, 650);
    const stahl = material("metal", "#9a9ea4", 1);
    const t = new Parts();
    const H = p.height, R = p.radius, W = p.width, pt = 0.018, sk = 0.004, r = 0.03;
    const knick = p.shape === "kicker", rohr = p.coping;
    // The surface in profile, v from 0 (toe) to 1 (lip): u runs back from the toe, y up. Quarter pipe and kicker: a
    // circle of radius R, upright above y = R; bank: a straight slope no steeper than 45°
    const th = H <= R ? Math.acos(1 - H / R) : Math.PI / 2, senk = Math.max(0, H - R);
    const Lt = p.shape === "bank" ? Math.max(R * Math.sin(th), H) : R * Math.sin(th);
    const bogen = R * th, S = p.shape === "bank" ? Math.hypot(Lt, H) : bogen + senk;
    const profil = (v: number): [number, number] => {
      const s = v * S;
      if (p.shape === "bank") return [(Lt * s) / S, (H * s) / S];
      if (s <= bogen) { const a = s / R; return [R * Math.sin(a), R - R * Math.cos(a)]; }
      return [R, R + s - bogen];
    };
    const Dk = knick ? 0 : p.deck, L = Lt + Dk, z0 = L / 2;
    // Riding surface: a sheet 4 mm above the profile (it starts on the steel toe plate), more rings where it bends
    const n = p.shape === "bank" ? 2 : 32;
    t.add(belag, grained(grid(2, n, (a, v) => { const [u, y] = profil(v); return new Vector3(-W / 2 + a * W, y + sk, z0 - u); }, () => new Vector3(0, 1, 1)), "x"));
    // Steel toe plate where the surface meets the floor
    t.box(stahl, W, sk, 0.12, 0, sk / 2, z0 + 0.02);
    // Side walls: the profile down to the floor, painted plywood
    const form = new Shape();
    form.moveTo(0, 0);
    for (let i = 0; i <= n; i++) { const [u, y] = profil(i / n); form.lineTo(u, y + sk); }
    if (Dk > 0) form.lineTo(L, H + sk);
    form.lineTo(L, 0);
    for (const s of [-1, 1]) {
      const g = new ExtrudeGeometry(form, { depth: pt, bevelEnabled: false, curveSegments: 1 });
      g.rotateY(Math.PI / 2).translate(s > 0 ? W / 2 : -W / 2 - pt, 0, z0);
      t.add(farbe, g);
    }
    // Back wall and deck
    t.box(farbe, W, H + sk, pt, 0, (H + sk) / 2, z0 - L + pt / 2);
    if (Dk > 0) {
      const vorn = rohr ? 0.65 * r : 0, tiefe = Dk - vorn - pt;
      t.add(belag, grained(rounded(W, 0.03, tiefe, 0.004, 0, H + sk - 0.015, z0 - Lt - vorn - tiefe / 2, 1), "x"));
    }
    // Coping: a steel pipe along the lip, standing a third of its diameter proud of the surface
    if (rohr) {
      t.add(stahl, new CylinderGeometry(r, r, W + 2 * pt, 16).rotateZ(Math.PI / 2).translate(0, H + sk - 0.3 * r, z0 - Lt + 0.35 * r));
    }
    return t.group();
  },
});
