import { BoxGeometry, CylinderGeometry, DoubleSide, PlaneGeometry, Quaternion, TorusGeometry, Vector3, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// A round tube from a to b with radius r
const rohr = (a: Vector3, b: Vector3, r: number, seiten = 12): BufferGeometry => {
  const d = new Vector3().subVectors(b, a), g = new CylinderGeometry(r, r, d.length(), seiten);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
};

export const basketballHoop = defineAsset({
  id: "basketball-hoop", category: "props",
  title: { de: "Basketballkorb", en: "Basketball hoop" },
  description: {
    de: "Ein Basketballkorb: ein Brett aus Glas mit weißem Rahmen oder ein weiß gestrichenes Brett, davor der orange Ring mit einem Netz aus Schnur oder Kette, getragen von einem Ausleger an einem Mast im Boden oder auf einem fahrbaren Standfuß. Für Sporthallen, Freiplätze, Schulhöfe und Einfahrten.",
    en: "A basketball hoop: a glass board with a white frame or a white painted board, the orange rim in front of it with a net of cord or chain, carried by an arm on a pole set in the ground or on a portable base. For sports halls, outdoor courts, school yards and driveways.",
  },
  params: {
    height: { type: "number", label: { de: "Korbhöhe", en: "Rim height" }, min: 2, max: 3.05, step: 0.01, default: 3.05, unit: "m",
      describe: { de: "Höhe des Rings über dem Boden: 3,05 m nach den Regeln, 2,6 m für Kinder bis zwölf, 2 m zum Dunken im Hinterhof.", en: "Height of the rim above the floor: 3.05 m by the rules, 2.6 m for children up to twelve, 2 m for dunking in a back yard." } },
    reach: { type: "number", label: { de: "Ausladung", en: "Reach" }, min: 0.6, max: 1.8, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Abstand vom Mast bis zur Vorderseite des Bretts: 0,6 m an einem Hofkorb, 1,2 m üblich auf Freiplätzen, 1,8 m weit hinter der Grundlinie.", en: "Distance from the pole to the front of the board: 0.6 m on a driveway hoop, 1.2 m usual on outdoor courts, 1.8 m far behind the baseline." } },
    width: { type: "number", label: { de: "Brettbreite", en: "Board width" }, min: 1.1, max: 1.83, step: 0.01, default: 1.83, unit: "m",
      describe: { de: "Breite des Bretts; seine Höhe ist das 0,585-Fache der Breite: 1,83 m nach den Regeln (1,07 m hoch), 1,37 m an Schulkörben, 1,1 m an einem Hofkorb.", en: "Width of the board; its height is 0.585 times the width: 1.83 m by the rules (1.07 m tall), 1.37 m on school hoops, 1.1 m on a driveway hoop." } },
    mount: { type: "choice", label: { de: "Mast", en: "Mount" }, options: ["pole", "portable"], default: "pole",
      labels: { pole: { de: "Mast im Boden", en: "pole in the ground" }, portable: { de: "fahrbarer Fuß", en: "portable base" } },
      describe: { de: "Ein senkrechter Mast auf einer Fußplatte mit Ankerbolzen, oder ein schräger Mast auf einem schweren, mit Sand gefüllten Fuß mit zwei Rollen hinten.", en: "An upright pole on a base plate with anchor bolts, or a slanted pole on a heavy sand-filled base with two wheels at the back." } },
    board: { type: "choice", label: { de: "Brett", en: "Board" }, options: ["glass", "solid"], default: "glass",
      labels: { glass: { de: "Glas", en: "glass" }, solid: { de: "gestrichen", en: "painted" } },
      describe: { de: "Ein Brett aus klarem Glas mit Rahmen und weißen Linien wie in der Halle, oder ein weiß gestrichenes Brett mit Linien in der Ringfarbe wie im Hof.", en: "A clear glass board with a frame and white lines as in a sports hall, or a white painted board with lines in the rim colour as in a yard." } },
    net: { type: "choice", label: { de: "Netz", en: "Net" }, options: ["cord", "chain", "none"], default: "cord",
      labels: { cord: { de: "Schnur", en: "cord" }, chain: { de: "Kette", en: "chain" }, none: { de: "keins", en: "none" } },
      describe: { de: "Ein Netz aus Schnur in Rauten wie in der Halle, ein Kettennetz wie auf Freiplätzen in der Stadt, oder nur der nackte Ring.", en: "A net of cord in diamonds as in a sports hall, a chain net as on city courts, or only the bare rim." } },
    colour: { type: "color", label: { de: "Gestell", en: "Stand" }, default: "#26282b",
      describe: { de: "Farbe von Mast, Ausleger und Fuß: Schwarz #26282b, Dunkelblau #24344f, Verzinkt #9da3a6.", en: "Colour of the pole, the arm and the base: black #26282b, dark blue #24344f, galvanised #9da3a6." } },
    rim: { type: "color", label: { de: "Ring", en: "Rim" }, default: "#e0561c",
      describe: { de: "Farbe des Rings (und der Linien auf einem gestrichenen Brett): Orange #e0561c nach den Regeln, Rot #c22a22.", en: "Colour of the rim (and of the lines on a painted board): orange #e0561c by the rules, red #c22a22." } },
    paint: { type: "color", label: { de: "Brettfarbe", en: "Board colour" }, default: "#f2f1ec",
      describe: { de: "Farbe des Glasrahmens und seiner Linien, oder des ganzen gestrichenen Bretts: Weiß #f2f1ec, Blau #2f5aa0.", en: "Colour of the glass board's frame and lines, or of the whole painted board: white #f2f1ec, blue #2f5aa0." } },
    cord: { type: "color", label: { de: "Netzfarbe", en: "Net colour" }, default: "#f4f3ef",
      describe: { de: "Farbe des Netzes: Weiß #f4f3ef, Rot #d8423a, Kettengrau #a9adb0.", en: "Colour of the net: white #f4f3ef, red #d8423a, chain grey #a9adb0." } },
  },
  presets: {
    "sports-hall": { label: { de: "Sporthalle", en: "Sports hall" }, values: { reach: 1.8, colour: "#24344f" } },
    streetball: { label: { de: "Streetball", en: "Streetball" }, values: { reach: 1, width: 1.37, board: "solid", net: "chain", colour: "#9da3a6", cord: "#a9adb0" } },
    driveway: { label: { de: "Einfahrt", en: "Driveway" }, values: { mount: "portable", reach: 0.6, width: 1.1, board: "solid", rim: "#c22a22" } },
    kids: { label: { de: "Kinderkorb", en: "Kids' hoop" }, values: { height: 2.6, mount: "portable", reach: 0.8, width: 1.37, paint: "#2f5aa0" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 5000, drawCalls: 5 },
  build(p) {
    const t = new Parts();
    // Steel tubes drawn solid; the portable base is a sand-filled shell
    const gestell = material("metal", p.colour, 1, 1500), ring = material("metal", p.rim, 2, 2500);
    const brett = material(p.board === "glass" ? "paint" : "plastic", p.paint, 1, 900);
    const linien = p.board === "glass" ? brett : ring;
    const W = p.width, Hb = W * 0.585, yb = p.height - 0.15, yc = yb + Hb / 2, zb = p.reach;
    const dick = p.board === "glass" ? 0.012 : 0.03;

    // The board, its front face at z = reach
    if (p.board === "glass") {
      const glas = material("glass", "#dfe9ec", 1, 2500);
      glas.side = DoubleSide;
      t.add(glas, new PlaneGeometry(W - 0.08, Hb - 0.08).translate(0, yc, zb - dick / 2));
      // The frame: four bars around the pane
      for (const s of [-1, 1]) {
        t.add(brett, new BoxGeometry(W, 0.04, 0.05).translate(0, yc + s * (Hb / 2 - 0.02), zb - 0.025));
        t.add(brett, new BoxGeometry(0.04, Hb - 0.08, 0.05).translate(s * (W / 2 - 0.02), yc, zb - 0.025));
      }
    } else {
      t.add(brett, rounded(W, Hb, dick, 0.008, 0, yc, zb - dick / 2));
      // A border line along the edge
      for (const s of [-1, 1]) {
        t.add(linien, new BoxGeometry(W - 0.06, 0.04, 0.004).translate(0, yc + s * (Hb / 2 - 0.05), zb + 0.002));
        t.add(linien, new BoxGeometry(0.04, Hb - 0.14, 0.004).translate(s * (W / 2 - 0.05), yc, zb + 0.002));
      }
    }
    // The shooting square above the rim: 0.59 × 0.45 m by the rules, smaller on a small board
    const k = Math.min(1, W / 1.83), qw = 0.59 * k, qh = 0.45 * k, lw = 0.05 * k, zq = zb + 0.003;
    t.add(linien, new BoxGeometry(qw, lw, 0.006).translate(0, p.height + lw / 2, zq));
    t.add(linien, new BoxGeometry(qw, lw, 0.006).translate(0, p.height + qh - lw / 2, zq));
    for (const s of [-1, 1]) t.add(linien, new BoxGeometry(lw, qh - 2 * lw, 0.006).translate(s * (qw - lw) / 2, p.height + qh / 2, zq));

    // The rim: 45 cm inside, 15 cm in front of the board, on a bracket plate
    const R = 0.2286, rr = 0.009, zr = zb + 0.15 + R + rr;
    t.add(ring, new TorusGeometry(R + rr, rr, 8, 32).rotateX(Math.PI / 2).translate(0, p.height, zr));
    t.add(ring, new BoxGeometry(0.24, 0.16, 0.012).translate(0, p.height - 0.07, zb + 0.006));
    t.add(ring, new BoxGeometry(0.1, 0.012, 0.17).translate(0, p.height - 0.006, zb + 0.085));
    for (const s of [-1, 1]) t.add(ring, rohr(new Vector3(s * 0.08, p.height - 0.14, zb + 0.012), new Vector3(s * 0.05, p.height - 0.01, zb + 0.16), 0.008, 6));

    // The net: twelve hooks, cords crossing into diamonds, narrowing to the bottom
    if (p.net !== "none") {
      const kette = p.net === "chain", schnur = material(kette ? "metal" : "paint", p.cord, 1, kette ? 2500 : 300, kette ? {} : { plain: true });
      const n = 12, reihen = 5, lang = kette ? 0.38 : 0.42, rd = kette ? 0.003 : 0.0035;
      const pkt = (i: number, j: number) => {
        const v = j / reihen, r = R * (1 - 0.42 * v ** 0.8), a = ((i + (j % 2) / 2) / n) * Math.PI * 2;
        return new Vector3(r * Math.sin(a), p.height - rr - lang * v, zr + r * Math.cos(a));
      };
      for (let j = 0; j < reihen; j++) for (let i = 0; i < n; i++) {
        const o = j % 2;
        t.add(schnur, rohr(pkt(i, j), pkt(i + o, j + 1), rd, 4));
        t.add(schnur, rohr(pkt(i, j), pkt(i + o - 1, j + 1), rd, 4));
      }
    }

    // The mount: a frame on the back of the board (it shows through glass), an arm and a brace to the pole
    const zh = zb - dick - 0.02;
    for (const s of [-1, 1]) {
      t.add(gestell, new BoxGeometry(0.05, Hb * 0.7, 0.04).translate(s * 0.2, yc, zh));
      t.add(gestell, new BoxGeometry(0.35, 0.04, 0.04).translate(0, yc + s * (Hb * 0.35 - 0.02), zh));
    }
    const oben = yc + Hb * 0.2;
    if (p.mount === "pole") {
      const rp = 0.065, top = oben + 0.1;
      t.add(gestell, turned([[0.001, 0], [0.2, 0], [0.2, 0.015], [rp, 0.015], [rp, top - 0.02], [rp * 0.7, top], [0.001, top]], 16));
      for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) t.add(gestell, new CylinderGeometry(0.014, 0.014, 0.05, 6).translate(x * 0.15, 0.025, z * 0.15));
      for (const s of [-1, 1]) {
        t.add(gestell, rohr(new Vector3(s * 0.12, oben, 0), new Vector3(s * 0.2, oben, zh - 0.02), 0.03));
        t.add(gestell, rohr(new Vector3(s * 0.05, oben - 0.9, rp * 0.6), new Vector3(s * 0.2, yc - Hb * 0.3, zh - 0.02), 0.025));
      }
      t.add(gestell, new BoxGeometry(0.28, 0.08, 0.08).translate(0, oben, 0));
    } else {
      // A sand-filled base with two wheels at the back, the pole slanting forward from it
      const bl = 1.1, bh = 0.28, bz = -0.15;
      t.add(gestell, rounded(0.8, bh, bl, 0.05, 0, bh / 2 + 0.01, bz));
      for (const s of [-1, 1]) t.add(gestell, new CylinderGeometry(0.07, 0.07, 0.05, 16).rotateZ(Math.PI / 2).translate(s * 0.425, 0.07, bz - bl / 2 + 0.07));
      const fuss = new Vector3(0, bh, bz - bl / 2 + 0.3), kopf = new Vector3(0, oben, Math.min(zh - 0.35, bz + 0.15));
      t.add(gestell, rohr(fuss, kopf, 0.055));
      t.add(gestell, new CylinderGeometry(0.06, 0.06, 0.04, 12).translate(kopf.x, kopf.y + 0.02, kopf.z));
      const mitte = fuss.clone().lerp(kopf, 0.45);
      t.add(gestell, rohr(new Vector3(0, bh, bz + bl / 2 - 0.12), mitte, 0.03));
      for (const s of [-1, 1]) {
        t.add(gestell, rohr(new Vector3(s * 0.05, kopf.y, kopf.z), new Vector3(s * 0.2, oben, zh - 0.02), 0.03));
        t.add(gestell, rohr(fuss.clone().lerp(kopf, 0.75).add(new Vector3(s * 0.04, 0, 0)), new Vector3(s * 0.2, yc - Hb * 0.3, zh - 0.02), 0.025));
      }
    }
    return t.group();
  },
});
