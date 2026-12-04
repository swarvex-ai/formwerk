import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#9aa0aa"), GLANZ = hex("#ffffff");

export const dumbbell = defineSprite({
  id: "dumbbell", category: "items",
  title: { de: "Hantel", en: "Dumbbell" },
  description: {
    de: "Ein Gewicht aus dem Kraftraum als Pixel-Symbol für Inventar, Sport-, Fitness- und Aufbauspiele: eine Kurzhantel mit Stahlgriff und einer bis drei Scheiben je Seite, oder eine Kugelhantel mit Bügelgriff. Größe, Griff und Farbe der Scheiben sind wählbar. 16 × 16 Pixel.",
    en: "A weight from the gym as a pixel icon for inventories, sports, fitness and training games: a dumbbell with a steel grip and one to three plates on each side, or a kettlebell with a loop handle. Size, grip and plate colour can be set. 16 × 16 pixels.",
  },
  params: {
    kind: { type: "choice", options: ["dumbbell", "kettlebell"], default: "dumbbell", label: { de: "Art", en: "Kind" },
      labels: { dumbbell: { de: "Kurzhantel", en: "dumbbell" }, kettlebell: { de: "Kugelhantel", en: "kettlebell" } },
      describe: { de: "Eine Kurzhantel, waagerecht liegend mit Scheiben an beiden Enden, oder eine Kugelhantel, eine Eisenkugel mit Bügelgriff oben.", en: "A dumbbell lying level with plates at both ends, or a kettlebell, an iron ball with a loop handle on top." } },
    plates: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Scheiben", en: "Plates" },
      describe: { de: "Scheiben je Seite der Kurzhantel, jede äußere 2 Pixel niedriger: 1 eine leichte Hantel, 2 üblich, 3 eine schwer beladene. Die Kugelhantel hat keine Scheiben.", en: "Plates on each side of the dumbbell, each outer one 2 pixels lower: 1 a light dumbbell, 2 usual, 3 a heavily loaded one. The kettlebell has no plates." } },
    size: { type: "integer", min: 6, max: 12, default: 10, label: { de: "Größe", en: "Size" },
      describe: { de: "Höhe der größten Scheibe in Pixeln, bei der Kugelhantel der Durchmesser der Kugel (höchstens 10): 6 ein leichtes Gewicht, 10 üblich, 12 ein schweres.", en: "Height of the largest plate in pixels, for the kettlebell the diameter of the ball (at most 10): 6 a light weight, 10 usual, 12 a heavy one." } },
    grip: { type: "integer", min: 2, max: 4, default: 4, label: { de: "Griff", en: "Grip" },
      describe: { de: "Breite des Griffs in Pixeln: bei der Kurzhantel das Stück Stange zwischen den Scheiben, bei der Kugelhantel die Öffnung des Bügels. 2 knapp, 4 eine ganze Hand.", en: "Width of the grip in pixels: for the dumbbell the piece of bar between the plates, for the kettlebell the opening of the loop handle. 2 tight, 4 a whole hand." } },
    colour: { type: "color", default: "#2a2a30", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Scheiben oder der Kugel: #2a2a30 schwarzes Gusseisen, #c0392b rote Gummischeiben, #2f4fa8 blau, #6a6e76 graues Eisen.", en: "Colour of the plates or the ball: #2a2a30 black cast iron, #c0392b red rubber plates, #2f4fa8 blue, #6a6e76 grey iron." } },
  },
  presets: {
    "hand-weight": { label: { de: "Kurzhantel", en: "Hand weight" }, values: { kind: "dumbbell", plates: 1, size: 6, grip: 4, colour: "#2f4fa8" } },
    loaded: { label: { de: "Beladen", en: "Loaded" }, values: { kind: "dumbbell", plates: 3, size: 12, grip: 4 } },
    bumper: { label: { de: "Gummischeiben", en: "Bumper plates" }, values: { kind: "dumbbell", plates: 2, size: 12, colour: "#c0392b" } },
    kettlebell: { label: { de: "Kugelhantel", en: "Kettlebell" }, values: { kind: "kettlebell", size: 10, grip: 4, colour: "#6a6e76" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const farbe = ramp(p.colour);
    return () => {
      const b = new Pixels(W, H);
      if (p.kind === "kettlebell") {
        // A ball of diameter d at the bottom, the loop handle of 4 rows above it; centred in rows 1 to 14
        const d = Math.min(p.size, 10), hoch = d + 4, top = 1 + Math.floor((14 - hoch) / 2), by = top + 4;
        const cx = 8, bw = p.grip + 5, bl = cx - Math.floor(bw / 2);
        // The handle: a bar on top and two posts 2 pixels wide down into the ball, an open hole between them
        b.rect(bl + 1, top, bw - 2, 1, farbe.light);
        b.rect(bl, top + 1, 2, 4, farbe.base);
        b.rect(bl + bw - 2, top + 1, 2, 4, farbe.dark);
        b.set(bl + 1, top + 1, farbe.light);
        // The ball, slightly wider than tall, with a flat base and a highlight top left
        b.ellipse(cx, by + d / 2, d / 2 + 0.5, d / 2, farbe);
        b.rect(cx - Math.floor(d / 4), by + d - 1, 2 * Math.floor(d / 4), 1, farbe.dark);
        b.set(cx - Math.ceil(d / 4) - 1, by + Math.floor(d / 4) + 1, GLANZ);
        return b;
      }
      // Dumbbell from left to right: bar end, plates (outermost lowest), grip, plates, bar end; centred in 1 to 14
      const dick = p.plates === 1 ? [3] : p.plates === 2 ? [2, 2] : [2, 1, 1];
      const seite = 1 + dick.reduce((a, t) => a + t, 0), breit = 2 * seite + p.grip, x0 = 1 + Math.floor((14 - breit) / 2);
      const cy = 8;
      // The steel bar along the whole length, two rows: light on top, dark below with knurling on the grip
      b.rect(x0, cy - 1, breit, 1, STAHL.light);
      b.rect(x0, cy, breit, 1, STAHL.dark);
      for (let x = x0 + seite; x < x0 + seite + p.grip; x += 2) b.set(x, cy, STAHL.base);
      // One plate: light top row, dark bottom row, its outer column darker so stacked plates part
      const scheibe = (x: number, t: number, h: number, aussen: number) => {
        const y = cy - Math.ceil(h / 2);
        for (let i = 0; i < t; i++) for (let j = 0; j < h; j++) {
          const rand = j === h - 1 || (t > 1 && i === aussen), licht = j === 0;
          b.set(x + i, y + j, licht && !rand ? farbe.light : rand ? farbe.dark : farbe.base);
        }
        b.set(x + (aussen === 0 ? t - 1 : 0), y, farbe.light);
      };
      let links = x0 + seite, rechts = x0 + seite + p.grip;
      dick.forEach((t, k) => {
        const h = Math.max(p.size - 2 * k, 4);
        links -= t;
        scheibe(links, t, h, 0);
        scheibe(rechts, t, h, t - 1);
        rechts += t;
      });
      // A glint on the inner left plate
      b.set(x0 + seite - dick[0], cy - Math.ceil(p.size / 2) + 1, GLANZ);
      return b;
    };
  },
});
