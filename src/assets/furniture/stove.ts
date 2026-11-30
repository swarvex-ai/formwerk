import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const stove = defineAsset({
  id: "stove", category: "furniture",
  title: { de: "Küchenherd", en: "Kitchen stove" },
  description: {
    de: "Ein Küchenherd für Holz und Kohle, für Bauernküchen, Hütten und Gasthäuser: ein emaillierter Korpus mit gusseiserner Herdplatte und runden Kochringen, links die Feuertür über der Aschentür, rechts der Backofen mit einer Klappe, die nach vorn aufgeht, dazu ein Ofenrohr hinten.",
    en: "A wood and coal kitchen stove for farmhouse kitchens, cabins and inns: an enamelled body with a cast-iron hob and round cooking rings, the fire door over the ash door on the left, the oven on the right with a door that drops open to the front, and a stovepipe at the back.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 1.2, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Breite von links nach rechts: 0,6 m ein kleiner Herd für eine Hütte, 0,9 m ein üblicher Küchenherd, 1,2 m ein großer Herd für ein Gasthaus.", en: "Width from left to right: 0.6 m a small cabin stove, 0.9 m a usual kitchen stove, 1.2 m a large stove for an inn." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.72, max: 0.92, step: 0.01, default: 0.82, unit: "m",
      describe: { de: "Höhe bis zur Herdplatte: 0,75 m niedrig, 0,82 m üblich, 0,9 m wie eine heutige Arbeitsplatte.", en: "Height to the hob: 0.75 m low, 0.82 m usual, 0.9 m like a modern worktop." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.5, max: 0.75, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten ohne Stange: 0,5 m flach, 0,6 m üblich, 0,75 m ein tiefer Herd.", en: "Depth from front to back without the rail: 0.5 m shallow, 0.6 m usual, 0.75 m a deep stove." } },
    rings: { type: "integer", label: { de: "Kochringe", en: "Cooking rings" }, min: 1, max: 4, default: 2,
      describe: { de: "Zahl der runden Kochstellen in der Herdplatte: 1 auf einem kleinen Herd, 2 üblich, 4 in zwei Reihen auf einem großen Herd.", en: "Number of round cooking places in the hob: 1 on a small stove, 2 usual, 4 in two rows on a large stove." } },
    base: { type: "choice", label: { de: "Unterbau", en: "Base" }, options: ["legs", "plinth"], labels: { legs: { de: "Füße", en: "Legs" }, plinth: { de: "Sockel", en: "Plinth" } }, default: "legs",
      describe: { de: "Vier gedrehte Gussfüße, unter denen man den Boden sieht, oder ein geschlossener Sockel, der etwas zurückspringt.", en: "Four turned cast legs that show the floor beneath, or a closed plinth set back a little." } },
    pipe: { type: "number", label: { de: "Ofenrohr", en: "Stovepipe" }, min: 0, max: 1.5, step: 0.05, default: 0.9, unit: "m",
      describe: { de: "Höhe des Ofenrohrs über der Herdplatte, hinten links über dem Feuer: 0 für keins, 0,9 m bis zum Kamin in der Wand, 1,5 m bis unter eine hohe Decke.", en: "Height of the stovepipe above the hob, at the back left over the fire: 0 for none, 0.9 m up to a chimney in the wall, 1.5 m up to a high ceiling." } },
    rail: { type: "boolean", label: { de: "Stange", en: "Rail" }, default: true,
      describe: { de: "Eine Stange vor der Herdkante zum Aufhängen von Tüchern.", en: "A rail in front of the hob edge to hang cloths on." } },
    colour: { type: "color", label: { de: "Email", en: "Enamel" }, default: "#e4dac2",
      describe: { de: "Farbe des Emails an Korpus und Ofentür: Elfenbein #e4dac2, Grün #5f7a5a, Ochsenblutrot #8c2f28, Schwarz #2a2826.", en: "Colour of the enamel on the body and the oven door: ivory #e4dac2, green #5f7a5a, oxblood red #8c2f28, black #2a2826." } },
  },
  presets: {
    farmhouse: { label: { de: "Bauernküche", en: "Farmhouse" }, values: { base: "legs", rings: 2, pipe: 0.9, colour: "#e4dac2" } },
    range: { label: { de: "Großer Herd", en: "Range" }, values: { width: 1.15, depth: 0.7, rings: 4, base: "plinth", pipe: 1.2, colour: "#8c2f28" } },
    cabin: { label: { de: "Hüttenherd", en: "Cabin stove" }, values: { width: 0.62, height: 0.76, depth: 0.52, rings: 1, rail: false, colour: "#5f7a5a" } },
  },
  rig: {
    ovenDoor: { label: { de: "Ofentür", en: "Oven door" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 90 },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    const email = material("metal", p.colour), guss = material("iron", "#2c2a27", 1, undefined, { rust: 0 });
    const t = new Parts();
    const W = p.width, H = p.height, D = p.depth;
    const topT = 0.03, B = p.base === "legs" ? 0.13 : 0.1, top = H - topT, zf = D / 2;

    // Base: four turned cast legs at the corners, or a plinth set back as a toe kick
    if (p.base === "legs") {
      for (const sx of [-1, 1]) for (const sz of [-1, 1])
        t.add(guss, turned([[0.022, 0], [0.026, 0.008], [0.018, 0.03], [0.015, 0.07], [0.02, 0.1], [0.03, 0.12], [0.032, B], [0, B]], 12, sx * (W / 2 - 0.05), 0, sz * (D / 2 - 0.05)));
    } else {
      t.add(guss, rounded(W - 0.04, B, D - 0.06, 0.004, 0, B / 2, -0.01));
    }

    // Body: one enamelled box from the base to under the hob
    t.add(email, rounded(W, top - B, D, 0.012, 0, (B + top) / 2, 0, 3));
    // Hob: a cast plate overhanging 15 mm at the front and sides
    t.add(guss, rounded(W + 0.03, topT, D + 0.015, 0.006, 0, top + topT / 2, 0.0075));

    // Cooking rings: round lids sunk into the hob over the fire side, each in a raised rim, with two raised concentric rings and a lifting bar
    const cols = p.rings === 4 ? 2 : p.rings, rows = p.rings === 4 ? 2 : 1;
    // They keep clear of the stovepipe collar at the back: their zone runs from in front of the collar to 30 mm before the front edge
    const xs = -W / 2 + 0.03, span = W * (p.rings === 1 ? 0.5 : 0.62), zA = -D / 2 + 0.17, L = D - 0.2;
    const rr = Math.min(0.11, (span / cols) / 2 - 0.015, L / rows / 2 - 0.015);
    for (let c = 0; c < cols; c++) for (let rw = 0; rw < rows; rw++) {
      const x = xs + (span / cols) * (c + 0.5), z = zA + (L / rows) * (rw + 0.5);
      t.add(guss, turned([[rr + 0.008, H - 0.001], [rr + 0.008, H + 0.004], [rr + 0.004, H + 0.007], [rr, H + 0.004], [0.68 * rr, H + 0.004], [0.66 * rr, H + 0.009], [0.62 * rr, H + 0.009], [0.6 * rr, H + 0.004],
        [0.36 * rr, H + 0.004], [0.34 * rr, H + 0.009], [0.3 * rr, H + 0.009], [0.28 * rr, H + 0.004], [0, H + 0.004]], 28, x, 0, z));
      t.add(guss, rounded(0.024, 0.008, 0.01, 0.002, x, H + 0.008, z + 0.47 * rr));
    }

    // Front: the fire column on the left (fire door over the ash door), the oven on the right
    const xd = -W / 2 + 0.36 * W, pad = 0.03, face = zf + 0.003;
    const fireW = xd - (-W / 2) - 2 * pad, fx = (-W / 2 + xd) / 2;
    const fireH = 0.3 * (top - B), fy = top - pad - fireH / 2;
    t.add(guss, rounded(fireW, fireH, 0.012, 0.004, fx, fy, face + 0.006));
    // Draft slide on the fire door: four slots behind a turned knob
    for (let i = 0; i < 4; i++) t.add(guss, rounded(0.008, 0.05, 0.006, 0.002, fx - 0.03 + i * 0.02, fy + 0.01, face + 0.013));
    t.add(guss, turned([[0.006, 0], [0.005, 0.015], [0.012, 0.02], [0.01, 0.032], [0, 0.034]], 10).rotateX(Math.PI / 2).translate(fx + 0.6 * fireW / 2, fy - 0.03, face + 0.012));
    const ashH = 0.16 * (top - B), ay = B + pad + ashH / 2;
    t.add(guss, rounded(fireW, ashH, 0.012, 0.004, fx, ay, face + 0.006));
    t.add(guss, rounded(0.08, 0.014, 0.02, 0.004, fx, ay, face + 0.02));

    // Oven door: hinged at its bottom edge on the body face, drops open to the front; enamel with a cast handle bar
    const ovW = W / 2 - xd - 2 * pad, ox = (xd + W / 2) / 2;
    const ovH = 0.62 * (top - B), oy0 = top - pad - ovH;
    const door = t.moving("ovenDoor", ox, oy0, face);
    door.add(email, rounded(ovW, ovH, 0.025, 0.008, ox, oy0 + ovH / 2, face + 0.0125, 3));
    door.add(guss, rounded(ovW * 0.7, 0.018, 0.018, 0.006, ox, oy0 + ovH - 0.045, face + 0.055));
    for (const s of [-1, 1]) door.add(guss, rounded(0.016, 0.016, 0.034, 0.003, ox + s * ovW * 0.3, oy0 + ovH - 0.045, face + 0.034));
    // A round thermometer dial in the middle of the door
    door.add(guss, turned([[0.035, 0], [0.035, 0.006], [0.03, 0.008], [0, 0.008]], 24).rotateX(Math.PI / 2).translate(ox, oy0 + ovH * 0.55, face + 0.024));
    // Drawer front under the oven, for wood and pans
    t.add(guss, rounded(ovW, ashH, 0.012, 0.004, ox, ay, face + 0.006));
    t.add(guss, rounded(0.1, 0.014, 0.02, 0.004, ox, ay, face + 0.02));

    // Towel rail in front of the hob edge, above the top of the oven door so the door swings under it, on two brackets
    if (p.rail) {
      const ry = top - 0.012, rz = zf + 0.07;
      t.add(guss, turned([[0, 0], [0.009, 0], [0.009, W - 0.06], [0, W - 0.06]], 12).rotateZ(-Math.PI / 2).translate(-W / 2 + 0.03, ry, rz));
      for (const s of [-1, 1]) t.add(guss, rounded(0.014, 0.014, 0.075, 0.003, s * (W / 2 - 0.05), ry, zf + 0.035));
    }

    // Stovepipe at the back over the fire side: a collar on the hob, the pipe, and a damper handle
    if (p.pipe > 0) {
      const px = xs + 0.12, pz = -D / 2 + 0.09, pr = 0.06;
      t.add(guss, turned([[pr + 0.018, 0], [pr + 0.018, 0.02], [pr + 0.004, 0.035], [pr, 0.035], [pr, p.pipe], [0, p.pipe]], 24, px, H, pz));
      if (p.pipe > 0.25) t.add(guss, rounded(0.012, 0.012, 0.08, 0.003, px, H + 0.22, pz + pr + 0.03));
    }
    return t.group();
  },
});
