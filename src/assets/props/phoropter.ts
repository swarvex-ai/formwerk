import { CylinderGeometry, TorusGeometry, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// A flat round part with chamfered edges, its axis along z, centred at x, y, z
const scheibe = (r: number, d: number, f: number, n: number, x: number, y: number, z: number): BufferGeometry =>
  turned([[0.001, -d / 2], [r - f, -d / 2], [r, -d / 2 + f], [r, d / 2 - f], [r - f, d / 2], [0.001, d / 2]], n)
    .rotateX(Math.PI / 2).translate(x, y, z);

export const phoropter = defineAsset({
  id: "phoropter", category: "props",
  title: { de: "Phoropter", en: "Phoropter" },
  description: {
    de: "Ein Phoropter für die Augenprüfung beim Optiker oder Augenarzt: der Refraktionskopf mit zwei runden Gläsergehäusen und schwarzen Drehknöpfen, kleinen Sehlöchern für beide Augen und einer Stirnstütze, an einem schwenkbaren Arm von einer Säule auf einer Bodenplatte oder auf Rollen.",
    en: "A phoropter for the eye test at an optician's or an eye doctor's: the refraction head with two round lens housings and black dials, small sight holes for both eyes and a forehead rest, on an arm that swings from a column on a floor plate or on castors.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.1, max: 1.5, step: 0.01, default: 1.25, unit: "m",
      describe: { de: "Höhe der Sehlöcher über dem Boden, also die Augenhöhe der Person auf dem Stuhl: 1,1 m für Kinder, 1,25 m üblich, 1,5 m im Stehen oder auf einem hohen Stuhl.", en: "Height of the sight holes above the floor, the eye height of the person in the chair: 1.1 m for children, 1.25 m usual, 1.5 m standing or on a high chair." } },
    reach: { type: "number", label: { de: "Armlänge", en: "Arm reach" }, min: 0.3, max: 0.7, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Wie weit der Arm von der Säule bis zum Kopf reicht: 0,3 m ein kurzer Arm, 0,45 m üblich, 0,7 m für einen breiten Untersuchungsstuhl.", en: "How far the arm reaches from the column to the head: 0.3 m a short arm, 0.45 m usual, 0.7 m for a wide examination chair." } },
    width: { type: "number", label: { de: "Kopfbreite", en: "Head width" }, min: 0.28, max: 0.36, step: 0.01, default: 0.31, unit: "m",
      describe: { de: "Breite des Refraktionskopfs über beide Gläsergehäuse: 0,28 m ein kleines Gerät, 0,31 m üblich, 0,36 m ein großes älteres Gerät.", en: "Width of the refraction head across both lens housings: 0.28 m a small instrument, 0.31 m usual, 0.36 m a large older instrument." } },
    dials: { type: "integer", label: { de: "Drehknöpfe", en: "Dials" }, min: 1, max: 3, default: 3,
      describe: { de: "Wie viele Drehknöpfe übereinander auf jedem Gehäuse sitzen, jeder kleiner als der darunter: 1 nur für die Kugelgläser, 3 auch für Zylinder und Achse.", en: "How many dials sit stacked on each housing, each smaller than the one under it: 1 for the sphere lenses only, 3 also for the cylinder and its axis." } },
    crossCylinder: { type: "boolean", label: { de: "Kreuzzylinder", en: "Cross cylinder" }, default: true,
      describe: { de: "Ob vor jedem Sehloch an einem Bügel ein schwarzer Ring hängt, der Kreuzzylinder, mit dem der Optiker die Zylinderachse prüft.", en: "Whether a black ring hangs on a bracket in front of each sight hole, the cross cylinder the optician uses to check the cylinder axis." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["plate", "castors"], default: "plate",
      labels: { plate: { de: "Bodenplatte", en: "floor plate" }, castors: { de: "Rollen", en: "castors" } },
      describe: { de: "Worauf die Säule steht: eine schwere runde Bodenplatte oder ein Fünfstern mit Rollen, um das Gerät zu verschieben.", en: "What the column stands on: a heavy round floor plate or a five-star base with castors to move the instrument." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Casing colour" }, default: "#dedbd3",
      describe: { de: "Farbe von Kopf, Arm und Fuß: hellgrau #dedbd3, Weiß #f0efea, ein Praxisblau #8fb3cf, ein altes Schwarz #2e3135.", en: "Colour of the head, the arm and the base: light grey #dedbd3, white #f0efea, a practice blue #8fb3cf, an old black #2e3135." } },
  },
  presets: {
    "refraction-unit": { label: { de: "Refraktionsplatz", en: "Refraction unit" }, values: { base: "plate", dials: 3, crossCylinder: true } },
    mobile: { label: { de: "Fahrbar", en: "Mobile" }, values: { base: "castors", reach: 0.35, width: 0.29, dials: 2, crossCylinder: false, colour: "#f0efea" } },
    vintage: { label: { de: "Altes Gerät", en: "Vintage" }, values: { width: 0.35, reach: 0.55, height: 1.2, dials: 2, colour: "#2e3135" } },
  },
  rig: { arm: { label: { de: "Arm", en: "Arm" }, type: "rotate", axis: [0, 1, 0], min: -90, max: 90 } },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p) {
    const t = new Parts();
    // Sheet metal and castings drawn solid: effective densities for the hollow parts
    const lack = material("paint", p.colour, 1, 900), chrom = material("metal", "#c9ccd0", 1, 2500);
    const schwarz = material("plastic", "#17181a", 1, 900);
    const H = p.height, yA = H + 0.17, R = 0.22 * p.width, hc = p.width / 2 - R, d = 0.07, X = p.reach;

    // The column from the base up into a collar with a black clamp knob
    const fuss = p.base === "plate" ? 0.04 : 0.09;
    t.add(chrom, new CylinderGeometry(0.024, 0.024, yA - 0.04 - fuss + 0.01, 18).translate(0, fuss - 0.01 + (yA - 0.04 - fuss + 0.01) / 2, 0));
    t.add(lack, turned([[0.001, yA - 0.09], [0.032, yA - 0.09], [0.036, yA - 0.085], [0.036, yA - 0.03], [0.034, yA - 0.025], [0.001, yA - 0.025]], 20));
    t.add(lack, new CylinderGeometry(0.005, 0.005, 0.03, 8).rotateX(Math.PI / 2).translate(0, yA - 0.06, -0.045));
    t.add(schwarz, scheibe(0.014, 0.016, 0.004, 14, 0, yA - 0.06, -0.064));

    if (p.base === "plate") {
      // A heavy plate with a chamfered edge and a boss round the column
      t.add(lack, turned([[0.26, 0], [0.26, 0.016], [0.24, 0.028], [0.05, 0.032], [0.04, 0.05], [0.001, 0.05]], 40));
    } else {
      // Five legs from a hub, each with a castor in a fork at its tip
      t.add(lack, turned([[0.001, 0.07], [0.045, 0.07], [0.045, 0.11], [0.03, 0.12], [0.001, 0.12]], 20));
      for (let k = 0; k < 5; k++) {
        const w = (k * 2 * Math.PI) / 5, L = 0.28, s = Math.sin(w), c = Math.cos(w);
        t.add(lack, rounded(0.045, 0.028, L, 0.006, 0, 0.09, L / 2).rotateY(w));
        t.add(lack, rounded(0.03, 0.03, 0.03, 0.005, 0, 0.065, L - 0.02).rotateY(w));
        t.add(schwarz, new CylinderGeometry(0.026, 0.026, 0.02, 16).rotateZ(Math.PI / 2).rotateY(w).translate(s * (L - 0.035), 0.026, c * (L - 0.035)));
      }
    }

    // The arm, its hub, the hanger and the head swing together about the column
    const a = t.moving("arm", 0, yA - 0.025, 0);
    a.add(lack, turned([[0.001, yA - 0.025], [0.034, yA - 0.025], [0.036, yA - 0.02], [0.036, yA + 0.025], [0.032, yA + 0.03], [0.001, yA + 0.03]], 20));
    a.add(lack, rounded(X + 0.02, 0.04, 0.05, 0.012, X / 2, yA + 0.002, 0));
    a.add(lack, turned([[0.001, yA - 0.05], [0.022, yA - 0.05], [0.026, yA - 0.04], [0.026, yA + 0.018], [0.022, yA + 0.024], [0.001, yA + 0.024]], 16, X));
    a.add(lack, new CylinderGeometry(0.011, 0.011, yA - 0.04 - (H + 0.05), 14).translate(X, (yA - 0.04 + H + 0.05) / 2, 0));
    a.add(schwarz, scheibe(0.012, 0.014, 0.003, 12, X, yA - 0.03, 0.032));

    // The head: two lens housings with dials on the front (+z), a bridge between them, a sight hole for each eye and
    // a forehead rest at the back
    const yh = H + 0.018;
    for (const s of [-1, 1]) {
      const xh = X + s * hc;
      a.add(lack, scheibe(R, d, 0.009, 36, xh, yh, 0));
      // The dials, each smaller and standing further out
      for (let k = 0; k < p.dials; k++) {
        const rk = R * [0.5, 0.36, 0.22][k], tk = 0.013;
        a.add(schwarz, new CylinderGeometry(rk, rk, tk, 24).rotateX(Math.PI / 2).translate(xh, yh, d / 2 + tk / 2 + k * tk - 0.001));
      }
      // The sight hole: a black tube through the housing
      a.add(schwarz, new CylinderGeometry(0.012, 0.012, d + 0.014, 16).rotateX(Math.PI / 2).translate(X + s * 0.031, H, 0));
      a.add(schwarz, new TorusGeometry(0.0125, 0.0028, 6, 18).translate(X + s * 0.031, H, d / 2 + 0.007));
      if (p.crossCylinder) {
        // A bracket from the top of the bridge, out and down to a ring in front of the sight hole, with a small knob
        const zr = d / 2 + 0.05, xr = X + s * 0.031;
        a.add(schwarz, rounded(0.007, 0.007, zr - 0.02, 0.002, xr, yh + 0.035, 0.02 + (zr - 0.02) / 2));
        a.add(schwarz, rounded(0.007, yh + 0.038 - (H + 0.016), 0.007, 0.002, xr, (yh + 0.038 + H + 0.016) / 2, zr));
        a.add(schwarz, new TorusGeometry(0.016, 0.0035, 8, 24).translate(xr, H, zr));
        a.add(schwarz, new CylinderGeometry(0.004, 0.004, 0.014, 8).rotateZ(Math.PI / 2).translate(xr + s * 0.025, H, zr));
      }
    }
    a.add(lack, rounded(2 * hc + 0.02, 0.05, d - 0.01, 0.01, X, yh + 0.017, 0));
    a.add(schwarz, rounded(0.12, 0.028, 0.02, 0.008, X, yh + 0.03, -d / 2 + 0.002));
    return t.group();
  },
});
