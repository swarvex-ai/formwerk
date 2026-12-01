import { BoxGeometry, CylinderGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

export const observatory = defineAsset({
  id: "observatory", category: "architecture",
  title: { de: "Sternwarte", en: "Observatory" },
  description: {
    de: "Eine kleine Sternwarte: ein runder Turm aus Bruchstein oder verputzt, mit Tür und Stufe, darauf eine Kuppel mit einem Spalt vom Rand bis über den Scheitel. Ein Schieber schließt den Spalt oder gleitet nach hinten über die Kuppel. Innen steht ein Fernrohr auf einer Säule und zeigt durch den Spalt. Die Kuppel dreht sich samt Fernrohr (bewegliches Teil „dome“).",
    en: "A small observatory: a round tower of rubble stone or rendered, with a door and a step, topped by a dome with a slit from its rim over the crown. A shutter closes the slit or slides back over the dome. Inside, a telescope on a pier points out through the slit. The dome turns together with the telescope (movable part \"dome\").",
  },
  params: {
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 2, max: 5, step: 0.1, default: 3, unit: "m",
      describe: { de: "Radius des Turms: 2 m für eine Hobby-Sternwarte im Garten, 3 m bei einer Volkssternwarte, 5 m bei einer Universitätssternwarte.", en: "Radius of the tower: 2 m for a backyard observatory, 3 m for a public observatory, 5 m for a university observatory." } },
    height: { type: "number", label: { de: "Turmhöhe", en: "Tower height" }, min: 2.5, max: 6, step: 0.1, default: 3.5, unit: "m",
      describe: { de: "Höhe der Turmwand vom Boden bis zum Kuppelrand: 2,5 m bei einem Gartenhäuschen, 3,5 m üblich, 6 m bei einem Turm über den Dächern.", en: "Height of the tower wall from the ground to the dome rim: 2.5 m for a garden hut, 3.5 m usual, 6 m for a tower above the roofs." } },
    slit: { type: "number", label: { de: "Spaltbreite", en: "Slit width" }, min: 0.6, max: 1.6, step: 0.05, default: 1, unit: "m",
      describe: { de: "Breite des Spalts in der Kuppel: 0,6 m bei einer kleinen Kuppel, 1 m üblich, 1,6 m für ein großes Fernrohr.", en: "Width of the slit in the dome: 0.6 m for a small dome, 1 m usual, 1.6 m for a large telescope." } },
    shutter: { type: "number", label: { de: "Spalt offen", en: "Shutter open" }, min: 0, max: 1, step: 0.05, default: 0.7,
      describe: { de: "Wie weit der Schieber über dem Spalt nach hinten gezogen ist: 0 geschlossen bei Tag, 1 ganz offen in einer Beobachtungsnacht.", en: "How far the shutter is slid back: 0 closed by day, 1 fully open on an observing night." } },
    altitude: { type: "number", label: { de: "Fernrohrhöhe", en: "Telescope altitude" }, min: 10, max: 75, step: 1, default: 40, unit: "°",
      describe: { de: "Höhenwinkel des Fernrohrs über dem Horizont, zum Spalt hin: 10° knapp über den Dächern, 40° üblich, 75° fast zum Zenit.", en: "Angle of the telescope above the horizon, towards the slit: 10° just above the roofs, 40° usual, 75° almost to the zenith." } },
    wall: { type: "choice", label: { de: "Wand", en: "Wall" }, options: ["stone", "render"], default: "render",
      labels: { stone: { de: "Bruchstein", en: "Rubble stone" }, render: { de: "Verputzt", en: "Rendered" } },
      describe: { de: "Die Turmwand: Bruchstein wie bei alten Sternwarten oder glatt verputzt und gestrichen in der Wandfarbe.", en: "The tower wall: rubble stone as on old observatories, or smoothly rendered and painted in the wall colour." } },
    telescope: { type: "boolean", default: true, label: { de: "Fernrohr", en: "Telescope" },
      describe: { de: "Ein Fernrohr auf einer Säule in der Kuppel; es dreht sich mit der Kuppel und zeigt durch den Spalt.", en: "A telescope on a pier inside the dome; it turns with the dome and points out through the slit." } },
    wallColour: { type: "color", label: { de: "Wandfarbe", en: "Wall colour" }, default: "#e6dfcf",
      describe: { de: "Farbe der verputzten Wand: helles Ocker oder Weiß ist üblich; bei Bruchstein der Ton des Steins, z. B. #9a9284.", en: "Colour of the rendered wall: light ochre or white is usual; for rubble stone the tone of the stone, e.g. #9a9284." } },
    domeColour: { type: "color", label: { de: "Kuppelfarbe", en: "Dome colour" }, default: "#d9dcdf",
      describe: { de: "Farbe der Kuppel: Silbergrau oder Weiß bei Blech, Grünspan #5f8f7a bei einer alten Kupferkuppel.", en: "Colour of the dome: silver grey or white for sheet metal, verdigris #5f8f7a for an old copper dome." } },
  },
  presets: {
    "garden": { label: { de: "Gartensternwarte", en: "Garden observatory" }, values: { radius: 2, height: 2.5, slit: 0.7, shutter: 1, altitude: 55, domeColour: "#f2f2ee" } },
    "copper-dome": { label: { de: "Alte Kupferkuppel", en: "Old copper dome" }, values: { radius: 3.6, height: 4.5, wall: "stone", wallColour: "#9a9284", domeColour: "#5f8f7a", shutter: 0.4, altitude: 30 } },
    "closed": { label: { de: "Geschlossen", en: "Closed" }, values: { shutter: 0 } },
  },
  rig: { dome: { label: { de: "Kuppel", en: "Dome" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 9000, drawCalls: 6 },
  build(p) {
    const stein = material("stone", p.wall === "stone" ? p.wallColour : "#8c8a84");
    const wand = p.wall === "stone" ? stein : material("paint", p.wallColour), holz = material("wood", "#6b4a30");
    const blech = material("metal", p.domeColour), rohr = material("paint", "#f2efe6"), dunkel = material("metal", "#2e3236");
    const t = new Parts(), R = p.radius, H = p.height, P = 0.3;

    // A stone plinth, the round wall on it and the floor of the dome room at the top (seen through the slit)
    t.add(stein, turned([[0.001, 0], [R + 0.15, 0], [R + 0.15, P - 0.05], [R + 0.1, P], [0.001, P]], 40));
    t.add(wand, turned([[R, P - 0.01], [R, H], [0.001, H]], 40));

    // The door at the front, just proud of the curved wall, in a stone surround of two jambs and a lintel, and a step
    const dw = Math.min(1, R * 0.4), dh = Math.min(2.1, H - P - 0.3);
    t.add(holz, new BoxGeometry(dw, dh, 0.2).translate(0, P + dh / 2, R - 0.08));
    for (const s of [-1, 1]) t.add(stein, new BoxGeometry(0.16, dh + 0.08, 0.3).translate(s * (dw / 2 + 0.08), P + (dh + 0.08) / 2, R - 0.03));
    t.add(stein, new BoxGeometry(dw + 0.5, 0.18, 0.32).translate(0, P + dh + 0.17, R - 0.03));
    t.add(stein, new BoxGeometry(dw + 0.4, P - 0.1, 0.45).translate(0, (P - 0.1) / 2, R + 0.25));

    // The dome turns about the tower's axis: a shell with the slit along +z from the rim over the crown.
    // u runs across the slit (angle off its centre line), v along it (0 front rim, π back rim).
    const d = t.moving("dome", 0, H, 0), Rd = R + 0.1, w = 0.08;
    const half = Math.asin(Math.min(0.45, p.slit / 2 / Rd)), ende = Math.PI / 2 + 0.3;
    const pt = (r: number, u: number, v: number) => new Vector3(r * Math.sin(u), H + r * Math.cos(u) * Math.sin(v), r * Math.cos(u) * Math.cos(v));
    const aus = (q: Vector3) => q.clone().setY(q.y - H), ein = (q: Vector3) => aus(q).negate();
    for (const s of [-1, 1]) {
      const u0 = s * half, u1 = s * Math.PI / 2;
      d.add(blech, grid(10, 36, (a, b) => pt(Rd, u0 + (u1 - u0) * a, Math.PI * b), aus)).add(blech, grid(10, 36, (a, b) => pt(Rd - w, u0 + (u1 - u0) * a, Math.PI * b), ein));
      d.add(blech, grid(1, 24, (a, b) => pt(Rd - w + w * a, u0, ende * b), () => new Vector3(-s, 0, 0)));
    }
    d.add(blech, grid(4, 10, (a, b) => pt(Rd, -half + 2 * half * a, ende + (Math.PI - ende) * b), aus)).add(blech, grid(4, 10, (a, b) => pt(Rd - w, -half + 2 * half * a, ende + (Math.PI - ende) * b), ein));
    d.add(blech, grid(4, 1, (a, b) => pt(Rd - w + w * b, -half + 2 * half * a, ende), () => new Vector3(0, -0.3, 1)));
    // A skirt ring at the rim
    d.add(dunkel, turned([[Rd + 0.04, H - 0.02], [Rd + 0.04, H + 0.16], [Rd - w, H + 0.16]], 48));

    // The shutter: a strip over the slit that slides back over the crown; fully open it rests on the back of the dome
    const sv0 = p.shutter * ende, sv1 = Math.min(Math.PI, ende + p.shutter * ende), su = half + 0.04;
    if (sv1 - sv0 > 0.01) {
      d.add(blech, grid(4, 24, (a, b) => pt(Rd + 0.07, -su + 2 * su * a, sv0 + (sv1 - sv0) * b), aus)).add(blech, grid(4, 24, (a, b) => pt(Rd + 0.01, -su + 2 * su * a, sv0 + (sv1 - sv0) * b), ein));
      for (const s of [-1, 1]) d.add(blech, grid(1, 24, (a, b) => pt(Rd + 0.01 + 0.06 * a, s * su, sv0 + (sv1 - sv0) * b), () => new Vector3(s, 0, 0)));
      d.add(blech, grid(4, 1, (a, b) => pt(Rd + 0.01 + 0.06 * b, -su + 2 * su * a, sv0), () => new Vector3(0, -1, 1)));
    }

    // The telescope on a pier, aimed through the slit at the chosen altitude
    if (p.telescope) {
      const hp = 0.3 * Rd, a = (p.altitude * Math.PI) / 180, vor = 0.55 * Rd, hin = 0.25 * Rd, rr = 0.075 * Rd;
      d.add(dunkel, new CylinderGeometry(0.1 * Rd, 0.13 * Rd, hp - rr * 1.6, 16).translate(0, H + (hp - rr * 1.6) / 2, 0));
      d.add(dunkel, new BoxGeometry(rr * 2.8, rr * 1.2, rr * 1.2).translate(0, H + hp - rr * 1.3, 0));
      const tubus = new CylinderGeometry(rr, rr, vor + hin, 20).translate(0, (vor - hin) / 2, 0).rotateX(Math.PI / 2 - a).translate(0, H + hp, 0);
      d.add(rohr, tubus);
      d.add(dunkel, new CylinderGeometry(rr * 1.06, rr * 1.06, 0.1 * Rd, 20).translate(0, vor - 0.05 * Rd, 0).rotateX(Math.PI / 2 - a).translate(0, H + hp, 0));
    }
    return t.group();
  },
});
