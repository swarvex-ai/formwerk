import { BoxGeometry, CylinderGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const carWash = defineAsset({
  id: "car-wash", category: "architecture",
  title: { de: "Waschanlage", en: "Car wash" },
  description: {
    de: "Eine Portalwaschanlage für Tankstellen und Autohöfe: ein Portal aus zwei Seitenständern und einem Dachträger, das auf zwei Schienen über das Auto fährt. Darin drehen sich zwei hohe Seitenbürsten und eine waagerechte Dachbürste; vorn oben ein Schild in der Markenfarbe und an jedem Ständer ein Ampellicht, das die Einfahrt freigibt.",
    en: "A roll-over car wash for petrol stations and truck stops: a gantry of two side legs and a top beam that runs on two floor rails over the car. Inside it two tall side brushes and a lying top brush turn; a sign in the brand colour sits on the front of the beam and a signal lamp on each leg tells cars when to drive in.",
  },
  params: {
    width: { type: "number", label: { de: "Durchfahrtsbreite", en: "Clear width" }, min: 2.4, max: 3.8, step: 0.01, default: 2.9, unit: "m",
      describe: { de: "Lichte Breite zwischen den Ständern: 2,4 m knapp für ein Auto, 2,9 m üblich, 3,8 m für Lastwagen und Busse.", en: "Clear width between the legs: 2.4 m tight for a car, 2.9 m usual, 3.8 m for lorries and buses." } },
    height: { type: "number", label: { de: "Durchfahrtshöhe", en: "Clear height" }, min: 2.1, max: 4.4, step: 0.01, default: 2.6, unit: "m",
      describe: { de: "Lichte Höhe unter dem Dachträger: 2,1 m für Autos, 2,6 m auch für Kleinbusse, 4,4 m für Lastwagen.", en: "Clear height under the top beam: 2.1 m for cars, 2.6 m for vans too, 4.4 m for lorries." } },
    brushRadius: { type: "number", label: { de: "Bürstenradius", en: "Brush radius" }, min: 0.25, max: 0.55, step: 0.01, default: 0.4, unit: "m",
      describe: { de: "Radius der Bürsten von der Achse bis zu den Borstenspitzen: 0,25 m schmal, 0,4 m üblich, 0,55 m dicke Bürsten einer Lastwagenwäsche. Die Ständer werden mit den Bürsten tiefer.", en: "Radius of the brushes from the axle to the bristle tips: 0.25 m slim, 0.4 m usual, 0.55 m thick brushes of a lorry wash. The legs get deeper with the brushes." } },
    railLength: { type: "number", label: { de: "Schienenlänge", en: "Rail length" }, min: 3, max: 9, step: 0.1, default: 5.5, unit: "m",
      describe: { de: "Länge der Bodenschienen, auf denen das Portal fährt: 3 m kurz, 5,5 m für ein Auto, 9 m für Lastwagen.", en: "Length of the floor rails the gantry runs on: 3 m short, 5.5 m for a car, 9 m for lorries." } },
    brushes: { type: "choice", label: { de: "Bürsten", en: "Brushes" }, options: ["three", "sides"],
      labels: { three: { de: "Drei Bürsten", en: "Three brushes" }, sides: { de: "Nur Seitenbürsten", en: "Side brushes only" } }, default: "three",
      describe: { de: "Zwei Seitenbürsten und eine Dachbürste, oder nur die zwei Seitenbürsten, etwa für eine Anlage, die das Dach mit Wasserstrahl wäscht.", en: "Two side brushes and a top brush, or only the two side brushes, for example in a wash that cleans the roof with water jets." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#e6e8ea",
      describe: { de: "Lackfarbe von Ständern und Dachträger: #e6e8ea hellgrau, #f0c020 gelb, #2e6b3e grün.", en: "Paint colour of the legs and the top beam: #e6e8ea light grey, #f0c020 yellow, #2e6b3e green." } },
    accent: { type: "color", label: { de: "Markenfarbe", en: "Brand colour" }, default: "#1c4f9a",
      describe: { de: "Farbe von Schild und Zierstreifen: #1c4f9a blau, #c83a2a rot, #202428 schwarz.", en: "Colour of the sign and the trim stripes: #1c4f9a blue, #c83a2a red, #202428 black." } },
    brush: { type: "color", label: { de: "Bürstenfarbe", en: "Brush colour" }, default: "#3a9ad8",
      describe: { de: "Farbe der Borsten: #3a9ad8 hellblau, #e0402e rot, #e8e4d8 weiß.", en: "Colour of the bristles: #3a9ad8 light blue, #e0402e red, #e8e4d8 white." } },
    signal: { type: "color", label: { de: "Ampel", en: "Signal" }, default: "#40e070",
      describe: { de: "Leuchtfarbe der Ampellichter an den Ständern: #40e070 grün für Einfahrt, #ff3a2a rot für Halt.", en: "Light colour of the signal lamps on the legs: #40e070 green to drive in, #ff3a2a red to stop." } },
  },
  presets: {
    "roll-over": { label: { de: "Portalwaschanlage", en: "Roll-over wash" }, values: { brushes: "three" } },
    "truck-wash": { label: { de: "Lastwagenwäsche", en: "Truck wash" }, values: { width: 3.8, height: 4.4, brushRadius: 0.55, railLength: 9, colour: "#f0c020", accent: "#202428", brush: "#e0402e" } },
    "compact-wash": { label: { de: "Kleine Waschanlage", en: "Compact wash" }, values: { width: 2.5, height: 2.15, brushRadius: 0.3, railLength: 3.6, brushes: "sides", colour: "#2e6b3e", accent: "#e8e4d8", brush: "#e8e4d8", signal: "#ff3a2a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 60000, drawCalls: 6 },
  build(p) {
    // Six draw calls: gantry paint, brand colour, steel, dark rubber, bristles, the signal lamps
    // The legs and the beam are sheet-metal housings: about 300 kg per cubic metre
    const lack = material("paint", p.colour, 1, 300), marke = material("paint", p.accent, 1, 300);
    const stahl = material("metal", "#b8bcc0"), dunkel = material("plastic", "#1d1f22", 1, 900);
    const borsten = material("plastic", p.brush, 1, 120, { plain: true }), licht = material("glow", p.signal);
    const t = new Parts();
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    const W = p.width, H = p.height, R = p.brushRadius, L = p.railLength;
    // Each leg is a housing as deep as the two brushes side by side; the beam spans both legs
    const lw = 0.38, D = 4 * R + 0.5, xl = W / 2 + lw / 2, yb = 0.2, bh = 0.5;

    // The floor rails: a dark base strip with a steel rail on it under each leg, a stop block at each end
    for (const s of [-1, 1]) {
      t.add(dunkel, blk(0.24, 0.02, L, s * xl, 0.01, 0));
      t.add(stahl, blk(0.06, 0.06, L, s * xl, 0.05, 0));
      for (const e of [-1, 1]) t.add(dunkel, rounded(0.2, 0.14, 0.1, 0.02, s * xl, 0.09, e * (L / 2 - 0.05)));
    }
    const zl = Math.min(D / 2 - 0.15, L / 2 - 0.25);
    for (const s of [-1, 1]) {
      const x = s * xl;
      // Two dark wheels on the rail carry a steel bogie, the leg housing stands on it
      for (const e of [-1, 1]) t.add(dunkel, new CylinderGeometry(0.07, 0.07, 0.05, 20).rotateZ(Math.PI / 2).translate(x, 0.15, e * zl));
      t.add(stahl, blk(0.16, 0.04, 2 * zl + 0.2, x, 0.15, 0));
      t.add(stahl, blk(0.1, 0.03, 2 * zl + 0.2, x, 0.185, 0));
      t.add(lack, rounded(lw, H + bh - yb, D, 0.04, x, (yb + H + bh) / 2, 0));
      // A brand stripe round the leg at knee height and a signal lamp on its front face
      t.add(marke, blk(lw + 0.006, 0.08, D + 0.006, x, 0.55, 0));
      t.add(dunkel, rounded(0.2, 0.2, 0.04, 0.02, x, H - 0.35, D / 2 + 0.02));
      t.add(licht, new CylinderGeometry(0.065, 0.065, 0.02, 20).rotateX(Math.PI / 2).translate(x, H - 0.35, D / 2 + 0.045));
    }
    // The top beam between the legs, a sign front and back and a trim stripe along its top edges
    t.add(lack, rounded(W + 0.02, bh, D, 0.04, 0, H + bh / 2, 0));
    const sw = Math.min(W * 0.7, 2.4);
    for (const s of [-1, 1]) {
      t.add(marke, rounded(sw, bh * 0.7, 0.03, 0.01, 0, H + bh / 2, s * (D / 2 + 0.012)));
      t.add(marke, blk(W + 2 * lw + 0.006, 0.05, 0.03, 0, H + bh + 0.025, s * (D / 2 - 0.012)));
    }

    // A brush standing on y = 0 with length n: twelve fringes of bristles round the axle with grooves between the
    // rings, closed flat at both ends; the seam lies in a groove between two fringes
    const borste = (n: number) => {
      const nv = Math.round(n / 0.03) + 2, a = 1 / nv;
      return grid(48, nv, (u, v) => {
        const y = Math.min(1, Math.max(0, (v - a) / (1 - 2 * a))) * n, e = Math.min(1, v / a, (1 - v) / a);
        const w = u * Math.PI * 2;
        const r = e * R * (1 - 0.14 * (0.5 + 0.5 * Math.cos(12 * w)) - 0.06 * (0.5 + 0.5 * Math.cos((2 * Math.PI * y) / 0.18)));
        return new Vector3(r * Math.cos(w), y, -r * Math.sin(w));
      }, (q) => new Vector3(q.x, 0, q.z));
    };
    // The side brushes hang from the beam on their axles, behind the middle; they stop 12 cm above the floor
    const ys = 0.12, ns = H - 0.2 - ys, zs = -(R + 0.08), xs = W / 2 - R - 0.04;
    for (const s of [-1, 1]) {
      t.add(borsten, borste(ns).translate(s * xs, ys, zs));
      t.add(stahl, new CylinderGeometry(0.04, 0.04, H - ys - ns + 0.04, 12).translate(s * xs, (ys + ns + H) / 2, zs));
      t.add(stahl, new CylinderGeometry(0.1, 0.1, 0.03, 16).translate(s * xs, ys + ns + 0.015, zs));
    }
    // The top brush lies across in front of the middle, raised under the beam; its axle runs into both legs
    if (p.brushes === "three") {
      const yt = H - R - 0.08, zt = R + 0.08, nt = W - 0.12;
      t.add(borsten, borste(nt).translate(0, -nt / 2, 0).rotateZ(-Math.PI / 2).translate(0, yt, zt));
      t.add(stahl, new CylinderGeometry(0.04, 0.04, W + 0.04, 12).rotateZ(Math.PI / 2).translate(0, yt, zt));
    }
    return t.group();
  },
});
