import { BufferGeometry, CylinderGeometry, ExtrudeGeometry, Shape, ShapeGeometry, SphereGeometry, Vector2, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

export const television = defineAsset({
  id: "television", category: "props",
  title: { de: "Röhrenfernseher", en: "CRT television" },
  description: {
    de: "Ein alter Röhrenfernseher für Wohnzimmer, Werkstätten, Läden und Szenen aus den Jahren 1950 bis 1990: ein Gehäuse aus Holz oder Kunststoff, vorn der gewölbte, glänzende Bildschirm in einem dunklen Rahmen, daneben oder darunter die Drehknöpfe und ein Lautsprechergitter, hinten die schmaler werdende Bildröhre, oben auf Wunsch eine Zimmerantenne, auf kleinen Füßen oder auf vier Beinen. Der Senderknopf dreht sich als bewegliches Teil „channel“.",
    en: "An old CRT television for living rooms, workshops, shops and scenes from 1950 to 1990: a case of wood or plastic, at the front the curved, glossy screen in a dark frame, beside or below it the knobs and a speaker grille, at the back the tapering picture tube, on top a rabbit-ear antenna if wanted, on small feet or on four legs. The channel knob turns as the movable part \"channel\".",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.36, max: 0.8, step: 0.01, default: 0.56, unit: "m",
      describe: { de: "Breite des Gehäuses: 0,38 m ein kleiner Küchenfernseher, 0,56 m üblich, 0,78 m ein großes Wohnzimmergerät.", en: "Width of the case: 0.38 m a small kitchen set, 0.56 m usual, 0.78 m a large living-room set." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 0.62, step: 0.01, default: 0.44, unit: "m",
      describe: { de: "Höhe des Gehäuses ohne Füße oder Beine: 0,32 m ein kleines Gerät, 0,44 m üblich, 0,6 m ein großes Gerät mit Knöpfen unter dem Bild.", en: "Height of the case without feet or legs: 0.32 m a small set, 0.44 m usual, 0.6 m a large set with knobs below the picture." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.28, max: 0.55, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Tiefe von der Front bis zum Ende der Bildröhre: 0,3 m ein flaches Gerät, 0,42 m üblich, 0,54 m eine lange Röhre.", en: "Depth from the front to the end of the picture tube: 0.3 m a shallow set, 0.42 m usual, 0.54 m a long tube." } },
    layout: { type: "choice", label: { de: "Bedienfeld", en: "Controls" }, options: ["side", "below"], default: "side",
      labels: { side: { de: "Daneben", en: "Beside" }, below: { de: "Darunter", en: "Below" } },
      describe: { de: "Daneben: die Knöpfe und das Lautsprechergitter in einer Leiste rechts vom Bild; darunter: in einer Leiste unter dem Bild, wie bei vielen frühen Geräten.", en: "Beside: the knobs and the speaker grille in a panel right of the picture; below: in a strip under the picture, as on many early sets." } },
    curve: { type: "number", label: { de: "Wölbung", en: "Curve" }, min: 0, max: 0.04, step: 0.005, default: 0.02, unit: "m",
      describe: { de: "Wie weit sich der Bildschirm in der Mitte nach vorn wölbt: 0 flach, 0,02 m üblich, 0,04 m eine stark gewölbte frühe Röhre.", en: "How far the screen bulges forward in the middle: 0 flat, 0.02 m usual, 0.04 m a strongly curved early tube." } },
    knobs: { type: "number", label: { de: "Drehknöpfe", en: "Knobs" }, min: 2, max: 4, step: 1, default: 3,
      describe: { de: "Drehknöpfe im Bedienfeld: 2 für Sender und Lautstärke, 3 üblich mit der Helligkeit, 4 mit dem Kontrast.", en: "Knobs in the control panel: 2 for channel and volume, 3 usual with brightness, 4 with contrast." } },
    antenna: { type: "choice", label: { de: "Antenne", en: "Antenna" }, options: ["none", "rabbit-ears"], default: "rabbit-ears",
      labels: { none: { de: "Keine", en: "None" }, "rabbit-ears": { de: "Zimmerantenne", en: "Rabbit ears" } },
      describe: { de: "Keine: nur das Gehäuse; Zimmerantenne: ein kleiner Sockel oben auf dem Gerät mit zwei schrägen Stäben aus Metall, 0,45 m lang.", en: "None: the case only; rabbit ears: a small base on top of the set with two slanted metal rods, 0.45 m long." } },
    stand: { type: "choice", label: { de: "Untergestell", en: "Stand" }, options: ["none", "feet", "legs"], default: "feet",
      labels: { none: { de: "Keins", en: "None" }, feet: { de: "Füße", en: "Feet" }, legs: { de: "Beine", en: "Legs" } },
      describe: { de: "Keins: das Gehäuse steht flach auf; Füße: vier kleine runde Füße; Beine: vier schräge Beine, 0,38 m hoch, wie bei einem Fernseher der Fünfzigerjahre auf dem Fußboden.", en: "None: the case sits flat; feet: four small round feet; legs: four splayed legs, 0.38 m high, like a 1950s television standing on the floor." } },
    case: { type: "choice", label: { de: "Gehäuse", en: "Case" }, options: ["wood", "plastic"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, plastic: { de: "Kunststoff", en: "Plastic" } },
      describe: { de: "Holz: ein Gehäuse aus Furnierholz mit Maserung, auch die Füße und Beine; Kunststoff: ein glattes Gehäuse wie bei Geräten der Siebziger- und Achtzigerjahre.", en: "Wood: a veneered case with grain, the feet and legs too; plastic: a smooth moulded case like on sets of the 1970s and 1980s." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Case colour" }, default: "#6e4428",
      describe: { de: "Farbe des Gehäuses: Nussbaum #6e4428, Teak #9a6236, helle Eiche #b0824e; aus Kunststoff Silbergrau #9a9ca0, Schwarz #26272a, Orange #d0702a.", en: "Colour of the case: walnut #6e4428, teak #9a6236, light oak #b0824e; in plastic silver grey #9a9ca0, black #26272a, orange #d0702a." } },
    screen: { type: "color", label: { de: "Bildschirm", en: "Screen" }, default: "#3a4a54",
      describe: { de: "Farbe des Bildschirmglases: ausgeschaltet Graugrün #3a4a54, fast schwarz #22282c, ein helles Bild Blaugrau #6a8aa0.", en: "Colour of the screen glass: switched off grey-green #3a4a54, nearly black #22282c, a bright picture blue-grey #6a8aa0." } },
  },
  presets: {
    "fifties-console": { label: { de: "Fünfzigerjahre", en: "Fifties console" }, values: { width: 0.62, height: 0.52, depth: 0.5, layout: "below", curve: 0.035, knobs: 4, antenna: "none", stand: "legs", colour: "#9a6236" } },
    "kitchen-portable": { label: { de: "Kofferfernseher", en: "Kitchen portable" }, values: { width: 0.38, height: 0.32, depth: 0.32, curve: 0.01, knobs: 2, stand: "none", case: "plastic", colour: "#d0702a" } },
    "eighties-set": { label: { de: "Achtzigerjahre", en: "Eighties set" }, values: { width: 0.7, height: 0.5, depth: 0.46, curve: 0.01, knobs: 4, antenna: "none", stand: "none", case: "plastic", colour: "#26272a", screen: "#6a8aa0" } },
  },
  rig: {
    channel: { label: { de: "Senderknopf", en: "Channel knob" }, type: "rotate", axis: [0, 0, 1], min: 0, max: 330 },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 6000, drawCalls: 5 },
  build(p) {
    // Five draw calls: the case, the glossy screen, the dark plastic (bezel, knobs, grille), the antenna rods and the
    // channel knob. A hollow case around a heavy glass tube: about 300 kg per cubic metre
    const gehaeuse = p.case === "wood" ? material("wood", p.colour, 2, 300) : material("plastic", p.colour, 1, 300);
    const bild = material("plastic", p.screen), dunkel = material("plastic", "#1e1c1b"), stab = material("metal", "#b8bbbf");
    const t = new Parts();
    const W = p.width, H = p.height, D = p.depth, zf = D / 2;
    const y0 = p.stand === "legs" ? 0.38 : p.stand === "feet" ? 0.014 : 0;

    /** A rounded rectangle (a superellipse) hw × hh around cx, cy */
    const umriss = (hw: number, hh: number, n = 48): Vector2[] => {
      const pts: Vector2[] = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
        pts.push(new Vector2(hw * Math.sign(c) * Math.sqrt(Math.abs(c)), hh * Math.sign(s) * Math.sqrt(Math.abs(s))));
      }
      return pts;
    };
    /** A point of the square (a, b) in −1..1 moved onto the same superellipse, and its square distance from the centre */
    const quad = (a: number, b: number): [number, number, number] => {
      const s = Math.max(Math.abs(a), Math.abs(b)), n = Math.sqrt(Math.sqrt(a ** 4 + b ** 4)), f = n > 1e-9 ? s / n : 1;
      return [a * f, b * f, s];
    };

    // The front of the case: a rounded box half the depth deep; the panel beside or below the picture
    const df = 0.5 * D, e = 0.035 + 0.04 * Math.min(W, H);
    t.add(gehaeuse, rounded(W, H, df, 0.02, 0, y0 + H / 2, zf - df / 2));
    const side = p.layout === "side", pw = side ? Math.max(0.1, 0.22 * W) : 0, ph = side ? 0 : Math.max(0.08, 0.2 * H);
    const aw = W - 2 * e - pw, ah = H - 2 * e - ph, sw = Math.min(aw, (ah * 4) / 3), sh = (sw * 3) / 4;
    const cx = -W / 2 + e + aw / 2, cy = y0 + H - e - ah / 2;

    // The picture tube behind: a rounded tube from 0.8 of the case narrowing to a flat back cap
    const hw = Math.min(0.4 * W, W / 2 - Math.abs(cx) - 0.01), hh = Math.min(0.4 * H, H / 2 - Math.abs(cy - y0 - H / 2) - 0.01), k = 0.5;
    const z1 = zf - df + 0.002, z0 = -zf;
    t.add(gehaeuse, grid(48, 3, (u, v) => {
      const a = u * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), f = k + (1 - k) * v;
      return new Vector3(cx + f * hw * Math.sign(c) * Math.sqrt(Math.abs(c)), cy + f * hh * Math.sign(s) * Math.sqrt(Math.abs(s)), z0 + v * (z1 - z0));
    }, (q) => new Vector3(q.x - cx, q.y - cy, 0)));
    t.add(gehaeuse, new ShapeGeometry(new Shape(umriss(k * hw, k * hh))).rotateY(Math.PI).translate(cx, cy, z0));

    // The screen: a dark bezel on the front and the glass in it, curving forward by `curve` at the centre
    t.add(dunkel, new ExtrudeGeometry(new Shape(umriss(sw / 2 + 0.018, sh / 2 + 0.018)), { depth: 0.008, bevelEnabled: false }).translate(cx, cy, zf - 0.002));
    const zs = zf + 0.006;
    t.add(bild, grid(16, 16, (u, v) => {
      const [a, b, s] = quad(2 * u - 1, 2 * v - 1);
      return new Vector3(cx + (a * sw) / 2, cy + (b * sh) / 2, zs + p.curve * (1 - s * s));
    }, () => new Vector3(0, 0, 1)));

    // The knobs in a column in the side panel or in a row at the right of the strip below, each with a grip bar across
    // its face; the first is the channel knob and turns about its own axis. The speaker grille: dark slats in the rest
    const kr = Math.max(0.014, Math.min(0.022, 0.05 * Math.min(W, H)));
    const knob = (): BufferGeometry[] => [turned([[0.001, 0], [kr, 0], [kr, kr * 0.6], [kr * 0.8, kr * 1.1], [0.001, kr * 1.1]], 20).rotateX(Math.PI / 2),
      rounded(kr * 1.5, kr * 0.36, kr * 0.5, kr * 0.12, 0, 0, kr * 1.25, 1)];
    const px = W / 2 - e / 2 - pw / 2, py = y0 + e / 2 + ph / 2;
    for (let i = 0; i < p.knobs; i++) {
      const x = side ? px : W / 2 - e - kr - i * 3 * kr, y = side ? y0 + H - e - kr - i * 3 * kr : py;
      const teile = i === 0 ? t.moving("channel", x, y, zf) : t;
      for (const g of knob()) teile.add(dunkel, g.translate(x, y, zf));
    }
    if (side) {
      const g1 = y0 + H - e - p.knobs * 3 * kr, g0 = y0 + e;
      for (let y = g1 - 0.006; y > g0; y -= 0.016) t.add(dunkel, rounded(pw - 0.02, 0.006, 0.004, 0.0015, px, y, zf + 0.001, 1));
    } else {
      const g0 = -W / 2 + e, g1 = W / 2 - e - p.knobs * 3 * kr;
      if (g1 - g0 > 0.03) for (let y = py + ph / 2 - e / 2 - 0.006; y > py - ph / 2 + e / 2; y -= 0.016) t.add(dunkel, rounded(g1 - g0, 0.006, 0.004, 0.0015, (g0 + g1) / 2, y, zf + 0.001, 1));
    }

    // The rabbit-ear antenna on top: a dark dome and two metal rods leaning outwards and back, each with a ball tip
    if (p.antenna === "rabbit-ears") {
      const az = zf - df / 2, ay = y0 + H, L = 0.45;
      t.add(dunkel, turned([[0.001, 0], [0.04, 0], [0.036, 0.012], [0.018, 0.026], [0.001, 0.028]], 16, 0, ay, az));
      for (const s of [-1, 1]) {
        const tip = new Vector3(0, L, 0).applyAxisAngle(new Vector3(0, 0, 1), -s * 0.5).applyAxisAngle(new Vector3(1, 0, 0), -0.25);
        t.add(stab, new CylinderGeometry(0.0025, 0.0035, L, 8).translate(0, L / 2, 0).rotateZ(-s * 0.5).rotateX(-0.25).translate(s * 0.008, ay + 0.022, az));
        t.add(stab, new SphereGeometry(0.006, 10, 6).translate(s * 0.008 + tip.x, ay + 0.022 + tip.y, az + tip.z));
      }
    }

    // Under the front of the case: four bun feet, or four tapered legs splayed outwards towards the corners
    const fx = W / 2 - 0.05, fz = df / 2 - 0.04;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      if (p.stand === "feet") t.add(gehaeuse, turned([[0.001, 0], [0.014, 0], [0.018, 0.007], [0.016, y0], [0.001, y0]], 12, sx * fx, 0, zf - df / 2 + sz * fz));
      else if (p.stand === "legs") {
        const leg = new CylinderGeometry(0.018, 0.009, y0 + 0.02, 10).translate(0, -(y0 + 0.02) / 2, 0).rotateZ(sx * 0.14).rotateX(-sz * 0.12);
        leg.computeBoundingBox();
        t.add(gehaeuse, leg.translate(sx * fx, -leg.boundingBox!.min.y, zf - df / 2 + sz * fz));
      }
    }
    return t.group();
  },
});
