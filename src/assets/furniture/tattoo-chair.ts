import { CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const tattooChair = defineAsset({
  id: "tattoo-chair", category: "furniture",
  title: { de: "Tätowierstuhl", en: "Tattoo chair" },
  description: {
    de: "Ein Kundenstuhl fürs Tattoostudio: ein gepolsterter Sitz auf einem Pumpsockel oder einem Stahlgestell, vorn eine Beinauflage, die schräg abfällt oder flach liegt, wahlweise Armauflagen an Chromstangen, und eine Rückenlehne, die sich bis zur flachen Liege nach hinten legen lässt (bewegliches Teil „back“), oben mit Kopfstütze oder einer offenen Gesichtsauflage.",
    en: "A client chair for a tattoo studio: an upholstered seat on a pump base or a steel frame, a leg rest in front that slopes down or lies flat, optionally arm pads on chrome posts, and a backrest that lies back all the way to a flat bed (movable part \"back\"), with a headrest or an open face cradle on top.",
  },
  params: {
    seatHeight: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.5, max: 0.8, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Höhe der Sitzfläche über dem Boden: 0,5 m zum Hinsetzen, 0,62 m üblich, 0,8 m hochgepumpt zum Arbeiten im Stehen.", en: "Height of the seat above the floor: 0.5 m for sitting down, 0.62 m usual, 0.8 m pumped up for working while standing." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.55, max: 0.72, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Breite von Sitz, Beinauflage und Rückenlehne: 0,55 m schmal, 0,62 m üblich, 0,72 m breit wie eine Liege.", en: "Width of the seat, the leg rest and the backrest: 0.55 m narrow, 0.62 m usual, 0.72 m wide like a bed." } },
    backLength: { type: "number", label: { de: "Lehnenlänge", en: "Back length" }, min: 0.6, max: 0.9, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Länge der Rückenlehne ohne Kopfstütze: 0,6 m kurz, 0,75 m üblich, 0,9 m lang für große Kunden.", en: "Length of the backrest without the headrest: 0.6 m short, 0.75 m usual, 0.9 m long for tall clients." } },
    legRest: { type: "number", label: { de: "Beinauflage", en: "Leg rest" }, min: 0, max: 60, step: 1, default: 35, unit: "°",
      describe: { de: "Wie steil die Beinauflage vorn vom Sitz abfällt: 0° flach wie eine Liege, 35° üblich zum Sitzen, 60° steil. Bei niedrigem Sitz und steiler Auflage wird sie kürzer, damit sie über dem Boden bleibt.", en: "How steeply the leg rest falls away in front of the seat: 0° flat like a bed, 35° usual for sitting, 60° steep. On a low seat with a steep rest it gets shorter, so it stays above the floor." } },
    base: { type: "choice", label: { de: "Unterbau", en: "Base" }, options: ["pump", "frame"],
      labels: { pump: { de: "Pumpsockel", en: "Pump base" }, frame: { de: "Stahlgestell", en: "Steel frame" } }, default: "pump",
      describe: { de: "Was den Sitz trägt: ein runder Sockel mit Hubsäule und Fußpedal, oder ein Gestell aus vier Vierkantbeinen mit einem Rahmen dicht über dem Boden.", en: "What carries the seat: a round base with a lift column and a foot pedal, or a frame of four square legs with a rail close above the floor." } },
    headrest: { type: "choice", label: { de: "Kopfteil", en: "Head end" }, options: ["pad", "cradle", "none"],
      labels: { pad: { de: "Kopfstütze", en: "Headrest" }, cradle: { de: "Gesichtsauflage", en: "Face cradle" }, none: { de: "keins", en: "none" } }, default: "pad",
      describe: { de: "Oben auf der Rückenlehne: ein schmales Kopfpolster, eine hufeisenförmige Auflage mit Loch fürs Gesicht beim Liegen auf dem Bauch, oder nichts.", en: "On top of the backrest: a narrow head cushion, a horseshoe cradle with a hole for the face when lying on the belly, or nothing." } },
    armrests: { type: "boolean", label: { de: "Armauflagen", en: "Arm pads" }, default: true,
      describe: { de: "An: zwei lange gepolsterte Armauflagen auf Chromstangen neben dem Sitz, zum Tätowieren der Arme. Aus: ein offener Sitz.", en: "On: two long padded arm pads on chrome posts beside the seat, for tattooing arms. Off: an open seat." } },
    colour: { type: "color", label: { de: "Polster", en: "Upholstery" }, default: "#1f1f22",
      describe: { de: "Farbe des Kunstleders: #1f1f22 Schwarz, #8e2b2b Rot, #2e4a6b Blau, #e6e1d4 Creme.", en: "Colour of the vinyl: #1f1f22 black, #8e2b2b red, #2e4a6b blue, #e6e1d4 cream." } },
    paint: { type: "color", label: { de: "Gestell", en: "Frame" }, default: "#2c2d30",
      describe: { de: "Farbe von Sockel, Gestell und Sitzplatte: #2c2d30 Schwarz, #e6e1d4 Creme, #9a9ea3 Grau.", en: "Colour of the base, the frame and the seat plate: #2c2d30 black, #e6e1d4 cream, #9a9ea3 grey." } },
  },
  presets: {
    studio: { label: { de: "Studio", en: "Studio" }, values: { base: "pump", headrest: "pad", armrests: true, legRest: 35, colour: "#1f1f22" } },
    "flat-bed": { label: { de: "Liege", en: "Flat bed" }, values: { seatHeight: 0.7, width: 0.68, legRest: 0, base: "frame", headrest: "cradle", armrests: false, colour: "#2e4a6b" } },
    vintage: { label: { de: "Altmodisch", en: "Vintage" }, values: { seatHeight: 0.58, backLength: 0.68, legRest: 45, base: "pump", headrest: "pad", colour: "#8e2b2b", paint: "#e6e1d4" } },
  },
  rig: { back: { label: { de: "Rückenlehne", en: "Backrest" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 75 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 9000, drawCalls: 5 },
  build(p) {
    // Five draw calls: chrome, painted frame and vinyl standing; vinyl and chrome of the backrest moving
    const chrom = material("metal", "#c8ccd0", 1, 2000), lack = material("paint", p.paint, 1, 1500), polster = material("paint", p.colour, 1, 300);
    const t = new Parts();
    const S = p.seatHeight, W = p.width, th = 0.09, plate = 0.04, zB = -0.24, zK = 0.22, D = zK - zB, zM = (zB + zK) / 2;
    const plateTop = S - th, plateBottom = plateTop - plate;

    // Seat: a painted plate under a padded cushion
    t.add(lack, rounded(W - 0.02, plate, D, 0.01, 0, plateTop - plate / 2, zM, 2));
    t.add(polster, rounded(W, th, D, 0.03, 0, S - th / 2, zM, 3));

    if (p.base === "pump") {
      // A domed round foot, a column housing with a chrome piston up to the plate and a pedal to the right
      const baseTop = 0.1;
      t.add(lack, turned([[0.001, 0], [0.29, 0], [0.29, 0.018], [0.27, 0.04], [0.2, 0.075], [0.13, 0.095], [0.1, baseTop], [0.001, baseTop]], 36).translate(0, 0, zM));
      const hTop = Math.min(0.34, plateBottom - 0.06);
      t.add(lack, turned([[0.001, baseTop - 0.005], [0.09, baseTop - 0.005], [0.085, hTop - 0.02], [0.075, hTop], [0.001, hTop]], 24).translate(0, 0, zM));
      t.add(chrom, turned([[0.001, hTop - 0.01], [0.05, hTop - 0.01], [0.05, plateBottom - 0.02], [0.11, plateBottom - 0.004], [0.11, plateBottom + 0.002], [0.001, plateBottom + 0.002]], 24).translate(0, 0, zM));
      t.add(chrom, rounded(0.22, 0.022, 0.035, 0.008, 0.18, baseTop + 0.04, zM + 0.03, 2));
      t.add(chrom, rounded(0.07, 0.018, 0.09, 0.006, 0.3, baseTop + 0.035, zM + 0.03, 2));
    } else {
      // Four square legs under the plate corners, joined by a rail close above the floor
      const lx = W / 2 - 0.05, lz0 = zB + 0.05, lz1 = zK - 0.05, s4 = 0.04, ry = 0.08;
      for (const sx of [-1, 1]) {
        for (const z of [lz0, lz1]) {
          t.add(lack, rounded(s4, plateBottom + 0.002, s4, 0.006, sx * lx, (plateBottom + 0.002) / 2, z, 1));
          t.add(chrom, rounded(s4 + 0.006, 0.012, s4 + 0.006, 0.004, sx * lx, 0.006, z, 1));
        }
        t.add(lack, rounded(0.03, 0.03, lz1 - lz0, 0.006, sx * lx, ry, (lz0 + lz1) / 2, 1));
      }
      for (const z of [lz0, lz1]) t.add(lack, rounded(2 * lx, 0.03, 0.03, 0.006, 0, ry, z, 1));
    }

    // Leg rest: a pad hinged at the front edge of the seat, sloping down by legRest; shortened to stay above the floor
    const a = (p.legRest * Math.PI) / 180, gap = 0.012;
    const L = a > 0.001 ? Math.min(0.58, (S - 0.06 - (th + plate) * Math.cos(a)) / Math.sin(a)) : 0.58;
    t.add(polster, rounded(W, th, L, 0.03, 0, -th / 2, L / 2, 3).rotateX(a).translate(0, S, zK + gap));
    t.add(lack, rounded(W - 0.02, plate, L - 0.02, 0.01, 0, -th - plate / 2, L / 2, 2).rotateX(a).translate(0, S, zK + gap));
    // Two chrome hinge knuckles under the joint
    for (const sx of [-1, 1]) t.add(chrom, new CylinderGeometry(0.018, 0.018, 0.08, 12).rotateZ(Math.PI / 2).translate(sx * (W / 2 - 0.1), plateTop - plate / 2, zK + gap / 2));

    // Arm pads: a chrome post from a stub at the plate side up to a long pad
    if (p.armrests) for (const sx of [-1, 1]) {
      const ax = sx * (W / 2 + 0.06), ay = S + 0.17;
      t.add(chrom, rounded(0.09, 0.025, 0.04, 0.008, sx * (W / 2 + 0.025), plateBottom + 0.015, zM, 2));
      t.add(chrom, new CylinderGeometry(0.016, 0.016, ay - 0.025 - plateBottom, 12).translate(ax, (ay - 0.025 + plateBottom) / 2, zM));
      t.add(chrom, rounded(0.06, 0.012, 0.16, 0.004, ax, ay - 0.027, zM, 1));
      t.add(polster, rounded(0.1, 0.05, 0.46, 0.02, ax, ay, zM + 0.04, 3));
    }

    // Backrest: hinged at the top rear edge of the seat, built leaning back 15°; it lies flat at 75°
    const tilt = (15 * Math.PI) / 180, bl = p.backLength;
    const back = t.moving("back", 0, S, zB);
    back.add(polster, rounded(W, bl + 0.02, th, 0.03, 0, bl / 2 - 0.01, -th / 2, 3).rotateX(-tilt).translate(0, S, zB));
    back.add(chrom, rounded(W - 0.08, bl - 0.06, 0.02, 0.006, 0, bl / 2, -th - 0.008, 1).rotateX(-tilt).translate(0, S, zB));
    if (p.headrest === "pad") {
      // A narrower cushion on a short chrome stem
      back.add(chrom, rounded(0.04, 0.13, 0.02, 0.006, 0, bl + 0.005, -th - 0.008, 1).rotateX(-tilt).translate(0, S, zB));
      back.add(polster, rounded(0.3, 0.16, 0.08, 0.03, 0, bl + 0.12, -th / 2 - 0.01, 3).rotateX(-tilt).translate(0, S, zB));
    } else if (p.headrest === "cradle") {
      // A horseshoe of three pads, open towards the backrest, on two chrome stems
      const cy = bl + 0.05, cl = 0.19, cw = 0.3, pw = 0.08;
      for (const sx of [-1, 1]) {
        back.add(chrom, rounded(0.025, 0.12, 0.02, 0.006, sx * (cw / 2 - pw / 2), bl, -th - 0.008, 1).rotateX(-tilt).translate(0, S, zB));
        back.add(polster, rounded(pw, cl, 0.06, 0.025, sx * (cw / 2 - pw / 2), cy + cl / 2, -th / 2, 3).rotateX(-tilt).translate(0, S, zB));
      }
      back.add(polster, rounded(cw, pw, 0.06, 0.025, 0, cy + cl + pw / 2 - 0.01, -th / 2, 3).rotateX(-tilt).translate(0, S, zB));
    }
    return t.group();
  },
});
