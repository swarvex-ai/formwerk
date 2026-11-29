import { CatmullRomCurve3, CircleGeometry, CylinderGeometry, TubeGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const wateringCan = defineAsset({
  id: "watering-can", category: "props",
  title: { de: "Gießkanne", en: "Watering can" },
  description: {
    de: "Eine Gießkanne aus Blech für Gärten, Gewächshäuser und Friedhöfe: ein runder Körper mit Einfüllöffnung, ein langes Ausgussrohr mit Brause und ein Henkel hinten oder über dem Körper.",
    en: "A sheet-metal watering can for gardens, greenhouses and graveyards: a round body with a filling opening, a long spout with a rose and a handle at the back or over the top.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.18, max: 0.4, step: 0.01, default: 0.28, unit: "m",
      describe: { de: "Höhe des Körpers ohne Henkel: 0,18 m eine kleine Zimmerkanne, 0,28 m eine Gartenkanne mit 10 Litern, 0,38 m eine große Kanne.", en: "Height of the body without the handle: 0.18 m a small indoor can, 0.28 m a 10-litre garden can, 0.38 m a large can." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.07, max: 0.15, step: 0.005, default: 0.11, unit: "m",
      describe: { de: "Radius des runden Körpers: 0,07 m eine Zimmerkanne, 0,11 m eine Gartenkanne, 0,14 m eine bauchige große Kanne.", en: "Radius of the round body: 0.07 m an indoor can, 0.11 m a garden can, 0.14 m a large, round can." } },
    spoutLength: { type: "number", label: { de: "Rohrlänge", en: "Spout length" }, min: 0.2, max: 0.6, step: 0.01, default: 0.38, unit: "m",
      describe: { de: "Länge des Ausgussrohrs vom Körper bis zur Spitze: 0,2 m kurz, 0,38 m üblich, 0,55 m ein langes Rohr für Gewächshäuser.", en: "Length of the spout from the body to its tip: 0.2 m short, 0.38 m usual, 0.55 m a long greenhouse spout." } },
    spoutAngle: { type: "number", label: { de: "Rohrwinkel", en: "Spout angle" }, min: 25, max: 60, step: 1, default: 40, unit: "°",
      describe: { de: "Wie steil das Rohr nach oben zeigt, gegen die Waagerechte: 25° flach, 40° üblich, 60° steil.", en: "How steeply the spout rises from the horizontal: 25° flat, 40° usual, 60° steep." } },
    handle: { type: "choice", label: { de: "Henkel", en: "Handle" }, options: ["back", "top"], labels: { back: { de: "Hinten", en: "Back" }, top: { de: "Oben", en: "Top" } }, default: "back",
      describe: { de: "Ein Bügel hinten von der Oberseite bis zur Wand wie an der klassischen Gartenkanne, oder ein Bügel über den Körper von hinten nach vorn.", en: "A loop at the back from the top down to the wall like on a classic garden can, or a bow over the body from back to front." } },
    rose: { type: "boolean", label: { de: "Brause", en: "Rose" }, default: true,
      describe: { de: "Eine Brause mit breiter Lochplatte auf der Rohrspitze, die das Wasser fein verteilt; ohne sie endet das Rohr offen.", en: "A rose with a wide perforated face on the spout tip that spreads the water; without it the spout ends open." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#9a9ea4",
      describe: { de: "Farbe des Blechs: verzinkt #9a9ea4, grün lackiert #3f6b3a, Kupfer #b0703a.", en: "Colour of the metal: galvanised #9a9ea4, painted green #3f6b3a, copper #b0703a." } },
  },
  presets: {
    garden: { label: { de: "Gartenkanne", en: "Garden can" }, values: { handle: "back", rose: true } },
    painted: { label: { de: "Grün lackiert", en: "Painted green" }, values: { handle: "top", colour: "#3f6b3a" } },
    indoor: { label: { de: "Zimmerkanne", en: "Indoor can" }, values: { height: 0.18, radius: 0.07, spoutLength: 0.3, spoutAngle: 30, rose: false, colour: "#b0703a" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 2500, drawCalls: 2 },
  build(p, seed) {
    const z = rng(seed), h = p.height, r = p.radius, seg = 32, blech = material("metal", p.colour);
    const t = new Parts();

    // Body: round sheet-metal can, a turned profile with a rounded heel and shoulder, turned a random amount about y
    const k = Math.min(0.012, 0.12 * r), sh = Math.min(0.03, 0.12 * h), rc = 0.36 * r;
    const profil: [number, number][] = [[0, 0], [r - k, 0]];
    for (let i = 1; i <= 3; i++) { const a = (i / 3) * Math.PI / 2; profil.push([r - k + k * Math.sin(a), k - k * Math.cos(a)]); }
    const yw = h - sh - 0.012;
    profil.push([r, yw]);
    for (let i = 1; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; profil.push([r - sh + sh * Math.cos(a), yw + sh * Math.sin(a)]); }
    profil.push([rc + 0.002, h], [0, h]);
    t.add(blech, turned(profil, seg).rotateY(z() * Math.PI));

    // Collar around the filling opening, with a dark disc inside it
    const ch = Math.min(0.03, 0.1 * h);
    t.add(blech, turned([[rc, h - 0.004], [rc, h + ch], [rc + 0.003, h + ch + 0.002], [rc - 0.003, h + ch + 0.003], [rc - 0.003, h + 0.004], [0, h + 0.004]], seg));
    t.add(material("paint", "#1c2024", 1, undefined, { plain: true }), new CircleGeometry(rc - 0.0035, seg).rotateX(-Math.PI / 2).translate(0, h + 0.006, 0));

    // Spout: a tapered tube rising from low on the wall, its open lower end sits inside the wall and never shows
    const a = (p.spoutAngle * Math.PI) / 180, dir = new Vector3(0, Math.sin(a), Math.cos(a));
    const fuss = new Vector3(0, Math.max(0.03, 0.16 * h), r - 0.02), L = p.spoutLength + 0.02;
    const spitze = fuss.clone().addScaledVector(dir, L);
    const r0 = Math.max(0.012, 0.16 * r), r1 = Math.max(0.007, 0.5 * r0);
    const tilt = <G extends { rotateX(angle: number): G; translate(x: number, y: number, z: number): G }>(g: G, at: Vector3): G => g.rotateX(Math.PI / 2 - a).translate(at.x, at.y, at.z);
    t.add(blech, tilt(new CylinderGeometry(r1, r0, L, 16, 1, true), fuss.clone().addScaledVector(dir, L / 2)));

    // Strut: a level stay from the wall up to the spout, only when it clears the body
    const ys = Math.min(0.7 * h, fuss.y + 0.55 * L * Math.sin(a)), ts = (ys - fuss.y) / Math.sin(a), zs = fuss.z + ts * Math.cos(a);
    if (zs > r + 0.015) {
      t.add(blech, new CylinderGeometry(0.004, 0.004, zs - r + 0.004, 8).rotateX(Math.PI / 2).translate(0, ys, (zs + r - 0.004) / 2));
    }

    // Rose: a flared bell with a flat face on the spout tip, or an open lip without it
    const rr = Math.max(0.022, 0.3 * r), lr = 1.1 * rr;
    if (p.rose) {
      t.add(blech, tilt(turned([[r1 - 0.001, -0.01], [r1 + 0.002, 0], [0.55 * rr, 0.55 * lr], [rr, 0.92 * lr], [rr, lr], [0, lr]], 20), spitze));
    } else {
      t.add(blech, tilt(turned([[r1 - 0.001, -0.01], [r1 + 0.002, 0], [r1 + 0.002, 0.008], [r1 - 0.002, 0.008]], 16), spitze));
    }

    // Handle: a D loop at the back from the top down to the wall, or a bow over the top from back to front
    const punkte: [number, number][] = p.handle === "back"
      ? [[h - 0.004, -0.55 * r], [h + 0.02, -0.85 * r], [0.86 * h, -r - 0.05], [0.56 * h, -r - 0.045], [0.32 * h, -r + 0.006]]
      : [[h - 0.6 * sh, -0.85 * r], [h + 0.07, -0.6 * r], [h + 0.1, 0], [h + 0.07, 0.6 * r], [h - 0.6 * sh, 0.85 * r]];
    t.add(blech, new TubeGeometry(new CatmullRomCurve3(punkte.map(([y, zz]) => new Vector3(0, y, zz))), 28, Math.max(0.007, 0.07 * r), 8, false));

    return t.group();
  },
});
