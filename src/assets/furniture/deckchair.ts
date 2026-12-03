import { BoxGeometry, CylinderGeometry, DoubleSide, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid } from "../shapes";

export const deckchair = defineAsset({
  id: "deckchair", category: "furniture",
  title: { de: "Liegestuhl", en: "Deckchair" },
  description: {
    de: "Ein klappbarer Liegestuhl aus Holz mit einem gestreiften Stoffbezug, der zwischen der oberen und der vorderen Querstange durchhängt: für Strände, Promenaden, Gärten und Schiffsdecks.",
    en: "A folding wooden deckchair with a striped canvas sling that sags between the top and the front crossbar: for beaches, promenades, gardens and ship decks.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 0.7, step: 0.01, default: 0.58, unit: "m",
      describe: { de: "Breite des Rahmens: 0,55 m ein üblicher Liegestuhl, 0,7 m ein breiter für zwei Kinder.", en: "Width of the frame: 0.55 m a usual deckchair, 0.7 m a wide one for two children." } },
    recline: { type: "number", label: { de: "Neigung", en: "Recline" }, min: 20, max: 50, step: 1, default: 35, unit: "°",
      describe: { de: "Wie weit die Lehne nach hinten geneigt ist, gemessen von der Senkrechten: 20° zum aufrechten Sitzen, 35° üblich, 50° fast liegend.", en: "How far the back leans, measured from upright: 20° for sitting up, 35° usual, 50° almost lying." } },
    seatHeight: { type: "number", label: { de: "Vorderkante", en: "Front edge" }, min: 0.3, max: 0.45, step: 0.01, default: 0.38, unit: "m",
      describe: { de: "Höhe der vorderen Querstange über dem Boden, an der der Stoff unter den Knien hängt: 0,3 m tief am Strand, 0,45 m im Garten.", en: "Height of the front crossbar above the floor, where the canvas hangs under the knees: 0.3 m low on the beach, 0.45 m in a garden." } },
    sag: { type: "number", label: { de: "Durchhang", en: "Sag" }, min: 0.04, max: 0.16, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Wie tief der Stoff in der Mitte durchhängt: 0,04 m straff gespannt, 0,1 m üblich, 0,16 m eine tiefe Hängematte.", en: "How deep the canvas sags in the middle: 0.04 m pulled tight, 0.1 m usual, 0.16 m a deep hammock." } },
    stripes: { type: "integer", label: { de: "Streifen", en: "Stripes" }, min: 0, max: 9, default: 5,
      describe: { de: "Zahl der Stoffbahnen in zwei Farben im Wechsel, längs über den Stuhl: 0 einfarbig, 5 üblich, 9 fein gestreift.", en: "Number of canvas strips in two alternating colours, running along the chair: 0 plain, 5 usual, 9 fine stripes." } },
    colour1: { type: "color", label: { de: "Farbe 1", en: "Colour 1" }, default: "#2f5fa8",
      describe: { de: "Erste Farbe des Stoffs (auch die Farbe ohne Streifen): #2f5fa8 blau, #c8463c rot, #4c7a46 grün.", en: "First colour of the canvas (also the colour without stripes): #2f5fa8 blue, #c8463c red, #4c7a46 green." } },
    colour2: { type: "color", label: { de: "Farbe 2", en: "Colour 2" }, default: "#f1eee6",
      describe: { de: "Zweite Farbe der Streifen: #f1eee6 weiß, #e8c547 gelb.", en: "Second colour of the stripes: #f1eee6 white, #e8c547 yellow." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#c9a36b",
      describe: { de: "Farbe des Holzrahmens: #c9a36b helle Buche, #8a5a3c dunkles Teak.", en: "Colour of the wooden frame: #c9a36b light beech, #8a5a3c dark teak." } },
  },
  presets: {
    seaside: { label: { de: "Strand", en: "Seaside" }, values: { stripes: 5, colour1: "#2f5fa8", colour2: "#f1eee6" } },
    pier: { label: { de: "Seebrücke", en: "Pier" }, values: { stripes: 7, colour1: "#c8463c", colour2: "#f1eee6", recline: 40, seatHeight: 0.33 } },
    garden: { label: { de: "Garten", en: "Garden" }, values: { stripes: 0, colour1: "#4c7a46", recline: 25, seatHeight: 0.44, sag: 0.06, wood: "#8a5a3c" } },
    lounger: { label: { de: "Zum Liegen", en: "Lounger" }, values: { stripes: 3, colour1: "#e8c547", colour2: "#f1eee6", recline: 50, seatHeight: 0.3, sag: 0.14, width: 0.66 } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 1500, drawCalls: 3 },
  build(p) {
    const holz = material("wood", p.wood, 2, undefined, { grain: "part" }), stoff = [material("paint", p.colour1), material("paint", p.colour2)], t = new Parts();
    for (const s of stoff) s.side = DoubleSide;
    // Rails 45 × 22 mm. In the side view (z forward, y up): the leg frame stands from G up to the front crossbar Q,
    // the back frame leans back from its foot F (in front of G) up to the top crossbar T, crossing the leg frame;
    // the strut stands from S behind up to the back frame.
    const tief = 0.045, dick = 0.022, w = p.width, r = (p.recline * Math.PI) / 180, lang = 1.15;
    const G = { z: 0.3, y: 0 }, Q = { z: 0.42, y: p.seatHeight };
    const F = { z: 0.5, y: 0 }, T = { z: F.z - lang * Math.sin(r), y: lang * Math.cos(r) };
    const A = { z: F.z + (T.z - F.z) * 0.62, y: T.y * 0.62 }, S = { z: A.z - A.y / Math.tan((62 * Math.PI) / 180), y: 0 };
    const mitte = (Math.max(F.z, Q.z) + Math.min(S.z, T.z)) / 2;
    // A rail from a to b at x; a foot on the floor is lifted so its lower corner just touches it
    const latte = (a: { z: number; y: number }, b: { z: number; y: number }, x: number) => {
      const dz = b.z - a.z, dy = b.y - a.y, phi = Math.atan2(dz, dy);
      const heb = (e: { y: number }) => (e.y === 0 ? (tief / 2) * Math.abs(Math.sin(phi)) : 0);
      const a2 = { z: a.z, y: a.y + heb(a) }, b2 = { z: b.z, y: b.y + heb(b) }, l = Math.hypot(b2.z - a2.z, b2.y - a2.y);
      const g = grained(new BoxGeometry(dick, l, tief), "y").rotateX(Math.atan2(b2.z - a2.z, b2.y - a2.y)).translate(x, (a2.y + b2.y) / 2, (a2.z + b2.z) / 2 - mitte);
      t.add(holz, g);
    };
    const stange = (z: number, y: number, breite: number, rad = 0.014) => t.add(holz, grained(new CylinderGeometry(rad, rad, breite, 12).rotateZ(Math.PI / 2), "x").translate(0, y, z - mitte));
    for (const s of [-1, 1]) {
      latte(F, T, s * (w / 2 - dick / 2));
      latte(G, Q, s * (w / 2 + dick / 2));
      latte(S, A, s * (w / 2 - dick * 1.5 - 0.004));
    }
    // Crossbars: top and bottom of the back frame, front and low on the leg frame, one at the strut's foot
    stange(T.z, T.y - 0.03, w);
    stange(Q.z, Q.y - 0.02, w + 2 * dick);
    stange(G.z + 0.03, 0.12, w + 2 * dick, 0.011);
    stange(F.z - 0.06 * Math.sin(r), 0.06 * Math.cos(r) + 0.02, w, 0.011);
    stange(S.z + 0.02, 0.05, w - 4 * dick, 0.011);
    // The canvas: strips along the chair, hanging from just in front of the top bar to the front bar, sagging downwards
    const n = Math.max(1, p.stripes), cb = w - 2 * dick - 0.006, b = cb / n;
    const o = { z: T.z + 0.02, y: T.y - 0.03 + 0.016 }, u = { z: Q.z - 0.016, y: Q.y - 0.02 + 0.012 };
    const lz = u.z - o.z, ly = u.y - o.y, ll = Math.hypot(lz, ly), nz = -ly / ll, ny = lz / ll, sgn = ny > 0 ? -1 : 1;
    const punkt = (v: number) => {
      const s = 4 * p.sag * v * (1 - v) * sgn;
      return { z: o.z + lz * v + nz * s, y: o.y + ly * v + ny * s };
    };
    for (let i = 0; i < n; i++) {
      const g = grid(2, 16, (uu, v) => { const q = punkt(v); return new Vector3(-cb / 2 + b * (i + uu), q.y, q.z - mitte); }, () => new Vector3(0, 1, 0));
      t.add(stoff[p.stripes ? i % 2 : 0], g);
    }
    return t.group();
  },
});
