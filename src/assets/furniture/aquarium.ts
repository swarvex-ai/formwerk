import { DoubleSide, IcosahedronGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const aquarium = defineAsset({
  id: "aquarium", category: "furniture",
  title: { de: "Aquarium", en: "Aquarium" },
  description: {
    de: "Ein Aquarium auf einem Unterschrank oder einem Metallgestell: ein Glasbecken mit schwarzen Kunststoffrahmen oben und unten, Wasser bis knapp unter den Rand, ein Kiesboden, der nach hinten ansteigt, Steine und hohe Wasserpflanzen an der Rückwand, auf Wunsch mit Abdeckung.",
    en: "An aquarium on a cabinet or a metal stand: a glass tank with black plastic rims at the top and the bottom, water to just below the rim, a gravel floor that rises towards the back, stones and tall water plants along the back wall, with a hood if you like.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 1.8, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Breite des Beckens: 0,4 m ein kleines Nano-Becken, 0,8 m üblich im Wohnzimmer, 1,8 m ein großes Schaubecken.", en: "Width of the tank: 0.4 m a small nano tank, 0.8 m usual in a living room, 1.8 m a large show tank." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.25, max: 0.6, step: 0.01, default: 0.35, unit: "m",
      describe: { de: "Tiefe des Beckens von vorn nach hinten: 0,25 m schmal, 0,35 m üblich, 0,6 m ein tiefes Schaubecken.", en: "Depth of the tank from front to back: 0.25 m narrow, 0.35 m usual, 0.6 m a deep show tank." } },
    tankHeight: { type: "number", label: { de: "Beckenhöhe", en: "Tank height" }, min: 0.25, max: 0.7, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Höhe des Glasbeckens: 0,25 m ein Nano-Becken, 0,45 m üblich, 0,7 m ein hohes Becken.", en: "Height of the glass tank: 0.25 m a nano tank, 0.45 m usual, 0.7 m a tall tank." } },
    standHeight: { type: "number", label: { de: "Höhe des Unterbaus", en: "Stand height" }, min: 0.5, max: 0.9, step: 0.01, default: 0.72, unit: "m",
      describe: { de: "Höhe der Fläche, auf der das Becken steht: 0,5 m niedrig, 0,72 m wie ein Tisch, 0,9 m hoch zum Hineinsehen im Stehen.", en: "Height of the top the tank stands on: 0.5 m low, 0.72 m like a table, 0.9 m high for looking in while standing." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Stand" }, options: ["cabinet", "frame"], default: "cabinet",
      labels: { cabinet: { de: "Unterschrank", en: "Cabinet" }, frame: { de: "Gestell", en: "Frame" } },
      describe: { de: "Unterschrank: ein geschlossener Holzschrank mit zwei Türen und Griffen. Gestell: ein Gestell aus Vierkantrohr mit einer Ablage unten.", en: "Cabinet: a closed wooden cabinet with two doors and handles. Frame: a stand of square steel tube with a shelf at the bottom." } },
    hood: { type: "boolean", label: { de: "Abdeckung", en: "Hood" }, default: true,
      describe: { de: "An: eine flache schwarze Abdeckung mit Klappe liegt auf dem Becken. Aus: das Becken ist oben offen.", en: "On: a flat black hood with a flap lies on the tank. Off: the tank is open at the top." } },
    plants: { type: "number", label: { de: "Pflanzen", en: "Plants" }, min: 0, max: 12, step: 1, default: 7,
      describe: { de: "Zahl der Wasserpflanzen an der Rückwand, jede ein Büschel langer Blätter: 0 ein leeres Becken, 7 üblich, 12 dicht bewachsen.", en: "Number of water plants along the back wall, each a tuft of long leaves: 0 a bare tank, 7 usual, 12 densely planted." } },
    stones: { type: "number", label: { de: "Steine", en: "Stones" }, min: 0, max: 3, step: 1, default: 2,
      describe: { de: "Zahl der großen Steine auf dem Kies: 0 keine, 2 üblich, 3 eine kleine Steinlandschaft.", en: "Number of large stones on the gravel: 0 none, 2 usual, 3 a small stone landscape." } },
    standColour: { type: "color", label: { de: "Farbe des Unterbaus", en: "Stand colour" }, default: "#5a3a24",
      describe: { de: "Holz des Schranks oder Lack des Gestells: Nussbaum #5a3a24, Eiche #9a7448, Schwarz #222428, Weiß #e8e4dc.", en: "Wood of the cabinet or paint of the frame: walnut #5a3a24, oak #9a7448, black #222428, white #e8e4dc." } },
    gravel: { type: "color", label: { de: "Kies", en: "Gravel" }, default: "#b8a888",
      describe: { de: "Farbe von Kies und Steinen: Sand #b8a888, Grau #7a7a76, Schwarz #3a3a3c, Rotbraun #8a5a3e.", en: "Colour of gravel and stones: sand #b8a888, grey #7a7a76, black #3a3a3c, red brown #8a5a3e." } },
    plantColour: { type: "color", label: { de: "Pflanzen", en: "Plant colour" }, default: "#3f8a3a",
      describe: { de: "Farbe der Wasserpflanzen: Grün #3f8a3a, Hellgrün #7ab44a, Rot wie Rotala #a8483a.", en: "Colour of the water plants: green #3f8a3a, light green #7ab44a, red like rotala #a8483a." } },
  },
  presets: {
    "living-room": { label: { de: "Wohnzimmer", en: "Living room" }, values: { stand: "cabinet", standColour: "#9a7448", hood: true } },
    "nano-tank": { label: { de: "Nano-Becken", en: "Nano tank" }, values: { width: 0.4, depth: 0.28, tankHeight: 0.3, standHeight: 0.8, stand: "frame", standColour: "#222428", hood: false, plants: 4, stones: 1, gravel: "#3a3a3c", plantColour: "#7ab44a" } },
    "show-tank": { label: { de: "Schaubecken", en: "Show tank" }, values: { width: 1.6, depth: 0.55, tankHeight: 0.6, standHeight: 0.8, standColour: "#222428", plants: 12, stones: 3, gravel: "#7a7a76" } },
    "school-tank": { label: { de: "Schulaquarium", en: "School tank" }, values: { width: 1, depth: 0.4, stand: "frame", standColour: "#e8e4dc", plants: 5, stones: 1, plantColour: "#7ab44a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p, seed) {
    // Draw calls: the stand, the black plastic (rims, hood, handles), the glass with the water surface, gravel and
    // stones, the plants. The cabinet is drawn solid but is hollow, hence the low density
    const schrank = p.stand === "cabinet";
    const unterbau = schrank ? material("wood", p.standColour, 1, 150) : material("metal", p.standColour, 1, 800);
    const schwarz = material("plastic", "#1c1e20", 1, 300), kies = material("stone", p.gravel, 3, 1600);
    const glas = material("glass", "#c4e4e0"), gruen = material("leaf", p.plantColour, 1, 600, { plain: true });
    glas.side = DoubleSide; gruen.side = DoubleSide;
    const t = new Parts(), r = rng(seed), steine = rng(seed + 1);
    const W = p.width, D = p.depth, S = p.standHeight, H = p.tankHeight;

    // The stand: a cabinet with a top board, a recessed plinth, two doors and handles, or a frame of square tube with
    // a top frame and a shelf near the floor
    if (schrank) {
      const top = 0.025, sockel = 0.06;
      t.add(unterbau, rounded(W + 0.04, top, D + 0.04, 0.005, 0, S - top / 2, 0));
      t.add(unterbau, rounded(W, S - top - sockel, D, 0.004, 0, sockel + (S - top - sockel) / 2, 0));
      t.add(unterbau, rounded(W - 0.04, sockel, D - 0.04, 0.003, 0, sockel / 2, 0));
      const tw = (W - 0.03) / 2, th = S - top - sockel - 0.03;
      for (const s of [-1, 1]) {
        t.add(unterbau, rounded(tw - 0.005, th, 0.018, 0.004, s * (tw / 2 + 0.0075), sockel + 0.015 + th / 2, D / 2 + 0.009));
        t.add(schwarz, rounded(0.014, 0.1, 0.016, 0.004, s * 0.035, sockel + 0.015 + th * 0.8, D / 2 + 0.026));
      }
    } else {
      const b = 0.03;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(unterbau, rounded(b, S, b, 0.003, sx * (W / 2 - b / 2), S / 2, sz * (D / 2 - b / 2)));
      for (const y of [S - b / 2, 0.12]) {
        for (const s of [-1, 1]) {
          t.add(unterbau, rounded(W - 2 * b, b, b, 0.003, 0, y, s * (D / 2 - b / 2)));
          t.add(unterbau, rounded(b, b, D - 2 * b, 0.003, s * (W / 2 - b / 2), y, 0));
        }
      }
      t.add(unterbau, rounded(W - 2 * b, 0.012, D - 2 * b, 0.002, 0, 0.12 + b / 2 + 0.006, 0));
    }

    // The tank: four glass panes between a black rim at the foot and one at the top
    const rim = 0.025, x = W / 2 - 0.006, z = D / 2 - 0.006, yb = S + 0.006, yt = S + H;
    t.add(schwarz, rounded(W, rim, D, 0.004, 0, S + rim / 2, 0));
    for (const s of [-1, 1]) {
      t.add(schwarz, rounded(W, rim, 0.012, 0.003, 0, yt - rim / 2, s * (D / 2 - 0.006)));
      t.add(schwarz, rounded(0.012, rim, D - 0.024, 0.003, s * (W / 2 - 0.006), yt - rim / 2, 0));
    }
    const pane = (f: (u: number, v: number) => Vector3, n: Vector3) => t.add(glas, grid(1, 1, f, () => n));
    for (const s of [-1, 1]) {
      pane((u, v) => new Vector3((u - 0.5) * 2 * x, yb + v * (yt - yb), s * z), new Vector3(0, 0, s));
      pane((u, v) => new Vector3(s * x, yb + v * (yt - yb), (u - 0.5) * 2 * z), new Vector3(s, 0, 0));
    }

    // The water: a second layer of glass on the panes up to just below the top rim and a surface on top, so the tank
    // looks deeper tinted below the waterline than above it
    const ix = x - 0.003, iz = z - 0.003, yw = yt - rim - 0.015;
    pane((u, v) => new Vector3((u - 0.5) * 2 * x, yw, (v - 0.5) * 2 * z), new Vector3(0, 1, 0));
    for (const s of [-1, 1]) {
      pane((u, v) => new Vector3((u - 0.5) * 2 * x, yb + v * (yw - yb), s * z), new Vector3(0, 0, s));
      pane((u, v) => new Vector3(s * x, yb + v * (yw - yb), (u - 0.5) * 2 * z), new Vector3(s, 0, 0));
    }
    if (p.hood) {
      const hh = 0.05;
      t.add(schwarz, rounded(W + 0.01, hh, D + 0.01, 0.01, 0, yt + hh / 2, 0, 3));
      t.add(schwarz, rounded(W * 0.4, 0.008, D * 0.45, 0.003, -W * 0.2, yt + hh + 0.004, D * 0.15));
    }

    // The gravel: a bed that rises from the front glass to the back glass, closed at the sides
    const g0 = Math.min(0.03, 0.08 * H), g1 = Math.min(0.08, 0.2 * H), yg = S + rim;
    const hoehe = (v: number) => g0 + (g1 - g0) * v;
    t.add(kies, grid(8, 6, (u, v) => new Vector3((u - 0.5) * 2 * ix, yg + hoehe(v), (0.5 - v) * 2 * iz), () => new Vector3(0, 1, 0)));
    for (const s of [-1, 1]) {
      t.add(kies, grid(1, 6, (u, v) => new Vector3(s * ix, yg + u * hoehe(v), (0.5 - v) * 2 * iz), () => new Vector3(s, 0, 0)));
      t.add(kies, grid(1, 1, (u, v) => new Vector3((u - 0.5) * 2 * ix, yg + v * hoehe(s < 0 ? 1 : 0), -s * iz), () => new Vector3(0, 0, -s)));
    }

    // Stones: faceted lumps half sunk into the gravel, spread across the width in the back half
    for (let i = 0; i < p.stones; i++) {
      const sr = Math.min(0.09, 0.14 * Math.min(W, D * 2, H * 1.5)) * (0.7 + 0.5 * steine());
      const sx = ((i + 0.5) / p.stones - 0.5) * (W - 3 * sr) + (steine() - 0.5) * 0.3 * sr;
      const sz = -iz * (0.15 + 0.35 * steine()), v = 0.5 - sz / (2 * iz);
      const g = new IcosahedronGeometry(1, 1);
      g.scale(sr * (1.1 + 0.3 * steine()), sr * (0.7 + 0.3 * steine()), sr * (0.8 + 0.2 * steine()));
      g.rotateY(steine() * Math.PI);
      g.translate(sx, yg + hoehe(v) + sr * 0.35, sz);
      t.add(kies, g);
    }

    // Plants: tufts of long blades from the gravel along the back wall, each blade a ribbon that leans and bends,
    // reaching up to just below the water surface
    for (let i = 0; i < p.plants; i++) {
      const px = ((i + 0.5) / p.plants - 0.5) * (2 * ix - 0.06) + (r() - 0.5) * 0.04, pz = -iz + 0.03 + r() * Math.min(0.12, iz);
      const v0 = 0.5 - pz / (2 * iz), basis = yg + hoehe(v0) - 0.005;
      const lang = (yw - basis - 0.02) * (0.55 + 0.4 * r());
      const blaetter = 4 + Math.floor(r() * 4);
      for (let k = 0; k < blaetter; k++) {
        const a = r() * Math.PI * 2, lean = 0.1 + 0.3 * r(), bw = 0.014 + 0.01 * r(), l = lang * (0.7 + 0.3 * r());
        const dx = Math.cos(a), dz = Math.sin(a), qx = -dz, qz = dx;
        t.add(gruen, grid(1, 6, (u, v) => {
          const w = (u - 0.5) * bw * (1 - 0.5 * v), off = lean * l * v * v;
          return new Vector3(Math.max(-ix + 0.01, Math.min(ix - 0.01, px + dx * off + qx * w)), basis + l * v, Math.max(-iz + 0.01, Math.min(iz - 0.01, pz + dz * off + qz * w)));
        }, () => new Vector3(dz, 0, -dx)));
      }
    }
    return t.group();
  },
});
