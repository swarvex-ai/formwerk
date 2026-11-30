import { BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const lighthouse = defineAsset({
  id: "lighthouse", category: "architecture",
  title: { de: "Leuchtturm", en: "Lighthouse" },
  description: {
    de: "Ein Leuchtturm an der Küste: ein nach oben schmaler werdender Turm, rund oder achteckig, auf einem steinernen Sockel, mit Tür, kleinen Fenstern und farbigen Ringen; oben ein Umgang mit Geländer und das verglaste Laternenhaus mit Kuppeldach, darin das Leuchtfeuer, das sich dreht (bewegliches Teil „lens“).",
    en: "A lighthouse on the coast: a tower tapering upwards, round or octagonal, on a stone plinth, with a door, small windows and coloured bands; at the top a gallery with a railing and the glazed lantern room with a domed roof, holding the light, which turns (movable part \"lens\").",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 8, max: 30, step: 0.5, default: 16, unit: "m",
      describe: { de: "Höhe des Turms vom Boden bis zum Umgang, ohne Laternenhaus: 8 bis 10 m für ein Hafenfeuer, 15 bis 20 m an der Küste, 30 m für ein großes Seefeuer.", en: "Height of the tower from the ground to the gallery, without the lantern room: 8 to 10 m for a harbour light, 15 to 20 m on the coast, 30 m for a great sea light." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 1.5, max: 4, step: 0.1, default: 2.6, unit: "m",
      describe: { de: "Radius des Turms am Boden: 1,5 m bei einem schlanken Hafenfeuer, 2,5 bis 3 m üblich, 4 m bei einem mächtigen Turm.", en: "Radius of the tower at the ground: 1.5 m for a slim harbour light, 2.5 to 3 m usual, 4 m for a massive tower." } },
    taper: { type: "number", label: { de: "Verjüngung", en: "Taper" }, min: 0, max: 0.45, step: 0.01, default: 0.3,
      describe: { de: "Um welchen Anteil der Turm oben schmaler ist als unten: 0 für einen geraden Turm, 0,3 üblich, 0,45 für einen schlanken Kegel.", en: "How much narrower the tower is at the top than at the ground, as a share: 0 for a straight tower, 0.3 usual, 0.45 for a slender cone." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["round", "octagonal"], default: "round",
      labels: { round: { de: "Rund", en: "Round" }, octagonal: { de: "Achteckig", en: "Octagonal" } },
      describe: { de: "Ein runder gemauerter Turm oder ein achteckiger mit flachen Seiten, wie ihn viele Holz- und Eisentürme haben.", en: "A round masonry tower, or an octagonal one with flat sides, as many timber and iron towers have." } },
    bands: { type: "integer", label: { de: "Ringe", en: "Bands" }, min: 0, max: 4, default: 2,
      describe: { de: "Zahl der farbigen Ringe um den Turm; der Turm wird in gleich hohe Abschnitte geteilt, abwechselnd hell und farbig: 0 für einen einfarbigen Turm, 2 oder 3 an vielen Küsten.", en: "Number of coloured bands around the tower; the tower is split into sections of equal height, alternating light and coloured: 0 for a plain tower, 2 or 3 on many coasts." } },
    lantern: { type: "number", label: { de: "Laternenhaus", en: "Lantern room" }, min: 1.2, max: 3, step: 0.1, default: 2,
      unit: "m", describe: { de: "Höhe der Verglasung im Laternenhaus: 1,2 m bei einem kleinen Hafenfeuer, 2 m üblich, 3 m bei einem großen Seefeuer.", en: "Height of the glazing in the lantern room: 1.2 m for a small harbour light, 2 m usual, 3 m for a great sea light." } },
    windows: { type: "boolean", default: true, label: { de: "Fenster", en: "Windows" },
      describe: { de: "Kleine Fenster am Turm, eines etwa alle 4 m Höhe, versetzt entlang der Treppe innen.", en: "Small windows in the tower, one about every 4 m of height, staggered along the stairs inside." } },
    color: { type: "color", label: { de: "Turmfarbe", en: "Tower colour" }, default: "#f0ede4",
      describe: { de: "Anstrich des Turms: Weiß ist üblich, Rot #b8322c oder Schwarz für einen einfarbigen Turm.", en: "Paint of the tower: white is usual, red #b8322c or black for a plain tower." } },
    bandColour: { type: "color", label: { de: "Ringfarbe", en: "Band colour" }, default: "#b8322c",
      describe: { de: "Farbe der Ringe: Rot ist üblich, Schwarz #222222 an manchen Küsten.", en: "Colour of the bands: red is usual, black #222222 on some coasts." } },
    trimColour: { type: "color", label: { de: "Eisenfarbe", en: "Ironwork colour" }, default: "#2c3438",
      describe: { de: "Anstrich von Geländer, Laternenhaus, Dach und Tür: Dunkelgrau oder Schwarz ist üblich, Rot #a82a24 an manchen Türmen.", en: "Paint of the railing, lantern room, roof and door: dark grey or black is usual, red #a82a24 on some towers." } },
    light: { type: "color", label: { de: "Licht", en: "Light" }, default: "#ffe7a0",
      describe: { de: "Farbe des Leuchtfeuers: warmes Weiß, Rot #ff4a30 oder Grün #40d070 für Hafeneinfahrten.", en: "Colour of the light: warm white, red #ff4a30 or green #40d070 at harbour entrances." } },
  },
  presets: {
    "harbour-light": { label: { de: "Hafenfeuer", en: "Harbour light" }, values: { height: 9, radius: 1.6, taper: 0.12, shape: "octagonal", bands: 0, lantern: 1.4, color: "#c8382e", light: "#ff4a30" } },
    "striped-coast": { label: { de: "Gestreifter Küstenturm", en: "Striped coast tower" }, values: { height: 24, radius: 3, taper: 0.35, bands: 3, lantern: 2.4 } },
    "black-band": { label: { de: "Schwarzes Band", en: "Black band" }, values: { height: 14, shape: "octagonal", bands: 1, bandColour: "#222222" } },
  },
  rig: { lens: { label: { de: "Leuchtfeuer", en: "Light" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 4500, drawCalls: 5 },
  build(p) {
    const turm = material("paint", p.color), ring = material("paint", p.bandColour), stein = material("stone", "#8c8a84");
    const eisen = material("metal", p.trimColour), licht = material("glow", p.light);
    const t = new Parts(), H = p.height, R0 = p.radius, R1 = R0 * (1 - p.taper), P = 0.5;
    // Round towers use 32 sides; the octagon is turned so a flat face looks along +z
    const n = p.shape === "round" ? 32 : 8, dreh = Math.PI / n, cos = Math.cos(Math.PI / n);
    const r = (y: number) => R0 + ((R1 - R0) * (y - P)) / (H - P);
    const schale = (y0: number, y1: number, d: number) => turned([[r(y0) + d, y0], [r(y1) + d, y1]], n).rotateY(dreh);

    // A stone plinth, the painted tower on it, and the bands as a thin shell over it
    t.add(stein, turned([[0.001, 0], [R0 + 0.5, 0], [R0 + 0.5, P - 0.08], [R0 + 0.42, P], [0.001, P]], n).rotateY(dreh));
    t.add(turm, schale(P, H, 0));
    t.add(turm, turned([[r(H), H], [0.001, H]], n).rotateY(dreh));
    const teile = 2 * p.bands + 1, h = (H - P) / teile;
    for (let i = 1; i < teile; i += 2) t.add(ring, schale(P + i * h, P + (i + 1) * h, 0.012));

    // The door at the front and small windows, each a dark frame set into the wall on a flat face
    const vorn = (y: number, w: number, hh: number, a: number) => {
      const d = r(y) * cos;
      t.add(eisen, new BoxGeometry(w, hh, 0.16).translate(0, y, d).rotateY(a));
    };
    vorn(P + 1.05, 0.95, 2.1, 0);
    if (p.windows) {
      const zahl = Math.floor((H - P - 3) / 4);
      for (let i = 0; i < zahl; i++) vorn(P + 4 + i * 4, 0.5, 0.8, ((3 * (i + 1)) % 8) * (Math.PI / 4));
    }

    // Corbels widening into the gallery deck, a railing of posts and two rings
    const G = R1 + 0.8, deck = H + 0.5;
    t.add(stein, turned([[R1 - 0.05, H - 0.6], [G, deck - 0.25], [G, deck], [0.001, deck]], n).rotateY(dreh));
    const pfosten = Math.max(16, Math.round(G * 6));
    for (let i = 0; i < pfosten; i++) {
      const a = (i / pfosten) * Math.PI * 2;
      t.add(eisen, new BoxGeometry(0.04, 1, 0.04).translate(Math.sin(a) * (G - 0.08), deck + 0.5, Math.cos(a) * (G - 0.08)));
    }
    for (const y of [deck + 1, deck + 0.5]) t.add(eisen, new TorusGeometry(G - 0.08, 0.025, 6, 48).rotateX(Math.PI / 2).translate(0, y, 0));

    // The lantern room: an iron base wall, astragals of the clear glazing and a middle bar, a top ring, a domed roof with a vent ball and a rod
    const L = Math.min(R1 * 0.75, 1.6), W = deck + 0.8, D = W + p.lantern;
    t.add(eisen, new CylinderGeometry(L, L, W - deck, 16).translate(0, (deck + W) / 2, 0));
    t.add(eisen, new TorusGeometry(L - 0.02, 0.02, 4, 32).rotateX(Math.PI / 2).translate(0, W + p.lantern / 2, 0));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      t.add(eisen, new BoxGeometry(0.06, p.lantern, 0.06).translate(0, W + p.lantern / 2, L - 0.02).rotateY(a));
    }
    t.add(eisen, turned([[L + 0.08, D], [L + 0.08, D + 0.12], [0.001, D + 0.12]], 16));
    const kuppel: [number, number][] = [];
    for (let k = 0; k <= 6; k++) { const w = (k / 6) * (Math.PI / 2); kuppel.push([(L + 0.05) * Math.cos(w), D + 0.12 + L * 0.7 * Math.sin(w)]); }
    t.add(eisen, turned(kuppel, 16));
    const top = D + 0.12 + L * 0.7;
    t.add(eisen, new SphereGeometry(0.16, 12, 8).translate(0, top + 0.12, 0));
    t.add(eisen, new CylinderGeometry(0.015, 0.015, 0.9, 6).translate(0, top + 0.6, 0));

    // The light on a pedestal; the lens turns about the tower's axis, its two bull's-eyes throw the beams
    const ped = Math.min(0.6, p.lantern * 0.3), lh = Math.min(0.9, p.lantern * 0.45), lr = Math.min(0.4, L * 0.45);
    t.add(eisen, new CylinderGeometry(0.12, 0.2, ped, 12).translate(0, W + ped / 2, 0));
    const lm = t.moving("lens", 0, W + ped, 0), ly = W + ped + lh / 2;
    lm.add(licht, new CylinderGeometry(lr, lr, lh, 16).translate(0, ly, 0));
    for (const s of [-1, 1]) lm.add(licht, new SphereGeometry(lh * 0.38, 12, 8).scale(1, 1, 0.45).translate(0, ly, s * lr));
    return t.group();
  },
});
