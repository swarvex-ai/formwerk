import { hex, Pixels, ramp } from "../../core/pixels";
import { rng } from "../../core/rng";
import { defineSprite } from "../define";

const W = 16, H = 16;
const METALL = ramp("#8a8f98"), GUMMI = ramp("#4a4c55");

export const inkRoller = defineSprite({
  id: "ink-roller", category: "items",
  title: { de: "Farbwalze", en: "Ink roller" },
  description: {
    de: "Eine Farbwalze aus der Druckerei als Pixel-Symbol für Inventar, Werkstätten und Bastelspiele: eine Gummiwalze an einem Drahtbügel, der von ihrem Ende zum Holzgriff darunter führt, frisch eingefärbt oder trocken. Im Lauf \"roll\" dreht sich die Walze. Passt auch als Malerrolle. 16 × 16 Pixel.",
    en: "An ink roller from a print shop as a pixel icon for inventories, workshops and crafting games: a rubber roller on a wire frame that runs from its end to the wooden handle below, freshly inked or dry. In the \"roll\" loop the roller turns. Works as a paint roller too. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 6, max: 10, default: 8, label: { de: "Breite", en: "Width" },
      describe: { de: "Länge der Walze in Pixeln: 6 eine kleine Handwalze, 8 üblich, 10 eine breite Walze für ganze Seiten.", en: "Length of the roller in pixels: 6 a small hand roller, 8 usual, 10 a wide roller for whole pages." } },
    diameter: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Durchmesser", en: "Diameter" },
      describe: { de: "Höhe der Walze in Reihen: 3 schlank, 4 üblich, 5 eine dicke Walze.", en: "Height of the roller in rows: 3 slim, 4 usual, 5 a thick roller." } },
    handle: { type: "integer", min: 3, max: 6, default: 5, label: { de: "Grifflänge", en: "Handle length" },
      describe: { de: "Reihen des Griffs unter dem Bügel, die Metallzwinge mitgezählt: 3 kurz, 5 üblich, 6 ein langer Griff.", en: "Rows of the handle below the frame, the metal ferrule included: 3 short, 5 usual, 6 a long handle." } },
    grip: { type: "choice", options: ["straight", "turned"], default: "turned", label: { de: "Griffform", en: "Grip" },
      labels: { straight: { de: "gerade", en: "straight" }, turned: { de: "gedrechselt", en: "turned" } },
      describe: { de: "Gerade ist ein 2 Pixel breiter Stab; gedrechselt setzt unten einen 4 Pixel breiten runden Knauf an.", en: "Straight is a bar 2 pixels wide; turned adds a round knob 4 pixels wide at its end." } },
    inked: { type: "boolean", default: true, label: { de: "Eingefärbt", en: "Inked" },
      describe: { de: "An: die Walze trägt frische Farbe in der Farbe darunter, mit glänzenden Flecken. Aus: blanker grauer Gummi.", en: "On: the roller carries fresh ink in the colour below, with glossy specks. Off: bare grey rubber." } },
    ink: { type: "color", default: "#2a2e3a", label: { de: "Farbe", en: "Ink" },
      describe: { de: "Druckfarbe auf der Walze: #2a2e3a Schwarz, #b83a32 Rot, #2f5aa8 Blau.", en: "Printing ink on the roller: #2a2e3a black, #b83a32 red, #2f5aa8 blue." } },
    wood: { type: "color", default: "#9a6a3a", label: { de: "Griff", en: "Handle" },
      describe: { de: "Farbe des Griffs: #9a6a3a Buche, #5a3a22 Nussbaum, #c83a2a rot lackiert.", en: "Colour of the handle: #9a6a3a beech, #5a3a22 walnut, #c83a2a red lacquer." } },
  },
  presets: {
    brayer: { label: { de: "Farbwalze", en: "Brayer" }, values: { inked: true } },
    "red-ink": { label: { de: "Rote Farbe", en: "Red ink" }, values: { ink: "#b83a32", width: 7, grip: "straight" } },
    "paint-roller": { label: { de: "Malerrolle", en: "Paint roller" }, values: { ink: "#e8e2d0", diameter: 5, width: 10, handle: 6, grip: "straight", wood: "#c83a2a" } },
    dry: { label: { de: "Trocken", en: "Dry" }, values: { inked: false, width: 6, diameter: 3 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "roll", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p, seed) {
    const walze = p.inked ? ramp(p.ink) : GUMMI, holz = ramp(p.wood), glanz = p.inked ? walze.light : hex("#6a6d78");
    const knauf = p.grip === "turned" ? 1 : 0;
    // Senkrecht mittig: Walze, eine Reihe Luft, Bügel, Griff (und Knauf)
    const top = 1 + Math.floor((14 - (p.diameter + 2 + p.handle + knauf)) / 2), bot = top + p.diameter - 1, wy = bot + 2;
    // Waagerecht mittig: Walze und der Bügelarm 2 Pixel rechts davon
    const L = 8 - Math.floor((p.width + 2) / 2), R = L + p.width - 1, ax = R + 2, cx = L + Math.floor(p.width / 2) - 1;
    // Flecken auf der Walze: pro Spalte eine Phase aus dem Seed, manche Spalten frei
    const r = rng(seed), phase = Array.from({ length: p.width }, () => Math.floor(r() * 4)), frei = Array.from({ length: p.width }, () => r() < 0.45);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const t = animation === "roll" ? f : 0;
      // Die Walze mit drei Tönen und einer hellen Stirnseite links; die Flecken wandern beim Rollen eine Reihe pro Frame nach unten
      b.part(L, top, p.width, p.diameter, walze, true);
      for (let i = 2; i < p.width - 1; i++) {
        if (frei[i]) continue;
        for (let y = top + 1; y < bot; y++) if (((y - top - t + phase[i]) % 4 + 4) % 4 === 0) b.set(L + i, y, glanz);
      }
      for (let y = top + 1; y < bot; y++) { b.set(L, y, walze.light); b.set(L + 1, y, walze.dark); }
      // Der Bügel: Achse aus dem rechten Ende, Arm hinunter, Draht zurück zur Mitte
      const cy = top + Math.floor(p.diameter / 2);
      b.set(R + 1, cy, METALL.base);
      for (let y = cy; y <= wy; y++) b.set(ax, y, METALL.dark);
      b.rect(cx, wy, ax - cx, 1, METALL.light);
      // Zwinge und Griff unter der Mitte, 2 Pixel breit
      b.set(cx, wy + 1, METALL.light); b.set(cx + 1, wy + 1, METALL.base);
      for (let y = wy + 2; y <= wy + p.handle; y++) { b.set(cx, y, holz.light); b.set(cx + 1, y, holz.dark); }
      if (knauf) { const ky = wy + p.handle; b.rect(cx - 1, ky, 4, 2, holz.base); b.set(cx - 1, ky, holz.light); b.set(cx + 2, ky + 1, holz.dark); b.set(cx - 1, ky + 1, holz.dark); }
      return b;
    };
  },
});
