import { CylinderGeometry, SphereGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const brewKettle = defineAsset({
  id: "brew-kettle", category: "props",
  title: { de: "Braukessel", en: "Brew kettle" },
  description: {
    de: "Ein kupferner Braukessel für Brauerei, Klosterküche und Hofbrauhaus: ein runder Kessel mit gerundetem Boden und Wulstrand, vorn unten ein Zapfhahn mit Hebel. Er steht auf vier eisernen Beinen über einem Brenner oder ist in einen gemauerten Feuersockel mit Feuertür eingesetzt. Oben liegt ein flacher Deckel mit Knauf oder eine hohe Haube mit Dunstrohr; beide klappen nach hinten auf (bewegliches Teil „lid“).",
    en: "A copper brew kettle for breweries, monastery kitchens and farm brewhouses: a round kettle with a rounded bottom and a rolled rim, a tap with a lever low at the front. It stands on four iron legs over a burner or is set into a brick firebox with a fire door. On top sits a flat lid with a knob or a tall hood with a vapour stack; both swing open towards the back (movable part \"lid\").",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.4, max: 1.4, step: 0.02, default: 0.8, unit: "m",
      describe: { de: "Durchmesser des Kessels: 0,4 m ein Topf für 50 Liter zum Hausbrauen, 0,8 m ein Hofbraukessel für etwa 300 Liter, 1,4 m ein Sudkessel einer kleinen Brauerei.", en: "Diameter of the kettle: 0.4 m a 50-litre pot for home brewing, 0.8 m a farm brew kettle for about 300 litres, 1.4 m the copper of a small brewery." } },
    height: { type: "number", label: { de: "Kesselhöhe", en: "Kettle height" }, min: 0.4, max: 1.4, step: 0.02, default: 0.7, unit: "m",
      describe: { de: "Höhe der Kesselwand vom Boden bis zum Rand: 0,4 m ein flacher Kessel, 0,7 m üblich, 1,4 m ein hoher Sudkessel.", en: "Height of the kettle wall from the bottom to the rim: 0.4 m a shallow kettle, 0.7 m usual, 1.4 m a tall brewing copper." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Stand" }, options: ["legs", "firebox"],
      labels: { legs: { de: "Eisenbeine", en: "Iron legs" }, firebox: { de: "Feuersockel", en: "Firebox" } }, default: "legs",
      describe: { de: "Eisenbeine: vier Beine mit einem Ring um den Kessel und einem Brenner auf einem Kreuz darunter; Feuersockel: ein runder gemauerter Sockel mit eiserner Feuertür vorn, in den der Kessel eingesetzt ist.", en: "Iron legs: four legs with a ring round the kettle and a burner on a cross below it; firebox: a round brick base with an iron fire door at the front, with the kettle set into it." } },
    standHeight: { type: "number", label: { de: "Unterbauhöhe", en: "Stand height" }, min: 0.2, max: 0.8, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Wie hoch der Kesselboden über dem Fußboden steht: 0,2 m ein flacher Brenner, 0,45 m üblich, 0,8 m ein hoher Feuersockel.", en: "How high the kettle bottom stands above the floor: 0.2 m over a low burner, 0.45 m usual, 0.8 m on a tall firebox." } },
    top: { type: "choice", label: { de: "Deckel", en: "Top" }, options: ["lid", "hood"],
      labels: { lid: { de: "Flacher Deckel", en: "Flat lid" }, hood: { de: "Haube", en: "Hood" } }, default: "lid",
      describe: { de: "Ein flach gewölbter Deckel mit Knauf, der bis 100° aufklappt, oder eine hohe Haube mit Dunstrohr wie auf einer Sudpfanne, die bis 60° aufklappt.", en: "A shallow domed lid with a knob that opens up to 100°, or a tall hood with a vapour stack as on a brewery copper, which opens up to 60°." } },
    tap: { type: "boolean", label: { de: "Zapfhahn", en: "Tap" }, default: true,
      describe: { de: "Ein Zapfhahn vorn unten am Kessel: ein kurzes Rohr, ein Ventil mit Hebel und ein Auslauf nach unten, um die Würze abzulassen.", en: "A tap low at the front of the kettle: a short pipe, a valve with a lever and an outlet pointing down, for running off the wort." } },
    copper: { type: "color", label: { de: "Kessel", en: "Kettle" }, default: "#b8693c",
      describe: { de: "Farbe von Kessel und Deckel: blankes Kupfer #b8693c, dunkel angelaufen #7a4a30, Edelstahl #b8bcc0.", en: "Colour of the kettle and the lid: bright copper #b8693c, dark tarnished #7a4a30, stainless steel #b8bcc0." } },
    iron: { type: "color", label: { de: "Eisen", en: "Iron" }, default: "#2c2b2a",
      describe: { de: "Farbe von Beinen, Ringen, Brenner, Ventil, Scharnieren und Feuertür: geschwärztes Eisen #2c2b2a, rot lackiert #7a2a22.", en: "Colour of the legs, rings, burner, valve, hinges and fire door: blackened iron #2c2b2a, painted red #7a2a22." } },
    brick: { type: "color", label: { de: "Mauerwerk", en: "Brickwork" }, default: "#8a4a34",
      describe: { de: "Farbe des Feuersockels: roter Ziegel #8a4a34, verrußt #4a3a34, heller Sandstein #a89a7a.", en: "Colour of the firebox: red brick #8a4a34, sooted #4a3a34, light sandstone #a89a7a." } },
  },
  presets: {
    brewhouse: { label: { de: "Sudhaus", en: "Brewhouse" }, values: { diameter: 1.3, height: 1, stand: "firebox", standHeight: 0.55, top: "hood" } },
    "village-copper": { label: { de: "Dorfbraukessel", en: "Village copper" }, values: { diameter: 0.7, height: 0.6, stand: "firebox", standHeight: 0.4, copper: "#7a4a30", brick: "#4a3a34" } },
    homebrew: { label: { de: "Hausbrauer", en: "Home brewer" }, values: { diameter: 0.44, height: 0.46, standHeight: 0.3, copper: "#b8bcc0" } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 100 } },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    const kupfer = material("metal", p.copper, 1, 6000), eisen = material("iron", p.iron, 3, 7800, { rust: 0.15 });
    const t = new Parts(), seg = 48;
    const R = p.diameter / 2, H = p.height, y0 = p.standHeight, w = 0.006, k = 0.15 * R;
    const yr = y0 + H, rolle = 0.008 + 0.006 * R;

    // The kettle: a flat bottom, a rounded edge of 0.15 R and a straight wall, open inside down to the bottom
    const aussen: [number, number][] = [[0, y0]];
    for (let i = 0; i <= 6; i++) { const a = (i / 6) * (Math.PI / 2); aussen.push([R - k + k * Math.sin(a), y0 + k - k * Math.cos(a)]); }
    aussen.push([R, yr]);
    const innen: [number, number][] = [[R - w, yr], [R - w, y0 + k], [0, y0 + w]];
    t.add(kupfer, turned([...aussen, ...innen], seg));
    // The rolled rim round the top of the wall; the lid rests on it
    t.add(kupfer, new TorusGeometry(R - w / 2, rolle, 8, seg).rotateX(Math.PI / 2).translate(0, yr, 0));

    // Two rows of rivets: along the seam over the rounded bottom and round the middle of the wall
    const zahl = Math.round((2 * Math.PI * R) / 0.07);
    for (const yn of [y0 + k + 0.03, y0 + 0.6 * H]) for (let i = 0; i < zahl; i++) {
      const a = ((i + 0.5) / zahl) * 2 * Math.PI;
      t.add(kupfer, new SphereGeometry(0.007, 6, 4).translate(Math.sin(a) * R, yn, Math.cos(a) * R));
    }
    // Two hinge knuckles at the back, just under the rim
    for (const s of [-1, 1]) t.add(eisen, new CylinderGeometry(0.012, 0.012, 0.06, 10).rotateZ(Math.PI / 2).translate(s * 0.3 * R, yr, -R - rolle - 0.006));

    let fussR = R + 0.025;
    if (p.stand === "legs") {
      // Four square legs touching the wall at 45°, so the tap at the front sits between two of them
      const b = 0.045, rl = R + b / 2, hl = y0 + 0.5 * H;
      for (let i = 0; i < 4; i++) {
        const a = Math.PI / 4 + (i * Math.PI) / 2;
        t.add(eisen, rounded(b, hl, b, 0.006, Math.cos(a) * rl, hl / 2, Math.sin(a) * rl));
      }
      // A ring round the kettle through the legs and a cross brace near the floor carrying the burner
      t.add(eisen, new TorusGeometry(rl, 0.012, 8, seg).rotateX(Math.PI / 2).translate(0, y0 + 0.42 * H, 0));
      const yk = Math.max(0.04, 0.25 * y0), lang = 2 * rl;
      for (const s of [-1, 1]) t.add(eisen, rounded(lang, 0.03, 0.03, 0.004, 0, yk, 0).rotateY(s * Math.PI / 4));
      // The burner: a low cast ring with a hub on the cross, its top well under the kettle bottom
      const br = 0.45 * R, bh = Math.min(0.06, 0.5 * (y0 - yk - 0.015));
      t.add(eisen, turned([[0, 0], [br, 0], [br, bh * 0.7], [br * 0.8, bh], [br * 0.2, bh], [br * 0.15, bh * 0.6], [0, bh * 0.6]], 32, 0, yk + 0.015, 0));
      fussR = rl + b / 2;
    } else {
      // The firebox: a round brick base 8 cm wider than the kettle; the kettle sits in its top up to a tenth of its height
      const stein = material("stone", p.brick, 2, 1800), Ro = R + 0.08, hm = y0 + 0.1 * H;
      t.add(stein, turned([[0, 0], [Ro, 0], [Ro, hm], [R + 0.002, hm], [R + 0.002, y0], [0, y0]], seg));
      // The iron fire door at the front, its back sunk into the curve of the brickwork
      const dw = Math.min(0.5 * Ro, 0.4), dh = Math.min(0.6 * y0, 0.4), sag = Ro - Math.sqrt(Ro * Ro - (dw / 2) ** 2);
      t.add(eisen, rounded(dw, dh, 0.03 + sag, 0.008, 0, 0.12 * y0 + dh / 2, Ro - (0.03 + sag) / 2 + 0.012));
      t.add(eisen, rounded(0.1 * dw + 0.04, 0.02, 0.03, 0.006, 0, 0.12 * y0 + dh * 0.55, Ro + 0.02));
      fussR = Ro;
    }

    if (p.tap) {
      // The tap low at the front: a copper pipe out of the wall, an iron valve, a lever across and an outlet down
      const yt = y0 + Math.max(k, 0.12 * H) + 0.05;
      t.add(kupfer, new CylinderGeometry(0.014, 0.014, 0.08, 12).rotateX(Math.PI / 2).translate(0, yt, R + 0.03));
      t.add(eisen, new SphereGeometry(0.026, 12, 8).translate(0, yt, R + 0.075));
      t.add(eisen, rounded(0.12, 0.014, 0.014, 0.004, 0.04, yt + 0.03, R + 0.075));
      t.add(eisen, new CylinderGeometry(0.004, 0.004, 0.03, 6).translate(0, yt + 0.018, R + 0.075));
      t.add(kupfer, new CylinderGeometry(0.012, 0.012, 0.06, 12).translate(0, yt - 0.045, R + 0.075));
    }

    // The lid or hood, hinged at the back on the knuckles; its geometry rests on the rolled rim
    const Rl = R + rolle, yl = yr + rolle * 0.5;
    // The lid is drawn solid but is a thin copper shell, so it gets an effective density
    const blech = material("metal", p.copper, 1, 900);
    const deckel = t.moving("lid", 0, yr, -R - rolle - 0.006, p.top === "hood" ? { max: 60 } : undefined);
    if (p.top === "lid") {
      const hub = 0.18 * R, prof: [number, number][] = [[0, 0], [Rl, 0], [Rl, 0.012]];
      for (let i = 1; i <= 8; i++) { const a = (i / 8) * (Math.PI / 2); prof.push([Math.max(0.03, Rl * Math.cos(a)), 0.012 + hub * Math.sin(a)]); }
      prof.push([0.03, hub + 0.012], [0.02, hub + 0.03], [0.035, hub + 0.05], [0.02, hub + 0.065], [0, hub + 0.065]);
      deckel.add(blech, turned(prof, seg, 0, yl, 0));
    } else {
      // A tall hood drawn in like a bell to a collar, with the vapour stack rising from it and a cap on top
      const hh = 0.6 * R + 0.15, rs = Math.max(0.035, 0.1 * R), ls = Math.max(0.25, 0.45 * H);
      const prof: [number, number][] = [[0, 0], [Rl, 0], [Rl, 0.02]];
      for (let i = 1; i <= 10; i++) { const u = i / 10; prof.push([rs + 0.02 + (Rl - rs - 0.02) * Math.cos(u * Math.PI / 2) ** 1.4, 0.02 + (hh - 0.02) * Math.sin(u * Math.PI / 2)]); }
      prof.push([rs, hh], [rs, hh + ls], [rs + 0.015, hh + ls], [rs + 0.015, hh + ls + 0.02], [rs * 0.4, hh + ls + 0.02 + 1.2 * rs], [0, hh + ls + 0.02 + 1.2 * rs]);
      deckel.add(blech, turned(prof, seg, 0, yl, 0));
    }
    return t.cylinder(fussR, yr + rolle).group();
  },
});
