import { BoxGeometry, CylinderGeometry, SphereGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const barCounter = defineAsset({
  id: "bar-counter", category: "furniture",
  title: { de: "Theke", en: "Bar counter" },
  description: {
    de: "Eine Theke aus Holz für Kneipe, Gasthaus, Saloon und Café: eine dicke Platte, die vorn über die Gäste ragt, eine Front aus Füllungen oder senkrechten Brettern, ein schwarzer Sockel, eine Fußstange und Zapfhähne mit langen Griffen; hinten offen mit Fächern für den Wirt.",
    en: "A wooden bar counter for a pub, inn, saloon or café: a thick top that reaches out over the guests, a front of raised panels or upright boards, a black plinth, a foot rail and beer pumps with long handles; open at the back with shelves for the barkeeper.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1, max: 4, step: 0.01, default: 2.2, unit: "m",
      describe: { de: "Länge der Theke: 1,2 m ein kleiner Ausschank im Café, 2,2 m eine Kneipe, 3,6 m ein langer Saloon.", en: "Length of the counter: 1.2 m a small café counter, 2.2 m a pub, 3.6 m a long saloon bar." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.9, max: 1.2, step: 0.01, default: 1.07, unit: "m",
      describe: { de: "Höhe der Oberkante der Platte: 0,9 m eine Ladentheke, 1,07 m üblich an der Bar, 1,15 m hoch zum Stehen.", en: "Height of the top surface: 0.9 m a shop counter, 1.07 m usual for a bar, 1.15 m tall for standing." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.45, max: 0.8, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Tiefe der Platte von vorn bis hinten: 0,45 m schmal, 0,6 m üblich, 0,75 m breit mit Platz für Gläser.", en: "Depth of the top from front to back: 0.45 m narrow, 0.6 m usual, 0.75 m wide with room for glasses." } },
    overhang: { type: "number", label: { de: "Überstand", en: "Overhang" }, min: 0.03, max: 0.3, step: 0.01, default: 0.12, unit: "m",
      describe: { de: "Wie weit die Platte vorn über die Front ragt: 0,03 m bündig wie an einer Ladentheke, 0,12 m üblich, 0,25 m Platz für die Knie auf Barhockern.", en: "How far the top reaches out over the front: 0.03 m nearly flush like a shop counter, 0.12 m usual, 0.25 m knee room for bar stools." } },
    front: { type: "choice", label: { de: "Front", en: "Front" }, options: ["panels", "boards", "plain"], default: "panels",
      labels: { panels: { de: "Füllungen", en: "Panels" }, boards: { de: "Bretter", en: "Boards" }, plain: { de: "glatt", en: "Plain" } },
      describe: { de: "Die Front zu den Gästen: Rahmen mit erhabenen Füllungen wie im Pub, senkrechte Bretter wie im Saloon, oder glatt mit einer Leiste oben und unten wie im Café.", en: "The front facing the guests: frames with raised panels as in a pub, upright boards as in a saloon, or plain with a strip at the top and bottom as in a café." } },
    rail: { type: "choice", label: { de: "Fußstange", en: "Foot rail" }, options: ["brass", "black", "none"], default: "brass",
      labels: { brass: { de: "Messing", en: "Brass" }, black: { de: "schwarz", en: "Black" }, none: { de: "keine", en: "None" } },
      describe: { de: "Stange 0,2 m über dem Boden vor der Front, auf die Gäste den Fuß stellen: Messing wie im Pub, schwarz lackiert, oder keine.", en: "Rail 0.2 m above the floor in front of the counter for guests to rest a foot on: brass as in a pub, painted black, or none." } },
    pumps: { type: "integer", label: { de: "Zapfhähne", en: "Beer pumps" }, min: 0, max: 4, default: 3,
      describe: { de: "Zahl der Bierpumpen an der hinteren Kante der Platte, jede mit Messingfuß, Auslauf und langem Griff zum Wirt hin: 0 keine, 3 üblich im Pub.", en: "Number of beer pumps along the back edge of the top, each with a brass foot, a spout and a long handle towards the barkeeper: 0 none, 3 usual in a pub." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a3320",
      describe: { de: "Farbe des Holzes von Front, Seiten und Fächern: #5a3320 Mahagoni, #7a5232 Eiche, #b08850 Kiefer.", en: "Colour of the wood of the front, sides and shelves: #5a3320 mahogany, #7a5232 oak, #b08850 pine." } },
    topColour: { type: "color", label: { de: "Platte", en: "Top" }, default: "#3e2416",
      describe: { de: "Farbe der Platte und der Griffe: #3e2416 dunkel poliert, #6a4428 Nussbaum, #c8a878 helle Buche.", en: "Colour of the top and the pump handles: #3e2416 dark and polished, #6a4428 walnut, #c8a878 light beech." } },
  },
  presets: {
    pub: { label: { de: "Pub", en: "Pub" }, values: { front: "panels", rail: "brass", pumps: 3 } },
    saloon: { label: { de: "Saloon", en: "Saloon" }, values: { length: 3.6, height: 1.1, front: "boards", rail: "brass", pumps: 0, overhang: 0.08, colour: "#7a5232", topColour: "#5a3a22" } },
    cafe: { label: { de: "Café", en: "Café" }, values: { length: 1.4, height: 1.0, depth: 0.55, overhang: 0.25, front: "plain", rail: "black", pumps: 1, colour: "#b08850", topColour: "#c8a878" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the wood of the body, the wood of the top and the handles, black paint and brass
    const holz = material("wood", p.colour, 1, 400, { grain: "part" }), platte = material("wood", p.topColour, 1, 650, { grain: "part" });
    const schwarz = material("paint", "#1e1b18", 1, 700), messing = material("metal", "#c89a3c", 1, 8500);
    const t = new Parts();
    const L = p.length, H = p.height, tt = 0.045, sockel = 0.1;
    // The body stands centred on the floor; the top reaches 2 cm over the back and the overhang over the front
    const D = p.depth - p.overhang - 0.02, zf = D / 2, zb = -D / 2, yt = H - tt;
    t.add(platte, grained(rounded(L + 0.04, tt, p.depth, 0.012, 0, H - tt / 2, (zf + p.overhang + zb - 0.02) / 2), "x"));
    // Black plinth, set 4 cm back at the front and at the back
    t.add(schwarz, new BoxGeometry(L - 0.05, sockel, D - 0.08).translate(0, sockel / 2, 0));
    // Two end panels from the floor to the top, and the back of the front behind the facing
    const ew = 0.03;
    for (const s of [-1, 1]) t.add(holz, grained(new BoxGeometry(ew, yt, D).translate(s * (L / 2 - ew / 2), yt / 2, 0), "y"));
    const Li = L - 2 * ew, fh = yt - sockel, zr = zf - 0.03;
    t.add(holz, grained(new BoxGeometry(Li, fh, 0.02).translate(0, sockel + fh / 2, zr - 0.01), "x"));
    // Bays about 0.55 m wide; at the back each bay has a divider, a bottom shelf and a middle shelf
    const n = Math.max(1, Math.round(Li / 0.55)), bw = Li / n, xs = (i: number) => -Li / 2 + i * bw;
    const di = D - 0.05, zc = zb + di / 2;
    for (let i = 1; i < n; i++) t.add(holz, grained(new BoxGeometry(0.02, fh, di).translate(xs(i), sockel + fh / 2, zc), "y"));
    for (const y of [sockel + 0.01, sockel + 0.42 * fh]) t.add(holz, grained(new BoxGeometry(Li, 0.02, di).translate(0, y, zc), "x"));
    t.add(holz, grained(new BoxGeometry(Li, 0.07, 0.02).translate(0, yt - 0.035, zb + 0.01), "x"));
    // The facing towards the guests, in front of z = zr
    if (p.front === "panels") {
      // Stiles at every bay edge, a top and a bottom rail, and a raised panel in every bay
      const sw = 0.07, rt = 0.08, rb = 0.11;
      for (let i = 0; i <= n; i++) {
        const x = Math.max(-Li / 2 + sw / 2, Math.min(Li / 2 - sw / 2, xs(i)));
        t.add(holz, grained(new BoxGeometry(sw, fh, 0.022).translate(x, sockel + fh / 2, zr + 0.011), "y"));
      }
      t.add(holz, grained(new BoxGeometry(Li, rt, 0.022).translate(0, yt - rt / 2, zr + 0.011), "x"));
      t.add(holz, grained(new BoxGeometry(Li, rb, 0.022).translate(0, sockel + rb / 2, zr + 0.011), "x"));
      const ph = fh - rt - rb - 0.04;
      for (let i = 0; i < n; i++) {
        const pw = bw - sw - 0.04;
        t.add(holz, grained(rounded(pw, ph, 0.024, 0.008, xs(i) + bw / 2, sockel + rb + 0.02 + ph / 2, zr + 0.012), "y"));
      }
    } else if (p.front === "boards") {
      // Upright boards about 10 cm wide with 4 mm joints, under a top rail
      const k = Math.max(4, Math.round(Li / 0.1)), b = Li / k, rt = 0.06;
      for (let i = 0; i < k; i++) t.add(holz, grained(new BoxGeometry(b - 0.004, fh - rt, 0.018).translate(-Li / 2 + (i + 0.5) * b, sockel + (fh - rt) / 2, zr + 0.009), "y"));
      t.add(holz, grained(rounded(Li, rt, 0.03, 0.006, 0, yt - rt / 2, zr + 0.015), "x"));
    } else {
      // A flat front with a strip under the top and one above the plinth
      t.add(holz, grained(new BoxGeometry(Li, fh, 0.01).translate(0, sockel + fh / 2, zr + 0.005), "x"));
      for (const y of [yt - 0.025, sockel + 0.025]) t.add(holz, grained(rounded(Li, 0.05, 0.025, 0.008, 0, y, zr + 0.0125), "x"));
    }
    if (p.rail !== "none") {
      // Foot rail 0.2 m up and 0.17 m in front of the facing, carried by brackets at the bay edges and a ball on each end
      const m = p.rail === "brass" ? messing : schwarz, yr = 0.2, zt = zr + 0.17, ri = 0.024, lr = L - 0.12;
      t.add(m, new CylinderGeometry(ri, ri, lr, 14).rotateZ(Math.PI / 2).translate(0, yr, zt));
      for (const s of [-1, 1]) t.add(m, new SphereGeometry(ri * 1.25, 12, 8).translate(s * lr / 2, yr, zt));
      const at = n >= 2 ? Array.from({ length: n - 1 }, (_, i) => xs(i + 1)) : [];
      for (const x of [-lr / 2 + 0.08, ...at, lr / 2 - 0.08]) {
        t.add(m, new CylinderGeometry(0.011, 0.011, zt - zr, 8).rotateX(Math.PI / 2).translate(x, yr, (zt + zr) / 2));
        t.add(m, new CylinderGeometry(0.03, 0.03, 0.008, 12).rotateX(Math.PI / 2).translate(x, yr, zr + 0.026));
      }
    }
    // Beer pumps along the back edge of the top, evenly over its middle; each handle leans 12° towards the barkeeper
    const zp = zb + 0.1;
    for (let i = 0; i < p.pumps; i++) {
      const x = p.pumps === 1 ? 0 : (-0.5 + i / (p.pumps - 1)) * Math.min(L - 0.4, 0.28 * (p.pumps - 1));
      t.add(messing, turned([[0.001, 0], [0.045, 0], [0.045, 0.01], [0.032, 0.02], [0.028, 0.08], [0.036, 0.09], [0.036, 0.1], [0.018, 0.11], [0.001, 0.11]], 16, x, H, zp));
      // Swan-neck spout towards the barkeeper: out of the body, then down
      t.add(messing, new CylinderGeometry(0.008, 0.008, 0.07, 8).rotateX(Math.PI / 2).translate(x, H + 0.075, zp - 0.065));
      t.add(messing, new CylinderGeometry(0.008, 0.007, 0.045, 8).translate(x, H + 0.055, zp - 0.1));
      const griff = grained(turned([[0.001, 0], [0.012, 0], [0.016, 0.03], [0.014, 0.08], [0.022, 0.2], [0.024, 0.26], [0.018, 0.29], [0.001, 0.3]], 12), "y");
      t.add(platte, griff.rotateX(-0.21).translate(x, H + 0.105, zp));
    }
    return t.group();
  },
});
