import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16, MITTE = 7, BODEN = 14;
// Half widths of each row from the bottom up (a row is 2k + 1 pixels wide), 12 rows tall, and the rows that go first
// when the piece is smaller (stem rows, so base, collar and head keep their shape)
const PROFIL: Record<string, { k: number[]; weg: number[] }> = {
  pawn: { k: [4, 3, 2, 1, 1, 1, 2, 1, 2, 2, 2, 1], weg: [4, 3, 5] },
  rook: { k: [4, 3, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3], weg: [4, 5, 6] },
  bishop: { k: [4, 3, 2, 1, 1, 2, 1, 2, 2, 2, 1, 0], weg: [4, 3, 6] },
  queen: { k: [4, 3, 2, 1, 1, 1, 2, 1, 1, 2, 3, 3], weg: [4, 3, 5] },
  king: { k: [4, 3, 2, 1, 1, 2, 1, 2, 2, 0, 1, 0], weg: [4, 3, 6] },
};
// The knight looking left, from the top row down; its base rows come from the shared profile
const SPRINGER = [
  "...##....",
  "..#####..",
  ".#e#####.",
  "########.",
  "##..####.",
  "....####.",
  "...#####.",
  "..######.",
  "..#####..",
];

export const chessPiece = defineSprite({
  id: "chess-piece", category: "items",
  title: { de: "Schachfigur", en: "Chess piece" },
  description: {
    de: "Eine Schachfigur als Pixel-Symbol für Brettspiele, Rätsel und Inventare: Bauer, Turm, Springer, Läufer, Dame oder König in der klassischen Staunton-Form, hell oder dunkel, schlank oder breit, mit einer Animation, in der sie angehoben wird und wieder aufsetzt. 16 × 16 Pixel.",
    en: "A chess piece as a pixel icon for board games, puzzles and inventories: pawn, rook, knight, bishop, queen or king in the classic Staunton shape, light or dark, slim or broad, with an animation in which it is lifted and set down again. 16 × 16 pixels.",
  },
  params: {
    piece: { type: "choice", options: ["pawn", "rook", "knight", "bishop", "queen", "king"], default: "knight", label: { de: "Figur", en: "Piece" },
      labels: { pawn: { de: "Bauer", en: "pawn" }, rook: { de: "Turm", en: "rook" }, knight: { de: "Springer", en: "knight" }, bishop: { de: "Läufer", en: "bishop" }, queen: { de: "Dame", en: "queen" }, king: { de: "König", en: "king" } },
      describe: { de: "Welche Figur: Bauer mit runder Kugel, Turm mit Zinnen, Springer als Pferdekopf, Läufer mit gekerbter Mitra, Dame mit Zackenkrone, König mit Kreuz.", en: "Which piece: pawn with a round ball, rook with battlements, knight as a horse's head, bishop with a notched mitre, queen with a pointed crown, king with a cross." } },
    size: { type: "integer", min: 9, max: 12, default: 12, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe der Figur in Pixeln: 12 füllt das Bild, 10 für einen Bauern neben einem König in 12, 9 eine kleine Figur.", en: "Height of the piece in pixels: 12 fills the frame, 10 for a pawn next to a king at 12, 9 a small piece." } },
    stout: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Breite", en: "Width" },
      describe: { de: "Wie breit der Fuß ist: 1 schlank, 2 üblich, 3 breit und standfest wie bei einer schweren Turnierfigur.", en: "How broad the foot is: 1 slim, 2 usual, 3 broad and steady like a heavy tournament piece." } },
    facing: { type: "choice", options: ["left", "right"], default: "left", label: { de: "Blickrichtung", en: "Facing" },
      labels: { left: { de: "links", en: "left" }, right: { de: "rechts", en: "right" } },
      describe: { de: "Wohin der Springer schaut und auf welcher Seite die Kerbe des Läufers sitzt: links oder rechts, etwa für die Figuren beider Spieler.", en: "Which way the knight looks and on which side the bishop's notch sits: left or right, for example for the two players' pieces." } },
    colour: { type: "color", default: "#ece0c4", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Figur: #ece0c4 Weiß wie Ahorn, #3c3438 Schwarz wie Ebenholz, #c8a060 Buchsbaum, #8a3a2a rot gebeizt.", en: "Colour of the piece: #ece0c4 white like maple, #3c3438 black like ebony, #c8a060 boxwood, #8a3a2a red stained." } },
  },
  presets: {
    "white-knight": { label: { de: "Weißer Springer", en: "White knight" }, values: { piece: "knight", colour: "#ece0c4" } },
    "black-king": { label: { de: "Schwarzer König", en: "Black king" }, values: { piece: "king", colour: "#3c3438" } },
    "white-queen": { label: { de: "Weiße Dame", en: "White queen" }, values: { piece: "queen", colour: "#ece0c4" } },
    "black-pawn": { label: { de: "Schwarzer Bauer", en: "Black pawn" }, values: { piece: "pawn", size: 10, colour: "#3c3438" } },
    "black-rook": { label: { de: "Schwarzer Turm", en: "Black rook" }, values: { piece: "rook", size: 11, stout: 3, colour: "#3c3438" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "move", frames: 6, fps: 10, loop: false }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), links = p.facing === "left", h = p.size, breit = p.stout - 2;
    // The piece as a mask of rows (bottom first), each a set of columns
    const reihen: number[][] = [];
    const voll = (k: number) => Array.from({ length: 2 * k + 1 }, (_, i) => MITTE - k + i);
    if (p.piece === "knight") {
      const basis = PROFIL.pawn.k.slice(0, 3).map((k) => voll(k + breit));
      const kopf = SPRINGER.slice().reverse().map((s) => [...s].flatMap((z, i) => (z !== "." ? [links ? MITTE - 4 + i : MITTE + 4 - i] : [])));
      const alle = [...basis, ...kopf];
      // smaller knights lose neck rows
      for (const i of [5, 4, 6].slice(0, 12 - h)) alle[i] = [];
      reihen.push(...alle.filter((r) => r.length));
    } else {
      const { k, weg } = PROFIL[p.piece];
      const raus = new Set(weg.slice(0, 12 - h));
      k.forEach((w, i) => { if (!raus.has(i)) reihen.push(voll(i < 3 ? w + breit : w)); });
    }
    const top = reihen.length - 1;
    // Details cut into the top: battlements, crown points, the bishop's notch, the knight's eye
    const loch = new Set<string>();
    const kerbe = (dx: number, i: number) => loch.add(`${MITTE + dx},${i}`);
    if (p.piece === "rook") { const d = Math.ceil((reihen[top].length - 3) / 4); kerbe(-d, top); kerbe(d, top); }
    if (p.piece === "queen") for (const d of [-2, 0, 2]) kerbe(d, top);
    const tief = new Set<string>();
    if (p.piece === "bishop") { const s = links ? -1 : 1; kerbe(2 * s, top - 2); tief.add(`${MITTE + s},${top - 3}`); }
    if (p.piece === "knight") tief.add(`${links ? MITTE - 2 : MITTE + 2},${top - 2}`);

    const zeichne = (b: Pixels, lift: number) => {
      const hat = (x: number, i: number) => i >= 0 && i <= top && reihen[i].includes(x) && !loch.has(`${x},${i}`);
      for (let i = 0; i <= top; i++) for (const x of reihen[i]) {
        if (!hat(x, i)) continue;
        const y = BODEN - lift - i;
        const farbe = tief.has(`${x},${i}`) ? c.deep : i === 0 || (!hat(x + 1, i) && !(i > top - 3 && reihen[i].length <= 3)) ? c.dark : !hat(x - 1, i) || !hat(x, i + 1) || (i > top - 3 && reihen[i].length <= 3) ? c.light : c.base;
        b.set(x, y, farbe);
      }
    };
    // While it moves: lifted one, then two pixels, held, and set down again
    const HUB = [1, 2, 2, 2, 1, 0];
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      zeichne(b, animation === "move" ? HUB[f] : 0);
      return b;
    };
  },
});
