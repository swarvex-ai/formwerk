import { DoubleSide, Shape, ShapeGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const iceCreamCounter = defineAsset({
  id: "ice-cream-counter", category: "furniture",
  title: { de: "Eistheke", en: "Ice cream counter" },
  description: {
    de: "Eine Eistheke wie in der Eisdiele: ein lackierter Kühlschrank auf einem Sockel aus Stahl, oben zwei Reihen Eiswannen mit Eis in zwei Sorten im Wechsel, vorn eine gebogene oder schräge Glasscheibe, seitlich Glas und oben eine Ablage aus Glas. Die Seite zum Verkäufer ist offen.",
    en: "An ice cream counter as in an ice cream parlour: a painted cooled cabinet on a steel plinth, two rows of tubs on top with ice cream in two flavours in turn, a curved or slanted glass front, glass at the sides and a glass shelf on top. The side facing the server is open.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1, max: 2.4, step: 0.01, default: 1.6, unit: "m",
      describe: { de: "Länge der Theke von links nach rechts: 1 m eine kleine Theke mit wenigen Sorten, 1,6 m üblich, 2,4 m eine lange Theke in einer großen Eisdiele.", en: "Length of the counter from left to right: 1 m a small counter with few flavours, 1.6 m usual, 2.4 m a long counter in a large parlour." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.75, max: 1.05, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Tiefe von der Kundenseite bis zur Seite des Verkäufers: 0,75 m schmal, 0,9 m üblich, 1,05 m tief.", en: "Depth from the customer's side to the server's side: 0.75 m narrow, 0.9 m usual, 1.05 m deep." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.85, max: 1, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Höhe der Eiswannen über dem Boden, ohne Glas: 0,85 m niedrig für Kinder, 0,9 m üblich, 1 m hoch.", en: "Height of the tubs above the floor, without the glass: 0.85 m low for children, 0.9 m usual, 1 m high." } },
    tubs: { type: "integer", label: { de: "Wannen je Reihe", en: "Tubs per row" }, min: 3, max: 8, default: 6,
      describe: { de: "Wie viele Eiswannen nebeneinander in jeder der zwei Reihen stehen: 3 bei einer kleinen Theke, 6 üblich, 8 bei einer langen.", en: "How many tubs stand side by side in each of the two rows: 3 on a small counter, 6 usual, 8 on a long one." } },
    glass: { type: "choice", label: { de: "Scheibe", en: "Glass" }, options: ["curved", "slanted"], default: "curved",
      labels: { curved: { de: "Gebogen", en: "Curved" }, slanted: { de: "Schräg", en: "Slanted" } },
      describe: { de: "Form der vorderen Glasscheibe: gebogen wie bei einer italienischen Eistheke, oder eine gerade Scheibe schräg nach hinten.", en: "Shape of the front glass: curved as on an Italian gelato counter, or a flat pane slanting back." } },
    glassHeight: { type: "number", label: { de: "Glashöhe", en: "Glass height" }, min: 0.25, max: 0.45, step: 0.01, default: 0.35, unit: "m",
      describe: { de: "Wie hoch die Scheibe über die Eiswannen reicht: 0,25 m niedrig, 0,35 m üblich, 0,45 m hoch mit viel Platz über dem Eis.", en: "How high the glass rises above the tubs: 0.25 m low, 0.35 m usual, 0.45 m high with much room above the ice cream." } },
    colour: { type: "color", label: { de: "Lack", en: "Paint" }, default: "#f4f1ea",
      describe: { de: "Lack der Front und der Seiten: Weiß #f4f1ea, Pastellrosa #f2c4cc, Mintgrün #a8d8c0, Dunkelrot #7a2630.", en: "Paint of the front and the sides: white #f4f1ea, pastel pink #f2c4cc, mint #a8d8c0, dark red #7a2630." } },
    flavour1: { type: "color", label: { de: "Sorte 1", en: "Flavour 1" }, default: "#f0b4c0",
      describe: { de: "Farbe jeder zweiten Wanne: Erdbeere #f0b4c0, Vanille #f4e6b8, Schokolade #6a4430, Pistazie #b8d098.", en: "Colour of every other tub: strawberry #f0b4c0, vanilla #f4e6b8, chocolate #6a4430, pistachio #b8d098." } },
    flavour2: { type: "color", label: { de: "Sorte 2", en: "Flavour 2" }, default: "#f4e6b8",
      describe: { de: "Farbe der übrigen Wannen: Vanille #f4e6b8, Schokolade #6a4430, Pistazie #b8d098, Zitrone #f2e27a.", en: "Colour of the other tubs: vanilla #f4e6b8, chocolate #6a4430, pistachio #b8d098, lemon #f2e27a." } },
  },
  presets: {
    gelateria: { label: { de: "Gelateria", en: "Gelateria" }, values: { length: 2, tubs: 7, colour: "#7a2630", flavour1: "#b8d098", flavour2: "#6a4430" } },
    kiosk: { label: { de: "Kiosk", en: "Kiosk" }, values: { length: 1.1, tubs: 3, glass: "slanted", glassHeight: 0.28, colour: "#a8d8c0", flavour1: "#f0b4c0", flavour2: "#f2e27a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p, seed) {
    // Draw calls: paint, steel, glass and the two flavours; cabinet and steel are drawn solid but are a shell, hence the
    // low densities
    const lack = material("paint", p.colour, 1, 120), stahl = material("metal", "#c8ccd0", 1, 400);
    const glas = material("glass", "#dcecf0"), sorten = [material("plastic", p.flavour1, 1, 600, { plain: true }), material("plastic", p.flavour2, 1, 600, { plain: true })];
    glas.side = DoubleSide;
    const t = new Parts(), r = rng(seed);
    const L = p.length, D = p.depth, H = p.height, n = p.tubs, gh = p.glassHeight, yp = 0.1;

    // The steel plinth, the painted cabinet and the steel deck the tubs sit in; a steel band along the top front
    t.add(stahl, rounded(L - 0.04, yp, D - 0.06, 0.01, 0, yp / 2, 0));
    t.add(lack, rounded(L, H - 0.03 - yp, D, 0.02, 0, (H - 0.03 + yp) / 2, 0, 3));
    t.add(stahl, rounded(L + 0.02, 0.03, D + 0.02, 0.006, 0, H - 0.015, 0));
    t.add(stahl, rounded(L + 0.024, 0.05, 0.012, 0.004, 0, H - 0.07, D / 2 + 0.004));

    // The tubs: two rows of n cells between the server's ledge and the glass, steel dividers between them, and in
    // each cell a lumpy heap of ice cream, the flavours in turn like a chequerboard
    const zf = D / 2 - 0.1, zb = -D / 2 + 0.16, x0 = -L / 2 + 0.05, cw = (L - 0.1) / n, cd = (zf - zb) / 2;
    for (let i = 1; i < n; i++) t.add(stahl, rounded(0.008, 0.03, zf - zb, 0.003, x0 + i * cw, H + 0.015, (zf + zb) / 2));
    t.add(stahl, rounded(L - 0.1, 0.03, 0.008, 0.003, 0, H + 0.015, (zf + zb) / 2));
    for (const z of [zf, zb]) t.add(stahl, rounded(L - 0.1, 0.03, 0.008, 0.003, 0, H + 0.015, z));
    for (let row = 0; row < 2; row++) for (let i = 0; i < n; i++) {
      const xc = x0 + (i + 0.5) * cw, zc = zb + (row + 0.5) * cd, hh = 0.07 + 0.04 * r(), a = r() * 6.3, b = r() * 6.3;
      t.add(sorten[(i + row) % 2], grid(10, 10, (u, v) => {
        const w = Math.pow(Math.sin(Math.PI * u) * Math.sin(Math.PI * v), 0.45);
        const lump = 0.008 * Math.sin(u * 9 + a) * Math.sin(v * 7 + b);
        return new Vector3(xc + (u - 0.5) * (cw - 0.014), H + 0.001 + w * (hh + lump), zc + (v - 0.5) * (cd - 0.014));
      }, () => new Vector3(0, 1, 0)));
    }

    // The front glass from the deck's front edge up and back to the shelf: a quarter curve or a straight slant; the
    // flat glass shelf on top reaches back over the tubs, glass panes close the two ends
    const zg = D / 2 - 0.03, rz = p.glass === "curved" ? 0.45 * gh + 0.08 : 0.5 * gh, zt = -D / 2 + 0.22;
    const front = (s: number) => p.glass === "curved"
      ? [zg - rz * (1 - Math.cos((s * Math.PI) / 2)), H + gh * Math.sin((s * Math.PI) / 2)]
      : [zg - rz * s, H + gh * s];
    t.add(glas, grid(1, 12, (u, v) => { const [z, y] = front(v); return new Vector3((u - 0.5) * L, y, z); }, () => new Vector3(0, 0.5, 1)));
    t.add(glas, grid(1, 1, (u, v) => new Vector3((u - 0.5) * L, H + gh, zg - rz + v * (zt - zg + rz)), () => new Vector3(0, 1, 0)));
    const seite = new Shape();
    seite.moveTo(zt, H);
    for (let k = 0; k <= 12; k++) { const [z, y] = front(k / 12); seite.lineTo(z, y); }
    seite.lineTo(zt, H + gh);
    for (const s of [-1, 1]) t.add(glas, new ShapeGeometry(seite).rotateY(-Math.PI / 2).translate((s * L) / 2, 0, 0));

    // Steel rails along the glass: at the top front edge, at the back edge of the shelf and two posts holding it
    t.add(stahl, rounded(L + 0.01, 0.014, 0.014, 0.004, 0, H + gh, zg - rz));
    t.add(stahl, rounded(L + 0.01, 0.014, 0.02, 0.004, 0, H + gh, zt));
    for (const s of [-1, 1]) t.add(stahl, rounded(0.016, gh, 0.016, 0.004, s * (L / 2 + 0.004), H + gh / 2, zt));
    return t.group();
  },
});
