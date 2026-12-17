import { CylinderGeometry, SphereGeometry, TorusGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const bookPress = defineAsset({
  id: "book-press", category: "props",
  title: { de: "Buchpresse", en: "Book press" },
  description: {
    de: "Eine gusseiserne Buchpresse für die Buchbinderei: eine Grundplatte, zwei Säulen und ein Querhaupt oben, durch dessen Mutter eine Spindel nach unten auf die Pressplatte drückt. Unter der Platte liegt ein Stapel frisch gebundener Bücher. Oben dreht ein Handrad oder ein Knebel mit zwei Kugeln die Spindel; Platte, Spindel und Griff heben sich als bewegliches Teil „platen“.",
    en: "A cast-iron book press for a bindery: a base plate, two columns and a crown on top, through whose nut a screw presses down on the platen. Under the platen lies a stack of freshly bound books. On top a handwheel or a bar with two balls turns the screw; the platen, the screw and the handle rise as the movable part \"platen\".",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.3, max: 0.6, step: 0.01, default: 0.4, unit: "m",
      describe: { de: "Breite der Presse über die Säulen; die Tiefe ist 0,7 davon, die Bücher passen sich an: 0,3 m eine kleine Stockpresse für den Tisch, 0,4 m üblich, 0,6 m eine große für Folianten.", en: "Width of the press across the columns; the depth is 0.7 of it and the books fit in: 0.3 m a small nipping press for the bench, 0.4 m usual, 0.6 m a large one for folios." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.4, max: 0.8, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Höhe bis zur Oberkante des Querhaupts, ohne Spindel und Griff: 0,4 m niedrig, 0,55 m üblich, 0,8 m hoch für einen dicken Stapel.", en: "Height to the top of the crown, without the screw and the handle: 0.4 m low, 0.55 m usual, 0.8 m tall for a thick stack." } },
    books: { type: "integer", label: { de: "Bücher", en: "Books" }, min: 0, max: 5, default: 3,
      describe: { de: "Wie viele Bücher unter der Pressplatte liegen, jedes 2,5 bis 4 cm dick: 0 eine leere Presse, 3 üblich, 5 ein hoher Stapel.", en: "How many books lie under the platen, each 2.5 to 4 cm thick: 0 an empty press, 3 usual, 5 a tall stack." } },
    handle: { type: "choice", label: { de: "Griff", en: "Handle" }, options: ["wheel", "bar"], default: "wheel",
      labels: { wheel: { de: "Handrad", en: "Handwheel" }, bar: { de: "Knebel mit Kugeln", en: "Bar with balls" } },
      describe: { de: "Womit die Spindel gedreht wird: ein Handrad mit vier Speichen wie an einer Kopierpresse, oder ein Knebel mit zwei schweren Kugeln wie an einer Stockpresse.", en: "What turns the screw: a handwheel with four spokes as on a copying press, or a bar with two heavy balls as on a nipping press." } },
    colour: { type: "color", label: { de: "Gussfarbe", en: "Casting colour" }, default: "#2a2c2e",
      describe: { de: "Farbe von Gestell, Pressplatte und Griff: schwarz lackiert #2a2c2e, dunkelgrün #2f4a3a, ochsenblutrot #5a2a22.", en: "Colour of the frame, the platen and the handle: painted black #2a2c2e, dark green #2f4a3a, oxblood red #5a2a22." } },
    cover: { type: "color", label: { de: "Einband", en: "Cover" }, default: "#6a2a22",
      describe: { de: "Farbe der Bucheinbände: rotbraunes Leder #6a2a22, dunkelblaues Leinen #2a3a5a, grünes Leinen #3a5a3a.", en: "Colour of the book covers: red-brown leather #6a2a22, dark blue cloth #2a3a5a, green cloth #3a5a3a." } },
  },
  presets: {
    bindery: { label: { de: "Buchbinderei", en: "Bindery" }, values: { books: 3 } },
    nipping: { label: { de: "Stockpresse", en: "Nipping press" }, values: { width: 0.3, height: 0.42, books: 2, handle: "bar", colour: "#2f4a3a" } },
    folio: { label: { de: "Folianten", en: "Folios" }, values: { width: 0.58, height: 0.78, books: 5, colour: "#5a2a22", cover: "#2a3a5a" } },
  },
  rig: { platen: { label: { de: "Pressplatte", en: "Platen" }, type: "slide", axis: [0, 1, 0], min: 0, max: 0.4 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 9000, drawCalls: 5 },
  build(p, seed) {
    // Five draw calls: casting, covers and pages on the press; casting and steel on the platen.
    // The castings are drawn solid but cored hollow: half the density of cast iron gives about 57 kg at the defaults
    const guss = material("paint", p.colour, 1, 3600), stahl = material("metal", "#9a9ea2", 1, 7800);
    const einband = material("paint", p.cover, 1, 900), papier = material("paint", "#e6dcc4", 1, 700, { plain: true });
    const t = new Parts(), r = rng(seed), W = p.width, D = 0.7 * W, H = p.height;

    // Base plate, two columns at the sides and the crown across their tops
    const bt = 0.035, cw = 0.04 + 0.1 * (W - 0.3), cd = 0.07, ch = 0.06;
    t.add(guss, rounded(W, bt, D, 0.01, 0, bt / 2, 0));
    for (const s of [-1, 1]) {
      t.add(guss, rounded(cw, H - ch - bt + 0.01, cd, 0.008, s * (W / 2 - cw / 2), bt - 0.005 + (H - ch - bt + 0.01) / 2, 0));
      // A foot block where the column meets the plate
      t.add(guss, rounded(cw + 0.02, 0.025, cd + 0.03, 0.008, s * (W / 2 - cw / 2 - 0.01), bt + 0.0075, 0));
    }
    t.add(guss, rounded(W + 0.02, ch, cd + 0.01, 0.012, 0, H - ch / 2, 0));
    // The nut boss in the middle of the crown, standing out above and below it
    const rs = 0.012 + 0.03 * W;
    t.add(guss, turned([[rs * 1.05, 0], [rs * 2.4, 0], [rs * 2.4, ch + 0.035], [rs * 1.05, ch + 0.035]], 24, 0, H - ch - 0.015, 0));

    // The books between the columns, each a little different in size; the spine faces the front
    const inner = W - 2 * cw, bwMax = Math.min(inner - 0.03, 0.26), bdMax = Math.min(D - 0.03, bwMax * 1.35);
    let y = bt;
    for (let i = 0; i < p.books; i++) {
      const bw = bwMax * (0.9 + 0.1 * r()), bd = bdMax * (0.9 + 0.1 * r()), th = 0.025 + 0.015 * r(), x = (r() - 0.5) * 0.01, z = (bdMax - bd) / 2;
      // Two boards, the spine at the front and the page block between them, set back from the edges of the boards
      for (const yb of [y + 0.0015, y + th - 0.0015]) t.add(einband, rounded(bw, 0.003, bd, 0.001, x, yb, z, 1));
      t.add(einband, rounded(bw - 0.002, th, 0.006, 0.0025, x, y + th / 2, z + bd / 2 - 0.003, 1));
      t.add(papier, rounded(bw - 0.008, th - 0.004, bd - 0.008, 0.001, x, y + th / 2, z - 0.001, 1));
      y += th;
    }

    // The platen rests on the stack; with the screw and the handle it rises until its collar nearly reaches the crown
    const pt = 0.03, pw = inner - 0.01, pd = Math.min(D - 0.01, bdMax + 0.03), yc = y + pt, hc = 0.03;
    const max = Math.max(0.01, H - ch - 0.015 - 0.01 - (yc + hc));
    const m = t.moving("platen", 0, y, 0, { max });
    m.add(guss, rounded(pw, pt, pd, 0.006, 0, y + pt / 2, 0));
    m.add(guss, turned([[0, 0], [rs * 2, 0], [rs * 1.6, hc], [0, hc]], 20, 0, yc, 0));
    // The threaded screw from the collar up through the nut to the handle above the crown
    const top = H + 0.05, pitch = 0.012, gewinde: [number, number][] = [[0, 0], [rs * 0.85, 0]];
    for (let h = 0; h + pitch <= top - yc - hc; h += pitch) gewinde.push([rs, h + pitch * 0.5], [rs * 0.85, h + pitch]);
    gewinde.push([rs * 0.85, top - yc - hc], [0, top - yc - hc]);
    m.add(stahl, turned(gewinde, 12, 0, yc + hc, 0));
    m.add(guss, turned([[0, 0], [rs * 1.6, 0], [rs * 1.6, 0.04], [rs * 1.2, 0.05], [0, 0.05]], 20, 0, top - 0.01, 0));
    const yh = top + 0.02;
    if (p.handle === "wheel") {
      // A handwheel with four spokes, lying flat on the screw head
      const rw = Math.min(0.36 * W, 0.18);
      m.add(guss, new TorusGeometry(rw, 0.01, 8, 48).rotateX(Math.PI / 2).translate(0, yh, 0));
      for (let k = 0; k < 4; k++) m.add(guss, new CylinderGeometry(0.007, 0.007, rw - rs, 8).rotateZ(Math.PI / 2).translate((rw + rs) / 2, yh, 0).rotateY((k * Math.PI) / 2 + Math.PI / 4));
    } else {
      // A steel bar through the screw head with a heavy ball at each end
      const lb = 0.9 * W, rb = 0.025 + 0.04 * W;
      m.add(stahl, new CylinderGeometry(0.009, 0.009, lb, 10).rotateZ(Math.PI / 2).translate(0, yh, 0));
      for (const s of [-1, 1]) m.add(guss, new SphereGeometry(rb, 16, 12).translate(s * (lb / 2 + rb * 0.7), yh, 0));
    }
    return t.group();
  },
});
