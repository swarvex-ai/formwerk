import { CylinderGeometry, Quaternion, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const shavingHorse = defineAsset({
  id: "shaving-horse", category: "props",
  title: { de: "Schnitzbank", en: "Shaving horse" },
  description: {
    de: "Eine Schnitzbank, wie sie Böttcher und Stellmacher benutzen: eine lange Sitzbank auf vier gespreizten Beinen, vorn ein schräges Auflagebrett auf einem Klotz, und ein Klemmarm, der durch die Bank geht. Wer auf der Bank sitzt, tritt mit den Füßen gegen die Fußstange, der Kopf oben drückt das Werkstück auf das Brett, und beide Hände sind frei für das Zugmesser. Der Arm schwenkt als bewegliches Teil „clamp“ auf.",
    en: "A shaving horse as coopers and wheelwrights use it: a long bench on four splayed legs, at the front a sloping work rest on a block, and a clamp arm through the bench. Whoever sits on the bench pushes the foot bar with their feet, the head on top presses the workpiece onto the rest, and both hands are free for the drawknife. The arm swings open as the movable part \"clamp\".",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.2, max: 2, step: 0.01, default: 1.5, unit: "m",
      describe: { de: "Länge der Bank: 1,2 m eine kleine Bank zum Mitnehmen, 1,5 m üblich, 2 m eine lange Böttcherbank.", en: "Length of the bench: 1.2 m a small one to carry about, 1.5 m usual, 2 m a long cooper's bench." } },
    height: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.4, max: 0.65, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Höhe der Oberkante der Bank: 0,42 m niedrig, 0,5 m üblich, 0,62 m hoch für große Leute.", en: "Height of the top of the bench: 0.42 m low, 0.5 m usual, 0.62 m high for tall people." } },
    ramp: { type: "number", label: { de: "Neigung", en: "Slope" }, min: 10, max: 35, step: 1, default: 20, unit: "°",
      describe: { de: "Wie steil das Auflagebrett zur sitzenden Person hin ansteigt: 10° flach, 20° üblich, 35° steil für kurze Werkstücke.", en: "How steeply the work rest rises toward the person sitting: 10° flat, 20° usual, 35° steep for short workpieces." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["dumbhead", "frame"],
      labels: { dumbhead: { de: "Klotzkopf", en: "Dumbhead" }, frame: { de: "Rahmen", en: "Frame" } }, default: "dumbhead",
      describe: { de: "Klotzkopf: ein Arm mitten durch die Bank mit einem schweren Klotz oben und einer Fußstange unten; Rahmen: zwei Arme links und rechts der Bank mit einer Querstange oben und unten.", en: "Dumbhead: one arm through the middle of the bench with a heavy block on top and a foot bar below; frame: two arms either side of the bench with a cross bar at the top and the bottom." } },
    stave: { type: "boolean", label: { de: "Daube", en: "Stave" }, default: true,
      describe: { de: "Eine Fassdaube aus heller Eiche liegt eingeklemmt auf dem Auflagebrett; ohne sie liegt der Kopf auf dem Brett.", en: "A barrel stave of light oak lies clamped on the work rest; without it the head rests on the board." } },
    colour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#8a6a48",
      describe: { de: "Farbe des Holzes der Bank: Esche #a08060, Eiche #8a6a48, alt und dunkel #5e4a36.", en: "Colour of the wood of the bench: ash #a08060, oak #8a6a48, old and dark #5e4a36." } },
  },
  presets: {
    cooper: { label: { de: "Böttcher", en: "Cooper" }, values: { length: 1.8, height: 0.52, ramp: 16, style: "dumbhead", stave: true } },
    bodger: { label: { de: "Grünholz", en: "Bodger" }, values: { length: 1.4, height: 0.46, ramp: 26, style: "frame", stave: false, colour: "#a08060" } },
  },
  rig: { clamp: { label: { de: "Klemmarm", en: "Clamp arm" }, type: "rotate", axis: [0, 0, -1], min: 0, max: 20 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 3000, drawCalls: 3 },
  build(p) {
    const holz = material("wood", p.colour, 1, 650, { grain: "part" });
    const eiche = material("wood", "#c8a676", 2, 700, { grain: "part" });
    const t = new Parts();
    const L = p.length, H = p.height, W = 0.24, dick = 0.06, a = (p.ramp * Math.PI) / 180;
    const sin = Math.sin(a), cos = Math.cos(a), tan = Math.tan(a);
    // The bench along x, its top at the seat height; the rider sits at −x and works toward +x
    t.add(holz, grained(rounded(L, dick, W, 0.008, 0, H - dick / 2, 0), "x"));

    // Four legs, eight-sided and tapered, splayed 12° to the side and 9° to the ends
    const unter = H - dick + 0.02, r0 = 0.024;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const oben = new Vector3(sx * (L / 2 - 0.1), unter, sz * (W / 2 - 0.05));
      const fuss = new Vector3(oben.x + sx * Math.tan(0.16) * unter, 0, oben.z + sz * Math.tan(0.21) * unter);
      const dir = oben.clone().sub(fuss), lang = dir.length();
      dir.normalize();
      // The lowest rim of the tilted foot sits on the floor
      fuss.y = r0 * Math.sqrt(1 - dir.y * dir.y);
      const g = new CylinderGeometry(r0 * 0.8, r0, lang, 8).translate(0, lang / 2, 0);
      t.add(holz, grained(g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir)).translate(fuss.x, fuss.y, fuss.z), "y"));
    }

    // The work rest: a board rising toward the rider, its far end on the bench, its near end on a block
    const rl = 0.32 * L, rt = 0.035, rw = 0.2, xf = L / 2 - 0.08;
    // Centre of the board: its lowest far corner sits 4 mm into the bench top
    const xc = xf - (rl / 2) * cos + (rt / 2) * sin, yc = H - 0.004 + (rl / 2) * sin + (rt / 2) * cos;
    t.add(holz, grained(rounded(rl, rt, rw, 0.004, 0, 0, 0).rotateZ(-a).translate(xc, yc, 0), "x"));
    const oberkante = (x: number) => yc + (xc - x) * tan + (rt / 2) / cos;
    const xn = xc - (rl / 2) * cos, xk = xn + 0.06;
    const hk = yc + (xc - xk) * tan - (rt / 2) / cos - H + 0.01;
    t.add(holz, grained(rounded(0.08, hk, rw - 0.03, 0.004, xk, H + hk / 2 - 0.002, 0), "z"));

    // The clamp arm turns about a pin through the bench, a little past the middle of the rest
    const xa = xc + 0.1 * rl, yp = H - dick / 2, dicke = p.stave ? 0.028 : 0;
    // Under the head: the top of the stave (or of the rest) along the slope
    const auf = (x: number) => oberkante(x) + dicke / cos + 0.002;
    const yt = 0.11, kopf = 0.075, klotz = p.style === "dumbhead";
    // The head: a block overhanging toward the rider (dumbhead) or a cross bar (frame), its sole on the work along the
    // slope, centred at xh and hl long
    const hl = klotz ? 0.17 : 0.06, xh = klotz ? xa + 0.03 - hl / 2 : xa - 0.01;
    // The arm opens until the far end of the sole would touch the work, at most 20°
    const fx = xh + (hl / 2) * cos - xa, fy = auf(xh) - (hl / 2) * sin - yp;
    let max = 0;
    for (let g = 1; g <= 20; g++) {
      const w = (g * Math.PI) / 180, x = xa + fx * Math.cos(w) + fy * Math.sin(w), y = yp - fx * Math.sin(w) + fy * Math.cos(w);
      if (y < auf(x) - 0.002) break;
      max = g;
    }
    const arm = t.moving("clamp", xa, yp, 0, { max });
    if (klotz) {
      // One arm through the middle, a foot bar through its lower end
      const top = auf(xh) + kopf * 0.6;
      arm.add(holz, grained(rounded(0.05, top - yt + 0.03, 0.045, 0.004, xa, (top + yt - 0.03) / 2, 0), "y"));
      arm.add(holz, grained(rounded(hl, kopf, 0.16, 0.008, 0, 0, 0).rotateZ(-a).translate(xh + (kopf / 2) * sin, auf(xh) + (kopf / 2) * cos, 0), "x"));
      arm.add(holz, grained(new CylinderGeometry(0.018, 0.018, 0.44, 10).rotateX(Math.PI / 2).translate(xa, yt, 0), "z"));
      t.add(holz, grained(new CylinderGeometry(0.012, 0.012, W + 0.05, 8).rotateX(Math.PI / 2).translate(xa, yp, 0), "z"));
    } else {
      // Two arms either side of the bench, the cross bar on top, a foot bar below
      const za = W / 2 + 0.03, top = auf(xh) + 0.06;
      for (const s of [-1, 1]) arm.add(holz, grained(rounded(0.05, top - yt + 0.03, 0.035, 0.004, xa, (top + yt - 0.03) / 2, s * za), "y"));
      arm.add(holz, grained(rounded(hl, 0.05, 2 * za + 0.035, 0.006, 0, 0, 0).rotateZ(-a).translate(xh + 0.025 * sin, auf(xh) + 0.025 * cos, 0), "z"));
      arm.add(holz, grained(new CylinderGeometry(0.018, 0.018, 2 * za + 0.12, 10).rotateX(Math.PI / 2).translate(xa, yt, 0), "z"));
      t.add(holz, grained(new CylinderGeometry(0.012, 0.012, 2 * za + 0.08, 8).rotateX(Math.PI / 2).translate(xa, yp, 0), "z"));
    }

    // The stave on the rest, its far end under the head, the rest of it toward the rider along the slope
    if (p.stave) {
      const ls = Math.min(0.8, rl + 0.25), x1 = xa + (klotz ? -0.035 : 0.05), x0 = x1 - ls * cos;
      const mx = (x0 + x1) / 2, my = oberkante(mx) + (dicke / 2) / cos;
      t.add(eiche, grained(rounded(ls, dicke, 0.085, 0.006, 0, 0, 0).rotateZ(-a).translate(mx, my, 0), "x"));
    }
    return t.group();
  },
});
