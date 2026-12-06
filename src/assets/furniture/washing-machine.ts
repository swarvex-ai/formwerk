import { ExtrudeGeometry, Path, Shape } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const washingMachine = defineAsset({
  id: "washing-machine", category: "furniture",
  title: { de: "Waschmaschine", en: "Washing machine" },
  description: {
    de: "Eine Frontlader-Waschmaschine für Wohnungen, Bäder und Waschsalons: ein lackierter Korpus mit einer runden Tür aus getöntem Glas in einem Ring, dahinter die Stahltrommel mit Mitnehmerrippen, oben die Bedienleiste mit Waschmittelschublade, Drehwahlschalter und Tasten oder Anzeige, auf vier Stellfüßen; im Waschsalon mit einem Münzkasten.",
    en: "A front-loading washing machine for flats, bathrooms and laundromats: a painted body with a round door of tinted glass in a ring, the steel drum with its lifter ribs behind it, the control strip at the top with the detergent drawer, a dial and buttons or a display, on four levelling feet; in a laundromat with a coin box.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.55, max: 0.7, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite von links nach rechts: 0,6 m das übliche Maß unter einer Arbeitsplatte, 0,55 m schmal, 0,7 m eine große Maschine im Waschsalon.", en: "Width from left to right: 0.6 m the usual size under a worktop, 0.55 m narrow, 0.7 m a large laundromat machine." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.82, max: 1, step: 0.01, default: 0.85, unit: "m",
      describe: { de: "Höhe bis zur Deckplatte mit den Füßen: 0,85 m passt unter eine Arbeitsplatte, 0,95 m bis 1 m eine Maschine im Waschsalon.", en: "Height to the top with the feet: 0.85 m fits under a worktop, 0.95 m to 1 m a laundromat machine." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.4, max: 0.7, step: 0.01, default: 0.58, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten ohne Tür: 0,4 m eine schmale Maschine für kleine Bäder, 0,58 m üblich, 0,7 m groß.", en: "Depth from front to back without the door: 0.4 m a slim machine for small bathrooms, 0.58 m usual, 0.7 m large." } },
    door: { type: "number", label: { de: "Tür", en: "Door" }, min: 0.36, max: 0.52, step: 0.01, default: 0.44, unit: "m",
      describe: { de: "Außendurchmesser des Türrings: 0,36 m klein, 0,44 m üblich, 0,52 m eine große Tür; auf einer schmalen Maschine bleibt er 5 cm vom Rand.", en: "Outer diameter of the door ring: 0.36 m small, 0.44 m usual, 0.52 m a large door; on a narrow machine it stays 5 cm from the edge." } },
    feet: { type: "number", label: { de: "Füße", en: "Feet" }, min: 0.01, max: 0.05, step: 0.005, default: 0.02, unit: "m",
      describe: { de: "Höhe der vier Stellfüße unter dem Korpus: 1 cm fast auf dem Boden, 2 cm üblich, 5 cm weit herausgedreht auf unebenem Boden.", en: "Height of the four levelling feet under the body: 1 cm almost on the floor, 2 cm usual, 5 cm screwed far out on an uneven floor." } },
    panel: { type: "choice", label: { de: "Bedienung", en: "Controls" }, options: ["dial", "display"], labels: { dial: { de: "Drehschalter", en: "Dial" }, display: { de: "Anzeige", en: "Display" } }, default: "display",
      describe: { de: "Was in der Bedienleiste rechts neben der Schublade sitzt: ein großer Drehwahlschalter mit vier Tasten wie bei einer älteren Maschine, oder ein Drehschalter mit einer Anzeige und drei Tasten.", en: "What sits in the control strip to the right of the drawer: a large dial with four buttons like an older machine, or a dial with a display and three buttons." } },
    coin: { type: "boolean", label: { de: "Münzkasten", en: "Coin box" }, default: false,
      describe: { de: "Ein Münzkasten aus Stahl mit Münzschlitz und Rückgabeschacht oben rechts auf der Deckplatte, wie im Waschsalon.", en: "A steel coin box with a coin slot and a return chute on the top at the right, as in a laundromat." } },
    color: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#eceeee",
      describe: { de: "Lackfarbe des Korpus: Weiß #eceeee, Silbergrau #b9bdc0, Graphit #4a4d52, Mintgrün #a9d3c3.", en: "Paint colour of the body: white #eceeee, silver grey #b9bdc0, graphite #4a4d52, mint green #a9d3c3." } },
  },
  presets: {
    kitchen: { label: { de: "Küche", en: "Kitchen" }, values: { panel: "display", coin: false, color: "#eceeee" } },
    laundromat: { label: { de: "Waschsalon", en: "Laundromat" }, values: { width: 0.68, height: 0.98, depth: 0.68, door: 0.5, feet: 0.03, panel: "dial", coin: true, color: "#b9bdc0" } },
    slim: { label: { de: "Schmal", en: "Slim" }, values: { width: 0.56, depth: 0.42, door: 0.38, panel: "dial", color: "#a9d3c3" } },
  },
  rig: {
    door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 120 },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the painted body, the steel (drum, gasket, dial, feet, coin box), and the door with its ring and its glass.
    // The body is drawn solid but is a hollow cabinet with a drum and a counterweight: about 80 kg at the defaults
    const lack = material("paint", p.color, 1, 220), stahl = material("metal", "#a7acb0", 1, 500);
    const ring = material("metal", "#c9ced2"), glas = material("plastic", "#3d4c57");
    const t = new Parts();
    const W = p.width, H = p.height, D = p.depth, F = p.feet, zf = D / 2;
    const panelH = 0.12, top = H - 0.02, bodyH = top - F;

    // Feet: four turned levelling feet set in from the corners
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      t.add(stahl, turned([[0.022, 0], [0.022, 0.006], [0.01, 0.009], [0.01, F + 0.004], [0, F + 0.004]], 12, sx * (W / 2 - 0.06), 0, sz * (D / 2 - 0.06)));

    // Door: centred in the front below the control strip; its ring keeps 5 cm from the sides and 3 cm from the strip and the bottom
    const yc = F + (bodyH - panelH) / 2 + 0.01;
    const R = Math.min(p.door / 2, W / 2 - 0.05, (bodyH - panelH) / 2 - 0.03), rg = R * 0.72, rh = rg + 0.012;

    // The front: a plate with a round opening and a 10 mm bevel all round, deep enough for the drum; the body box behind it
    const fp = Math.min(0.14, D * 0.3), fase = 0.01;
    const form = new Shape().moveTo(-W / 2, F).lineTo(W / 2, F).lineTo(W / 2, top).lineTo(-W / 2, top).lineTo(-W / 2, F);
    form.holes.push(new Path().absarc(0, yc, rh, 0, Math.PI * 2, true));
    t.add(lack, new ExtrudeGeometry(form, { depth: fp - 2 * fase, bevelEnabled: true, bevelSize: fase, bevelThickness: fase, bevelOffset: -fase, bevelSegments: 2, curveSegments: 40 }).translate(0, 0, zf - fp + fase));
    t.add(lack, rounded(W, bodyH, D - fp + 0.02, 0.01, 0, F + bodyH / 2, -fp / 2 + 0.01, 2));
    // Top plate: a lid 20 mm thick, 5 mm over the body at the front and sides
    t.add(lack, rounded(W + 0.01, 0.02, D + 0.005, 0.005, 0, H - 0.01, 0.0025, 2));

    // Drum: a steel cup lining the opening, closed at the back, with three lifter ribs
    const zb = zf - fp + 0.006;
    t.add(stahl, turned([[0, fp - 0.006], [0.96 * rh, fp - 0.006], [rh - 0.001, fp - 0.012], [rh - 0.001, 0]], 40).rotateX(-Math.PI / 2).translate(0, yc, zf - 0.006));
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3 + Math.PI / 2;
      t.add(stahl, rounded(0.03, 0.024, fp - 0.03, 0.006, 0, 0, 0, 2).translate(0, rh - 0.012, 0).rotateZ(a - Math.PI / 2).translate(0, yc, zb + (fp - 0.03) / 2 + 0.004));
    }
    // Gasket: a bead round the opening, proud of the front
    t.add(stahl, turned([[rh + 0.018, 0], [rh + 0.016, 0.006], [rh + 0.004, 0.012], [rh - 0.016, 0.008], [rh - 0.018, 0]], 40).rotateX(Math.PI / 2).translate(0, yc, zf));

    // Door: hinged on the left of the ring; a ring with a raised rim and a grip on the right, glass bulging into the drum
    const hx = -R - 0.012, dz = zf + 0.004;
    const door = t.moving("door", hx, yc, dz);
    door.add(ring, turned([[rg, 0], [R, 0], [R, 0.03], [R - 0.012, 0.048], [rg + 0.03, 0.054], [rg + 0.008, 0.04], [rg + 0.001, 0.002]], 40).rotateX(Math.PI / 2).translate(0, yc, dz));
    door.add(ring, rounded(0.03, 0.12, 0.03, 0.008, R - 0.012, yc, dz + 0.04, 2));
    door.add(glas, turned([[0, -0.03], [0.5 * rg, -0.024], [rg + 0.004, 0], [rg + 0.004, 0.036], [0.6 * rg, 0.044], [0, 0.046]], 40).rotateX(Math.PI / 2).translate(0, yc, dz));
    // Hinge: a block on the body beside the ring, carrying the door
    t.add(stahl, rounded(0.03, 0.1, 0.02, 0.005, hx - 0.006, yc, zf + 0.01, 2));

    // Control strip: the detergent drawer on the left with a finger recess, the dial on the right, buttons or a display between
    const cy = top - panelH / 2, face = zf;
    const dw = 0.36 * W, dx = -W / 2 + 0.03 + dw / 2;
    t.add(lack, rounded(dw, 0.075, 0.012, 0.004, dx, cy, face + 0.004, 2));
    t.add(stahl, rounded(0.08, 0.016, 0.006, 0.003, dx, cy - 0.022, face + 0.01, 2));
    const kx = W / 2 - 0.08;
    t.add(stahl, turned([[0.042, 0], [0.042, 0.01], [0.038, 0.016], [0, 0.016]], 32).rotateX(Math.PI / 2).translate(kx, cy, face));
    t.add(stahl, rounded(0.012, 0.05, 0.012, 0.004, kx, cy, face + 0.02, 2));
    const x0 = dx + dw / 2 + 0.03, x1 = kx - 0.06;
    if (p.panel === "display") {
      t.add(stahl, rounded(Math.min(0.1, (x1 - x0) * 0.55), 0.04, 0.006, 0.003, x0 + Math.min(0.1, (x1 - x0) * 0.55) / 2, cy + 0.005, face + 0.002, 2));
      for (let i = 0; i < 3; i++) t.add(stahl, rounded(0.018, 0.012, 0.008, 0.003, x1 - 0.012 - i * 0.026, cy - 0.025, face + 0.003, 2));
    } else {
      for (let i = 0; i < 4; i++) t.add(stahl, rounded(0.02, 0.014, 0.008, 0.003, x0 + 0.012 + i * ((x1 - x0 - 0.024) / 3), cy - 0.02, face + 0.003, 2));
    }

    // Coin box: a steel box on the top at the right with a coin slot and a return chute in its front
    if (p.coin) {
      const bw = 0.16, bh = 0.1, bd = 0.12, bx = W / 2 - 0.02 - bw / 2, bz = zf - 0.02 - bd / 2;
      t.add(stahl, rounded(bw, bh, bd, 0.006, bx, H + bh / 2, bz, 2));
      t.add(stahl, rounded(0.05, 0.02, 0.01, 0.003, bx - 0.03, H + bh * 0.65, bz + bd / 2 + 0.004, 2));
      t.add(stahl, rounded(0.04, 0.03, 0.03, 0.004, bx + 0.035, H + 0.025, bz + bd / 2 + 0.012, 2));
    }
    return t.group();
  },
});
