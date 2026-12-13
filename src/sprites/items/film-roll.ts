import { hex, mixRGBA, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const filmRoll = defineSprite({
  id: "film-roll", category: "items",
  title: { de: "Filmrolle", en: "Film roll" },
  description: {
    de: "Eine Kleinbild-Filmpatrone als Pixel-Symbol für Fotos, Kameras und Erinnerungen: eine Dose mit Metallkappen und Spulenknopf, aus der ein Filmstreifen mit Perforation ragt, am Ende schräg zugeschnitten. 16 × 16 Pixel.",
    en: "A 35 mm film cartridge as a pixel icon for photos, cameras and memories: a canister with metal caps and a spool knob, with a strip of film and its sprocket holes sticking out, cut short at the end. 16 × 16 pixels.",
  },
  params: {
    height: { type: "integer", min: 8, max: 12, default: 10, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe der Patrone mit Kappen in Pixeln: 8 eine kurze Dose, 12 eine hohe.", en: "Height of the cartridge with its caps in pixels: 8 a short canister, 12 a tall one." } },
    width: { type: "integer", min: 5, max: 7, default: 6, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Patrone in Pixeln: 5 schmal, 7 dick.", en: "Width of the cartridge in pixels: 5 slim, 7 thick." } },
    length: { type: "integer", min: 0, max: 7, default: 6, label: { de: "Filmlänge", en: "Film length" },
      describe: { de: "Wie weit der Filmstreifen rechts herausragt, in Pixeln: 0 ganz zurückgespult, 7 ein langes Stück.", en: "How far the strip of film sticks out on the right, in pixels: 0 fully rewound, 7 a long piece." } },
    leader: { type: "boolean", default: true, label: { de: "Anschnitt", en: "Leader" },
      describe: { de: "Das Ende des Streifens ist oben weggeschnitten wie beim neuen Film; aus ist es gerade abgeschnitten.", en: "The end of the strip is cut away at the top like on a new film; off, it is cut straight." } },
    knob: { type: "boolean", default: true, label: { de: "Knopf", en: "Knob" },
      describe: { de: "Der Knopf der Spule oben auf der Patrone.", en: "The spool's knob on top of the cartridge." } },
    label: { type: "choice", options: ["band", "stripes", "plain"], default: "band", label: { de: "Etikett", en: "Label" },
      labels: { band: { de: "Band", en: "band" }, stripes: { de: "Streifen", en: "stripes" }, plain: { de: "schlicht", en: "plain" } },
      describe: { de: "Aufdruck auf der Dose: ein breites farbiges Band, zwei schmale Streifen oder nichts.", en: "Print on the canister: a wide coloured band, two thin stripes or nothing." } },
    body: { type: "color", default: "#f2c230", label: { de: "Dose", en: "Canister" },
      describe: { de: "Farbe der Dose: #f2c230 gelb, #2a2a30 schwarz, #3a7bd5 blau.", en: "Colour of the canister: #f2c230 yellow, #2a2a30 black, #3a7bd5 blue." } },
    print: { type: "color", default: "#d8262c", label: { de: "Aufdruck", en: "Print" },
      describe: { de: "Farbe von Band und Streifen: #d8262c rot, #e8e8e8 weiß, #1f8a4c grün.", en: "Colour of the band and stripes: #d8262c red, #e8e8e8 white, #1f8a4c green." } },
    film: { type: "color", default: "#8a4a1c", label: { de: "Film", en: "Film" },
      describe: { de: "Farbe des Filmstreifens: #8a4a1c bernsteinbraun wie ein Farbnegativ, #3a3a3e grau wie Schwarzweißfilm.", en: "Colour of the strip: #8a4a1c amber like a colour negative, #3a3a3e grey like black-and-white film." } },
  },
  presets: {
    "black-white": { label: { de: "Schwarzweiß", en: "Black and white" }, values: { label: "stripes", body: "#2a2a30", print: "#e8e8e8", film: "#3a3a3e" } },
    rewound: { label: { de: "Zurückgespult", en: "Rewound" }, values: { height: 11, width: 7, length: 0, print: "#1f8a4c" } },
    "slide-film": { label: { de: "Diafilm", en: "Slide film" }, values: { height: 9, length: 7, leader: false, body: "#3a7bd5", print: "#e8e8e8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const d = ramp(p.body), e = ramp(p.print), f = ramp(p.film), k = ramp("#a4aab4");
    const weiss = hex("#fffbea"), glanz = mixRGBA(d.light, weiss, 0.5), loch = hex("#f4ecd8");
    const cw = p.width, h = p.height, len = p.length;
    const zeilen = (p.knob ? 1 : 0) + h;
    const x0 = Math.floor((W - (cw + len)) / 2), x1 = x0 + cw - 1;
    const top = Math.floor((H - zeilen) / 2) + (p.knob ? 1 : 0), bot = top + h - 1;
    // a column of the canister shaded like a cylinder lit from the left
    const schatten = (r: ReturnType<typeof ramp>, x: number) => {
      const u = (x - (x0 + x1) / 2) / (cw / 2);
      return x === x1 ? r.deep : u < -0.45 ? r.light : u < 0.3 ? r.base : r.dark;
    };
    // the print: a band of two or three rows in the middle, or two single rows
    const mitte = Math.floor((top + bot) / 2);
    const aufdruck = (y: number) => p.label === "band" ? (y >= mitte - (h >= 11 ? 1 : 0) && y <= mitte + 1)
      : p.label === "stripes" ? (y === top + 2 || y === bot - 2) : false;
    // the strip leaves through the lip on the right, between the caps
    const s0 = top + 1, s1 = bot - 1, fh = s1 - s0 + 1;
    return (animation, _d, fr) => {
      const b = new Pixels(W, H);
      for (let x = x0; x <= x1; x++) {
        b.set(x, top, x === x0 ? k.light : x === x1 ? k.dark : k.base);
        b.set(x, bot, x === x1 ? k.deep : k.dark);
        for (let y = top + 1; y < bot; y++) b.set(x, y, schatten(aufdruck(y) ? e : d, x));
      }
      if (p.knob) {
        const n = cw % 2 ? 3 : 2, kx = x0 + Math.floor((cw - n) / 2);
        for (let x = kx; x < kx + n; x++) b.set(x, top - 1, x === kx ? k.light : k.dark);
      }
      // the strip: an edge, a row of sprocket holes and the frames between them; the leader cut to its lower half
      const cut = p.leader && len >= 3 ? Math.floor(len / 2) : 0;
      for (let i = 0; i < len; i++) {
        const x = x1 + 1 + i, y0 = i >= len - cut ? s0 + Math.floor(fh / 2) : s0;
        for (let y = y0; y <= s1; y++) {
          let c = y === y0 ? f.light : y === s1 ? f.dark : f.base;
          if ((y === s0 + 1 || y === s1 - 1) && y !== y0) c = i % 2 === 1 ? loch : y === s1 - 1 ? f.base : f.light;
          else if (y > s0 + 1 && y < s1 - 1 && y !== y0 && i % 4 === 3) c = f.dark;
          b.set(x, y, c);
        }
      }
      if (len > 0) for (let y = s0; y <= s1; y++) b.set(x1, y, d.deep);
      // glint on the canister's upper left, twinkling in the shine frames
      const g = animation === "shine" ? [0, 1, 2, 1][fr] : 0;
      const gx = x0 + 1, gy = top + 2;
      if (g >= 1) b.set(gx, gy, weiss);
      if (g >= 2) { b.set(gx - 1, gy, glanz); b.set(gx, gy - 1, glanz); b.set(gx + 1, gy, glanz); b.set(gx, gy + 1, glanz); }
      return b;
    };
  },
});
