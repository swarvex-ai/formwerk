import { BufferGeometry, CylinderGeometry, ExtrudeGeometry, Shape, Vector2 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const radio = defineAsset({
  id: "radio", category: "props",
  title: { de: "Röhrenradio", en: "Valve radio" },
  description: {
    de: "Ein Röhrenradio für Wohnzimmer, Küchen, Werkstätten und Szenen aus den Jahren 1930 bis 1960: ein Gehäuse aus Holz oder Bakelit, eckig oder oben gewölbt wie ein Kirchenfenster, vorn ein Lautsprecher hinter Stoff und Leisten, darunter die leuchtende Senderskala und eine Reihe Drehknöpfe, auf kleinen Füßen oder auf vier Beinen. Der Senderknopf rechts dreht sich als bewegliches Teil „tuning“.",
    en: "A valve radio for living rooms, kitchens, workshops and scenes from 1930 to 1960: a case of wood or bakelite, square or arched at the top like a church window, a speaker behind cloth and bars at the front, below it the glowing tuning dial and a row of knobs, on small feet or on four legs. The tuning knob at the right turns as the movable part \"tuning\".",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.28, max: 0.6, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Breite des Gehäuses: 0,3 m ein kleines Küchenradio, 0,42 m üblich, 0,58 m ein großes Wohnzimmergerät.", en: "Width of the case: 0.3 m a small kitchen radio, 0.42 m usual, 0.58 m a large living-room set." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.2, max: 0.48, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Höhe des Gehäuses ohne Füße oder Beine: 0,22 m ein flaches Gerät, 0,3 m üblich, 0,45 m ein hohes Kirchenfensterradio.", en: "Height of the case without feet or legs: 0.22 m a low set, 0.3 m usual, 0.45 m a tall cathedral radio." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.15, max: 0.3, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Tiefe des Gehäuses von vorn nach hinten: 0,16 m schlank, 0,2 m üblich, 0,28 m ein tiefes Gerät mit großen Röhren.", en: "Depth of the case from front to back: 0.16 m slim, 0.2 m usual, 0.28 m a deep set with large valves." } },
    style: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["box", "arch"], default: "box",
      labels: { box: { de: "Kasten", en: "Box" }, arch: { de: "Kirchenfenster", en: "Cathedral" } },
      describe: { de: "Kasten: ein eckiges Gehäuse mit gerundeten Kanten; Kirchenfenster: die Oberseite ist rund gewölbt, und der Lautsprecher folgt dem Bogen.", en: "Box: a square case with rounded edges; cathedral: the top is a round arch, and the speaker follows the curve." } },
    dial: { type: "choice", label: { de: "Skala", en: "Dial" }, options: ["strip", "round"], default: "strip",
      labels: { strip: { de: "Streifen", en: "Strip" }, round: { de: "Rund", en: "Round" } },
      describe: { de: "Streifen: eine breite, leuchtende Senderskala quer über die Front mit einem senkrechten Zeiger; rund: ein kleines rundes Fenster mit einem Zeiger von der Mitte.", en: "Strip: a wide glowing tuning scale across the front with an upright pointer; round: a small round window with a pointer from its centre." } },
    knobs: { type: "number", label: { de: "Drehknöpfe", en: "Knobs" }, min: 2, max: 4, step: 1, default: 3,
      describe: { de: "Drehknöpfe in einer Reihe unter der Skala: 2 für Lautstärke und Sender, 3 üblich mit dem Klang, 4 mit dem Wellenschalter.", en: "Knobs in a row under the dial: 2 for volume and tuning, 3 usual with tone, 4 with the band switch." } },
    bars: { type: "number", label: { de: "Leisten", en: "Bars" }, min: 0, max: 6, step: 1, default: 3,
      describe: { de: "Senkrechte Holzleisten vor dem Lautsprecherstoff: 0 nur Stoff, 3 üblich, 6 ein dichtes Gitter.", en: "Upright wooden bars in front of the speaker cloth: 0 cloth only, 3 usual, 6 a dense grille." } },
    stand: { type: "choice", label: { de: "Untergestell", en: "Stand" }, options: ["none", "feet", "legs"], default: "feet",
      labels: { none: { de: "Keins", en: "None" }, feet: { de: "Füße", en: "Feet" }, legs: { de: "Beine", en: "Legs" } },
      describe: { de: "Keins: das Gehäuse steht flach auf; Füße: vier kleine runde Füße; Beine: vier schräge Holzbeine, 0,42 m hoch, wie bei einem Radio der Fünfzigerjahre auf dem Fußboden.", en: "None: the case sits flat; feet: four small round feet; legs: four splayed wooden legs, 0.42 m high, like a 1950s radio standing on the floor." } },
    case: { type: "choice", label: { de: "Gehäuse", en: "Case" }, options: ["wood", "bakelite"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, bakelite: { de: "Bakelit", en: "Bakelite" } },
      describe: { de: "Holz: ein Gehäuse aus Furnierholz mit Maserung, auch die Leisten, Füße und Beine; Bakelit: ein glattes, glänzendes Gehäuse aus Bakelit oder Kunststoff, wie bei vielen Küchenradios.", en: "Wood: a veneered case with grain, the bars, feet and legs too; bakelite: a smooth, glossy moulded case of bakelite or plastic, as on many kitchen radios." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Case colour" }, default: "#7a4a2a",
      describe: { de: "Farbe des Gehäuses: Nussbaum #7a4a2a, dunkles Mahagoni #5a2e1e, helle Eiche #b0824e; aus Bakelit Creme #e6dcc4, Rot #a8322a, Braun #4a2e1e.", en: "Colour of the case: walnut #7a4a2a, dark mahogany #5a2e1e, light oak #b0824e; in bakelite cream #e6dcc4, red #a8322a, brown #4a2e1e." } },
    cloth: { type: "color", label: { de: "Lautsprecherstoff", en: "Speaker cloth" }, default: "#c9b27e",
      describe: { de: "Farbe des Stoffs vor dem Lautsprecher: Gold #c9b27e, Beige #d8c9a0, Braun #6e5236, Grün #5e6a48.", en: "Colour of the cloth in front of the speaker: gold #c9b27e, beige #d8c9a0, brown #6e5236, green #5e6a48." } },
    light: { type: "color", label: { de: "Skalenlicht", en: "Dial light" }, default: "#ffc65a",
      describe: { de: "Leuchtfarbe der Senderskala: warmes Gelb #ffc65a, Bernstein #ff9a3a, Grün wie ein magisches Auge #8cff8a.", en: "Glow colour of the tuning dial: warm yellow #ffc65a, amber #ff9a3a, green like a magic eye #8cff8a." } },
  },
  presets: {
    cathedral: { label: { de: "Kirchenfenster", en: "Cathedral" }, values: { style: "arch", width: 0.34, height: 0.42, dial: "round", bars: 5, colour: "#5a2e1e" } },
    kitchen: { label: { de: "Küchenradio", en: "Kitchen radio" }, values: { width: 0.32, height: 0.22, depth: 0.16, knobs: 2, bars: 0, stand: "none", case: "bakelite", colour: "#e6dcc4", cloth: "#6e5236" } },
    "fifties-console": { label: { de: "Fünfzigerjahre", en: "Fifties console" }, values: { width: 0.56, height: 0.32, depth: 0.26, knobs: 4, bars: 0, stand: "legs", colour: "#b0824e", cloth: "#d8c9a0" } },
  },
  rig: {
    tuning: { label: { de: "Senderknopf", en: "Tuning knob" }, type: "rotate", axis: [0, 0, 1], min: 0, max: 300 },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 6000, drawCalls: 5 },
  build(p) {
    // Five draw calls: the case, the speaker cloth, the glowing dial, the bakelite knobs and the turning knob.
    // A hollow case around a chassis: about 250 kg per cubic metre
    const holz = p.case === "wood" ? material("wood", p.colour, 2, 250) : material("plastic", p.colour, 1, 250), stoff = material("paint", p.cloth, 1, 250, { plain: true });
    const licht = material("glow", p.light), knopf = material("plastic", "#2a1d16");
    const t = new Parts();
    const W = p.width, H = p.height, D = p.depth, zf = D / 2;
    const y0 = p.stand === "legs" ? 0.42 : p.stand === "feet" ? 0.014 : 0;
    // The arch: an ellipse over the full width that rises at most half the height
    const rx = W / 2, ry = Math.min(W / 2, H * 0.5), hs = H - ry;
    /** The case outline seen from the front, inset by m, from y = lo up */
    const umriss = (m: number, lo: number): Vector2[] => {
      if (p.style === "box") return [new Vector2(-rx + m, lo), new Vector2(rx - m, lo), new Vector2(rx - m, H - m), new Vector2(-rx + m, H - m)];
      const pts = [new Vector2(-rx + m, lo), new Vector2(rx - m, lo)];
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI;
        pts.push(new Vector2((rx - m) * Math.cos(a), hs + (ry - m) * Math.sin(a)));
      }
      return pts;
    };
    /** The top of the outline inset by m at x */
    const oben = (x: number, m: number) => p.style === "box" ? H - m : hs + (ry - m) * Math.sqrt(Math.max(0, 1 - (x / (rx - m)) ** 2));

    // The case: a rounded box, or the arched outline extruded with a small bevel
    if (p.style === "box") t.add(holz, rounded(W, H, D, 0.018, 0, y0 + H / 2, 0));
    else {
      const b = 0.008;
      t.add(holz, new ExtrudeGeometry(new Shape(umriss(b, b)), { depth: D - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2 })
        .translate(0, y0, -(D - 2 * b) / 2));
    }

    // The speaker cloth in the upper part of the front, inset from the edges, and the bars in front of it
    const m = Math.max(0.03, 0.1 * W), lo = 0.45 * H;
    t.add(stoff, new ExtrudeGeometry(new Shape(umriss(m, lo)), { depth: 0.003, bevelEnabled: false }).translate(0, y0, zf - 0.001));
    const bw = 0.012;
    for (let i = 0; i < p.bars; i++) {
      const x = (-rx + m + bw) + ((i + 0.5) / p.bars) * (2 * (rx - m - bw)), top = oben(x, m) - 0.004;
      t.add(holz, rounded(bw, top - lo, 0.008, 0.002, x, y0 + (lo + top) / 2, zf + 0.004, 1));
    }

    // The dial between the cloth and the knobs: a wide lit strip with an upright pointer, or a round window with a
    // pointer from its centre; a dark bezel around it
    if (p.dial === "strip") {
      const dw = Math.min(0.6 * W, W - 2 * m), dh = Math.min(0.045, 0.12 * H), dy = y0 + 0.32 * H;
      t.add(knopf, rounded(dw + 0.012, dh + 0.012, 0.004, 0.003, 0, dy, zf + 0.001, 1));
      t.add(licht, rounded(dw, dh, 0.004, 0.002, 0, dy, zf + 0.003, 1));
      t.add(knopf, rounded(0.003, dh * 0.9, 0.002, 0.0005, -dw * 0.18, dy, zf + 0.006, 1));
    } else {
      const r = Math.min(0.05, 0.09 * H), dy = y0 + 0.33 * H;
      t.add(knopf, new CylinderGeometry(r + 0.007, r + 0.007, 0.004, 32).rotateX(Math.PI / 2).translate(0, dy, zf + 0.001));
      t.add(licht, new CylinderGeometry(r, r, 0.004, 32).rotateX(Math.PI / 2).translate(0, dy, zf + 0.003));
      t.add(knopf, rounded(0.003, r * 0.85, 0.002, 0.0005, 0, r * 0.42, 0, 1).rotateZ(-0.6).translate(0, dy, zf + 0.006));
    }

    // The knobs in a row along the bottom; the rightmost tunes and turns about its own axis
    const kr = Math.max(0.013, Math.min(0.022, 0.07 * H)), ky = y0 + 0.14 * H, span = Math.min(0.64 * W, W - 2 * m);
    const knob = (): BufferGeometry => turned([[0.001, 0], [kr, 0], [kr, kr * 0.5], [kr * 0.82, kr * 0.95], [0.001, kr]], 20).rotateX(Math.PI / 2);
    for (let i = 0; i < p.knobs; i++) {
      const x = -span / 2 + (i / (p.knobs - 1)) * span;
      if (i === p.knobs - 1) t.moving("tuning", x, ky, zf).add(knopf, knob().translate(x, ky, zf));
      else t.add(knopf, knob().translate(x, ky, zf));
    }

    // Under the case: four bun feet, or four tapered legs splayed outwards towards the corners
    const fx = W / 2 - 0.04, fz = D / 2 - 0.035;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      if (p.stand === "feet") t.add(holz, turned([[0.001, 0], [0.012, 0], [0.016, 0.007], [0.014, y0], [0.001, y0]], 12, sx * fx, 0, sz * fz));
      else if (p.stand === "legs") {
        const leg = new CylinderGeometry(0.016, 0.009, y0 + 0.02, 10).translate(0, -(y0 + 0.02) / 2, 0).rotateZ(sx * 0.12).rotateX(-sz * 0.1);
        leg.computeBoundingBox();
        t.add(holz, leg.translate(sx * fx, -leg.boundingBox!.min.y, sz * fz));
      }
    }
    return t.group();
  },
});
