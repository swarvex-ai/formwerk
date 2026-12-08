import { CylinderGeometry, ExtrudeGeometry, Shape } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const dentalChair = defineAsset({
  id: "dental-chair", category: "furniture",
  title: { de: "Zahnarztstuhl", en: "Dental chair" },
  description: {
    de: "Ein Behandlungsstuhl für die Zahnarztpraxis: ein gepolsterter Sitz mit schräger Beinauflage auf einer Hubsäule mit Bodenplatte, eine Rückenlehne mit Kopfstütze, die sich nach hinten legen lässt (bewegliches Teil „back“), dazu wahlweise Armlehnen, eine Speischale und eine Leuchte am Schwenkarm.",
    en: "A treatment chair for a dental surgery: an upholstered seat with a sloping leg rest on a lift column with a floor plate, a backrest with a headrest that lies back (movable part \"back\"), and optionally armrests, a spittoon and a lamp on a swing arm.",
  },
  params: {
    seatHeight: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.4, max: 0.65, step: 0.01, default: 0.48, unit: "m",
      describe: { de: "Höhe der Sitzfläche über dem Boden, so weit die Säule hochgefahren ist: 0,4 m zum Einsteigen, 0,48 m üblich, 0,65 m zum Behandeln im Stehen.", en: "Height of the seat above the floor, as far as the column is raised: 0.4 m for getting in, 0.48 m usual, 0.65 m for treating while standing." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 0.65, step: 0.01, default: 0.56, unit: "m",
      describe: { de: "Breite von Sitz und Rückenlehne: 0,5 m schmal, 0,56 m üblich, 0,65 m breit.", en: "Width of the seat and the backrest: 0.5 m narrow, 0.56 m usual, 0.65 m wide." } },
    legRest: { type: "number", label: { de: "Beinauflage", en: "Leg rest" }, min: 10, max: 40, step: 1, default: 24, unit: "°",
      describe: { de: "Wie steil die Beinauflage vorn vom Sitz abfällt: 10° fast liegend, 24° üblich, 40° steil zum Einsteigen. Bei niedrigem Sitz und steiler Auflage wird sie kürzer, damit sie über dem Boden bleibt.", en: "How steeply the leg rest falls away in front of the seat: 10° almost lying, 24° usual, 40° steep for getting in. On a low seat with a steep rest it gets shorter, so it stays above the floor." } },
    backLength: { type: "number", label: { de: "Lehnenlänge", en: "Back length" }, min: 0.6, max: 0.85, step: 0.01, default: 0.72, unit: "m",
      describe: { de: "Länge der Rückenlehne ohne Kopfstütze: 0,6 m kurz, 0,72 m üblich, 0,85 m lang.", en: "Length of the backrest without the headrest: 0.6 m short, 0.72 m usual, 0.85 m long." } },
    armrests: { type: "boolean", label: { de: "Armlehnen", en: "Armrests" }, default: true,
      describe: { de: "An: zwei gepolsterte Armlehnen auf Bügeln neben dem Sitz. Aus: ein offener Sitz.", en: "On: two padded armrests on brackets beside the seat. Off: an open seat." } },
    spittoon: { type: "boolean", label: { de: "Speischale", en: "Spittoon" }, default: true,
      describe: { de: "An: links neben dem Patienten eine Säule mit runder Speischale und Wasserhahn für den Becher. Aus: keine Speischale.", en: "On: a column with a round spittoon and a cup tap on the patient's left. Off: no spittoon." } },
    lamp: { type: "boolean", label: { de: "Leuchte", en: "Lamp" }, default: true,
      describe: { de: "An: eine Stange links neben dem Stuhl trägt auf einem Schwenkarm eine Leuchte über dem Kopf des Patienten. Aus: keine Leuchte.", en: "On: a pole on the left of the chair carries a lamp on a swing arm above the patient's head. Off: no lamp." } },
    colour: { type: "color", label: { de: "Polster", en: "Upholstery" }, default: "#3f8f9a",
      describe: { de: "Farbe der Polster: #3f8f9a Petrol, #2b4f86 Blau, #e0e0dc Hellgrau, #b8443c Rot.", en: "Colour of the upholstery: #3f8f9a teal, #2b4f86 blue, #e0e0dc light grey, #b8443c red." } },
    paint: { type: "color", label: { de: "Gehäuse", en: "Housing" }, default: "#f0efea",
      describe: { de: "Farbe von Bodenplatte, Säule und Verkleidungen: #f0efea Praxisweiß, #c8ccd0 Hellgrau, #2a2c30 Anthrazit.", en: "Colour of the floor plate, the column and the covers: #f0efea surgery white, #c8ccd0 light grey, #2a2c30 anthracite." } },
  },
  presets: {
    surgery: { label: { de: "Praxis", en: "Surgery" }, values: { seatHeight: 0.48, legRest: 24, armrests: true, spittoon: true, lamp: true, colour: "#3f8f9a" } },
    modern: { label: { de: "Modern", en: "Modern" }, values: { width: 0.6, legRest: 14, armrests: false, spittoon: false, colour: "#2b4f86", paint: "#2a2c30" } },
    "school-clinic": { label: { de: "Schulzahnklinik", en: "School clinic" }, values: { seatHeight: 0.42, width: 0.5, legRest: 34, backLength: 0.62, colour: "#b8443c", paint: "#c8ccd0" } },
  },
  rig: { back: { label: { de: "Rückenlehne", en: "Backrest" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 70 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p) {
    // Five draw calls: painted housings, chrome, the lamp face, the upholstery standing and the upholstery of the backrest
    const lack = material("paint", p.paint, 1, 1500), chrom = material("metal", "#c8ccd0", 1, 2000);
    const licht = material("glow", "#fff4d8"), polster = material("paint", p.colour, 1, 300);
    const t = new Parts();
    const S = p.seatHeight, W = p.width, th = 0.09, a = (p.legRest * Math.PI) / 180;
    const zB = -0.26, zK = 0.2, L = Math.min(0.62, (S - 0.06 - th * Math.cos(a)) / Math.sin(a));

    // Floor plate under the column; it reaches out to the left when the spittoon or the lamp stands there
    const xU = W / 2 + 0.22, unit = p.spittoon || p.lamp;
    const x1 = unit ? xU + 0.13 : 0.26, x0 = -0.26;
    t.add(lack, rounded(x1 - x0, 0.04, 0.6, 0.015, (x0 + x1) / 2, 0.02, -0.08, 2));
    // Lift column: a housing from the plate up to the seat shell
    const shellH = 0.06, shellBottom = S - th - shellH, colH = shellBottom - 0.04;
    t.add(lack, rounded(0.3, colH, 0.36, 0.04, 0, 0.04 + colH / 2, -0.08, 2));
    t.add(lack, rounded(W - 0.04, shellH, zK - zB, 0.025, 0, shellBottom + shellH / 2, (zB + zK) / 2, 2));

    // Seat and leg rest: one upholstered side profile across the width, the leg rest falling away at the knee
    const ez = zK + L * Math.cos(a), ey = S - L * Math.sin(a), nz = -Math.sin(a), ny = -Math.cos(a);
    const kz = zK - th * Math.tan(a / 2);
    const s = new Shape();
    s.moveTo(zB, S - th); s.lineTo(kz, S - th); s.lineTo(ez + th * nz, ey + th * ny); s.lineTo(ez, ey); s.lineTo(zK, S); s.lineTo(zB, S); s.lineTo(zB, S - th);
    const f = 0.025;
    t.add(polster, new ExtrudeGeometry(s, { depth: W - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelOffset: -f, bevelSegments: 2, curveSegments: 1 })
      .rotateY(-Math.PI / 2).translate(W / 2 - f, 0, 0));

    // Armrests: a chrome bracket from the shell side up to a padded rest
    if (p.armrests) for (const sx of [-1, 1]) {
      const ax = sx * (W / 2 + 0.05), ay = S + 0.16;
      t.add(chrom, rounded(0.03, ay - 0.02 - shellBottom, 0.04, 0.01, ax, (ay - 0.02 + shellBottom) / 2, 0.02, 2));
      t.add(chrom, rounded(0.05 + 0.03, 0.03, 0.04, 0.01, sx * (W / 2 + 0.01), shellBottom + 0.015, 0.02, 2));
      t.add(polster, rounded(0.08, 0.05, 0.36, 0.02, ax, ay, 0.02, 3));
    }

    // Spittoon unit and lamp pole on the patient's left (+x)
    const zU = -0.2;
    if (unit) {
      const uh = S + 0.3;
      t.add(lack, rounded(0.16, uh - 0.04, 0.18, 0.03, xU, 0.04 + (uh - 0.04) / 2, zU, 2));
      if (p.spittoon) {
        // A round bowl towards the chair, with a chrome cup tap behind it
        t.add(lack, turned([[0.001, 0], [0.06, 0], [0.13, 0.07], [0.14, 0.09], [0.12, 0.09], [0.05, 0.03], [0.001, 0.03]], 24).translate(xU - 0.08, uh - 0.02, zU + 0.12));
        t.add(chrom, new CylinderGeometry(0.008, 0.008, 0.16, 8).translate(xU - 0.02, uh + 0.07, zU - 0.05));
        t.add(chrom, new CylinderGeometry(0.007, 0.007, 0.1, 8).rotateZ(Math.PI / 2).translate(xU - 0.07, uh + 0.145, zU - 0.05));
      }
      if (p.lamp) {
        // A chrome pole up to 1.95 m, a swing arm over the chair, a short drop and the lamp head facing down
        const top = 1.95, ay = top - 0.03, hx = 0, hz = zB - 0.12;
        t.add(chrom, new CylinderGeometry(0.025, 0.025, top - uh, 12).translate(xU, (top + uh) / 2, zU - 0.04));
        const dx = hx - xU, dz = hz - (zU - 0.04), len = Math.hypot(dx, dz);
        t.add(chrom, new CylinderGeometry(0.018, 0.018, len, 10).rotateZ(Math.PI / 2).rotateY(-Math.atan2(dz, dx)).translate((xU + hx) / 2, ay, (zU - 0.04 + hz) / 2));
        t.add(chrom, new CylinderGeometry(0.014, 0.014, 0.22, 10).translate(hx, ay - 0.11, hz));
        t.add(lack, rounded(0.34, 0.08, 0.14, 0.035, hx, ay - 0.26, hz, 3));
        t.add(licht, rounded(0.28, 0.01, 0.09, 0.004, hx, ay - 0.304, hz, 1));
      }
    }

    // Backrest: hinged behind the seat, built leaning back 12°, with a narrower headrest on top
    const tilt = (12 * Math.PI) / 180, hy = S - th / 2, hz0 = zB + 0.02;
    const back = t.moving("back", 0, hy, hz0);
    const bt = 0.1, bl = p.backLength;
    back.add(polster, rounded(W, bl, bt, 0.04, 0, bl / 2 - 0.02, -bt / 2, 3).rotateX(-tilt).translate(0, hy, hz0));
    back.add(polster, rounded(0.28, 0.2, 0.09, 0.04, 0, bl + 0.06, -bt / 2 + 0.02, 3).rotateX(-tilt).translate(0, hy, hz0));
    return t.group();
  },
});
