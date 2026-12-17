import { CylinderGeometry, ExtrudeGeometry, Shape, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const keyCutter = defineAsset({
  id: "key-cutter", category: "props",
  title: { de: "Schlüsselkopiermaschine", en: "Key cutting machine" },
  description: {
    de: "Eine Schlüsselkopiermaschine für den Schlüsseldienst, den Baumarkt oder die Werkstatt: auf einem Sockel hinten das Motorgehäuse, davor ein Kopf mit der Welle, links die Frässcheibe und eine Drahtbürste, rechts der Taststift. Darunter ein Schlitten mit zwei Spannbacken, in der linken ein Rohling, in der rechten der Schlüssel, der kopiert wird. Der Schlitten gleitet nach rechts (beweglicher Teil „carriage“).",
    en: "A key cutting machine for a locksmith's shop, a hardware store or a workshop: on a base the motor housing at the back, in front of it a head with the spindle, the cutter wheel and a wire brush on the left and the tracer pin on the right. Below them a carriage with two vices, a blank in the left one and the key being copied in the right one. The carriage slides to the right (movable part \"carriage\").",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.24, max: 0.4, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Breite des Sockels; Fräser und Taststift rücken mit auseinander: 0,24 m eine kleine Maschine, 0,3 m üblich, 0,4 m eine große.", en: "Width of the base; the cutter and the tracer move apart with it: 0.24 m a small machine, 0.3 m usual, 0.4 m a large one." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.16, max: 0.3, step: 0.01, default: 0.22, unit: "m",
      describe: { de: "Höhe des Motorgehäuses hinten, vom Boden an: 0,16 m flach, 0,22 m üblich, 0,3 m ein hoher Motor.", en: "Height of the motor housing at the back, from the floor: 0.16 m low, 0.22 m usual, 0.3 m a tall motor." } },
    cutter: { type: "number", label: { de: "Fräserdurchmesser", en: "Cutter diameter" }, min: 0.05, max: 0.09, step: 0.005, default: 0.07, unit: "m",
      describe: { de: "Durchmesser der Frässcheibe; Welle und Kopf sitzen entsprechend höher: 0,05 m klein, 0,07 m üblich, 0,09 m groß.", en: "Diameter of the cutter wheel; the spindle and the head sit higher to match: 0.05 m small, 0.07 m usual, 0.09 m large." } },
    brush: { type: "boolean", label: { de: "Drahtbürste", en: "Wire brush" }, default: true,
      describe: { de: "Eine Drahtbürste links neben dem Fräser auf derselben Welle, die die Grate vom neuen Schlüssel bürstet.", en: "A wire brush left of the cutter on the same spindle, which brushes the burrs off the new key." } },
    keys: { type: "choice", label: { de: "Schlüssel", en: "Keys" }, options: ["brass", "steel", "none"], default: "brass",
      labels: { brass: { de: "Messing", en: "Brass" }, steel: { de: "Stahl", en: "Steel" }, none: { de: "Keine", en: "None" } },
      describe: { de: "Was in den Spannbacken steckt: ein Schlüssel und ein Rohling aus Messing, aus Stahl oder nichts.", en: "What the vices hold: a key and a blank of brass, of steel or nothing." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Body colour" }, default: "#3f6a86",
      describe: { de: "Farbe von Sockel, Gehäuse und Kopf: Blaugrau #3f6a86, Hammerschlaggrün #5d7a62, Rot #9a2f26.", en: "Colour of the base, the housing and the head: blue grey #3f6a86, hammer-tone green #5d7a62, red #9a2f26." } },
  },
  presets: {
    shop: { label: { de: "Schlüsseldienst", en: "Locksmith's shop" }, values: { keys: "brass" } },
    compact: { label: { de: "Klein", en: "Compact" }, values: { width: 0.24, height: 0.17, cutter: 0.055, brush: false, colour: "#5d7a62" } },
    heavy: { label: { de: "Werkstatt", en: "Workshop" }, values: { width: 0.38, height: 0.28, cutter: 0.085, keys: "steel", colour: "#9a2f26" } },
  },
  rig: { carriage: { label: { de: "Schlitten", en: "Carriage" }, type: "slide", axis: [1, 0, 0], min: 0, max: 0.03 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 6000, drawCalls: 5 },
  build(p) {
    // Five draw calls: body, steel and brush on the machine, steel and keys on the carriage.
    // A cast shell with a motor inside: about 7 kg for the usual size
    const body = material("paint", p.colour, 1, 1200), stahl = material("metal", "#b4b8bc", 1, 2500);
    const t = new Parts(), W = p.width, D = 0.22, bh = 0.035, rc = p.cutter / 2;
    t.add(body, rounded(W, bh, D, 0.012, 0, bh / 2, 0));
    // The motor housing at the back, its front face 2.5 cm behind the keys
    const hd = 0.075, hh = p.height - bh, zh = -D / 2 + 0.01 + hd / 2;
    t.add(body, rounded(W * 0.7, hh + 0.005, hd, 0.02, 0, bh - 0.005 + (hh + 0.005) / 2, zh));
    // A switch on the right side of the housing
    t.add(stahl, rounded(0.012, 0.026, 0.016, 0.004, W * 0.35 + 0.004, bh + hh * 0.5, zh));

    // The keys lie in the x-y plane at z = 0, their top edge at yk; the cutter on the left and the tracer on the right
    // touch that edge from above
    const yj = bh + 0.042, yk = yj + 0.004, ys = yk + rc, xc = -W * 0.2, xt = W * 0.2;
    // The head carries the spindle: from the housing front over the cutter and the tracer, high enough that the key bows
    // pass under it
    const h0 = xc + 0.012, h1 = xt + 0.02;
    t.add(body, rounded(h1 - h0, 0.04, 0.05, 0.01, (h0 + h1) / 2, ys + 0.008, -0.005));
    // The spindle sticks out of the head on the left, with the cutter wheel and the brush on it
    const xb = xc - 0.024, s0 = p.brush ? xb - 0.012 : xc - 0.006;
    t.add(stahl, new CylinderGeometry(0.006, 0.006, h0 + 0.004 - s0, 12).rotateZ(Math.PI / 2).translate((s0 + h0 + 0.004) / 2, ys, 0));
    t.add(stahl, new CylinderGeometry(rc, rc, 0.005, 40).rotateZ(Math.PI / 2).translate(xc, ys, 0));
    t.add(stahl, new CylinderGeometry(rc * 0.45, rc * 0.45, 0.012, 20).rotateZ(Math.PI / 2).translate(xc + 0.006, ys, 0));
    if (p.brush) {
      const borste = material("metal", "#4a4c50", 1, 1500, { plain: true });
      t.add(borste, new CylinderGeometry(rc * 1.05, rc * 1.05, 0.016, 32).rotateZ(Math.PI / 2).translate(xb, ys, 0));
    }
    // The tracer pin hangs from the head and touches the key's top edge; a knurled knob on top sets it
    const ph = ys - 0.012 - yk + 0.004;
    t.add(stahl, new CylinderGeometry(0.005, 0.0012, ph, 12).translate(xt, yk + ph / 2, 0));
    t.add(stahl, new CylinderGeometry(0.011, 0.011, 0.014, 16).translate(xt, ys + 0.028 + 0.006, -0.005));

    // A guide rod behind the carriage on two blocks
    const c0 = xc - 0.045, c1 = xt + 0.045, zr = -0.047;
    t.add(stahl, new CylinderGeometry(0.006, 0.006, c1 - c0 + 0.024, 12).rotateZ(Math.PI / 2).translate((c0 + c1) / 2, bh + 0.012, zr));
    for (const x of [c0 - 0.012, c1 + 0.012]) t.add(body, rounded(0.016, 0.024, 0.02, 0.004, x, bh + 0.011, zr));

    // The carriage: a plate on the base with two vices, a lever with a ball at the front; it slides to the right
    const c = t.moving("carriage", 0, bh, 0, { max: 0.03 });
    c.add(stahl, rounded(c1 - c0, 0.012, 0.07, 0.003, (c0 + c1) / 2, bh + 0.006, 0));
    c.add(stahl, rounded(0.03, 0.012, 0.03, 0.003, (c0 + c1) / 2, bh + 0.006, zr + 0.012));
    for (const x of [xc, xt]) {
      // Two jaws, the key between them; a clamp screw with a knob at the front
      for (const sz of [-1, 1]) c.add(stahl, rounded(0.04, 0.03, 0.012, 0.002, x - 0.01, bh + 0.012 + 0.015, sz * 0.007));
      c.add(stahl, new CylinderGeometry(0.003, 0.003, 0.014, 8).rotateX(Math.PI / 2).translate(x - 0.01, bh + 0.03, 0.019));
      c.add(stahl, new CylinderGeometry(0.009, 0.009, 0.006, 14).rotateX(Math.PI / 2).translate(x - 0.01, bh + 0.03, 0.028));
    }
    const lz = 0.035;
    c.add(stahl, new CylinderGeometry(0.004, 0.004, 0.06, 8).rotateX(Math.PI / 2).translate(0, bh + 0.016, lz + 0.03));
    c.add(stahl, new SphereGeometry(0.012, 14, 10).translate(0, bh + 0.016, lz + 0.066));

    if (p.keys !== "none") {
      const metall = material("metal", p.keys === "brass" ? "#c8a450" : "#9ca0a4");
      // Blade 4 cm long from its tip on the left to the bow on the right; the copied key has cuts, the blank none
      const L = 0.04, bhk = 0.008;
      for (const [x, cuts] of [[xc, false], [xt, true]] as const) {
        const k = new Shape();
        k.moveTo(0, 0).lineTo(L, 0).lineTo(L, bhk);
        if (cuts) for (const [u, d] of [[0.85, 0.002], [0.65, 0.0035], [0.45, 0.0015], [0.25, 0.003]] as const)
          k.lineTo(L * u + 0.003, bhk).lineTo(L * u, bhk - d).lineTo(L * u - 0.003, bhk);
        k.lineTo(0.004, bhk).lineTo(0, bhk - 0.003).lineTo(0, 0);
        const x0 = x - 0.028;
        c.add(metall, new ExtrudeGeometry(k, { depth: 0.002, bevelEnabled: false }).translate(x0, yk - bhk, -0.001));
        c.add(metall, new CylinderGeometry(0.011, 0.011, 0.0024, 18).rotateX(Math.PI / 2).translate(x0 + L + 0.009, yk - bhk / 2, 0));
      }
    }
    return t.group();
  },
});
