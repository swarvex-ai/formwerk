import { CylinderGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const meatSlicer = defineAsset({
  id: "meat-slicer", category: "props",
  title: { de: "Aufschnittmaschine", en: "Meat slicer" },
  description: { de: "Eine Aufschnittmaschine für Metzgereien, Feinkosttheken und Imbisse: auf einem Sockel ein rundes Messer mit Schutzring und Mittelkappe, davor ein Schlitten mit Schinken oder Salami, der am Messer vorbeigleitet, ein Drehknopf für die Scheibendicke und links die geschnittenen Scheiben.", en: "A meat slicer for butcher's shops, deli counters and snack bars: on a base a round blade with a guard ring and a centre cap, in front of it a carriage with ham or salami that slides past the blade, a knob for the slice thickness and the cut slices on the left." },
  params: {
    blade: { type: "number", label: { de: "Messerdurchmesser", en: "Blade diameter" }, min: 0.22, max: 0.37, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Durchmesser des runden Messers; der Sockel und der Weg des Schlittens wachsen mit: 0,22 m eine kleine Maschine für die Küche, 0,3 m üblich in der Metzgerei, 0,37 m eine große.", en: "Diameter of the round blade; the base and the carriage's travel grow with it: 0.22 m a small kitchen machine, 0.3 m usual in a butcher's shop, 0.37 m a large one." } },
    load: { type: "choice", label: { de: "Auf dem Schlitten", en: "On the carriage" }, options: ["ham", "salami", "none"], default: "ham",
      labels: { ham: { de: "Schinken", en: "Ham" }, salami: { de: "Salami", en: "Salami" }, none: { de: "Nichts", en: "Nothing" } },
      describe: { de: "Was auf dem Schlitten liegt: ein Block gekochter Schinken, eine liegende Salami oder nichts.", en: "What lies on the carriage: a block of cooked ham, a salami lying down or nothing." } },
    loadLength: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.08, max: 0.24, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Länge des Schinkens oder der Salami auf dem Schlitten: 0,08 m ein Rest, 0,16 m üblich, 0,24 m ein ganzes Stück; auf einem kleinen Schlitten höchstens so lang wie er.", en: "Length of the ham or salami on the carriage: 0.08 m a leftover, 0.16 m usual, 0.24 m a whole piece; on a small carriage at most as long as it." } },
    slices: { type: "integer", label: { de: "Scheiben", en: "Slices" }, min: 0, max: 8, step: 1, default: 4,
      describe: { de: "Geschnittene Scheiben, die sich links auf dem Sockel überlappen: 0 keine, 4 üblich, 8 ein Stapel.", en: "Cut slices overlapping on the left of the base: 0 none, 4 usual, 8 a pile." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Body colour" }, default: "#a8322a",
      describe: { de: "Farbe von Sockel, Gehäuse, Schutzring und Mittelkappe: Rot #a8322a wie eine alte Maschine, Creme #e4dccb, Edelstahlgrau #c4c8cc.", en: "Colour of the base, the housing, the guard ring and the centre cap: red #a8322a like an old machine, cream #e4dccb, stainless grey #c4c8cc." } },
    meatColour: { type: "color", label: { de: "Fleischfarbe", en: "Meat colour" }, default: "#dc8f86",
      describe: { de: "Farbe von Schinken, Salami und Scheiben: gekochter Schinken #dc8f86, Salami #8e3a32, Truthahn #e8c4a8.", en: "Colour of the ham, the salami and the slices: cooked ham #dc8f86, salami #8e3a32, turkey #e8c4a8." } },
  },
  presets: {
    classic: { label: { de: "Klassisch", en: "Classic" }, values: { blade: 0.33, slices: 6 } },
    deli: { label: { de: "Feinkost", en: "Deli" }, values: { load: "salami", colour: "#c4c8cc", meatColour: "#8e3a32", loadLength: 0.22 } },
    kitchen: { label: { de: "Küche", en: "Kitchen" }, values: { blade: 0.22, colour: "#e4dccb", loadLength: 0.1, slices: 2 } },
  },
  rig: { carriage: { label: { de: "Schlitten", en: "Carriage" }, type: "slide", axis: [-1, 0, 0], min: 0, max: 0.37 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p) {
    // Five draw calls: body, steel and meat on the machine, steel and meat on the carriage.
    // Mostly a hollow cast shell: about 25 kg for the usual size
    const body = material("paint", p.colour, 1, 900), stahl = material("metal", "#c9ccd0", 1, 2000), fleisch = material("paint", p.meatColour, 1, 1000);
    const t = new Parts(), R = p.blade / 2;
    // The base: wide enough for the blade, the carriage beside it and the slices on the left, on four round feet;
    // the blade stands 5 cm right of the middle
    const xb = 0.05, W = 2 * R + 0.36, D = R + 0.27, fh = 0.016, bh = 0.07, top = fh + bh;
    t.add(body, rounded(W, bh, D, 0.02, 0, fh + bh / 2, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      t.add(stahl, new CylinderGeometry(0.02, 0.022, fh + 0.004, 12).translate(sx * (W / 2 - 0.05), (fh + 0.004) / 2, sz * (D / 2 - 0.05)));
    // The blade stands in the x-y plane at zb, facing the front, its lowest point 3 cm above the base
    const zb = -D / 2 + 0.11, yc = top + 0.03 + R;
    // The housing behind the blade, carrying the motor: from the base up past the hub, 1.5 blade radii wide
    const hh = yc + 0.25 * R - top + 0.01;
    t.add(body, rounded(R * 1.5, hh, 0.09, 0.03, xb, top - 0.01 + hh / 2, zb - 0.05));
    t.add(stahl, new CylinderGeometry(R, R, 0.004, 48).rotateX(Math.PI / 2).translate(xb, yc, zb));
    // A cap on the hub and the guard ring around the upper rim, from 20° below the right to 20° below the left
    const hub = R * 0.28;
    t.add(body, new CylinderGeometry(hub, hub * 1.08, 0.018, 24).rotateX(Math.PI / 2).translate(xb, yc, zb + 0.011));
    const arc = (220 * Math.PI) / 180;
    t.add(body, new TorusGeometry(R + 0.01, 0.012, 8, 40, arc).rotateZ(-(20 * Math.PI) / 180).translate(xb, yc, zb + 0.004));
    // A bracket from the housing to the top of the guard ring
    t.add(body, rounded(0.03, 0.03, 0.06, 0.008, xb, yc + R + 0.01, zb - 0.025));

    // The carriage runs on a steel rod along the front of the base; its tray lies 1 cm above the base
    const zr = D / 2 - 0.05, ty = top + 0.01, tw = Math.min(0.22, 1.5 * R), td = zr + 0.03 - (zb + 0.006);
    // The meat lies against the blade plane and stays below the hub cap
    const mh = Math.min(0.11, yc - hub * 1.08 - 0.012 - ty), ml = Math.min(p.loadLength, tw - 0.03);
    // At rest the carriage sits to the right of the blade; the gauge plate there keeps the meat flush with the blade
    const xc = xb + R * 0.9 + tw / 2;
    // The rod spans the travel of the carriage foot and rests on a block at each end
    const r0 = xc - 2 * R - 0.04, r1 = Math.min(xc + 0.04, W / 2 - 0.02);
    t.add(stahl, new CylinderGeometry(0.008, 0.008, r1 - r0, 10).rotateZ(Math.PI / 2).translate((r0 + r1) / 2, top + 0.012, zr));
    for (const x of [r0, r1]) t.add(body, rounded(0.02, 0.022, 0.026, 0.004, x, top + 0.008, zr));
    t.add(stahl, rounded(R * 0.5, mh, 0.006, 0.002, xb + R * 1.15, ty + mh / 2 + 0.006, zb + 0.005));
    // The thickness knob on the right side of the base, behind the blade where the carriage does not cover it
    t.add(stahl, new CylinderGeometry(0.03, 0.03, 0.025, 20).rotateZ(Math.PI / 2).translate(W / 2 + 0.0115, fh + bh / 2, zb - 0.04));
    t.add(stahl, rounded(0.012, 0.045, 0.01, 0.003, W / 2 + 0.027, fh + bh / 2, zb - 0.04));

    // Cut slices on the left: thin discs overlapping toward the front
    const sr = p.load === "salami" ? Math.min(0.045, mh / 2) : Math.min(0.06, mh * 0.6);
    for (let k = 0; k < p.slices; k++)
      t.add(fleisch, new CylinderGeometry(sr, sr, 0.003, 24).rotateX(-0.06).translate(-W / 2 + 0.03 + sr, top + 0.002 + k * 0.0022, zr - 0.02 - sr - k * 0.016 * (D / 0.42)));

    // The carriage slides left past the blade by the blade's diameter
    const c = t.moving("carriage", xc, ty, zr, { max: Math.round(2 * R * 100) / 100 });
    const z0 = zb + 0.006;
    // The tray, a foot down to the rod, an end plate on the right and a pusher arm over the meat with a knob
    c.add(stahl, rounded(tw, 0.006, td, 0.002, xc, ty + 0.003, z0 + td / 2));
    c.add(stahl, rounded(0.05, ty - top - 0.006 + 0.006, 0.04, 0.004, xc, top + (ty - top) / 2, zr));
    c.add(stahl, rounded(0.006, mh * 0.7, td, 0.002, xc + tw / 2 - 0.003, ty + 0.006 + mh * 0.35, z0 + td / 2));
    const ay = ty + mh + 0.02;
    c.add(stahl, new CylinderGeometry(0.006, 0.006, ay - ty - mh * 0.7, 8).translate(xc + tw / 2 - 0.003, ty + mh * 0.7 + (ay - ty - mh * 0.7) / 2, z0 + td / 2));
    c.add(stahl, new CylinderGeometry(0.006, 0.006, tw * 0.55, 8).rotateZ(Math.PI / 2).translate(xc + tw / 2 - tw * 0.275, ay, z0 + td / 2));
    c.add(stahl, new CylinderGeometry(0.016, 0.016, 0.05, 14).translate(xc + tw / 2 - 0.003, ay + 0.025, z0 + td / 2));
    // The meat: its back face on the blade plane, its right end against the end plate
    const mx = xc + tw / 2 - 0.006 - ml / 2;
    if (p.load === "ham") {
      const md = Math.min(0.12, td - 0.01);
      c.add(fleisch, rounded(ml, mh, md, 0.025, mx, ty + 0.006 + mh / 2, z0 + 0.004 + md / 2));
    } else if (p.load === "salami") {
      const r = Math.min(0.045, mh / 2);
      c.add(fleisch, new CylinderGeometry(r, r, ml, 20).rotateZ(Math.PI / 2).translate(mx, ty + 0.006 + r, z0 + 0.004 + r));
    }
    return t.group();
  },
});
