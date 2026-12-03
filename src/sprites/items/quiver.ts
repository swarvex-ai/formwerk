import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const quiver = defineSprite({
  id: "quiver", category: "items",
  title: { de: "Köcher", en: "Quiver" },
  description: {
    de: "Ein Köcher als Pixel-Symbol für Inventar, Bogenschützen und Jagd: ein aufrechter Köcher aus Leder, Korbgeflecht oder Blech mit einem Rand oben, oben schauen gefiederte Pfeile in verschiedener Höhe heraus, auf Wunsch mit Tragriemen. Im Lauf \"draw\" zieht jemand den mittleren Pfeil ein Stück heraus. 16 × 16 Pixel.",
    en: "A quiver as a pixel icon for inventories, archers and hunting: an upright quiver of leather, wicker or tin with a rim at the top, fletched arrows sticking out at different heights, a carrying strap if wanted. In the \"draw\" loop someone pulls the middle arrow a little way out. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 5, max: 8, default: 7, label: { de: "Länge", en: "Length" },
      describe: { de: "Höhe des Köchers in Pixelzeilen ohne die Pfeile: 5 ein kurzer Hüftköcher, 7 üblich, 8 ein langer Rückenköcher.", en: "Height of the quiver in pixel rows without the arrows: 5 a short hip quiver, 7 usual, 8 a long back quiver." } },
    width: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Köchers in Pixeln: 4 schlank, 5 üblich, 6 bauchig.", en: "Width of the quiver in pixels: 4 slim, 5 usual, 6 wide." } },
    arrows: { type: "integer", min: 1, max: 5, default: 4, label: { de: "Pfeile", en: "Arrows" },
      describe: { de: "Wie viele Pfeile oben herausschauen: 1 ein einzelner, 4 üblich, 5 voll; sie fächern nach oben auseinander.", en: "How many arrows stick out at the top: 1 a single one, 4 usual, 5 full; they fan out towards the top." } },
    kind: { type: "choice", options: ["leather", "wicker", "tin"], default: "leather", label: { de: "Machart", en: "Make" },
      labels: { leather: { de: "Leder", en: "leather" }, wicker: { de: "Korbgeflecht", en: "wicker" }, tin: { de: "Blech", en: "tin" } },
      describe: { de: "Woraus der Köcher ist: Leder mit einer Ziernaht in der Mitte, Korbgeflecht mit einem Muster aus Flechtstreifen, oder Blech mit zwei Reifen.", en: "What the quiver is made of: leather with a stitched band in the middle, wicker with a pattern of woven strips, or tin with two hoops." } },
    strap: { type: "boolean", default: true, label: { de: "Riemen", en: "Strap" },
      describe: { de: "An: ein Tragriemen hängt in einem Bogen an der rechten Seite. Aus: ohne Riemen.", en: "On: a carrying strap hangs in an arc on the right side. Off: no strap." } },
    colour: { type: "color", default: "#8a5a32", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Köchers: #8a5a32 braunes Leder, #c8a060 Weide, #8c949c Blech, #3a3430 schwarzes Leder.", en: "Colour of the quiver: #8a5a32 brown leather, #c8a060 willow, #8c949c tin, #3a3430 black leather." } },
    fletching: { type: "color", default: "#e04030", label: { de: "Federn", en: "Fletching" },
      describe: { de: "Farbe der Federn an den Pfeilen: #e04030 rot, #f0f0e8 weiß, #3a7a40 grün, #f0c030 gelb.", en: "Colour of the feathers on the arrows: #e04030 red, #f0f0e8 white, #3a7a40 green, #f0c030 yellow." } },
  },
  presets: {
    hunter: { label: { de: "Jägerköcher", en: "Hunter's quiver" }, values: { kind: "leather", colour: "#8a5a32", fletching: "#e04030" } },
    "hip-quiver": { label: { de: "Hüftköcher", en: "Hip quiver" }, values: { length: 5, width: 4, arrows: 3, strap: false, colour: "#3a3430", fletching: "#f0f0e8" } },
    wicker: { label: { de: "Weidenköcher", en: "Wicker quiver" }, values: { kind: "wicker", width: 6, arrows: 5, colour: "#c8a060", fletching: "#3a7a40" } },
    tin: { label: { de: "Blechköcher", en: "Tin quiver" }, values: { kind: "tin", length: 8, arrows: 5, width: 6, colour: "#8c949c", fletching: "#f0c030" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "draw", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), f = ramp(p.fletching), holz = ramp("#c89a5a"), riemen = ramp("#b07a48");
    // The body: columns x0..x1, rim row yt, bottom row 14
    const w = p.width, x0 = 7 - Math.floor((w - 1) / 2) - (p.strap ? 1 : 0), x1 = x0 + w - 1, yt = 15 - p.length, cx = (x0 + x1) / 2;
    // Arrows fan out: at the rim at most one column apart, at the top two, so the fletchings stand apart
    const n = p.arrows, unten = Math.min(1, (w - 2) / Math.max(1, n - 1));
    // Heights of the feathers above the rim: the middle arrow lowest (it is the one drawn), the others staggered
    const mitte = Math.floor((n - 1) / 2), stufe = [2, 0, 3, 1, 2];
    return (animation, _d, fr) => {
      const b = new Pixels(W, H);
      // Arrows first, so the rim covers their shafts: two rows of feathers, a light and then dark shaft
      for (let i = 0; i < n; i++) {
        const k = i - (n - 1) / 2, xr = cx + k * unten, xo = cx + k * 2;
        const hoch = Math.min(yt - 1, 3 + (i === mitte ? 0 : stufe[i % stufe.length]));
        const zug = animation === "draw" && i === mitte ? Math.min([0, 1, 2, 1][fr], yt - 1 - hoch) : 0;
        const oben = yt - hoch - zug;
        for (let y = oben; y < yt; y++) {
          const u = (yt - y) / Math.max(1, yt - oben), x = Math.round(xr + (xo - xr) * u);
          const t = y === oben ? (i % 2 ? f.base : f.light) : y === oben + 1 ? (i % 2 ? f.dark : f.base) : y === oben + 2 ? holz.base : holz.dark;
          b.set(x, y, t);
        }
      }
      // Body: light on the left, dark on the right, the bottom corners cut round
      for (let y = yt + 1; y <= 14; y++) for (let x = x0; x <= x1; x++) {
        if (y === 14 && (x === x0 || x === x1)) continue;
        let t = x === x0 ? c.light : x === x1 ? c.dark : c.base;
        if (y === 14) t = c.dark;
        if (p.kind === "wicker" && (x + y) % 2 === 0 && x !== x0 && x !== x1 && y < 14) t = c.dark;
        b.set(x, y, t);
      }
      // Rim: a darker band one pixel wider on each side
      for (let x = x0 - 1; x <= x1 + 1; x++) b.set(x, yt, x === x0 - 1 ? c.base : x === x1 + 1 ? c.deep : c.dark);
      // Make: a stitched band (leather) or two hoops (tin)
      const mid = Math.round((yt + 14) / 2);
      if (p.kind === "leather") for (let x = x0 + 1; x < x1; x++) b.set(x, mid, (x - x0) % 2 ? c.light : c.dark);
      if (p.kind === "tin") for (const y of [yt + 2, 12]) for (let x = x0; x <= x1; x++) b.set(x, y, x === x1 ? c.deep : c.light);
      // Strap: a light band from below the rim on the right, an arc out by two pixels and back near the bottom
      if (p.strap) {
        const bis = 13, len = bis - yt;
        for (let y = yt + 1; y <= bis; y++) {
          const u = (y - yt) / len, dx = Math.round(Math.sin(Math.PI * u) * 2.4) + 1;
          b.set(x1 + dx, y, dx > 2 ? riemen.base : riemen.dark);
        }
      }
      return b;
    };
  },
});
