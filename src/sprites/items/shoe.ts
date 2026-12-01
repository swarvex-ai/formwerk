import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLANZ = hex("#ffffff"), SENKEL = hex("#e8dcc0");

export const shoe = defineSprite({
  id: "shoe", category: "items",
  title: { de: "Schuh", en: "Shoe" },
  description: {
    de: "Ein Lederschuh oder Stiefel von der Seite als Pixel-Symbol für Inventare, Schuster, Läden und Ausrüstung: halbhoch, als Stiefelette oder hoher Stiefel, mit runder, spitzer oder eckiger Spitze, mit Schnürung und einem Glanzlicht, das über die Kappe blitzt. 16 × 16 Pixel.",
    en: "A leather shoe or boot seen from the side as a pixel icon for inventories, cobblers, shops and equipment: low, ankle-high or a tall boot, with a round, pointed or square toe, with laces and a glint that flashes on the toe cap. 16 × 16 pixels.",
  },
  params: {
    shaft: { type: "integer", min: 0, max: 6, default: 0, label: { de: "Schaft", en: "Shaft" },
      describe: { de: "Wie hoch der Schaft über den Knöchel reicht, in Pixeln: 0 ein Halbschuh, 2 eine Stiefelette, 6 ein hoher Stiefel.", en: "How far the shaft reaches above the ankle, in pixels: 0 a low shoe, 2 an ankle boot, 6 a tall boot." } },
    toe: { type: "choice", options: ["round", "pointed", "square"], default: "round", label: { de: "Spitze", en: "Toe" },
      labels: { round: { de: "rund", en: "round" }, pointed: { de: "spitz", en: "pointed" }, square: { de: "eckig", en: "square" } },
      describe: { de: "Form der Schuhspitze: rund wie ein Straßenschuh, spitz und einen Pixel länger wie ein Reitstiefel oder Tanzschuh, eckig und hoch wie ein Arbeitsstiefel.", en: "Shape of the toe: round like a street shoe, pointed and one pixel longer like a riding boot or dancing shoe, square and high like a work boot." } },
    heel: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Absatz", en: "Heel" },
      describe: { de: "Höhe des Absatzes in Pixeln: 1 ein flacher Absatz, 2 ein Reitstiefel mit einer Lücke unter dem Gewölbe, 3 ein hoher Absatz.", en: "Height of the heel in pixels: 1 a flat heel, 2 a riding boot with a gap under the arch, 3 a high heel." } },
    laces: { type: "boolean", default: true, label: { de: "Schnürung", en: "Laces" },
      describe: { de: "Helle Schnürsenkel über dem Spann und den Schaft hinauf; aus für einen Schlupfschuh oder einen glatten Stiefel.", en: "Light laces across the instep and up the shaft; off for a slip-on or a plain boot." } },
    leather: { type: "color", default: "#7a4a2a", label: { de: "Leder", en: "Leather" },
      describe: { de: "Farbe des Oberleders: braun #7a4a2a, schwarz #3a3236, ochsenblutrot #6e2a2a, naturfarben #b08458.", en: "Colour of the upper leather: brown #7a4a2a, black #3a3236, oxblood #6e2a2a, natural tan #b08458." } },
    sole: { type: "color", default: "#3a2a22", label: { de: "Sohle", en: "Sole" },
      describe: { de: "Farbe von Sohle und Absatz: dunkles Leder #3a2a22, helles Kernleder #a07850, Gummi #2a2a2a.", en: "Colour of the sole and heel: dark leather #3a2a22, light sole leather #a07850, rubber #2a2a2a." } },
  },
  presets: {
    oxford: { label: { de: "Schnürschuh", en: "Oxford" }, values: { leather: "#3a3236" } },
    "work-boot": { label: { de: "Arbeitsstiefel", en: "Work boot" }, values: { shaft: 2, toe: "square", sole: "#2a2a2a" } },
    "riding-boot": { label: { de: "Reitstiefel", en: "Riding boot" }, values: { shaft: 6, toe: "pointed", heel: 2, laces: false, leather: "#3a3236" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const leder = ramp(p.leather), sohle = ramp(p.sole), senkel = SENKEL;
    const spitz = p.toe === "pointed", eckig = p.toe === "square", vorn = spitz ? 14 : 13, s = p.shaft;
    // The sole line: the heel lifts the back, the waist slopes down to the ball
    const boden = (x: number) => x <= 5 ? 13 - (p.heel - 1) : x === 6 ? 13 - Math.ceil((p.heel - 1) / 2) : 13;
    // The top line of the upper: the shaft or the collar at the back, the tongue at the instep, then the vamp down to the toe
    const oben = (x: number) => {
      if (x <= 7) return s > 0 ? 8 - s : x === 3 || x === 7 ? 8 : 9;
      if (x === 8) return s > 1 ? 7 : 8;
      if (x <= 10) return 9;
      if (x === vorn) return eckig ? 10 : spitz ? 12 : 11;
      return eckig || x < vorn - 1 ? 10 : spitz ? 11 : 10;
    };
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      for (let x = 3; x <= vorn; x++) {
        const unten = boden(x) - 1, o = oben(x);
        for (let y = o; y <= unten; y++) b.set(x, y, y === o || (x === 3 && y < unten) ? leder.light : y === unten ? leder.dark : x === vorn ? leder.dark : leder.base);
        // The sole under the upper, one pixel longer at the toe; the heel a block under the back
        b.set(x, boden(x), x === vorn ? sohle.dark : sohle.base);
        if (x <= 4) for (let y = boden(x) + 1; y <= 13; y++) b.set(x, y, x === 4 ? sohle.dark : sohle.base);
      }
      // A low shoe shows the dark inside behind the collar
      if (s === 0) for (let x = 4; x <= 6; x++) b.set(x, 9, leder.deep);
      // The collar of a boot: a light rim with a pull tab at the back
      if (s > 0) { b.set(2, 8 - s, leder.dark); b.set(2, 9 - s, leder.dark); }
      // The toe cap seam
      b.set(vorn - 3, oben(vorn - 3) + 1, leder.dark);
      b.set(vorn - 3, oben(vorn - 3) + 2, leder.dark);
      if (p.laces) {
        // Crossed laces over the instep and up the front of the shaft, a bow on top
        b.set(8, 9, senkel); b.set(9, 10, senkel); b.set(8, 10, leder.dark);
        for (let y = 8 - s + 1; y <= 8; y += 2) { b.set(7, y, senkel); b.set(6, y, leder.dark); }
        b.set(8, 8 - Math.max(0, s - 1) - 1, senkel); b.set(9, 8 - Math.max(0, s - 1) - 1, senkel);
      }
      // The glint: it flares up on the toe cap and fades in the shine animation
      const g = animation === "shine" ? [0, 1, 2, 1][f] : 0, gx = vorn - 2, gy = oben(vorn - 2) + 1;
      if (g >= 1) b.set(gx, gy, GLANZ);
      if (g >= 2) { b.set(gx - 1, gy, leder.light); b.set(gx + 1, gy, leder.light); b.set(gx, gy - 1, leder.light); }
      if (animation !== "shine") b.set(gx, gy, leder.light);
      return b;
    };
  },
});
