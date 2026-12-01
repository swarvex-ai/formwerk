import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const toyBox = defineAsset({
  id: "toy-box", category: "props",
  title: { de: "Spielzeugkiste", en: "Toy box" },
  description: {
    de: "Eine bemalte Spielzeugkiste für Kinderzimmer und Spielzeugläden: ein Kasten mit abgesetzten Füllungen in einer zweiten Farbe vorn, hinten und an den Seiten, Kugelfüße oder Sockel, Griffleisten an den Seiten und ein flacher Deckel mit Füllung, der nach hinten aufklappt (bewegliches Teil „lid“).",
    en: "A painted toy box for nurseries and toy shops: a box with raised panels in a second colour at the front, back and sides, bun feet or a plinth, grip rails at the sides and a flat lid with a panel that opens backwards (movable part \"lid\").",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 1.1, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Breite von links nach rechts: 0,5 m eine kleine Kiste, 0,75 m üblich, 1,1 m eine Truhenbank unter dem Fenster.", en: "Width from left to right: 0.5 m a small box, 0.75 m usual, 1.1 m a window seat." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.32, max: 0.6, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Tiefe von vorn nach hinten: 0,35 m schmal, 0,42 m üblich, 0,55 m tief.", en: "Depth from front to back: 0.35 m narrow, 0.42 m usual, 0.55 m deep." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 0.6, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Höhe vom Boden bis unter den Deckel, Füße eingeschlossen: 0,35 m niedrig, 0,45 m Sitzhöhe für Kinder, 0,6 m hoch.", en: "Height from the floor to under the lid, feet included: 0.35 m low, 0.45 m a child's seat height, 0.6 m tall." } },
    panels: { type: "integer", label: { de: "Füllungen", en: "Panels" }, min: 1, max: 4, default: 2,
      describe: { de: "Füllungen nebeneinander an der Vorder- und Rückseite: 1 eine große, 2 üblich, 4 eine lange Truhenbank.", en: "Panels side by side at the front and back: 1 one large panel, 2 usual, 4 a long window seat." } },
    feet: { type: "choice", label: { de: "Füße", en: "Feet" }, options: ["bun", "plinth", "none"],
      labels: { bun: { de: "Kugelfüße", en: "Bun feet" }, plinth: { de: "Sockel", en: "Plinth" }, none: { de: "Keine", en: "None" } }, default: "bun",
      describe: { de: "Kugelfüße: vier gedrechselte, 0,05 m hohe Füße unter den Ecken; Sockel: eine umlaufende, 0,06 m hohe Leiste; keine: der Kasten steht auf dem Boden.", en: "Bun feet: four turned feet 0.05 m tall under the corners; plinth: a skirting 0.06 m tall all round; none: the box stands on the floor." } },
    handles: { type: "boolean", label: { de: "Griffe", en: "Handles" }, default: true,
      describe: { de: "Eine Griffleiste an jeder Seite, auf zwei Klötzen, zum Tragen der Kiste.", en: "A grip rail on each side, on two blocks, to carry the box by." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#5b86b8",
      describe: { de: "Farbe des Kastens, des Deckels, der Füße und Griffe: Taubenblau #5b86b8, Rot #b8433a, Salbeigrün #8aa07a.", en: "Colour of the box, the lid, the feet and the handles: dove blue #5b86b8, red #b8433a, sage green #8aa07a." } },
    panelColour: { type: "color", label: { de: "Füllungsfarbe", en: "Panel colour" }, default: "#efe3c4",
      describe: { de: "Farbe der Füllungen: Creme #efe3c4, Gelb #e8c04a, Rosa #e8b4b8.", en: "Colour of the panels: cream #efe3c4, yellow #e8c04a, pink #e8b4b8." } },
  },
  presets: {
    nursery: { label: { de: "Kinderzimmer", en: "Nursery" }, values: { feet: "bun", panels: 2 } },
    circus: { label: { de: "Zirkus", en: "Circus" }, values: { colour: "#b8433a", panelColour: "#e8c04a", panels: 3, feet: "plinth", width: 0.8 } },
    "window-seat": { label: { de: "Truhenbank", en: "Window seat" }, values: { width: 1.1, depth: 0.45, height: 0.42, panels: 4, feet: "plinth", handles: false, colour: "#8aa07a", panelColour: "#efe3c4" } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 100 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    const farbe = material("paint", p.colour), fuellung = material("paint", p.panelColour);
    const w = p.width, d = p.depth, h = p.height, t = new Parts(), tk = 0.018, r = 0.004;
    // The walls start above the feet: bun feet lift the box, a plinth runs round under it
    const fh = p.feet === "none" ? 0 : p.feet === "bun" ? 0.05 : 0.06, H = h - fh, ym = fh + H / 2;

    // The box: front and back over the full width, the sides between them, a bottom board inside
    for (const s of [-1, 1]) {
      t.add(farbe, rounded(w, H, tk, r, 0, ym, s * (d / 2 - tk / 2)));
      t.add(farbe, rounded(tk, H, d - 2 * tk, r, s * (w / 2 - tk / 2), ym, 0));
    }
    t.box(farbe, w - 2 * tk, tk, d - 2 * tk, 0, fh + tk / 2 + 0.002, 0);

    // Raised panels in the second colour, 6 mm proud, set in by a frame of 0.045 m with 0.03 m between them
    const m = 0.045, g = 0.03, pd = 0.006, ph = H - 2 * m, pw = (w - 2 * m - (p.panels - 1) * g) / p.panels;
    for (const s of [-1, 1]) {
      for (let k = 0; k < p.panels; k++) t.add(fuellung, rounded(pw, ph, pd, 0.002, -w / 2 + m + pw / 2 + k * (pw + g), ym, s * (d / 2 + pd / 2)));
      t.add(fuellung, rounded(pd, ph, d - 2 * m, 0.002, s * (w / 2 + pd / 2), ym, 0));
    }

    if (p.feet === "bun") {
      // Turned bun feet under the corners, closed at both ends
      const prof: [number, number][] = [[0, 0], [0.022, 0.002], [0.032, 0.014], [0.034, 0.026], [0.03, 0.036], [0.02, 0.042], [0.016, 0.05], [0, 0.05]];
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(farbe, turned(prof, 16, sx * (w / 2 - 0.05), 0, sz * (d / 2 - 0.05)));
    } else if (p.feet === "plinth") {
      // A skirting 8 mm proud of the walls all round, mitred as plain overlapping boards
      for (const s of [-1, 1]) {
        t.add(farbe, rounded(w + 0.016, fh, tk, r, 0, fh / 2, s * (d / 2 - tk / 2 + 0.008)));
        t.add(farbe, rounded(tk, fh, d + 0.016 - 2 * tk, r, s * (w / 2 - tk / 2 + 0.008), fh / 2, 0));
      }
    }

    if (p.handles) {
      // A grip rail across each side panel, on two blocks, high on the side so a hand fits under it
      const yh = fh + H * 0.72, L = Math.min(0.2, d - 0.12);
      for (const s of [-1, 1]) {
        const x = s * (w / 2 + pd);
        for (const sz of [-1, 1]) t.add(farbe, rounded(0.024, 0.026, 0.022, 0.003, x + s * 0.012, yh, sz * (L / 2 - 0.011)));
        t.add(farbe, rounded(0.022, 0.026, L, 0.008, x + s * 0.035, yh, 0));
      }
    }

    // The lid turns about the top of the back wall; it overhangs the front and the sides by 0.015 m
    const lid = t.moving("lid", 0, h, -d / 2);
    const lt = 0.024, o = 0.015, LW = w + 2 * o, LD = d + o;
    lid.add(farbe, rounded(LW, lt, LD, 0.006, 0, h + lt / 2, o / 2));
    lid.add(fuellung, rounded(LW - 2 * m, 0.006, LD - 2 * m, 0.002, 0, h + lt + 0.003, o / 2));
    return t.group();
  },
});
