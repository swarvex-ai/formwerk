import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLANZ = hex("#ffffff"), STRICH = hex("#1c1c24"), LOGO = hex("#c8323a"), GRAS = ramp("#4a9a3a");

// Grass blades in front of the ball, one row per string from row 11 down: '#' blade, '.' free
const GRASHALME = ["..#....#...#..#.", ".###.#####.###..", "################", ".###############"];

export const golfBall = defineSprite({
  id: "golf-ball", category: "items",
  title: { de: "Golfball", en: "Golf ball" },
  description: {
    de: "Ein Golfball als Pixel-Symbol für Inventare, Minigolf, Sportspiele und Freizeitparks: ein glänzender Ball mit Dellen, frei, auf einem Tee oder im Gras, wahlweise mit einer Ziellinie oder einem Aufdruck. Im Rollen-Loop dreht er sich mit Dellen und Aufdruck. 16 × 16 Pixel.",
    en: "A golf ball as a pixel icon for inventories, mini golf, sports games and amusement parks: a glossy dimpled ball, on its own, on a tee or in the grass, if wanted with an aiming line or a logo. In the roll loop it turns with its dimples and print. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 7, max: 12, default: 10, label: { de: "Größe", en: "Size" },
      describe: { de: "Durchmesser des Balls in Pixeln: 7 ein kleiner Ball neben anderen Dingen, 10 üblich, 12 füllt das Bild; auf dem Tee höchstens 9, im Gras höchstens 11.", en: "Diameter of the ball in pixels: 7 a small ball beside other things, 10 usual, 12 fills the picture; on the tee at most 9, in the grass at most 11." } },
    stand: { type: "choice", options: ["none", "tee", "grass"], default: "none", label: { de: "Unterlage", en: "Stand" },
      labels: { none: { de: "keine", en: "none" }, tee: { de: "Tee", en: "tee" }, grass: { de: "Gras", en: "grass" } },
      describe: { de: "Der Ball allein, auf einem Tee (einem Stift mit Mulde, in den Boden gesteckt) wie beim Abschlag, oder halb im Gras liegend wie auf dem Fairway.", en: "The ball on its own, on a tee (a peg with a cup, pushed into the ground) as at the tee shot, or half sunk in the grass as on the fairway." } },
    mark: { type: "choice", options: ["none", "line", "logo"], default: "none", label: { de: "Aufdruck", en: "Mark" },
      labels: { none: { de: "keiner", en: "none" }, line: { de: "Ziellinie", en: "aiming line" }, logo: { de: "Logo", en: "logo" } },
      describe: { de: "Ohne Aufdruck, mit einer schwarzen Linie quer über den Ball, mit der Spieler beim Putten zielen, oder mit einem kleinen roten Herstellerlogo.", en: "Without a print, with a black line across the ball that players aim with when putting, or with a small red maker's logo." } },
    colour: { type: "color", default: "#f2f0ea", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Balls: #f2f0ea weiß, #e8e040 neongelb, #f08ab8 rosa, #f0903a orange für Schnee und Laub.", en: "Colour of the ball: #f2f0ea white, #e8e040 neon yellow, #f08ab8 pink, #f0903a orange for snow and leaves." } },
    tee: { type: "color", default: "#d89a4a", label: { de: "Teefarbe", en: "Tee colour" },
      describe: { de: "Farbe des Tees: #d89a4a Holz, #e8d040 gelber Kunststoff, #3a8ad8 blauer Kunststoff.", en: "Colour of the tee: #d89a4a wood, #e8d040 yellow plastic, #3a8ad8 blue plastic." } },
  },
  presets: {
    "tee-shot": { label: { de: "Abschlag", en: "Tee shot" }, values: { stand: "tee", size: 9 } },
    fairway: { label: { de: "Fairway", en: "Fairway" }, values: { stand: "grass", size: 10 } },
    putting: { label: { de: "Putten", en: "Putting" }, values: { mark: "line", size: 11 } },
    "mini-golf": { label: { de: "Minigolf", en: "Mini golf" }, values: { colour: "#e8e040", mark: "logo", size: 9 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "roll", frames: 4, fps: 10, loop: true }],
  grounded: false,
  build(p) {
    const k = ramp(p.colour), t = ramp(p.tee);
    const d = p.stand === "tee" ? Math.min(9, p.size) : p.stand === "grass" ? Math.min(11, p.size) : p.size, r = d / 2;
    const x0 = Math.floor((16 - d) / 2);
    // On the tee the ball rests on the cup, the peg reaches row 14; in the grass its lowest rows sink behind the blades
    const y0 = p.stand === "tee" ? 14 - 4 - d : p.stand === "grass" ? 13 - d : Math.floor((16 - d) / 2);
    const cx = x0 + r, cy = y0 + r;
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const q = animation === "roll" ? f : 0;
      // Pixel (i, j) of the ball back into the ball's own grid, turned q quarter turns clockwise on screen
      const eigen = (i: number, j: number): [number, number] => q === 0 ? [i, j] : q === 1 ? [j, d - 1 - i] : q === 2 ? [d - 1 - i, d - 1 - j] : [d - 1 - j, i];
      const m = Math.floor((d - 1) / 2);
      for (let y = y0; y < y0 + d; y++) for (let x = x0; x < x0 + d; x++) {
        const dx = (x + 0.5 - cx) / r, dy = (y + 0.5 - cy) / r, q2 = dx * dx + dy * dy;
        if (q2 > 1.02) continue;
        const seite = dx * 0.6 + dy * 0.8;
        const ton: keyof Ramp = q2 > 0.62 && seite > 0.3 ? "deep" : q2 > 0.45 && seite > 0.05 ? "dark" : seite < -0.5 && q2 > 0.15 ? "light" : "base";
        const [u, v] = eigen(x - x0, y - y0);
        // Dimples in staggered rows, one shade darker, away from the rim and the shadow
        const delle = v % 2 === 1 && (u + (v >> 1)) % 2 === 0 && q2 < 0.7 && ton !== "deep";
        let c = delle ? (ton === "light" ? k.base : k.dark) : k[ton];
        if (p.mark === "line" && v === m && q2 < 0.8) c = STRICH;
        if (p.mark === "logo" && v >= m - 1 && v <= m && u >= m - 1 && u <= m + 1 && q2 < 0.6) c = LOGO;
        b.set(x, y, c);
      }
      if (p.stand === "tee") {
        // Cup under the ball, then the peg, its left edge lit
        const breite = d % 2 === 1 ? [5, 3, 1, 1] : [4, 2, 2, 2];
        breite.forEach((w, j) => {
          const sx = Math.round(cx - w / 2);
          for (let i = 0; i < w; i++) b.set(sx + i, y0 + d + j, i === 0 && w > 1 ? t.light : i === w - 1 && w > 2 ? t.dark : t.base);
        });
      }
      if (p.stand === "grass") GRASHALME.forEach((zeile, j) => [...zeile].forEach((c, i) => {
        if (c === "#" && i >= 1 && i <= 14) b.set(i, 11 + j, j === 0 ? GRAS.light : (i + j) % 3 === 0 ? GRAS.dark : GRAS.base);
      }));
      // The glint on the upper left
      b.set(Math.floor(cx - r * 0.45), Math.floor(cy - r * 0.5), GLANZ);
      return b;
    };
  },
});
