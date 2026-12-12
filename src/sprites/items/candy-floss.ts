import { CLEAR, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const HOLZ = ramp("#d8b07a"), PAPIER = ramp("#f2ede2");

export const candyFloss = defineSprite({
  id: "candy-floss", category: "items",
  title: { de: "Zuckerwatte", en: "Candy floss" },
  description: {
    de: "Zuckerwatte als Pixel-Symbol für Jahrmarkt, Kirmes, Rummel und Inventare: eine flauschige Wolke aus Zuckerfäden auf einem Holzstab oder einer Papierrolle, rosa, hellblau oder in zwei Farben, auf Wunsch schon angebissen. Im Lauf „fluff“ bewegen sich die Flocken der Wolke. 16 × 16 Pixel.",
    en: "Candy floss as a pixel icon for fairs, funfairs, carnivals and inventories: a fluffy cloud of spun sugar on a wooden stick or a paper tube, pink, pale blue or in two colours, bitten into if you like. In the \"fluff\" loop the tufts of the cloud move. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 1, max: 3, default: 3, label: { de: "Größe", en: "Size" },
      describe: { de: "Größe der Wolke: 1 eine kleine Portion für Kinder, 2 mittel, 3 eine große Wolke, wie man sie auf dem Jahrmarkt kauft.", en: "Size of the cloud: 1 a small portion for children, 2 medium, 3 a big cloud as sold at the fair." } },
    shape: { type: "choice", options: ["round", "tall"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "rund", en: "round" }, tall: { de: "hoch", en: "tall" } },
      describe: { de: "Form der Wolke: rund wie ein Ball oder hoch und schmaler wie ein Ei, mit kürzerem Stab darunter.", en: "Shape of the cloud: round like a ball, or tall and narrower like an egg, with a shorter stick under it." } },
    holder: { type: "choice", options: ["stick", "paper"], default: "stick", label: { de: "Halter", en: "Holder" },
      labels: { stick: { de: "Holzstab", en: "stick" }, paper: { de: "Papierrolle", en: "paper" } },
      describe: { de: "Worauf die Watte gewickelt ist: ein dünner Holzstab oder eine breitere weiße Papierrolle mit einem schrägen Streifen in der Zuckerfarbe.", en: "What the floss is spun on: a thin wooden stick, or a wider white paper tube with a slanted stripe in the floss colour." } },
    bitten: { type: "boolean", default: false, label: { de: "Angebissen", en: "Bitten" },
      describe: { de: "An: oben rechts fehlt ein runder Bissen aus der Wolke.", en: "On: a round bite is missing from the top right of the cloud." } },
    twoTone: { type: "boolean", default: false, label: { de: "Zweifarbig", en: "Two-tone" },
      describe: { de: "An: die oberste und zwei weitere Flocken haben die zweite Farbe, wie gemischte Zuckerwatte. Aus: die ganze Wolke in einer Farbe.", en: "On: the top tuft and two more have the second colour, like mixed candy floss. Off: the whole cloud in one colour." } },
    colour: { type: "color", default: "#f49ac8", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Zuckerwatte: #f49ac8 rosa, #9cd2f4 hellblau, #f4f0e8 weiß.", en: "Colour of the floss: #f49ac8 pink, #9cd2f4 pale blue, #f4f0e8 white." } },
    second: { type: "color", default: "#9cd2f4", label: { de: "Zweite Farbe", en: "Second colour" },
      describe: { de: "Farbe von drei der fünf Flocken, wenn die Watte zweifarbig ist: #9cd2f4 hellblau, #c8a8f0 flieder, #f8e48a hellgelb.", en: "Colour of three of the five tufts when the floss is two-tone: #9cd2f4 pale blue, #c8a8f0 lilac, #f8e48a pale yellow." } },
  },
  presets: {
    fair: { label: { de: "Jahrmarkt", en: "Fair" }, values: { size: 3, holder: "stick" } },
    "kids-portion": { label: { de: "Kinderportion", en: "Kids' portion" }, values: { size: 2, holder: "paper", colour: "#9cd2f4" } },
    unicorn: { label: { de: "Einhorn", en: "Unicorn" }, values: { size: 2, twoTone: true, bitten: true, second: "#c8a8f0" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "fluff", frames: 3, fps: 5, loop: true }],
  grounded: false,
  build(p) {
    const a = ramp(p.colour), b = p.twoTone ? ramp(p.second) : a, tall = p.shape === "tall";
    // half width and half height of the cloud; the tall one is narrower and higher
    const rx = 4 + p.size * 2 / 3 - (tall ? 0.75 : 0), ry = 3.5 + p.size / 2 + (tall ? 1 : 0);
    // k is the frame of the fluff loop, −1 the still picture
    const zeichne = (k: number) => {
      const bild = new Pixels(W, H);
      const cx = 7.5, cy = 1 + ry, unten = Math.ceil(cy + ry);
      // the holder from inside the cloud down to row 14: a stick 1 wide, or a paper tube 2 wide with a slanted stripe in
      // the floss colour
      for (let y = unten - 2; y <= 14; y++) {
        if (p.holder === "stick") bild.set(7, y, y === 14 ? HOLZ.dark : HOLZ.base);
        else for (const x of [7, 8]) bild.set(x, y, (x + y) % 3 === 0 ? a.dark : x === 8 ? PAPIER.dark : PAPIER.light);
      }
      // the cloud: a middle and five round tufts round it, each lit at its top left and dark at its bottom right; upper
      // tufts are drawn first and lower ones over them, so a crease shows where one lies over another and the edge is
      // scalloped. In the fluff loop one or two tufts sink by half a pixel in turn
      const tuft = (tx: number, ty: number, tr: number, r: Ramp) => {
        for (let y = Math.floor(ty - tr); y <= Math.ceil(ty + tr); y++) for (let x = Math.floor(tx - tr); x <= Math.ceil(tx + tr); x++) {
          const dx = (x + 0.5 - tx) / tr, dy = (y + 0.5 - ty) / tr, d = dx * dx + dy * dy;
          if (d > 1) continue;
          const seite = dx * 0.5 + dy * 0.85;
          bild.set(x, y, d > 0.45 && seite > 0.2 ? r.dark : d > 0.3 && seite < -0.25 ? r.light : r.base);
        }
      };
      const tr = 1.55 + 0.3 * p.size, lage: [number, number][] = [];
      for (let i = 0; i < 5; i++) {
        const w = -Math.PI / 2 + (2 * Math.PI * i) / 5;
        lage.push([cx + (rx - tr) * Math.cos(w), cy + (ry - tr) * Math.sin(w)]);
      }
      tuft(cx, cy + 0.3, Math.min(rx, ry) - tr + 0.6, a);
      lage.map(([x, y], i) => [x, y + (k >= 0 && i > 0 && (i + k) % 3 === 0 ? 0.5 : 0), i] as const)
        .sort((u, v) => u[1] - v[1]).forEach(([x, y, i]) => tuft(x, y, tr, i % 2 ? a : b));
      // the bite: a round piece missing at the top right, its edge in the dark tone
      if (p.bitten) {
        const bx = cx + rx - 0.8, by = cy - ry * 0.35, br = 1.9;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const d = Math.hypot(x + 0.5 - bx, y + 0.5 - by);
          if (d <= br) bild.set(x, y, CLEAR);
          else if (d <= br + 1 && bild.alpha(x, y)) bild.set(x, y, a.dark);
        }
      }
      return bild;
    };
    // centre the still picture; every frame of the loop moves by the same amount, so the stick stays put
    const still = zeichne(-1);
    let x0 = W, x1 = 0, ya = H, yb = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (still.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); ya = Math.min(ya, y); yb = Math.max(yb, y); }
    const ox = Math.floor((W - 1 - x0 - x1) / 2), oy = Math.floor((H - 1 - ya - yb) / 2);
    return (animation: string, _d: string, frame: number) => {
      const mitte = new Pixels(W, H);
      mitte.blit(animation === "fluff" ? zeichne(frame) : still, ox, oy);
      return mitte;
    };
  },
});
