import { BoxGeometry, Quaternion, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const cobblersBench = defineAsset({
  id: "cobblers-bench", category: "furniture",
  title: { de: "Schusterbank", en: "Cobbler's bench" },
  description: {
    de: "Eine niedrige Schusterbank: ein langes Sitzbrett auf vier gespreizten, gedrechselten Beinen, an einem Ende ein gepolsterter Ledersitz, am anderen ein Kasten mit Fächern voller Nägel, darunter eine Schublade, und ein eiserner Leisten auf einem Pfosten, auf dem der Schuh beim Besohlen sitzt.",
    en: "A low cobbler's bench: a long seat board on four splayed turned legs, a padded leather seat at one end, a tray with compartments full of tacks at the other with a drawer under it, and an iron last on a post that holds the shoe while it is soled.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.9, max: 1.5, step: 0.01, default: 1.2, unit: "m",
      describe: { de: "Länge des Sitzbretts: 0,9 m eine Bank für unterwegs, 1,2 m üblich, 1,5 m in einer großen Werkstatt.", en: "Length of the seat board: 0.9 m a bench for travelling, 1.2 m usual, 1.5 m in a large workshop." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.36, max: 0.55, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Breite des Sitzbretts und des Kastens: 0,38 m schmal, 0,45 m üblich, 0,55 m breit.", en: "Width of the seat board and the tray: 0.38 m narrow, 0.45 m usual, 0.55 m wide." } },
    height: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.32, max: 0.5, step: 0.01, default: 0.4, unit: "m",
      describe: { de: "Höhe der Oberkante des Sitzbretts: 0,35 m niedrig, damit der Schuh auf dem Schoß liegt, 0,4 m üblich, 0,48 m hoch.", en: "Height of the top of the seat board: 0.35 m low, so the shoe rests on the lap, 0.4 m usual, 0.48 m high." } },
    compartments: { type: "integer", label: { de: "Fächer je Reihe", en: "Compartments per row" }, min: 2, max: 5, default: 3,
      describe: { de: "Fächer im Kasten je Reihe, in zwei Reihen hintereinander: 2 große für Leder und Werkzeug, 3 üblich, 5 kleine für Nägel und Zwecken.", en: "Compartments in the tray per row, in two rows one behind the other: 2 large ones for leather and tools, 3 usual, 5 small ones for nails and tacks." } },
    last: { type: "boolean", label: { de: "Leisten", en: "Last" }, default: true,
      describe: { de: "Ein eiserner Leisten auf einem Pfosten zwischen Sitz und Kasten, auf dem der Schuh beim Nageln sitzt; ohne ihn bleibt das Brett frei.", en: "An iron last on a post between the seat and the tray that holds the shoe while it is nailed; without it the board stays clear." } },
    post: { type: "number", label: { de: "Pfostenhöhe", en: "Post height" }, min: 0.12, max: 0.4, step: 0.01, default: 0.22, unit: "m",
      describe: { de: "Höhe des Pfostens mit dem Leisten über dem Sitzbrett: 0,15 m knapp über dem Kasten, 0,22 m üblich, 0,4 m für die Arbeit vor der Brust.", en: "Height of the post with the last above the seat board: 0.15 m just above the tray, 0.22 m usual, 0.4 m to work at chest height." } },
    drawer: { type: "boolean", label: { de: "Schublade", en: "Drawer" }, default: true,
      describe: { de: "Eine Schublade unter dem Kasten, die nach vorn herausgleitet; ohne sie bleibt unter dem Kasten offen.", en: "A drawer under the tray that slides out to the front; without it the space under the tray stays open." } },
    colour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#8a6440",
      describe: { de: "Farbe des Holzes: Buche #b08a5e, Eiche #8a6440, dunkel gebeizt #5a3e2a.", en: "Colour of the wood: beech #b08a5e, oak #8a6440, dark stained #5a3e2a." } },
    leather: { type: "color", label: { de: "Sitzleder", en: "Seat leather" }, default: "#5a3424",
      describe: { de: "Farbe des Leders auf dem Sitz: braun #5a3424, schwarz #2e2a2a, naturfarben #a07850.", en: "Colour of the leather on the seat: brown #5a3424, black #2e2a2a, natural tan #a07850." } },
  },
  presets: {
    travelling: { label: { de: "Wanderschuster", en: "Travelling cobbler" }, values: { length: 0.9, width: 0.38, compartments: 2, last: false, drawer: false } },
    workshop: { label: { de: "Große Werkstatt", en: "Large workshop" }, values: { length: 1.5, width: 0.52, height: 0.42, compartments: 5, post: 0.3, colour: "#5a3e2a", leather: "#2e2a2a" } },
  },
  rig: { drawer: { label: { de: "Schublade", en: "Drawer" }, type: "slide", axis: [0, 0, 1], min: 0, max: 0.3 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p, seed) {
    const holz = material("wood", p.colour, 1, undefined, { grain: "part" }), eisen = material("iron", "#4e5156", 5, undefined, { rust: 0.15 });
    const leder = material("paint", p.leather);
    const t = new Parts();
    const L = p.length, W = p.width, H = p.height, dick = 0.045, r = 0.003;
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    // The seat board along x, its top at the seat height
    t.add(holz, grained(rounded(L, dick, W, r, 0, H - dick / 2, 0), "x"));

    // Four turned legs, splayed outward 8° to the side and 10° to the ends, their tops 0.06 m in from the ends of the board
    const unter = H - dick, bein = 0.022;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const oben = new Vector3(sx * (L / 2 - 0.06), unter, sz * (W / 2 - 0.07));
      const fuss = new Vector3(oben.x + sx * Math.tan(0.17) * unter, 0, oben.z + sz * Math.tan(0.14) * unter);
      const dir = oben.clone().sub(fuss), lang = dir.length();
      dir.normalize();
      // The lowest rim of the tilted foot sits on the floor
      fuss.y = bein * 0.8 * Math.sqrt(1 - dir.y * dir.y);
      const g = turned([[0.001, 0], [bein * 0.8, 0], [bein, lang * 0.3], [bein * 0.85, lang * 0.55], [bein * 1.1, lang * 0.7], [bein * 0.9, lang * 0.8], [bein, lang + 0.01], [0.001, lang + 0.01]], 10);
      t.add(holz, g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir)).translate(fuss.x, fuss.y, fuss.z));
    }

    // The leather seat at the left end (−x): a round cushion dished in the middle
    const sr = Math.min(0.17, W / 2 - 0.03), sx0 = -L / 2 + sr + 0.04;
    t.add(leder, turned([[0.001, 0], [sr, 0], [sr, 0.02], [sr - 0.015, 0.034], [sr * 0.55, 0.03], [0.001, 0.022]], 24, sx0, H, 0));

    // The tray at the right end (+x): a rim of four boards, a divider along x, cross dividers making two rows of compartments
    const tl = Math.min(0.44, L * 0.36), tx = L / 2 - tl / 2, th = 0.07, rb = 0.014, ty = H + th / 2;
    for (const s of [-1, 1]) {
      t.add(holz, grained(rounded(tl, th, rb, r, tx, ty, s * (W / 2 - rb / 2)), "x"));
      t.add(holz, grained(rounded(rb, th, W - 2 * rb, r, tx + s * (tl / 2 - rb / 2), ty, 0), "z"));
    }
    const st = 0.008, hi = th - 0.012, wi = tl - 2 * rb, di = W - 2 * rb;
    t.add(holz, grained(blk(wi, hi, st, tx, H + hi / 2, 0), "x"));
    const n = p.compartments, fb = wi / n;
    for (let i = 1; i < n; i++) t.add(holz, grained(blk(st, hi, di, tx - wi / 2 + i * fb, H + hi / 2, 0), "z"));
    // Tacks heaped in some compartments: small iron blocks gathered around the middle, from their own random stream
    const zufall = rng(seed + 1);
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
      if (zufall() < 0.4) continue;
      const fx = tx - wi / 2 + (i + 0.5) * fb, fz = (s * di) / 4, aw = (fb - st - 0.016) / 2, ad = (di / 2 - st - 0.016) / 2;
      for (let k = 0; k < 14; k++) {
        const u = zufall() + zufall() - 1, v = zufall() + zufall() - 1, nh = 0.003 + 0.007 * (1 - Math.abs(u)) * (1 - Math.abs(v)) * zufall();
        t.add(eisen, blk(0.006, nh, 0.006, fx + u * aw, H + nh / 2, fz + v * ad));
      }
    }

    // The drawer under the tray, between the legs: hung on two runners, its front flush with the front edge of the board
    if (p.drawer) {
      const dh = Math.min(0.08, unter - 0.12), dw = tl - 0.14, dd = W - 0.04, yd = unter - dh / 2 - 0.004, dx = L / 2 - 0.12 - dw / 2;
      for (const s of [-1, 1]) t.add(holz, grained(blk(0.02, dh + 0.004, W - 0.02, dx + s * (dw / 2 + 0.01), unter - (dh + 0.004) / 2, 0), "z"));
      const zug = t.moving("drawer", dx, yd, W / 2, { max: Math.round(0.7 * dd * 100) / 100 });
      const wand = 0.01, zf = W / 2 - 0.01;
      zug.add(holz, grained(rounded(dw, dh, 0.02, r, dx, yd, zf), "x"));
      zug.add(holz, grained(blk(dw - 0.01, 0.006, dd - 0.02, dx, yd - dh / 2 + 0.008, zf - dd / 2), "x"));
      for (const s of [-1, 1]) zug.add(holz, grained(blk(wand, dh - 0.01, dd - 0.02, dx + s * (dw / 2 - 0.005 - wand / 2), yd - 0.005, zf - dd / 2), "z"));
      zug.add(holz, grained(blk(dw - 0.01, dh - 0.01, wand, dx, yd - 0.005, zf - dd + 0.01 + wand / 2), "x"));
      // A turned knob in the middle of the front
      zug.add(holz, turned([[0.001, 0], [0.008, 0], [0.008, 0.012], [0.014, 0.018], [0.012, 0.026], [0.001, 0.028]], 10).rotateX(Math.PI / 2).translate(dx, yd, W / 2));
    }

    // The last on its post, between the seat and the tray: an iron post in a collar on the board, the last sole up on top
    if (p.last) {
      const px = tx - tl / 2 - 0.1, hp = p.post;
      t.add(eisen, turned([[0.001, 0], [0.03, 0], [0.03, 0.012], [0.016, 0.02], [0.011, 0.03], [0.011, hp - 0.012], [0.016, hp - 0.004], [0.016, hp], [0.001, hp]], 12, px, H));
      // The last: a foot shape turned along its length, flattened on top where the sole lies, the toe toward +x
      const ll = 0.24, prof: [number, number][] = [[0.001, 0], [0.026, 0.006], [0.034, 0.03], [0.032, 0.07], [0.03, 0.1], [0.04, 0.15], [0.038, 0.19], [0.026, 0.225], [0.001, ll]];
      const g = turned(prof, 14).rotateZ(-Math.PI / 2).scale(1, 0.9, 1.1);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) if (pos.getY(i) > 0.02) pos.setY(i, 0.02);
      g.computeVertexNormals();
      t.add(eisen, g.translate(px - ll * 0.42, H + hp + 0.03, 0));
    }
    return t.group();
  },
});
