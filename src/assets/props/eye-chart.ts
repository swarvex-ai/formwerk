import { CylinderGeometry, PlaneGeometry, RingGeometry, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// Block letters on a 5 × 5 grid, each a list of rectangles [x0, y0, x1, y1] from the bottom left
const LETTERS: Record<string, [number, number, number, number][]> = {
  E: [[0, 0, 1, 5], [1, 4, 5, 5], [1, 2, 4, 3], [1, 0, 5, 1]],
  F: [[0, 0, 1, 5], [1, 4, 5, 5], [1, 2, 4, 3]],
  H: [[0, 0, 1, 5], [4, 0, 5, 5], [1, 2, 4, 3]],
  L: [[0, 0, 1, 5], [1, 0, 5, 1]],
  T: [[0, 4, 5, 5], [2, 0, 3, 4]],
  P: [[0, 0, 1, 5], [1, 4, 4, 5], [1, 2, 4, 3], [4, 2, 5, 5]],
  U: [[0, 1, 1, 5], [4, 1, 5, 5], [0, 0, 5, 1]],
  D: [[0, 0, 1, 5], [1, 4, 4, 5], [1, 0, 4, 1], [4, 1, 5, 4]],
};
const NAMES = Object.keys(LETTERS);

export const eyeChart = defineAsset({
  id: "eye-chart", category: "props",
  title: { de: "Sehtafel", en: "Eye chart" },
  description: {
    de: "Eine beleuchtete Sehtafel für Augenarztpraxen, Optiker, Schulen und Musterungen: ein Leuchtkasten auf einem Ständer mit Rohr und Fuß, auf seiner weißen Scheibe Zeilen schwarzer Zeichen, die nach unten immer kleiner werden, Buchstaben, Haken oder Landoltringe, und darunter auf Wunsch ein rot-grünes Feld für den Abgleich.",
    en: "An illuminated eye chart for an eye doctor's practice, an optician, a school or a medical exam: a light box on a stand with a pole and a base, on its white face rows of black signs that get smaller towards the bottom, letters, tumbling Es or Landolt rings, and below them, if wanted, a red and green field for the duochrome test.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.3, max: 2.0, step: 0.01, default: 1.65, unit: "m",
      describe: { de: "Höhe bis zur Oberkante des Kastens: 1,3 m für Kinder im Sitzen, 1,65 m üblich, die Mitte der Tafel etwa auf Augenhöhe, 2 m ein hoher Ständer.", en: "Height to the top of the box: 1.3 m for seated children, 1.65 m usual, the middle of the chart about at eye level, 2 m a tall stand." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.3, max: 0.6, step: 0.01, default: 0.4, unit: "m",
      describe: { de: "Breite des Leuchtkastens: 0,3 m eine schmale Tafel, 0,4 m üblich, 0,6 m eine breite Tafel mit langen Zeilen.", en: "Width of the light box: 0.3 m a narrow chart, 0.4 m usual, 0.6 m a wide chart with long rows." } },
    boxHeight: { type: "number", label: { de: "Kastenhöhe", en: "Box height" }, min: 0.45, max: 0.9, step: 0.01, default: 0.65, unit: "m",
      describe: { de: "Höhe des Leuchtkastens: 0,45 m eine kurze Tafel, 0,65 m üblich, 0,9 m eine lange Tafel (höchstens bis 45 cm über dem Boden).", en: "Height of the light box: 0.45 m a short chart, 0.65 m usual, 0.9 m a long chart (reaching at most down to 45 cm above the floor)." } },
    rows: { type: "integer", label: { de: "Zeilen", en: "Rows" }, min: 5, max: 11, default: 8,
      describe: { de: "Wie viele Zeilen Zeichen untereinander stehen, oben ein einzelnes großes, jede Zeile kleiner und länger: 5 eine grobe Tafel, 8 üblich, 11 bis zu sehr feinen Zeichen.", en: "How many rows of signs stand one below the other, a single large one at the top, each row smaller and longer: 5 a coarse chart, 8 usual, 11 down to very fine signs." } },
    chart: { type: "choice", label: { de: "Zeichen", en: "Signs" }, options: ["letters", "tumbling-e", "landolt"], default: "letters",
      labels: { letters: { de: "Buchstaben", en: "letters" }, "tumbling-e": { de: "E-Haken", en: "tumbling E" }, landolt: { de: "Landoltringe", en: "Landolt rings" } },
      describe: { de: "Welche Zeichen auf der Tafel stehen: Buchstaben für Erwachsene, E-Haken in vier Richtungen für Kinder und Menschen, die nicht lesen, Landoltringe mit einer Lücke in acht Richtungen für genaue Messungen.", en: "Which signs are on the chart: letters for adults, tumbling Es facing four ways for children and people who cannot read, Landolt rings with a gap facing eight ways for exact measurements." } },
    duochrome: { type: "boolean", label: { de: "Rot-Grün-Feld", en: "Duochrome" }, default: true,
      describe: { de: "Ob unten ein Feld halb rot, halb grün mit Zeichen steht: daran prüft der Optiker, ob die Brille zu stark oder zu schwach ist.", en: "Whether a field half red, half green with signs sits at the bottom: the optician uses it to check whether the glasses are too strong or too weak." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["round", "cross"], default: "round",
      labels: { round: { de: "Bodenplatte", en: "round plate" }, cross: { de: "Kreuzfuß", en: "cross feet" } },
      describe: { de: "Worauf das Rohr steht: eine schwere runde Bodenplatte oder vier flache Füße im Kreuz mit Gummipuffern.", en: "What the pole stands on: a heavy round plate or four flat feet in a cross with rubber pads." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Casing colour" }, default: "#e4e2dc",
      describe: { de: "Farbe von Kasten und Ständer: Weiß lackiert #e4e2dc, hellgrau #b9bcc0, ein Praxisblau #8fb3cf, Anthrazit #3a3d42.", en: "Colour of the box and the stand: white enamel #e4e2dc, light grey #b9bcc0, a practice blue #8fb3cf, anthracite #3a3d42." } },
  },
  presets: {
    practice: { label: { de: "Arztpraxis", en: "Practice" }, values: { chart: "letters", duochrome: true, base: "round" } },
    "school-screening": { label: { de: "Schuluntersuchung", en: "School screening" }, values: { chart: "tumbling-e", duochrome: false, base: "cross", height: 1.4, width: 0.35, boxHeight: 0.55, rows: 6, colour: "#8fb3cf" } },
    laboratory: { label: { de: "Labor", en: "Laboratory" }, values: { chart: "landolt", rows: 11, width: 0.5, boxHeight: 0.85, height: 1.9, colour: "#3a3d42" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p, seed) {
    const t = new Parts();
    // Sheet steel drawn solid: an effective density for the hollow box and the tube
    const gehaeuse = material("paint", p.colour, 1, 700), scheibe = material("paint", "#f6f5f0", 1, 1200, { plain: true });
    const tinte = material("paint", "#151515", 1, 1200, { plain: true });
    const W = p.width, H = Math.min(p.boxHeight, p.height - 0.45), D = 0.09, yb = p.height - H, zf = D / 2;

    // The light box: a casing with rounded edges, a white face inside a 2.5 cm rim, a rocker switch on the right side
    const rand = 0.025, fw = W - 2 * rand, fh = H - 2 * rand;
    t.add(gehaeuse, rounded(W, H, D, 0.012, 0, yb + H / 2, 0));
    t.add(scheibe, rounded(fw, fh, 0.006, 0.002, 0, yb + H / 2, zf));
    t.add(tinte, rounded(0.012, 0.03, 0.02, 0.003, W / 2 + 0.004, yb + H - 0.07, 0));
    const zs = zf + 0.0045;

    // One sign of height h with its bottom left corner at x, y: a letter, an E turned by k quarter turns, or a ring
    // with a gap as wide as its stroke facing one of eight ways
    const zeichen = (art: string, k: number, x: number, y: number, h: number, m = tinte) => {
      const u = h / 5, cx = x + h / 2, cy = y + h / 2;
      if (art === "landolt") {
        const gap = 2 * Math.asin(0.5 / 2), a = (k * Math.PI) / 4;
        t.add(m, new RingGeometry(1.5 * u, 2.5 * u, 24, 1, a + gap / 2, 2 * Math.PI - gap).translate(cx, cy, zs));
        return;
      }
      for (const [x0, y0, x1, y1] of LETTERS[art === "tumbling-e" ? "E" : art]) {
        const g: BufferGeometry = new PlaneGeometry((x1 - x0) * u, (y1 - y0) * u).translate(((x0 + x1) / 2 - 2.5) * u, ((y0 + y1) / 2 - 2.5) * u, 0);
        if (art === "tumbling-e") g.rotateZ((k * Math.PI) / 2);
        t.add(m, g.translate(cx, cy, zs));
      }
    };
    const r = rng(seed + 1);
    const wahl = (vorher: string) => {
      if (p.chart !== "letters") return { art: p.chart, k: Math.floor(r() * (p.chart === "landolt" ? 8 : 4)) };
      let n = vorher;
      while (n === vorher) n = NAMES[Math.floor(r() * NAMES.length)];
      return { art: n, k: 0 };
    };

    // The duochrome field at the bottom of the face: red on the left, green on the right, two signs on each
    const m = 0.03, iw = fw - 2 * m;
    let unten = yb + rand + m;
    if (p.duochrome) {
      const rot = material("paint", "#c42a2a", 1, 1200, { plain: true }), gruen = material("paint", "#2e8a4c", 1, 1200, { plain: true });
      const hd = Math.min(0.09, 0.16 * fh);
      for (const s of [-1, 1]) t.add(s < 0 ? rot : gruen, new PlaneGeometry(iw / 2, hd).translate((s * iw) / 4, unten + hd / 2, zf + 0.0036));
      const h = 0.5 * hd;
      for (const s of [-1, 1]) for (const j of [0, 1]) {
        const z = wahl("");
        zeichen(z.art, z.k, (s * iw) / 4 + (j - 1) * 1.5 * h + 0.25 * h, unten + hd / 2 - h / 2, h);
      }
      unten += hd + 0.035;
    }

    // The rows: a single large sign at the top, each row 0.8 times smaller below it, up to eight signs a row with half
    // a sign between them and 0.7 of its height between the rows; the top row fills the height left
    const q = 0.8, ih = yb + H - rand - m - unten;
    let summe = 0;
    for (let i = 0; i < p.rows; i++) summe += 1.7 * q ** i;
    let h = Math.min(ih / (summe - 0.7 * q ** (p.rows - 1)), 0.35 * ih, 0.6 * iw), y = yb + H - rand - m;
    for (let i = 0; i < p.rows; i++, h *= q) {
      const n = Math.max(1, Math.min(i + 1, 8, Math.floor((iw + 0.5 * h) / (1.5 * h))));
      y -= h;
      let vorher = "";
      for (let j = 0; j < n; j++) {
        const z = wahl(vorher);
        vorher = z.art;
        zeichen(z.art, z.k, -(n * 1.5 * h - 0.5 * h) / 2 + j * 1.5 * h, y, h);
      }
      y -= 0.7 * h;
    }

    // The pole from the base up into the box, with a clamp collar and a knob to set the height
    const rp = 0.016, fuss = p.base === "round" ? 0.03 : 0.035;
    t.add(gehaeuse, new CylinderGeometry(rp, rp, yb - fuss + 0.02, 16).translate(0, fuss + (yb - fuss + 0.02) / 2, 0));
    const yc = 0.55 * yb;
    t.add(gehaeuse, turned([[0.001, yc - 0.03], [0.024, yc - 0.03], [0.026, yc - 0.025], [0.026, yc + 0.025], [0.024, yc + 0.03], [0.001, yc + 0.03]], 18));
    t.add(gehaeuse, new CylinderGeometry(0.005, 0.005, 0.03, 8).rotateZ(Math.PI / 2).translate(0.04, yc, 0));
    t.add(tinte, turned([[0.001, -0.008], [0.014, -0.008], [0.016, -0.004], [0.016, 0.004], [0.014, 0.008], [0.001, 0.008]], 14).rotateZ(Math.PI / 2).translate(0.06, yc, 0));

    if (p.base === "round") {
      // A heavy plate with a chamfered edge and a boss round the pole
      const rb = Math.max(0.2, 0.55 * W);
      t.add(gehaeuse, turned([[rb, 0], [rb, 0.014], [rb - 0.02, 0.026], [0.04, 0.03], [0.03, 0.05], [0.001, 0.05]], 40));
    } else {
      // Four flat feet in a cross under a hub, each with a rubber pad at its tip
      const L = Math.max(0.24, 0.6 * W);
      t.add(gehaeuse, turned([[0.001, 0.012], [0.045, 0.012], [0.045, 0.05], [0.03, 0.06], [0.001, 0.06]], 20));
      for (let k = 0; k < 4; k++) {
        const w = Math.PI / 4 + (k * Math.PI) / 2;
        const g = rounded(0.05, 0.025, L - 0.02, 0.006, 0, 0.0245, (L - 0.02) / 2).rotateY(w);
        t.add(gehaeuse, g);
        t.add(tinte, new CylinderGeometry(0.022, 0.024, 0.012, 14).translate(Math.sin(w) * (L - 0.03), 0.006, Math.cos(w) * (L - 0.03)));
      }
    }
    return t.group();
  },
});
