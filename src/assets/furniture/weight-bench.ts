import { CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const weightBench = defineAsset({
  id: "weight-bench", category: "furniture",
  title: { de: "Hantelbank", en: "Weight bench" },
  description: {
    de: "Eine Hantelbank für Fitnessstudios, Kraftkeller und Turnhallen: ein gepolstertes Sitzteil und eine Rückenlehne, die sich schräg aufstellt (bewegliches Teil „back“), auf einem Rahmen aus Vierkantstahl, wahlweise mit zwei Ständern am Kopfende, auf deren Haken eine Langhantel mit Scheiben liegt.",
    en: "A weight bench for gyms, basements and sports halls: an upholstered seat and a back pad that props up to an incline (movable part \"back\"), on a frame of square steel tube, optionally with two uprights at the head end whose hooks hold a barbell with plates.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.1, max: 1.4, step: 0.01, default: 1.2, unit: "m",
      describe: { de: "Länge der Polster von Sitz und Lehne zusammen: 1,1 m kurz, 1,2 m üblich, 1,4 m für große Menschen.", en: "Length of the seat and back pads together: 1.1 m short, 1.2 m usual, 1.4 m for tall people." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.24, max: 0.34, step: 0.01, default: 0.28, unit: "m",
      describe: { de: "Breite der Polster: 0,24 m schmal, 0,28 m üblich, 0,34 m breit und bequem.", en: "Width of the pads: 0.24 m narrow, 0.28 m usual, 0.34 m wide and comfortable." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.4, max: 0.5, step: 0.01, default: 0.44, unit: "m",
      describe: { de: "Höhe der Polster über dem Boden: 0,42 m bei Wettkampfbänken, 0,44 m üblich, 0,5 m hoch.", en: "Height of the pads above the floor: 0.42 m on competition benches, 0.44 m usual, 0.5 m high." } },
    rack: { type: "boolean", label: { de: "Ständer", en: "Rack" }, default: true,
      describe: { de: "An: zwei Ständer am Kopfende mit Haken, auf denen eine Langhantel von 2,2 m liegt, zum Bankdrücken. Aus: eine flache Bank auf zwei Füßen.", en: "On: two uprights at the head end with hooks holding a 2.2 m barbell, for the bench press. Off: a flat bench on two feet." } },
    plates: { type: "number", label: { de: "Scheiben", en: "Plates" }, min: 0, max: 4, step: 1, default: 1,
      describe: { de: "Hantelscheiben je Seite auf der Langhantel, jede 0,45 m groß und 20 kg schwer: 0 nur die Stange, 1 für 60 kg, 4 für 180 kg. Ohne Ständer ohne Wirkung.", en: "Plates on each side of the barbell, each 0.45 m across and 20 kg: 0 the bar alone, 1 for 60 kg, 4 for 180 kg. No effect without the rack." } },
    colour: { type: "color", label: { de: "Polsterfarbe", en: "Pad colour" }, default: "#8e2a22",
      describe: { de: "Farbe des Polsters: #8e2a22 Rot, #2a2a2c Schwarz, #2a4f8e Blau.", en: "Colour of the pads: #8e2a22 red, #2a2a2c black, #2a4f8e blue." } },
    tint: { type: "color", label: { de: "Rahmenfarbe", en: "Frame colour" }, default: "#2e3034",
      describe: { de: "Farbe des Rahmens und der Scheiben: #2e3034 Schwarz, #8e2a22 Rot, #c8ccd0 Silber.", en: "Colour of the frame and the plates: #2e3034 black, #8e2a22 red, #c8ccd0 silver." } },
  },
  presets: {
    "bench-press": { label: { de: "Bankdrücken", en: "Bench press" }, values: { rack: true, plates: 2 } },
    "flat-bench": { label: { de: "Flachbank", en: "Flat bench" }, values: { rack: false, colour: "#2a2a2c" } },
    "home-gym": { label: { de: "Kraftkeller", en: "Home gym" }, values: { rack: true, plates: 1, length: 1.1, colour: "#2a2a2c", tint: "#8e2a22" } },
    competition: { label: { de: "Wettkampf", en: "Competition" }, values: { rack: true, plates: 4, height: 0.42, width: 0.3, colour: "#2a4f8e", tint: "#c8ccd0" } },
  },
  rig: { back: { label: { de: "Rückenlehne", en: "Back pad" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 80 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 14000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the frame with the plates, the seat, the bar, the back pad moving
    const stahl = material("metal", p.tint, 1, 2500), polster = material("paint", p.colour, 1, 300);
    const chrom = material("metal", "#c8ccd0", 1, 7800), t = new Parts();
    const L = p.length, W = p.width, H = p.height, pd = 0.07, yb = H - pd, S = 0.06;
    // The pads: the seat from the hinge to the foot end (+z), the back from the hinge to the head end (−z)
    const seat = Math.min(0.4, L * 0.32), zh = L / 2 - seat;
    t.add(polster, rounded(W, pd, seat - 0.006, 0.025, 0, yb + pd / 2, zh + 0.003 + seat / 2, 3));
    const lehne = t.moving("back", 0, H, zh);
    lehne.add(polster, rounded(W, pd, L - seat - 0.006, 0.025, 0, yb + pd / 2, -L / 2 + (L - seat - 0.006) / 2, 3));
    // A leg: a post from a foot bar on the floor up to the spine
    const bein = (z: number) => {
      t.add(stahl, rounded(0.5, 0.05, S, 0.006, 0, 0.025, z, 2));
      t.add(stahl, rounded(S, yb - S - 0.05 + 0.002, S, 0.006, 0, 0.05 + (yb - S - 0.05) / 2, z, 2));
    };
    const zf = L / 2 - 0.12;
    bein(zf);
    let zr: number;
    if (p.rack) {
      // Two uprights behind the head end on floor feet, a cross bar at spine height, J-hooks carrying the bar
      zr = -L / 2 - 0.04;
      const U = 0.55, hy = H + 0.62, br = 0.014;
      t.add(stahl, rounded(2 * U + S, S, S, 0.006, 0, S / 2, zr, 2));
      t.add(stahl, rounded(2 * U, S, S, 0.006, 0, yb - S / 2, zr, 2));
      for (const s of [-1, 1]) {
        t.add(stahl, rounded(S, S, 0.5, 0.006, s * U, S / 2, zr, 2));
        t.add(stahl, rounded(S, hy + 0.16 - S + 0.002, S, 0.006, s * U, S + (hy + 0.16 - S) / 2, zr, 2));
        t.add(stahl, rounded(0.05, 0.012, 0.1, 0.003, s * U, hy - br - 0.006, zr + S / 2 + 0.05, 2));
        t.add(stahl, rounded(0.05, 0.045, 0.012, 0.003, s * U, hy - br - 0.012 + 0.0225, zr + S / 2 + 0.1 - 0.006, 2));
      }
      // The barbell: a 2.2 m bar with collars and sleeves, plates of 0.45 m slid on up to the collar, spring clips outside
      const bz = zr + S / 2 + 0.045, x = (g: CylinderGeometry, cx: number) => g.rotateZ(Math.PI / 2).translate(cx, hy, bz);
      t.add(chrom, x(new CylinderGeometry(br, br, 1.31, 12), 0));
      for (const s of [-1, 1]) {
        t.add(chrom, x(new CylinderGeometry(0.035, 0.035, 0.03, 16), s * 0.67));
        t.add(chrom, x(new CylinderGeometry(0.025, 0.025, 0.415, 16), s * 0.8925));
        const n = Math.round(p.plates);
        for (let k = 0; k < n; k++) {
          const g = turned([[0.026, 0], [0.06, 0], [0.07, 0.008], [0.19, 0.008], [0.2, 0], [0.225, 0.004], [0.225, 0.036], [0.2, 0.04], [0.19, 0.032], [0.07, 0.032], [0.06, 0.04], [0.026, 0.04], [0.026, 0]], 36);
          t.add(stahl, g.translate(0, -0.02, 0).rotateZ(-s * Math.PI / 2).translate(s * (0.705 + k * 0.041), hy, bz));
        }
        t.add(chrom, x(new CylinderGeometry(0.032, 0.032, 0.02, 12), s * (0.695 + n * 0.041)));
      }
    } else {
      zr = -L / 2 + 0.12;
      bein(zr);
    }
    // The spine: a steel tube under the pads from the rear to the front leg
    const z0 = p.rack ? zr + S / 2 : zr - S / 2, z1 = zf + S / 2;
    t.add(stahl, rounded(S, S, z1 - z0, 0.006, 0, yb - S / 2, (z0 + z1) / 2, 2));
    return t.group();
  },
});
