import { CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const examinationCouch = defineAsset({
  id: "examination-couch", category: "furniture",
  title: { de: "Untersuchungsliege", en: "Examination couch" },
  description: {
    de: "Eine Untersuchungsliege für Arztpraxen, Kliniken und Krankenzimmer: ein gepolstertes Liegepolster auf einem Gestell aus Stahlrohr oder Holz, mit einem Kopfteil, das sich aufstellt (bewegliches Teil „head“), und wahlweise einer Rolle Papier am Fußende, deren Bahn über das Polster läuft.",
    en: "An examination couch for doctors' surgeries, clinics and sickrooms: an upholstered pad on a frame of steel tube or wood, with a head section that props up (movable part \"head\"), and optionally a roll of paper at the foot end whose sheet runs over the pad.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.8, max: 2.1, step: 0.01, default: 1.9, unit: "m",
      describe: { de: "Länge des Polsters mit Kopfteil: 1,8 m kurz, 1,9 m üblich, 2,1 m für große Menschen.", en: "Length of the pad with the head section: 1.8 m short, 1.9 m usual, 2.1 m for tall people." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.55, max: 0.8, step: 0.01, default: 0.65, unit: "m",
      describe: { de: "Breite des Polsters: 0,55 m schmal, 0,65 m üblich, 0,8 m breit.", en: "Width of the pad: 0.55 m narrow, 0.65 m usual, 0.8 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.5, max: 0.85, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Höhe der Liegefläche über dem Boden: 0,5 m zum leichten Aufsteigen, 0,7 m üblich, 0,85 m bequem für den Arzt im Stehen.", en: "Height of the lying surface above the floor: 0.5 m easy to climb on, 0.7 m usual, 0.85 m comfortable for a doctor standing." } },
    head: { type: "number", label: { de: "Kopfteil", en: "Head section" }, min: 0.45, max: 0.75, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Länge des Kopfteils, das sich aufstellen lässt: 0,45 m nur für den Kopf, 0,6 m üblich, 0,75 m bis zu den Schultern und zum Rücken.", en: "Length of the head section that props up: 0.45 m for the head only, 0.6 m usual, 0.75 m reaching the shoulders and the back." } },
    frame: { type: "choice", label: { de: "Gestell", en: "Frame" }, options: ["tube", "wood"], default: "tube",
      labels: { tube: { de: "Stahlrohr", en: "steel tube" }, wood: { de: "Holz", en: "wood" } },
      describe: { de: "Stahlrohr: vier runde Beine mit Querstreben unten, wie in einer heutigen Praxis; Holz: vier eckige Beine mit Zargen und Längsstreben, wie in einer alten Praxis.", en: "Steel tube: four round legs with stretchers near the floor, as in a surgery today; wood: four square legs with aprons and long stretchers, as in an old surgery." } },
    paper: { type: "boolean", label: { de: "Papier", en: "Paper" }, default: true,
      describe: { de: "An: eine Rolle Papier unter dem Fußende, ihre Bahn läuft über das Polster bis zum Kopfteil. Aus: das blanke Polster.", en: "On: a roll of paper under the foot end, its sheet running over the pad up to the head section. Off: the bare pad." } },
    color: { type: "color", label: { de: "Polster", en: "Pad" }, default: "#4a7f8c",
      describe: { de: "Farbe des Polsters: Petrol #4a7f8c, Schwarz #2a2a2c, Hellgrau #b8bcc0, Braun #6a3e2a wie altes Leder.", en: "Colour of the pad: teal #4a7f8c, black #2a2a2c, light grey #b8bcc0, brown #6a3e2a like old leather." } },
    tint: { type: "color", label: { de: "Gestellfarbe", en: "Frame colour" }, default: "#c8ccd0",
      describe: { de: "Farbe des Gestells: Chrom #c8ccd0 oder Weiß #e8e6e0 beim Stahlrohr, Eiche #9b7653 oder Nussbaum #5e3f28 beim Holz.", en: "Colour of the frame: chrome #c8ccd0 or white #e8e6e0 for steel tube, oak #9b7653 or walnut #5e3f28 for wood." } },
  },
  presets: {
    surgery: { label: { de: "Arztpraxis", en: "Surgery" }, values: { frame: "tube", paper: true, color: "#4a7f8c", tint: "#c8ccd0" } },
    "old-surgery": { label: { de: "Alte Praxis", en: "Old surgery" }, values: { frame: "wood", paper: false, color: "#6a3e2a", tint: "#5e3f28", height: 0.65, head: 0.5 } },
    "physio-bench": { label: { de: "Physiotherapie", en: "Physiotherapy" }, values: { frame: "tube", paper: true, width: 0.75, height: 0.6, head: 0.7, color: "#2a2a2c", tint: "#e8e6e0" } },
  },
  rig: { head: { label: { de: "Kopfteil", en: "Head section" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 70 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the frame, the pad and the paper standing, the pad of the head section moving
    const rohr = p.frame === "tube", gestell = rohr ? material("metal", p.tint, 1, 2500) : material("wood", p.tint, 1, 700);
    const polster = material("paint", p.color, 1, 200), papier = material("paint", "#f4f2ec", 1, 300), t = new Parts();
    const L = p.length, W = p.width, H = p.height, pd = 0.07, yb = H - pd, zh = -L / 2 + p.head;
    // The pad: a lying part from the hinge to the foot end, the head section from the hinge to the head end (−z)
    t.add(polster, rounded(W, pd, L / 2 - zh - 0.006, 0.025, 0, yb + pd / 2, (zh + 0.006 + L / 2) / 2, 3));
    const kopf = t.moving("head", 0, yb, zh);
    kopf.add(polster, rounded(W, pd, p.head - 0.006, 0.025, 0, yb + pd / 2, -L / 2 + (p.head - 0.006) / 2, 3));
    // Frame under the pad: legs set 6 cm in from the ends and 4 cm from the sides, joined by a top rail and stretchers
    const lx = W / 2 - 0.04, lz = L / 2 - 0.06, unten = 0.14;
    if (rohr) {
      const r = 0.016, stab = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
        const len = Math.hypot(x1 - x0, y1 - y0, z1 - z0), g = new CylinderGeometry(r, r, len, 12);
        if (x0 !== x1) g.rotateZ(Math.PI / 2); else if (z0 !== z1) g.rotateX(Math.PI / 2);
        return g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      };
      const top = yb - r;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        t.add(gestell, stab(sx * lx, 0.03, sz * lz, sx * lx, top, sz * lz));
        // A rubber-capped foot: a short wider sleeve at the floor
        t.add(gestell, new CylinderGeometry(r + 0.006, r + 0.008, 0.03, 12).translate(sx * lx, 0.015, sz * lz));
      }
      // Top frame under the pad, stretchers along both sides near the floor and one across in the middle
      for (const s of [-1, 1]) {
        t.add(gestell, stab(s * lx, top, -lz - r, s * lx, top, lz + r));
        t.add(gestell, stab(-lx - r, top, s * lz, lx + r, top, s * lz));
        t.add(gestell, stab(s * lx, unten, -lz, s * lx, unten, lz));
      }
      t.add(gestell, stab(-lx, unten, 0, lx, unten, 0));
      // The head section rests on a cross bar at the hinge
      t.add(gestell, stab(-lx - r, top, zh, lx + r, top, zh));
    } else {
      const q = 0.055, zarge = 0.11;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(gestell, rounded(q, yb, q, 0.004, sx * (lx - q / 2 + 0.01), yb / 2, sz * (lz - q / 2 + 0.01)));
      for (const s of [-1, 1]) {
        // Aprons under the pad on all four sides, long stretchers low down
        t.add(gestell, rounded(0.024, zarge, 2 * lz - q, 0.003, s * (lx - q / 2 + 0.01), yb - zarge / 2, 0));
        t.add(gestell, rounded(2 * lx - q, zarge, 0.024, 0.003, 0, yb - zarge / 2, s * (lz - q / 2 + 0.01)));
        t.add(gestell, rounded(0.03, 0.05, 2 * lz - q, 0.003, s * (lx - q / 2 + 0.01), unten, 0));
      }
      t.add(gestell, rounded(2 * lx - q, 0.05, 0.03, 0.003, 0, unten, 0));
      t.add(gestell, rounded(2 * lx - q, 0.03, 0.05, 0.003, 0, yb - 0.015, zh));
    }
    if (p.paper) {
      // The roll hangs under the foot end on two brackets, below the rails; its sheet comes up round the end of the pad and lies on it up to the hinge
      const pw = Math.min(0.5, W - 0.2), rr = 0.045, ry = yb - 0.165, rz = L / 2 - rr + 0.002;
      t.add(papier, new CylinderGeometry(rr, rr, pw, 20).rotateZ(Math.PI / 2).translate(0, ry, rz));
      for (const s of [-1, 1]) t.add(gestell, rounded(0.012, yb - ry + 0.02, 0.03, 0.003, s * (pw / 2 + 0.012), (yb + ry - 0.02) / 2, rz));
      t.add(papier, rounded(pw, 0.002, L / 2 - zh - 0.02, 0.0005, 0, H + 0.001, (zh + 0.02 + L / 2) / 2));
      t.add(papier, rounded(pw, H - ry - 0.005, 0.002, 0.0005, 0, (H + ry) / 2, L / 2 + 0.003));
    }
    return t.group();
  },
});
