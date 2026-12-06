import { CatmullRomCurve3, TubeGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const bistroTable = defineAsset({
  id: "bistro-table", category: "furniture",
  title: { de: "Bistrotisch", en: "Bistro table" },
  description: {
    de: "Kleiner Cafétisch mit runder oder eckiger Platte aus Marmor, Holz oder Zink auf einer gusseisernen Säule mit drei oder vier geschwungenen Füßen oder einem Tellerfuß; die Platte lässt sich hochklappen.",
    en: "A small café table with a round or square marble, wooden or zinc top on a cast-iron column with three or four curved feet or a round disc foot; the top tips up.",
  },
  params: {
    size: { type: "number", label: { de: "Plattengröße", en: "Top size" }, min: 0.5, max: 0.9, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Durchmesser der runden Platte oder Seitenlänge der eckigen: 0,6 m für zwei Personen, 0,8 m für vier.", en: "Diameter of a round top or side of a square one: 0.6 m seats two, 0.8 m four." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.7, max: 1.1, step: 0.01, default: 0.74, unit: "m",
      describe: { de: "Höhe bis Oberkante Platte: 0,74 m zum Sitzen, 1,05 m als Stehtisch an der Theke.", en: "Height to the top surface: 0.74 m to sit at, 1.05 m as a standing table at the bar." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["round", "square"], labels: { round: { de: "rund", en: "round" }, square: { de: "eckig", en: "square" } }, default: "round",
      describe: { de: "Runde oder quadratische Platte.", en: "Round or square top." } },
    top: { type: "choice", label: { de: "Platte", en: "Top" }, options: ["marble", "wood", "zinc"], labels: { marble: { de: "Marmor", en: "marble" }, wood: { de: "Holz", en: "wood" }, zinc: { de: "Zink", en: "zinc" } }, default: "marble",
      describe: { de: "Werkstoff der Platte: Marmor 2 cm, Holz 3 cm, Zinkblech über einem Kern 2,5 cm stark.", en: "Material of the top: marble 2 cm, wood 3 cm, zinc sheet over a core 2.5 cm thick." } },
    rim: { type: "boolean", label: { de: "Metallrand", en: "Metal rim" }, default: true,
      describe: { de: "Ein Messingband schützt die Kante der Platte.", en: "A brass band protects the edge of the top." } },
    foot: { type: "choice", label: { de: "Fuß", en: "Foot" }, options: ["tripod", "cross", "disc"], labels: { tripod: { de: "drei Füße", en: "three feet" }, cross: { de: "vier Füße", en: "four feet" }, disc: { de: "Tellerfuß", en: "disc" } }, default: "tripod",
      describe: { de: "Drei oder vier geschwungene Gussfüße oder ein schwerer runder Teller.", en: "Three or four curved cast feet or a heavy round disc." } },
    span: { type: "number", label: { de: "Fußweite", en: "Foot span" }, min: 0.35, max: 0.7, step: 0.01, default: 0.48, unit: "m",
      describe: { de: "Durchmesser über die Fußenden oder den Teller: etwa 0,45 m unter einer 0,6-m-Platte.", en: "Diameter across the foot ends or the disc: about 0.45 m under a 0.6 m top." } },
    column: { type: "number", label: { de: "Säulendicke", en: "Column width" }, min: 0.03, max: 0.08, step: 0.005, default: 0.045, unit: "m",
      describe: { de: "Durchmesser der Säule: 0,04 m schlank, 0,07 m kräftig.", en: "Diameter of the column: 0.04 m slender, 0.07 m sturdy." } },
    colour: { type: "color", label: { de: "Plattenfarbe", en: "Top colour" }, default: "#e6e2da",
      describe: { de: "Farbe der Platte: weißer Marmor, Eichenholz, mattes Zink.", en: "Colour of the top: white marble, oak, dull zinc." } },
    frame: { type: "color", label: { de: "Gussfarbe", en: "Iron colour" }, default: "#26282a",
      describe: { de: "Lack des Gestells: Schwarz, Dunkelgrün, Grau.", en: "Paint of the cast base: black, dark green, grey." } },
  },
  presets: {
    parisian: { label: { de: "Pariser Café", en: "Parisian café" }, values: { shape: "round", top: "marble", rim: true, foot: "tripod" } },
    "bar-table": { label: { de: "Stehtisch", en: "Bar table" }, values: { height: 1.05, size: 0.65, foot: "disc", span: 0.5, column: 0.07, top: "wood", rim: false, colour: "#8e5f36" } },
    bistro: { label: { de: "Eckiger Bistrotisch", en: "Square bistro table" }, values: { shape: "square", size: 0.7, top: "wood", rim: false, foot: "cross", span: 0.56, colour: "#a87a4a", frame: "#2e3b33" } },
    zinc: { label: { de: "Zinktisch", en: "Zinc table" }, values: { top: "zinc", colour: "#a4a9ab", rim: true, foot: "cross", size: 0.7, span: 0.55 } },
  },
  rig: { top: { label: { de: "Platte", en: "Top" }, type: "rotate", axis: [1, 0, 0], min: 0, max: 90 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const iron = material("iron", p.frame, 2, undefined, { rust: 0 });
    const platte = p.top === "marble" ? material("stone", p.colour, 0.6) : p.top === "wood" ? material("wood", p.colour, 1, 600, { grain: "level" }) : material("metal", p.colour);
    const messing = material("metal", "#b8964e");
    const t = new Parts();
    const s = p.size, R = s / 2, th = p.top === "marble" ? 0.02 : p.top === "wood" ? 0.03 : 0.025;
    const y1 = p.height, y0 = y1 - th, c = p.column / 2, eck = p.shape === "square";
    // Bracket under the top: a cast cross of two bars on a flange; the top tips about a pin through the column head
    const bracket = 0.02, hy = y0 - bracket, kopf = hy - 0.03;
    const top = t.moving("top", 0, hy, c * 1.15 + 0.012);
    if (eck) top.add(platte, rounded(s, th, s, Math.min(0.006, th * 0.3), 0, y0 + th / 2, 0, 3));
    else top.add(platte, turned([[0.001, 0], [R - 0.004, 0], [R, 0.004], [R, th - 0.004], [R - 0.004, th], [0.001, th]], 56, 0, y0, 0));
    const arm = (eck ? R : R * 0.82) - 0.06;
    for (const [w, d] of [[2 * arm, 0.03], [0.03, 2 * arm]]) top.add(iron, rounded(w, bracket, d, 0.004, 0, hy + bracket / 2, 0));
    top.add(iron, turned([[0.001, 0], [c * 1.6 + 0.015, 0], [c * 1.6 + 0.015, bracket], [0.001, bracket]], 24, 0, hy, 0));
    if (p.rim) {
      // A brass band round the edge with a lip over the top surface
      if (eck) {
        for (const sx of [-1, 1]) {
          top.add(messing, rounded(0.006, th + 0.004, s + 0.012, 0.002, sx * (R + 0.003), y0 + th / 2 + 0.001, 0));
          top.add(messing, rounded(s, th + 0.004, 0.006, 0.002, 0, y0 + th / 2 + 0.001, sx * (R + 0.003)));
        }
      } else top.add(messing, turned([[R - 0.001, -0.002], [R + 0.004, -0.002], [R + 0.005, 0.001], [R + 0.005, th - 0.001], [R + 0.003, th + 0.002], [R - 0.005, th + 0.002], [R - 0.005, th]], 56, 0, y0, 0));
    }
    // Column: a ring under the head, a slight swell, a collar above the foot
    const hub = p.foot === "disc" ? 0.05 : Math.min(0.16, 0.2 * p.span + 0.05), yb = hub + 0.03;
    t.add(iron, turned([[c * 1.5, yb - 0.03], [c * 1.5, yb], [c * 1.15, yb + 0.012], [c, yb + 0.03], [c * 1.08, (yb + kopf) * 0.45], [c, kopf - 0.04],
      [c * 1.35, kopf - 0.03], [c * 1.35, kopf - 0.015], [c * 1.15, kopf], [c * 1.15, hy], [0.001, hy]], 24));
    // The tilting pin: a short bar across the head
    t.add(iron, rounded(2 * c * 1.15 + 0.024, 0.016, 0.016, 0.004, 0, hy - 0.009, 0));
    const L = p.span / 2;
    if (p.foot === "disc") {
      // A heavy cast disc with a domed top and a bevelled edge
      t.add(iron, turned([[0.001, 0], [L, 0], [L, 0.012], [L - 0.012, 0.022], [L * 0.55, 0.035], [c * 1.6, hub], [c * 1.5, yb - 0.03], [0.001, yb - 0.03]], 48));
    } else {
      // Hub at the foot of the column, then three or four legs curving out and down to a round pad on the floor
      const n = p.foot === "tripod" ? 3 : 4, rl = 0.013;
      t.add(iron, turned([[0.001, hub - 0.05], [c * 1.25, hub - 0.05], [c * 1.7, hub - 0.03], [c * 1.75, hub], [c * 1.5, yb - 0.03], [0.001, yb - 0.03]], 24));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + (n === 4 ? Math.PI / 4 : Math.PI / 2);
        const pts = [[c * 0.9, hub - 0.01], [c + (L - c) * 0.3, hub - 0.012], [c + (L - c) * 0.62, hub * 0.6], [L - 0.025, 0.04], [L, 0.016]];
        const kurve = new CatmullRomCurve3(pts.map(([r, y]) => new Vector3(r, y, 0)));
        t.add(iron, new TubeGeometry(kurve, 20, rl, 8, false).rotateY(-a));
        t.add(iron, turned([[0.001, 0], [0.02, 0], [0.02, 0.006], [0.014, 0.016], [0.001, 0.02]], 12, L, 0, 0).rotateY(-a));
      }
    }
    return t.group();
  },
});
