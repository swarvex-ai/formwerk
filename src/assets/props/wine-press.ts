import { BoxGeometry, CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, roundBoards, stave, turned } from "../shapes";

export const winePress = defineAsset({
  id: "wine-press", category: "props",
  title: { de: "Weinpresse", en: "Wine press" },
  description: {
    de: "Eine Korbpresse für Wein und Most: ein runder Holzkorb aus Latten mit Eisenreifen steht auf einer Presswanne mit Auslauf vorn, die Wanne auf vier Beinen. Darin liegt die Maische unter einem Pressdeckel aus Brettern, darauf Presshölzer kreuzweise bis über den Korbrand, durch die Mitte die eiserne Spindel. Die Mutter mit der Pressstange dreht sich als bewegliches Teil „screw“.",
    en: "A basket press for wine and cider: a round basket of wooden slats with iron hoops stands on a pressing tray with a spout at the front, the tray on four legs. Inside lies the mash under a pressing plate of boards, with pressing blocks stacked crosswise above the rim and the iron screw through the middle. The nut with the turning bar turns as the movable part \"screw\".",
  },
  params: {
    diameter: { type: "number", label: { de: "Korbdurchmesser", en: "Basket diameter" }, min: 0.3, max: 0.8, step: 0.02, default: 0.5, unit: "m",
      describe: { de: "Innendurchmesser des Korbs: 0,3 m eine kleine Hauspresse für Obst aus dem Garten, 0,5 m eine Hofpresse, 0,8 m eine große Kelterpresse.", en: "Inside diameter of the basket: 0.3 m a small home press for garden fruit, 0.5 m a farm press, 0.8 m a large winery press." } },
    height: { type: "number", label: { de: "Korbhöhe", en: "Basket height" }, min: 0.3, max: 0.8, step: 0.02, default: 0.5, unit: "m",
      describe: { de: "Höhe des Lattenkorbs: 0,3 m niedrig, 0,5 m üblich, 0,8 m ein hoher Korb für viel Maische.", en: "Height of the slatted basket: 0.3 m low, 0.5 m usual, 0.8 m a tall basket for a lot of mash." } },
    slats: { type: "integer", label: { de: "Latten", en: "Slats" }, min: 12, max: 36, default: 22,
      describe: { de: "Wie viele Latten den Korb bilden, mit schmalen Spalten dazwischen, durch die der Saft läuft: 12 breite Latten an einer kleinen Presse, 22 üblich, 36 schmale an einer großen.", en: "How many slats make up the basket, with narrow gaps between them for the juice to run out: 12 wide slats on a small press, 22 usual, 36 narrow ones on a large press." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0.2, max: 1, step: 0.05, default: 0.6,
      describe: { de: "Wie hoch die Maische im Korb steht und der Pressdeckel auf ihr liegt, als Anteil der Korbhöhe: 1 frisch gefüllt, 0,6 halb gepresst, 0,2 fast trocken gepresst. Je tiefer der Deckel, desto mehr Presshölzer liegen darauf.", en: "How high the mash stands in the basket with the pressing plate on it, as a share of the basket height: 1 freshly filled, 0.6 half pressed, 0.2 pressed nearly dry. The lower the plate, the more blocks are stacked on it." } },
    stand: { type: "number", label: { de: "Beinhöhe", en: "Leg height" }, min: 0.1, max: 0.6, step: 0.01, default: 0.35, unit: "m",
      describe: { de: "Wie hoch die Wanne über dem Boden steht: 0,1 m flach auf Klötzen, 0,35 m für einen Eimer unter dem Auslauf, 0,6 m für einen hohen Bottich.", en: "How high the tray stands above the floor: 0.1 m low on blocks, 0.35 m for a bucket under the spout, 0.6 m for a tall vat." } },
    bar: { type: "number", label: { de: "Stangenlänge", en: "Bar length" }, min: 0.6, max: 1.6, step: 0.05, default: 1, unit: "m",
      describe: { de: "Länge der Pressstange durch die Mutter, von Griff zu Griff: 0,6 m an einer Hauspresse, 1 m üblich, 1,6 m für zwei Leute an einer großen Presse.", en: "Length of the turning bar through the nut, from grip to grip: 0.6 m on a home press, 1 m usual, 1.6 m for two people on a large press." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a6440",
      describe: { de: "Farbe von Korb, Wanne, Beinen, Deckel und Presshölzern: Eiche #8a6440, helle Buche #b08a5a, alt und weingetränkt #5a3a28.", en: "Colour of the basket, tray, legs, plate and blocks: oak #8a6440, light beech #b08a5a, old and wine-soaked #5a3a28." } },
    iron: { type: "color", label: { de: "Eisen", en: "Iron" }, default: "#3a3836",
      describe: { de: "Farbe von Spindel, Reifen, Mutter und Stange: geschmiedetes Eisen #3a3836, schwarz lackiert #222222, rot lackiert #8a2a22.", en: "Colour of the screw, hoops, nut and bar: forged iron #3a3836, painted black #222222, painted red #8a2a22." } },
    mash: { type: "color", label: { de: "Maische", en: "Mash" }, default: "#4a1830",
      describe: { de: "Farbe der Maische zwischen den Latten: rote Trauben #4a1830, weiße Trauben #8a8a3a, Äpfel für Most #a08a4a.", en: "Colour of the mash between the slats: red grapes #4a1830, white grapes #8a8a3a, apples for cider #a08a4a." } },
  },
  presets: {
    "farm-press": { label: { de: "Hofpresse", en: "Farm press" }, values: { diameter: 0.5, height: 0.5, slats: 22 } },
    "home-press": { label: { de: "Hauspresse", en: "Home press" }, values: { diameter: 0.32, height: 0.36, slats: 16, stand: 0.25, bar: 0.6, wood: "#b08a5a", fill: 0.8 } },
    "white-wine": { label: { de: "Weißweinpresse", en: "White wine press" }, values: { mash: "#8a8a3a", fill: 0.9, iron: "#8a2a22" } },
    "cellar-press": { label: { de: "Kelterpresse", en: "Winery press" }, values: { diameter: 0.76, height: 0.74, slats: 34, stand: 0.16, bar: 1.5, fill: 0.3, wood: "#5a3a28" } },
  },
  rig: { screw: { label: { de: "Spindelmutter", en: "Screw nut" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.wood, 2), eisen = material("iron", p.iron, 2, 7800), maische = material("paint", p.mash, 1, 1100);
    const t = new Parts(), seg = 40;
    const R = p.diameter / 2, th = 0.022, Ro = R + th, Rt = Ro + 0.07, y0 = p.stand, yb = y0 + 0.05, Hb = p.height, rand = yb + Hb;

    // Four square legs under the tray, at the corners of a square inside its rim, with rails between them near the floor
    const rl = Rt * 0.72, lw = 0.06;
    for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) t.add(holz, new BoxGeometry(lw, y0, lw).translate(sx * rl * Math.SQRT1_2, y0 / 2, sz * rl * Math.SQRT1_2));
    const yr = Math.min(0.08, y0 * 0.4), lr = rl * Math.SQRT2 - lw;
    for (const s of [-1, 1]) {
      t.add(holz, new BoxGeometry(lr, 0.04, 0.03).translate(0, yr, s * rl * Math.SQRT1_2));
      t.add(holz, new BoxGeometry(0.03, 0.04, lr).translate(s * rl * Math.SQRT1_2, yr, 0));
    }

    // The tray: a thick round board with a raised rim, the floor 5 cm above its underside
    t.add(holz, turned([[0, y0], [Rt, y0], [Rt, yb + 0.04], [Rt - 0.03, yb + 0.04], [Rt - 0.03, yb], [0, yb]], seg));
    // The spout at the front: a short open channel through the rim, sloping down a little
    const zs = Rt - 0.03, ls = 0.14, ws = 0.08;
    const rinne = [new BoxGeometry(ws, 0.015, ls).translate(0, -0.0075, ls / 2), new BoxGeometry(0.015, 0.04, ls).translate(-(ws - 0.015) / 2, 0.02, ls / 2), new BoxGeometry(0.015, 0.04, ls).translate((ws - 0.015) / 2, 0.02, ls / 2)];
    for (const g of rinne) t.add(holz, g.rotateX(0.12).translate(0, yb, zs));

    // The basket: slats standing on the tray floor with gaps between them, held by iron hoops
    const n = p.slats, slot = (2 * Math.PI) / n, luecke = Math.min(0.35 * slot, 0.012 / R);
    for (let i = 0; i < n; i++) t.add(holz, stave(() => Ro, Hb, i * slot + luecke / 2, (i + 1) * slot - luecke / 2, th, 1, 3).translate(0, yb, 0));
    const reifen = Hb < 0.45 ? 2 : 3, hb = 0.035;
    for (let k = 0; k < reifen; k++) {
      const y = yb + Hb * (0.12 + (0.76 * k) / (reifen - 1));
      t.add(eisen, turned([[Ro - 0.001, y - hb / 2], [Ro + 0.005, y - hb / 2], [Ro + 0.005, y + hb / 2], [Ro - 0.001, y + hb / 2]], seg));
    }

    // The mash fills the basket up to the plate
    const ym = yb + p.fill * Hb - 0.04;
    t.add(maische, new CylinderGeometry(R - 0.002, R - 0.002, ym - yb, seg, 1).translate(0, (yb + ym) / 2, 0));
    // The pressing plate of boards lies on it
    t.add(holz, roundBoards(R - 0.012, R > 0.25 ? 4 : 3, 0.004, 0.04, 8).translate(0, ym + 0.04, 0));

    // Pressing blocks stacked crosswise on the plate until they stand above the rim, two beams a layer, the screw between them
    const rs = 0.016 + 0.02 * R, bw = 0.06, bh = 0.06, off = rs + 0.006 + bw / 2, bl = 2 * Math.sqrt((R - 0.015) ** 2 - (off + bw / 2) ** 2);
    let yk = ym + 0.04;
    for (let k = 0; yk < rand + 0.02 || k < 1; k++) {
      for (const s of [-1, 1]) t.add(holz, k % 2 ? new BoxGeometry(bw, bh, bl).translate(s * off, yk + bh / 2, 0) : new BoxGeometry(bl, bh, bw).translate(0, yk + bh / 2, s * off));
      yk += bh;
    }

    // The iron screw stands in the middle of the tray: plain inside the mash, threaded from the blocks up, with a knob on top
    const oben = rand + 0.32, pitch = 0.018;
    t.add(eisen, new CylinderGeometry(rs * 0.86, rs * 0.86, yk - yb, 12).translate(0, (yb + yk) / 2, 0));
    const gewinde: [number, number][] = [[rs * 0.86, 0]];
    for (let y = 0; y + pitch <= oben - yk; y += pitch) gewinde.push([rs, y + pitch * 0.5], [rs * 0.82, y + pitch]);
    const ye = gewinde[gewinde.length - 1][1];
    gewinde.push([rs * 1.2, ye], [rs * 1.2, ye + 0.02], [rs * 0.8, ye + 0.035], [0, ye + 0.04]);
    t.add(eisen, turned(gewinde, 12, 0, yk, 0));

    // The nut sits on the top block and turns about the screw with the bar through it; each end of the bar has a grip
    const nut = t.moving("screw", 0, yk, 0), rn = rs * 2.6, hn = 0.1;
    nut.add(eisen, turned([[rs * 1.02, 0], [rn, 0], [rn, hn * 0.7], [rn * 0.7, hn], [rs * 1.02, hn], [rs * 1.02, 0]], 16, 0, yk, 0));
    for (const a of [0, Math.PI / 2]) nut.add(eisen, rounded(rn * 2.6, 0.05, 0.05, 0.008, 0, yk + 0.035, 0).rotateY(a));
    const rb = 0.016, lb = p.bar;
    nut.add(eisen, new CylinderGeometry(rb, rb, lb - 0.2, 10).rotateZ(Math.PI / 2).translate(0, yk + 0.035, 0));
    for (const s of [-1, 1]) nut.add(eisen, turned([[0, 0], [rb * 1.3, 0.005], [rb * 1.5, 0.05], [rb * 1.4, 0.095], [0, 0.1]], 10).rotateZ(-s * Math.PI / 2).translate(s * (lb / 2 - 0.1), yk + 0.035, 0));

    return t.group();
  },
});
