import { CylinderGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const medicineCabinet = defineAsset({
  id: "medicine-cabinet", category: "furniture",
  title: { de: "Arzneischrank", en: "Medicine cabinet" },
  description: {
    de: "Ein stehender Arzneischrank für Arztpraxen, Kliniken und Apotheken: ein Korpus aus weiß lackiertem Stahlblech auf vier Rohrbeinen oder aus Holz auf einem Sockel, mit Einlegeböden und einer Tür mit Glasscheibe, die sich an der linken Kante öffnet (bewegliches Teil „door“); auf den Böden stehen wahlweise braune Arzneiflaschen.",
    en: "A standing medicine cabinet for doctors' surgeries, clinics and pharmacies: a carcass of white enamelled sheet steel on four tube legs or of wood on a plinth, with shelves and a glazed door that opens on its left edge (movable part \"door\"); brown medicine bottles stand on the shelves if you like.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.45, max: 0.9, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite von links nach rechts: 0,45 m ein schmaler Schrank, 0,6 m üblich, 0,9 m breit.", en: "Width from left to right: 0.45 m a narrow cabinet, 0.6 m usual, 0.9 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.2, max: 1.9, step: 0.01, default: 1.7, unit: "m",
      describe: { de: "Höhe insgesamt mit Beinen oder Sockel: 1,2 m halbhoch, 1,7 m üblich, 1,9 m hoch.", en: "Overall height with legs or plinth: 1.2 m half height, 1.7 m usual, 1.9 m tall." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.3, max: 0.5, step: 0.01, default: 0.38, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten: 0,3 m flach, 0,38 m üblich, 0,5 m tief.", en: "Depth from front to back: 0.3 m shallow, 0.38 m usual, 0.5 m deep." } },
    shelves: { type: "integer", label: { de: "Einlegeböden", en: "Shelves" }, min: 2, max: 5, default: 4,
      describe: { de: "Zahl der Einlegeböden über dem Schrankboden: 2 für hohe Flaschen, 4 üblich, 5 für kleine Fläschchen.", en: "Number of shelves above the cabinet floor: 2 for tall bottles, 4 usual, 5 for small vials." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["steel", "wood"], default: "steel",
      labels: { steel: { de: "Stahlblech", en: "sheet steel" }, wood: { de: "Holz", en: "wood" } },
      describe: { de: "Stahlblech: dünne lackierte Wände auf vier runden Beinen, wie in einer Klinik; Holz: dickere Wände auf einem Sockel mit überstehender Deckplatte, wie in einer alten Apotheke.", en: "Sheet steel: thin painted walls on four round legs, as in a clinic; wood: thicker walls on a plinth with an overhanging top, as in an old pharmacy." } },
    glass: { type: "boolean", label: { de: "Glastür", en: "Glazed door" }, default: true,
      describe: { de: "An: die Tür hat eine Glasscheibe im Rahmen. Aus: eine geschlossene Tür aus dem Material des Korpus.", en: "On: the door has a glass pane in its frame. Off: a solid door of the carcass material." } },
    bottles: { type: "boolean", label: { de: "Flaschen", en: "Bottles" }, default: true,
      describe: { de: "An: braune Arzneiflaschen verschiedener Größe stehen auf dem Boden und den Einlegeböden. Aus: leere Böden.", en: "On: brown medicine bottles of different sizes stand on the floor and the shelves. Off: empty shelves." } },
    color: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#e8e6e0",
      describe: { de: "Farbe des Korpus: Weiß #e8e6e0 oder Hellgrau #c4c8c8 beim Stahlblech, Eiche #9b7653 oder Nussbaum #5e3f28 beim Holz.", en: "Colour of the carcass: white #e8e6e0 or light grey #c4c8c8 for sheet steel, oak #9b7653 or walnut #5e3f28 for wood." } },
  },
  presets: {
    clinic: { label: { de: "Klinik", en: "Clinic" }, values: { style: "steel", glass: true, bottles: true, color: "#e8e6e0" } },
    apothecary: { label: { de: "Alte Apotheke", en: "Old pharmacy" }, values: { style: "wood", glass: true, bottles: true, width: 0.8, height: 1.9, shelves: 5, color: "#5e3f28" } },
    "supply-locker": { label: { de: "Vorratsschrank", en: "Supply locker" }, values: { style: "steel", glass: false, bottles: false, height: 1.2, shelves: 2, color: "#c4c8c8" } },
  },
  rig: { door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 110 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 18000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: the carcass, the bottles, and the door with its frame and its pane
    const holz = p.style === "wood", korpus = holz ? material("wood", p.color, 1, 700, { grain: "part" }) : material("paint", p.color, 1, 1200);
    const glas = material("plastic", "#a9c6d6"), braun = material("plastic", "#6a3a18", 1, 600), t = new Parts();
    const W = p.width, H = p.height, D = p.depth, s = holz ? 0.02 : 0.012, b = holz ? 0.08 : 0.14, backT = 0.008;
    const topT = holz ? 0.025 : s, top = H - topT;
    if (holz) {
      // A plinth set back under the carcass and a top that overhangs the sides and the door
      t.add(korpus, grained(rounded(W - 0.03, b, D - 0.04, 0.003, 0, b / 2, -0.01, 2), "x"));
      t.add(korpus, grained(rounded(W + 0.03, topT, D + 0.05, 0.004, 0, top + topT / 2, 0.02, 2), "x"));
    } else {
      // Four round legs under the corners, each with a wider foot at the floor
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        t.add(korpus, new CylinderGeometry(0.014, 0.014, b, 12).translate(sx * (W / 2 - 0.035), b / 2, sz * (D / 2 - 0.035)));
        t.add(korpus, new CylinderGeometry(0.02, 0.022, 0.02, 12).translate(sx * (W / 2 - 0.035), 0.01, sz * (D / 2 - 0.035)));
      }
      t.add(korpus, rounded(W, topT, D, 0.003, 0, top + topT / 2, 0, 2));
    }
    // Carcass: two sides, the floor, the back between the sides and the shelves resting on them
    for (const sx of [-1, 1]) t.add(korpus, rounded(s, top - b, D, 0.002, sx * (W / 2 - s / 2), (b + top) / 2, 0, 2));
    t.add(korpus, grained(rounded(W - 2 * s, s, D - backT, 0.002, 0, b + s / 2, backT / 2, 2), "x"));
    t.add(korpus, grained(rounded(W - 2 * s, top - b, backT, 0.002, 0, (b + top) / 2, -D / 2 + backT / 2, 2), "x"));
    const y0 = b + s, gap = (top - y0) / (p.shelves + 1), bt = holz ? 0.018 : 0.01;
    for (let k = 1; k <= p.shelves; k++) t.add(korpus, grained(rounded(W - 2 * s, bt, D - backT - 0.02, 0.002, 0, y0 + k * gap - bt / 2, backT / 2 - 0.01, 2), "x"));
    if (p.bottles) {
      // Bottles on the floor and every shelf from their own random stream: a body, a shoulder, a neck and a cap
      const r = rng(seed + 1), x1 = W / 2 - s - 0.01;
      for (let k = 0; k <= p.shelves; k++) {
        const yb = y0 + k * gap, frei = gap - 0.03;
        let x = -x1;
        for (;;) {
          const rb = 0.018 + r() * 0.014, h = Math.min(0.2, frei * (0.5 + r() * 0.35)), z = (r() - 0.5) * (D - 0.16);
          if (x + 2 * rb > x1) break;
          if (r() > 0.22) {
            const rn = rb * 0.45;
            t.add(braun, turned([[rb * 0.92, 0], [rb, 0.006], [rb, h * 0.68], [rb * 0.6, h * 0.8], [rn, h * 0.84], [rn, h * 0.9], [rn * 1.25, h * 0.9], [rn * 1.25, h], [0.0001, h]], 8, x + rb, yb, z));
          }
          x += 2 * rb + 0.008 + r() * 0.02;
        }
      }
    }
    // The door lies over the front of the carcass with 3 mm reveals and swings on its left edge
    const rv = 0.003, dT = 0.022, doorW = W - 2 * rv, y1 = holz ? top - rv : H - rv, doorH = y1 - b - rv, doorY = b + rv + doorH / 2;
    const doorZ = D / 2 + 0.0005 + dT / 2, xl = -W / 2 + rv, cx = xl + doorW / 2, fw = holz ? 0.06 : 0.045;
    const tuer = t.moving("door", xl, doorY, doorZ);
    for (const sx of [-1, 1]) tuer.add(korpus, rounded(fw, doorH, dT, 0.003, cx + sx * (doorW - fw) / 2, doorY, doorZ, 2));
    for (const sy of [-1, 1]) tuer.add(korpus, grained(rounded(doorW - 2 * fw + 0.002, fw, dT * 0.9, 0.003, cx, doorY + sy * (doorH - fw) / 2, doorZ, 2), "x"));
    // The pane or a solid panel sits 6 mm into the frame
    const pw = doorW - 2 * fw + 0.012, ph = doorH - 2 * fw + 0.012;
    if (p.glass) tuer.add(glas, rounded(pw, ph, 0.005, 0.001, cx, doorY, doorZ, 1));
    else tuer.add(korpus, rounded(pw, ph, 0.012, 0.001, cx, doorY, doorZ - 0.002, 1));
    // A short bar handle on the right stile, standing off the door on two posts
    const hx = xl + doorW - fw / 2, face = doorZ + dT / 2, hy = Math.min(doorY, 1.1);
    tuer.add(korpus, rounded(0.016, 0.12, 0.014, 0.003, hx, hy, face + 0.026, 2));
    for (const sy of [-1, 1]) tuer.add(korpus, rounded(0.012, 0.016, 0.022, 0.002, hx, hy + sy * 0.045, face + 0.01, 2));
    return t.group();
  },
});
