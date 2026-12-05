import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Shape, Vector2 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const cashRegister = defineAsset({
  id: "cash-register", category: "props",
  title: { de: "Registrierkasse", en: "Cash register" },
  description: {
    de: "Eine Ladenkasse für Supermärkte, Kioske und Cafés: unten die Geldschublade mit Fächern für Scheine und Münzen, darüber ein schräges Tastenfeld mit Schlüsselschalter, hinten ein Gehäuse mit Anzeige für die Bedienung, einem Bondrucker und einer Kundenanzeige auf einer Stange oder aufgeklappt.",
    en: "A shop till for supermarkets, kiosks and cafés: the cash drawer below with compartments for notes and coins, a sloping keypad with a key switch above it, a housing at the back with a display for the cashier, a receipt printer and a customer display on a pole or flipped up.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.32, max: 0.46, step: 0.01, default: 0.41, unit: "m",
      describe: { de: "Breite von links nach rechts: 0,32 m eine kleine Kasse im Kiosk, 0,41 m üblich, 0,46 m eine breite Supermarktkasse. Auf einer schmalen Kasse haben weniger Tastenspalten Platz.", en: "Width from left to right: 0.32 m a small kiosk till, 0.41 m usual, 0.46 m a wide supermarket till. Fewer key columns fit on a narrow till." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.36, max: 0.48, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten: 0,36 m kurz, 0,42 m üblich, 0,48 m tief. Die Schublade lässt sich etwa vier Fünftel davon herausziehen.", en: "Depth from front to back: 0.36 m short, 0.42 m usual, 0.48 m deep. The drawer slides out about four fifths of it." } },
    drawerHeight: { type: "number", label: { de: "Schubladenhöhe", en: "Drawer height" }, min: 0.08, max: 0.13, step: 0.005, default: 0.1, unit: "m",
      describe: { de: "Höhe des Unterteils mit der Geldschublade: 0,08 m flach, 0,1 m üblich, 0,13 m hoch für Geldrollen.", en: "Height of the base with the cash drawer: 0.08 m flat, 0.1 m usual, 0.13 m tall for coin rolls." } },
    keyColumns: { type: "integer", label: { de: "Tastenspalten", en: "Key columns" }, min: 4, max: 8, default: 6,
      describe: { de: "Tastenspalten nebeneinander: 4 ein Zahlenblock, 6 üblich, 8 mit vielen Warengruppentasten; auf einer schmalen Kasse weniger.", en: "Key columns side by side: 4 a number pad, 6 usual, 8 with many department keys; fewer on a narrow till." } },
    keyRows: { type: "integer", label: { de: "Tastenreihen", en: "Key rows" }, min: 3, max: 6, default: 5,
      describe: { de: "Tastenreihen hintereinander: 3 wenige Tasten, 5 üblich, 6 ein großes Feld. Rechts unten ist eine Taste doppelt hoch: die Summentaste.", en: "Key rows one behind the other: 3 few keys, 5 usual, 6 a large pad. At the bottom right one key is twice as tall: the total key." } },
    display: { type: "choice", label: { de: "Kundenanzeige", en: "Customer display" }, options: ["pole", "flip-up", "none"], default: "pole",
      labels: { pole: { de: "Auf einer Stange", en: "On a pole" }, "flip-up": { de: "Aufgeklappt", en: "Flipped up" }, none: { de: "Keine", en: "None" } },
      describe: { de: "Auf einer Stange: eine Anzeige hinten rechts, die Bedienung und die Kundschaft von beiden Seiten lesen; aufgeklappt: ein kleiner schräger Kasten auf dem Gehäuse, zur Kundschaft gedreht; keine: nur die Anzeige für die Bedienung.", en: "On a pole: a display at the back right that cashier and customer read from both sides; flipped up: a small slanted box on the housing, turned to the customer; none: only the cashier's display." } },
    poleHeight: { type: "number", label: { de: "Stangenhöhe", en: "Pole height" }, min: 0.1, max: 0.35, step: 0.01, default: 0.22, unit: "m",
      describe: { de: "Wie hoch die Kundenanzeige auf der Stange über dem Gehäuse steht: 0,1 m niedrig, 0,22 m üblich, 0,35 m über einen hohen Tresen hinweg. Nur bei der Anzeige auf einer Stange.", en: "How high the customer display stands on its pole above the housing: 0.1 m low, 0.22 m usual, 0.35 m over a tall counter. Only with the display on a pole." } },
    printer: { type: "boolean", label: { de: "Bondrucker", en: "Receipt printer" }, default: true,
      describe: { de: "An: ein Buckel hinten links auf dem Gehäuse mit einem Schlitz, aus dem der Kassenbon kommt. Aus: ein glattes Gehäuse.", en: "On: a hump at the back left of the housing with a slot that the receipt comes out of. Off: a plain housing." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Housing colour" }, default: "#c9c6bd",
      describe: { de: "Farbe von Gehäuse und Schublade: Hellgrau #c9c6bd, Schwarz #2b2d30, Beige #d8ccb0 wie bei alten Kassen.", en: "Colour of the housing and the drawer: light grey #c9c6bd, black #2b2d30, beige #d8ccb0 as on old tills." } },
    keyColour: { type: "color", label: { de: "Tastenfarbe", en: "Key colour" }, default: "#3a3c40",
      describe: { de: "Farbe der Tasten, des Schlüsselschalters und der Stange: Dunkelgrau #3a3c40, Hellgrau #e4e2dc auf einer schwarzen Kasse.", en: "Colour of the keys, the key switch and the pole: dark grey #3a3c40, light grey #e4e2dc on a black till." } },
    displayColour: { type: "color", label: { de: "Anzeigefarbe", en: "Display colour" }, default: "#5fe0c4",
      describe: { de: "Leuchtfarbe der Anzeigen: Türkis #5fe0c4 wie eine Leuchtanzeige, Grün #7cff6a, Bernstein #ffb347.", en: "Glow colour of the displays: teal #5fe0c4 like a fluorescent display, green #7cff6a, amber #ffb347." } },
  },
  presets: {
    supermarket: { label: { de: "Supermarkt", en: "Supermarket" }, values: { width: 0.46, depth: 0.45, keyColumns: 8, keyRows: 6, display: "pole", poleHeight: 0.3, colour: "#2b2d30", keyColour: "#e4e2dc" } },
    kiosk: { label: { de: "Kiosk", en: "Kiosk" }, values: { width: 0.33, depth: 0.37, drawerHeight: 0.085, keyColumns: 5, keyRows: 4, display: "flip-up", printer: false } },
    diner: { label: { de: "Imbiss", en: "Diner" }, values: { display: "none", colour: "#d8ccb0", keyColour: "#8a3b2e", displayColour: "#7cff6a" } },
  },
  rig: { drawer: { label: { de: "Geldschublade", en: "Cash drawer" }, type: "slide", axis: [0, 0, 1], min: 0, max: 0.36 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    // Four draw calls: housing, keys and glowing displays on the till, housing on the drawer that slides out.
    // Mostly hollow plastic: about 8 kg for the usual size
    const gehaeuse = material("plastic", p.colour, 1, 220), tasten = material("plastic", p.keyColour), glow = material("glow", p.displayColour);
    const t = new Parts();
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    const W = p.width, D = p.depth, hb = p.drawerHeight, s = 0.006;

    // The base: a shell of bottom, top, sides and back around the drawer opening at the front
    t.add(gehaeuse, rounded(W, s, D, 0.002, 0, s / 2, 0));
    t.add(gehaeuse, rounded(W, s, D, 0.002, 0, hb - s / 2, 0));
    for (const k of [-1, 1]) t.add(gehaeuse, blk(s, hb - 2 * s, D, k * (W / 2 - s / 2), hb / 2, 0));
    t.add(gehaeuse, blk(W - 2 * s, hb - 2 * s, s, 0, hb / 2, -D / 2 + s / 2));

    // The upper housing as one side profile (z, y) extruded across x: a low front lip, the keypad sloping up at 12°,
    // then the tall rear housing. The 3 mm bevel puts the faces 3 mm outside the profile.
    const a = (12 * Math.PI) / 180, bv = 0.003, rear = 0.12;
    const zf = D / 2 - 0.012, yf = hb + 0.022, zk = -D / 2 + rear, yk = yf + (zf - zk) * Math.tan(a), hr = yk + 0.045;
    const profil: [number, number][] = [[zf, hb], [zf, yf], [zk, yk], [zk, hr], [-D / 2 + bv, hr], [-D / 2 + bv, hb]];
    t.add(gehaeuse, new ExtrudeGeometry(new Shape(profil.map(([z, y]) => new Vector2(-z, y))),
      { depth: W - 0.01 - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 1 })
      .rotateY(Math.PI / 2).translate(-(W - 0.01 - 2 * bv) / 2, 0, 0));

    // Keys on the slope: a point u along the slope from the front edge, lifted along the slope's normal
    const nY = Math.cos(a), nZ = Math.sin(a), L = (zf - zk) / Math.cos(a), pitch = 0.03, kw = 0.024, kh = 0.012;
    const auf = (u: number, lift: number) => [yf + bv + u * Math.sin(a) + lift * nY, zf - u * Math.cos(a) + lift * nZ];
    const cols = Math.min(p.keyColumns, Math.floor((W - 0.11) / pitch)), rows = Math.min(p.keyRows, Math.floor((L - 0.03) / pitch));
    const x0 = 0.025 - ((cols - 1) * pitch) / 2, u0 = 0.025 + kw / 2;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      // The total key at the bottom right spans the two front rows
      const total = c === cols - 1 && r < 2 && rows > 2;
      if (total && r === 1) continue;
      const h = total ? pitch + kw : kw, u = u0 + r * pitch + (total ? pitch / 2 : 0);
      const [y, z] = auf(u, kh / 2 - 0.004);
      t.add(tasten, new BoxGeometry(kw, kh, h).rotateX(a).translate(x0 + c * pitch, y, z));
    }
    // The key switch left of the keys: a round lock with its key slot
    {
      const [y, z] = auf(u0 + pitch * 0.5, 0.002), lx = x0 - pitch - 0.012;
      t.add(tasten, new CylinderGeometry(0.013, 0.013, 0.008, 16).rotateX(a).translate(lx, y, z));
      const [y2, z2] = auf(u0 + pitch * 0.5, 0.007);
      t.add(gehaeuse, new BoxGeometry(0.003, 0.004, 0.014).rotateX(a).translate(lx, y2, z2));
    }

    // The cashier's display: a glowing strip on the front face of the rear housing
    t.add(glow, blk(Math.min(0.2, W * 0.5), 0.022, 0.004, 0, (yk + hr) / 2 + 0.004, zk + bv + 0.001));

    // The receipt printer: a hump at the back left with a dark slot across its top
    const zr = (zk - D / 2) / 2, top = hr + bv;
    if (p.printer) {
      const pw = W * 0.4, ph = 0.05, px = -W / 2 + 0.02 + pw / 2;
      t.add(gehaeuse, rounded(pw, ph, rear - 0.02, 0.012, px, top + ph / 2 - 0.004, zr));
      t.add(tasten, blk(pw * 0.75, 0.004, 0.008, px, top + ph - 0.004, zr + (rear - 0.02) / 2 - 0.022));
    }

    // The customer display, turned to the back (−z) where the customer stands
    const dx = p.printer ? W / 4 : 0;
    if (p.display === "pole") {
      // A dark pole and a box on top that glows on both faces
      const ph = p.poleHeight;
      t.add(tasten, new CylinderGeometry(0.03, 0.035, 0.012, 16).translate(dx, top + 0.006 - 0.002, zr));
      t.add(tasten, new CylinderGeometry(0.011, 0.011, ph, 10).translate(dx, top + ph / 2, zr));
      t.add(gehaeuse, rounded(0.17, 0.065, 0.045, 0.01, dx, top + ph + 0.03, zr));
      for (const k of [-1, 1]) t.add(glow, blk(0.14, 0.035, 0.004, dx, top + ph + 0.03, zr + k * 0.0235));
    } else if (p.display === "flip-up") {
      // A small box on a hinge foot, tilted 25° so its glowing face looks up and back
      const b = (25 * Math.PI) / 180, fy = top + 0.012;
      t.add(gehaeuse, rounded(0.08, 0.024, 0.04, 0.006, dx, top + 0.012 - 0.002, zr));
      t.add(gehaeuse, rounded(0.13, 0.055, 0.03, 0.008).rotateX(b).translate(dx, fy + 0.035, zr));
      t.add(glow, new BoxGeometry(0.11, 0.032, 0.004).rotateX(b).translate(dx, fy + 0.035 + Math.sin(b) * 0.016, zr - Math.cos(b) * 0.016));
    }

    // The cash drawer: a front with a lip below to pull it by, a tray with note compartments at the back and a row of
    // coin cups at the front
    const fw = W - 2 * s - 0.004, fh = hb - 2 * s - 0.004, ft = 0.012, din = D - s - ft - 0.01;
    const d = t.moving("drawer", 0, hb / 2, D / 2, { max: Math.round(0.8 * din * 100) / 100 });
    d.add(gehaeuse, blk(fw, fh, ft, 0, hb / 2, D / 2 - ft / 2));
    d.add(gehaeuse, rounded(fw * 0.45, 0.008, 0.012, 0.003, 0, s + 0.008, D / 2 + 0.004));
    const bw = fw - 0.006, bh = fh - 0.01, b0 = s + 0.002, zb = D / 2 - ft - din / 2, w = 0.004;
    d.add(gehaeuse, blk(bw, w, din, 0, b0 + w / 2, zb));
    for (const k of [-1, 1]) d.add(gehaeuse, blk(w, bh, din, k * (bw / 2 - w / 2), b0 + bh / 2, zb));
    d.add(gehaeuse, blk(bw - 2 * w, bh, w, 0, b0 + bh / 2, D / 2 - ft - din + w / 2));
    // Coins in the front 40 %, notes behind a cross wall
    const zc = D / 2 - ft - din * 0.4, ch = bh * 0.7;
    d.add(gehaeuse, blk(bw - 2 * w, ch, w, 0, b0 + ch / 2, zc));
    const inner = bw - 2 * w;
    for (let i = 1; i < 5; i++) d.add(gehaeuse, blk(w, ch * 0.7, din * 0.4, -inner / 2 + (i * inner) / 5, b0 + (ch * 0.7) / 2, (zc + D / 2 - ft) / 2));
    for (let i = 1; i < 4; i++) d.add(gehaeuse, blk(w, ch, din * 0.6, -inner / 2 + (i * inner) / 4, b0 + ch / 2, (zc + D / 2 - ft - din) / 2));
    return t.group();
  },
});
