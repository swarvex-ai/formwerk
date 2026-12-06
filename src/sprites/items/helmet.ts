import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

// Side views facing right, drawn by hand: l b d light, base and dark shell, 1–4 vents (deep when there are that many),
// r the dark liner under the rim, s the visor, x the chin strap, y its buckle
const SHAPES: Record<string, { rows: string[]; stretch: number; length: number }> = {
  round: { stretch: 4, length: 10, rows: [
    "....llll....",
    "..llbbbbbd..",
    ".lb111b22bd.",
    "lbbbbbbbbbd.",
    "lb333bb44dd.",
    "bbbbbbbbrrss",
    "dbbbbrrrr...",
    ".ddrx....x..",
    ".....x..x...",
    "......yy....",
  ] },
  road: { stretch: 5, length: 12, rows: [
    "......lllll...",
    "...lllbbbbbd..",
    ".llbb111b22bd.",
    "lbbbbbbbbbbbd.",
    ".dbb3333b44dss",
    "..ddbbrrrrrr.s",
    "....rx.....x..",
    "......x...x...",
    ".......yyy....",
  ] },
};

export const helmet = defineSprite({
  id: "helmet", category: "items",
  title: { de: "Fahrradhelm", en: "Bike helmet" },
  description: {
    de: "Ein Fahrradhelm von der Seite als Pixel-Symbol für Inventare, Fahrradläden, Sicherheit und Ausrüstung: eine Schale mit Lüftungsschlitzen über einem dunklen Rand, nach rechts schauend, rund oder flach mit spitzem Heck, mit Schirm und Kinnriemen. 16 × 16 Pixel.",
    en: "A bike helmet seen from the side as a pixel icon for inventories, bicycle shops, safety and gear: a shell with vents over a dark rim, facing right, round or low with a pointed tail, with a visor and a chin strap. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 10, max: 12, default: 11, label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lang die Schale im Bild ist, von hinten bis vorn in Pixeln, ohne Schirm: 10 ein kleiner Kinderhelm, 11 üblich, 12 lang. Die Rennradschale ist immer 12 lang.", en: "How long the shell is across the frame, back to front in pixels, without the visor: 10 a small child's helmet, 11 usual, 12 long. The road shell is always 12 long." } },
    shape: { type: "choice", options: ["round", "road"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "rund", en: "round" }, road: { de: "Rennrad", en: "road" } },
      describe: { de: "Form der Schale: rund und hoch wie ein Stadt- oder Kinderhelm, oder flach mit spitzem Heck wie ein Rennradhelm.", en: "Shape of the shell: round and tall like a city or child's helmet, or low with a pointed tail like a road helmet." } },
    vents: { type: "integer", min: 0, max: 4, default: 2, label: { de: "Schlitze", en: "Vents" },
      describe: { de: "Dunkle Lüftungsschlitze in der Schale, oben zuerst: 0 eine glatte Schale wie beim Stadthelm, 2 üblich, 4 ein luftiger Rennradhelm.", en: "Dark vents in the shell, the upper ones first: 0 a smooth shell like a city helmet, 2 usual, 4 an airy road helmet." } },
    visor: { type: "boolean", default: true, label: { de: "Schirm", en: "Visor" },
      describe: { de: "An: ein kurzer Schirm ragt vorn über die Stirn. Aus: ohne Schirm, wie bei den meisten Rennradhelmen.", en: "On: a short visor juts out at the front over the forehead. Off: no visor, as on most road helmets." } },
    strap: { type: "boolean", default: true, label: { de: "Kinnriemen", en: "Chin strap" },
      describe: { de: "An: der Kinnriemen hängt unter dem Helm und läuft in einer Schnalle zusammen. Aus: ohne Riemen.", en: "On: the chin strap hangs below the helmet and meets in a buckle. Off: no strap." } },
    colour: { type: "color", default: "#2f7fd0", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Schale: Blau #2f7fd0, Rot #d23a2a, Weiß #e8eaec, Neongelb #c8e030, Pink #e04f9a.", en: "Colour of the shell: blue #2f7fd0, red #d23a2a, white #e8eaec, neon yellow #c8e030, pink #e04f9a." } },
    trim: { type: "color", default: "#34363a", label: { de: "Randfarbe", en: "Trim colour" },
      describe: { de: "Farbe von Rand, Schirm und Riemen: Schwarz #34363a, Grau #6a6e74, Weiß #e8eaec.", en: "Colour of the rim, visor and strap: black #34363a, grey #6a6e74, white #e8eaec." } },
  },
  presets: {
    city: { label: { de: "Stadthelm", en: "City helmet" }, values: { vents: 0, colour: "#e8eaec" } },
    road: { label: { de: "Rennradhelm", en: "Road helmet" }, values: { shape: "road", length: 12, vents: 4, visor: false, colour: "#d23a2a" } },
    child: { label: { de: "Kinderhelm", en: "Child's helmet" }, values: { length: 10, vents: 1, colour: "#e04f9a", trim: "#e8eaec" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const ton = ramp(p.colour), rand = ramp(p.trim);
    const { rows, stretch } = SHAPES[p.shape];
    // A longer shell repeats the column through the first vents; under the rim it widens the strap's V
    const extra = Math.max(0, p.length - SHAPES[p.shape].length);
    const lines = rows.map((row) => {
      const c = row[stretch], fill = c === "x" || c === "y" ? (c === "y" ? "y" : ".") : c;
      return row.slice(0, stretch) + fill.repeat(extra) + row.slice(stretch);
    });
    const farbe = (c: string) => {
      if (c >= "1" && c <= "4") return +c <= p.vents ? ton.deep : ton.base;
      if (c === "s") return p.visor ? rand.base : null;
      if (c === "x") return p.strap ? rand.light : null;
      if (c === "y") return p.strap ? rand.base : null;
      return ({ l: ton.light, b: ton.base, d: ton.dark, r: rand.dark } as Record<string, typeof ton.base>)[c] ?? null;
    };
    return () => {
      const c = new Pixels(20, 20);
      lines.forEach((row, y) => [...row].forEach((ch, x) => { const f = farbe(ch); if (f) c.set(x, y, f); }));
      // Centre the drawing in the frame
      let X0 = 20, X1 = 0, Y0 = 20, Y1 = 0;
      for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (c.alpha(x, y)) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
      const out = new Pixels(W, H);
      out.blit(c, Math.floor((W - 1 - X0 - X1) / 2), Math.floor((H - 1 - Y0 - Y1) / 2));
      return out;
    };
  },
});
