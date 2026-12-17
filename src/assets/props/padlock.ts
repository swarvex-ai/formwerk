import { CylinderGeometry, Shape, ShapeGeometry, SphereGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const padlock = defineAsset({
  id: "padlock", category: "props",
  title: { de: "Vorhängeschloss", en: "Padlock" },
  description: {
    de: "Ein Vorhängeschloss für Tore, Truhen, Spinde, Ketten und Schlüsseldienste: ein Körper aus Messing oder aus geschichteten Stahlplatten mit Nieten, vorn ein Schlüsselloch, oben ein runder Bügel aus Stahl. Es steht aufrecht auf seiner Unterseite. Der Bügel springt nach oben auf (beweglicher Teil „shackle“).",
    en: "A padlock for gates, chests, lockers, chains and locksmiths: a body of brass or of laminated steel plates with rivets, a keyhole at the front and a round steel shackle on top. It stands upright on its underside. The shackle springs up to open (movable part \"shackle\").",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.025, max: 0.1, step: 0.001, default: 0.05, unit: "m",
      describe: { de: "Breite des Körpers: 0,025 m ein Kofferschloss, 0,05 m ein übliches Schloss, 0,1 m ein schweres Torschloss.", en: "Width of the body: 0.025 m a luggage lock, 0.05 m a usual lock, 0.1 m a heavy gate lock." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.02, max: 0.09, step: 0.001, default: 0.042, unit: "m",
      describe: { de: "Höhe des Körpers ohne Bügel: 0,02 m flach, 0,042 m üblich, 0,09 m ein hohes Torschloss.", en: "Height of the body without the shackle: 0.02 m flat, 0.042 m usual, 0.09 m a tall gate lock." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.012, max: 0.04, step: 0.001, default: 0.022, unit: "m",
      describe: { de: "Dicke des Körpers von vorn nach hinten: 0,012 m schlank, 0,022 m üblich, 0,04 m ein dicker Block.", en: "Thickness of the body from front to back: 0.012 m slim, 0.022 m usual, 0.04 m a thick block." } },
    shackle: { type: "number", label: { de: "Bügelhöhe", en: "Shackle height" }, min: 0.01, max: 0.08, step: 0.001, default: 0.024, unit: "m",
      describe: { de: "Wie weit die geraden Schenkel des Bügels über dem Körper stehen: 0,01 m kurz, 0,024 m üblich, 0,08 m ein langer Bügel für dicke Ketten.", en: "How far the straight legs of the shackle stand above the body: 0.01 m short, 0.024 m usual, 0.08 m a long shackle for thick chains." } },
    bar: { type: "number", label: { de: "Bügelstärke", en: "Shackle bar" }, min: 0.004, max: 0.014, step: 0.0005, default: 0.008, unit: "m",
      describe: { de: "Durchmesser des Bügels: 0,004 m dünn wie bei Kofferschlössern, 0,008 m üblich, 0,014 m schwer.", en: "Diameter of the shackle bar: 0.004 m thin as on luggage locks, 0.008 m usual, 0.014 m heavy." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["block", "laminated"],
      labels: { block: { de: "Massiver Block", en: "Solid block" }, laminated: { de: "Geschichtete Platten", en: "Laminated plates" } }, default: "block",
      describe: { de: "Ein massiver Block mit runden Kanten wie bei Messingschlössern oder ein Stapel aus Stahlplatten, an den Ecken vernietet.", en: "A solid block with rounded edges as on brass locks, or a stack of steel plates riveted at the corners." } },
    body: { type: "color", label: { de: "Körper", en: "Body" }, default: "#c8a450",
      describe: { de: "Farbe des Körpers: Messing #c8a450, Stahl #8e9296, rot lackiert #9a2a22.", en: "Colour of the body: brass #c8a450, steel #8e9296, red paint #9a2a22." } },
    metal: { type: "color", label: { de: "Bügel", en: "Shackle" }, default: "#b8bcc0",
      describe: { de: "Farbe des Bügels: blanker Stahl #b8bcc0, dunkler Stahl #6a6e72, Messing #c8a450.", en: "Colour of the shackle: bright steel #b8bcc0, dark steel #6a6e72, brass #c8a450." } },
  },
  presets: {
    brass: { label: { de: "Messingschloss", en: "Brass padlock" }, values: { style: "block" } },
    laminated: { label: { de: "Stahlplatten", en: "Laminated steel" }, values: { style: "laminated", width: 0.045, height: 0.04, depth: 0.03, body: "#8e9296" } },
    "long-shackle": { label: { de: "Langer Bügel", en: "Long shackle" }, values: { width: 0.04, height: 0.034, shackle: 0.065, bar: 0.006 } },
    "gate-lock": { label: { de: "Torschloss", en: "Gate lock" }, values: { width: 0.09, height: 0.075, depth: 0.035, shackle: 0.035, bar: 0.013, metal: "#6a6e72" } },
  },
  rig: { shackle: { label: { de: "Bügel", en: "Shackle" }, type: "slide", axis: [0, 1, 0], min: 0, max: 0.04 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 3000, drawCalls: 3 },
  build(p) {
    const t = new Parts(), W = p.width, H = p.height, D = p.depth;
    const koerper = material("metal", p.body), dunkel = material("metal", "#16161a", 1, undefined, { plain: true });
    // The bar fits the body; the legs stand a bar's width inside the sides
    const b = Math.min(p.bar, D * 0.7, W * 0.22), s = W - 2 * b - Math.min(0.008, W * 0.14), R = s / 2, yl = H + p.shackle;

    if (p.style === "block") {
      t.add(koerper, rounded(W, H, D, Math.min(D * 0.35, W * 0.15, H * 0.15), 0, H / 2, 0, 3));
    } else {
      // Plates about 6 mm thick with a 0.6 mm seam, over a core that fills the seams; a rivet at each front corner
      const n = Math.max(3, Math.round(H / 0.006)), ph = H / n, fuge = 0.0006;
      t.box(koerper, W - 0.002, H, D - 0.002, 0, H / 2, 0);
      for (let i = 0; i < n; i++) t.add(koerper, rounded(W, ph - fuge, D, 0.0012, 0, ph * (i + 0.5), 0, 1));
      const rn = Math.min(0.0028, W * 0.06), ix = W / 2 - rn * 2, iy = Math.min(ph * 0.5, H * 0.18);
      for (const sx of [-1, 1]) for (const y of [iy, H - iy])
        t.add(koerper, new SphereGeometry(rn, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(sx * ix, y, D / 2));
    }

    // The keyhole at the front, below the middle: a round head over a widening slot
    const k = Math.min(W, H) * 0.075, yk = H * 0.4, loch = new Shape();
    loch.moveTo(-k * 0.45, -k * 0.89).lineTo(-k * 0.75, -k * 2.4).lineTo(k * 0.75, -k * 2.4).lineTo(k * 0.45, -k * 0.89);
    loch.absarc(0, 0, k, -Math.PI / 2 + 0.47, Math.PI * 1.5 - 0.47, false);
    t.add(dunkel, new ShapeGeometry(loch, 10).translate(0, yk, D / 2 + 0.0004));

    // The shackle: two legs and a half ring; the short leg (+x) reaches 10 mm into the body, the long one deeper.
    // It slides up until the short leg stands clear of the body.
    const tief = Math.min(0.01, H * 0.4), lang = H * 0.7;
    const buegel = t.moving("shackle", 0, H, 0, { max: Math.round((tief + 0.004) * 1000) / 1000 });
    const stahl = material("metal", p.metal);
    buegel.add(stahl, new CylinderGeometry(b / 2, b / 2, tief + p.shackle, 12, 1, true).translate(R, yl - (tief + p.shackle) / 2, 0));
    buegel.add(stahl, new CylinderGeometry(b / 2, b / 2, lang + p.shackle, 12, 1, true).translate(-R, yl - (lang + p.shackle) / 2, 0));
    buegel.add(stahl, new TorusGeometry(R, b / 2, 12, 20, Math.PI).translate(0, yl, 0));
    // A flat end on the short leg, seen when it is open
    buegel.add(stahl, new CylinderGeometry(b / 2, b / 2, 0.0005, 12).translate(R, H - tief, 0));
    return t.group();
  },
});
