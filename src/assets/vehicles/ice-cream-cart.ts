import { CylinderGeometry, DoubleSide, Quaternion, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const iceCreamCart = defineAsset({
  id: "ice-cream-cart", category: "vehicles",
  title: { de: "Eiswagen", en: "Ice cream cart" },
  description: {
    de: "Ein Eiswagen zum Schieben, wie im Park und an der Strandpromenade: ein lackierter Kühlkasten mit einem farbigen Streifen, oben eine Platte aus Stahl mit zwei bis vier runden Deckeln über den Eiswannen, an einem Ende zwei Räder, am anderen zwei Beine und ein Schiebebügel, hinten ein gestreifter Sonnenschirm. Der Deckel am Schiebebügel klappt nach hinten auf und zeigt das Eis.",
    en: "An ice cream cart to push, as in a park or on a seaside promenade: a painted cool box with a coloured band, a steel top with two to four round lids over the ice cream tubs, two wheels at one end, two legs and a push handle at the other, and a striped parasol at the back. The lid next to the handle flips open backwards and shows the ice cream.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.9, max: 1.6, step: 0.01, default: 1.2, unit: "m",
      describe: { de: "Länge des Kühlkastens ohne Bügel und Räder: 0,9 m ein kleiner Wagen mit zwei Wannen, 1,2 m üblich, 1,6 m ein großer Wagen für die Promenade.", en: "Length of the cool box without the handle and the wheels: 0.9 m a small cart with two tubs, 1.2 m usual, 1.6 m a large cart for the promenade." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.5, max: 0.8, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Tiefe des Kühlkastens von vorn nach hinten; die Deckel werden mit ihr größer: 0,5 m schmal, 0,62 m üblich, 0,8 m breit.", en: "Depth of the cool box from front to back; the lids grow with it: 0.5 m narrow, 0.62 m usual, 0.8 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.8, max: 1, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Höhe der Stahlplatte über dem Boden, auf der man das Eis portioniert: 0,8 m niedrig, 0,9 m üblich, 1 m hoch wie eine Theke.", en: "Height of the steel top above the floor, where the ice cream is scooped: 0.8 m low, 0.9 m usual, 1 m as high as a counter." } },
    tubs: { type: "integer", label: { de: "Wannen", en: "Tubs" }, min: 2, max: 4, default: 3,
      describe: { de: "Wie viele runde Deckel über Eiswannen in einer Reihe auf der Platte sitzen: 2 bei einem kleinen Wagen, 3 üblich, 4 bei einem langen.", en: "How many round lids over ice cream tubs sit in a row on the top: 2 on a small cart, 3 usual, 4 on a long one." } },
    wheelRadius: { type: "number", label: { de: "Radradius", en: "Wheel radius" }, min: 0.15, max: 0.32, step: 0.01, default: 0.24, unit: "m",
      describe: { de: "Radius der beiden Räder mit Gummireifen: 0,15 m kleine Rollen, 0,24 m üblich, 0,32 m große Speichenräder wie an alten Wagen.", en: "Radius of the two wheels with rubber tyres: 0.15 m small castors, 0.24 m usual, 0.32 m large spoked wheels as on old carts." } },
    parasol: { type: "boolean", label: { de: "Sonnenschirm", en: "Parasol" }, default: true,
      describe: { de: "Ein gestreifter Sonnenschirm an einer Stange hinten am Kasten, sein Dach etwa 1,2 m über der Platte.", en: "A striped parasol on a pole at the back of the box, its canopy about 1.2 m above the top." } },
    colour: { type: "color", label: { de: "Lack", en: "Paint" }, default: "#f2e8cf",
      describe: { de: "Lack des Kühlkastens: Vanille #f2e8cf, Weiß #f4f4f0, Mintgrün #a8d8c0, Himmelblau #8cc4e0.", en: "Paint of the cool box: vanilla #f2e8cf, white #f4f4f0, mint #a8d8c0, sky blue #8cc4e0." } },
    stripes: { type: "color", label: { de: "Streifen", en: "Stripes" }, default: "#e0607e",
      describe: { de: "Farbe des Streifens am Kasten und jeder zweiten Bahn des Schirms: Erdbeerrosa #e0607e, Rot #c8323a, Blau #2f62a8, Grün #3e9a6a.", en: "Colour of the band round the box and of every other panel of the parasol: strawberry pink #e0607e, red #c8323a, blue #2f62a8, green #3e9a6a." } },
    flavour: { type: "color", label: { de: "Eissorte", en: "Flavour" }, default: "#f0b4c0",
      describe: { de: "Farbe des Eises in der Wanne unter dem aufklappbaren Deckel: Erdbeere #f0b4c0, Vanille #f4e6b8, Schokolade #6a4430, Pistazie #b8d098.", en: "Colour of the ice cream in the tub under the lid that opens: strawberry #f0b4c0, vanilla #f4e6b8, chocolate #6a4430, pistachio #b8d098." } },
  },
  presets: {
    promenade: { label: { de: "Promenade", en: "Promenade" }, values: { length: 1.4, tubs: 4, colour: "#f4f4f0", stripes: "#2f62a8", flavour: "#f4e6b8" } },
    park: { label: { de: "Park", en: "Park" }, values: { colour: "#a8d8c0", stripes: "#e0607e" } },
    vintage: { label: { de: "Altmodisch", en: "Vintage" }, values: { length: 1, tubs: 2, height: 0.95, wheelRadius: 0.32, parasol: false, colour: "#f2e8cf", stripes: "#c8323a", flavour: "#6a4430" } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 105 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 12000, drawCalls: 7 },
  build(p) {
    // Draw calls: paint, stripes, the parasol's white panels, steel, rubber, ice cream and the lid that opens. The
    // box and the steel are drawn solid but are a shell and sheet metal: about 80 kg at the defaults, ice cream included
    const lack = material("paint", p.colour, 1, 90), streifen = material("paint", p.stripes, 1, 90);
    const weiss = material("paint", "#f6f3ea"), stahl = material("metal", "#c8ccd0", 1, 400);
    const gummi = material("plastic", "#26272a", 1, 1100), eis = material("plastic", p.flavour, 1, 600, { plain: true });
    const t = new Parts();
    const L = p.length, D = p.depth, H = p.height, r = p.wheelRadius, n = p.tubs;
    const yb = 0.3, top = H - 0.03;

    // The cool box with a band in the stripe colour round its middle, and a steel top that overhangs a little
    t.add(lack, rounded(L, top - yb, D, 0.025, 0, (top + yb) / 2, 0, 3));
    t.add(streifen, rounded(L + 0.008, 0.09, D + 0.008, 0.01, 0, yb + 0.6 * (top - yb), 0));
    t.add(stahl, rounded(L + 0.04, 0.03, D + 0.04, 0.008, 0, H - 0.015, 0));
    t.add(stahl, rounded(L + 0.012, 0.02, D + 0.012, 0.006, 0, yb + 0.01, 0));

    // The tubs: a steel collar for each in a row along the top, with a domed lid on it; the one next to the handle
    // hinges at its back edge and shows a heap of ice cream when it opens (rig "lid")
    const rl = Math.min(0.42 * (L / n), 0.34 * D), hc = 0.02;
    const dome: [number, number][] = [[0, 0], [rl + 0.006, 0], [rl + 0.006, 0.012], [rl * 0.9, 0.035], [rl * 0.6, 0.058],
      [0.022, 0.07], [0.022, 0.08], [0.03, 0.09], [0.02, 0.105], [0, 0.108]];
    for (let i = 0; i < n; i++) {
      const x = -L / 2 + (L / n) * (i + 0.5);
      t.add(stahl, turned([[rl - 0.012, 0], [rl, 0], [rl, hc], [rl - 0.012, hc], [rl - 0.012, 0]], 32, x, H, 0));
      if (i > 0) t.add(stahl, turned(dome, 32, x, H + hc, 0));
      else {
        // The ice cream: a lumpy heap inside the collar, below the closed lid
        t.add(eis, grid(24, 10, (u, v) => {
          const a = u * Math.PI * 2, q = (1 - v) * (rl - 0.014), w = q / rl;
          const lump = 0.006 * Math.sin(a * 5 + q * 40) + 0.004 * Math.sin(a * 3 - q * 70);
          return new Vector3(x + Math.cos(a) * q, H + 0.004 + (1 - w * w) * 0.045 + lump * w * (1 - w) * 4, -Math.sin(a) * q);
        }, () => new Vector3(0, 1, 0)));
        const lid = t.moving("lid", x, H + hc, -rl - 0.006);
        lid.add(stahl, turned(dome, 32, x, H + hc, 0));
      }
    }

    // The wheels at the +x end on an axle under the box: a rubber tyre on a steel rim with six spokes and a hub
    const xw = L / 2 - Math.max(0.16, r * 0.9), zw = D / 2 + 0.05;
    t.add(stahl, new CylinderGeometry(0.014, 0.014, 2 * zw + 0.04, 10).rotateX(Math.PI / 2).translate(xw, r, 0));
    for (const s of [-1, 1]) {
      t.add(stahl, rounded(0.05, yb + 0.03 - r, 0.012, 0.004, xw, (yb + 0.03 + r) / 2, s * (D / 2 - 0.02)));
      const z = s * zw, tr = Math.max(0.022, r * 0.13);
      t.add(gummi, new TorusGeometry(r - tr, tr, 10, 40).translate(xw, r, z));
      t.add(stahl, new TorusGeometry(r - 2 * tr, 0.008, 6, 40).translate(xw, r, z));
      t.add(stahl, new CylinderGeometry(0.035, 0.035, 0.05, 16).rotateX(Math.PI / 2).translate(xw, r, z));
      for (let k = 0; k < 3; k++) t.add(stahl, new CylinderGeometry(0.006, 0.006, 2 * (r - 2 * tr), 6).rotateZ((k * Math.PI) / 3).translate(xw, r, z));
    }

    // Two legs with rubber feet at the -x end, and the push handle: an arm out of each side and a bar with a grip
    const xl = -L / 2 + 0.07;
    for (const s of [-1, 1]) {
      const z = s * (D / 2 - 0.07);
      t.post(stahl, 0.014, yb + 0.01 - 0.03, xl, 0.03, z, 10);
      t.post(gummi, 0.022, 0.03, xl, 0, z, 12);
      t.add(stahl, new CylinderGeometry(0.012, 0.012, 0.28, 10).rotateZ(Math.PI / 2).translate(-L / 2 - 0.12, H - 0.08, s * (D / 2 - 0.08)));
    }
    t.add(stahl, new CylinderGeometry(0.014, 0.014, D - 0.12, 12).rotateX(Math.PI / 2).translate(-L / 2 - 0.25, H - 0.08, 0));
    t.add(gummi, new CylinderGeometry(0.02, 0.02, D - 0.26, 12).rotateX(Math.PI / 2).translate(-L / 2 - 0.25, H - 0.08, 0));

    if (p.parasol) {
      // The pole stands in two clamps on the back of the box; the canopy has eight panels, stripes and white in turn
      const zp = -D / 2 - 0.03, yp = yb + 0.05, oben = H + 1.35, R = Math.max(0.75, 0.42 * L + 0.35), rise = 0.24;
      t.post(stahl, 0.016, oben + 0.04 - yp, 0, yp, zp, 12);
      for (const y of [yb + 0.08, top - 0.06]) t.add(stahl, rounded(0.07, 0.03, 0.05, 0.006, 0, y, zp + 0.012));
      t.add(stahl, turned([[0, 0], [0.02, 0], [0.026, 0.02], [0.016, 0.045], [0, 0.05]], 12, 0, oben + 0.04, zp));
      const rippe = (phi: number, v: number, unter = 0) =>
        new Vector3(Math.cos(phi) * R * v, oben - rise * (0.35 * v + 0.65 * v * v) - unter, zp + Math.sin(phi) * R * v);
      for (const m of [streifen, weiss]) m.side = DoubleSide;
      for (let i = 0; i < 8; i++) {
        const f0 = (i / 8) * Math.PI * 2, f1 = ((i + 1) / 8) * Math.PI * 2;
        t.add(i % 2 ? weiss : streifen, grid(3, 6, (u, v) => rippe(f0, v).lerp(rippe(f1, v), u), () => new Vector3(0, 1, 0)));
        // A rib under the seam, in short straight pieces
        for (let j = 0; j < 6; j++) {
          const a = rippe(f0, j / 6, 0.008), b = rippe(f0, (j + 1) / 6, 0.008), l = a.distanceTo(b);
          const g = new CylinderGeometry(0.005, 0.005, l, 5).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize()));
          t.add(stahl, g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2));
        }
      }
    }
    return t.group();
  },
});
