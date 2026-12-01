import { SphereGeometry, Vector3 } from "three";
import { grid, turned } from "../shapes";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";

export const barberPole = defineAsset({
  id: "barber-pole", category: "props",
  title: { de: "Barbierstange", en: "Barber pole" },
  description: { de: "Eine Barbierstange auf einem Standfuß: ein Zylinder mit schraubenförmigen Streifen in Rot, Weiß und Blau oder Rot und Weiß zwischen zwei Metallkappen, oben eine Kugel, Kuppel oder Spitze; der Streifenzylinder dreht sich.", en: "A barber pole on a stand: a cylinder with helical stripes in red, white and blue or red and white between two metal caps, topped with a ball, dome or spire; the striped cylinder turns." },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.9, max: 2.4, step: 0.05, default: 1.8, unit: "m",
      describe: { de: "Höhe vom Boden bis zur Spitze: 0,9 m auf einer Theke oder Treppenstufe, 1,8 m vor einem Laden, 2,4 m an einer breiten Straße.", en: "Height from the floor to the top: 0.9 m on a counter or a step, 1.8 m outside a shop, 2.4 m along a wide street." } },
    length: { type: "number", label: { de: "Streifenlänge", en: "Stripe length" }, min: 0.3, max: 1.2, step: 0.05, default: 0.7, unit: "m",
      describe: { de: "Länge des gestreiften Zylinders: 0,3 m kurz und gedrungen, 0,7 m üblich, 1,2 m lang; bei einer niedrigen Stange bleibt er so kurz, dass noch ein Stück Pfosten bleibt.", en: "Length of the striped cylinder: 0.3 m short and stubby, 0.7 m usual, 1.2 m long; on a low pole it stays short enough to leave some post below." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.05, max: 0.15, step: 0.005, default: 0.09, unit: "m",
      describe: { de: "Radius des Streifenzylinders: 0,05 m schlank, 0,09 m üblich, 0,15 m dick wie eine Ladensäule; Kappen, Fuß und Spitze wachsen mit, und bei einer niedrigen Stange bleibt er schmaler.", en: "Radius of the striped cylinder: 0.05 m slim, 0.09 m usual, 0.15 m thick like a shop column; caps, foot and top grow with it, and on a low pole it stays slimmer." } },
    turns: { type: "number", label: { de: "Windungen", en: "Turns" }, min: 1.5, max: 6, step: 0.5, default: 3,
      describe: { de: "Wie oft sich jeder Streifen um den Zylinder windet: 1,5 steile Streifen, 3 üblich, 6 flache, dichte Streifen; wird der Zylinder kürzer, als die Streifenlänge sagt, windet er sich seltener und die Streifen behalten ihre Neigung.", en: "How often each stripe winds around the cylinder: 1.5 steep stripes, 3 usual, 6 flat, tight stripes; where the cylinder comes out shorter than the stripe length asks, it winds fewer times and the stripes keep their slope." } },
    bands: { type: "integer", label: { de: "Streifensätze", en: "Stripe sets" }, min: 1, max: 3, default: 2,
      describe: { de: "Wie viele Sätze Streifen nebeneinander um den Zylinder laufen: 1 breite Streifen, 2 üblich, 3 schmale.", en: "How many sets of stripes run side by side around the cylinder: 1 wide stripes, 2 usual, 3 narrow." } },
    pattern: { type: "choice", label: { de: "Farben", en: "Colours" }, options: ["red-white-blue", "red-white"], default: "red-white-blue",
      labels: { "red-white-blue": { de: "Rot, Weiß, Blau", en: "Red, white, blue" }, "red-white": { de: "Rot und Weiß", en: "Red and white" } },
      describe: { de: "Rot, Weiß und Blau mit Weiß zwischen den Farben wie in Amerika, oder nur Rot und Weiß wie in Europa.", en: "Red, white and blue with white between the colours as in America, or only red and white as in Europe." } },
    top: { type: "choice", label: { de: "Spitze", en: "Top" }, options: ["ball", "dome", "spire"], default: "ball",
      labels: { ball: { de: "Kugel", en: "Ball" }, dome: { de: "Kuppel", en: "Dome" }, spire: { de: "Spitze", en: "Spire" } },
      describe: { de: "Eine Kugel auf einem Hals wie bei alten Stangen, eine flache Kuppel, oder eine gedrechselte Spitze.", en: "A ball on a neck like on old poles, a flat dome, or a turned spire." } },
    red: { type: "color", label: { de: "Rot", en: "Red" }, default: "#b3202a",
      describe: { de: "Farbe der roten Streifen: #b3202a kräftiges Rot, #8e2a2a verblasst.", en: "Colour of the red stripes: #b3202a strong red, #8e2a2a faded." } },
    blue: { type: "color", label: { de: "Blau", en: "Blue" }, default: "#24418f",
      describe: { de: "Farbe der blauen Streifen (nur bei Rot, Weiß, Blau): #24418f dunkelblau, #3d6fc2 hell.", en: "Colour of the blue stripes (red, white and blue only): #24418f dark blue, #3d6fc2 light." } },
    metal: { type: "color", label: { de: "Metall", en: "Metal" }, default: "#b08a3e",
      describe: { de: "Farbe von Fuß, Pfosten, Kappen und Spitze: #b08a3e Messing, #c9cdd2 Chrom, #2b2f33 schwarz lackiert.", en: "Colour of the foot, post, caps and top: #b08a3e brass, #c9cdd2 chrome, #2b2f33 painted black." } },
  },
  presets: {
    american: { label: { de: "Amerikanisch", en: "American" }, values: { pattern: "red-white-blue", top: "ball" } },
    european: { label: { de: "Europäisch", en: "European" }, values: { pattern: "red-white", top: "spire", bands: 1, turns: 2.5 } },
    "shop-column": { label: { de: "Ladensäule", en: "Shop column" }, values: { height: 2.2, length: 1.1, radius: 0.14, top: "dome", metal: "#c9cdd2" } },
    "counter-pole": { label: { de: "Thekenstange", en: "Counter pole" }, values: { height: 0.9, length: 0.4, radius: 0.06, turns: 2 } },
  },
  rig: { stripes: { label: { de: "Streifen", en: "Stripes" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 16000, drawCalls: 4 },
  build(p) {
    const metall = material("metal", p.metal), rot = material("paint", p.red), weiss = material("paint", "#efeae0");
    const blau = material("paint", p.blue), t = new Parts();
    // On a low pole the radius stays small enough to leave room for foot, caps, top and stripes
    const h = p.height, R = Math.min(p.radius, (h - 0.37) / 4), rc = R + 0.012, rp = 0.3 * R + 0.012;
    // Foot, caps and top scale with the radius; the stripes take what is left above a short post
    const fH = 0.06 + 0.5 * R, cH = 0.03 + 0.45 * R, tH = p.top === "ball" ? 1.9 * R : p.top === "dome" ? 0.75 * R : 2.6 * R;
    const S = Math.max(0.2, Math.min(p.length, h - fH - 2 * cH - tH - 0.12));
    const y0 = h - tH - cH - S - cH, y1 = y0 + cH, y2 = y1 + S;
    // A round foot: a plinth with a chamfer, a torus and a cove up into the post
    const Rb = Math.max(0.12, 1.9 * R);
    t.add(metall, turned([[0.001, 0], [Rb, 0], [Rb, fH * 0.18], [Rb * 0.94, fH * 0.26], [Rb * 0.8, fH * 0.34], [Rb * 0.78, fH * 0.44],
      [Rb * 0.6, fH * 0.52], [Rb * 0.4, fH * 0.66], [rp * 1.3, fH * 0.86], [rp * 1.3, fH], [rp, fH], [0.001, fH]], 32));
    // The post with a ring halfway up
    t.add(metall, turned([[rp, 0], [rp, y0 + 0.002 - fH]], 24, 0, fH - 0.002, 0));
    const ym = (fH + y0) / 2;
    if (y0 - fH > 0.1) t.add(metall, turned([[rp, 0], [rp * 1.35, 0.008], [rp * 1.35, 0.022], [rp, 0.03]], 24, 0, ym - 0.015, 0));
    // The caps flare from the post to just wider than the stripes and reach 1 cm over them
    const kappe = (unten: boolean) => {
      const prof: [number, number][] = [[rp, 0], [rp * 1.25, cH * 0.15], [rc * 0.7, cH * 0.35], [rc * 0.92, cH * 0.55], [rc, cH * 0.7],
        [rc, cH + 0.01], [R - 0.004, cH + 0.01], [0.001, cH + 0.01]];
      const g = turned(unten ? prof : prof.map(([r, y]): [number, number] => [r, cH - y]).reverse(), 32);
      return unten ? g.translate(0, y0, 0) : g.translate(0, y2, 0);
    };
    t.add(metall, kappe(true));
    t.add(metall, kappe(false));
    const yt = y2 + cH - 0.002;
    if (p.top === "ball") {
      t.add(metall, turned([[rc * 0.6, 0], [rp, 0.25 * R], [rp, 0.5 * R]], 24, 0, yt, 0));
      t.add(metall, new SphereGeometry(0.7 * R, 24, 12).translate(0, h - 0.7 * R, 0));
    } else if (p.top === "dome") {
      t.add(metall, new SphereGeometry(rc * 0.9, 32, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, (tH + 0.002) / (rc * 0.9), 1).translate(0, yt, 0));
    } else {
      const s = tH + 0.002;
      t.add(metall, turned([[rc * 0.75, 0], [rc * 0.55, 0.12 * s], [rp * 1.6, 0.3 * s], [rp * 0.8, 0.42 * s], [rp * 1.1, 0.5 * s],
        [rp * 0.55, 0.85 * s], [0.001, s]], 24, 0, yt, 0));
    }
    // Helical stripes: each set is red and white (and blue and white), each band a strip of the cylinder
    const farben = p.pattern === "red-white" ? [rot, weiss] : [rot, weiss, blau, weiss], N = farben.length * p.bands;
    // A shortened cylinder keeps the slope of the stripes, so it winds fewer times
    const tw = (p.turns * S) / p.length, nu = Math.max(2, Math.ceil(48 / N)), nv = Math.ceil(16 * tw + 8);
    const streifen = t.moving("stripes", 0, y1, 0), raus = (q: Vector3) => new Vector3(q.x, 0, q.z);
    for (let k = 0; k < N; k++) {
      const a0 = (2 * Math.PI * k) / N;
      streifen.add(farben[k % farben.length], grid(nu, nv, (u, v) => {
        const a = a0 + (2 * Math.PI * u) / N + 2 * Math.PI * tw * v;
        return new Vector3(R * Math.cos(a), y1 - 0.01 + (S + 0.02) * v, R * Math.sin(a));
      }, raus));
    }
    return t.cylinder(Math.max(Rb, rc), h).group();
  },
});
