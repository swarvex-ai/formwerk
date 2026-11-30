import { LatheGeometry, Vector2, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid } from "../shapes";

export const cheese = defineAsset({
  id: "cheese", category: "props",
  title: { de: "Käse", en: "Cheese" },
  description: { de: "Ein runder Käselaib für Käsereien, Bauernhöfe, Märkte, Speisekammern und Tavernen: ein ganzer Laib mit gewölbter Seite und Rinde, ein Laib mit herausgeschnittenem Stück oder ein einzelnes Keilstück, auf den Schnittflächen der Teig mit einem dünnen Rindenrand und auf Wunsch Löcher wie beim Emmentaler.", en: "A round cheese for dairies, farms, markets, pantries and taverns: a whole wheel with a bulging side and rind, a wheel with a wedge cut out or a single wedge, the cut faces showing the paste with a thin edge of rind and, if wanted, holes as in Emmental." },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.08, max: 0.9, step: 0.01, default: 0.34, unit: "m",
      describe: { de: "Durchmesser des ganzen Laibs: 0,1 m ein kleiner Ziegenkäse, 0,34 m ein Gouda, 0,8 m ein großer Emmentaler.", en: "Diameter of the whole wheel: 0.1 m a small goat's cheese, 0.34 m a Gouda, 0.8 m a large Emmental." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.03, max: 0.3, step: 0.01, default: 0.11, unit: "m",
      describe: { de: "Höhe des Laibs: 0,04 m ein Brie, 0,11 m ein Gouda, 0,2 m ein hoher Bergkäse.", en: "Height of the wheel: 0.04 m a Brie, 0.11 m a Gouda, 0.2 m a tall mountain cheese." } },
    bulge: { type: "number", label: { de: "Wölbung", en: "Bulge" }, min: 0, max: 1, step: 0.05, default: 0.6,
      describe: { de: "Wie rund die Seite ist: 0 eine fast gerade Seite mit schmaler Rundung an den Kanten wie beim Brie, 0,6 ein Gouda, 1 eine Seite, die von oben bis unten gewölbt ist.", en: "How round the side is: 0 an almost straight side with a narrow round at the edges as on a Brie, 0.6 a Gouda, 1 a side curved all the way from top to bottom." } },
    portion: { type: "number", label: { de: "Anteil", en: "Portion" }, min: 30, max: 360, step: 5, default: 300, unit: "°",
      describe: { de: "Wie viel vom Laib noch da ist, als Winkel um die Mitte: 360° ein ganzer Laib, 300° ein Laib mit herausgeschnittenem Stück (die Lücke zeigt nach vorn), 45° ein Keilstück, das mittig steht.", en: "How much of the wheel is left, as an angle round the centre: 360° a whole wheel, 300° a wheel with a wedge cut out (the gap faces the front), 45° a wedge, standing centred." } },
    eyes: { type: "number", label: { de: "Löcher", en: "Eyes" }, min: 0, max: 20, step: 1, default: 0,
      describe: { de: "Löcher je Schnittfläche wie beim Emmentaler, bis 25 mm groß: 0 ein Gouda ohne Löcher, 8 ein Emmentaler; bei einem ganzen Laib ist keine Schnittfläche zu sehen.", en: "Holes on each cut face as in Emmental, up to 25 mm across: 0 a Gouda without holes, 8 an Emmental; a whole wheel has no cut face to show them." } },
    colour: { type: "color", label: { de: "Teig", en: "Paste" }, default: "#e9c766",
      describe: { de: "Farbe des Teigs auf den Schnittflächen: Gouda #e9c766, Emmentaler #f0d98a, Brie #f3ead0.", en: "Colour of the paste on the cut faces: Gouda #e9c766, Emmental #f0d98a, Brie #f3ead0." } },
    rindColour: { type: "color", label: { de: "Rinde", en: "Rind" }, default: "#d9a13a",
      describe: { de: "Farbe der Rinde oder des Wachses: Gouda gelb #d9a13a, rotes Wachs #b8322a, Brie weiß #ece6d6, Bergkäse braun #9a6a32.", en: "Colour of the rind or wax: Gouda yellow #d9a13a, red wax #b8322a, Brie white #ece6d6, mountain cheese brown #9a6a32." } },
  },
  presets: {
    gouda: { label: { de: "Gouda", en: "Gouda" }, values: { portion: 360 } },
    "cut-wheel": { label: { de: "Angeschnittener Laib", en: "Cut wheel" }, values: { portion: 300 } },
    "emmental-wedge": { label: { de: "Emmentaler-Stück", en: "Emmental wedge" }, values: { diameter: 0.8, height: 0.16, bulge: 0.4, portion: 30, eyes: 8, colour: "#f0d98a", rindColour: "#b88a3e" } },
    "red-wax": { label: { de: "Roter Wachskäse", en: "Red wax cheese" }, values: { diameter: 0.14, height: 0.07, bulge: 0.8, portion: 270, rindColour: "#b8322a" } },
    brie: { label: { de: "Brie", en: "Brie" }, values: { diameter: 0.3, height: 0.04, bulge: 0, portion: 315, colour: "#f3ead0", rindColour: "#ece6d6" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 3 },
  build(p, seed) {
    const R = p.diameter / 2, h = p.height, A = (Math.min(360, p.portion) * Math.PI) / 180, ganz = p.portion >= 360;
    // Cheese is solid: about 1100 kg/m³
    const rinde = material("paint", p.rindColour, 1, 1100), teig = material("paint", p.colour, 1, 1100);
    // The side: a superellipse from the bottom to the top edge, inset by d at both edges; bulge 0 is almost square
    // (exponent 8, a narrow round), bulge 1 an ellipse over the whole height (exponent 2)
    const d = Math.min(0.3 * R, (0.12 + 0.38 * p.bulge) * h), ex = 2 + 6 * (1 - p.bulge);
    const seite = (s: number) => R - d * (1 - (1 - Math.abs(s) ** ex) ** (1 / ex));
    // Side points, denser at the edges (s = sin θ), from the bottom (s = −1) to the top (s = 1)
    const n = 16, punkte: [number, number][] = [];
    for (let k = 0; k <= n; k++) { const s = Math.sin(-Math.PI / 2 + (Math.PI * k) / n); punkte.push([seite(s), (h * (s + 1)) / 2]); }
    const profil: [number, number][] = [[0.0001, 0], ...punkte, [0.0001, h]];
    // The gap faces +z: the rest of the wheel runs from φ0 to φ0 + A round the back (LatheGeometry: φ = 0 is +z)
    const seg = Math.max(4, Math.round((48 * A) / (2 * Math.PI))), f0 = ganz ? 0 : Math.PI - A / 2;
    // A wedge of half a wheel or less stands centred: the tip sits at the axis, so move it half its depth forward
    const dz = A <= Math.PI ? R / 2 : 0;
    const t = new Parts().add(rinde, new LatheGeometry(profil.map(([r, y]) => new Vector2(r, y)), seg, f0, ganz ? 2 * Math.PI : A).translate(0, 0, dz));

    if (!ganz) {
      // The cut faces: paste inside a rind edge of 2.5 % of the diameter (2–8 mm), seen from the gap
      const w = Math.min(0.008, Math.max(0.002, 0.025 * p.diameter)), yOben = h - w;
      const rAt = (y: number) => {
        // Outer radius of the profile at height y (the side points rise in y)
        let i = 0;
        while (i < n - 1 && y > punkte[i + 1][1]) i++;
        const [r0, y0] = punkte[i], [r1, y1] = punkte[i + 1], q = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
        return r0 + (r1 - r0) * Math.min(1, Math.max(0, q));
      };
      const augen = rng(seed + 1), loch = material("paint", schatten(p.colour), 1, 1100);
      for (const [phi, sign] of [[f0, -1], [f0 + A, 1]] as const) {
        const at = (r: number, y: number, off = 0) => new Vector3(r * Math.sin(phi) + off * sign * Math.cos(phi), y, r * Math.cos(phi) - off * sign * Math.sin(phi) + dz);
        const raus = () => new Vector3(sign * Math.cos(phi), 0, -sign * Math.sin(phi));
        // Rows at every profile height and at the rind lines between y0 and y1: the faces follow the side exactly,
        // so no gap opens at the rounded edges between the cut faces and the rind
        const reihen = (y0: number, y1: number) => [y0, ...[w, yOben, ...punkte.map(([, y]) => y)].sort((a, b) => a - b).filter((y) => y > y0 + 1e-5 && y < y1 - 1e-5), y1];
        const fläche = (y0: number, y1: number, nu: number, f: (u: number, y: number) => Vector3) => {
          const ys = reihen(y0, y1), m = ys.length - 1;
          return grid(nu, m, (u, v) => { const j = Math.min(m - 1, Math.floor(v * m)), q = v * m - j; return f(u, ys[j] + (ys[j + 1] - ys[j]) * q); }, raus);
        };
        // Paste between the rind at the bottom and the top, out to the rind edge on the side
        t.add(teig, fläche(w, yOben, 4, (u, y) => at(u * (rAt(y) - w), y)));
        // Rind: the edge strip along the side, and strips at the bottom and top
        t.add(rinde, fläche(0, h, 1, (u, y) => at(rAt(y) - w + u * w, y)));
        t.add(rinde, fläche(0, w, 4, (u, y) => at(u * (rAt(y) - w), y)));
        t.add(rinde, fläche(yOben, h, 4, (u, y) => at(u * (rAt(y) - w), y)));
        // Eyes: darker discs 0.5 mm proud of the paste, each inside the paste with a margin of its own radius
        for (let k = 0; k < p.eyes; k++) {
          const rho = Math.min(0.0125, 0.18 * h, 0.06 * R) * (0.35 + 0.65 * augen());
          const y = w + rho + (yOben - w - 2 * rho) * augen(), rMax = rAt(y) - w - rho;
          const r = rho + Math.max(0, rMax - rho) * augen();
          if (rMax <= rho || yOben - w <= 2 * rho) continue;
          t.add(loch, grid(10, 1, (u, v) => {
            const a = 2 * Math.PI * u, q = v * rho;
            return at(r + q * Math.cos(a), y + q * Math.sin(a), 0.0005);
          }, raus));
        }
      }
    }
    return t.group();
  },
});

/** The colour of a hole's shadowed hollow: the paste at 72 % brightness. */
function schatten(hex: string): string {
  const c = parseInt(hex.slice(1), 16), k = 0.72;
  const ch = (s: number) => Math.round(((c >> s) & 255) * k).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}
