import { CylinderGeometry, Quaternion, TorusGeometry, Vector3, type BufferGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// A round rod from a to b (pitman, belt)
const rod = (r: number, a: [number, number, number], b: [number, number, number], seg = 8): BufferGeometry => {
  const va = new Vector3(...a), d = new Vector3(...b).sub(va), l = d.length();
  return new CylinderGeometry(r, r, l, seg).translate(0, l / 2, 0)
    .applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize())).translate(...a);
};
// A round rod along x from x0 to x1 at y, z (axles, stretchers)
const axle = (r: number, x0: number, x1: number, y: number, z: number, seg = 10) =>
  turned([[0.0005, 0], [r, 0], [r, x1 - x0], [0.0005, x1 - x0]], seg).rotateZ(-Math.PI / 2).translate(x0, y, z);
// A flat cast-iron bar in the y-z plane at x, from (ya, za) to (yb, zb)
const bar = (x: number, ya: number, za: number, yb: number, zb: number, w = 0.022, t = 0.028) => {
  const l = Math.hypot(yb - ya, zb - za);
  return rounded(w, l, t, 0.006).rotateX(Math.atan2(zb - za, yb - ya)).translate(x, (ya + yb) / 2, (za + zb) / 2);
};

export const sewingTable = defineAsset({
  id: "sewing-table", category: "furniture",
  title: { de: "Nähmaschinentisch", en: "Treadle sewing table" },
  description: {
    de: "Ein Nähmaschinentisch mit Fußantrieb für Schneiderei, Nähstube und Wohnzimmer: eine Holzplatte mit Schubladen auf einem gusseisernen Gestell, unten das Tretbrett, das über eine Schubstange das große Schwungrad dreht, ein Riemen hinauf zum Handrad der schwarzen Nähmaschine auf der Platte; das Handrad dreht sich als bewegliches Teil „handwheel“.",
    en: "A treadle sewing table for a tailor's shop, a sewing room or a parlour: a wooden top with drawers on a cast-iron stand, below the treadle plate that turns the big flywheel through a pitman rod, a belt up to the handwheel of the black sewing machine on the top; the handwheel turns as the movable part \"handwheel\".",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.85, max: 1.3, step: 0.01, default: 1, unit: "m",
      describe: { de: "Breite der Tischplatte: 0,85 m ein schmaler Tisch mit schmalen Schubladen, 1 m üblich, 1,2 m ein breiter Werkstatttisch.", en: "Width of the top: 0.85 m a narrow table with narrow drawers, 1 m usual, 1.2 m a wide workshop table." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.38, max: 0.55, step: 0.01, default: 0.44, unit: "m",
      describe: { de: "Tiefe der Tischplatte von vorn nach hinten: 0,4 m schmal, 0,44 m üblich, 0,55 m für große Stoffe.", en: "Depth of the top from front to back: 0.4 m narrow, 0.44 m usual, 0.55 m for large cloth." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.7, max: 0.8, step: 0.01, default: 0.76, unit: "m",
      describe: { de: "Höhe der Tischplatte über dem Boden: 0,72 m niedrig, 0,76 m üblich, 0,8 m hoch.", en: "Height of the top above the floor: 0.72 m low, 0.76 m usual, 0.8 m high." } },
    drawers: { type: "integer", label: { de: "Schubladen", en: "Drawers" }, min: 0, max: 3, default: 2,
      describe: { de: "Schubladen übereinander auf jeder Seite unter der Platte: 0 keine, 2 üblich, 3 ein hoher Kasten.", en: "Drawers stacked on each side under the top: 0 none, 2 usual, 3 a tall stack." } },
    flywheel: { type: "number", label: { de: "Schwungrad", en: "Flywheel" }, min: 0.26, max: 0.4, step: 0.01, default: 0.32, unit: "m",
      describe: { de: "Durchmesser des eisernen Schwungrads am rechten Gestell: 0,28 m klein, 0,32 m üblich, 0,4 m groß für schwere Stoffe.", en: "Diameter of the iron flywheel on the right side of the stand: 0.28 m small, 0.32 m usual, 0.4 m big for heavy cloth." } },
    color: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#6b4527",
      describe: { de: "Farbe des Holzes: Nussbaum #6b4527, Eiche #8a6a42, dunkle Eiche #4a3220.", en: "Colour of the wood: walnut #6b4527, oak #8a6a42, dark oak #4a3220." } },
    machine: { type: "color", label: { de: "Maschine", en: "Machine" }, default: "#141414",
      describe: { de: "Lackfarbe der Nähmaschine: schwarz #141414, dunkelgrün #1d3326, weinrot #4a1a1a.", en: "Enamel colour of the sewing machine: black #141414, dark green #1d3326, wine red #4a1a1a." } },
  },
  presets: {
    parlour: { label: { de: "Wohnstube", en: "Parlour" }, values: { width: 1, drawers: 2 } },
    workshop: { label: { de: "Schneiderwerkstatt", en: "Tailor's workshop" }, values: { width: 1.2, depth: 0.52, drawers: 3, flywheel: 0.38, color: "#8a6a42" } },
    plain: { label: { de: "Schlicht", en: "Plain" }, values: { width: 0.85, drawers: 0, flywheel: 0.28 } },
  },
  rig: { handwheel: { label: { de: "Handrad", en: "Handwheel" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 360 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 18000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.color, 1, 600, { grain: "part" }), eisen = material("iron", "#2a2724", 2, 7200, { rust: 0.15 });
    const lack = material("paint", p.machine, 1, 3000), blank = material("metal", "#b9b6ae", 1, 7800), t = new Parts();
    const W = p.width, D = p.depth, H = p.height, n = p.drawers, Rf = p.flywheel / 2, dick = 0.025;
    const unter = H - dick, xs = 0.24, zf = -0.03, yF = Math.max(0.3, Rf + 0.14);
    // Top: one board with rounded edges
    t.add(holz, grained(rounded(W, dick, D, 0.008, 0, H - dick / 2, 0), "x"));
    // Drawer stacks hang under the top outside the iron side frames, one box per side with n fronts and turned knobs
    if (n > 0) {
      const x0 = xs + 0.02, x1 = W / 2 - 0.02, hk = 0.11 * n, bw = x1 - x0, zb = D / 2 - 0.023;
      for (const s of [-1, 1]) {
        const xm = s * (x0 + x1) / 2;
        t.add(holz, grained(rounded(bw, hk, D - 0.05, 0.004, xm, unter - hk / 2, -0.005), "x"));
        for (let k = 0; k < n; k++) {
          const yk = unter - 0.055 - k * 0.11;
          t.add(holz, grained(rounded(bw - 0.02, 0.094, 0.014, 0.004, xm, yk, zb), "x"));
          t.add(holz, turned([[0.0005, 0], [0.011, 0], [0.012, 0.006], [0.009, 0.016], [0.0005, 0.022]], 10).rotateX(Math.PI / 2).translate(xm, yk, zb + 0.007));
        }
      }
    }
    // Two cast-iron side frames in the y-z plane: splayed legs on feet, a top rail, a ring in the middle, a bearing bar
    const zt = D / 2 - 0.07, zu = Math.min(D / 2 - 0.02, zt + 0.06), yR = (yF + unter) / 2, rR = Math.min(0.085, (unter - yF) / 2 - 0.04);
    const zl = (y: number) => zu + ((zt - zu) * (y - 0.03)) / (unter - 0.04);
    for (const s of [-1, 1]) {
      const x = s * xs;
      for (const z of [-1, 1]) {
        t.add(eisen, bar(x, 0.03, z * zu, unter - 0.01, z * zt));
        t.add(eisen, rounded(0.04, 0.03, 0.11, 0.008, x, 0.015, z * (zu - 0.01)));
      }
      t.add(eisen, rounded(0.026, 0.026, 2 * zt + 0.03, 0.006, x, unter - 0.013, 0));
      t.add(eisen, rounded(0.022, 0.024, 2 * zl(yF), 0.006, x, yF, 0));
      t.add(eisen, rounded(0.022, 0.024, 2 * zl(0.12), 0.006, x, 0.12, 0));
      t.add(eisen, new TorusGeometry(rR, 0.011, 8, 28).rotateY(Math.PI / 2).translate(x, yR, 0));
      t.add(eisen, bar(x, yF + 0.012, 0, yR - rR, 0, 0.02, 0.022));
      t.add(eisen, bar(x, yR + rR, 0, unter - 0.026, 0, 0.02, 0.022));
    }
    // Stretchers between the frames: one at the back near the top, one low at the back; the treadle axle low in front
    t.add(eisen, axle(0.011, -xs, xs, unter - 0.12, -zt + 0.01));
    t.add(eisen, axle(0.011, -xs, xs, 0.12, -zl(0.12)));
    t.add(eisen, axle(0.009, -xs, xs, 0.11, 0.04));
    // Treadle: a lattice plate lying a little tilted on its axle, an outer frame with slats along z
    const tw = 2 * xs - 0.05, td = 0.28, tilt = (6 * Math.PI) / 180;
    const platte = (g: BufferGeometry) => g.rotateX(tilt).translate(0, 0.11, 0.04);
    for (const z of [-td / 2, td / 2]) t.add(eisen, platte(rounded(tw, 0.014, 0.02, 0.004, 0, 0, z)));
    for (let k = 0; k <= 6; k++) t.add(eisen, platte(rounded(0.018, 0.012, td, 0.004, -tw / 2 + 0.009 + (k * (tw - 0.018)) / 6, 0, 0)));
    // Flywheel inside the right frame (its axle rises with the radius, so the rim clears the treadle): rim, hub, six spokes,
    // axle into the frame; it stands still, the handwheel turns
    const xF = xs - 0.05;
    t.add(eisen, turned([[Rf - 0.022, -0.012], [Rf, -0.012], [Rf + 0.004, -0.006], [Rf - 0.004, 0], [Rf + 0.004, 0.006], [Rf, 0.012], [Rf - 0.022, 0.012], [Rf - 0.022, -0.012]], 40).rotateZ(Math.PI / 2).translate(xF, yF, zf));
    t.add(eisen, turned([[0.012, -0.03], [0.03, -0.03], [0.03, 0.03], [0.012, 0.03]], 14).rotateZ(Math.PI / 2).translate(xF, yF, zf));
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      t.add(eisen, rod(0.008, [xF, yF + 0.028 * Math.cos(a), zf + 0.028 * Math.sin(a)], [xF, yF + (Rf - 0.02) * Math.cos(a), zf + (Rf - 0.02) * Math.sin(a)], 6));
    }
    t.add(eisen, axle(0.012, xF, xs, yF, zf));
    // Pitman rod from the back of the treadle up to a crank pin on the flywheel's inner face
    const xP = xF - 0.04, hinten: [number, number, number] = [xP, 0.11 + Math.sin(tilt) * 0.12, 0.04 - Math.cos(tilt) * 0.12];
    t.add(eisen, axle(0.008, xP, xF - 0.012, yF - 0.07, zf));
    t.add(eisen, rod(0.008, hinten, [xP, yF - 0.07, zf]));
    // The machine: bed on the top, pillar on the right, arm to the head on the left with needle bar and presser foot
    const yb = H + 0.035, xm = xF - 0.2, za = zf - 0.02, ya = yb + 0.17;
    t.add(lack, rounded(0.38, 0.035, 0.18, 0.008, xm, H + 0.0175, 0));
    t.add(lack, rounded(0.08, 0.17, 0.075, 0.02, xm + 0.13, yb + 0.085, za));
    t.add(lack, turned([[0.03, 0], [0.034, 0.03], [0.03, 0.26], [0.026, 0.28], [0.0005, 0.281]], 16).rotateZ(Math.PI / 2).translate(xm + 0.15, ya, za));
    t.add(lack, rounded(0.065, 0.11, 0.075, 0.015, xm - 0.15, ya - 0.025, za + 0.005));
    t.add(lack, rounded(0.035, 0.035, 0.03, 0.006, xm - 0.15, ya - 0.08, za + 0.045));
    t.add(eisen, turned([[0.004, 0], [0.004, 0.11]], 8, xm - 0.15, yb + 0.025, za + 0.05));
    t.add(eisen, rounded(0.022, 0.004, 0.03, 0.001, xm - 0.15, yb + 0.002, za + 0.05));
    t.add(eisen, turned([[0.0005, 0], [0.0015, 0], [0.0015, 0.025], [0.0005, 0.03]], 6, xm - 0.15, yb + 0.004, za + 0.05));
    // Spool of thread on a pin on top of the arm
    t.add(eisen, turned([[0.003, 0], [0.003, 0.06]], 6, xm + 0.02, ya + 0.025, za));
    t.add(holz, turned([[0.0005, 0], [0.014, 0], [0.014, 0.004], [0.011, 0.006], [0.011, 0.032], [0.014, 0.034], [0.014, 0.038], [0.0005, 0.038]], 14, xm + 0.02, ya + 0.03, za));
    t.add(eisen, axle(0.008, xm + 0.15, xF, ya, za));
    // Belt: two strands from the flywheel groove to the handwheel pulley, on the outer tangents of both circles
    const rp = 0.045, dY = ya - yF, phi = Math.asin((rp - Rf) / dY);
    for (const s of [-1, 1]) {
      const c = Math.cos(phi), sn = Math.sin(phi);
      t.add(eisen, rod(0.004, [xF, yF + Rf * sn, zf + s * Rf * c], [xF - 0.009, ya + rp * sn, za + s * rp * c], 6));
    }
    // Handwheel on the right end of the arm: rim, pulley groove and hub with five spokes, turning about x
    const rad = t.moving("handwheel", xF, ya, za), r = 0.07;
    rad.add(blank, turned([[r - 0.012, -0.012], [r, -0.012], [r, 0.004], [rp + 0.004, 0.004], [rp, 0.008], [rp + 0.004, 0.014], [rp - 0.004, 0.014], [rp - 0.004, -0.012], [r - 0.012, -0.012]], 32).rotateZ(Math.PI / 2).translate(xF, ya, za));
    rad.add(blank, turned([[0.0005, -0.024], [0.016, -0.024], [0.016, 0.004], [0.0005, 0.004]], 14).rotateZ(Math.PI / 2).translate(xF, ya, za));
    for (let k = 0; k < 5; k++) {
      const a = (k * 2 * Math.PI) / 5;
      rad.add(blank, rod(0.005, [xF, ya + 0.014 * Math.cos(a), za + 0.014 * Math.sin(a)], [xF, ya + (r - 0.01) * Math.cos(a), za + (r - 0.01) * Math.sin(a)], 6));
    }
    return t.group();
  },
});
