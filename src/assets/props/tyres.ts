import { BoxGeometry, CylinderGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

type P = [number, number];

// Tread rows across the tread: from and to (−1 left shoulder, 1 right shoulder), the block's share of one pitch, its
// offset along the pitch and its slant in degrees. `ribs` run round the whole tyre without breaks.
const TREAD = {
  road: { pitch: 0.045, depth: 0.007, rows: [[-1, -0.5, 0.78, 0, 0], [0.5, 1, 0.78, 0.5, 0]], ribs: [[-0.42, -0.06], [0.06, 0.42]] },
  winter: { pitch: 0.04, depth: 0.009, rows: [[-1, -0.36, 0.62, 0, 18], [-0.3, 0.3, 0.6, 0.5, 0], [0.36, 1, 0.62, 0, -18]], ribs: [] },
  offroad: { pitch: 0.075, depth: 0.014, rows: [[-1, 0.12, 0.52, 0, 14], [-0.12, 1, 0.52, 0.5, -14]], ribs: [] },
} as const;

export const tyres = defineAsset({
  id: "tyres", category: "props",
  title: { de: "Reifenstapel", en: "Stack of tyres" },
  description: {
    de: "Ein Stapel Autoreifen, flach übereinander gelegt, mit Profil für Sommer, Winter oder Gelände, nackt oder auf Stahl- oder Alufelgen; für Werkstätten, Schrottplätze und Rennstrecken.",
    en: "A stack of car tyres lying flat on top of each other, with a summer, winter or off-road tread, bare or on steel or alloy rims; for garages, scrapyards and race tracks.",
  },
  params: {
    count: { type: "integer", label: { de: "Anzahl", en: "Count" }, min: 1, max: 5, default: 4,
      describe: { de: "Wie viele Reifen übereinander liegen: 1 einzeln, 4 ein Satz, 5 ein hoher Stapel.", en: "How many tyres lie on top of each other: 1 a single one, 4 a set, 5 a tall stack." } },
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.55, max: 0.85, step: 0.01, default: 0.64, unit: "m",
      describe: { de: "Außendurchmesser eines Reifens: 0,58 m ein Kleinwagen, 0,64 m üblich, 0,8 m ein Geländewagen.", en: "Outer diameter of one tyre: 0.58 m a small car, 0.64 m usual, 0.8 m an off-roader." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.155, max: 0.315, step: 0.005, default: 0.205, unit: "m",
      describe: { de: "Breite eines Reifens: 0,155 m schmal, 0,205 m üblich, 0,285 m ein Sportwagen oder Geländewagen.", en: "Width of one tyre: 0.155 m narrow, 0.205 m usual, 0.285 m a sports car or off-roader." } },
    rimDiameter: { type: "number", label: { de: "Felgengröße", en: "Rim size" }, min: 0.33, max: 0.51, step: 0.005, default: 0.405, unit: "m",
      describe: { de: "Durchmesser des Lochs, also der Felge: 0,33 m (13 Zoll) klein, 0,405 m (16 Zoll) üblich, 0,48 m (19 Zoll) mit flacher Flanke. Höchstens 0,14 m kleiner als der Reifen.", en: "Diameter of the hole, that is of the rim: 0.33 m (13 inch) small, 0.405 m (16 inch) usual, 0.48 m (19 inch) with a low sidewall. At most 0.14 m less than the tyre." } },
    tread: { type: "choice", label: { de: "Profil", en: "Tread" }, options: ["road", "winter", "offroad"],
      labels: { road: { de: "Sommer", en: "Summer" }, winter: { de: "Winter", en: "Winter" }, offroad: { de: "Gelände", en: "Off-road" } }, default: "road",
      describe: { de: "Sommer: zwei durchgehende Rippen und Schulterblöcke; Winter: viele kleine Blöcke in V-Form; Gelände: grobe, tiefe Stollen.", en: "Summer: two unbroken ribs and shoulder blocks; winter: many small blocks in a V; off-road: big, deep lugs." } },
    rims: { type: "choice", label: { de: "Felgen", en: "Rims" }, options: ["none", "steel", "alloy"],
      labels: { none: { de: "Keine", en: "None" }, steel: { de: "Stahl", en: "Steel" }, alloy: { de: "Alu", en: "Alloy" } }, default: "none",
      describe: { de: "Keine: nur die Reifen mit offenem Loch; Stahl: gewölbte Scheibe mit Lüftungslöchern und Radmuttern; Alu: fünf Speichen vor dunklem Grund.", en: "None: only the tyres with an open hole; steel: a dished disc with vent holes and wheel nuts; alloy: five spokes in front of a dark centre." } },
    rubber: { type: "color", label: { de: "Gummi", en: "Rubber" }, default: "#2b2b2d",
      describe: { de: "Farbe des Gummis: neu fast schwarz #2b2b2d, alt und verblasst #4a4a4c.", en: "Colour of the rubber: new almost black #2b2b2d, old and faded #4a4a4c." } },
    rimColour: { type: "color", label: { de: "Felge", en: "Rim" }, default: "#a9aeb4",
      describe: { de: "Farbe der Felgen: Silber #a9aeb4, schwarz lackierter Stahl #2f3134, Gold #b8973c.", en: "Colour of the rims: silver #a9aeb4, black painted steel #2f3134, gold #b8973c." } },
  },
  presets: {
    "winter-set": { label: { de: "Wintersatz", en: "Winter set" }, values: { count: 4, tread: "winter", rims: "steel", rimColour: "#2f3134" } },
    "off-road": { label: { de: "Gelände", en: "Off-road" }, values: { count: 2, diameter: 0.8, width: 0.285, rimDiameter: 0.43, tread: "offroad", rims: "alloy" } },
    scrap: { label: { de: "Altreifen", en: "Scrap tyres" }, values: { count: 5, diameter: 0.6, width: 0.185, rimDiameter: 0.38, rubber: "#4a4a4c" } },
  },
  physics: { body: "dynamic", collider: "cylinder" },
  budget: { triangles: 30000, drawCalls: 2 },
  build(p, seed) {
    const r = rng(seed), t = new Parts();
    const gummi = material("plastic", p.rubber, 1, 250), felge = material("metal", p.rimColour, 1, 1500);
    const W = p.width, H = W / 2, Ro = p.diameter / 2, Rr = Math.min(p.rimDiameter, p.diameter - 0.14) / 2;
    const tr = TREAD[p.tread], Rb = Ro - tr.depth, S = Rb - Rr;
    // The cross-section: the sidewall bulges out from the bead (0.8 of the half width) to its widest at 0.4 of its
    // height, then a rounded shoulder of radius c down to the tread band at Rb (the blocks stand on it up to Ro)
    const Ht = 0.9 * H, c = Math.min(0.3 * S, 0.35 * Ht);
    const f = (u: number) => (u < 0.4 ? 1 - 0.2 * (1 - u / 0.4) ** 2 : 1 - 0.1 * ((u - 0.4) / 0.6) ** 2);
    const flanke: P[] = [];
    for (let i = 0; i <= 6; i++) { const u = i / 6; flanke.push([Rr + u * (S - c), f(u) * H]); }
    const schulter: P[] = [];
    for (let i = 1; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); schulter.push([Rb - c + c * Math.sin(a), Ht - c + c * Math.cos(a)]); }
    // One closed loop through the section, inner bead at the bottom first, so every face points outwards
    const unten = [...flanke, ...schulter].map(([q, h]): P => [q, -h]);
    const oben = [...flanke, ...schulter].reverse();
    const schnitt: P[] = [[Rr, -0.8 * H], ...unten, ...oben, [Rr, -0.8 * H]];

    // Each tyre lies on the one below, shifted a little and turned so the treads do not line up
    const n = Math.round(p.count), N = Math.min(52, Math.round((2 * Math.PI * Ro) / tr.pitch));
    for (let k = 0; k < n; k++) {
      const dx = k ? (r() - 0.5) * 0.04 : 0, dz = k ? (r() - 0.5) * 0.04 : 0, dreh = r() * Math.PI * 2;
      const y = k * W + H;
      t.add(gummi, turned(schnitt, 40).rotateY(dreh).translate(dx, y, dz));
      // Unbroken ribs: rings on the tread band
      for (const [a0, a1] of tr.ribs) {
        t.add(gummi, turned([[Rb - 0.002, a0 * (Ht - 0.5 * c)], [Ro, a0 * (Ht - 0.5 * c)], [Ro, a1 * (Ht - 0.5 * c)], [Rb - 0.002, a1 * (Ht - 0.5 * c)]], 40).translate(dx, y, dz));
      }
      // Blocks: one box per row and pitch, from inside the shoulder up to the outer radius
      const Hb = Ht - 0.5 * c, tief = Ro - (Rb - c);
      for (const [a0, a1, anteil, versatz, schraeg] of tr.rows) {
        const breit = (a1 - a0) * Hb, mitte = ((a0 + a1) / 2) * Hb, lang = ((2 * Math.PI * Ro) / N) * anteil;
        for (let j = 0; j < N; j++) {
          const w = dreh + ((j + versatz) / N) * Math.PI * 2;
          const g = new BoxGeometry(tief, breit, lang).rotateX((schraeg * Math.PI) / 180);
          t.add(gummi, g.translate(Ro - tief / 2, mitte, 0).rotateY(-w).translate(dx, y, dz));
        }
      }
      if (p.rims !== "none") felgeBauen(t, felge, gummi, p.rims, Rr, H, dx, y, dz, dreh);
    }
    t.cylinder(Ro, n * W);
    return t.group();
  },
});

/** A rim in the tyre lying at height y: a barrel with flanges against the beads and a face at the top. */
function felgeBauen(t: Parts, felge: ReturnType<typeof material>, dunkel: ReturnType<typeof material>, art: string, Rr: number, H: number, x: number, y: number, z: number, dreh: number) {
  const a = 0.8 * H, e = 0.012, ri = Rr - 0.02;
  t.add(felge, turned([[ri, -a - e], [Rr + 0.012, -a - e], [Rr + 0.012, -a], [Rr - 0.003, -a], [Rr - 0.003, a], [Rr + 0.012, a], [Rr + 0.012, a + e], [ri, a + e], [ri, -a - e]], 40).translate(x, y, z));
  if (art === "steel") {
    // A dished disc a little below the flange: a raised ring, a dip with vent holes, the hub with wheel nuts
    const h = a - 0.03, d = 0.006;
    const scheibe: P[] = [[ri + 0.001, h], [0.8 * Rr, h - 0.006], [0.72 * Rr, h - 0.02], [0.52 * Rr, h - 0.02], [0.44 * Rr, h - 0.006], [0.3 * Rr, h + 0.008], [0.22 * Rr, h + 0.014], [0.001, h + 0.016]];
    t.add(felge, turned(scheibe, 40).translate(x, y, z));
    t.add(felge, turned(scheibe.map(([q, hh]): P => [q, hh - d]).reverse(), 40).translate(x, y, z));
    for (let j = 0; j < 8; j++) {
      const w = dreh + (j / 8) * Math.PI * 2, q = 0.62 * Rr;
      t.add(dunkel, new CylinderGeometry(0.07 * Rr, 0.07 * Rr, 0.002, 12).translate(x + q * Math.cos(w), y + h - 0.019, z + q * Math.sin(w)));
    }
    for (let j = 0; j < 5; j++) {
      const w = dreh + (j / 5) * Math.PI * 2, q = 0.17 * Rr;
      t.add(felge, new CylinderGeometry(0.01, 0.011, 0.016, 6).translate(x + q * Math.cos(w), y + h + 0.012 + 0.006, z + q * Math.sin(w)));
    }
  } else {
    // Alloy: a dark centre deep inside, five spokes from the hub to the lip, a hub cap
    t.add(dunkel, turned([[ri + 0.001, -0.2 * H], [0.001, -0.2 * H]], 32).translate(x, y, z));
    const h = a + e - 0.004, lang = ri - 0.06;
    for (let j = 0; j < 5; j++) {
      const w = dreh + (j / 5) * Math.PI * 2;
      t.add(felge, rounded(lang + 0.01, 0.025, 0.05, 0.008, 0.055 + lang / 2, h - 0.0125, 0, 1).rotateY(-w).translate(x, y, z));
    }
    t.add(felge, turned([[0.001, h - 0.06], [0.07, h - 0.06], [0.07, h - 0.012], [0.055, h], [0.001, h + 0.002]], 24).translate(x, y, z));
  }
}
