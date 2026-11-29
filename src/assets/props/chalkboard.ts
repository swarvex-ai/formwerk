import { BoxGeometry, CylinderGeometry, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

const TAFEL = { slate: "#25292a", green: "#2c4a3c" } as const;

export const chalkboard = defineAsset({
  id: "chalkboard", category: "props",
  title: { de: "Tafel", en: "Chalkboard" },
  description: {
    de: "Eine Schultafel auf einer Staffelei für Klassenzimmer, Werkstätten und Cafés: eine dunkle Schreibfläche in einem Holzrahmen, die auf einer Leiste mit Kreidestücken und einem Tafelwischer ruht, getragen von zwei nach hinten geneigten Beinen und einem Stützbein.",
    en: "A chalkboard on an easel for classrooms, workshops and cafés: a dark writing surface in a wooden frame, resting on a ledge with sticks of chalk and an eraser, carried by two legs leaning back and a prop leg behind.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 1.5, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Breite der Tafel mit Rahmen: 0,6 m eine kleine Kreidetafel, 0,9 m üblich, 1,5 m eine große Klassentafel.", en: "Width of the board with its frame: 0.6 m a small chalkboard, 0.9 m usual, 1.5 m a large classroom board." } },
    boardHeight: { type: "number", label: { de: "Tafelhöhe", en: "Board height" }, min: 0.4, max: 1.0, step: 0.01, default: 0.65, unit: "m",
      describe: { de: "Höhe der Tafel mit Rahmen: 0,4 m ein schmales Schild, 0,65 m üblich, 1 m eine hohe Tafel (höchstens bis 5 cm unter die Beinspitzen).", en: "Height of the board with its frame: 0.4 m a narrow sign, 0.65 m usual, 1 m a tall board (at most up to 5 cm below the tops of the legs)." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.2, max: 2.0, step: 0.01, default: 1.65, unit: "m",
      describe: { de: "Höhe der Staffelei bis zu den Beinspitzen: 1,2 m für Kinder, 1,65 m üblich, 2 m eine hohe Staffelei für einen Hörsaal.", en: "Height of the easel to the tops of the legs: 1.2 m for children, 1.65 m usual, 2 m a tall easel for a lecture hall." } },
    ledge: { type: "number", label: { de: "Leistenhöhe", en: "Ledge height" }, min: 0.4, max: 1.0, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Höhe der Kreideleiste, auf der die Tafel steht: 0,45 m bei einer Café-Tafel am Gehweg, 0,75 m üblich, 1 m für Erwachsene im Stehen (sinkt, bis die Tafel unter die Beinspitzen passt).", en: "Height of the chalk ledge the board stands on: 0.45 m for a café board on the pavement, 0.75 m usual, 1 m for adults standing (lowered until the board fits below the tops of the legs)." } },
    lean: { type: "number", label: { de: "Neigung", en: "Lean" }, min: 6, max: 20, step: 1, default: 12, unit: "°",
      describe: { de: "Wie weit die Vorderbeine und die Tafel aus der Senkrechten nach hinten kippen: 6° fast senkrecht, 12° üblich, 20° flach zum Zeichnen.", en: "How far the front legs and the board tip back from vertical: 6° nearly upright, 12° usual, 20° flat for drawing." } },
    surface: { type: "choice", label: { de: "Fläche", en: "Surface" }, options: ["slate", "green"], labels: { slate: { de: "Schiefer", en: "Slate" }, green: { de: "Grün", en: "Green" } }, default: "slate",
      describe: { de: "Farbe der Schreibfläche: Schiefer ein fast schwarzes Grau wie eine alte Schiefertafel, Grün das matte Dunkelgrün einer Schultafel.", en: "Colour of the writing surface: slate a near-black grey like an old slate board, green the matt dark green of a school board." } },
    lines: { type: "integer", label: { de: "Zeilen", en: "Lines" }, min: 0, max: 6, default: 3,
      describe: { de: "Wie viele Zeilen Kreideschrift auf der Tafel stehen: 0 eine leere, gewischte Tafel, 3 ein paar Zeilen, 6 eine volle Tafel.", en: "How many lines of chalk writing are on the board: 0 an empty, wiped board, 3 a few lines, 6 a full board." } },
    colour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#9a7048",
      describe: { de: "Farbe des Holzes von Rahmen und Staffelei: Buche #9a7048, Kiefer hell #c09a68, Eiche dunkel #6e5034.", en: "Colour of the wood of the frame and the easel: beech #9a7048, light pine #c09a68, dark oak #6e5034." } },
  },
  presets: {
    classroom: { label: { de: "Klassenzimmer", en: "Classroom" }, values: { surface: "green", width: 1.2, boardHeight: 0.8, lines: 4 } },
    cafe: { label: { de: "Café-Tafel", en: "Café board" }, values: { width: 0.6, boardHeight: 0.8, height: 1.3, ledge: 0.45, lean: 15, lines: 5, colour: "#6e5034" } },
    children: { label: { de: "Kindertafel", en: "Children's board" }, values: { width: 0.7, boardHeight: 0.5, height: 1.2, ledge: 0.5, lines: 1, colour: "#c09a68" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 3 },
  build(p, seed) {
    const t = new Parts();
    const holz = material("wood", p.colour, 1, 650, { grain: "part" });
    const tafel = material("paint", TAFEL[p.surface], 1, 1800);
    const kreide = material("paint", "#e8e6de", 1, 1000, { plain: true });
    const lean = (p.lean * Math.PI) / 180, sin = Math.sin(lean), cos = Math.cos(lean);
    const leg = 0.04, L = p.height / cos, lift = (leg / 2) * sin;
    // Everything in the plane of the front legs is built upright with y along the leg from the floor and +z forward,
    // then tipped back by the lean about the line of the feet and lifted so the front foot corners touch the floor
    const kipp = (g: BufferGeometry) => g.rotateX(-lean).translate(0, lift, 0);

    // The board: its bottom on the ledge (the ledge height measured along the leg) and its top at most 5 cm below the
    // tops of the legs; a board too tall for the easel shrinks to fit above a 0.4 m ledge, then the ledge sinks until
    // the board fits. The frame sits in front of the legs, the panel inside it
    const H = Math.min(p.boardHeight, L - 0.05 - 0.4 / cos), y0 = Math.min(p.ledge / cos, L - 0.05 - H), W = p.width;
    const xl = Math.min(W / 2 - 0.06, 0.34), f = 0.035, fd = 0.022, zf = leg / 2 + fd / 2 + 0.002;
    for (const s of [-1, 1]) {
      t.add(holz, grained(kipp(rounded(W, f, fd, 0.004, 0, y0 + (s < 0 ? f / 2 : H - f / 2), zf)), "x"));
      t.add(holz, grained(kipp(rounded(f, H - 2 * f, fd, 0.004, s * (W / 2 - f / 2), y0 + H / 2, zf)), "y"));
    }
    t.add(tafel, kipp(new BoxGeometry(W - 2 * f + 0.004, H - 2 * f + 0.004, 0.01).translate(0, y0 + H / 2, zf)));

    // The front legs and the rail that joins their tops
    for (const s of [-1, 1]) t.add(holz, grained(kipp(rounded(leg, L, leg, 0.004, s * xl, L / 2, 0)), "y"));
    t.add(holz, grained(kipp(rounded(2 * xl + leg, 0.05, 0.025, 0.004, 0, L - 0.045, -leg / 2 - 0.0125)), "x"));

    // The ledge: a shelf on two pegs through the legs, wider than the board, with a lip in front for the chalk
    const ld = 0.09, zl = leg / 2 + ld / 2 - 0.01;
    t.add(holz, grained(kipp(rounded(W + 0.06, 0.018, ld, 0.003, 0, y0 - 0.009, zl)), "x"));
    t.add(holz, grained(kipp(rounded(W + 0.06, 0.03, 0.012, 0.003, 0, y0 - 0.003, zl + ld / 2 - 0.006)), "x"));
    for (const s of [-1, 1]) t.add(holz, grained(kipp(new CylinderGeometry(0.009, 0.009, 0.1, 10).rotateX(Math.PI / 2).translate(s * xl, y0 - 0.028, 0.02)), "z"));

    // Chalk and an eraser on the ledge: lying sticks along x, a wooden block with a chalk-dusted felt underside
    const r1 = rng(seed + 2), oben = y0, mitte = (zf + fd / 2 + zl + ld / 2 - 0.012) / 2;
    for (let k = 0; k < 2; k++) {
      const lc = 0.05 + 0.03 * r1(), x = -W / 2 + 0.12 + k * 0.1 + 0.05 * r1();
      t.add(kreide, kipp(new CylinderGeometry(0.0055, 0.0055, lc, 8).rotateZ(Math.PI / 2).translate(x, oben + 0.0055, mitte - 0.012 + k * 0.018)));
    }
    t.add(holz, grained(kipp(rounded(0.13, 0.022, 0.035, 0.005, W / 2 - 0.16, oben + 0.019, mitte)), "x"));
    t.add(kreide, kipp(rounded(0.13, 0.01, 0.035, 0.003, W / 2 - 0.16, oben + 0.005, mitte)));

    // The prop leg behind, hinged under the rail and standing out at 22° behind the front legs
    const top = [0, (L - 0.06) * cos + lift, -(L - 0.06) * sin - leg] as const, back = (22 * Math.PI) / 180;
    const len = top[1] / Math.cos(back);
    const g = rounded(leg, len, leg, 0.004, 0, len / 2, 0).rotateX(back);
    g.translate(0, 0, top[2] - top[1] * Math.tan(back) + (leg / 2) * Math.cos(back));
    g.computeBoundingBox();
    g.translate(0, -g.boundingBox!.min.y, 0);
    t.add(holz, grained(g, "y"));

    // Chalk writing: lines of words, each word a wavy stroke of short segments lying just on the panel; from its own
    // stream, so the rest of the board does not change with it
    const r = rng(seed + 1), m = 0.06, inner = W - 2 * f - 2 * m, zs = zf + 0.0055;
    const zeilen = Math.min(p.lines, Math.floor((H - 2 * f - 2 * m) / 0.075) + 1);
    for (let z = 0; z < zeilen; z++) {
      const y = y0 + H - f - m - z * 0.075;
      let x = -inner / 2 + (z === 0 ? 0.04 : 0), ende = -inner / 2 + inner * (z === zeilen - 1 && zeilen > 1 ? 0.55 + 0.3 * r() : 0.85 + 0.15 * r());
      while (x < ende - 0.03) {
        const wl = Math.min(0.035 + 0.11 * r(), ende - x), n = Math.max(3, Math.round(wl / 0.011));
        let px = x, py = y + (r() - 0.5) * 0.01;
        for (let i = 0; i < n; i++) {
          const nx = x + (wl * (i + 1)) / n, ny = y + (i % 2 ? 0.014 : -0.004) * (0.6 + 0.6 * r());
          const dx = nx - px, dy = ny - py, d = Math.hypot(dx, dy);
          t.add(kreide, kipp(new BoxGeometry(d + 0.004, 0.0045, 0.001).rotateZ(Math.atan2(dy, dx)).translate((px + nx) / 2, (py + ny) / 2, zs)));
          px = nx; py = ny;
        }
        x += wl + 0.025 + 0.015 * r();
      }
    }
    return t.group();
  },
});
