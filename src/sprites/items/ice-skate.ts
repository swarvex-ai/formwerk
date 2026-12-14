import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#a8b0ba"), GLANZ = hex("#ffffff"), SENKEL = hex("#e8dcc0");

export const iceSkate = defineSprite({
  id: "ice-skate", category: "items",
  title: { de: "Schlittschuh", en: "Ice skate" },
  description: {
    de: "Ein Schlittschuh von der Seite als Pixel-Symbol für Inventare, Eisbahnen, Wintersport und Läden: ein hoher Stiefel auf einer Stahlkufe, als Eiskunstlaufschuh mit zwei Stegen und Zacken vorn an der Kufe oder als Eishockeyschuh mit einem Kufenhalter aus Kunststoff und Fersenschutz. Im Lauf \"shine\" wandert ein Glanzlicht über die Kufe. 16 × 16 Pixel.",
    en: "An ice skate seen from the side as a pixel icon for inventories, ice rinks, winter sports and shops: a tall boot on a steel blade, as a figure skate on two stanchions with a toe pick at the front of the blade, or as a hockey skate on a plastic blade holder with a tendon guard. In the \"shine\" loop a glint runs along the blade. 16 × 16 pixels.",
  },
  params: {
    kind: { type: "choice", options: ["figure", "hockey"], default: "figure", label: { de: "Art", en: "Kind" },
      labels: { figure: { de: "Eiskunstlauf", en: "figure" }, hockey: { de: "Eishockey", en: "hockey" } },
      describe: { de: "Bauart: ein Eiskunstlaufschuh mit Absatz, zwei Stegen unter Ferse und Ballen und Zacken vorn an der Kufe, oder ein Eishockeyschuh mit eckiger Kappe, Fersenschutz und einem durchgehenden Kufenhalter.", en: "Build: a figure skate with a heel, two stanchions under the heel and the ball and a toe pick at the front of the blade, or a hockey skate with a boxy toe, a tendon guard and one solid blade holder." } },
    shaft: { type: "integer", min: 1, max: 4, default: 3, label: { de: "Schaft", en: "Shaft" },
      describe: { de: "Wie hoch der Schaft über den Knöchel reicht, in Pixeln: 1 ein Kinderschlittschuh, 3 üblich, 4 ein hoher Eiskunstlaufstiefel.", en: "How far the shaft reaches above the ankle, in pixels: 1 a child's skate, 3 usual, 4 a tall figure boot." } },
    rise: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Höhe der Kufe", en: "Blade height" },
      describe: { de: "Wie hoch der Stiefel über der Kufe steht, in Pixeln: 1 flach wie ein Freizeitschlittschuh, 2 üblich, 3 hoch wie ein Rennschlittschuh.", en: "How high the boot stands above the blade, in pixels: 1 low like a leisure skate, 2 usual, 3 high like a racing skate." } },
    laces: { type: "boolean", default: true, label: { de: "Schnürung", en: "Laces" },
      describe: { de: "Schnürsenkel über dem Spann und den Schaft hinauf; aus für einen glatten Stiefel mit Schnallen.", en: "Laces across the instep and up the shaft; off for a plain boot with buckles." } },
    boot: { type: "color", default: "#ece6da", label: { de: "Stiefel", en: "Boot" },
      describe: { de: "Farbe des Stiefels: weiß #ece6da für Eiskunstlauf, schwarz #2e2e36 für Eishockey, beige #c8a882 oder rosa #e0a0b0 für Kinder.", en: "Colour of the boot: white #ece6da for figure skating, black #2e2e36 for hockey, beige #c8a882 or pink #e0a0b0 for children." } },
    sole: { type: "color", default: "#6a4a32", label: { de: "Sohle", en: "Sole" },
      describe: { de: "Farbe von Sohle und Absatz, beim Eishockeyschuh auch des Kufenhalters: braunes Leder #6a4a32, schwarz #2a2a2e, weißer Kunststoff #e4e4e8.", en: "Colour of the sole and heel, on a hockey skate also of the blade holder: brown leather #6a4a32, black #2a2a2e, white plastic #e4e4e8." } },
  },
  presets: {
    figure: { label: { de: "Eiskunstlauf", en: "Figure skate" }, values: { shaft: 4 } },
    hockey: { label: { de: "Eishockey", en: "Hockey skate" }, values: { kind: "hockey", shaft: 2, boot: "#2e2e36", sole: "#e4e4e8" } },
    child: { label: { de: "Kinderschlittschuh", en: "Child's skate" }, values: { shaft: 1, rise: 1, boot: "#e0a0b0", sole: "#e4e4e8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const leder = ramp(p.boot), sohle = ramp(p.sole), hockey = p.kind === "hockey";
    // Light laces on a dark boot, deep ones on a light boot (judged by its green channel)
    const senkel = leder.base[1] > 150 ? leder.deep : SENKEL;
    // Rows before centring: the blade on row 12, the sole on S, the foot three rows above it, the shaft above that
    const S = 11 - p.rise, T = S - 3 - p.shaft, vorn = 12;
    const top = hockey ? T - 1 : T, dy = Math.floor((3 - top) / 2);
    const oben = (x: number) => {
      if (x <= 7) return T;
      if (x === 8) return T + (hockey ? 0 : 1);
      if (x <= 10) return S - 3;
      if (x === vorn) return hockey ? S - 3 : S - 2;
      return S - (hockey ? 3 : 2);
    };
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const set = (x: number, y: number, c: readonly [number, number, number, number]) => b.set(x, y + dy, c);
      for (let x = 3; x <= vorn; x++) {
        const o = oben(x);
        for (let y = o; y < S; y++) set(x, y, y === o || (x === 3 && y < S - 1) ? leder.light : y === S - 1 ? leder.dark : x === vorn ? leder.dark : leder.base);
        set(x, S, x === vorn ? sohle.dark : sohle.base);
      }
      // The collar: a dark rim at the back; a hockey skate has its tendon guard leaning back over it
      set(2, T + 1, leder.dark);
      set(2, T, leder.dark);
      if (hockey) set(2, T - 1, leder.dark);
      // The toe cap seam
      set(vorn - 3, oben(vorn - 3) + 1, leder.dark);
      // Crossed laces up the front of the shaft, one pixel at a time on alternating columns
      if (p.laces) for (let y = T + 1; y <= S - 2; y++) set((y - T) % 2 ? 7 : 8, y, senkel);
      if (hockey) {
        // One holder under the whole boot, narrowing one pixel per row towards the blade, with a hole in the middle
        for (let y = S + 1; y <= 11; y++) {
          const k = y - S - 1;
          for (let x = 4 + Math.min(k, 1); x <= 11 - Math.min(k, 1); x++) set(x, y, y === 11 ? sohle.dark : sohle.base);
        }
        if (p.rise >= 2) set(7, S + 1, sohle.deep);
        for (let x = 3; x <= 12; x++) set(x, 12, STAHL.light);
      } else {
        // A heel block under the back, then two steel stanchions under the heel and the ball
        for (let x = 3; x <= 5; x++) set(x, S, sohle.dark);
        for (let y = S + 1; y <= 11; y++) {
          for (let x = 3; x <= 5; x++) set(x, y, x === 5 ? STAHL.dark : STAHL.base);
          for (let x = 9; x <= 11; x++) set(x, y, x === 11 ? STAHL.dark : STAHL.base);
        }
        // The blade with a tail behind the heel and the toe pick curling up at the front
        for (let x = 2; x <= 12; x++) set(x, 12, STAHL.light);
        set(13, 12, STAHL.base); set(13, 11, STAHL.base); set(14, 11, STAHL.deep);
      }
      // The glint runs along the blade in the shine animation
      if (animation === "shine") set(4 + 2 * f, 12, GLANZ);
      return b;
    };
  },
});
