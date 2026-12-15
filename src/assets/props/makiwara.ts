import { BoxGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const makiwara = defineAsset({
  id: "makiwara", category: "props",
  title: { de: "Makiwara", en: "Makiwara" },
  description: { de: "Ein Schlagpfosten aus dem Karate für Dojos und Gärten: ein Brett, das sich nach oben verjüngt und dort federt, oben vorn ein Polster aus gewickeltem Strohseil oder Leder, eingesetzt in einen schweren Holzklotz, in ein Fußkreuz mit Streben oder in die Erde.", en: "A karate striking post for dojos and gardens: a board that tapers towards the top, where it gives, with a pad of wound straw rope or leather at the top of its front, set in a heavy wooden block, in a cross foot with braces or in the ground." },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.1, max: 1.6, step: 0.05, default: 1.35, unit: "m",
      describe: { de: "Oberkante des Bretts über dem Boden, etwa die Höhe des Solarplexus: 1,35 m für Erwachsene, 1,1 m für Kinder, 1,5 m für große Leute.", en: "Top of the board above the floor, about the height of the solar plexus: 1.35 m for adults, 1.1 m for children, 1.5 m for tall people." } },
    width: { type: "number", label: { de: "Brettbreite", en: "Board width" }, min: 0.08, max: 0.14, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Breite des Bretts von links nach rechts: 0,1 m üblich, 0,14 m für ein breites Brett mit großem Polster.", en: "Width of the board from left to right: 0.1 m usual, 0.14 m for a wide board with a large pad." } },
    thickness: { type: "number", label: { de: "Brettstärke unten", en: "Board thickness at the foot" }, min: 0.05, max: 0.1, step: 0.005, default: 0.075, unit: "m",
      describe: { de: "Stärke des Bretts von vorn nach hinten am Fuß; nach oben wird es hinten bis auf ein Drittel davon dünner, damit es federt. 0,075 m üblich, 0,1 m ein steifes Brett.", en: "Thickness of the board from front to back at its foot; towards the top its back thins to a third of it, so it gives. 0.075 m usual, 0.1 m a stiff board." } },
    padLength: { type: "number", label: { de: "Polsterlänge", en: "Pad length" }, min: 0.15, max: 0.35, step: 0.01, default: 0.25, unit: "m",
      describe: { de: "Länge des Polsters oben am Brett: 0,25 m üblich, 0,15 m ein kurzes Polster für Fingerspitzen, 0,35 m für Schläge auf verschiedenen Höhen.", en: "Length of the pad at the top of the board: 0.25 m usual, 0.15 m a short pad for fingertips, 0.35 m for strikes at several heights." } },
    pad: { type: "choice", label: { de: "Polster", en: "Pad" }, options: ["straw", "leather"], default: "straw",
      labels: { straw: { de: "Strohseil", en: "Straw rope" }, leather: { de: "Leder", en: "Leather" } },
      describe: { de: "Strohseil: dicht um Brett und Polster gewickelt, Windung an Windung. Leder: ein gepolstertes Lederkissen vorn, mit zwei Riemen um das Brett.", en: "Straw rope: wound tightly round the board and the pad, turn by turn. Leather: a padded leather cushion on the front, held by two straps round the board." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["block", "cross", "ground"], default: "block",
      labels: { block: { de: "Holzklotz", en: "Wooden block" }, cross: { de: "Fußkreuz", en: "Cross foot" }, ground: { de: "In der Erde", en: "In the ground" } },
      describe: { de: "Holzklotz: ein schwerer Klotz, 0,45 m im Quadrat, das Brett mit Keilen darin verkeilt. Fußkreuz: zwei gekreuzte Balken mit vier Streben, für drinnen. In der Erde: das Brett steckt im Boden, um den Fuß ein Hügel aus festgetretener Erde.", en: "Wooden block: a heavy block 0.45 m square, the board wedged in it. Cross foot: two crossed beams with four braces, for indoors. In the ground: the board is dug into the ground, with a mound of trodden earth round its foot." } },
    padColour: { type: "color", label: { de: "Polsterfarbe", en: "Pad colour" }, default: "#c2a25e",
      describe: { de: "Farbe des Polsters: Stroh #c2a25e frisch, #9a8452 alt; Leder #5a3a24 braun, #2a2a2c schwarz.", en: "Colour of the pad: straw #c2a25e fresh, #9a8452 old; leather #5a3a24 brown, #2a2a2c black." } },
    wood: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#a07a50",
      describe: { de: "Farbe von Brett und Fuß: #a07a50 helle Eiche, #6b4a2e dunkles Holz.", en: "Colour of the board and the base: #a07a50 light oak, #6b4a2e dark wood." } },
  },
  presets: {
    okinawan: { label: { de: "Okinawa", en: "Okinawan" }, values: { base: "ground", height: 1.4, padColour: "#9a8452" } },
    dojo: { label: { de: "Dojo", en: "Dojo" }, values: { pad: "leather", padColour: "#5a3a24", wood: "#6b4a2e" } },
    portable: { label: { de: "Tragbar", en: "Portable" }, values: { base: "cross", width: 0.12, pad: "leather", padColour: "#2a2a2c" } },
    kids: { label: { de: "Kinder", en: "Kids" }, values: { height: 1.1, thickness: 0.06, padLength: 0.18 } },
  },
  rig: { flex: { label: { de: "Federn", en: "Flex" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 6 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 4000, drawCalls: 3 },
  build(p) {
    const holz = material("wood", p.wood, 1, undefined, { grain: "part" }), boden = material("stone", "#6e5a42", 2, 1600, { plain: true });
    const polster = material("paint", p.padColour, 1, 300);
    const t = new Parts(), W = p.width, T0 = p.thickness, T1 = T0 / 3, H = p.height, L = p.padLength;
    const front = T0 / 2, back = (y: number, y0: number) => front - (T0 + (T1 - T0) * (y - y0) / (H - y0));
    // The foot: the board springs from its top (y0)
    let y0 = 0;
    if (p.base === "block") {
      y0 = 0.2;
      t.add(holz, grained(rounded(0.45, y0, 0.45, 0.012, 0, y0 / 2, 0), "x"));
      // Wedges in front of and behind the board, driven into the slot
      for (const s of [-1, 1]) {
        const g = new BoxGeometry(W + 0.02, 0.05, 0.03).translate(0, y0 + 0.025, s * (T0 / 2 + 0.015));
        const a = g.attributes.position;
        for (let i = 0; i < a.count; i++) if (a.getY(i) > y0 + 0.01 && a.getZ(i) * s > T0 / 2 + 0.015) a.setZ(i, s * (T0 / 2 + 0.006));
        t.add(holz, grained(g, "y"));
      }
    } else if (p.base === "cross") {
      y0 = 0.32;
      const S = 0.09, R = 0.42;
      t.add(holz, grained(rounded(2 * R, S, S, 0.008, 0, S / 2, 0), "x"));
      t.add(holz, grained(rounded(S, S * 0.98, 2 * R, 0.008, 0, S * 0.49, 0), "z"));
      t.add(holz, grained(rounded(W + 0.06, y0 - S, T0 + 0.06, 0.008, 0, S + (y0 - S) / 2, 0), "y"));
      // Braces from near each beam end up to the socket
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = [dx * (R - 0.06), S, dz * (R - 0.06)], b = [dx * ((W + 0.06) / 2), y0 - 0.04, dz * ((T0 + 0.06) / 2)];
        const run = Math.hypot(b[0] - a[0], b[2] - a[2]), rise = b[1] - a[1], len = Math.hypot(run, rise) + 0.03;
        const g = rounded(0.04, len, 0.04, 0.005, 0, 0, 0, 1);
        if (dx) g.rotateZ(dx * Math.atan2(run, rise)); else g.rotateX(-dz * Math.atan2(run, rise));
        t.add(holz, grained(g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), "y"));
      }
    } else {
      // An open mound of trodden earth, its rim flat on the floor
      y0 = 0.06;
      t.add(boden, turned([[0.36, 0], [0.32, 0.012], [0.22, 0.042], [0.1, y0], [0, y0]], 32));
    }
    const s = t.moving("flex", 0, y0, 0);
    // The board: its front stays upright, its back slopes in towards the top
    const g = new BoxGeometry(W, H - y0, T0).translate(0, (H + y0) / 2, 0);
    const a = g.attributes.position;
    for (let i = 0; i < a.count; i++) if (a.getZ(i) < 0) a.setZ(i, back(a.getY(i), y0));
    s.add(holz, grained(g, "y"));
    const top = H - 0.02, bottom = top - L;
    if (p.pad === "straw") {
      // Straw rope wound turn by turn round the board and a straw bundle on its front
      const n = Math.round(L / 0.022), pitch = L / n;
      for (let k = 0; k < n; k++) {
        const y = bottom + (k + 0.5) * pitch, zb = back(y, y0) - 0.008, zf = front + 0.035;
        s.add(polster, rounded(W + 0.016, pitch * 0.96, zf - zb, pitch * 0.4, 0, y, (zf + zb) / 2, 1));
      }
    } else {
      // A leather cushion on the front, two straps round the board
      s.add(polster, rounded(W * 0.96, L, 0.04, 0.014, 0, (top + bottom) / 2, front + 0.02, 2));
      for (const y of [bottom + 0.03, top - 0.03]) {
        const zb = back(y, y0) - 0.004, zf = front + 0.043;
        s.add(polster, rounded(W + 0.008, 0.025, zf - zb, 0.003, 0, y, (zf + zb) / 2, 1));
      }
    }
    return t.group();
  },
});
