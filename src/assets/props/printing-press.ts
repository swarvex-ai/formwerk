import { BoxGeometry, ExtrudeGeometry, Path, Shape } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const printingPress = defineAsset({
  id: "printing-press", category: "props",
  title: { de: "Handpresse", en: "Printing press" },
  description: { de: "Eine eiserne Handpresse: ein gegossenes Gestell mit Tiegel über zwei Laufschienen, auf denen das Fundament mit der eingespannten Form liegt; der Bengel dreht sich als bewegliches Teil „bar“, der Deckel mit dem Pergament klappt als „tympan“ auf.", en: "An iron hand press: a cast frame with the platen over two rails on which the bed with the locked-up forme lies; the bar swings as the movable part \"bar\", and the tympan with its parchment folds up as \"tympan\"." },
  params: {
    platen: { type: "number", label: { de: "Tiegelbreite", en: "Platen width" }, min: 0.3, max: 0.7, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Breite des Tiegels, der Druckplatte, quer zur Presse: 0,32 m eine kleine Abziehpresse, 0,5 m eine übliche Albion, 0,65 m eine große Zeitungspresse; die Tiefe ist drei Viertel davon.", en: "Width of the platen, the pressing plate, across the press: 0.32 m a small proof press, 0.5 m a usual Albion, 0.65 m a large newspaper press; its depth is three quarters of that." } },
    height: { type: "number", label: { de: "Fundamenthöhe", en: "Bed height" }, min: 0.8, max: 1, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Höhe der Oberkante des Fundaments, auf dem die Form liegt: 0,9 m üblich, 0,8 m für eine niedrige Presse.", en: "Height of the top of the bed on which the forme lies: 0.9 m usual, 0.8 m for a low press." } },
    reach: { type: "number", label: { de: "Schienenlänge", en: "Rail reach" }, min: 0.7, max: 1.3, step: 0.01, default: 1, unit: "m",
      describe: { de: "Wie weit die Laufschienen von der Mitte des Gestells nach vorn reichen, wo das Fundament zum Einlegen herausgefahren steht: 1 m üblich, 0,75 m bei einer kleinen Presse.", en: "How far the rails reach forward from the middle of the frame, where the bed stands run out for loading: 1 m usual, 0.75 m on a small press." } },
    bar: { type: "number", label: { de: "Bengellänge", en: "Bar length" }, min: 0.5, max: 0.9, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Länge des Bengels, des Hebels, mit dem der Drucker den Tiegel herunterzieht, von der Spindel bis zum Griffende: 0,7 m üblich, 0,85 m an einer großen Presse.", en: "Length of the bar, the lever the pressman pulls to bring the platen down, from the spindle to the end of the grip: 0.7 m usual, 0.85 m on a large press." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["albion", "columbian"], labels: { albion: { de: "Albion", en: "Albion" }, columbian: { de: "Columbia", en: "Columbian" } }, default: "albion",
      describe: { de: "Albion: Gestell mit rundem Bogen oben und einem Federkasten darauf; Columbia: gerader Kopf mit einem Hebel obenauf, der am Ende ein Gegengewicht als Kugel trägt.", en: "Albion: a frame with a round arch on top and a spring box on it; Columbian: a straight head with a lever on top that carries a counterweight ball at its end." } },
    forme: { type: "boolean", label: { de: "Form", en: "Forme" }, default: true,
      describe: { de: "Eine eingespannte Satzform auf dem Fundament: ein Eisenrahmen mit Zeilen aus Bleilettern; aus für ein leeres Fundament.", en: "A locked-up forme on the bed: an iron chase holding lines of lead type; off for an empty bed." } },
    color: { type: "color", label: { de: "Eisenfarbe", en: "Iron colour" }, default: "#2e2d2b",
      describe: { de: "Farbe des Gusseisens: schwarz #2e2d2b, dunkelgrün gestrichen #33402f, rotbraun #4a2e24.", en: "Colour of the cast iron: black #2e2d2b, painted dark green #33402f, red-brown #4a2e24." } },
  },
  presets: {
    albion: { label: { de: "Albion-Presse", en: "Albion press" }, values: { style: "albion", platen: 0.5 } },
    columbian: { label: { de: "Columbia-Presse", en: "Columbian press" }, values: { style: "columbian", platen: 0.62, bar: 0.85, reach: 1.15, color: "#33402f" } },
    "proof-press": { label: { de: "Abziehpresse", en: "Proof press" }, values: { platen: 0.32, height: 0.84, reach: 0.75, bar: 0.55 } },
  },
  rig: {
    bar: { label: { de: "Bengel", en: "Bar" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 70 },
    tympan: { label: { de: "Deckel", en: "Tympan" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 100 },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const eisen = material("iron", p.color, 3, undefined, { rust: 0 }), pergament = material("paint", "#e4d9bd", 1, undefined, { plain: true });
    const t = new Parts(), P = p.platen, Pd = 0.75 * P, H = p.height, L = p.reach;
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    // Heights: feet, rails (the bed rides on them), the platen a few centimetres over the forme, the head above the spindle
    const yf = 0.06, yRt = H - 0.05, yRb = yRt - 0.07, yp0 = H + 0.06, yp1 = yp0 + 0.04, yh = yp1 + 0.32;
    const Xi = P / 2 + 0.06, Xo = Xi + 0.1, tief = 0.12, xr = 0.32 * P;

    // Staple seen from the front: two cheeks with a winter under the rails, the head on top; extruded along z
    const s = new Shape(), unten = yf, xf = Xo + 0.05;
    s.moveTo(-xf, unten);
    s.lineTo(xf, unten);
    s.lineTo(Xo, unten + 0.18);
    if (p.style === "albion") {
      s.lineTo(Xo, yh + 0.06);
      s.quadraticCurveTo(Xo, yh + 0.3, 0, yh + 0.3);
      s.quadraticCurveTo(-Xo, yh + 0.3, -Xo, yh + 0.06);
    } else {
      s.lineTo(Xo, yh + 0.12);
      s.lineTo(Xo + 0.04, yh + 0.16);
      s.lineTo(-Xo - 0.04, yh + 0.16);
      s.lineTo(-Xo, yh + 0.12);
    }
    s.lineTo(-Xo, unten + 0.18);
    s.lineTo(-xf, unten);
    // Openings with rounded corners: the upper one for rails, bed and platen, the lower one between the legs
    const loch = (x0: number, y0: number, x1: number, y1: number, r: number) => {
      const h = new Path();
      h.moveTo(x0 + r, y0);
      h.lineTo(x1 - r, y0);
      h.quadraticCurveTo(x1, y0, x1, y0 + r);
      h.lineTo(x1, y1 - r);
      h.quadraticCurveTo(x1, y1, x1 - r, y1);
      h.lineTo(x0 + r, y1);
      h.quadraticCurveTo(x0, y1, x0, y1 - r);
      h.lineTo(x0, y0 + r);
      h.quadraticCurveTo(x0, y0, x0 + r, y0);
      return h;
    };
    s.holes.push(loch(-Xi, yRb, Xi, yh, 0.06), loch(-Xi, unten + 0.12, Xi, yRb - 0.1, 0.08));
    const f = 0.008;
    t.add(eisen, new ExtrudeGeometry(s, { depth: tief - 2 * f, bevelEnabled: true, bevelThickness: f, bevelSize: f, bevelSegments: 1, curveSegments: 8 }).translate(0, 0, -tief / 2 + f));
    // Feet under the cheeks, front to back
    for (const x of [-1, 1]) t.add(eisen, rounded(0.16, yf, 0.8, 0.01, x * (Xi + Xo) / 2, yf / 2, 0, 1));

    // Head top: a spring box (Albion) or a counterweight lever with a ball on a post (Columbian)
    if (p.style === "albion") {
      t.add(eisen, turned([[0.001, 0], [0.085, 0], [0.085, 0.02], [0.065, 0.03], [0.065, 0.13], [0.075, 0.14], [0.075, 0.16], [0.001, 0.17]], 20, 0, yh + 0.27, 0));
    } else {
      const yk = yh + 0.16, xl = Xo + 0.32;
      t.add(eisen, rounded(0.06, 0.14, 0.06, 0.008, -Xo + 0.06, yk + 0.07, 0, 1));
      t.add(eisen, rounded(0.02, 0.12, 0.02, 0.004, 0, yk + 0.06, 0, 1));
      t.add(eisen, rounded(xl + Xo, 0.05, 0.05, 0.01, (xl - Xo) / 2, yk + 0.14, 0, 1));
      t.add(eisen, turned([[0.001, -0.1], [0.06, -0.085], [0.095, -0.03], [0.095, 0.03], [0.06, 0.085], [0.001, 0.1]], 16, xl, yk + 0.14, 0));
    }

    // Rails from behind the staple to the front, on two turned legs joined by a stretcher
    const zl = L - 0.06;
    for (const x of [-xr, xr]) {
      t.add(eisen, rounded(0.05, 0.07, L + 0.16, 0.008, x, yRt - 0.035, (L - 0.16) / 2, 1));
      t.add(eisen, turned([[0.001, 0], [0.06, 0], [0.06, 0.03], [0.035, 0.06], [0.03, yRb - 0.06], [0.04, yRb - 0.03], [0.04, yRb], [0.001, yRb]], 14, x, 0, zl));
    }
    t.add(eisen, rounded(2 * xr, 0.05, 0.04, 0.006, 0, 0.22, zl, 1));
    // Rounce: a spindle out of the right rail with a wheel and a crank handle, in front of the staple
    const zr = 0.06 + tief / 2 + 0.1, yrc = yRt - 0.035;
    t.add(eisen, turned([[0.015, 0], [0.015, 0.2], [0.001, 0.2]], 10).rotateZ(-Math.PI / 2).translate(xr, yrc, zr));
    t.add(eisen, turned([[0.001, 0], [0.07, 0], [0.07, 0.025], [0.001, 0.025]], 18).rotateZ(-Math.PI / 2).translate(xr + 0.1, yrc, zr));
    t.add(eisen, rounded(0.02, 0.16, 0.035, 0.006, xr + 0.135, yrc + 0.07, zr, 1));
    t.add(eisen, turned([[0.001, 0], [0.016, 0.01], [0.018, 0.06], [0.012, 0.1], [0.001, 0.105]], 10).rotateZ(-Math.PI / 2).translate(xr + 0.145, yrc + 0.14, zr));

    // Bed run out to the front, with the forme: a chase and lines of type, a quoin gap at the end
    const Db = Pd + 0.16, Wb = P + 0.08, zb = L - 0.04 - Db / 2;
    t.add(eisen, rounded(Wb, 0.05, Db, 0.006, 0, yRt + 0.025, zb, 1));
    if (p.forme) {
      const cw = P - 0.02, cd = Pd - 0.02, b = 0.025, hc = 0.024;
      for (const k of [-1, 1]) {
        t.add(eisen, blk(cw, hc, b, 0, H + hc / 2, zb + k * (cd / 2 - b / 2)));
        t.add(eisen, blk(b, hc, cd - 2 * b, k * (cw / 2 - b / 2), H + hc / 2, zb));
      }
      const iw = cw - 2 * b - 0.06, id = cd - 2 * b - 0.03, n = Math.max(4, Math.round(id / 0.03)), dz = id / n;
      for (let i = 0; i < n; i++) {
        const kurz = i % 5 === 4 ? 0.55 : 1;
        t.add(eisen, blk(iw * kurz, hc - 0.002, dz * 0.8, -iw / 2 + (iw * kurz) / 2, H + (hc - 0.002) / 2, zb - id / 2 + (i + 0.5) * dz));
      }
    }
    // Tympan: an iron frame with parchment, hinged at the front end of the bed, lying over the forme when closed
    const zt = zb + Db / 2, yt = H + 0.034, Tw = Wb - 0.02, Td = Db - 0.03, st = 0.016;
    // Hinge knuckles on the front end of the bed, under the tympan's pins
    for (const k of [-1, 1]) t.add(eisen, blk(0.07, yt - H, 0.024, k * (Tw / 2 - 0.1), H + (yt - H) / 2, zt - 0.012));
    const ty = t.moving("tympan", 0, yt, zt);
    for (const k of [-1, 1]) {
      ty.add(eisen, rounded(st, st, Td, 0.003, k * (Tw / 2 - st / 2), yt, zt - Td / 2, 1));
      ty.add(eisen, rounded(Tw, st, st, 0.003, 0, yt, zt - Td / 2 + k * (Td / 2 - st / 2), 1));
      ty.add(eisen, turned([[0.012, 0], [0.012, 0.06], [0.001, 0.06]], 10).rotateZ(-Math.PI / 2).translate(k * (Tw / 2 - 0.1) - 0.03, yt, zt));
    }
    ty.add(pergament, blk(Tw - 2 * st + 0.004, 0.003, Td - 2 * st + 0.004, 0, yt, zt - Td / 2));

    // Platen with ribs, hanging from the spindle under the head
    t.add(eisen, rounded(P, yp1 - yp0, Pd, 0.006, 0, (yp0 + yp1) / 2, 0, 1));
    for (const k of [-1, 1]) t.add(eisen, rounded(P - 0.04, 0.03, 0.025, 0.005, 0, yp1 + 0.015, k * Pd * 0.25, 1));
    t.add(eisen, rounded(0.025, 0.03, Pd - 0.04, 0.005, 0, yp1 + 0.015, 0, 1));
    t.add(eisen, turned([[0.001, 0], [0.09, 0], [0.09, 0.02], [0.045, 0.06], [0.045, yh - yp1], [0.001, yh - yp1]], 16, 0, yp1, 0));

    // Bar: a hub on the spindle, an arm forward out of the staple, the lever to the right and a turned grip
    const yb = yh - 0.1, zb2 = tief / 2 + 0.1, Lb = p.bar;
    const bar = t.moving("bar", 0, yb, 0);
    bar.add(eisen, turned([[0.075, 0], [0.075, 0.07], [0.04, 0.07], [0.04, 0], [0.075, 0]], 16, 0, yb - 0.035, 0));
    bar.add(eisen, rounded(0.04, 0.035, zb2 - 0.05, 0.006, 0, yb, 0.05 + (zb2 - 0.05) / 2 + 0.01, 1));
    bar.add(eisen, rounded(Lb - 0.16, 0.035, 0.04, 0.008, (Lb - 0.16) / 2 - 0.02, yb, zb2, 1));
    bar.add(eisen, turned([[0.001, 0], [0.02, 0.01], [0.024, 0.08], [0.02, 0.15], [0.014, 0.17], [0.001, 0.18]], 12).rotateZ(-Math.PI / 2).translate(Lb - 0.2, yb, zb2));
    return t.group();
  },
});
