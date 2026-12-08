import { CylinderGeometry, ExtrudeGeometry, Shape } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";

// Topping colours by kind; "cheese" has none
const BELAG: Record<string, string> = { pepperoni: "#a3382c", olive: "#2e2a24", basil: "#3f7a34" };

export const pizzaBox = defineAsset({
  id: "pizza-box", category: "props",
  title: { de: "Pizzakarton", en: "Pizza box" },
  description: {
    de: "Ein flacher Pizzakarton aus Wellpappe mit Griffmulde vorn; der Deckel klappt hinten auf (bewegliches Teil „lid“), seine Lasche steckt vorn in der Wand. Darin eine Pizza in acht Stücken, mit Salami, Oliven oder Basilikum, von der schon Stücke fehlen dürfen; einzeln oder bis zu fünf gestapelt. Für Pizzerien, Lieferdienste, Küchen, Wohnzimmer und Partys.",
    en: "A flat corrugated pizza box with a finger notch at the front; the lid opens at the back (movable part \"lid\"), its flap tucks into the front wall. Inside a pizza in eight slices, with pepperoni, olives or basil, some slices maybe already gone; single or in a stack of up to five. For pizzerias, delivery, kitchens, living rooms and parties.",
  },
  params: {
    size: { type: "number", label: { de: "Größe", en: "Size" }, min: 0.24, max: 0.5, step: 0.01, default: 0.33, unit: "m",
      describe: { de: "Seitenlänge des quadratischen Kartons: 0,26 m für eine kleine Pizza, 0,33 m für eine normale, 0,46 m für eine Familienpizza.", en: "Side of the square box: 0.26 m for a small pizza, 0.33 m for a regular one, 0.46 m for a family pizza." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.03, max: 0.07, step: 0.005, default: 0.04, unit: "m",
      describe: { de: "Höhe des geschlossenen Kartons: 0,04 m für eine dünne Pizza, 0,06 m für eine dicke Pfannenpizza.", en: "Height of the closed box: 0.04 m for a thin pizza, 0.06 m for a thick pan pizza." } },
    count: { type: "integer", label: { de: "Anzahl", en: "Count" }, min: 1, max: 5, default: 1,
      describe: { de: "Kartons im Stapel, nur der oberste geht auf: 1 auf dem Tisch, 3 bis 5 bei der Abholung oder auf dem Fahrrad des Boten.", en: "Boxes in the stack, only the top one opens: 1 on the table, 3 to 5 at the pick-up counter or on the courier's bike." } },
    slices: { type: "integer", label: { de: "Stücke", en: "Slices" }, min: 0, max: 8, default: 8,
      describe: { de: "Pizzastücke, die noch im obersten Karton liegen: 8 eine ganze Pizza, 3 nach dem Essen, 0 ein leerer Karton.", en: "Slices still lying in the top box: 8 a whole pizza, 3 after dinner, 0 an empty box." } },
    topping: { type: "choice", label: { de: "Belag", en: "Topping" }, options: ["cheese", "pepperoni", "olive", "basil"], labels: { cheese: { de: "Nur Käse", en: "Just cheese" }, pepperoni: { de: "Salami", en: "Pepperoni" }, olive: { de: "Oliven", en: "Olives" }, basil: { de: "Basilikum", en: "Basil" } }, default: "pepperoni",
      describe: { de: "Was auf dem Käse liegt: nichts, runde Salamischeiben, schwarze Olivenscheiben oder Basilikumblätter wie bei einer Margherita.", en: "What lies on the cheese: nothing, round pepperoni slices, black olive slices or basil leaves as on a margherita." } },
    card: { type: "color", label: { de: "Pappe", en: "Cardboard" }, default: "#b8915f",
      describe: { de: "Farbe der Pappe: braune Wellpappe #b8915f, weiß gestrichen #e8e2d4.", en: "Colour of the cardboard: brown corrugated #b8915f, white coated #e8e2d4." } },
  },
  presets: {
    delivery: { label: { de: "Lieferung", en: "Delivery" }, values: { topping: "pepperoni" } },
    "pick-up-stack": { label: { de: "Abholstapel", en: "Pick-up stack" }, values: { count: 4, size: 0.36, card: "#e8e2d4" } },
    leftovers: { label: { de: "Reste", en: "Leftovers" }, values: { slices: 3, topping: "olive" } },
    "family-margherita": { label: { de: "Familien-Margherita", en: "Family margherita" }, values: { size: 0.46, height: 0.045, topping: "basil" } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 105 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 6000, drawCalls: 5 },
  build(p, seed) {
    const r = rng(seed), belagZufall = rng(seed + 1);
    const pappe = material("paint", p.card, 1, 250), kruste = material("paint", "#d39a58", 1, 900), kaese = material("paint", "#efcf78", 1, 900);
    const belag = BELAG[p.topping] ? material("paint", BELAG[p.topping], 1, 900) : null;
    const w = p.size, h = p.height, c = 0.004, t = new Parts();

    // One box at (x, y, z): a bottom, four walls with a finger notch in the front one, and a lid with a front flap
    // and two side flaps that tuck inside the walls; `lid` takes the lid parts (the moving part of the top box)
    const karton = (x: number, y: number, z: number, lid: Parts) => {
      const wh = h - 2 * c, kerbe = Math.min(0.06, 0.18 * w), tief = Math.min(0.012, 0.35 * wh);
      t.box(pappe, w, c, w, x, y + c / 2, z);
      t.box(pappe, w, wh, c, x, y + c + wh / 2, z - w / 2 + c / 2);
      for (const s of [-1, 1]) {
        t.box(pappe, c, wh, w - 2 * c, x + s * (w / 2 - c / 2), y + c + wh / 2, z);
        const seite = (w - kerbe) / 2;
        t.box(pappe, seite, wh, c, x + s * (kerbe / 2 + seite / 2), y + c + wh / 2, z + w / 2 - c / 2);
      }
      t.box(pappe, kerbe, wh - tief, c, x, y + c + (wh - tief) / 2, z + w / 2 - c / 2);
      const fh = 0.7 * wh;
      lid.box(pappe, w, c, w, x, y + h - c / 2, z);
      lid.box(pappe, w - 4 * c, fh, c, x, y + h - c - fh / 2, z + w / 2 - 1.5 * c);
      for (const s of [-1, 1]) lid.box(pappe, c, fh, 0.6 * w, x + s * (w / 2 - 1.5 * c), y + h - c - fh / 2, z + 0.15 * w);
    };

    // Lower boxes sit a little off one another; the top box is square on the origin so its lid hinges on the back edge
    let y = 0;
    for (let i = 0; i < p.count - 1; i++) {
      karton((r() * 2 - 1) * 0.015, y, (r() * 2 - 1) * 0.015, t);
      y += h;
    }
    karton(0, y, 0, t.moving("lid", 0, y + h, -w / 2));

    // The pizza: eight slices of dough with a raised crust and a cheese top; the gone slices are at the front
    const R = w / 2 - 3.5 * c, rand = Math.min(0.02, 0.08 * R), boden = Math.min(0.008, 0.3 * (h - 2 * c)), schicht = 0.0025;
    const fuge = 0.004 / R, start = Math.PI / 2 + Math.PI / 8;
    const sektor = (r0: number, r1: number, a0: number, a1: number) => {
      const s = new Shape(), n = 6;
      if (r0 > 0) s.moveTo(r0 * Math.cos(a0), r0 * Math.sin(a0)); else s.moveTo(0, 0);
      for (let k = 0; k <= n; k++) { const a = a0 + ((a1 - a0) * k) / n; s.lineTo(r1 * Math.cos(a), r1 * Math.sin(a)); }
      if (r0 > 0) for (let k = n; k >= 0; k--) { const a = a0 + ((a1 - a0) * k) / n; s.lineTo(r0 * Math.cos(a), r0 * Math.sin(a)); }
      return s;
    };
    // Lying flat: the shape's x stays x, its y goes to +z
    const flach = (s: Shape, dick: number, y0: number, fase = 0) =>
      new ExtrudeGeometry(s, { depth: dick - 2 * fase, bevelEnabled: fase > 0, bevelSize: fase, bevelThickness: fase, bevelSegments: 2, curveSegments: 1 })
        .rotateX(Math.PI / 2).translate(0, y0 + dick - fase, 0);
    // Topping spots per slice (radius as a share of R, angle as a share of the slice), jittered for all eight slices
    // first, so taking slices away does not move the rest
    const plaetze = [[0.3, 0.5], [0.56, 0.27], [0.6, 0.73], [0.84, 0.5]];
    const lagen = Array.from({ length: 8 }, () => plaetze.map(([u, v]) => [u + 0.05 * (belagZufall() * 2 - 1), v + 0.08 * (belagZufall() * 2 - 1), belagZufall()]));
    const y0 = y + c;
    for (let k = 0; k < p.slices; k++) {
      const a0 = start + (k * Math.PI) / 4 + fuge / 2, a1 = start + ((k + 1) * Math.PI) / 4 - fuge / 2;
      t.add(kruste, flach(sektor(0, R - rand / 2, a0, a1), boden, y0));
      t.add(kruste, flach(sektor(R - rand, R, a0, a1), boden + 0.006, y0, 0.0025));
      t.add(kaese, flach(sektor(0.004, R - rand, a0 + 0.004 / R, a1 - 0.004 / R), schicht, y0 + boden));
      if (!belag) continue;
      for (const [u, v, dreh] of lagen[k]) {
        const rr = u * (R - rand), a = a0 + v * (a1 - a0);
        const px = rr * Math.cos(a), pz = rr * Math.sin(a), oben = y0 + boden + schicht;
        if (p.topping === "basil") {
          const blatt = new Shape(), L = Math.min(0.032, 0.14 * R), B = 0.45 * L;
          blatt.moveTo(-L / 2, 0);
          blatt.quadraticCurveTo(0, B, L / 2, 0);
          blatt.quadraticCurveTo(0, -B, -L / 2, 0);
          t.add(belag, new ExtrudeGeometry(blatt, { depth: 0.0012, bevelEnabled: false, curveSegments: 4 }).rotateX(Math.PI / 2).rotateY(dreh * Math.PI).translate(px, oben + 0.0012, pz));
        } else {
          const rs = p.topping === "pepperoni" ? Math.min(0.016, 0.07 * R) : Math.min(0.009, 0.045 * R);
          t.add(belag, new CylinderGeometry(rs, rs, 0.0025, p.topping === "pepperoni" ? 14 : 10).translate(px, oben + 0.00125, pz));
        }
      }
    }
    return t.group();
  },
});
