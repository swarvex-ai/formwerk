import { BoxGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// First and last key (MIDI note numbers) of each keyboard: 88 from A to C, 73 from E to E, 61 from C to C
const RANGE = { "88": [21, 108], "73": [28, 100], "61": [36, 96] } as const;
const WHITE = [0, 2, 4, 5, 7, 9, 11];

export const piano = defineAsset({
  id: "piano", category: "furniture",
  title: { de: "Klavier", en: "Piano" },
  description: {
    de: "Ein Klavier (Pianino) aus Holz für Wohnstube, Schule, Saloon und Musikzimmer: ein hoher Kasten mit Deckel und Füllungen, Tasten aus Elfenbein und Ebenholz in echter Teilung, eine Tastenklappe offen oder zu, Konsolen mit gedrechselten oder geraden Säulen, Pedale aus Messing und auf Wunsch zwei Kerzenleuchter.",
    en: "A wooden upright piano for a parlour, a school, a saloon or a music room: a tall case with a lid and panels, ivory and ebony keys at their real spacing, a fallboard open or closed, toe blocks with turned or straight columns, brass pedals and, if wanted, two candle sconces.",
  },
  params: {
    keys: { type: "choice", label: { de: "Tasten", en: "Keys" }, options: ["88", "73", "61"],
      labels: { "88": { de: "88 (A bis C)", en: "88 (A to C)" }, "73": { de: "73 (E bis E)", en: "73 (E to E)" }, "61": { de: "61 (C bis C)", en: "61 (C to C)" } }, default: "88",
      describe: { de: "Wie viele Tasten die Klaviatur hat; das Klavier wird so breit wie sie: 88 ein heutiges Klavier (etwa 1,4 m breit), 73 ein altes Salonklavier, 61 ein kleines (etwa 1,0 m).", en: "How many keys the keyboard has; the piano is as wide as it: 88 a modern piano (about 1.4 m wide), 73 an old parlour piano, 61 a small one (about 1.0 m)." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.0, max: 1.35, step: 0.01, default: 1.22, unit: "m",
      describe: { de: "Höhe des Kastens bis zum Deckel: 1,0 m ein niedriges Kleinklavier, 1,2 m üblich, 1,35 m ein hohes altes Klavier.", en: "Height of the case to the lid: 1.0 m a low spinet, 1.2 m usual, 1.35 m a tall old upright." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.5, max: 0.68, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Tiefe von der Rückwand bis zur Vorderkante der Tasten: 0,5 m flach, 0,6 m üblich, 0,68 m ein tiefes altes Klavier.", en: "Depth from the back to the front edge of the keys: 0.5 m shallow, 0.6 m usual, 0.68 m a deep old upright." } },
    legs: { type: "choice", label: { de: "Säulen", en: "Columns" }, options: ["turned", "straight"],
      labels: { turned: { de: "gedrechselt", en: "turned" }, straight: { de: "gerade", en: "straight" } }, default: "turned",
      describe: { de: "Die Säulen unter den Enden der Klaviatur, auf den Fußklötzen: gedrechselt wie an alten Klavieren oder gerade und eckig wie an heutigen.", en: "The columns under the ends of the keyboard, on the toe blocks: turned as on old pianos, or straight and square as on modern ones." } },
    fallboard: { type: "choice", label: { de: "Tastenklappe", en: "Fallboard" }, options: ["open", "closed"],
      labels: { open: { de: "offen", en: "open" }, closed: { de: "zu", en: "closed" } }, default: "open",
      describe: { de: "Die Klappe über den Tasten: offen steht sie hochgeklappt vor dem Kasten und die Tasten liegen frei, zu deckt sie die Tasten ab.", en: "The cover over the keys: open it stands folded up against the case and the keys are bare; closed it covers them." } },
    pedals: { type: "choice", label: { de: "Pedale", en: "Pedals" }, options: ["three", "two"],
      labels: { three: { de: "drei", en: "three" }, two: { de: "zwei", en: "two" } }, default: "three",
      describe: { de: "Wie viele Pedale aus Messing unten aus dem Kasten ragen: drei an heutigen Klavieren, zwei an alten.", en: "How many brass pedals stick out at the bottom of the case: three on modern pianos, two on old ones." } },
    sconces: { type: "boolean", label: { de: "Kerzenleuchter", en: "Candle sconces" }, default: true,
      describe: { de: "Zwei Kerzenleuchter aus Messing an Armen vorn am Kasten, mit je einer Kerze, wie an Klavieren vor dem elektrischen Licht.", en: "Two brass candle sconces on arms at the front of the case, each with a candle, as on pianos before electric light." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#4a2a1a",
      describe: { de: "Farbe des Kastens: Nussbaum #4a2a1a, Mahagoni #6a2e1e, Eiche #9a7448, schwarz lackiert #1a1816.", en: "Colour of the case: walnut #4a2a1a, mahogany #6a2e1e, oak #9a7448, black lacquer #1a1816." } },
    ivory: { type: "color", label: { de: "Weiße Tasten", en: "White keys" }, default: "#ece4d0",
      describe: { de: "Farbe der weißen Tasten und der Kerzen: altes Elfenbein #ece4d0, reines Weiß #f6f4ee, vergilbt #dccca0.", en: "Colour of the white keys and the candles: old ivory #ece4d0, pure white #f6f4ee, yellowed #dccca0." } },
    ebony: { type: "color", label: { de: "Schwarze Tasten", en: "Black keys" }, default: "#16130f",
      describe: { de: "Farbe der schwarzen Tasten: Ebenholz #16130f, schwarz #0c0c0c; vertauschte Farben wie auf alten Cembalos: #ece4d0.", en: "Colour of the black keys: ebony #16130f, black #0c0c0c; reversed colours as on old harpsichords: #ece4d0." } },
  },
  presets: {
    parlour: { label: { de: "Wohnstube", en: "Parlour" }, values: { keys: "73", height: 1.3, colour: "#6a2e1e", pedals: "two" } },
    school: { label: { de: "Schule", en: "School" }, values: { height: 1.18, legs: "straight", sconces: false, colour: "#9a7448" } },
    saloon: { label: { de: "Saloon", en: "Saloon" }, values: { height: 1.32, depth: 0.64, pedals: "two", ivory: "#dccca0" } },
    spinet: { label: { de: "Kleinklavier", en: "Spinet" }, values: { keys: "61", height: 1.0, depth: 0.52, legs: "straight", fallboard: "closed", sconces: false, colour: "#1a1816" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the wooden case, the white keys and candles, the black keys, and the brass
    const holz = material("wood", p.colour, 1, 350, { grain: "part" }), elfenbein = material("paint", p.ivory, 1, 900), ebenholz = material("paint", p.ebony, 1, 1100);
    const messing = material("metal", "#b08a3e", 1, 8500);
    const t = new Parts();
    const [lo, hi] = RANGE[p.keys as keyof typeof RANGE];
    let weiss = 0;
    for (let n = lo; n <= hi; n++) if (WHITE.includes(n % 12)) weiss++;
    // A white key is 23.5 mm wide; the cheeks either side and the case are sized from the keyboard
    const ww = 0.0235, kw = weiss * ww, cw = 0.075, W = kw + 2 * cw, st = 0.022, H = p.height, D = p.depth, ra = 0.004;
    const zb = -D / 2, zf = D / 2 - 0.005, zk = zf - 0.022, zkb = zk - 0.135, zu = zkb - 0.02;
    const yk = 0.72, yb = 0.645, yc = 0.8, lt = 0.025;
    const xc = W / 2 - cw / 2;
    // Case: plinth, two sides, back, lid overhanging at the front and the sides
    t.add(holz, grained(rounded(W, 0.05, zu - zb, ra, 0, 0.025, (zu + zb) / 2), "x"));
    for (const s of [-1, 1]) t.add(holz, grained(rounded(st, H - lt, zu - zb, ra, s * (W / 2 - st / 2), (H - lt) / 2, (zu + zb) / 2), "y"));
    t.add(holz, grained(rounded(W - 2 * st, H - lt - 0.05, 0.02, ra, 0, 0.05 + (H - lt - 0.05) / 2, zb + 0.01), "y"));
    t.add(holz, grained(rounded(W + 0.02, lt, zu - zb + 0.03, 0.008, 0, H - lt / 2, (zu + zb) / 2 + 0.005), "x"));
    // A panel between the sides: a board with a raised frame of rails and stiles when there is room for one
    const panel = (y0: number, y1: number, z: number, yr = y0) => {
      const w = W - 2 * st;
      t.add(holz, grained(rounded(w, y1 - y0, 0.02, 0.003, 0, (y0 + y1) / 2, z - 0.01), "y"));
      y0 = yr;
      const h = y1 - y0;
      if (h < 0.14) return;
      const r = 0.05, zr = z + 0.006;
      for (const y of [y0 + r / 2, y1 - r / 2]) t.add(holz, grained(rounded(w, r, 0.012, 0.003, 0, y, zr), "x"));
      for (const s of [-1, 1]) t.add(holz, grained(rounded(0.06, h - 2 * r, 0.012, 0.003, s * (w / 2 - 0.03), (y0 + y1) / 2, zr), "y"));
    };
    // Lower front: set back behind the keybed, between plinth and keybed; upper front: above the folded-up fallboard
    panel(0.05, yb, zu - 0.02);
    const yF = yc + (zk - zu) + 0.01;
    panel(yc, H - lt, zu, yF);
    // Keybed under the keys, key slip in front of them, name board behind them, cheeks at both ends
    t.add(holz, grained(rounded(W, yk - 0.022 - yb, zk - zu + 0.03, ra, 0, (yb + yk - 0.022) / 2, (zk + zu - 0.03) / 2), "x"));
    t.add(holz, grained(rounded(W, 0.045, 0.022, ra, 0, yk - 0.03, zf - 0.011), "x"));
    t.add(holz, grained(rounded(kw, yc - yk + 0.01, 0.02, 0.003, 0, (yk - 0.01 + yc) / 2, zu + 0.01), "x"));
    for (const s of [-1, 1]) t.add(holz, grained(rounded(cw, yc - yk + 0.022, zf - zu, 0.01, s * xc, (yk - 0.022 + yc) / 2, (zf + zu) / 2), "z"));
    // Toe blocks on the floor under the cheeks, and a column on each up to the keybed
    for (const s of [-1, 1]) {
      t.add(holz, grained(rounded(cw - 0.01, 0.05, zk - zu + 0.04, ra, s * xc, 0.025, (zk + zu) / 2), "z"));
      const zl = zk - 0.045, hl = yb - 0.05;
      if (p.legs === "turned") {
        t.add(holz, grained(turned([[0.001, 0], [0.03, 0], [0.03, 0.015], [0.022, 0.04], [0.026, 0.07], [0.034, 0.16], [0.038, 0.26], [0.032, 0.38], [0.021, hl - 0.09],
          [0.026, hl - 0.06], [0.032, hl - 0.03], [0.032, hl], [0.001, hl]], 16, s * xc, 0.05, zl), "y"));
      } else {
        t.add(holz, grained(rounded(0.045, hl, 0.045, ra, s * xc, 0.05 + hl / 2, zl), "y"));
      }
    }
    // Keys: white keys side by side, black keys over the gaps where the note is a sharp
    let w = 0;
    for (let n = lo; n <= hi; n++) {
      if (WHITE.includes(n % 12)) {
        t.add(elfenbein, new BoxGeometry(ww - 0.0012, 0.022, zk - zkb).translate(-kw / 2 + (w + 0.5) * ww, yk - 0.011, (zk + zkb) / 2));
        w++;
      } else {
        t.add(ebenholz, new BoxGeometry(0.012, 0.022, 0.09).translate(-kw / 2 + w * ww, yk + 0.006, zkb + 0.045));
      }
    }
    // Fallboard: open it stands folded up against the upper front; closed a top board and a front flap cover the keys
    if (p.fallboard === "open") {
      t.add(holz, grained(rounded(kw - 0.004, yF - yc - 0.01, 0.016, 0.003, 0, (yc + yF - 0.01) / 2, zu + 0.008), "x"));
    } else {
      t.add(holz, grained(rounded(kw - 0.004, 0.016, zk - zu, 0.003, 0, yc, (zk + zu) / 2), "x"));
      t.add(holz, grained(rounded(kw - 0.004, yc - yk + 0.01, 0.016, 0.003, 0, (yc + yk - 0.01) / 2, zk - 0.004), "x"));
    }
    // Pedals: brass levers out of the lower front just above the plinth
    const np = p.pedals === "three" ? 3 : 2;
    for (let i = 0; i < np; i++) t.add(messing, new BoxGeometry(0.026, 0.012, 0.11).translate((i - (np - 1) / 2) * 0.12, 0.068, zu - 0.03 + 0.055));
    // Sconces: a wall plate, an arm out along +z, a drip cup and a candle, over the cheeks beside the fallboard
    if (p.sconces) {
      const yS = Math.min(yF + 0.05, H - lt - 0.06);
      for (const s of [-1, 1]) {
        const x = s * (kw / 2 + 0.028), za = zu + 0.12;
        t.add(messing, turned([[0.001, 0], [0.024, 0], [0.024, 0.014], [0.016, 0.018], [0.001, 0.02]], 16).rotateX(Math.PI / 2).translate(x, yS, zu));
        t.add(messing, turned([[0.001, 0], [0.006, 0], [0.006, za - zu - 0.02], [0.001, za - zu - 0.02]], 8).rotateX(Math.PI / 2).translate(x, yS, zu + 0.02));
        t.add(messing, turned([[0.001, -0.012], [0.008, -0.012], [0.006, 0], [0.03, 0.006], [0.032, 0.01], [0.012, 0.008], [0.013, 0.03], [0.001, 0.03]], 16, x, yS, za));
        t.add(elfenbein, turned([[0.001, 0], [0.011, 0], [0.011, 0.11], [0.006, 0.116], [0.001, 0.117]], 12, x, yS + 0.03, za));
      }
    }
    return t.group();
  },
});
