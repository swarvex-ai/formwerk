import { CircleGeometry, CylinderGeometry, Shape, ShapeGeometry, type BufferGeometry, type Material } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

const DESIGNS = ["heart", "star", "dagger", "rose", "skull", "gem"] as const;

// A flat shape from [x, y] points, facing +z
const flach = (punkte: [number, number][]): BufferGeometry => {
  const s = new Shape();
  punkte.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  return new ShapeGeometry(s);
};
const herz = (r: number): BufferGeometry => {
  const s = new Shape();
  s.moveTo(0, -r);
  s.bezierCurveTo(-0.55 * r, -0.45 * r, -1.05 * r, 0.05 * r, -0.95 * r, 0.45 * r);
  s.bezierCurveTo(-0.85 * r, 0.95 * r, -0.2 * r, 1.0 * r, 0, 0.55 * r);
  s.bezierCurveTo(0.2 * r, 1.0 * r, 0.85 * r, 0.95 * r, 0.95 * r, 0.45 * r);
  s.bezierCurveTo(1.05 * r, 0.05 * r, 0.55 * r, -0.45 * r, 0, -r);
  return new ShapeGeometry(s, 6);
};
const stern = (r: number): BufferGeometry =>
  flach(Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5, q = i % 2 ? 0.42 * r : r;
    return [q * Math.sin(a), q * Math.cos(a)] as [number, number];
  }));

export const flashStand = defineAsset({
  id: "flash-stand", category: "props",
  title: { de: "Motivständer", en: "Flash stand" },
  description: {
    de: "Ein Blätterständer für Tätowierstudios, wie er im Laden zum Stöbern steht: auf einem Rohr mit Fuß hängen schmale Metallrahmen an Stiften zwischen zwei runden Scheiben, und in jedem Rahmen steckt auf beiden Seiten ein Bogen mit fertigen Motiven, Herzen, Sterne, Dolche, Rosen, Totenköpfe und Edelsteine in Rot und Schwarz. Die Rahmen lassen sich um das Rohr drehen.",
    en: "A flip display stand for tattoo studios, the kind that stands in the shop for browsing: narrow metal frames hang on pins between two round discs on a pole with a base, and each frame holds a sheet of ready designs on both sides, hearts, stars, daggers, roses, skulls and gems in red and black. The frames turn about the pole.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.3, max: 1.9, step: 0.01, default: 1.6, unit: "m",
      describe: { de: "Höhe bis zur Spitze des Rohrs: 1,3 m ein niedriger Ständer, 1,6 m üblich, die Bögen etwa auf Augenhöhe, 1,9 m ein hoher Ständer.", en: "Height to the top of the pole: 1.3 m a low stand, 1.6 m usual, the sheets about at eye level, 1.9 m a tall stand." } },
    frameWidth: { type: "number", label: { de: "Rahmenbreite", en: "Frame width" }, min: 0.3, max: 0.55, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Wie weit ein Rahmen vom Rohr absteht: 0,3 m für kleine Bögen, 0,42 m üblich für einen Bogen im Format A3, 0,55 m für große Bögen.", en: "How far a frame reaches out from the pole: 0.3 m for small sheets, 0.42 m usual for an A3 sheet, 0.55 m for large sheets." } },
    frameHeight: { type: "number", label: { de: "Rahmenhöhe", en: "Frame height" }, min: 0.4, max: 0.75, step: 0.01, default: 0.58, unit: "m",
      describe: { de: "Höhe eines Rahmens: 0,4 m ein Bogen quer, 0,58 m üblich für A3 hochkant, 0,75 m ein langer Bogen.", en: "Height of a frame: 0.4 m a sheet lying sideways, 0.58 m usual for A3 upright, 0.75 m a long sheet." } },
    frames: { type: "integer", label: { de: "Rahmen", en: "Frames" }, min: 2, max: 8, default: 6,
      describe: { de: "Wie viele Rahmen am Ständer hängen, jeder mit zwei Bögen: 2 ein kleiner Ständer, 6 üblich, 8 ein voller Ständer.", en: "How many frames hang on the stand, each with two sheets: 2 a small stand, 6 usual, 8 a full stand." } },
    spread: { type: "number", label: { de: "Auffächerung", en: "Spread" }, min: 90, max: 360, step: 5, default: 360, unit: "°",
      describe: { de: "Über welchen Winkel die Rahmen um das Rohr verteilt sind: 360° rundum gleichmäßig wie ein Karussell, 180° nach vorn aufgefächert wie ein offenes Buch, 90° eng beieinander; zwischen zwei Rahmen bleiben mindestens 25°.", en: "Over what angle the frames are spread around the pole: 360° evenly all round like a carousel, 180° fanned to the front like an open book, 90° close together; at least 25° stay between two frames." } },
    grid: { type: "integer", label: { de: "Motive je Zeile", en: "Designs per row" }, min: 1, max: 3, default: 2,
      describe: { de: "Wie viele Motive nebeneinander auf einem Bogen stehen, die Zahl der Zeilen folgt aus der Höhe: 1 ein großes Motiv je Zeile, 2 üblich, 3 ein dicht gefüllter Bogen.", en: "How many designs stand side by side on a sheet, the number of rows follows from the height: 1 one large design a row, 2 usual, 3 a crowded sheet." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["cross", "round"], default: "cross",
      labels: { cross: { de: "Kreuzfuß", en: "cross feet" }, round: { de: "Bodenplatte", en: "round plate" } },
      describe: { de: "Worauf das Rohr steht: vier flache Füße im Kreuz mit Gummipuffern oder eine schwere runde Bodenplatte.", en: "What the pole stands on: four flat feet in a cross with rubber pads or a heavy round plate." } },
    colour: { type: "color", label: { de: "Gestellfarbe", en: "Frame colour" }, default: "#1d1d1f",
      describe: { de: "Farbe von Rohr, Fuß und Rahmen: Schwarz #1d1d1f, Chromgrau #9ea3a8, ein dunkles Rot #5a1a1c.", en: "Colour of the pole, the base and the frames: black #1d1d1f, chrome grey #9ea3a8, a dark red #5a1a1c." } },
    paper: { type: "color", label: { de: "Papier", en: "Paper" }, default: "#efe6cf",
      describe: { de: "Farbe der Bögen: vergilbtes Papier #efe6cf, reines Weiß #f7f6f2, Packpapier #c9a97a.", en: "Colour of the sheets: aged paper #efe6cf, clean white #f7f6f2, kraft paper #c9a97a." } },
    ink: { type: "color", label: { de: "Farbe der Motive", en: "Ink" }, default: "#b3242a",
      describe: { de: "Die Farbe neben Schwarz, in der die Motive ausgemalt sind: klassisches Rot #b3242a, Grün #2c7a4b, Blau #2a5d9c.", en: "The colour besides black that fills the designs: classic red #b3242a, green #2c7a4b, blue #2a5d9c." } },
  },
  presets: {
    "shop-carousel": { label: { de: "Ladenkarussell", en: "Shop carousel" }, values: { frames: 6, spread: 360, grid: 2 } },
    "open-book": { label: { de: "Offenes Buch", en: "Open book" }, values: { frames: 4, spread: 150, grid: 3, frameWidth: 0.5, frameHeight: 0.7, height: 1.75, base: "round" } },
    "old-school": { label: { de: "Alte Schule", en: "Old school" }, values: { frames: 8, grid: 1, frameWidth: 0.32, frameHeight: 0.46, colour: "#5a1a1c", paper: "#c9a97a", ink: "#2c7a4b" } },
  },
  rig: { turn: { label: { de: "Drehen", en: "Turn" }, type: "rotate", axis: [0, 1, 0], min: -180, max: 180 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 16000, drawCalls: 5 },
  build(p, seed) {
    // Five draw calls: the standing pole and base; frames, paper, ink and black of the turning part. Tube and sheet
    // steel drawn solid: an effective density for the hollow pole and frames
    const t = new Parts();
    const gestell = material("paint", p.colour, 1, 2500), rahmen = material("paint", p.colour, 1, 2500);
    const papier = material("paint", p.paper, 1, 700, { plain: true });
    const tinte = material("paint", p.ink, 1, 1200, { plain: true }), schwarz = material("paint", "#161616", 1, 1200, { plain: true });

    // The pole from the base up to a ball finial, the frames between a top and a bottom disc
    const rp = 0.02, H = p.frameHeight, W = p.frameWidth, yt = p.height - 0.06, yb = yt - H, R = 0.055;
    const fuss = p.base === "round" ? 0.03 : 0.035;
    t.add(gestell, new CylinderGeometry(rp, rp, p.height - 0.03 - fuss + 0.01, 18).translate(0, fuss - 0.01 + (p.height - 0.03 - fuss + 0.01) / 2, 0));
    t.add(gestell, turned([[0.001, p.height - 0.035], [0.02, p.height - 0.03], [0.026, p.height - 0.018], [0.02, p.height - 0.004], [0.001, p.height]], 16));
    if (p.base === "round") {
      // A heavy plate with a chamfered edge and a boss round the pole
      const rb = Math.max(0.25, 0.6 * W);
      t.add(gestell, turned([[rb, 0], [rb, 0.014], [rb - 0.02, 0.026], [0.04, 0.03], [0.032, 0.05], [0.001, 0.05]], 40));
    } else {
      // Four flat feet in a cross under a hub, each with a rubber pad at its tip
      const L = Math.max(0.3, 0.75 * W);
      t.add(gestell, turned([[0.001, 0.012], [0.045, 0.012], [0.045, 0.05], [0.03, 0.06], [0.001, 0.06]], 20));
      for (let k = 0; k < 4; k++) {
        const w = Math.PI / 4 + (k * Math.PI) / 2;
        t.add(gestell, rounded(0.05, 0.025, L - 0.02, 0.006, 0, 0.0245, (L - 0.02) / 2, 1).rotateY(w));
        t.add(gestell, new CylinderGeometry(0.022, 0.024, 0.012, 14).translate(Math.sin(w) * (L - 0.03), 0.006, Math.cos(w) * (L - 0.03)));
      }
    }

    // The turning part: two discs round the pole and the frames on their pins
    const dreh = t.moving("turn", 0, 0, 0);
    const scheibe = (y: number) => dreh.add(rahmen, turned([[0.001, y], [R + 0.016, y], [R + 0.018, y + 0.006], [R + 0.016, y + 0.012], [0.001, y + 0.012]], 28));
    scheibe(yt + 0.012);
    scheibe(yb - 0.024);

    // Angles: centred on the front, spread / frames apart (evenly all round at 360°), at least 25°
    const n = p.frames, schritt = Math.max((p.spread * Math.PI) / 180 / n, (25 * Math.PI) / 180);
    const r = rng(seed + 1);
    const b = 0.016, fd = 0.012, tp = 0.003, pin = 0.008;
    for (let i = 0; i < n; i++) {
      const phi = (i - (n - 1) / 2) * schritt, rot = phi - Math.PI / 2;
      const teil = (m: Material, g: BufferGeometry) => dreh.add(m, g.rotateY(rot));
      // The pin from disc to disc, the top and bottom bars and the outer stile of the frame
      teil(rahmen, new CylinderGeometry(pin, pin, H + 0.036, 10).translate(R, yb - 0.012 + (H + 0.024) / 2, 0));
      teil(rahmen, rounded(W - pin + 0.002, b, fd, 0.004, R + pin + (W - pin) / 2 - 0.002, yt - b / 2, 0, 1));
      teil(rahmen, rounded(W - pin + 0.002, b, fd, 0.004, R + pin + (W - pin) / 2 - 0.002, yb + b / 2, 0, 1));
      teil(rahmen, rounded(b, H, fd, 0.004, R + W - b / 2, yb + H / 2, 0, 1));
      // The sheet, held in the frame
      const x0 = R + pin - 0.002, x1 = R + W - b + 0.002, sw = x1 - x0, sh = H - 2 * b + 0.004;
      teil(papier, rounded(sw, sh, tp, 0.0005, (x0 + x1) / 2, yb + H / 2, 0, 1));

      // The designs on both faces of the sheet, in a grid with a margin
      const cols = p.grid, m = 0.03, iw = sw - 2 * m, ih = sh - 2 * m;
      const rows = Math.max(1, Math.round((cols * ih) / iw));
      const cw = iw / cols, ch = ih / rows, s = 0.36 * Math.min(cw, ch);
      for (const seite of [1, -1]) {
        const z1 = seite * (tp / 2 + 0.0008), z2 = seite * (tp / 2 + 0.0016);
        for (let a = 0; a < rows; a++) for (let c = 0; c < cols; c++) {
          const art = DESIGNS[Math.floor(r() * DESIGNS.length)];
          const cx = x0 + m + (c + 0.5) * cw, cy = yb + b + m + (a + 0.5) * ch;
          // One shape at its place on this face (the back face turned about y)
          const auf = (mat: Material, g: BufferGeometry, dx: number, dy: number, z: number) => {
            if (seite < 0) g.rotateY(Math.PI);
            teil(mat, g.translate(cx + dx, cy + dy, z));
          };
          if (art === "heart") {
            auf(tinte, herz(s), 0, 0, z1);
            auf(schwarz, flach([[-1.25 * s, -0.12 * s], [1.25 * s, -0.12 * s], [1.15 * s, 0.12 * s], [-1.15 * s, 0.12 * s]]), 0, -0.05 * s, z2);
          } else if (art === "star") {
            auf(schwarz, stern(s), 0, 0, z1);
            auf(tinte, stern(0.5 * s), 0, 0, z2);
          } else if (art === "dagger") {
            auf(schwarz, flach([[-0.16 * s, 0.25 * s], [0.16 * s, 0.25 * s], [0, -s]]), 0, 0, z1);
            auf(tinte, flach([[-0.5 * s, 0.25 * s], [0.5 * s, 0.25 * s], [0.5 * s, 0.38 * s], [-0.5 * s, 0.38 * s]]), 0, 0, z1);
            auf(schwarz, flach([[-0.09 * s, 0.38 * s], [0.09 * s, 0.38 * s], [0.09 * s, 0.82 * s], [-0.09 * s, 0.82 * s]]), 0, 0, z1);
            auf(tinte, new CircleGeometry(0.14 * s, 10), 0, 0.92 * s, z1);
          } else if (art === "rose") {
            auf(schwarz, flach([[0, -0.4 * s], [-0.9 * s, -0.75 * s], [-0.35 * s, -0.95 * s]]), 0, 0, z1);
            auf(schwarz, flach([[0, -0.4 * s], [0.35 * s, -0.95 * s], [0.9 * s, -0.75 * s]]), 0, 0, z1);
            auf(tinte, new CircleGeometry(0.7 * s, 16), 0, 0.12 * s, z1);
            auf(schwarz, flach([[-0.42 * s, 0.1 * s], [0, 0.42 * s], [0.42 * s, 0.1 * s], [0.3 * s, 0.2 * s], [0, 0.26 * s], [-0.3 * s, 0.2 * s]]), 0, 0.12 * s, z2);
          } else if (art === "skull") {
            auf(schwarz, new CircleGeometry(0.72 * s, 16), 0, 0.15 * s, z1);
            auf(schwarz, flach([[-0.42 * s, -0.75 * s], [0.42 * s, -0.75 * s], [0.42 * s, -0.3 * s], [-0.42 * s, -0.3 * s]]), 0, 0, z1);
            for (const e of [-1, 1]) auf(papier, new CircleGeometry(0.2 * s, 10), e * 0.28 * s, 0.1 * s, z2);
            auf(papier, flach([[-0.09 * s, -0.32 * s], [0.09 * s, -0.32 * s], [0, -0.14 * s]]), 0, 0, z2);
          } else {
            auf(tinte, flach([[0, -s], [0.75 * s, 0.25 * s], [0.45 * s, 0.6 * s], [-0.45 * s, 0.6 * s], [-0.75 * s, 0.25 * s]]), 0, 0, z1);
            auf(schwarz, flach([[-0.75 * s, 0.25 * s], [0.75 * s, 0.25 * s], [0.68 * s, 0.33 * s], [-0.68 * s, 0.33 * s]]), 0, 0, z2);
          }
        }
      }
    }
    return t.group();
  },
});
