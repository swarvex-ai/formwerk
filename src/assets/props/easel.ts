import { BoxGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const easel = defineAsset({
  id: "easel", category: "props",
  title: { de: "Staffelei", en: "Easel" },
  description: {
    de: "Eine Atelierstaffelei aus Holz für Maler und Kunstschulen: zwei Kufen auf dem Boden, zwei Ständer und ein Mittelmast, hinten eine schräge Strebe, vorn eine Ablage mit Leiste, auf der die Leinwand steht, und oben eine Klemme, die sich am Mast auf und ab schieben lässt.",
    en: "A wooden studio easel for painters and art schools: two runners on the floor, two uprights and a centre mast, a slanted brace behind, a tray with a lip in front that the canvas stands on, and a clamp at the top that slides up and down the mast.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.5, max: 2.4, step: 0.01, default: 1.9, unit: "m",
      describe: { de: "Höhe bis zur Spitze des Mastes: 1,5 m eine kleine Staffelei für die Schule, 1,9 m üblich im Atelier, 2,4 m für große Leinwände.", en: "Height to the top of the mast: 1.5 m a small school easel, 1.9 m usual in a studio, 2.4 m for large canvases." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 0.9, step: 0.01, default: 0.64, unit: "m",
      describe: { de: "Abstand der beiden Kufen am Boden; die Ständer stehen 8 cm weiter innen: 0,5 m schmal, 0,64 m üblich, 0,9 m breit und standfest.", en: "Distance between the two runners on the floor; the uprights stand 8 cm further in: 0.5 m narrow, 0.64 m usual, 0.9 m wide and steady." } },
    tray: { type: "number", label: { de: "Ablagenhöhe", en: "Tray height" }, min: 0.4, max: 1.1, step: 0.01, default: 0.72, unit: "m",
      describe: { de: "Höhe der Ablage, auf der die Leinwand steht: 0,4 m für eine hohe Leinwand, 0,72 m üblich im Sitzen, 1,1 m zum Malen im Stehen.", en: "Height of the tray the canvas stands on: 0.4 m for a tall canvas, 0.72 m usual when seated, 1.1 m for painting standing up." } },
    canvasWidth: { type: "number", label: { de: "Leinwandbreite", en: "Canvas width" }, min: 0.3, max: 1.2, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite der Leinwand: 0,3 m eine kleine Studie, 0,6 m üblich, 1,2 m ein großes Bild.", en: "Width of the canvas: 0.3 m a small study, 0.6 m usual, 1.2 m a large painting." } },
    canvasHeight: { type: "number", label: { de: "Leinwandhöhe", en: "Canvas height" }, min: 0.3, max: 1.2, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Höhe der Leinwand: 0,3 m eine kleine Studie, 0,8 m üblich, 1,2 m ein großes Bild (kürzer, wenn sie sonst über den Mast ragen würde).", en: "Height of the canvas: 0.3 m a small study, 0.8 m usual, 1.2 m a large painting (shorter if it would otherwise reach above the mast)." } },
    canvas: { type: "choice", label: { de: "Leinwand", en: "Canvas" }, options: ["sketch", "blank", "none"], default: "sketch",
      labels: { sketch: { de: "Skizze", en: "Sketch" }, blank: { de: "leer", en: "Blank" }, none: { de: "keine", en: "None" } },
      describe: { de: "Was auf der Staffelei steht: eine Leinwand mit einer Kohleskizze einer Landschaft, eine leere Leinwand, oder keine.", en: "What stands on the easel: a canvas with a charcoal sketch of a landscape, a blank canvas, or none." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#a87c52",
      describe: { de: "Farbe des Holzes: #a87c52 Buche geölt, #c9a476 helle Kiefer, #6a4a30 dunkle Eiche.", en: "Colour of the wood: #a87c52 oiled beech, #c9a476 light pine, #6a4a30 dark oak." } },
  },
  presets: {
    studio: { label: { de: "Atelier", en: "Studio" }, values: { canvas: "sketch" } },
    school: { label: { de: "Schule", en: "School" }, values: { height: 1.5, width: 0.54, tray: 0.6, canvasWidth: 0.42, canvasHeight: 0.56, canvas: "blank", colour: "#c9a476" } },
    large: { label: { de: "Großformat", en: "Large format" }, values: { height: 2.4, width: 0.86, tray: 0.5, canvasWidth: 1.2, canvasHeight: 1.2, colour: "#6a4a30" } },
  },
  rig: { clamp: { label: { de: "Klemme", en: "Clamp" }, type: "slide", axis: [0, 1, 0], min: 0, max: 0.8 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: the wood of the frame, the canvas, the charcoal of the sketch, and the clamp
    const holz = material("wood", p.colour, 1, 650, { grain: "part" });
    const leinen = material("paint", "#ece6d8", 1, 400), kohle = material("paint", "#2e2a26", 1, 1000, { plain: true });
    const t = new Parts();
    const H = p.height, ra = 0.004;
    // The base: two runners along z, joined on top by a front crossbar under the uprights (z = 0) and a back one
    const B = p.width, D = 0.3 * H + 0.15, rh = 0.06, zv = 0.2, zh = zv - D + 0.05;
    for (const s of [-1, 1]) t.add(holz, grained(rounded(0.05, rh, D, ra, s * B / 2, rh / 2, zv - D / 2), "z"));
    for (const z of [0, zh]) t.add(holz, grained(rounded(B + 0.05, 0.05, 0.05, ra, 0, rh + 0.025, z), "x"));
    // Two uprights on the front crossbar and a centre mast between them; a crossbar behind joins the upright tops
    const y0 = rh + 0.05, U = B / 2 - 0.08, Hu = 0.62 * H, mz = 0.0225;
    for (const s of [-1, 1]) t.add(holz, grained(rounded(0.05, Hu - y0, 0.04, ra, s * U, (y0 + Hu) / 2, 0), "y"));
    t.add(holz, grained(rounded(0.06, H - y0, 2 * mz, ra, 0, (y0 + H) / 2, 0), "y"));
    t.add(holz, grained(rounded(2 * U + 0.05, 0.05, 0.025, ra, 0, Hu - 0.025, -mz - 0.0125), "x"));
    // The brace: from the back of the mast down to the back crossbar
    const yb = 0.55 * H, dz = -mz - 0.0125 - zh, dy = yb - (y0 + 0.01), len = Math.hypot(dz, dy);
    t.add(holz, grained(rounded(0.04, len, 0.025, ra).rotateX(Math.atan2(dz, dy)).translate(0, (yb + y0 + 0.01) / 2, (zh - mz - 0.0125) / 2), "y"));

    // The tray: a shelf on a block in front of the mast, with a lip at the front edge that keeps the canvas on it
    const yt = p.tray, td = 0.09, tw = 2 * U + 0.14, zt = mz + td / 2;
    t.add(holz, grained(rounded(tw, 0.025, td, ra, 0, yt - 0.0125, zt), "x"));
    t.add(holz, grained(rounded(tw, 0.035, 0.015, ra, 0, yt + 0.005, mz + td - 0.0075), "x"));
    t.add(holz, grained(rounded(0.06, 0.12, 0.03, ra, 0, yt - 0.085, mz + 0.015), "y"));

    // The canvas: a stretched canvas 2.2 cm deep standing on the tray against the mast, never above the clamp's room
    const cd = 0.022, zc = mz + 0.003 + cd / 2, Hc = Math.min(p.canvasHeight, H - 0.12 - yt), Wc = p.canvasWidth;
    if (p.canvas !== "none") t.add(leinen, new BoxGeometry(Wc, Hc, cd).translate(0, yt + Hc / 2, zc));

    // A charcoal sketch of a landscape: a horizon, two hills and a sun, each a chain of thin strokes on the canvas;
    // from its own stream, so the rest does not change with it
    if (p.canvas === "sketch") {
      const r = rng(seed + 1), zs = zc + cd / 2 + 0.0006, m = 0.08 * Math.min(Wc, Hc);
      const strich = (pts: [number, number][]) => {
        for (let i = 1; i < pts.length; i++) {
          const [ax, ay] = pts[i - 1], [bx, by] = pts[i], d = Math.hypot(bx - ax, by - ay);
          t.add(kohle, new BoxGeometry(d + 0.005, 0.005, 0.001).rotateZ(Math.atan2(by - ay, bx - ax)).translate((ax + bx) / 2, (ay + by) / 2, zs));
        }
      };
      const x0 = -Wc / 2 + m, x1 = Wc / 2 - m, ya = yt + m, h = Hc - 2 * m, hz = ya + h * (0.3 + 0.1 * r());
      strich([[x0, hz], [x1, hz + (r() - 0.5) * 0.01]]);
      for (let k = 0; k < 2; k++) {
        const a = x0 + (x1 - x0) * (k === 0 ? 0.02 * r() : 0.35 + 0.15 * r()), b = Math.min(x1, a + (x1 - x0) * (0.5 + 0.2 * r())), top = h * (0.18 + 0.12 * r());
        const pts: [number, number][] = [];
        for (let i = 0; i <= 10; i++) pts.push([a + ((b - a) * i) / 10, hz + top * Math.sin((Math.PI * i) / 10)]);
        strich(pts);
      }
      const rs = 0.07 * Math.min(Wc, h), sx = x1 - rs - (x1 - x0) * 0.1 * r(), sy = ya + h - rs - 0.05 * h * r(), sun: [number, number][] = [];
      for (let i = 0; i <= 12; i++) sun.push([sx + rs * Math.cos((2 * Math.PI * i) / 12), sy + rs * Math.sin((2 * Math.PI * i) / 12)]);
      strich(sun);
    }

    // The clamp: a sleeve around the mast with a jaw over the top of the canvas and a knob; it rests on the canvas
    // (or 0.5 m above the tray without one) and slides up the mast
    const yc = p.canvas === "none" ? Math.min(yt + 0.5, H - 0.2) : yt + Hc;
    const room = Math.max(0, Math.floor((H - 0.1 - yc) * 100) / 100);
    const k = t.moving("clamp", 0, yc, 0, { max: room });
    k.add(holz, grained(rounded(0.09, 0.08, 0.075, ra, 0, yc + 0.04, 0.0025), "y"));
    k.add(holz, grained(rounded(0.12, 0.022, zc + cd / 2 + 0.012 - 0.04, ra, 0, yc + 0.011, (0.04 + zc + cd / 2 + 0.012) / 2), "x"));
    k.add(holz, grained(rounded(0.12, 0.05, 0.012, ra, 0, yc - 0.003, zc + cd / 2 + 0.006), "x"));
    k.add(holz, turned([[0.001, 0], [0.008, 0], [0.008, 0.02], [0.016, 0.026], [0.016, 0.04], [0.001, 0.042]], 12).rotateZ(-Math.PI / 2).translate(0.045, yc + 0.045, 0));
    return t.group();
  },
});
