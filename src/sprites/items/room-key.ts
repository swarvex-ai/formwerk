import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const SCHILD = ramp("#efe6cf"), TINTE = hex("#2a2630"), WEISS = hex("#ffffff");

export const roomKey = defineSprite({
  id: "room-key", category: "items",
  title: { de: "Zimmerschlüssel", en: "Room key" },
  description: {
    de: "Ein Hotelschlüssel als Pixel-Symbol für Hotels, Pensionen, Rätsel und Inventare: ein Schlüssel quer oben mit Zähnen nach oben, an seiner Reide hängt ein großer Anhänger, birnenförmig, länglich oder als Raute, mit einem Schild mit Zimmernummer oder ohne. Im Lauf \"shine\" wandert ein Glanz über den Anhänger. 16 × 16 Pixel.",
    en: "A hotel room key as a pixel icon for hotels, guest houses, puzzles and inventories: a key lying across the top with its teeth up and a large fob hanging from its bow, pear-shaped, oblong or a diamond, with a room number plate or none. In the \"shine\" loop a glint runs over the fob. 16 × 16 pixels.",
  },
  params: {
    fob: { type: "choice", options: ["pear", "oblong", "diamond"], default: "pear", label: { de: "Anhänger", en: "Fob" },
      labels: { pear: { de: "Birne", en: "pear" }, oblong: { de: "länglich", en: "oblong" }, diamond: { de: "Raute", en: "diamond" } },
      describe: { de: "Form des Anhängers: eine schwere Birne aus Messing wie im alten Grandhotel, ein längliches Schild mit runden Enden, oder eine Raute aus Kunststoff wie im Motel.", en: "Shape of the fob: a heavy brass pear as in an old grand hotel, an oblong tag with round ends, or a plastic diamond as in a motel." } },
    length: { type: "integer", min: 6, max: 9, default: 8, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge des Anhängers in Pixeln: 6 kurz, 8 üblich, 9 so lang, dass niemand den Schlüssel einsteckt.", en: "Length of the fob in pixels: 6 short, 8 usual, 9 so long that nobody pockets the key." } },
    width: { type: "integer", min: 2, max: 3, default: 3, label: { de: "Breite", en: "Width" },
      describe: { de: "Halbe Breite des Anhängers an der breitesten Stelle in Pixeln: 2 schmal, 3 breit.", en: "Half the width of the fob at its widest in pixels: 2 slim, 3 broad." } },
    teeth: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Zähne", en: "Teeth" },
      describe: { de: "Zähne am Bart des Schlüssels: 1 schlicht, 3 aufwendig.", en: "Teeth on the bit of the key: 1 simple, 3 elaborate." } },
    number: { type: "boolean", default: true, label: { de: "Nummer", en: "Number" },
      describe: { de: "An: ein helles Schild mit der Zimmernummer auf dem Anhänger. Aus: ein glatter Anhänger.", en: "On: a light plate with the room number on the fob. Off: a plain fob." } },
    colour: { type: "color", default: "#d4a93c", label: { de: "Anhänger", en: "Fob colour" },
      describe: { de: "Farbe des Anhängers: #d4a93c Messing, #8a3a2a dunkles Holz, #2f6fb0 blauer Kunststoff, #c8282e roter Kunststoff.", en: "Colour of the fob: #d4a93c brass, #8a3a2a dark wood, #2f6fb0 blue plastic, #c8282e red plastic." } },
    metal: { type: "color", default: "#9aa3ad", label: { de: "Metall", en: "Metal" },
      describe: { de: "Farbe des Schlüssels: #9aa3ad Eisen, #d4a93c Messing.", en: "Colour of the key: #9aa3ad iron, #d4a93c brass." } },
  },
  presets: {
    "grand-hotel": { label: { de: "Grandhotel", en: "Grand hotel" }, values: { fob: "pear", length: 9, colour: "#d4a93c", metal: "#d4a93c" } },
    motel: { label: { de: "Motel", en: "Motel" }, values: { fob: "diamond", length: 8, colour: "#2f6fb0", teeth: 3 } },
    inn: { label: { de: "Gasthaus", en: "Inn" }, values: { fob: "oblong", length: 6, width: 2, number: false, colour: "#8a3a2a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const anh = ramp(p.colour), m = ramp(p.metal), N = p.length, HW = p.width;
    // halbe Breite des Anhängers in Zeile i (0 oben am Loch) als Pixel links und rechts der Mitte
    const halb = (i: number) => {
      if (p.fob === "diamond") return Math.max(0, Math.round(HW * (1 - Math.abs(2 * i / (N - 1) - 1))));
      if (p.fob === "oblong") return i === 0 || i === N - 1 ? HW - 1 : HW;
      // die Birne: oben schmal, unten rund und voll
      if (i >= N - 1) return HW - 1;
      return Math.min(HW, Math.round(1 + (HW - 0.5) * i / (N * 0.55)));
    };
    const zeichne = (b: Pixels, ox: number, oy: number, glanz: number) => {
      // der Schlüssel liegt oben quer: rechts die Reide mit Loch, nach links der Schaft, die Zähne nach oben
      const bx = ox + 9, by = oy + 1;
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
        if ((i === 0 || i === 3) && (j === 0 || j === 3)) continue;
        if (i > 0 && i < 3 && j > 0 && j < 3) continue;
        b.set(bx - 1 + i, by + j, i === 3 || j === 3 ? m.dark : i === 0 || j === 0 ? m.light : m.base);
      }
      b.rect(bx - 8, by + 1, 7, 1, m.light);
      b.rect(bx - 8, by + 2, 7, 1, m.dark);
      for (let k = 0; k < p.teeth; k++) b.rect(bx - 8 + 2 * k, by + (k % 2 ? 0 : -1), 1, k % 2 ? 1 : 2, m.base);
      // der Anhänger hängt unter der Reide, die Mitte in Spalte cx, oben das Loch
      const cx = bx, top = by + 4;
      for (let i = 0; i < N; i++) {
        const h = halb(i);
        for (let x = cx - h; x <= cx + h; x++) {
          const linkerRand = x === cx - h, rechterRand = x === cx + h, unten = i === N - 1 || halb(i + 1) < Math.abs(x - cx);
          b.set(x, top + i, rechterRand || unten ? anh.dark : linkerRand ? anh.light : anh.base);
        }
      }
      b.set(cx, top + 1, anh.deep);
      // das Nummernschild: ein helles Feld mit der Nummer als dunkler Strich
      if (p.number) {
        const mitte = top + Math.round((N - 1) * (p.fob === "pear" ? 0.62 : 0.55)), sh = Math.min(halb(mitte - top - 1), halb(mitte - top + 1)) - 1;
        if (sh >= 1) {
          b.rect(cx - sh, mitte - 1, 2 * sh + 1, 3, SCHILD.base);
          b.rect(cx - sh + 1, mitte, Math.max(1, 2 * sh - 1), 1, TINTE);
        }
      }
      // ein Glanz, der am linken Rand des Anhängers hinunterläuft
      if (glanz >= 0) {
        const i = 2 + Math.round((N - 4) * glanz / 3), h = halb(i);
        b.set(cx - h + 1, top + i, WEISS);
      }
    };
    // den ruhenden Schlüssel samt Anhänger im Rahmen mittig setzen
    const probe = new Pixels(48, 48);
    zeichne(probe, 16, 16, -1);
    let x0 = 48, x1 = 0, y0 = 48, y1 = 0;
    for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) if (probe.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const ox = 16 - x0 + Math.floor((W - (x1 - x0 + 1)) / 2), oy = 16 - y0 + Math.floor((H - (y1 - y0 + 1)) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      zeichne(b, ox, oy, animation === "shine" ? f : -1);
      return b;
    };
  },
});
