import { BoxGeometry, CylinderGeometry, SphereGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const receptionDesk = defineAsset({
  id: "reception-desk", category: "furniture",
  title: { de: "Empfangstresen", en: "Reception desk" },
  description: {
    de: "Ein Empfangstresen für Hotel, Pension, Praxis und Büro: zu den Gästen eine hohe Front mit einer Ablage aus Holz oder Marmor obenauf, dahinter tiefer eine Arbeitsplatte für das Personal mit einem Fach darunter und einem Schubladenblock; ein schwarzer Sockel, eine Messingleiste unter der Ablage und auf Wunsch eine Tischglocke.",
    en: "A reception desk for a hotel, guest house, surgery or office: towards the guests a tall front with a ledge of wood or marble on top, behind it a lower work top for the staff with a shelf underneath and a block of drawers; a black plinth, a brass rail under the ledge and, if wanted, a service bell.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.2, max: 4, step: 0.01, default: 2.4, unit: "m",
      describe: { de: "Länge des Tresens: 1,2 m in einer kleinen Pension oder Praxis, 2,4 m in einem Stadthotel, 3,6 m in einem Grandhotel.", en: "Length of the desk: 1.2 m in a small guest house or surgery, 2.4 m in a town hotel, 3.6 m in a grand hotel." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1, max: 1.2, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Höhe der Ablage für die Gäste: 1,0 m niedrig, 1,1 m üblich zum Schreiben im Stehen, 1,2 m hoch und abweisend.", en: "Height of the ledge for the guests: 1.0 m low, 1.1 m usual for writing while standing, 1.2 m tall and aloof." } },
    workHeight: { type: "number", label: { de: "Arbeitshöhe", en: "Work height" }, min: 0.7, max: 0.8, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Höhe der Arbeitsplatte für das Personal dahinter: 0,72 m wie ein Schreibtisch zum Sitzen, 0,75 m üblich, 0,8 m hoch.", en: "Height of the work top for the staff behind: 0.72 m like a desk for sitting, 0.75 m usual, 0.8 m tall." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.6, max: 0.9, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Tiefe des ganzen Tresens von der Kante der Ablage bis zur Hinterkante der Arbeitsplatte: 0,6 m knapp, 0,75 m üblich, 0,9 m mit Platz für einen Bildschirm.", en: "Depth of the whole desk from the edge of the ledge to the back of the work top: 0.6 m tight, 0.75 m usual, 0.9 m with room for a screen." } },
    front: { type: "choice", label: { de: "Front", en: "Front" }, options: ["panels", "fluted", "plain"], default: "panels",
      labels: { panels: { de: "Füllungen", en: "Panels" }, fluted: { de: "Stäbe", en: "Fluted" }, plain: { de: "glatt", en: "Plain" } },
      describe: { de: "Die Front zu den Gästen: Rahmen mit erhabenen Füllungen wie im alten Grandhotel, dicht an dicht senkrechte runde Stäbe wie im Art déco, oder glatt wie in einem modernen Hotel.", en: "The front facing the guests: frames with raised panels as in an old grand hotel, close-set upright round reeds as in art deco, or plain as in a modern hotel." } },
    top: { type: "choice", label: { de: "Ablage", en: "Ledge" }, options: ["wood", "marble"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, marble: { de: "Marmor", en: "Marble" } },
      describe: { de: "Werkstoff der Ablage und der Arbeitsplatte: Holz oder geschliffener Stein wie Marmor; die Farbe kommt aus „Platte“.", en: "Material of the ledge and the work top: wood or polished stone such as marble; the colour comes from \"Top\"." } },
    bell: { type: "boolean", label: { de: "Tischglocke", en: "Service bell" }, default: true,
      describe: { de: "An: eine Tischglocke aus Messing auf einem schwarzen Fuß rechts auf der Ablage. Aus: keine.", en: "On: a brass service bell on a black base on the right of the ledge. Off: none." } },
    colour: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a3320",
      describe: { de: "Farbe des Holzes von Front, Seiten und Schubladen: #5a3320 Mahagoni, #7a5232 Eiche, #c8a878 helle Buche.", en: "Colour of the wood of the front, sides and drawers: #5a3320 mahogany, #7a5232 oak, #c8a878 light beech." } },
    topColour: { type: "color", label: { de: "Platte", en: "Top" }, default: "#3e2416",
      describe: { de: "Farbe von Ablage und Arbeitsplatte: #3e2416 dunkles Holz, #e4ded2 weißer Marmor, #2e3a34 grüner Marmor.", en: "Colour of the ledge and the work top: #3e2416 dark wood, #e4ded2 white marble, #2e3a34 green marble." } },
  },
  presets: {
    "grand-hotel": { label: { de: "Grandhotel", en: "Grand hotel" }, values: { length: 3.6, height: 1.12, front: "panels", top: "marble", bell: true, colour: "#5a3320", topColour: "#e4ded2" } },
    "art-deco": { label: { de: "Art déco", en: "Art deco" }, values: { length: 2.4, front: "fluted", top: "marble", bell: true, colour: "#2a2420", topColour: "#2e3a34" } },
    "guest-house": { label: { de: "Pension", en: "Guest house" }, values: { length: 1.3, height: 1.05, depth: 0.65, front: "plain", top: "wood", bell: true, colour: "#c8a878", topColour: "#a07a50" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the wood of the body, the ledge and work top, black paint and brass
    const holz = material("wood", p.colour, 1, 450, { grain: "part" });
    const platte = p.top === "marble" ? material("stone", p.topColour, 2, 2700) : material("wood", p.topColour, 1, 650, { grain: "part" });
    const schwarz = material("paint", "#1e1b18", 1, 700), messing = material("metal", "#c89a3c", 1, 8500);
    const t = new Parts();
    const L = p.length, H = p.height, D = p.depth, tt = 0.04, sockel = 0.1, ew = 0.03;
    // z: the ledge reaches 6 cm over the front; the ledge is 0.32 m deep, the work top fills the rest to the back
    const zl0 = D / 2, zf = zl0 - 0.06, zl = zl0 - 0.32, zb = -D / 2, yt = H - tt, wh = p.workHeight, wt = 0.03;
    const top = (g: ReturnType<typeof rounded>) => (p.top === "wood" ? grained(g, "x") : g);
    t.add(platte, top(rounded(L + 0.04, tt, zl0 - zl, 0.012, 0, H - tt / 2, (zl0 + zl) / 2)));
    t.add(platte, top(rounded(L - 2 * ew, wt, zl - zb, 0.006, 0, wh - wt / 2, (zl + zb) / 2)));
    // Black plinth, set back 4 cm under the front and 2 cm at the back
    t.add(schwarz, new BoxGeometry(L - 0.05, sockel, zf - 0.04 - (zb + 0.02)).translate(0, sockel / 2, (zf - 0.04 + zb + 0.02) / 2));
    // End panels stepped: tall under the ledge, low under the work top
    for (const s of [-1, 1]) {
      const x = s * (L / 2 - ew / 2);
      t.add(holz, grained(new BoxGeometry(ew, yt, zf - zl).translate(x, yt / 2, (zf + zl) / 2), "y"));
      t.add(holz, grained(new BoxGeometry(ew, wh - wt, zl - zb).translate(x, (wh - wt) / 2, (zl + zb) / 2), "y"));
    }
    // The upstand between work top and ledge, the back of the front, and a bottom shelf for the staff
    const Li = L - 2 * ew, fh = yt - sockel;
    t.add(holz, grained(new BoxGeometry(Li, yt - wh, 0.02).translate(0, (yt + wh) / 2, zl + 0.01), "x"));
    t.add(holz, grained(new BoxGeometry(Li, fh, 0.02).translate(0, sockel + fh / 2, zf - 0.03), "x"));
    t.add(holz, grained(new BoxGeometry(Li, 0.02, zf - 0.04 - zb).translate(0, sockel + 0.01, (zf - 0.04 + zb) / 2), "x"));
    // A block of three drawers under the right end of the work top, fronts towards the staff with brass knobs
    const pw = 0.42, px = Li / 2 - pw / 2, ph = wh - wt - sockel - 0.02, py0 = sockel + 0.02, pd = zl - zb - 0.04;
    t.add(holz, grained(new BoxGeometry(0.02, ph, pd).translate(px - pw / 2 + 0.01, py0 + ph / 2, zb + 0.02 + pd / 2), "y"));
    for (let i = 0; i < 3; i++) {
      const dh = ph / 3, y = py0 + (i + 0.5) * dh;
      t.add(holz, grained(rounded(pw - 0.03, dh - 0.008, 0.02, 0.004, px + 0.005, y, zb + 0.01), "x"));
      t.add(messing, new SphereGeometry(0.014, 10, 6).translate(px + 0.005, y, zb - 0.008));
    }
    // The facing towards the guests, in front of z = zf - 0.02
    const zr = zf - 0.02;
    if (p.front === "panels") {
      // Stiles every 0.6 m or so, a top and a bottom rail, and a raised panel in every bay
      const n = Math.max(1, Math.round(Li / 0.6)), bw = Li / n, sw = 0.07, rt = 0.09, rb = 0.12;
      for (let i = 0; i <= n; i++) {
        const x = Math.max(-Li / 2 + sw / 2, Math.min(Li / 2 - sw / 2, -Li / 2 + i * bw));
        t.add(holz, grained(new BoxGeometry(sw, fh, 0.022).translate(x, sockel + fh / 2, zr + 0.011), "y"));
      }
      t.add(holz, grained(new BoxGeometry(Li, rt, 0.022).translate(0, yt - rt / 2, zr + 0.011), "x"));
      t.add(holz, grained(new BoxGeometry(Li, rb, 0.022).translate(0, sockel + rb / 2, zr + 0.011), "x"));
      const ph2 = fh - rt - rb - 0.04;
      for (let i = 0; i < n; i++) t.add(holz, grained(rounded(bw - sw - 0.04, ph2, 0.024, 0.008, -Li / 2 + (i + 0.5) * bw, sockel + rb + 0.02 + ph2 / 2, zr + 0.012), "y"));
    } else if (p.front === "fluted") {
      // Close-set upright reeds 4 cm thick between a top band and a bottom band
      const rt = 0.06, rb = 0.08, k = Math.max(6, Math.round(Li / 0.045)), b = Li / k, rh = fh - rt - rb;
      for (let i = 0; i < k; i++) t.add(holz, grained(new CylinderGeometry(b * 0.48, b * 0.48, rh, 8, 1, true).translate(-Li / 2 + (i + 0.5) * b, sockel + rb + rh / 2, zr + b * 0.48), "y"));
      t.add(holz, grained(new BoxGeometry(Li, rt, 0.05).translate(0, yt - rt / 2, zr + 0.025), "x"));
      t.add(holz, grained(new BoxGeometry(Li, rb, 0.05).translate(0, sockel + rb / 2, zr + 0.025), "x"));
    } else {
      t.add(holz, grained(new BoxGeometry(Li, fh, 0.012).translate(0, sockel + fh / 2, zr + 0.006), "x"));
    }
    // Brass rail along the front just under the ledge, carried at both ends and every 0.8 m
    const yr = yt - 0.035, zrail = zl0 - 0.015, lr = L - 0.04;
    t.add(messing, new CylinderGeometry(0.012, 0.012, lr, 12).rotateZ(Math.PI / 2).translate(0, yr, zrail));
    const m = Math.max(1, Math.round(lr / 0.8));
    for (let i = 0; i <= m; i++) {
      const x = (-0.5 + i / m) * (lr - 0.1);
      t.add(messing, new BoxGeometry(0.012, 0.035, 0.03).translate(x, yt - 0.0175, zrail - 0.005));
    }
    // Service bell on the right of the ledge: a black base, a brass dome and a plunger with a knob
    if (p.bell) {
      const bx = L / 2 - 0.35, bz = (zl0 + zl) / 2 + 0.03;
      t.add(schwarz, turned([[0.001, 0], [0.05, 0], [0.05, 0.012], [0.044, 0.018], [0.001, 0.018]], 20, bx, H, bz));
      t.add(messing, turned([[0.044, 0], [0.044, 0.006], [0.04, 0.022], [0.028, 0.036], [0.012, 0.042], [0.001, 0.043]], 20, bx, H + 0.018, bz));
      t.add(messing, new CylinderGeometry(0.0025, 0.0025, 0.016, 6).translate(bx, H + 0.068, bz));
      t.add(messing, new SphereGeometry(0.007, 10, 6).translate(bx, H + 0.078, bz));
    }
    return t.group();
  },
});
