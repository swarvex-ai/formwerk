import { CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const barberChair = defineAsset({
  id: "barber-chair", category: "furniture",
  title: { de: "Friseurstuhl", en: "Barber chair" },
  description: {
    de: "Ein Friseurstuhl mit Pumpsockel aus Emaille, Hubsäule mit Fußpedal, gepolstertem Sitz, Armlehnen, Fußstütze und einer Rückenlehne mit Kopfstütze, die sich nach hinten neigt (bewegliches Teil „back“).",
    en: "A barber chair with an enamel pump base, a lift column with a foot pedal, an upholstered seat, armrests, a footrest and a backrest with a headrest that reclines (movable part \"back\").",
  },
  params: {
    seatHeight: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.5, max: 0.7, step: 0.01, default: 0.58, unit: "m",
      describe: { de: "Höhe der Sitzfläche über dem Boden, so weit die Säule hochgepumpt ist: 0,5 m ganz unten, 0,58 m üblich, 0,7 m für Kinder.", en: "Height of the seat above the floor, as far as the column is pumped up: 0.5 m all the way down, 0.58 m usual, 0.7 m for children." } },
    width: { type: "number", label: { de: "Sitzbreite", en: "Seat width" }, min: 0.48, max: 0.64, step: 0.01, default: 0.56, unit: "m",
      describe: { de: "Breite des Sitzpolsters zwischen den Armlehnen: 0,48 m schmal, 0,56 m üblich, 0,64 m breit.", en: "Width of the seat cushion between the armrests: 0.48 m narrow, 0.56 m usual, 0.64 m wide." } },
    backHeight: { type: "number", label: { de: "Lehnenhöhe", en: "Back height" }, min: 0.5, max: 0.75, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Höhe der Rückenlehne über der Sitzfläche, ohne Kopfstütze: 0,5 m niedrig, 0,62 m üblich, 0,75 m hoch.", en: "Height of the backrest above the seat, without the headrest: 0.5 m low, 0.62 m usual, 0.75 m tall." } },
    base: { type: "choice", label: { de: "Sockel", en: "Base" }, options: ["round", "square"],
      labels: { round: { de: "rund", en: "round" }, square: { de: "eckig", en: "square" } }, default: "round",
      describe: { de: "Sockel am Boden: rund und gewölbt wie beim alten Friseurstuhl, oder eckig und gestuft.", en: "Base on the floor: round and domed like an old barber chair, or square and stepped." } },
    footrest: { type: "choice", label: { de: "Fußstütze", en: "Footrest" }, options: ["plate", "bar"],
      labels: { plate: { de: "Platte", en: "plate" }, bar: { de: "Stange", en: "bar" } }, default: "plate",
      describe: { de: "Fußstütze vor dem Sitz: eine Platte mit Rippen oder eine runde Stange.", en: "Footrest in front of the seat: a ribbed plate or a round bar." } },
    headrest: { type: "boolean", label: { de: "Kopfstütze", en: "Headrest" }, default: true,
      describe: { de: "Ein schmales Polster oben auf der Rückenlehne für den Kopf beim Rasieren.", en: "A narrow cushion on top of the backrest for the head while shaving." } },
    color: { type: "color", label: { de: "Polster", en: "Upholstery" }, default: "#6e2a24",
      describe: { de: "Farbe des Leders: Ochsenblut #6e2a24, Schwarz #222222, Flaschengrün #2f4a3a.", en: "Colour of the leather: oxblood #6e2a24, black #222222, bottle green #2f4a3a." } },
    enamel: { type: "color", label: { de: "Emaille", en: "Enamel" }, default: "#e8e4da",
      describe: { de: "Farbe von Sockel, Säule und Armlehnenseiten: Weiß #e8e4da, Grau #5a5e62, Creme #d8ccb0.", en: "Colour of the base, the column and the armrest sides: white #e8e4da, grey #5a5e62, cream #d8ccb0." } },
  },
  presets: {
    classic: { label: { de: "Klassisch", en: "Classic" }, values: { base: "round", footrest: "plate", headrest: true, color: "#6e2a24", enamel: "#e8e4da" } },
    modern: { label: { de: "Modern", en: "Modern" }, values: { base: "square", footrest: "bar", backHeight: 0.56, color: "#222222", enamel: "#5a5e62" } },
    "child-seat": { label: { de: "Kinderstuhl", en: "Child seat" }, values: { seatHeight: 0.7, width: 0.48, backHeight: 0.5, headrest: false, color: "#2f4a3a", enamel: "#d8ccb0" } },
  },
  rig: { back: { label: { de: "Rückenlehne", en: "Backrest" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 40 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    // Four draw calls: chrome, enamel and leather standing, the leather of the backrest moving
    const chrom = material("metal", "#c8ccd0", 1, 2000), emaille = material("paint", p.enamel, 1, 3000), leder = material("paint", p.color, 1, 250);
    const t = new Parts();
    const S = p.seatHeight, W = p.width, D = 0.5, ct = 0.11, plate = 0.03;
    const seatBottom = S - ct, colTop = seatBottom - plate;
    // Base: a domed round foot (turned, closed at both ends) or two stepped square plates
    let baseTop: number;
    if (p.base === "round") {
      baseTop = 0.11;
      t.add(emaille, turned([[0.001, 0], [0.3, 0], [0.3, 0.018], [0.285, 0.04], [0.23, 0.075], [0.15, 0.1], [0.11, baseTop], [0.001, baseTop]], 40));
    } else {
      baseTop = 0.1;
      t.add(emaille, rounded(0.56, 0.05, 0.56, 0.012, 0, 0.025, 0, 2));
      t.add(emaille, rounded(0.34, 0.052, 0.34, 0.012, 0, 0.074, 0, 2));
    }
    // Column: an enamel housing with a chrome ring on top, then the chrome piston up to the seat plate
    const hTop = Math.min(0.32, colTop - 0.05);
    t.add(emaille, turned([[0.001, baseTop - 0.005], [0.085, baseTop - 0.005], [0.08, hTop - 0.02], [0.07, hTop], [0.001, hTop]], 24));
    t.add(chrom, turned([[0.001, hTop - 0.012], [0.078, hTop - 0.012], [0.078, hTop + 0.006], [0.05, hTop + 0.012], [0.001, hTop + 0.012]], 24));
    t.add(chrom, turned([[0.001, hTop], [0.045, hTop], [0.045, colTop - 0.02], [0.09, colTop - 0.005], [0.09, colTop + 0.002], [0.001, colTop + 0.002]], 24));
    // Pump pedal: a lever out of the housing to the right with a pad at its end
    t.add(chrom, rounded(0.22, 0.022, 0.035, 0.008, 0.17, baseTop + 0.05, 0.02, 2));
    t.add(chrom, rounded(0.07, 0.018, 0.09, 0.006, 0.29, baseTop + 0.045, 0.02, 2));
    // Seat: a chrome plate under a thick leather cushion with soft edges
    t.add(chrom, rounded(W + 0.04, plate, D, 0.01, 0, colTop + plate / 2, 0, 2));
    t.add(leder, rounded(W, ct + 0.004, D - 0.02, 0.04, 0, seatBottom + ct / 2 - 0.002, 0.005, 3));
    // Armrests: enamel side panels from the plate up, a leather pad on top, a chrome knob at the front end
    const armTop = S + 0.2, armX = W / 2 + 0.045, sideH = armTop - 0.04 - (colTop - 0.02);
    for (const s of [-1, 1]) {
      t.add(emaille, rounded(0.05, sideH, D - 0.1, 0.015, s * armX, colTop - 0.02 + sideH / 2, -0.03, 2));
      t.add(leder, rounded(0.085, 0.05, D - 0.06, 0.02, s * armX, armTop - 0.025, -0.01, 3));
      t.add(chrom, turned([[0.001, 0], [0.026, 0], [0.032, 0.012], [0.03, 0.028], [0.001, 0.034]], 16).rotateX(Math.PI / 2).translate(s * armX, armTop - 0.027, D / 2 - 0.04));
    }
    // Footrest: two chrome struts from under the seat front, down and forward, to a ribbed plate or a round bar
    const fy = 0.17, fz = D / 2 + 0.2, sx = W / 2 - 0.08, y0 = colTop - 0.005, z0 = D / 2 - 0.06;
    const len = Math.hypot(y0 - fy, fz - z0), tilt = Math.atan2(fz - z0, y0 - fy);
    for (const s of [-1, 1]) t.add(chrom, new CylinderGeometry(0.014, 0.014, len, 10).rotateX(-tilt).translate(s * sx, (y0 + fy) / 2, (z0 + fz) / 2));
    if (p.footrest === "plate") {
      t.add(chrom, rounded(2 * sx + 0.08, 0.02, 0.16, 0.006, 0, fy, fz, 2));
      for (let i = -2; i <= 2; i++) t.add(chrom, rounded(2 * sx + 0.04, 0.008, 0.012, 0.003, 0, fy + 0.012, fz + i * 0.028, 1));
    } else {
      t.add(chrom, new CylinderGeometry(0.02, 0.02, 2 * sx + 0.1, 16).rotateZ(Math.PI / 2).translate(0, fy, fz));
    }
    // Backrest: hinged behind the seat cushion; built upright where it sits, the headrest a narrower pad on top
    const bt = 0.12, bz = -D / 2 + 0.01, hingeY = S - 0.05;
    const back = t.moving("back", 0, hingeY, -D / 2 + 0.03);
    const bh = p.backHeight + 0.08;
    back.add(leder, rounded(W, bh, bt, 0.04, 0, S - 0.08 + bh / 2, bz, 3));
    if (p.headrest) back.add(leder, rounded(0.3, 0.13, 0.1, 0.04, 0, S + p.backHeight + 0.06, bz + 0.015, 3));
    return t.group();
  },
});
