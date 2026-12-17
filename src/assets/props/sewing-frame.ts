import { CylinderGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const sewingFrame = defineAsset({
  id: "sewing-frame", category: "props",
  title: { de: "Heftlade", en: "Sewing frame" },
  description: {
    de: "Eine hölzerne Heftlade für die Buchbinderei: ein Brett mit einem Schlitz vorn, zwei Holzspindeln an den Seiten und ein Querholz, das auf zwei Muttern ruht. Zwischen Querholz und Schlitz sind Heftbünde gespannt, Kordeln oder Bänder. Auf dem Brett liegen die gefalzten Lagen eines Buchblocks mit dem Rücken an den Bünden, daneben eine Garnspule.",
    en: "A wooden sewing frame for a bindery: a bed with a slot at the front, two wooden screws at the sides and a crossbar that rests on two nuts. Cords or tapes are stretched between the crossbar and the slot. The folded sections of a book block lie on the bed with their spine against the cords, beside them a spool of thread.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 0.7, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Breite des Bretts; die Tiefe ist 0,6 davon, die Spindeln stehen 4 cm vom Rand: 0,4 m eine kleine Lade für Oktavbände, 0,5 m üblich, 0,7 m eine große für Folianten.", en: "Width of the bed; the depth is 0.6 of it and the screws stand 4 cm from the edge: 0.4 m a small frame for octavo books, 0.5 m usual, 0.7 m a large one for folios." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.35, max: 0.6, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Höhe bis zur Spitze der Spindeln; das Querholz sitzt 9 cm darunter: 0,35 m niedrig, 0,45 m üblich, 0,6 m hoch für dicke Bücher.", en: "Height to the top of the screws; the crossbar sits 9 cm below it: 0.35 m low, 0.45 m usual, 0.6 m tall for thick books." } },
    cords: { type: "integer", label: { de: "Bünde", en: "Cords" }, min: 3, max: 6, default: 5,
      describe: { de: "Wie viele Heftbünde gespannt sind, gleichmäßig über den Rücken verteilt: 3 bei einem dünnen Heft, 5 üblich, 6 bei einem großen Band.", en: "How many cords are stretched, spread evenly along the spine: 3 for a thin book, 5 usual, 6 for a large volume." } },
    sections: { type: "integer", label: { de: "Lagen", en: "Sections" }, min: 0, max: 16, default: 8,
      describe: { de: "Wie viele gefalzte Lagen schon auf dem Brett liegen, jede etwa 5 mm dick: 0 eine leere Lade, 8 ein halb gehefteter Block, 16 ein dicker Band.", en: "How many folded sections already lie on the bed, each about 5 mm thick: 0 an empty frame, 8 a half sewn block, 16 a thick volume." } },
    style: { type: "choice", label: { de: "Bünde aus", en: "Cord style" }, options: ["cord", "tape"], default: "cord",
      labels: { cord: { de: "Kordel", en: "Cord" }, tape: { de: "Band", en: "Tape" } },
      describe: { de: "Woraus die Heftbünde sind: runde Hanfkordeln wie bei alten Lederbänden, oder flache Leinenbänder wie bei heutigen Handeinbänden.", en: "What the cords are made of: round hemp cords as on old leather bindings, or flat linen tapes as on hand bindings today." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#9a6a3a",
      describe: { de: "Farbe des Holzes: Buche #9a6a3a, Nussbaum #5a3a22, helle Esche #c09a6a.", en: "Colour of the wood: beech #9a6a3a, walnut #5a3a22, light ash #c09a6a." } },
    thread: { type: "color", label: { de: "Garnfarbe", en: "Thread colour" }, default: "#cdbf98",
      describe: { de: "Farbe der Bünde und des Garns auf der Spule: ungebleichter Hanf #cdbf98, weißes Leinen #e8e2d0, rotes Garn #8a3a2a.", en: "Colour of the cords and the thread on the spool: unbleached hemp #cdbf98, white linen #e8e2d0, red thread #8a3a2a." } },
  },
  presets: {
    bindery: { label: { de: "Buchbinderei", en: "Bindery" }, values: { cords: 5, sections: 8 } },
    tapes: { label: { de: "Leinenbänder", en: "Linen tapes" }, values: { style: "tape", cords: 4, sections: 12, thread: "#e8e2d0", wood: "#c09a6a" } },
    octavo: { label: { de: "Kleine Lade", en: "Small frame" }, values: { width: 0.4, height: 0.36, cords: 3, sections: 4, wood: "#5a3a22" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 10000, drawCalls: 3 },
  build(p, seed) {
    // Three draw calls: the wood, the cords with the thread, and the paper of the sections
    const holz = material("wood", p.wood, 1, undefined, { grain: "part" });
    const kordel = material("paint", p.thread, 1, 1000, { plain: true }), papier = material("paint", "#e8dfc8", 1, 700, { plain: true });
    const t = new Parts(), r = rng(seed), W = p.width, D = 0.6 * W, H = p.height;

    // The bed: a back board, a strip in front of the slot and two blocks at the ends where the screws stand
    const bt = 0.03, xs = W / 2 - 0.04, zs = D / 2 - 0.07, g = 0.006, ls = xs - 0.035;
    t.add(holz, grained(rounded(W, bt, zs - g + D / 2, 0.006, 0, bt / 2, (zs - g - D / 2) / 2), "x"));
    t.add(holz, grained(rounded(W, bt, D / 2 - zs - g, 0.006, 0, bt / 2, (zs + g + D / 2) / 2), "x"));
    for (const s of [-1, 1]) t.add(holz, grained(rounded(W / 2 - ls + 0.004, bt, 2 * g + 0.004, 0.002, s * (W / 2 + ls) / 2, bt / 2, zs), "x"));

    // Two threaded wooden screws, each with a collar on the bed and a nut under the crossbar
    const rsc = 0.013, yb = H - 0.09, bh = 0.035, pitch = 0.01;
    for (const s of [-1, 1]) {
      const x = s * xs, gewinde: [number, number][] = [[0, 0], [rsc * 0.85, 0]];
      for (let h = 0; h + pitch <= H - bt - 0.02; h += pitch) gewinde.push([rsc, h + pitch * 0.5], [rsc * 0.85, h + pitch]);
      gewinde.push([rsc * 0.85, H - bt - 0.015], [rsc * 0.5, H - bt], [0, H - bt]);
      t.add(holz, grained(turned(gewinde, 10, x, bt, zs), "y"));
      t.add(holz, grained(turned([[0, 0], [rsc * 2.2, 0], [rsc * 2.2, 0.012], [rsc * 1.5, 0.02], [0, 0.02]], 16, x, bt - 0.002, zs), "y"));
      t.add(holz, grained(turned([[0, 0], [rsc * 2.6, 0], [rsc * 2.8, 0.012], [rsc * 2.6, 0.024], [0, 0.024]], 8, x, yb - bh / 2 - 0.024, zs), "y"));
    }
    // The crossbar across both screws, resting on the nuts
    t.add(holz, grained(rounded(2 * xs + 0.07, bh, 0.045, 0.008, 0, yb, zs), "x"));

    // The book block: folded sections stacked on the bed, the folds against the cords, each a little offset
    const bw = Math.min(2 * ls - 0.04, 0.3), bd = Math.min(zs - g + D / 2 - 0.02, 0.21);
    let y = bt;
    for (let i = 0; i < p.sections; i++) {
      const th = 0.0045 + 0.001 * r(), x = (r() - 0.5) * 0.004, dz = r() * 0.003;
      t.add(papier, rounded(bw, th, bd, th * 0.45, x, y + th / 2, zs - 0.003 - dz - bd / 2, 1));
      y += th;
    }

    // The cords from under the crossbar down into the slot, spread along the spine
    for (let k = 0; k < p.cords; k++) {
      const x = -0.42 * bw + (0.84 * bw * k) / (p.cords - 1), len = yb - bh / 2 + 0.002 - 0.008;
      if (p.style === "cord") t.add(kordel, new CylinderGeometry(0.0018, 0.0018, len, 6).translate(x, 0.008 + len / 2, zs));
      else t.add(kordel, rounded(0.012, len, 0.0012, 0.0005, x, 0.008 + len / 2, zs, 1));
      // A knot where the cord is tied to the crossbar
      t.add(kordel, turned([[0, 0], [0.004, 0.002], [0.004, 0.008], [0, 0.01]], 8, x, yb - bh / 2 - 0.008, zs));
    }

    // A spool of thread on the back corner of the bed
    const xsp = W / 2 - 0.06, zsp = -D / 2 + 0.05;
    t.add(holz, grained(turned([[0, 0], [0.016, 0], [0.016, 0.006], [0.009, 0.006], [0.009, 0.034], [0.016, 0.034], [0.016, 0.04], [0, 0.04]], 16, xsp, bt, zsp), "y"));
    t.add(kordel, turned([[0.009, 0.006], [0.0135, 0.007], [0.0145, 0.02], [0.0135, 0.033], [0.009, 0.034]], 16, xsp, bt, zsp));
    return t.group();
  },
});
