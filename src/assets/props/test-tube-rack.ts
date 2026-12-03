import { CylinderGeometry, ExtrudeGeometry, Path, Shape, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const testTubeRack = defineAsset({
  id: "test-tube-rack", category: "props",
  title: { de: "Reagenzglasständer", en: "Test tube rack" },
  description: {
    de: "Ein Ständer mit Reagenzgläsern für Labore, Klassenzimmer und Alchemistenstuben: ein Grundbrett, zwei Seitenwangen und ein Brett mit Löchern in einer oder zwei Reihen, darin Reagenzgläser mit runden Böden, zum Teil mit Flüssigkeit gefüllt, auf Wunsch mit Stopfen, und hinten eine Reihe Trockenstäbe mit umgedrehten Gläsern.",
    en: "A rack of test tubes for labs, classrooms and alchemy rooms: a base board, two end boards and a board with holes in one or two rows, in it test tubes with round bottoms, some filled with liquid, with stoppers if you like, and a row of drying pegs at the back with tubes upside down on them.",
  },
  params: {
    places: { type: "integer", label: { de: "Plätze", en: "Places" }, min: 3, max: 12, default: 6,
      describe: { de: "Wie viele Löcher in einer Reihe sind; der Ständer wird so breit: 4 ein kleiner Ständer, 6 üblich in der Schule, 12 ein langer Laborständer.", en: "How many holes there are in a row; the rack grows that wide: 4 a small rack, 6 usual at school, 12 a long lab rack." } },
    rows: { type: "integer", label: { de: "Reihen", en: "Rows" }, min: 1, max: 2, default: 1,
      describe: { de: "Eine Reihe Löcher wie bei einfachen Holzständern oder zwei Reihen hintereinander wie bei Laborständern.", en: "One row of holes as on simple wooden racks, or two rows one behind the other as on lab racks." } },
    length: { type: "number", label: { de: "Glaslänge", en: "Tube length" }, min: 0.1, max: 0.2, step: 0.01, default: 0.15, unit: "m",
      describe: { de: "Länge der Reagenzgläser; der Ständer ist halb so hoch: 0,1 m kleine Gläser, 0,15 m übliche Schulgläser, 0,2 m lange Gläser.", en: "Length of the test tubes; the rack is half as tall: 0.1 m small tubes, 0.15 m usual school tubes, 0.2 m long tubes." } },
    diameter: { type: "number", label: { de: "Glasdurchmesser", en: "Tube diameter" }, min: 0.012, max: 0.03, step: 0.001, default: 0.016, unit: "m",
      describe: { de: "Außendurchmesser der Gläser; die Löcher und ihr Abstand wachsen mit: 0,012 m schmale Gläser, 0,016 m übliche Schulgläser, 0,025 m dicke Gläser.", en: "Outer diameter of the tubes; the holes and their spacing grow with it: 0.012 m narrow tubes, 0.016 m usual school tubes, 0.025 m wide tubes." } },
    filled: { type: "number", label: { de: "Belegung", en: "Occupancy" }, min: 0, max: 1, step: 0.05, default: 0.8,
      describe: { de: "Anteil der Löcher, in denen ein Glas steckt; welche frei bleiben, bestimmt der Zufall: 0 ein leerer Ständer, 0,8 fast voll, 1 jedes Loch besetzt.", en: "Share of the holes that hold a tube; chance decides which stay free: 0 an empty rack, 0.8 almost full, 1 every hole taken." } },
    level: { type: "number", label: { de: "Füllstand", en: "Fill level" }, min: 0, max: 0.7, step: 0.05, default: 0.35,
      describe: { de: "Wie hoch die Flüssigkeit im Mittel steht, als Anteil der Glaslänge; jedes Glas weicht etwas ab, manche bleiben leer: 0 alle Gläser leer, 0,35 ein Drittel voll, 0,7 fast voll.", en: "How high the liquid stands on average, as a share of the tube length; every tube differs a little and some stay empty: 0 all tubes empty, 0.35 a third full, 0.7 almost full." } },
    stoppers: { type: "boolean", label: { de: "Stopfen", en: "Stoppers" }, default: false,
      describe: { de: "An: jedes gefüllte Glas trägt oben einen Gummistopfen. Aus: alle Gläser offen.", en: "On: every filled tube carries a rubber stopper at the top. Off: all tubes open." } },
    pegs: { type: "boolean", label: { de: "Trockenstäbe", en: "Drying pegs" }, default: true,
      describe: { de: "An: hinten steht eine Reihe Holzstäbe, auf ein bis drei davon steckt ein leeres Glas kopfüber zum Trocknen; der Ständer wird tiefer. Aus: ohne Stäbe.", en: "On: a row of pegs stands at the back, one to three of them carry an empty tube upside down to dry; the rack gets deeper. Off: no pegs." } },
    rack: { type: "choice", label: { de: "Ständer", en: "Rack" }, options: ["wood", "plastic"], default: "wood",
      labels: { wood: { de: "Holz", en: "wood" }, plastic: { de: "Kunststoff", en: "plastic" } },
      describe: { de: "Woraus der Ständer ist: Holz mit Maserung wie in alten Laboren oder glatter Kunststoff wie heute.", en: "What the rack is made of: wood with a grain as in old labs, or smooth plastic as today." } },
    colour: { type: "color", label: { de: "Ständerfarbe", en: "Rack colour" }, default: "#b8875a",
      describe: { de: "Farbe des Ständers: #b8875a helles Buchenholz, #6b4a2e dunkle Eiche, #ece9e2 weißer Kunststoff, #3a6fb0 blauer Kunststoff.", en: "Colour of the rack: #b8875a light beech, #6b4a2e dark oak, #ece9e2 white plastic, #3a6fb0 blue plastic." } },
    liquid: { type: "color", label: { de: "Flüssigkeit", en: "Liquid" }, default: "#3f8fd0",
      describe: { de: "Farbe der Flüssigkeit in den Gläsern: #3f8fd0 blau wie Kupfersulfat, #5cae3c grün, #d0453a rot, #e8c23a gelb.", en: "Colour of the liquid in the tubes: #3f8fd0 blue like copper sulphate, #5cae3c green, #d0453a red, #e8c23a yellow." } },
  },
  presets: {
    school: { label: { de: "Schulständer", en: "School rack" }, values: { places: 6, rows: 1, pegs: true, rack: "wood", colour: "#b8875a", liquid: "#3f8fd0" } },
    lab: { label: { de: "Laborständer", en: "Lab rack" }, values: { places: 10, rows: 2, length: 0.12, diameter: 0.014, filled: 0.7, level: 0.4, stoppers: true, pegs: false, rack: "plastic", colour: "#ece9e2", liquid: "#d0453a" } },
    alchemist: { label: { de: "Alchemistenständer", en: "Alchemist's rack" }, values: { places: 4, rows: 1, length: 0.18, diameter: 0.024, filled: 1, level: 0.5, stoppers: true, pegs: false, rack: "wood", colour: "#6b4a2e", liquid: "#5cae3c" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: the rack (boards and pegs), the glass, the liquid, the rubber stoppers.
    // Tubes are drawn as thin shells but liquid fills them solid: effective densities for their mass
    const traeger = p.rack === "wood" ? material("wood", p.colour, 1, undefined, { grain: "level" }) : material("plastic", p.colour, 1, 600);
    const glas = material("plastic", "#cfe2e8", 1, 600), fluessig = material("plastic", p.liquid, 1, 1000), gummi = material("paint", "#a8453a", 1, 1100);
    const t = new Parts();
    const z = rng(seed), zTrocken = rng(seed + 1);
    const L = p.length, D = p.diameter, r = D / 2, seg = D < 0.02 ? 12 : 16;
    // Board sizes: holes 3 mm wider than the tube, 12 mm between neighbouring tubes, 14 mm between the rows
    const ab = D + 0.012, reihe = D + 0.014, dick = 0.012, wange = 0.012, rand = 0.01;
    const breit = p.places * ab + 2 * wange, tiefRegal = p.rows * reihe + 2 * rand, tiefStaebe = p.pegs ? D + 0.016 : 0;
    const tief = tiefRegal + tiefStaebe, yBrett = dick + 0.5 * L, dickBrett = 0.01;
    // The shelf sits at the front; the pegs stand behind it
    const zVorn = tief / 2, zRegal = zVorn - tiefRegal / 2, zStaebe = zVorn - tiefRegal - tiefStaebe / 2;
    const xs = Array.from({ length: p.places }, (_, i) => (i - (p.places - 1) / 2) * ab);
    const zs = Array.from({ length: p.rows }, (_, i) => zRegal + (i - (p.rows - 1) / 2) * reihe);

    // Base board, two end boards up past the shelf, the shelf with its holes
    t.add(traeger, rounded(breit, dick, tief, 0.003, 0, dick / 2, 0));
    const hWange = yBrett + dickBrett + 0.01 - dick;
    for (const s of [-1, 1]) t.add(traeger, rounded(wange, hWange, tief, 0.003, s * (breit / 2 - wange / 2), dick + hWange / 2, 0));
    const regal = new Shape();
    const bx = breit / 2 - wange, bz = tiefRegal / 2;
    regal.moveTo(-bx, -bz); regal.lineTo(bx, -bz); regal.lineTo(bx, bz); regal.lineTo(-bx, bz); regal.lineTo(-bx, -bz);
    for (const x of xs) for (const zr of zs) { const loch = new Path(); loch.absarc(x, zr - zRegal, r + 0.0015, 0, 2 * Math.PI, true); regal.holes.push(loch); }
    // Shape y is z: after rotateX(90°) the board lies flat and the extrusion runs down from its top face
    t.add(traeger, new ExtrudeGeometry(regal, { depth: dickBrett, bevelEnabled: false, curveSegments: seg }).rotateX(Math.PI / 2).translate(0, yBrett + dickBrett, zRegal));

    // A tube in every place that chance fills, standing on the base board, liquid at its own level
    for (const x of xs) for (const zr of zs) {
      const besetzt = z() < p.filled, stand = z(), leer = z() < 0.2;
      if (!besetzt) continue;
      const hoch = p.level > 0 && !leer ? Math.min(0.85 * L, Math.max(1.6 * r, p.level * L * (0.7 + 0.6 * stand))) : 0;
      const [g, f] = roehrchen(L, r, hoch, seg);
      t.add(glas, g.translate(x, dick, zr));
      if (f) t.add(fluessig, f.translate(x, dick, zr));
      if (p.stoppers && f) t.add(gummi, turned([[0.001, L - 0.012], [r * 0.78, L - 0.012], [r * 0.95, L + 0.012], [0.001, L + 0.012]], seg, x, dick, zr));
    }

    // Drying pegs behind the shelf, one behind every place; one to three carry an empty tube upside down
    if (p.pegs) {
      const rp = Math.max(0.0025, r * 0.4), hp = 0.55 * L;
      const umgedreht = new Set<number>();
      const wie = 1 + Math.floor(zTrocken() * Math.min(3, p.places));
      while (umgedreht.size < wie) umgedreht.add(Math.floor(zTrocken() * p.places));
      xs.forEach((x, i) => {
        t.add(traeger, new CylinderGeometry(rp * 0.8, rp, hp, 8).translate(x, dick + hp / 2, zStaebe));
        if (umgedreht.has(i)) t.add(glas, roehrchen(L, r, 0, seg)[0].rotateX(Math.PI).translate(x, dick + L, zStaebe));
      });
    }
    return t.group();
  },
});

/** A test tube of length l and radius r standing at the origin with a round bottom and a rolled lip; liquid up to
 *  height h (0: empty). Returns the glass and the liquid, whose flat top closes the tube where the glass ends. */
function roehrchen(l: number, r: number, h: number, seg: number): [BufferGeometry, BufferGeometry | null] {
  const w = Math.max(0.0008, r * 0.1), boden: [number, number][] = [];
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (i / 4) * (Math.PI / 2); boden.push([Math.max(0.001, r * Math.cos(a)), r + r * Math.sin(a)]); }
  const lippe: [number, number][] = [[r, l - 0.003], [r + 0.0008, l - 0.0015], [r + 0.0008, l], [r - w, l]];
  if (h <= 0) return [turned([...boden, ...lippe, [r - w, r], [0.001, w]], seg), null];
  return [turned([[r, h], ...lippe, [r - w, h]], seg), turned([...boden, [r, h], [0.001, h]], seg)];
}
