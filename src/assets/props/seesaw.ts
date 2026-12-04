import { CylinderGeometry, Quaternion, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

/** A round tube of radius r from a to b. */
function tube(r: number, a: Vector3, b: Vector3, segments = 10) {
  const d = b.clone().sub(a), g = new CylinderGeometry(r, r, d.length(), segments);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

export const seesaw = defineAsset({
  id: "seesaw", category: "props",
  title: { de: "Wippe", en: "Seesaw" },
  description: {
    de: "Eine Spielplatzwippe: ein langes Holzbrett mit zwei Sitzen und Haltegriffen, das auf einer Achse über einem Stahlgestell oder einem liegenden Baumstamm kippt.",
    en: "A playground seesaw: a long wooden board with two seats and hand grips that tilts on an axle above a steel frame or a lying log.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 2.4, max: 4, step: 0.05, default: 3, unit: "m",
      describe: { de: "Länge des Bretts entlang x: 2,4 m für Kleinkinder, 3 m üblich, 4 m eine lange Wippe.", en: "Length of the board along x: 2.4 m for toddlers, 3 m usual, 4 m a long seesaw." } },
    height: { type: "number", label: { de: "Achshöhe", en: "Axle height" }, min: 0.4, max: 0.75, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Höhe der Achse über dem Boden; je höher, desto weiter kippt das Brett: 0,4 m niedrig, 0,6 m üblich, 0,75 m hoch.", en: "Height of the axle above the floor; the higher, the further the board tilts: 0.4 m low, 0.6 m usual, 0.75 m high." } },
    width: { type: "number", label: { de: "Brettbreite", en: "Board width" }, min: 0.18, max: 0.35, step: 0.01, default: 0.24, unit: "m",
      describe: { de: "Breite des Bretts entlang z: 0,18 m schmal, 0,24 m üblich, 0,35 m breit.", en: "Width of the board along z: 0.18 m narrow, 0.24 m usual, 0.35 m wide." } },
    grip: { type: "number", label: { de: "Griffhöhe", en: "Grip height" }, min: 0.15, max: 0.4, step: 0.01, default: 0.25, unit: "m",
      describe: { de: "Höhe der Haltegriffe über dem Brett: 0,15 m niedrig, 0,25 m üblich, 0,4 m hoch für kleine Kinder.", en: "Height of the hand grips above the board: 0.15 m low, 0.25 m usual, 0.4 m high for small children." } },
    stand: { type: "choice", label: { de: "Gestell", en: "Stand" }, options: ["frame", "log"],
      labels: { frame: { de: "Stahlgestell", en: "Steel frame" }, log: { de: "Baumstamm", en: "Log" } }, default: "frame",
      describe: { de: "Worauf die Achse ruht: zwei Stahlböcke mit Bodenrohren oder ein liegender Baumstamm mit zwei Stahllaschen.", en: "What the axle rests on: two steel A-frames with floor rails, or a lying log with two steel brackets." } },
    grips: { type: "boolean", label: { de: "Haltegriffe", en: "Grips" }, default: true,
      describe: { de: "Ein Haltebügel vor jedem Sitz; ohne ihn hält man sich am Brett fest.", en: "A grip bar in front of each seat; without it, riders hold on to the board." } },
    board: { type: "color", label: { de: "Brett", en: "Board" }, default: "#b0844e",
      describe: { de: "Farbe von Brett und Sitzen: Kiefer #b0844e, Lärche #9a6438, grün lackiert #4f7a3a.", en: "Colour of the board and seats: pine #b0844e, larch #9a6438, green paint #4f7a3a." } },
    steel: { type: "color", label: { de: "Stahl", en: "Steel" }, default: "#c0392b",
      describe: { de: "Farbe von Gestell, Achse und Griffen: Rot #c0392b, Blau #2f5d9a, Gelb #e0b22e.", en: "Colour of the frame, axle and grips: red #c0392b, blue #2f5d9a, yellow #e0b22e." } },
  },
  presets: {
    playground: { label: { de: "Spielplatz", en: "Playground" }, values: { stand: "frame" } },
    rustic: { label: { de: "Waldspielplatz", en: "Forest playground" }, values: { stand: "log", length: 3.4, width: 0.28, board: "#9a6438", steel: "#4a4d50" } },
    toddler: { label: { de: "Für Kleinkinder", en: "Toddler" }, values: { length: 2.4, height: 0.42, grip: 0.36, steel: "#e0b22e", board: "#4f7a3a" } },
    long: { label: { de: "Lange Wippe", en: "Long seesaw" }, values: { length: 4, height: 0.72, width: 0.3, steel: "#2f5d9a" } },
  },
  rig: { tilt: { label: { de: "Kippen", en: "Tilt" }, type: "rotate", axis: [0, 0, 1], min: -30, max: 30 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 3000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.board, 1, undefined, { grain: "part" });
    const stahl = material("metal", p.steel, 1);
    const t = new Parts();
    const L = p.length, H = p.height, w = p.width, rs = 0.04, tb = 0.045, rt = 0.025;
    const oben = H + rs + tb;

    if (p.stand === "frame") {
      // Two inverted-V legs beside the board, each on a floor rail, tied across at the feet
      const zs = w / 2 + 0.07, s = H * 0.6;
      for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) t.add(stahl, tube(rt, new Vector3(sx * s, rt, sz * zs), new Vector3(0, H, sz * zs)));
        t.add(stahl, tube(rt, new Vector3(-s - 0.06, rt, sz * zs), new Vector3(s + 0.06, rt, sz * zs)));
      }
      for (const sx of [-1, 1]) t.add(stahl, tube(rt, new Vector3(sx * s, rt, -zs), new Vector3(sx * s, rt, zs)));
      t.add(stahl, tube(0.022, new Vector3(0, H, -zs - 0.04), new Vector3(0, H, zs + 0.04)));
    } else {
      // A log lying across under the board, two steel brackets on top holding the axle
      const r = Math.min(0.24, H * 0.42), lang = w + 0.5;
      const stamm = material("wood", "#7a5a3c", 1, undefined, { grain: "part" });
      t.add(stamm, grained(new CylinderGeometry(r, r, lang, 20).rotateX(Math.PI / 2).translate(0, r, 0), "z", [0, r, 0]));
      const zs = w / 2 + 0.03;
      for (const sz of [-1, 1]) t.add(stahl, rounded(0.12, H + 0.05 - (2 * r - 0.03), 0.012, 0.002, 0, (H + 0.05 + 2 * r - 0.03) / 2, sz * zs, 1));
      t.add(stahl, tube(0.022, new Vector3(0, H, -zs - 0.03), new Vector3(0, H, zs + 0.03)));
    }

    // Board, seats and grips tilt about the axle; the low end stops just above the floor
    let max = 30;
    while (max > 1 && H + rs * Math.cos((max * Math.PI) / 180) - (L / 2) * Math.sin((max * Math.PI) / 180) < 0.03) max -= 0.5;
    const brett = t.moving("tilt", 0, H, 0, { min: -max, max });
    brett.add(stahl, tube(rs, new Vector3(0, H, -w / 2), new Vector3(0, H, w / 2), 14));
    brett.add(holz, grained(rounded(L, tb, w, 0.01, 0, H + rs + tb / 2, 0, 2), "x"));
    for (const sx of [-1, 1]) {
      brett.add(holz, grained(rounded(0.34, 0.035, w, 0.012, sx * (L / 2 - 0.2), oben + 0.0175, 0, 2), "x"));
      if (!p.grips) continue;
      const xg = sx * (L / 2 - 0.52), zg = w / 2 - 0.035;
      for (const sz of [-1, 1]) brett.add(stahl, tube(0.016, new Vector3(xg, oben - 0.005, sz * zg), new Vector3(xg, oben + p.grip, sz * zg)));
      brett.add(stahl, tube(0.018, new Vector3(xg, oben + p.grip, -w / 2 - 0.06), new Vector3(xg, oben + p.grip, w / 2 + 0.06)));
    }
    return t.group();
  },
});
