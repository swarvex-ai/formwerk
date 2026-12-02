import { BoxGeometry, BufferGeometry, CylinderGeometry, ExtrudeGeometry, RingGeometry, Shape } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { roundBoards, stave } from "../shapes";

export const cask = defineAsset({
  id: "cask", category: "props",
  title: { de: "Fass mit Zapfhahn", en: "Cask on a cradle" },
  description: { de: "Ein liegendes Holzfass mit Eisenreifen auf einem Fasslager aus zwei Sätteln, vorn im Boden ein Zapfhahn aus Messing oder Holz, dessen Griff sich zum Zapfen dreht.", en: "A wooden cask with iron hoops lying on a cradle of two saddles, a brass or wooden tap in the front head whose key turns to pour." },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.4, max: 1.2, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Länge des Fasses von Boden zu Boden: 0,45 m ein Bierfässchen, 0,6 m ein Fass Ale im Pub, 1 m ein Weinfass im Keller.", en: "Length of the cask from head to head: 0.45 m a small keg of beer, 0.6 m a cask of ale in a pub, 1 m a wine cask in a cellar." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.12, max: 0.4, step: 0.01, default: 0.21, unit: "m",
      describe: { de: "Radius an den Böden: 0,15 m ein kleines Fässchen, 0,21 m ein Fass Ale, 0,33 m ein großes Weinfass.", en: "Radius at the heads: 0.15 m a small keg, 0.21 m a cask of ale, 0.33 m a large wine cask." } },
    bulge: { type: "number", label: { de: "Bauch", en: "Bulge" }, min: 0, max: 0.25, step: 0.01, default: 0.14,
      describe: { de: "Wie viel weiter das Fass in der Mitte ist: 0 gerade, 0,14 ein übliches Fass, 0,25 sehr bauchig.", en: "How much wider the cask is in the middle: 0 straight, 0.14 a usual cask, 0.25 very round." } },
    hoops: { type: "integer", label: { de: "Reifen", en: "Hoops" }, min: 2, max: 6, default: 4,
      describe: { de: "Zahl der Eisenreifen um das Fass: 2 an den Enden, 4 üblich, 6 bei einem großen Weinfass.", en: "Number of iron hoops around the cask: 2 at the ends, 4 usual, 6 on a large wine cask." } },
    lift: { type: "number", label: { de: "Lagerhöhe", en: "Cradle height" }, min: 0.05, max: 0.9, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Höhe der Sattelmulde über dem Boden: 0,1 m flache Sättel auf dem Boden, 0,45 m ein Bock mit Beinen im Keller, 0,8 m ein Gestell hinter der Theke.", en: "Height of the saddle hollow above the floor: 0.1 m low saddles on the floor, 0.45 m a trestle with legs in a cellar, 0.8 m a gantry behind the bar." } },
    tap: { type: "choice", label: { de: "Zapfhahn", en: "Tap" }, options: ["brass", "wood", "none"], default: "brass",
      labels: { brass: { de: "Messing", en: "Brass" }, wood: { de: "Holz", en: "Wood" }, none: { de: "Keiner", en: "None" } },
      describe: { de: "Zapfhahn im vorderen Boden: Messing wie im Pub, Holz wie bei Wein oder Most, keiner: nur ein Spund im Boden.", en: "Tap in the front head: brass as in a pub, wood as for wine or cider, none: only a plug in the head." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8f6236",
      describe: { de: "Farbe des Holzes von Fass und Lager: #8f6236 Eiche, #5e3d22 dunkel gealtert, #b48a5a frisch.", en: "Colour of the wood of cask and cradle: #8f6236 oak, #5e3d22 dark and aged, #b48a5a fresh." } },
    hoopColour: { type: "color", label: { de: "Reifen", en: "Hoops" }, default: "#3a3a3a",
      describe: { de: "Farbe der Eisenreifen: #3a3a3a dunkles Eisen, #6b5a4a angerostet.", en: "Colour of the iron hoops: #3a3a3a dark iron, #6b5a4a rusty." } },
  },
  presets: {
    "ale-cask": { label: { de: "Fass Ale", en: "Ale cask" }, values: { length: 0.55, radius: 0.2, lift: 0.08, tap: "brass" } },
    "wine-cask": { label: { de: "Weinfass", en: "Wine cask" }, values: { length: 1, radius: 0.33, bulge: 0.12, hoops: 6, lift: 0.4, tap: "wood", colour: "#5e3d22" } },
    "bar-keg": { label: { de: "Fässchen auf der Theke", en: "Keg on a gantry" }, values: { length: 0.42, radius: 0.15, bulge: 0.18, hoops: 3, lift: 0.75, tap: "brass", colour: "#b48a5a" } },
  },
  rig: { tap: { label: { de: "Zapfhahn", en: "Tap" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 90 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 15000, drawCalls: 4 },
  build(p) {
    const L = p.length, R = p.radius, b = p.bulge;
    // The cask is built standing (y from 0 to L) and laid down along z: its top head becomes the front head at +z
    const r = (y: number) => R * (1 + b * Math.sin((Math.PI * y) / L));
    const zs = L * 0.25, rs = r(L / 2 - zs), cy = p.lift + rs;
    const liegt = (g: BufferGeometry) => g.rotateX(Math.PI / 2).translate(0, cy, -L / 2);
    const holz = material("wood", p.colour, 1, 300, { grain: "part" }), reif = material("iron", p.hoopColour, 1, 300);
    const t = new Parts();
    // Staves about a hand wide at the belly, 2 mm apart; fibres along the cask
    const n = Math.max(10, Math.round((2 * Math.PI * r(L / 2)) / 0.09)), fuge = 0.0022, dicke = Math.max(0.014, R * 0.07);
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n, halb = fuge / 2 / R;
      t.add(holz, grained(liegt(stave(r, L, a0 + halb, a1 - halb, dicke, 14, 3)), "z"));
    }
    // Heads a little inside the stave ends (the chime), their boards upright
    const kimme = Math.min(0.025, L * 0.04), kopf = Math.max(0.014, dicke * 0.9);
    for (const y of [L - kimme, kimme + kopf]) {
      const rr = r(y) - dicke + 0.001, bretter = Math.max(3, Math.round((2 * rr) / 0.12));
      t.add(holz, grained(liegt(roundBoards(rr, bretter, 0.002, kopf, 12).translate(0, y, 0)), "y"));
    }
    // Iron hoops: thin conical bands on the staves
    const breite = Math.min(0.04, L * 0.05), staerke = 0.004;
    for (let k = 0; k < p.hoops; k++) {
      const y = L * (0.07 + (0.86 * k) / (p.hoops - 1)), y0 = y - breite / 2, y1 = y + breite / 2, ru = r(y0) + staerke, ro = r(y1) + staerke;
      t.add(reif, liegt(new CylinderGeometry(ro, ru, breite, 64, 1, true).translate(0, y, 0)));
      t.add(reif, liegt(new RingGeometry(r(y1) - 0.0005, ro, 64, 1).rotateX(-Math.PI / 2).translate(0, y1, 0)));
      t.add(reif, liegt(new RingGeometry(r(y0) - 0.0005, ru, 64, 1).rotateX(Math.PI / 2).translate(0, y0, 0)));
    }
    // The bung on top of the belly
    const rb = Math.min(0.02, R * 0.08);
    t.add(holz, new CylinderGeometry(rb, rb * 1.1, 0.012, 16).translate(0, cy + r(L / 2) + 0.002, 0));
    // The cradle: two saddles across the cask with a hollow that fits it; legs and rails when it stands high
    const hw = rs * 0.78, tief = 0.07, hoch = p.lift > 0.16, fuss = hoch ? p.lift - 0.06 : 0, bein = 0.055;
    for (const z of [-zs, zs]) {
      const rz = r(L / 2 + z) + 0.001, kante = cy - Math.sqrt(rz * rz - hw * hw);
      const s = new Shape();
      s.moveTo(-hw, fuss); s.lineTo(hw, fuss); s.lineTo(hw, kante);
      for (let i = 1; i < 12; i++) { const a = Math.asin(hw / rz) * (1 - (2 * i) / 12); s.lineTo(rz * Math.sin(a), cy - rz * Math.cos(a)); }
      s.lineTo(-hw, kante); s.closePath();
      t.add(holz, grained(new ExtrudeGeometry(s, { depth: tief, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, z - tief / 2), "x"));
      if (hoch) for (const x of [-1, 1]) t.add(holz, grained(new BoxGeometry(bein, fuss, bein).translate(x * (hw - bein / 2), fuss / 2, z), "y"));
    }
    if (hoch) {
      const yr = Math.min(0.12, fuss * 0.3), lang = 2 * zs - bein;
      for (const x of [-1, 1]) t.add(holz, grained(new BoxGeometry(bein * 0.7, bein * 0.8, lang).translate(x * (hw - bein / 2), yr, 0), "z"));
      t.add(holz, grained(new BoxGeometry(2 * hw - bein, bein * 0.6, bein * 0.7).translate(0, yr, 0), "x"));
    }
    // The tap low in the front head: a spigot out of the head, a body with a spout down, and a key that turns on top
    const zk = L / 2 - kimme, yt = cy - (r(L - kimme) - dicke) * 0.55, rt = Math.min(0.014, R * 0.07);
    if (p.tap === "none") {
      t.add(holz, new CylinderGeometry(rt * 1.3, rt * 1.5, 0.014, 16).rotateX(Math.PI / 2).translate(0, yt, zk + 0.007));
    } else {
      const zapf = p.tap === "brass" ? material("metal", "#b08a3e", 1, 8500) : holz, aus = kimme + 0.05, zt = zk + aus;
      const k = p.tap === "brass" ? 1 : 1.35;
      t.add(zapf, new CylinderGeometry(rt * k, rt * k * 1.25, aus, 16).rotateX(Math.PI / 2).translate(0, yt, zk + aus / 2));
      t.add(zapf, new CylinderGeometry(rt * k * 1.3, rt * k * 1.3, rt * 4, 16).translate(0, yt, zt));
      t.add(zapf, new CylinderGeometry(rt * k * 0.6, rt * k * 0.75, rt * 3.5, 12).translate(0, yt - rt * 3.6, zt));
      const schluessel = t.moving("tap", 0, yt, zt);
      schluessel.add(zapf, new CylinderGeometry(rt * k * 0.5, rt * k * 0.5, rt * 1.6, 10).translate(0, yt + rt * 2.6, zt));
      schluessel.add(zapf, new BoxGeometry(rt * 5.5, rt * k * 0.9, rt * k * 0.9).translate(0, yt + rt * 3.5, zt));
    }
    return t.group();
  },
});
