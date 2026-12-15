import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#9aa0aa"), GLANZ = hex("#ffffff");

export const joystick = defineSprite({
  id: "joystick", category: "items",
  title: { de: "Joystick", en: "Joystick" },
  description: {
    de: "Ein Joystick als Pixel-Symbol für Spielhallen, Retro-Spiele, Menüs und Inventare: ein Steuerknüppel mit einer Kugel oben auf einem flachen Kasten oder einem runden Sockel, daneben keine, ein oder zwei Feuerknöpfe. Im Spiel-Loop kippt der Knüppel nach links und rechts, und die Knöpfe werden gedrückt. 16 × 16 Pixel.",
    en: "A joystick as a pixel icon for arcades, retro games, menus and inventories: a stick with a ball on top on a flat box or a round base, beside it no, one or two fire buttons. In the play loop the stick tilts left and right and the buttons are pressed. 16 × 16 pixels.",
  },
  params: {
    ball: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Kugel", en: "Ball" },
      describe: { de: "Durchmesser der Kugel oben auf dem Knüppel in Pixeln: 3 ein kleiner Knauf, 4 üblich, 5 eine dicke Spielhallenkugel.", en: "Diameter of the ball on top of the stick in pixels: 3 a small knob, 4 usual, 5 a fat arcade ball." } },
    stick: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Knüppel", en: "Stick" },
      describe: { de: "Wie weit der Knüppel über den Sockel ragt, in Pixeln: 2 kurz, 3 üblich, 4 ein langer Knüppel.", en: "How far the stick rises above the base, in pixels: 2 short, 3 usual, 4 a long stick." } },
    buttons: { type: "integer", min: 0, max: 2, default: 2, label: { de: "Knöpfe", en: "Buttons" },
      describe: { de: "Wie viele Feuerknöpfe rechts neben dem Knüppel sitzen: 0 keiner, 1 einer wie bei alten Heimcomputern, 2 wie an einem Spielautomaten.", en: "How many fire buttons sit to the right of the stick: 0 none, 1 one as on old home computers, 2 as on an arcade machine." } },
    base: { type: "choice", options: ["box", "round"], default: "box", label: { de: "Sockel", en: "Base" },
      labels: { box: { de: "Kasten", en: "box" }, round: { de: "rund", en: "round" } },
      describe: { de: "Worauf der Knüppel steht: ein flacher Kasten mit scharfen Kanten wie ein Stück Spielautomat oder ein runder Sockel wie ein Joystick für zu Hause.", en: "What the stick stands on: a flat box with sharp edges like a slice of an arcade machine, or a round base like a joystick for the home." } },
    colour: { type: "color", default: "#d8302c", label: { de: "Kugelfarbe", en: "Ball colour" },
      describe: { de: "Farbe der Kugel: #d8302c rot, #2c2c34 schwarz, #3a6ad8 blau, #e8c020 gelb.", en: "Colour of the ball: #d8302c red, #2c2c34 black, #3a6ad8 blue, #e8c020 yellow." } },
    case: { type: "color", default: "#34343e", label: { de: "Gehäuse", en: "Case" },
      describe: { de: "Farbe des Sockels: #34343e schwarz, #c8c0b0 beige wie alte Heimcomputer, #2a4a8a blau.", en: "Colour of the base: #34343e black, #c8c0b0 beige like old home computers, #2a4a8a blue." } },
    button: { type: "color", default: "#e8c020", label: { de: "Knopffarbe", en: "Button colour" },
      describe: { de: "Farbe der Feuerknöpfe: #e8c020 gelb, #d8302c rot, #3aa84a grün.", en: "Colour of the fire buttons: #e8c020 yellow, #d8302c red, #3aa84a green." } },
  },
  presets: {
    arcade: { label: { de: "Spielautomat", en: "Arcade" }, values: { base: "box", buttons: 2, ball: 5 } },
    "home-computer": { label: { de: "Heimcomputer", en: "Home computer" }, values: { base: "round", buttons: 1, ball: 3, stick: 4, colour: "#2c2c34", case: "#c8c0b0", button: "#d8302c" } },
    "fight-stick": { label: { de: "Kampfknüppel", en: "Fight stick" }, values: { buttons: 2, stick: 2, colour: "#3a6ad8", button: "#3aa84a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "play", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const kugel = ramp(p.colour), sockel = ramp(p.case), knopf = ramp(p.button);
    const d = p.ball, r = d / 2;
    // Rows from the top: the ball, the stick above the base, then the base: three rows of top face, two of front
    const hoch = d + p.stick + 5, oben = 1 + Math.floor((14 - hoch) / 2), t0 = oben + d + p.stick;
    // The base widens with the buttons; the stick (two columns, sx − 1 and sx) moves left to make room
    const [x0, x1, sx] = p.buttons === 2 ? [2, 14, 6] : p.buttons === 1 ? [3, 12, 6] : [4, 11, 8];
    const rund = p.base === "round";
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const kipp = animation === "play" ? [-2, 0, 2, 0][f] : 0;
      const gedrueckt = animation === "play" && (f === 1 || f === 3) ? (f === 1 ? 0 : p.buttons - 1) : -1;
      // The top face: a box gets its back edge one pixel in, a round base an oval
      for (let j = 0; j < 3; j++) {
        const ein = rund ? [2, 0, 0][j] : [1, 0, 0][j];
        for (let x = x0 + ein; x <= x1 - ein; x++) b.set(x, t0 + j, j === 0 ? sockel.light : sockel.base);
      }
      // The front, darker, its bottom row deepest; a round base curves at the corners and is lit in the middle
      for (let j = 0; j < 2; j++) {
        const ein = rund && j === 1 ? 1 : 0;
        for (let x = x0 + ein; x <= x1 - ein; x++) {
          const mitte = rund && Math.abs(x - (x0 + x1) / 2) < (x1 - x0) / 4;
          b.set(x, t0 + 3 + j, j === 1 ? sockel.deep : mitte ? sockel.base : sockel.dark);
        }
      }
      // The fire buttons: a lit cap over a dark rim; a pressed one sinks to its rim
      for (let k = 0; k < p.buttons; k++) {
        const bx = sx + 3 + 3 * k;
        if (k !== gedrueckt) { b.set(bx, t0, knopf.light); b.set(bx + 1, t0, knopf.base); }
        b.set(bx, t0 + 1, k === gedrueckt ? knopf.base : knopf.dark); b.set(bx + 1, t0 + 1, knopf.dark);
      }
      // The dust washer round the foot of the stick
      for (let x = sx - 2; x <= sx + 1; x++) b.set(x, t0 + 1, sockel.deep);
      // The stick: lit on the left, dark on the right, leaning towards the ball
      const fuss = t0 + 1, kopf = oben + d;
      for (let y = kopf; y <= fuss; y++) {
        const v = Math.round((kipp * (fuss - y)) / (fuss - oben - r));
        b.set(sx - 1 + v, y, STAHL.light); b.set(sx + v, y, y === fuss ? STAHL.deep : STAHL.dark);
      }
      // The ball, shaded from the upper left, with a glint
      const cx = sx + kipp - (d % 2) * 0.5, cy = oben + r;
      for (let y = oben; y < oben + d; y++) for (let x = Math.floor(cx - r); x < Math.ceil(cx + r); x++) {
        const dx = (x + 0.5 - cx) / r, dy = (y + 0.5 - cy) / r, q = dx * dx + dy * dy;
        if (q > 1.1) continue;
        const seite = dx * 0.6 + dy * 0.8;
        const ton: keyof Ramp = q > 0.5 && seite > 0.35 ? "deep" : seite > 0.05 ? "dark" : seite < -0.4 ? "light" : "base";
        b.set(x, y, kugel[ton]);
      }
      b.set(Math.floor(cx - r * 0.4), oben + (d > 3 ? 1 : 0), GLANZ);
      return b;
    };
  },
});
