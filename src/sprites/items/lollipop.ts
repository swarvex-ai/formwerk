import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAB = ramp("#f2ede2"), FUNKE = hex("#fffdf6");

export const lollipop = defineSprite({
  id: "lollipop", category: "items",
  title: { de: "Lutscher", en: "Lollipop" },
  description: {
    de: "Ein Lutscher als Pixel-Symbol für Süßwarenläden, Jahrmärkte, Belohnungen und Inventare: eine runde Zuckerscheibe mit Spirale, Ringen oder in einer Farbe auf einem weißen Stiel, aufrecht oder schräg, auf Wunsch mit einer Schleife. Im Lauf \"shine\" wandert ein Glanzpunkt über die Scheibe. 16 × 16 Pixel.",
    en: "A lollipop as a pixel icon for sweet shops, fairs, rewards and inventories: a round disc of hard candy with a swirl, rings or in one colour on a white stick, upright or tilted, optionally with a bow. In the \"shine\" loop a glint moves across the disc. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 1, max: 3, default: 3, label: { de: "Größe", en: "Size" },
      describe: { de: "Größe der Scheibe: 1 ein kleiner Lutscher für Kinder, 2 mittel, 3 ein großer Lutscher, wie man ihn auf dem Jahrmarkt kauft.", en: "Size of the disc: 1 a small lollipop for children, 2 medium, 3 a big lollipop as sold at the fair." } },
    pattern: { type: "choice", options: ["swirl", "rings", "plain"], default: "swirl", label: { de: "Muster", en: "Pattern" },
      labels: { swirl: { de: "Spirale", en: "swirl" }, rings: { de: "Ringe", en: "rings" }, plain: { de: "einfarbig", en: "plain" } },
      describe: { de: "Muster der Scheibe: eine Spirale aus zwei Farben, Ringe um die Mitte oder eine Farbe mit hellem Glanz.", en: "Pattern of the disc: a swirl of two colours, rings round the centre, or one colour with a light shine." } },
    hold: { type: "choice", options: ["upright", "tilted"], default: "tilted", label: { de: "Haltung", en: "Hold" },
      labels: { upright: { de: "aufrecht", en: "upright" }, tilted: { de: "schräg", en: "tilted" } },
      describe: { de: "Wie der Lutscher steht: aufrecht mit dem Stiel nach unten, oder schräg mit der Scheibe oben rechts und dem Stiel nach links unten.", en: "How the lollipop stands: upright with the stick pointing down, or tilted with the disc at the top right and the stick towards the bottom left." } },
    bow: { type: "boolean", default: false, label: { de: "Schleife", en: "Bow" },
      describe: { de: "An: eine kleine Schleife um den Stiel direkt unter der Scheibe, wie bei einem Geschenk.", en: "On: a small bow round the stick just under the disc, as on a present." } },
    colour: { type: "color", default: "#e8404a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Hauptfarbe der Scheibe: #e8404a erdbeerrot, #48a8e8 himmelblau, #f0a020 orange.", en: "Main colour of the disc: #e8404a strawberry red, #48a8e8 sky blue, #f0a020 orange." } },
    second: { type: "color", default: "#f6f0e6", label: { de: "Zweite Farbe", en: "Second colour" },
      describe: { de: "Farbe der Spirale oder der Ringe: #f6f0e6 weiß, #f8e050 zitronengelb, #78c850 apfelgrün.", en: "Colour of the swirl or the rings: #f6f0e6 white, #f8e050 lemon yellow, #78c850 apple green." } },
    ribbon: { type: "color", default: "#48a8e8", label: { de: "Schleifenfarbe", en: "Ribbon colour" },
      describe: { de: "Farbe der Schleife: #48a8e8 blau, #e8404a rot, #b070d8 lila.", en: "Colour of the bow: #48a8e8 blue, #e8404a red, #b070d8 purple." } },
  },
  presets: {
    fair: { label: { de: "Jahrmarkt", en: "Fair" }, values: { size: 3, pattern: "swirl", bow: true } },
    "rainbow-rings": { label: { de: "Ringellutscher", en: "Ring lollipop" }, values: { pattern: "rings", hold: "upright", colour: "#48a8e8", second: "#f8e050" } },
    "cherry-drop": { label: { de: "Kirschlutscher", en: "Cherry drop" }, values: { size: 1, pattern: "plain", hold: "upright", colour: "#c02838" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const a = ramp(p.colour), b = ramp(p.second), band = ramp(p.ribbon), schraeg = p.hold === "tilted";
    // radius of the disc; upright it leaves at least three rows for the stick below (five with the bow)
    const R = schraeg ? 2.75 + p.size * 0.7 : Math.min(3.25 + p.size * 0.75, p.bow ? 4.75 : 5.5);
    // centre of the disc: top right when tilted, top middle when upright
    const cx = schraeg ? 15 - R : 7.5, cy = 1 + R;
    // k is the frame of the shine loop, −1 the still picture
    return (_animation: string, _d: string, frame: number) => {
      const k = _animation === "shine" ? frame : -1;
      const bild = new Pixels(W, H);
      // the stick: one pixel wide, from inside the disc to the bottom (upright) or along the diagonal to the bottom left
      if (schraeg) {
        for (let x = 1; x < cx; x++) { const y = Math.round(cx + cy - 1 - x); if (y <= 14) bild.set(x, y, x === 1 ? STAB.dark : STAB.base); }
      } else {
        for (let y = Math.floor(cy); y <= 14; y++) bild.set(7, y, y === 14 ? STAB.dark : STAB.base);
      }
      // the disc: a deep rim at the bottom right, a light rim at the top left, and the pattern inside
      for (let y = 1; y < 15; y++) for (let x = 1; x < 15; x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy);
        if (r > R) continue;
        const seite = (dx * 0.6 + dy * 0.8) / R;
        let s = 0;
        if (p.pattern === "swirl") s = r < 1 ? 0 : Math.floor(2 * (Math.atan2(dy, dx) / (2 * Math.PI) + 0.25 + r / (0.75 * R + 0.6)) + 8) % 2;
        else if (p.pattern === "rings") s = Math.floor(r / (R / 3)) % 2;
        const t = s ? b : a;
        bild.set(x, y, r > R - 1 && seite > 0.25 ? t.dark : r > R - 1 && seite < -0.45 ? t.light : t.base);
      }
      // the shine: a light glint on the upper left of the disc; in the loop it moves along the rim
      const w = -2.4 + (k < 0 ? 0 : (k - 1.5) * 0.35), gr = R - 1.6;
      bild.set(Math.floor(cx + gr * Math.cos(w)), Math.floor(cy + gr * Math.sin(w)), FUNKE);
      // the bow: a knot on the stick under the disc and a loop to each side
      if (p.bow) {
        // the knot one stick pixel below the disc; upright under the centre, tilted on the stick halfway down
        const kx = schraeg ? Math.round((1 + cx - R * 0.71) / 2) : 7, ky = schraeg ? Math.round(cx + cy - 1 - kx) : Math.ceil(cy + R) + 2;
        ["LL...BB", ".LLKBB.", "..L.B.."].forEach((zeile, j) => [...zeile].forEach((c, i) => {
          if (c !== ".") bild.set(kx - 3 + i, ky - 1 + j, c === "K" ? band.dark : c === "L" ? band.light : band.base);
        }));
      }
      return bild;
    };
  },
});
