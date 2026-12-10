import { BoxGeometry, ExtrudeGeometry, Shape, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

type P2 = [number, number];

// The positions as in chess notation (FEN): ranks 8 to 1, letters for pieces (upper case white), digits for empty squares
const STELLUNG: Record<string, string> = {
  start: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR",
  middlegame: "r1bqk2r/ppp2ppp/2n5/3n4/2BP4/5N2/PP1N1PPP/R2QK2R",
  endgame: "4r1k1/1b3pp1/p6p/1p6/3N4/1B4P1/PP3PKP/4R3",
  empty: "8/8/8/8/8/8/8/8",
};

// The foot every piece stands on, in parts of the king's height: a flat disc with a bead, up to the stem radius rs at y
const fuss = (r0: number, rs: number, y: number): P2[] =>
  [[0, 0], [r0, 0], [r0, 0.03], [0.9 * r0, 0.045], [0.93 * r0, 0.06], [0.78 * r0, 0.075], [rs, y]];
// A ball of radius r about height cy, from where it meets the neck radius rn to its top
const kugel = (cy: number, r: number, rn: number, n = 6): P2[] => {
  const a0 = -Math.acos(Math.min(1, rn / r));
  return Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((Math.PI / 2 - a0) * i) / n; return [r * Math.cos(a), cy + r * Math.sin(a)] as P2; });
};

// Staunton profiles in parts of the king's height (king 1, queen 0.88, bishop 0.74, knight 0.62, rook 0.56, pawn 0.5)
const PROFIL: Record<string, P2[]> = {
  p: [...fuss(0.17, 0.1, 0.12), [0.075, 0.24], [0.11, 0.265], [0.11, 0.285], [0.06, 0.3], ...kugel(0.385, 0.1, 0.06)],
  r: [...fuss(0.19, 0.14, 0.12), [0.12, 0.3], [0.15, 0.33], [0.15, 0.35], [0.125, 0.365], [0.135, 0.5], [0.16, 0.515], [0.16, 0.535], [0.11, 0.535], [0.11, 0.51], [0, 0.51]],
  b: [...fuss(0.18, 0.12, 0.12), [0.08, 0.38], [0.13, 0.41], [0.13, 0.43], [0.07, 0.445], [0.095, 0.48], [0.11, 0.53], [0.1, 0.59], [0.07, 0.64], [0.03, 0.67], ...kugel(0.7, 0.035, 0.02, 4)],
  n: [...fuss(0.19, 0.15, 0.1), [0.14, 0.12], [0.165, 0.13], [0.165, 0.15], [0, 0.15]],
  q: [...fuss(0.2, 0.13, 0.12), [0.085, 0.47], [0.09, 0.54], [0.14, 0.56], [0.14, 0.58], [0.08, 0.6], [0.085, 0.63], [0.13, 0.74], [0.14, 0.76], [0.1, 0.77], [0.08, 0.8], [0.04, 0.815], ...kugel(0.845, 0.04, 0.025, 4)],
  k: [...fuss(0.21, 0.14, 0.12), [0.09, 0.52], [0.095, 0.6], [0.15, 0.62], [0.15, 0.64], [0.085, 0.66], [0.09, 0.69], [0.14, 0.8], [0.15, 0.82], [0.11, 0.83], [0.09, 0.85], [0, 0.865]],
};

// The knight's head from the side, facing +z, in parts of the king's height (z, y)
const KOPF: P2[] = [
  [-0.12, 0.14], [-0.13, 0.25], [-0.12, 0.36], [-0.09, 0.46], [-0.05, 0.53], [-0.03, 0.58], [0.0, 0.635], [0.03, 0.575],
  [0.06, 0.56], [0.11, 0.51], [0.17, 0.43], [0.21, 0.36], [0.218, 0.33], [0.2, 0.3], [0.15, 0.305], [0.11, 0.28],
  [0.06, 0.295], [0.035, 0.32], [0.05, 0.25], [0.09, 0.19], [0.13, 0.15], [0.13, 0.14],
];

export const chessboard = defineAsset({
  id: "chessboard", category: "props",
  title: { de: "Schachbrett", en: "Chessboard" },
  description: {
    de: "Ein Schachbrett mit gedrechselten Figuren in klassischer Staunton-Form: helle und dunkle Felder in einem Rahmen, Bauern, Türme mit Zinnen, Springer mit Pferdekopf, Läufer, Damen mit Krone und Könige mit Kreuz, in der Grundstellung, mitten in einer Partie, im Endspiel oder ohne Figuren. Aus Holz oder Kunststoff, wie im Schachverein, im Park oder auf dem Couchtisch. Weiß sitzt vorn.",
    en: "A chessboard with turned pieces in the classic Staunton shape: light and dark squares in a frame, pawns, rooks with battlements, knights with a horse's head, bishops, queens with a crown and kings with a cross, set up for a game, in the middle of one, in an endgame or without pieces. In wood or plastic, as in a chess club, a park or on a coffee table. White sits in front.",
  },
  params: {
    square: { type: "number", label: { de: "Feldgröße", en: "Square size" }, min: 0.025, max: 0.065, step: 0.001, default: 0.055, unit: "m",
      describe: { de: "Seitenlänge eines Feldes; das Brett ist acht Felder breit: 0,055 m im Turnier, 0,045 m ein Brett für zu Hause, 0,03 m ein Reiseschach.", en: "Side of one square; the board is eight squares wide: 0.055 m in a tournament, 0.045 m a board at home, 0.03 m a travel set." } },
    frame: { type: "number", label: { de: "Rahmen", en: "Frame" }, min: 0, max: 0.06, step: 0.001, default: 0.03, unit: "m",
      describe: { de: "Breite des Rahmens um die Felder: 0 keiner, 0,015 m der Rand einer Rollmatte, 0,03 m ein Holzbrett, 0,06 m ein breiter Rahmen.", en: "Width of the frame around the squares: 0 none, 0.015 m the border of a roll-up mat, 0.03 m a wooden board, 0.06 m a wide frame." } },
    thickness: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.003, max: 0.04, step: 0.001, default: 0.018, unit: "m",
      describe: { de: "Dicke des Bretts: 0,003 m eine Rollmatte aus Vinyl, 0,018 m ein Holzbrett, 0,04 m ein schweres Brett oder eine Schachkassette.", en: "Thickness of the board: 0.003 m a vinyl roll-up mat, 0.018 m a wooden board, 0.04 m a heavy board or a chess box." } },
    kingHeight: { type: "number", label: { de: "Königshöhe", en: "King height" }, min: 0.03, max: 0.11, step: 0.001, default: 0.095, unit: "m",
      describe: { de: "Höhe des Königs, die anderen Figuren wachsen mit; höchstens so groß, dass der Fuß des Königs in sein Feld passt (2,1 Feldgrößen): 0,095 m im Turnier, 0,075 m zu Hause, 0,045 m ein Reiseschach.", en: "Height of the king, the other pieces scale with it; at most so tall that the king's foot fits its square (2.1 square sizes): 0.095 m in a tournament, 0.075 m at home, 0.045 m a travel set." } },
    position: { type: "choice", label: { de: "Stellung", en: "Position" }, options: ["start", "middlegame", "endgame", "empty"], default: "start",
      labels: { start: { de: "Grundstellung", en: "Start" }, middlegame: { de: "Mittelspiel", en: "Middlegame" }, endgame: { de: "Endspiel", en: "Endgame" }, empty: { de: "Leer", en: "Empty" } },
      describe: { de: "Grundstellung: alle 32 Figuren vor dem ersten Zug; Mittelspiel: eine Italienische Partie nach neun Zügen, Läufer und Bauern getauscht; Endspiel: Türme, Läufer, Springer und ein paar Bauern; leer: das Brett allein.", en: "Start: all 32 pieces before the first move; middlegame: an Italian game after nine moves, bishops and pawns traded; endgame: rooks, bishops, a knight and a few pawns; empty: the board alone." } },
    style: { type: "choice", label: { de: "Material", en: "Material" }, options: ["wood", "plastic"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, plastic: { de: "Kunststoff", en: "Plastic" } },
      describe: { de: "Holz: Brett und Figuren aus Holz mit Maserung; Kunststoff: glatte Figuren und Felder wie bei einem Vereinsset mit Rollmatte.", en: "Wood: board and pieces in grained wood; plastic: smooth pieces and squares as in a club set with a roll-up mat." } },
    light: { type: "color", label: { de: "Helle Felder", en: "Light squares" }, default: "#e3c697",
      describe: { de: "Farbe der hellen Felder: Ahorn #e3c697, Weiß #f2efe2 auf einer Rollmatte.", en: "Colour of the light squares: maple #e3c697, white #f2efe2 on a roll-up mat." } },
    dark: { type: "color", label: { de: "Dunkle Felder", en: "Dark squares" }, default: "#7a4a2a",
      describe: { de: "Farbe der dunklen Felder: Nussbaum #7a4a2a, Grün #3f7a4a auf einer Rollmatte, Braun #8a5a3a.", en: "Colour of the dark squares: walnut #7a4a2a, green #3f7a4a on a roll-up mat, brown #8a5a3a." } },
    frameColour: { type: "color", label: { de: "Rahmenfarbe", en: "Frame colour" }, default: "#4a2c1a",
      describe: { de: "Farbe des Rahmens und der Brettkanten: dunkles Nussbaumholz #4a2c1a, Weiß #f2efe2 bei einer Rollmatte.", en: "Colour of the frame and the board's edges: dark walnut #4a2c1a, white #f2efe2 on a roll-up mat." } },
    white: { type: "color", label: { de: "Weiße Figuren", en: "White pieces" }, default: "#ecdcb8",
      describe: { de: "Farbe der weißen Figuren: Buchsbaum #ecdcb8, Elfenbeinweiß #f4f1e8 bei Kunststoff.", en: "Colour of the white pieces: boxwood #ecdcb8, ivory white #f4f1e8 in plastic." } },
    black: { type: "color", label: { de: "Schwarze Figuren", en: "Black pieces" }, default: "#2a2220",
      describe: { de: "Farbe der schwarzen Figuren: gebeiztes Ebenholz #2a2220, Schwarz #1c1c1c bei Kunststoff, Rotbraun #6a2a1a bei Rosenholz.", en: "Colour of the black pieces: ebonised wood #2a2220, black #1c1c1c in plastic, red brown #6a2a1a in rosewood." } },
  },
  presets: {
    club: { label: { de: "Vereinsset", en: "Club set" }, values: { style: "plastic", frame: 0.015, thickness: 0.003, square: 0.057, light: "#f2efe2", dark: "#3f7a4a", frameColour: "#f2efe2", white: "#f4f1e8", black: "#1c1c1c" } },
    endgame: { label: { de: "Endspiel", en: "Endgame" }, values: { position: "endgame" } },
    travel: { label: { de: "Reiseschach", en: "Travel set" }, values: { square: 0.03, kingHeight: 0.045, frame: 0.012, thickness: 0.022, position: "middlegame" } },
    "empty-board": { label: { de: "Leeres Brett", en: "Empty board" }, values: { position: "empty", frame: 0.045, thickness: 0.03 } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 26000, drawCalls: 5 },
  build(p) {
    const holz = p.style === "wood";
    // Pieces are drawn solid; weighted wooden pieces come close to that, plastic ones are hollow (an effective density)
    const art = holz ? "wood" : "plastic", dichte = holz ? 900 : 500;
    const hell = material(art, p.light, 2, 700, holz ? { grain: "level" } : {}), dunkel = material(art, p.dark, 2, 700, holz ? { grain: "level" } : {});
    const rahmen = material(art, p.frameColour, 2, holz ? 700 : 1300, holz ? { grain: "level" } : {});
    const weiss = material(art, p.white, 8, dichte), schwarz = material(art, p.black, 8, dichte);
    const t = new Parts();
    const s = p.square, f = p.frame, th = p.thickness, w = 8 * s + 2 * f;
    // The body of the board in the frame colour, the squares as a 1 mm inlay on top
    const inlay = Math.min(0.001, th / 3);
    t.add(rahmen, new BoxGeometry(w, th - inlay, w).translate(0, (th - inlay) / 2, 0));
    // File a to h along +x, rank 1 to 8 towards −z (white in front); a1 is dark
    const mitte = (datei: number, reihe: number): P2 => [(datei - 3.5) * s, (3.5 - reihe) * s];
    for (let r = 0; r < 8; r++) for (let d = 0; d < 8; d++) {
      const [x, z] = mitte(d, r);
      t.add((d + r) % 2 === 0 ? dunkel : hell, new BoxGeometry(s, inlay, s).translate(x, th - inlay / 2, z));
    }

    // The pieces: the king's height, capped so the widest foot (0.21 of it) fits inside its square
    const H = Math.min(p.kingHeight, 2.1 * s), seg = 14;
    const figur = (typ: string, x: number, z: number, farbe: typeof weiss, blick: number) => {
      t.add(farbe, turned(PROFIL[typ].map(([r, y]) => [r * H, y * H] as P2), seg, x, th, z));
      if (typ === "r") {
        // Six merlons on the rim of the rook's top
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          t.add(farbe, new BoxGeometry(0.06 * H, 0.04 * H, 0.05 * H).translate(0.135 * H, 0, 0).rotateY(a).translate(x, th + 0.55 * H, z));
        }
      } else if (typ === "q") {
        // Eight small balls on the rim of the queen's crown
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          t.add(farbe, new SphereGeometry(0.022 * H, 6, 4).translate(x + 0.13 * H * Math.cos(a), th + 0.77 * H, z + 0.13 * H * Math.sin(a)));
        }
      } else if (typ === "k") {
        // The cross on top of the king
        t.add(farbe, new BoxGeometry(0.045 * H, 0.15 * H, 0.04 * H).translate(x, th + 0.92 * H, z));
        t.add(farbe, new BoxGeometry(0.12 * H, 0.04 * H, 0.04 * H).translate(x, th + 0.94 * H, z));
      } else if (typ === "n") {
        // The horse's head as a side profile, 0.16 of the king's height thick with rounded edges, looking at the opponent
        const form = new Shape();
        KOPF.forEach(([kz, ky], i) => (i ? form.lineTo(kz * H, ky * H) : form.moveTo(kz * H, ky * H)));
        const b = 0.015 * H, dicke = 0.16 * H - 2 * b;
        const kopf = new ExtrudeGeometry(form, { depth: dicke, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 1 });
        t.add(farbe, kopf.translate(0, 0, -dicke / 2).rotateY(-Math.PI / 2 + blick).translate(x, th, z));
      }
    };
    const reihen = STELLUNG[p.position].split("/");
    reihen.forEach((zeile, i) => {
      let d = 0;
      for (const c of zeile) {
        if (/\d/.test(c)) { d += Number(c); continue; }
        const [x, z] = mitte(d, 7 - i);
        const weisse = c === c.toUpperCase();
        // White knights look towards −z (at black), black ones towards +z
        figur(c.toLowerCase(), x, z, weisse ? weiss : schwarz, weisse ? Math.PI : 0);
        d++;
      }
    });
    return t.group();
  },
});
