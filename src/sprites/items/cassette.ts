import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const FENSTER = hex("#24201e"), NABE = hex("#f4f0e8"), SCHRAUBE = hex("#a8acb4");

export const cassette = defineSprite({
  id: "cassette", category: "items",
  title: { de: "Kassette", en: "Cassette" },
  description: {
    de: "Eine Musikkassette als Pixel-Symbol für Inventare, Tonstudios, Kinderzimmer der Achtziger und Musik-Apps: ein flaches Gehäuse mit Etikett, einem Sichtfenster mit zwei Spulen und dem Bandwickel darauf, unten die Öffnung für den Tonkopf. Im Lauf \"play\" drehen sich die Spulen. 16 × 16 Pixel.",
    en: "A tape cassette as a pixel icon for inventories, recording studios, eighties bedrooms and music apps: a flat shell with a label, a window with two reels and the wound tape on them, and the opening for the tape head at the bottom. In the \"play\" loop the reels turn. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 12, max: 14, default: 14, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Gehäuses in Pixeln: 12 eine kleine Kassette, 14 üblich und so breit wie das Bild.", en: "Width of the shell in pixels: 12 a small cassette, 14 usual and as wide as the frame." } },
    height: { type: "integer", min: 8, max: 10, default: 9, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Gehäuses in Pixeln: 8 flach, 9 üblich, 10 hoch mit breitem Etikett.", en: "Height of the shell in pixels: 8 flat, 9 usual, 10 tall with a wide label." } },
    wound: { type: "number", min: 0, max: 1, step: 0.25, default: 0.5, label: { de: "Abgespielt", en: "Played" },
      describe: { de: "Wie viel Band schon auf der rechten Spule liegt: 0 zurückgespult (alles links), 0,5 halb abgespielt, 1 zu Ende gespielt (alles rechts).", en: "How much tape is already on the right reel: 0 rewound (all on the left), 0.5 played halfway, 1 played to the end (all on the right)." } },
    label: { type: "choice", options: ["lines", "stripe", "plain"], default: "lines", label: { de: "Etikett", en: "Label" },
      labels: { lines: { de: "beschriftet", en: "written on" }, stripe: { de: "Streifen", en: "stripe" }, plain: { de: "leer", en: "plain" } },
      describe: { de: "Was auf dem Etikett steht: eine Zeile Handschrift über dem Fenster, ein farbiger Streifen unter dem Fenster wie bei gekauften Kassetten, oder nichts.", en: "What is on the label: a line of handwriting above the window, a coloured stripe under the window as on bought tapes, or nothing." } },
    shell: { type: "color", default: "#34343a", label: { de: "Gehäuse", en: "Shell" },
      describe: { de: "Farbe des Gehäuses: #34343a schwarz, #d8d4cc weiß, #6a8ab8 durchsichtig blau wirkend.", en: "Colour of the shell: #34343a black, #d8d4cc white, #6a8ab8 a see-through blue look." } },
    paper: { type: "color", default: "#eee4c8", label: { de: "Etikett", en: "Label" },
      describe: { de: "Farbe des Etiketts: #eee4c8 cremeweiß, #f0c040 gelb, #e86a4a orange.", en: "Colour of the label: #eee4c8 cream, #f0c040 yellow, #e86a4a orange." } },
    ink: { type: "color", default: "#2a5ac8", label: { de: "Schrift", en: "Ink" },
      describe: { de: "Farbe der Handschrift oder des Streifens: #2a5ac8 blauer Kuli, #c82a3a rot, #20242a schwarzer Filzstift.", en: "Colour of the handwriting or the stripe: #2a5ac8 blue ballpoint, #c82a3a red, #20242a black marker." } },
  },
  presets: {
    mixtape: { label: { de: "Mixtape", en: "Mixtape" }, values: { label: "lines", ink: "#c82a3a" } },
    retro: { label: { de: "Retro", en: "Retro" }, values: { label: "stripe", shell: "#d8d4cc", paper: "#f0c040", ink: "#e86a4a", wound: 0 } },
    blank: { label: { de: "Leerkassette", en: "Blank tape" }, values: { label: "plain", height: 8, shell: "#6a8ab8", wound: 0 } },
    pocket: { label: { de: "Diktiergerät", en: "Dictation" }, values: { width: 12, height: 8, wound: 1, ink: "#20242a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "play", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const gehaeuse = ramp(p.shell), etikett = ramp(p.paper), tinte = ramp(p.ink), band = ramp("#5a3a26");
    const B = p.width, Hh = p.height;
    const links = Math.floor((W - B) / 2), rechts = links + B - 1, oben = Math.floor((H - Hh) / 2), unten = oben + Hh - 1;
    // Rows from the top: the shell's edge, the label down to two rows above the bottom, then the head opening and the bottom edge
    const lo = oben + 1, lu = unten - 3;
    // The window: three rows in the lower label (above its dark bottom row or the stripe), two pixels in from the shell
    const fu = lu - (p.label === "stripe" || Hh >= 9 ? 1 : 0), fo = fu - 2, fm = fu - 1;
    const fl = links + 2, fr = rechts - 2;
    // The reels: two hubs with a gap of at least two pixels between their tape packs
    const nl = fl + 1 + (fr - fl >= 9 ? 1 : 0), nr = fr - 1 - (fr - fl >= 9 ? 1 : 0);
    // How much tape each reel holds: 0 a bare hub, 1 a full pack around it, 2 a pack that reaches out a pixel more
    const packL = Math.round((1 - p.wound) * 2), packR = Math.round(p.wound * 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // The shell with cut corners, light along the top and left, dark along the bottom and right
      for (let y = oben; y <= unten; y++) for (let x = links; x <= rechts; x++) {
        if ((y === oben || y === unten) && (x === links || x === rechts)) continue;
        b.set(x, y, y === unten || x === rechts ? gehaeuse.deep : y === oben || x === links ? gehaeuse.light : gehaeuse.base);
      }
      // The label: paper inside the shell's edge, dark along its bottom
      for (let y = lo; y <= lu; y++) for (let x = links + 1; x <= rechts - 1; x++) b.set(x, y, y === lu ? etikett.dark : etikett.base);
      if (p.label === "lines") {
        // A line of handwriting above the window: dashes with gaps like words
        for (let x = links + 2; x <= rechts - 2; x++) if ((x - links) % 4 !== 1) b.set(x, lo, tinte.base);
      }
      if (p.label === "stripe") for (let x = links + 1; x <= rechts - 1; x++) b.set(x, lu, tinte.base);
      // The window: smoky dark
      for (let y = fo; y <= fu; y++) for (let x = fl; x <= fr; x++) b.set(x, y, FENSTER);
      // The tape packs in brown: a cross round a bare hub, a square round a full one, and a pixel further out each side
      // in the middle row round a fuller one
      const [tx, ty] = [[0, -1], [1, 0], [0, 1], [-1, 0]][animation === "play" ? f : 0];
      for (const [n, pack] of [[nl, packL], [nr, packR]]) {
        for (let dy = -1; dy <= 1; dy++) for (let dx = -2; dx <= 2; dx++) {
          const r = Math.abs(dx) + Math.abs(dy);
          const da = Math.abs(dx) <= 1 && (r <= 1 || pack >= 1) || (pack === 2 && dy === 0);
          if (da && n + dx >= fl && n + dx <= fr) b.set(n + dx, fm + dy, r === 0 ? NABE : Math.abs(dx) === 2 || r === 2 ? band.dark : band.base);
        }
        // One tooth of the hub in grey, a quarter turn further each frame while playing
        b.set(n + tx, fm + ty, SCHRAUBE);
      }
      // Below the label: the head opening, a trapezoid of darker shell with the holes for the capstans and the screw in the middle
      const ko = unten - 2, ku = unten - 1;
      for (let x = links + 3; x <= rechts - 3; x++) b.set(x, ku, gehaeuse.dark);
      for (let x = links + 2; x <= rechts - 2; x++) b.set(x, ko, x === links + 2 || x === rechts - 2 ? gehaeuse.base : gehaeuse.dark);
      b.set(links + 4, ku, FENSTER); b.set(rechts - 4, ku, FENSTER);
      b.set(Math.floor((links + rechts) / 2), ko, SCHRAUBE);
      return b;
    };
  },
});
