import { BoxGeometry, ExtrudeGeometry, LatheGeometry, Shape, Vector2 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const poolTable = defineAsset({
  id: "pool-table", category: "furniture",
  title: { de: "Billardtisch", en: "Pool table" },
  description: {
    de: "Ein Billardtisch für Pool oder Snooker: eine mit Tuch bespannte Schieferplatte, Banden aus Gummi und Tuch, ein Holzrahmen mit sechs Taschen in den Ecken und in der Mitte der langen Seiten, auf gedrechselten Beinen, kantigen Beinen oder zwei Sockeln; mit Ledertaschen unter den Löchern oder einem Kugelrücklauf und Diamanten auf den Banden.",
    en: "A table for pool or snooker: a bed covered in cloth, cushions of rubber and cloth, a wooden frame with six pockets at the corners and halfway along the long sides, on turned legs, square legs or two pedestals; with leather bags under the pockets or a ball return, and diamond sights on the rails.",
  },
  params: {
    size: { type: "number", label: { de: "Spielfläche", en: "Playing length" }, min: 1.8, max: 3.6, step: 0.01, default: 2.24, unit: "m",
      describe: { de: "Länge der Spielfläche zwischen den Banden, die Breite ist die Hälfte: 1,98 m ein Kneipentisch (7 Fuß), 2,24 m (8 Fuß) üblich, 2,54 m ein Turniertisch (9 Fuß), 3,57 m ein Snookertisch.", en: "Length of the playing surface between the cushions; the width is half of it: 1.98 m a bar table (7 ft), 2.24 m (8 ft) usual, 2.54 m a tournament table (9 ft), 3.57 m a snooker table." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.74, max: 0.88, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Höhe der Banden über dem Boden: 0,8 m üblich, 0,86 m ein Snookertisch.", en: "Height of the rails above the floor: 0.8 m usual, 0.86 m a snooker table." } },
    rail: { type: "number", label: { de: "Bandenbreite", en: "Rail width" }, min: 0.1, max: 0.2, step: 0.005, default: 0.14, unit: "m",
      describe: { de: "Breite der Bande von der Spielfläche bis zur Außenkante: 0,12 m schlank, 0,14 m üblich, 0,18 m ein schwerer alter Tisch.", en: "Width of the rail from the playing surface to the outer edge: 0.12 m slim, 0.14 m usual, 0.18 m a heavy old table." } },
    pocket: { type: "number", label: { de: "Taschengröße", en: "Pocket size" }, min: 0.045, max: 0.075, step: 0.001, default: 0.064, unit: "m",
      describe: { de: "Radius der Taschenlöcher: 0,064 m beim Pool, 0,048 m beim Snooker (die engen Taschen); eine schmale Bande begrenzt ihn.", en: "Radius of the pocket holes: 0.064 m for pool, 0.048 m for snooker (the tight pockets); a narrow rail limits it." } },
    legs: { type: "choice", label: { de: "Beine", en: "Legs" }, options: ["turned", "square", "pedestal"],
      labels: { turned: { de: "gedrechselt", en: "turned" }, square: { de: "kantig", en: "square" }, pedestal: { de: "zwei Sockel", en: "two pedestals" } }, default: "turned",
      describe: { de: "Gedrechselte Beine wie an alten Tischen, kantige Beine mit Fußklotz, oder zwei breite Sockel mit einem Balken dazwischen wie an modernen Tischen; ein langer Tisch hat sechs Beine.", en: "Turned legs as on old tables, square legs on a foot block, or two broad pedestals joined by a beam as on modern tables; a long table has six legs." } },
    pockets: { type: "choice", label: { de: "Taschen", en: "Pockets" }, options: ["bags", "return"],
      labels: { bags: { de: "Ledertaschen", en: "leather bags" }, return: { de: "Kugelrücklauf", en: "ball return" } }, default: "bags",
      describe: { de: "Ledertaschen hängen unter jedem Loch; beim Kugelrücklauf rollen die Kugeln im Tisch zu einer Öffnung am Fußende.", en: "Leather bags hang under every hole; with a ball return the balls roll inside the table to an opening at the foot end." } },
    sights: { type: "boolean", label: { de: "Diamanten", en: "Sights" }, default: true,
      describe: { de: "An: helle Rauten auf den Banden zum Zielen, drei zwischen je zwei Taschen.", en: "On: light diamonds on the rails for aiming, three between two pockets." } },
    cloth: { type: "color", label: { de: "Tuch", en: "Cloth" }, default: "#1d6b3c",
      describe: { de: "Farbe des Tuchs: #1d6b3c grün, #2f5f9a turnierblau, #8a2330 weinrot.", en: "Colour of the cloth: #1d6b3c green, #2f5f9a tournament blue, #8a2330 burgundy." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5b3a22",
      describe: { de: "Farbe des Rahmens: #5b3a22 Mahagoni, #a8794a Eiche, #2a2522 schwarz gebeizt.", en: "Colour of the frame: #5b3a22 mahogany, #a8794a oak, #2a2522 stained black." } },
  },
  presets: {
    snooker: { label: { de: "Snooker", en: "Snooker" }, values: { size: 3.57, height: 0.86, rail: 0.16, pocket: 0.048, cloth: "#2c7a3f" } },
    "bar-table": { label: { de: "Kneipentisch", en: "Bar table" }, values: { size: 1.98, rail: 0.12, legs: "square", pockets: "return", cloth: "#8a2330", wood: "#2a2522" } },
    tournament: { label: { de: "Turniertisch", en: "Tournament table" }, values: { size: 2.54, legs: "pedestal", pockets: "return", cloth: "#2f5f9a", wood: "#a8794a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the wooden frame and legs, the cloth (its slate bed counts heavy), the dark pockets, the sights
    const holz = material("wood", p.wood, 1, 450, { grain: "level" }), tuch = material("paint", p.cloth, 1, 2000);
    const dunkel = material("plastic", "#1c1a18", 1, 300), perl = material("plastic", "#e9e1c8");
    const t = new Parts();
    const L = p.size, W = L / 2, H = p.height, R = p.rail, F = 0.2, c = 0.05;
    const yb = H - 0.04, ch = H - yb - 0.004;
    const rp = Math.min(p.pocket, (R - 0.02) / 1.6);
    // The cloth inside the frame: a rectangle a × b (half sizes) up to the back of the cushions
    const a = L / 2 + c, b = W / 2 + c;
    // Pocket centres: corners a little out along the diagonal, the side pockets set back behind the cushion line
    const dd = 0.35 * rp, cx = L / 2 + dd, cz = W / 2 + dd, sz = W / 2 + 0.6 * rp;
    // Half the angle each pocket bites out of the frame, about its middle direction
    const hc = Math.atan2(b - cz, -Math.sqrt(rp * rp - (b - cz) ** 2)) - Math.PI / 4;
    const hs = Math.PI / 2 - Math.atan2(b - sz, Math.sqrt(rp * rp - (b - sz) ** 2));
    const taschen = [
      ...[[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([sx, sw]) => ({ x: sx * cx, z: sw * cz, mid: Math.atan2(sw, sx), h: hc })),
      ...[1, -1].map((sw) => ({ x: 0, z: sw * sz, mid: (sw * Math.PI) / 2, h: hs })),
    ];
    // Frame: the rail and apron as one board with a hole for the cloth and the six pockets
    const aussen = new Shape(), A = L / 2 + R, B = W / 2 + R, r0 = 0.03;
    aussen.moveTo(-A + r0, -B);
    for (const [x, y, s0] of [[A - r0, -B + r0, -Math.PI / 2], [A - r0, B - r0, 0], [-A + r0, B - r0, Math.PI / 2], [-A + r0, -B + r0, Math.PI]] as const)
      for (let i = 0; i <= 6; i++) { const w = s0 + (i / 6) * (Math.PI / 2); aussen.lineTo(x + r0 * Math.cos(w), y + r0 * Math.sin(w)); }
    const loch = new Shape(), bogen = (x: number, z: number, w0: number, w1: number, n: number) => {
      for (let i = 0; i <= n; i++) { const w = w0 + ((w1 - w0) * i) / n; loch.lineTo(x + rp * Math.cos(w), z + rp * Math.sin(w)); }
    };
    loch.moveTo(a, 0);
    for (const k of [0, 4, 1, 2, 5, 3]) { const q = taschen[k]; bogen(q.x, q.z, q.mid - q.h, q.mid + q.h, 16); }
    loch.lineTo(a, 0);
    aussen.holes.push(loch);
    t.add(holz, new ExtrudeGeometry(aussen, { depth: F, bevelEnabled: false, curveSegments: 1 }).rotateX(Math.PI / 2).translate(0, H, 0));
    // The body under the bed fills the hole below the cloth; the bed is slate covered in cloth
    t.add(holz, new BoxGeometry(2 * a, yb - 0.03 - (H - F), 2 * b).translate(0, (yb - 0.03 + H - F) / 2, 0));
    t.add(tuch, new BoxGeometry(2 * a, 0.03, 2 * b).translate(0, yb - 0.015, 0));
    // Cushions along the rails between the pockets
    const lang = (z0: number) => [Math.sqrt(Math.max(0, rp * rp - (z0 - sz) ** 2)), cx - Math.sqrt(Math.max(0, rp * rp - (z0 - cz) ** 2))];
    const [x0, x1] = lang(W / 2 + c / 2), z1 = cz - Math.sqrt(Math.max(0, rp * rp - (L / 2 + c / 2 - cx) ** 2));
    for (const s of [-1, 1]) {
      for (const k of [-1, 1]) t.add(tuch, rounded(x1 - x0, ch, c, 0.008, (k * (x0 + x1)) / 2, yb + ch / 2, s * (W / 2 + c / 2)));
      t.add(tuch, rounded(c, ch, 2 * z1, 0.008, s * (L / 2 + c / 2), yb + ch / 2, 0));
    }
    // Pockets: a dark cup in each hole, its top level with the bed; a leather bag below the frame or closed inside it
    const tief = p.pockets === "bags" ? H - F - 0.1 : H - F + 0.005;
    for (const q of taschen) {
      const profil: [number, number][] = p.pockets === "bags"
        ? [[0.001, tief], [rp * 0.55, tief], [rp * 0.85, tief + 0.03], [rp, tief + 0.07], [rp, yb + 0.002], [0.001, yb + 0.002]]
        : [[0.001, tief], [rp, tief], [rp, yb + 0.002], [0.001, yb + 0.002]];
      t.add(dunkel, turned(profil, 24, q.x, 0, q.z));
      // A leather lining on the wood the pocket cuts away, from the bed to just over the rail
      const r1 = rp - 0.004, r2 = rp - 0.0005, y0 = yb + 0.002, y1 = H + 0.002;
      const ring = [[r1, y0], [r2, y0], [r2, y1], [r1, y1], [r1, y0]].map(([r, y]) => new Vector2(r, y));
      t.add(dunkel, new LatheGeometry(ring, 12, Math.PI / 2 - (q.mid + q.h), 2 * q.h).translate(q.x, 0, q.z));
    }
    if (p.pockets === "return") {
      // The opening of the ball return in the apron at the foot end, with a lip under it
      t.add(dunkel, new BoxGeometry(0.012, 0.07, 0.36).translate(-A - 0.006, H - F + 0.07, 0));
      t.add(holz, new BoxGeometry(0.05, 0.025, 0.42).translate(-A - 0.025, H - F + 0.0225, 0));
    }
    if (p.sights) {
      // Diamonds in the middle of the wooden rail: at eighths of the length and quarters of the width
      const m = (c + R) / 2, raute = (x: number, z: number) => t.add(perl, new BoxGeometry(0.016, 0.003, 0.016).rotateY(Math.PI / 4).translate(x, H + 0.0005, z));
      for (const s of [-1, 1]) {
        for (const k of [1, 2, 3]) for (const v of [-1, 1]) raute((v * k * L) / 8, s * (W / 2 + m));
        for (const k of [-1, 0, 1]) raute(s * (L / 2 + m), (k * W) / 4);
      }
    }
    // Legs under the body, stouter on a long table and clear of the pocket bags: four, or six on a long table
    const lh = H - F, xs = L > 2.7 ? [-1, 0, 1] : [-1, 1], dick = Math.sqrt(Math.max(1, L / 2.24));
    const lx = L / 2 - 0.65 * rp - 0.08 * dick - 0.01, lz = W / 2 - 0.4 * rp - 0.08 * dick - 0.01;
    if (p.legs === "pedestal") {
      // Two broad pedestals on a plinth, a beam between them
      const px = L * 0.3, bw = 2 * B * 0.62;
      for (const s of [-1, 1]) {
        t.add(holz, rounded(0.26, 0.06, bw + 0.14, 0.01, s * px, 0.03, 0));
        t.add(holz, rounded(0.14, lh - 0.06, bw, 0.01, s * px, 0.06 + (lh - 0.06) / 2, 0));
      }
      t.add(holz, rounded(2 * px, 0.12, 0.12, 0.01, 0, 0.3, 0));
    } else {
      for (const s of xs) for (const k of [-1, 1]) {
        const x = s * lx, z = k * lz;
        if (p.legs === "turned") {
          t.add(holz, turned(([[0.001, 0], [0.08, 0], [0.08, 0.035], [0.062, 0.06], [0.054, 0.12], [0.095, lh * 0.36], [0.066, lh * 0.62],
            [0.056, lh * 0.8], [0.08, lh - 0.06], [0.08, lh], [0.001, lh]] as [number, number][]).map(([r, y]) => [r * dick, y] as [number, number]), 24, x, 0, z));
        } else {
          t.add(holz, rounded(0.18 * dick, 0.06, 0.18 * dick, 0.01, x, 0.03, z));
          t.add(holz, rounded(0.13 * dick, lh - 0.06, 0.13 * dick, 0.008, x, 0.06 + (lh - 0.06) / 2, z));
        }
      }
    }
    return t.group();
  },
});
