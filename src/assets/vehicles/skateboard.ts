import { CylinderGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const skateboard = defineAsset({
  id: "skateboard", category: "vehicles",
  title: { de: "Skateboard", en: "Skateboard" },
  description: {
    de: "Ein Skateboard: ein Brett aus Ahornholz mit Griptape, an den Enden hochgebogen, auf zwei Achsen mit vier Rollen; als Street-Board, Cruiser oder Longboard.",
    en: "A skateboard: a maple deck with grip tape, its ends kicked up, on two trucks with four wheels; as a street board, a cruiser or a longboard.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.6, max: 1.2, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Länge des Bretts: 0,7 m ein kurzer Cruiser, 0,8 m ein Street-Board, 1,05 m ein Longboard.", en: "Length of the deck: 0.7 m a short cruiser, 0.8 m a street board, 1.05 m a longboard." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.18, max: 0.26, step: 0.005, default: 0.205, unit: "m",
      describe: { de: "Breite des Bretts an der breitesten Stelle: 0,2 m schmal, 0,21 m üblich, 0,24 m ein breites Longboard.", en: "Width of the deck at its widest: 0.2 m narrow, 0.21 m usual, 0.24 m a wide longboard." } },
    kick: { type: "number", label: { de: "Kick", en: "Kick" }, min: 0, max: 25, step: 1, default: 18, unit: "°",
      describe: { de: "Wie steil die Enden hochgebogen sind: 0° flach, 18° üblich, 25° steil. Ein Longboard hat keinen Kick.", en: "How steeply the ends bend up: 0° flat, 18° usual, 25° steep. A longboard has no kick." } },
    wheel: { type: "number", label: { de: "Rollen", en: "Wheels" }, min: 0.048, max: 0.075, step: 0.001, default: 0.053, unit: "m",
      describe: { de: "Durchmesser der Rollen: 0,052 m für Tricks, 0,06 m auf einem Cruiser, 0,07 m auf einem Longboard.", en: "Diameter of the wheels: 0.052 m for tricks, 0.06 m on a cruiser, 0.07 m on a longboard." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["popsicle", "cruiser", "pintail"],
      labels: { popsicle: { de: "Street, beide Enden rund", en: "Street, both ends round" }, cruiser: { de: "Cruiser, Kick nur hinten", en: "Cruiser, kick at the tail only" }, pintail: { de: "Longboard, spitz und flach", en: "Longboard, pointed and flat" } }, default: "popsicle",
      describe: { de: "Der Umriss: ein Street-Board mit zwei runden, hochgebogenen Enden, ein Cruiser mit spitzerer Nase und Kick nur hinten, ein flaches Longboard mit spitzen Enden.", en: "The outline: a street board with two round kicked ends, a cruiser with a narrower nose and a kick at the tail only, a flat longboard with pointed ends." } },
    deck: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#c8955a",
      describe: { de: "Farbe des Holzes an Unterseite und Kante: Ahorn natur #c8955a, dunkel gebeizt #6a3e24, rot #a8402c.", en: "Colour of the wood underneath and on the edge: natural maple #c8955a, dark stain #6a3e24, red #a8402c." } },
    grip: { type: "color", label: { de: "Griptape", en: "Grip tape" }, default: "#2a2a2c",
      describe: { de: "Farbe des Griptapes oben: Schwarz #2a2a2c, Grau #6a6a6a.", en: "Colour of the grip tape on top: black #2a2a2c, grey #6a6a6a." } },
    wheels: { type: "color", label: { de: "Rollenfarbe", en: "Wheel colour" }, default: "#ece6d6",
      describe: { de: "Farbe der Rollen und Lenkgummis: Weiß #ece6d6, Orange #e8743a, Blau #3a7ad0.", en: "Colour of the wheels and bushings: white #ece6d6, orange #e8743a, blue #3a7ad0." } },
    trucks: { type: "color", label: { de: "Achsen", en: "Trucks" }, default: "#b4b8bc",
      describe: { de: "Farbe der Metallachsen: Silber #b4b8bc, Schwarz #3a3a3c.", en: "Colour of the metal trucks: silver #b4b8bc, black #3a3a3c." } },
  },
  presets: {
    street: { label: { de: "Street-Board", en: "Street board" }, values: { deck: "#a8402c" } },
    cruiser: { label: { de: "Cruiser", en: "Cruiser" }, values: { shape: "cruiser", length: 0.72, width: 0.22, wheel: 0.06, wheels: "#e8743a", deck: "#6a3e24" } },
    longboard: { label: { de: "Longboard", en: "Longboard" }, values: { shape: "pintail", length: 1.05, width: 0.24, kick: 0, wheel: 0.07, wheels: "#3a7ad0", trucks: "#3a3a3c" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.deck, 2, 700, { grain: "z" });
    // Grip tape is a sandpaper film: the stone relief at a fine scale, no mass of its own
    const band = material("stone", p.grip, 6, 1);
    const metall = material("metal", p.trucks, 1, 2700);
    const gummi = material("plastic", p.wheels, 1, 1100);
    const t = new Parts();
    const L = p.length, W = p.width, R = W / 2, T = 0.012, D = p.wheel, form = p.shape;
    const y0 = D / 2 + 0.05;
    // Kick at each end (tail −z, nose +z): flat between the trucks, a 5 cm bend, then straight at the kick angle
    const kl = Math.min(0.17, 0.21 * L), steil = Math.tan((p.kick * Math.PI) / 180);
    const hatKick = (s: number) => form === "popsicle" || (form === "cruiser" && s < 0);
    const hub = (z: number) => {
      const s = Math.sign(z), d = Math.abs(z) - (L / 2 - kl);
      if (!hatKick(s) || d <= 0) return 0;
      return d < 0.05 ? (steil * d * d) / 0.1 : steil * (0.025 + d - 0.05);
    };
    // Half width along the deck: round ends (street), a longer nose (cruiser) or pointed ends (longboard)
    const halb = (z: number) => {
      const a = Math.abs(z);
      if (form === "pintail") return R * Math.pow(Math.max(0, 1 - (a / (L / 2)) ** 2), 0.55);
      const n = form === "cruiser" && z > 0 ? 0.9 * W : R, e = L / 2 - n, q = Math.max(0, a - e) / n;
      return R * Math.sqrt(Math.max(0, 1 - q * q));
    };
    // Rails sit 4 mm above the middle (concave)
    const punkt = (x: number, z: number, h: number) => new Vector3(x, y0 + hub(z) + 0.004 * (x / R) ** 2 + h, z);
    // Rings along the deck closer together at the ends, where the outline curves
    const NV = 48, NU = 8, zv = (v: number) => (-L / 2) * Math.cos(Math.PI * v);
    const flaeche = (h: number, oben: boolean) =>
      grid(NU, NV, (u, v) => { const z = zv(v); return punkt((2 * u - 1) * halb(z) * (h > T ? 0.985 : 1), z, h); }, () => new Vector3(0, oben ? 1 : -1, 0));
    const rand = grid(2 * NV, 1, (u, v) => {
      const z = zv(u <= 0.5 ? 2 * u : 2 - 2 * u), x = u <= 0.5 ? halb(z) : -halb(z);
      return punkt(x, z, v * T);
    }, (q) => new Vector3(q.x, 0, q.z));
    t.add(holz, mergeGeometries([flaeche(0, false), rand, flaeche(T, true)])!);
    // The grip tape 0.6 mm above the wood, cut 1.5 % inside the edge
    t.add(band, flaeche(T + 0.0006, true));
    // Trucks: base plate under the deck, a hanger with the axle, kingpin and bushings; wheels at both ends of the axle
    const ww = 0.6 * D, xw = R - ww / 2 - 0.004, ya = D / 2;
    const rad = (r: number, len: number, x: number, y: number, z: number) => new CylinderGeometry(r, r, len, 12).rotateZ(Math.PI / 2).translate(x, y, z);
    const profil: [number, number][] = [
      [0.011, -ww / 2 + 0.002], [D / 2 - 0.005, -ww / 2], [D / 2 - 0.001, -ww / 2 + 0.004], [D / 2, -ww / 2 + 0.009],
      [D / 2, ww / 2 - 0.009], [D / 2 - 0.001, ww / 2 - 0.004], [D / 2 - 0.005, ww / 2], [0.011, ww / 2 - 0.002], [0.011, -ww / 2 + 0.002],
    ];
    for (const s of [-1, 1]) {
      const zt = s * (hatKick(s) ? L / 2 - kl - 0.045 : L / 2 - 0.2 * L), innen = -s * 0.012;
      t.add(metall, rounded(0.055, 0.008, 0.08, 0.002, 0, y0 - 0.004, zt));
      t.add(metall, rounded(0.04, 0.016, 0.05, 0.004, 0, y0 - 0.014, zt + innen));
      t.add(gummi, turned([[0, 0], [0.013, 0], [0.014, 0.004], [0.014, 0.013], [0.013, 0.017], [0, 0.017]], 12, 0, ya + 0.011, zt + innen));
      // Hanger: a block round the bushing tapering into the axle housing
      t.add(metall, rounded(0.05, 0.02, 0.032, 0.006, 0, ya + 0.004, zt + innen));
      t.add(metall, rad(0.011, 2 * (xw - ww / 2) - 0.006, 0, ya, zt + innen));
      t.add(metall, rad(0.004, 2 * xw + ww + 0.006, 0, ya, zt + innen));
      for (const sx of [-1, 1]) t.add(gummi, turned(profil, 20).rotateZ(Math.PI / 2).translate(sx * xw, ya, zt + innen));
    }
    return t.group();
  },
});
