import { BufferGeometry, CylinderGeometry, Quaternion, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// A round wire from a to b with radius r (six sides, open ends); tubes from 4 mm on are closed and run on by
// their radius, so corners meet without a notch
const draht = (a: Vector3, b: Vector3, r: number, seiten = 6): BufferGeometry => {
  const d = new Vector3().subVectors(b, a), rohr = r >= 0.004;
  const g = new CylinderGeometry(r, r, d.length() + (rohr ? 2 * r : 0), seiten, 1, !rohr);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
};

export const shoppingCart = defineAsset({
  id: "shopping-cart", category: "vehicles",
  title: { de: "Einkaufswagen", en: "Shopping cart" },
  description: {
    de: "Ein Einkaufswagen aus Drahtgitter für Supermärkte und Parkplätze: ein Korb, der nach vorn schmaler wird, eine Schiebestange mit Kunststoffgriff, vier Lenkrollen, auf Wunsch ein Ablagegitter unten und ein Kindersitz, der sich an der Rückwand hochklappen lässt (bewegliches Teil „seat“).",
    en: "A wire shopping cart for supermarkets and car parks: a basket that narrows towards the front, a push bar with a plastic grip, four swivel castors and, if you like, a rack below and a child seat that folds up from the back gate (movable part \"seat\").",
  },
  params: {
    length: { type: "number", label: { de: "Korblänge", en: "Basket length" }, min: 0.6, max: 1, step: 0.01, default: 0.85, unit: "m",
      describe: { de: "Länge des Korbs oben von der Rückwand bis zur Spitze: 0,6 m ein kleiner Wagen, 0,85 m üblich, 1 m ein großer Wagen im Großmarkt.", en: "Length of the basket at the top from the back gate to the nose: 0.6 m a small cart, 0.85 m usual, 1 m a large cash-and-carry cart." } },
    width: { type: "number", label: { de: "Korbbreite", en: "Basket width" }, min: 0.45, max: 0.65, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Breite des Korbs oben an der Rückwand: 0,45 m schmal, 0,55 m üblich, 0,65 m breit. Vorn ist er ein gutes Viertel schmaler, damit sich die Wagen ineinanderschieben lassen.", en: "Width of the basket at the top of the back gate: 0.45 m narrow, 0.55 m usual, 0.65 m wide. At the front it is a good quarter narrower so that carts nest into each other." } },
    depth: { type: "number", label: { de: "Korbtiefe", en: "Basket depth" }, min: 0.25, max: 0.45, step: 0.01, default: 0.36, unit: "m",
      describe: { de: "Tiefe des Korbs vom Boden bis zum Rand: 0,25 m flach, 0,36 m üblich, 0,45 m tief für einen Wocheneinkauf.", en: "Depth of the basket from its floor to the rim: 0.25 m shallow, 0.36 m usual, 0.45 m deep for a weekly shop." } },
    handleHeight: { type: "number", label: { de: "Griffhöhe", en: "Handle height" }, min: 0.85, max: 1.1, step: 0.01, default: 1, unit: "m",
      describe: { de: "Höhe der Schiebestange über dem Boden: 0,85 m niedrig, 1 m üblich, 1,1 m hoch. Der Korbrand liegt 0,1 m tiefer.", en: "Height of the push bar above the floor: 0.85 m low, 1 m usual, 1.1 m high. The rim of the basket sits 0.1 m lower." } },
    mesh: { type: "number", label: { de: "Gitterabstand", en: "Mesh spacing" }, min: 0.03, max: 0.07, step: 0.005, default: 0.045, unit: "m",
      describe: { de: "Abstand der Drähte im Korbgitter: 0,03 m dicht, 0,045 m üblich, 0,07 m weit. Senkrechte Drähte stehen doppelt so weit auseinander.", en: "Distance between the wires of the basket mesh: 0.03 m close, 0.045 m usual, 0.07 m wide. Upright wires stand twice as far apart." } },
    rack: { type: "boolean", label: { de: "Ablage unten", en: "Rack below" }, default: true,
      describe: { de: "An: ein Gitter auf dem Fahrgestell unter dem Korb für Getränkekisten. Aus: nur das Fahrgestell.", en: "On: a wire rack on the chassis under the basket for crates of drinks. Off: only the chassis." } },
    seat: { type: "boolean", label: { de: "Kindersitz", en: "Child seat" }, default: true,
      describe: { de: "An: eine Kunststoffplatte hängt innen an der Rückwand und lässt sich als Kindersitz waagerecht hochklappen. Aus: eine glatte Gitterwand.", en: "On: a plastic plate hangs inside the back gate and folds up level as a child seat. Off: a plain wire gate." } },
    frame: { type: "color", label: { de: "Gestell", en: "Frame" }, default: "#c4c8cc",
      describe: { de: "Farbe von Draht und Rohren: verzinktes Silber #c4c8cc, dunkelgrau beschichtet #4a4e54, rot lackiert #b03a32.", en: "Colour of the wire and the tubes: galvanised silver #c4c8cc, dark grey coated #4a4e54, red painted #b03a32." } },
    plastic: { type: "color", label: { de: "Kunststoff", en: "Plastic" }, default: "#c8282c",
      describe: { de: "Farbe von Griff und Kindersitz, oft die Farbe des Markts: Rot #c8282c, Blau #2a6cc8, Grün #2f8a3a, Gelb #e8b828.", en: "Colour of the grip and the child seat, often the shop's colour: red #c8282c, blue #2a6cc8, green #2f8a3a, yellow #e8b828." } },
  },
  presets: {
    "mini-cart": { label: { de: "Kleiner Wagen", en: "Mini cart" }, values: { length: 0.62, width: 0.46, depth: 0.3, handleHeight: 0.92, plastic: "#2a6cc8" } },
    "cash-and-carry": { label: { de: "Großmarkt", en: "Cash and carry" }, values: { length: 1, width: 0.64, depth: 0.44, handleHeight: 1.05, mesh: 0.06, seat: false, frame: "#4a4e54", plastic: "#2f8a3a" } },
  },
  rig: { seat: { label: { de: "Kindersitz", en: "Child seat" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 90 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 5000, drawCalls: 5 },
  build(p) {
    // Five draw calls: wire and tubes, plastic grip, castor wheels, and the seat's plate and wire on the rig.
    // Wire and tube drawn solid at steel's weight; together about 24 kg for the usual size
    const stahl = material("metal", p.frame, 1, 7800), griff = material("plastic", p.plastic), rad = material("plastic", "#2d2f33", 1, 900);
    const t = new Parts(), L = p.length, W = p.width, D = p.depth, H = p.handleHeight, s = p.mesh;
    const rw = 0.0025, rr = 0.011, rk = 0.006;
    // The basket: rim from W at the back (−z) to Wf at the nose (+z); the floor sits 0.03 m in and its front edge back
    // by the nose's slope; the back gate is upright
    const yt = H - 0.1, yb = yt - D, Wf = 0.72 * W, nase = 0.28 * D, ein = 0.03;
    const zr = -L / 2, zf = L / 2, zff = zf - nase;
    const rand = (sx: number, z: number) => new Vector3(sx * (W + (Wf - W) * (z - zr) / (zf - zr)) / 2, yt, z);
    const boden = (sx: number, z: number) => new Vector3(sx * ((W + (Wf - W) * (z - zr) / (zf - zr)) / 2 - ein), yb, z);
    const RB = [-1, 1].map((sx) => rand(sx, zr)), RF = [-1, 1].map((sx) => rand(sx, zf));
    const BB = [-1, 1].map((sx) => boden(sx, zr)), BF = [-1, 1].map((sx) => boden(sx, zff));

    // Horizontal wires around both sides and the nose; upright wires twice as far apart
    const nh = Math.max(3, Math.round(D / s));
    for (let i = 1; i < nh; i++) {
      const v = i / nh, ecke = [BB[0].clone().lerp(RB[0], v), BF[0].clone().lerp(RF[0], v), BF[1].clone().lerp(RF[1], v), BB[1].clone().lerp(RB[1], v)];
      for (let k = 0; k < 3; k++) t.add(stahl, draht(ecke[k], ecke[k + 1], rw));
    }
    for (const j of [0, 1]) {
      const n = Math.max(3, Math.round(L / (2 * s)));
      for (let k = 1; k < n; k++) t.add(stahl, draht(BB[j].clone().lerp(BF[j], k / n), RB[j].clone().lerp(RF[j], k / n), rw));
    }
    const nn = Math.max(2, Math.round(Wf / (2 * s)));
    for (let k = 1; k < nn; k++) t.add(stahl, draht(BF[0].clone().lerp(BF[1], k / nn), RF[0].clone().lerp(RF[1], k / nn), rw));
    // The floor: wires along the cart and a few across, just above the floor frame
    const nl = Math.max(3, Math.round((W - 2 * ein) / s)), nq = Math.max(2, Math.round((zff - zr) / (2.5 * s)));
    const hoch = new Vector3(0, rk - rw, 0);
    for (let k = 1; k < nl; k++) t.add(stahl, draht(BB[0].clone().lerp(BB[1], k / nl).add(hoch), BF[0].clone().lerp(BF[1], k / nl).add(hoch), rw));
    for (let k = 1; k < nq; k++) t.add(stahl, draht(BB[0].clone().lerp(BF[0], k / nq).add(hoch), BB[1].clone().lerp(BF[1], k / nq).add(hoch), rw));
    // The back gate: upright wires and three across
    const ng = Math.max(3, Math.round(W / s));
    for (let k = 1; k < ng; k++) t.add(stahl, draht(BB[0].clone().lerp(BB[1], k / ng), RB[0].clone().lerp(RB[1], k / ng), rw));
    for (const v of [0.33, 0.67]) t.add(stahl, draht(BB[0].clone().lerp(RB[0], v), BB[1].clone().lerp(RB[1], v), rw));
    // Thicker wire round the rim, the floor and up the four corners
    const ring = (q: Vector3[], r: number) => q.forEach((a, k) => t.add(stahl, draht(a, q[(k + 1) % q.length], r)));
    ring([RB[0], RF[0], RF[1], RB[1]], 0.007);
    ring([BB[0], BF[0], BF[1], BB[1]], rk);
    for (const j of [0, 1]) { t.add(stahl, draht(BB[j], RB[j], rk)); t.add(stahl, draht(BF[j], RF[j], rk)); }

    // Four castors: a wheel in a fork under a swivel plate; the chassis tubes lie on the plates
    const R = 0.0625, yp = 2 * R + 0.02, yc = yp + 0.006 + rr;
    const zcb = zr + 0.06, zcf = zf - 0.08, xcb = W / 2 - 0.05, xcf = Wf / 2 - 0.03;
    for (const [x, z] of [[-xcb, zcb], [xcb, zcb], [-xcf, zcf], [xcf, zcf]]) {
      t.add(rad, turned([[0, -0.014], [R - 0.006, -0.014], [R, -0.008], [R, 0.008], [R - 0.006, 0.014], [0, 0.014]], 16).rotateZ(Math.PI / 2).translate(x, R, z + 0.025));
      for (const sx of [-1, 1]) t.box(stahl, 0.003, yp - R + 0.012, 0.03, x + sx * 0.018, (yp + R - 0.012) / 2, z + 0.018, 0);
      t.add(stahl, draht(new Vector3(x - 0.021, R, z + 0.025), new Vector3(x + 0.021, R, z + 0.025), 0.005));
      t.box(stahl, 0.05, 0.006, 0.06, x, yp + 0.003, z, 0);
    }
    // Chassis: two side tubes and two cross tubes, the rack on top of them
    const CB = [-1, 1].map((sx) => new Vector3(sx * xcb, yc, zcb - 0.02)), CF = [-1, 1].map((sx) => new Vector3(sx * xcf, yc, zcf + 0.02));
    ring([CB[0], CF[0], CF[1], CB[1]], rr);
    if (p.rack) {
      const nr = Math.max(4, Math.round((2 * xcf) / (1.5 * s))), auf2 = new Vector3(0, rr + rw, 0);
      for (let k = 1; k < nr; k++) t.add(stahl, draht(CB[0].clone().lerp(CB[1], k / nr).add(auf2), CF[0].clone().lerp(CF[1], k / nr).add(auf2), rw));
    }
    // Posts from the chassis to the basket floor, back and front
    for (const j of [0, 1]) {
      t.add(stahl, draht(new Vector3(CB[j].x, yc, zcb), BB[j].clone().add(new Vector3(0, 0, 0.03)), rr));
      t.add(stahl, draht(new Vector3(CF[j].x, yc, zcf), BF[j], rr));
    }
    // Handle arms from the rim's back corners up and back, the push bar with its grip
    const zh = zr - 0.14, xh = W / 2 - 0.01;
    for (const j of [0, 1]) t.add(stahl, draht(RB[j], new Vector3((2 * j - 1) * xh, H, zh), rr, 8));
    t.add(stahl, draht(new Vector3(-xh - rr, H, zh), new Vector3(xh + rr, H, zh), rr, 8));
    t.add(griff, draht(new Vector3(-xh + 0.03, H, zh), new Vector3(xh - 0.03, H, zh), 0.018, 12));
    for (const sx of [-1, 1]) t.add(griff, turned([[0, 0], [0.018, 0], [0.018, 0.01], [0, 0.012]], 12).rotateZ(-sx * Math.PI / 2).translate(sx * (xh - 0.03), H, zh));

    // The child seat: a plastic plate hanging inside the back gate from a wire hinge near the rim; it folds up
    // towards the nose to lie level
    if (p.seat) {
      const sw = Math.min(0.4, W - 0.14), sh = Math.min(0.26, D - 0.04), zs = zr + rw + 0.005;
      const sitz = t.moving("seat", 0, yt - 0.015, zs);
      sitz.add(griff, rounded(sw, sh, 0.012, 0.004, 0, yt - 0.015 - sh / 2, zs + 0.006));
      sitz.add(stahl, draht(new Vector3(-sw / 2 - 0.02, yt - 0.015, zs), new Vector3(sw / 2 + 0.02, yt - 0.015, zs), 0.005));
    }
    return t.group();
  },
});
