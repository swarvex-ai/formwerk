import { BoxGeometry, ExtrudeGeometry, Shape } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const lectern = defineAsset({
  id: "lectern", category: "furniture",
  title: { de: "Lesepult", en: "Lectern" },
  description: {
    de: "Ein Lesepult aus Holz für Bibliothek, Kirche, Hörsaal und Rednerbühne: eine schräge Platte mit Buchleiste auf einem flachen Kasten, getragen von einer gedrechselten Säule auf vier Füßen oder von einem Schrank mit Füllung, darauf ein offenes oder geschlossenes Buch.",
    en: "A wooden lectern for a library, church, lecture hall or speaker's stage: a sloping top with a book ledge on a shallow box, carried by a turned column on four feet or by a panelled cabinet, with an open or closed book on it.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.95, max: 1.3, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Höhe der vorderen, unteren Kante der Pultplatte über dem Boden: 0,95 m für Kinder oder zum Sitzen auf einem Hocker, 1,1 m zum Stehen, 1,25 m hoch auf einer Kanzel.", en: "Height of the front, lower edge of the sloping top above the floor: 0.95 m for children or for sitting on a stool, 1.1 m for standing, 1.25 m tall in a pulpit." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 0.75, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Breite der Pultplatte: 0,4 m ein schmales Notenpult, 0,55 m üblich für ein großes Buch, 0,7 m ein breites Rednerpult.", en: "Width of the sloping top: 0.4 m a narrow stand, 0.55 m usual for a large book, 0.7 m a wide speaker's desk." } },
    depth: { type: "number", label: { de: "Plattentiefe", en: "Top depth" }, min: 0.3, max: 0.5, step: 0.01, default: 0.4, unit: "m",
      describe: { de: "Länge der Pultplatte von der Buchleiste bis zur hinteren Kante, entlang der Schräge: 0,3 m knapp, 0,4 m üblich, 0,5 m für einen großen Folianten.", en: "Length of the sloping top from the book ledge to the back edge, along the slope: 0.3 m short, 0.4 m usual, 0.5 m for a large folio." } },
    tilt: { type: "number", label: { de: "Neigung", en: "Tilt" }, min: 10, max: 40, step: 1, default: 22, unit: "°",
      describe: { de: "Neigung der Platte gegen die Waagerechte: 10° fast flach wie ein Rednerpult, 22° üblich zum Lesen im Stehen, 40° steil wie ein Notenständer.", en: "Slope of the top against the horizontal: 10° nearly flat like a speaker's desk, 22° usual for reading standing up, 40° steep like a music stand." } },
    base: { type: "choice", label: { de: "Unterbau", en: "Base" }, options: ["pedestal", "cabinet"],
      labels: { pedestal: { de: "Säule", en: "Pedestal" }, cabinet: { de: "Schrank", en: "Cabinet" } }, default: "pedestal",
      describe: { de: "Was den Pultkasten trägt: eine gedrechselte Säule auf vier geschwungenen Füßen wie in der Bibliothek, oder ein geschlossener Schrank mit Sockel und Füllung vorn wie in Kirche und Hörsaal.", en: "What carries the desk box: a turned column on four curved feet as in a library, or a closed cabinet with a plinth and a raised panel in front as in a church or lecture hall." } },
    ledge: { type: "number", label: { de: "Buchleiste", en: "Book ledge" }, min: 0, max: 0.05, step: 0.005, default: 0.025, unit: "m",
      describe: { de: "Wie hoch die Leiste an der unteren Kante über die Platte steht, damit das Buch nicht rutscht: 0 keine, 0,025 m üblich, 0,05 m hoch.", en: "How far the strip along the lower edge stands above the top so the book does not slide: 0 none, 0.025 m usual, 0.05 m tall." } },
    book: { type: "choice", label: { de: "Buch", en: "Book" }, options: ["open", "closed", "none"],
      labels: { open: { de: "offen", en: "open" }, closed: { de: "geschlossen", en: "closed" }, none: { de: "keins", en: "none" } }, default: "open",
      describe: { de: "Was auf der Platte liegt: ein aufgeschlagenes Buch, ein geschlossenes Buch an der Leiste, oder nichts.", en: "What lies on the top: an open book, a closed book against the ledge, or nothing." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#6a4428",
      describe: { de: "Farbe des Holzes: Nussbaum #6a4428, dunkle Eiche #4a3420, Kiefer #b08850.", en: "Colour of the wood: walnut #6a4428, dark oak #4a3420, pine #b08850." } },
    cover: { type: "color", label: { de: "Einband", en: "Cover" }, default: "#7a2a22",
      describe: { de: "Farbe des Bucheinbands: rotes Leder #7a2a22, schwarzes Leder #26221e, grünes Leinen #3e5a3a.", en: "Colour of the book cover: red leather #7a2a22, black leather #26221e, green cloth #3e5a3a." } },
  },
  presets: {
    library: { label: { de: "Bibliothek", en: "Library" }, values: { base: "pedestal", book: "open", colour: "#6a4428" } },
    church: { label: { de: "Kirche", en: "Church" }, values: { base: "cabinet", height: 1.15, width: 0.62, depth: 0.45, tilt: 25, colour: "#4a3420", cover: "#26221e" } },
    speaker: { label: { de: "Rednerpult", en: "Speaker's desk" }, values: { base: "cabinet", width: 0.7, depth: 0.36, tilt: 12, ledge: 0.015, book: "none", colour: "#b08850" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 4000, drawCalls: 3 },
  build(p) {
    // Three draw calls: the wood, the book cover and the paper
    const holz = material("wood", p.colour, 1, 650, { grain: "part" }), einband = material("paint", p.cover, 1, 900), papier = material("paint", "#ece2c8", 1, 700);
    const t = new Parts();
    const W = p.width, L = p.depth, a = (p.tilt * Math.PI) / 180, Hf = p.height, th = 0.022;
    // The sloping top: its upper face runs from the front edge (Hf at zf) up to the back edge (Hb at zb), centred over z = 0
    const run = L * Math.cos(a), rise = L * Math.sin(a), zf = run / 2, zb = -run / 2, Hb = Hf + rise;
    const onTop = (u: number, n: number): [number, number, number] => [0, Hf + u * Math.sin(a) + n * Math.cos(a), zf - u * Math.cos(a) + n * Math.sin(a)];
    const [, yc, zc] = onTop(L / 2, -th / 2);
    t.add(holz, grained(rounded(W, th, L, 0.004).rotateX(a).translate(0, yc, zc), "x"));
    // Desk box under the top: two wedge sides, a front and a back board and a bottom 7 cm below the front edge
    const hf = 0.07, yb = Hf - hf, sw = 0.018, Wi = W - 0.03;
    const side = new Shape();
    side.moveTo(-(zf - 0.01), yb); side.lineTo(-(zf - 0.01), Hf - th - 0.004); side.lineTo(-(zb + 0.01), Hb - th - 0.004 - 0.02 * Math.tan(a)); side.lineTo(-(zb + 0.01), yb); side.closePath();
    for (const s of [-1, 1]) t.add(holz, grained(new ExtrudeGeometry(side, { depth: sw, bevelEnabled: false }).rotateY(Math.PI / 2).translate(s * (Wi / 2) - sw / 2, 0, 0), "z"));
    t.add(holz, grained(new BoxGeometry(Wi - sw, hf - th, sw).translate(0, yb + (hf - th) / 2, zf - 0.01 - sw / 2), "x"));
    const hb = Hb - th - yb - 0.02;
    t.add(holz, grained(new BoxGeometry(Wi - sw, hb, sw).translate(0, yb + hb / 2, zb + 0.01 + sw / 2), "x"));
    t.add(holz, grained(rounded(Wi + 0.01, 0.018, run - 0.01, 0.003, 0, yb - 0.009, 0), "x"));
    // Book ledge: a strip standing on the front edge of the top
    if (p.ledge >= 0.005) {
      const lh = p.ledge + th, [, yl, zl] = onTop(-0.008, p.ledge - lh / 2);
      t.add(holz, grained(rounded(W, lh, 0.016, 0.003).rotateX(a).translate(0, yl, zl), "x"));
    }
    const yu = yb - 0.018;
    if (p.base === "pedestal") {
      // Turned column from the feet up to the box, with a collar under the box and rings above the feet
      const yc0 = 0.07, hc = yu - yc0;
      t.add(holz, grained(turned([[0.001, 0], [0.06, 0], [0.06, 0.03], [0.045, 0.05], [0.05, 0.07], [0.036, 0.1], [0.032, 0.45 * hc], [0.042, 0.55 * hc], [0.03, 0.62 * hc],
        [0.028, hc - 0.09], [0.04, hc - 0.06], [0.034, hc - 0.04], [0.07, hc - 0.02], [0.07, hc], [0.001, hc]], 16, 0, yc0, 0), "y"));
      // Four feet in a cross: each a board falling from the column to a pad on the floor
      const reach = Math.max(0.24, 0.5 * Math.max(W, run) + 0.02);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const foot = new Shape();
        foot.moveTo(0, 0); foot.lineTo(0, 0.1); foot.quadraticCurveTo(0.45 * reach, 0.1, reach - 0.04, 0.04); foot.lineTo(reach, 0.04); foot.lineTo(reach, 0); foot.closePath();
        const g = new ExtrudeGeometry(foot, { depth: 0.04, bevelEnabled: false }).translate(0, 0, -0.02);
        g.rotateY(Math.atan2(-dz, dx));
        t.add(holz, grained(g, dx !== 0 ? "x" : "z"));
        t.add(holz, grained(rounded(0.07, 0.016, 0.07, 0.006, dx * (reach - 0.03), 0.008, dz * (reach - 0.03)), "x"));
      }
    } else {
      // Cabinet: a plinth, a carcass under the box, a raised panel in front and a moulding under the box
      const cw = Wi - 0.02, cd = Math.max(0.24, run - 0.08), pl = 0.08;
      t.add(holz, grained(rounded(cw + 0.05, pl, cd + 0.05, 0.006, 0, pl / 2, 0), "x"));
      const hc = yu - 0.03 - pl;
      t.add(holz, grained(new BoxGeometry(cw, hc, cd).translate(0, pl + hc / 2, 0), "y"));
      t.add(holz, grained(rounded(cw - 0.1, hc - 0.12, 0.02, 0.006, 0, pl + hc / 2, cd / 2 + 0.008), "y"));
      t.add(holz, grained(rounded(cw + 0.04, 0.03, cd + 0.04, 0.006, 0, yu - 0.015, 0), "x"));
    }
    if (p.book !== "none") {
      // Book: lying on the top against the ledge, the spine running up the slope
      const bw = Math.min(0.42, W - 0.08), bl = Math.min(0.3, L - 0.06), u0 = 0.01 + bl / 2;
      const put = (g: ReturnType<typeof rounded>, x: number, n: number) => { const [, y, z] = onTop(u0, n); return g.rotateX(a).translate(x, y, z); };
      if (p.book === "open") {
        // Two covers, each with a block of pages that arches up from the edge and dips into the gutter at the spine
        const hw = bw / 2;
        for (const s of [-1, 1]) {
          t.add(einband, put(new BoxGeometry(hw, 0.004, bl).translate(s * hw / 2, 0, 0), 0, 0.002));
          const page = new Shape();
          page.moveTo(0, 0); page.lineTo(s * (hw - 0.012), 0); page.lineTo(s * (hw - 0.012), 0.008); page.quadraticCurveTo(s * 0.6 * hw, 0.02, s * 0.2 * hw, 0.022); page.quadraticCurveTo(s * 0.03, 0.023, 0, 0.01); page.closePath();
          const g = new ExtrudeGeometry(page, { depth: bl - 0.016, bevelEnabled: false }).translate(0, 0, -(bl - 0.016) / 2);
          t.add(papier, put(g, 0, 0.004));
        }
      } else {
        const bt = 0.05;
        t.add(einband, put(new BoxGeometry(bw * 0.6, 0.005, bl), 0, 0.0025));
        t.add(einband, put(new BoxGeometry(bw * 0.6, 0.005, bl), 0, bt - 0.0025));
        t.add(einband, put(new BoxGeometry(0.008, bt, bl), -bw * 0.3 + 0.004, bt / 2));
        t.add(papier, put(new BoxGeometry(bw * 0.6 - 0.014, bt - 0.01, bl - 0.012), 0.003, bt / 2));
      }
    }
    return t.group();
  },
});
