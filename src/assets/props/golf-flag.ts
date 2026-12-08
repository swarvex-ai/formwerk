import { DoubleSide, SphereGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

// The cup is 108 mm across (4.25 in) by the rules; a golf ball is 42.7 mm
const CUP = 0.054, BALL = 0.02135;

export const golfFlag = defineAsset({
  id: "golf-flag", category: "props",
  title: { de: "Golffahne", en: "Golf flag" },
  description: {
    de: "Ein Loch auf einem runden Grün: ein Becher mit weißem Rand, darin der Flaggenstock mit einer Fahne, rechteckig, als Wimpel oder mit Schwalbenschwanz, wahlweise geringelt und mit einem Ball neben dem Loch. Für Golfplätze, Übungsgrüns und Minigolf.",
    en: "A hole on a round green: a cup with a white rim holding the flagstick with a flag, rectangular, as a pennant or with a swallowtail, optionally striped and with a ball beside the hole. For golf courses, putting greens and mini golf.",
  },
  params: {
    height: { type: "number", label: { de: "Stockhöhe", en: "Stick height" }, min: 1, max: 2.6, step: 0.05, default: 2.13, unit: "m",
      describe: { de: "Höhe des Flaggenstocks über dem Grün: 2,13 m (7 Fuß) auf dem Golfplatz, 1,5 m auf einem Übungsgrün, 1 m beim Minigolf.", en: "Height of the flagstick above the green: 2.13 m (7 ft) on a golf course, 1.5 m on a putting green, 1 m in mini golf." } },
    flag: { type: "number", label: { de: "Fahnenbreite", en: "Flag width" }, min: 0.2, max: 0.6, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Breite der Fahne vom Stock bis zum Ende, die Höhe ist sieben Zehntel davon: 0,5 m üblich (20 × 14 Zoll), 0,3 m auf einem Übungsgrün, 0,2 m beim Minigolf.", en: "Width of the flag from the stick to its end, its height is seven tenths of it: 0.5 m usual (20 × 14 in), 0.3 m on a putting green, 0.2 m in mini golf." } },
    wave: { type: "number", label: { de: "Wind", en: "Wind" }, min: 0, max: 1, step: 0.05, default: 0.5,
      describe: { de: "Wie stark die Fahne Falten wirft: 0 hängt sie glatt, 0,5 eine leichte Brise, 1 flattert sie in kräftigem Wind.", en: "How strongly the flag ripples: 0 it hangs smooth, 0.5 a light breeze, 1 it flutters in a strong wind." } },
    green: { type: "number", label: { de: "Grün", en: "Green" }, min: 0.4, max: 2.5, step: 0.05, default: 1.5, unit: "m",
      describe: { de: "Halbmesser des runden Grüns um das Loch: 0,4 m ein Stück Kunstrasen, 1,5 m ein Übungsgrün, 2,5 m ein Ausschnitt eines Golfgrüns.", en: "Radius of the round green around the hole: 0.4 m a piece of artificial turf, 1.5 m a practice green, 2.5 m a cut-out of a golf green." } },
    shape: { type: "choice", label: { de: "Fahnenform", en: "Flag shape" }, options: ["rectangle", "pennant", "swallowtail"],
      labels: { rectangle: { de: "Rechteck", en: "Rectangle" }, pennant: { de: "Wimpel", en: "Pennant" }, swallowtail: { de: "Schwalbenschwanz", en: "Swallowtail" } }, default: "rectangle",
      describe: { de: "Form der Fahne: ein Rechteck wie auf den meisten Plätzen, ein spitzer Wimpel oder ein Rechteck mit einem Ausschnitt am Ende.", en: "Shape of the flag: a rectangle as on most courses, a pointed pennant, or a rectangle with a notch cut into its end." } },
    stripes: { type: "boolean", label: { de: "Geringelt", en: "Striped" }, default: false,
      describe: { de: "Weiße Ringe alle 30 cm um den Stock, wie auf Übungsgrüns; aus ist der Stock einfarbig.", en: "White rings every 30 cm around the stick, as on practice greens; off the stick is one colour." } },
    ball: { type: "boolean", label: { de: "Ball", en: "Ball" }, default: true,
      describe: { de: "Ein weißer Golfball liegt neben dem Loch.", en: "A white golf ball lies beside the hole." } },
    colour: { type: "color", label: { de: "Fahne", en: "Flag" }, default: "#c8302a",
      describe: { de: "Farbe der Fahne: Rot #c8302a, Gelb #e8c02a, Weiß #f2f0ea, Blau #2a5aa8.", en: "Colour of the flag: red #c8302a, yellow #e8c02a, white #f2f0ea, blue #2a5aa8." } },
    stick: { type: "color", label: { de: "Stock", en: "Stick" }, default: "#e8c42a",
      describe: { de: "Farbe des Flaggenstocks: Gelb #e8c42a, Weiß #f2f0ea, Schwarz #222222.", en: "Colour of the flagstick: yellow #e8c42a, white #f2f0ea, black #222222." } },
    turf: { type: "color", label: { de: "Rasen", en: "Turf" }, default: "#3f8a3a",
      describe: { de: "Farbe des Grüns: Rasengrün #3f8a3a, Minigolf-Filz #2f7a4a, Blau #2a6a9a.", en: "Colour of the green: grass green #3f8a3a, mini golf felt #2f7a4a, blue #2a6a9a." } },
  },
  presets: {
    course: { label: { de: "Golfplatz", en: "Golf course" }, values: { green: 2.5 } },
    "putting-green": { label: { de: "Übungsgrün", en: "Putting green" }, values: { height: 1.5, flag: 0.3, shape: "pennant", stripes: true, colour: "#e8c02a", stick: "#c8302a" } },
    "mini-golf": { label: { de: "Minigolf", en: "Mini golf" }, values: { height: 1, flag: 0.2, green: 0.6, shape: "swallowtail", wave: 0.2, colour: "#2a5aa8", stick: "#f2f0ea", turf: "#2f7a4a" } },
    windy: { label: { de: "Starker Wind", en: "Windy" }, values: { wave: 1, colour: "#e8c02a", stick: "#222222" } },
  },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 2500, drawCalls: 5 },
  build(p) {
    // The green is a turf mat drawn solid; its density stands for rubber-backed turf
    const rasen = material("paint", p.turf, 1, 300), stock = material("paint", p.stick), weiss = material("plastic", "#f2f0ea");
    const dunkel = material("plastic", "#1c1d1c"), fahne = material("paint", p.colour, 1, 40);
    fahne.side = DoubleSide;
    const t = new Parts();
    const Rg = p.green, gh = 0.03, boden = 0.004, H = gh + p.height, rp = 0.0125;
    // Green as a ring with a rounded edge; the hole is cut through it down to the cup's floor
    t.add(rasen, turned([[CUP, 0], [Rg - 0.008, 0], [Rg, 0.008], [Rg, gh - 0.008], [Rg - 0.008, gh], [CUP + 0.003, gh]], 64));
    // White liner: a lip on the green and the wall down to the floor; the floor of the cup is dark
    t.add(weiss, turned([[CUP + 0.008, gh + 0.0008], [CUP, gh + 0.0008], [CUP, boden]], 32));
    t.add(dunkel, turned([[CUP, boden], [0.001, boden]], 32));
    // Flagstick from the cup's floor, with a rounded tip
    t.add(stock, turned([[0.001, boden], [rp * 0.8, boden], [rp, boden + 0.01], [rp, H - 0.01], [rp * 0.7, H - 0.002], [0.001, H]], 12));
    if (p.stripes) for (let y = gh + 0.3; y + 0.15 < H - 0.05; y += 0.3) t.add(weiss, turned([[rp + 0.0008, y], [rp + 0.0008, y + 0.15]], 12));
    if (p.ball) t.add(weiss, new SphereGeometry(BALL, 16, 12).translate(Math.min(0.32, Rg * 0.55), gh + BALL, Math.min(0.18, Rg * 0.3)));
    // Flag on +x from the stick: rows across its height, columns from the stick to the end. It ripples in z with
    // waves that grow towards the free end.
    const fw = p.flag, fh = fw * 0.7, yT = H - 0.03, A = 0.06 * fw * p.wave, lam = fw * (0.9 - 0.3 * p.wave);
    const kerbe = fw * 0.25;
    t.add(fahne, grid(20, 8, (u, v) => {
      const y0 = p.shape === "pennant" ? yT - (fh / 2) * u : yT, y1 = p.shape === "pennant" ? yT - fh + (fh / 2) * u : yT - fh;
      const ende = p.shape === "swallowtail" ? fw - kerbe * (1 - Math.abs(2 * v - 1)) : fw;
      const x = rp + (ende - rp) * u, y = y1 + (y0 - y1) * v;
      return new Vector3(x, y, A * Math.sin((2 * Math.PI * (x - rp)) / lam) * Math.min(1, (x - rp) / (fw * 0.3)));
    }, () => new Vector3(0, 0, 1)));
    return t.cylinder(Rg, gh).group();
  },
});
