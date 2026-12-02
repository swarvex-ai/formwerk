import { BoxGeometry, CircleGeometry, CylinderGeometry, Quaternion, RingGeometry, TorusGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";

// The numbers clockwise from the top, and the radii of a regulation board (451 mm) in metres
const ZAHLEN = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const R_BULL = 0.00635, R_BULLRING = 0.0159, R_TREBLE = 0.099, R_DOUBLE = 0.162, RING = 0.008, R_REG = 0.2255;

// Wire digits on a grid 2 wide and 4 high: each digit is a list of strokes, each stroke a list of points
const bogen = (cx: number, cy: number, r: number, a0: number, a1: number, n = 8): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const OVAL: [number, number][] = Array.from({ length: 17 }, (_, i) => [1 + Math.cos((i * Math.PI) / 8), 2 + 2 * Math.sin((i * Math.PI) / 8)]);
const SECHS: [number, number][][] = [[...bogen(1, 3, 1, 20, 180, 6), [0, 1]], bogen(1, 1, 1, 180, 540, 12)];
const ZIFFERN: [number, number][][][] = [
  [OVAL],
  [[[0.3, 3.2], [1.1, 4], [1.1, 0]]],
  [[...bogen(1, 3, 1, 160, -40, 7), [0, 0], [2, 0]]],
  [[...bogen(1, 3, 1, 150, -90, 7), ...bogen(1, 1, 1, 90, -150, 7)]],
  [[[1.5, 0], [1.5, 4], [0, 1.2], [2, 1.2]]],
  [[[1.9, 4], [0.2, 4], [0.1, 2.1], ...bogen(1, 1.1, 1.05, 125, -150, 9)]],
  SECHS,
  [[[0, 4], [2, 4], [0.6, 0]]],
  [bogen(1, 3.05, 0.95, 0, 360, 12), bogen(1, 1, 1, 0, 360, 12)],
  SECHS.map((s) => s.map(([x, y]): [number, number] => [2 - x, 4 - y])),
];

export const dartboard = defineAsset({
  id: "dartboard", category: "props",
  title: { de: "Dartscheibe", en: "Dartboard" },
  description: { de: "Eine Dartscheibe aus gepresstem Sisal wie im Pub: 20 schwarze und helle Felder, rote und grüne Doppel- und Dreifachringe, Bull, ein Spinnennetz aus Draht und Zahlen aus Draht; wahlweise mit Fangring, auf einem Ständer und mit steckenden Pfeilen.", en: "A pressed sisal dartboard as in a pub: 20 black and light segments, red and green double and treble rings, the bull, a wire spider and wire numbers; optionally with a catch ring, on a stand and with darts stuck in it." },
  params: {
    size: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.3, max: 0.46, step: 0.005, default: 0.45, unit: "m",
      describe: { de: "Durchmesser der Scheibe ohne Fangring: 0,45 m die Turnierscheibe, 0,38 m eine kleine Übungsscheibe, 0,3 m eine Spielzeugscheibe; alle Ringe wachsen mit.", en: "Diameter of the board without the catch ring: 0.45 m the tournament board, 0.38 m a small practice board, 0.3 m a toy board; every ring scales with it." } },
    thickness: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.015, max: 0.05, step: 0.001, default: 0.038, unit: "m",
      describe: { de: "Dicke der Scheibe: 0,038 m Sisal wie im Pub, 0,02 m eine dünne Scheibe aus Kork oder Pappe.", en: "Thickness of the board: 0.038 m sisal as in a pub, 0.02 m a thin board of cork or card." } },
    surround: { type: "number", label: { de: "Fangring", en: "Catch ring" }, min: 0, max: 0.15, step: 0.005, default: 0, unit: "m",
      describe: { de: "Breite des schwarzen Schaumrings um die Scheibe, der daneben geworfene Pfeile fängt: 0 keiner, 0,08 m üblich im Pub, 0,15 m breit für Anfänger.", en: "Width of the black foam ring around the board that catches stray darts: 0 none, 0.08 m usual in a pub, 0.15 m wide for beginners." } },
    mount: { type: "choice", label: { de: "Befestigung", en: "Mount" }, options: ["wall", "stand"], default: "wall",
      labels: { wall: { de: "An der Wand", en: "Wall" }, stand: { de: "Ständer", en: "Stand" } },
      describe: { de: "An der Wand: nur die Scheibe, sie steht auf ihrem Rand, zum Aufhängen setzt man sie in der Szene hoch; Ständer: ein schwarzer Pfosten auf einem Kreuzfuß trägt sie in der Höhe des Bulls.", en: "Wall: the board alone, standing on its rim; raise it in your scene to hang it. Stand: a black post on a cross foot carries it at the height of the bull." } },
    height: { type: "number", label: { de: "Bull-Höhe", en: "Bull height" }, min: 1.2, max: 1.9, step: 0.01, default: 1.73, unit: "m",
      describe: { de: "Höhe der Scheibenmitte über dem Boden beim Ständer: 1,73 m nach den Regeln, 1,37 m für Rollstuhlspieler, 1,2 m für Kinder.", en: "Height of the board centre above the floor on the stand: 1.73 m by the rules, 1.37 m for wheelchair players, 1.2 m for children." } },
    darts: { type: "integer", label: { de: "Pfeile", en: "Darts" }, min: 0, max: 3, default: 3,
      describe: { de: "Wie viele Pfeile in der Scheibe stecken: 0 keiner, 3 eine geworfene Runde.", en: "How many darts are stuck in the board: 0 none, 3 a thrown round." } },
    numbers: { type: "boolean", label: { de: "Zahlen", en: "Numbers" }, default: true,
      describe: { de: "Die Zahlen 1 bis 20 aus Draht auf dem schwarzen Außenring.", en: "The wire numbers 1 to 20 on the black outer ring." } },
    red: { type: "color", label: { de: "Rot", en: "Red" }, default: "#b3242a",
      describe: { de: "Farbe der roten Ringfelder und des Bull-Auges: #b3242a Turnierrot, #2f5fb0 Blau bei Spielzeugscheiben.", en: "Colour of the red ring fields and the bull's eye: #b3242a tournament red, #2f5fb0 blue on toy boards." } },
    green: { type: "color", label: { de: "Grün", en: "Green" }, default: "#1f7a3a",
      describe: { de: "Farbe der grünen Ringfelder und des Bullrings: #1f7a3a Turniergrün, #e0b52a Gelb bei Spielzeugscheiben.", en: "Colour of the green ring fields and the outer bull: #1f7a3a tournament green, #e0b52a yellow on toy boards." } },
    light: { type: "color", label: { de: "Hell", en: "Light" }, default: "#e4d6b0",
      describe: { de: "Farbe der hellen Felder, des Drahts und der Pfeilspitzen: #e4d6b0 Sisal naturhell, #f2efe6 weiß.", en: "Colour of the light segments, the wire and the dart points: #e4d6b0 natural sisal, #f2efe6 white." } },
  },
  presets: {
    pub: { label: { de: "Pub", en: "Pub" }, values: { surround: 0.08 } },
    tournament: { label: { de: "Turnier", en: "Tournament" }, values: { mount: "stand", darts: 0 } },
    "home-stand": { label: { de: "Ständer für zu Hause", en: "Home stand" }, values: { mount: "stand", surround: 0.12, darts: 2 } },
    toy: { label: { de: "Spielzeug", en: "Toy" }, values: { size: 0.3, thickness: 0.02, red: "#2f5fb0", green: "#e0b52a", light: "#f2efe6", numbers: false, darts: 1 } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 10000, drawCalls: 4 },
  build(p, seed) {
    const dunkel = material("paint", "#1d1b19", 1, 900), hell = material("paint", p.light, 1, 900);
    const rot = material("paint", p.red, 1, 900), gruen = material("paint", p.green, 1, 900), t = new Parts();
    const k = p.size / 2 / R_REG, R = p.size / 2, d = p.thickness, w = p.surround, Ra = R + w;
    const stand = p.mount === "stand";
    // Board centre: on its rim against a wall, or at the bull height on the stand, its back 2 cm before the post at z = 0
    const cy = stand ? p.height : Ra, zb = stand ? 0.045 : -d / 2, zf = zb + d;
    const at = <G extends { translate(x: number, y: number, z: number): G }>(g: G, z: number) => g.translate(0, cy, z);

    // The body: rim and back in black; the front is the fields, laid edge to edge
    t.add(dunkel, at(new CylinderGeometry(R, R, d, 72, 1, true).rotateX(Math.PI / 2), zb + d / 2));
    t.add(dunkel, at(new CircleGeometry(R, 72).rotateY(Math.PI), zb));
    const feld = (r0: number, r1: number, i: number) => new RingGeometry(r0 * k, r1 * k, 4, 1, ((90 - 9 - 18 * i) * Math.PI) / 180, (18 * Math.PI) / 180);
    for (let i = 0; i < 20; i++) {
      const einzel = i % 2 ? hell : dunkel, ring = i % 2 ? gruen : rot;
      t.add(einzel, at(feld(R_BULLRING, R_TREBLE - RING, i), zf));
      t.add(ring, at(feld(R_TREBLE - RING, R_TREBLE, i), zf));
      t.add(einzel, at(feld(R_TREBLE, R_DOUBLE - RING, i), zf));
      t.add(ring, at(feld(R_DOUBLE - RING, R_DOUBLE, i), zf));
    }
    t.add(dunkel, at(new RingGeometry(R_DOUBLE * k, R, 80, 1), zf));
    t.add(gruen, at(new RingGeometry(R_BULL * k, R_BULLRING * k, 24, 1), zf));
    t.add(rot, at(new CircleGeometry(R_BULL * k, 16), zf));

    // The spider: round wire rings on the field borders and straight wires between the segments
    const draht = Math.max(0.0006, 0.0008 * k);
    for (const r of [R_BULL, R_BULLRING, R_TREBLE - RING, R_TREBLE, R_DOUBLE - RING, R_DOUBLE])
      t.add(hell, at(new TorusGeometry(r * k, draht, 4, r < 0.02 ? 24 : 80), zf));
    for (let i = 0; i < 20; i++) {
      const a = ((90 - 9 - 18 * i) * Math.PI) / 180, r0 = R_BULLRING * k, r1 = R_DOUBLE * k, rm = (r0 + r1) / 2;
      t.add(hell, at(new BoxGeometry(r1 - r0, 1.6 * draht, 1.6 * draht).rotateZ(a).translate(rm * Math.cos(a), rm * Math.sin(a), 0), zf));
    }

    // Wire numbers, upright, centred on the black outer ring
    if (p.numbers) {
      const rz = (R_DOUBLE * k + R) / 2, hz = Math.min(0.026 * k, 0.75 * (R - R_DOUBLE * k)), e = hz / 4, s = 1.4 * draht;
      ZAHLEN.forEach((n, i) => {
        const a = ((90 - 18 * i) * Math.PI) / 180, ziffern = String(n).split("").map(Number);
        const breite = ziffern.length * 2 + (ziffern.length - 1) * 0.7;
        ziffern.forEach((z, j) => {
          const ox = rz * Math.cos(a) + (j * 2.7 - breite / 2) * e, oy = rz * Math.sin(a) - 2 * e;
          for (const strich of ZIFFERN[z]) for (let q = 1; q < strich.length; q++) {
            const [x0, y0] = strich[q - 1], [x1, y1] = strich[q], l = Math.hypot(x1 - x0, y1 - y0) * e;
            if (l < 1e-6) continue;
            t.add(hell, at(new BoxGeometry(l + s, s, s).rotateZ(Math.atan2(y1 - y0, x1 - x0))
              .translate(ox + ((x0 + x1) / 2) * e, oy + ((y0 + y1) / 2) * e, 0), zf));
          }
        });
      });
    }

    // The catch ring: black foam around the board, 3 mm proud of its face
    if (w > 0) {
      const vorn = zf + 0.003;
      t.add(dunkel, at(new RingGeometry(R, Ra, 80, 1), vorn));
      t.add(dunkel, at(new CircleGeometry(Ra, 80).rotateY(Math.PI), zb - 0.002));
      t.add(dunkel, at(new CylinderGeometry(Ra, Ra, d + 0.005, 80, 1, true).rotateX(Math.PI / 2), (zb - 0.002 + vorn) / 2));
      t.add(dunkel, at(new CylinderGeometry(R, R, 0.003, 80, 1, true).rotateX(-Math.PI / 2).scale(-1, 1, 1), zf + 0.0015));
    }

    // The stand: a square post behind the board on a cross foot, with a mounting plate
    if (stand) {
      const zp = zb - 0.045, top = cy + 0.06;
      t.add(dunkel, new BoxGeometry(0.05, top, 0.05).translate(0, top / 2, zp));
      t.add(dunkel, new BoxGeometry(0.18, 0.18, 0.02).translate(0, cy, zb - 0.01));
      t.add(dunkel, new BoxGeometry(0.62, 0.04, 0.06).rotateY(Math.PI / 4).translate(0, 0.02, zp));
      t.add(dunkel, new BoxGeometry(0.62, 0.04, 0.06).rotateY(-Math.PI / 4).translate(0, 0.02, zp));
    }

    // Darts from their own random stream: a point in the board, the tail tilted up, flights in red or green
    const z = rng(seed + 1), treffer: [number, number][] = [];
    for (let n = 0; n < p.darts; n++) {
      let x = 0, y = 0;
      for (let versuch = 0; versuch < 30; versuch++) {
        const r = Math.sqrt(z()) * R_DOUBLE * k * 0.95, a = z() * Math.PI * 2;
        x = r * Math.cos(a); y = r * Math.sin(a);
        if (treffer.every(([u, v]) => Math.hypot(u - x, v - y) > 0.03)) break;
      }
      treffer.push([x, y]);
      const neig = (6 + 10 * z()) * (Math.PI / 180), dreh = (z() - 0.5) * 0.3, rolle = z() * Math.PI;
      const richtung = new Vector3(Math.sin(dreh), Math.sin(neig), 1).normalize(), farbe = z() < 0.5 ? rot : gruen;
      // Built along +y from the tip at 0, then turned onto the direction and moved to the hit
      const stueck = (r0: number, r1: number, y0: number, y1: number) => new CylinderGeometry(r1, r0, y1 - y0, 10).translate(0, (y0 + y1) / 2, 0);
      const teile: [typeof hell, BoxGeometry | CylinderGeometry][] = [];
      teile.push([hell, stueck(0.0003, 0.001, 0, 0.032)], [hell, stueck(0.0035, 0.0035, 0.032, 0.077)], [dunkel, stueck(0.002, 0.0022, 0.077, 0.112)]);
      for (const drehung of [rolle, rolle + Math.PI / 2])
        teile.push([farbe, new BoxGeometry(0.03, 0.035, 0.0005).translate(0, 0.122, 0).rotateY(drehung)]);
      const lage = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), richtung);
      for (const [m, g] of teile) t.add(m, g.applyQuaternion(lage).translate(x, cy + y, zf - 0.01 * richtung.z));
    }
    return t.group();
  },
});
