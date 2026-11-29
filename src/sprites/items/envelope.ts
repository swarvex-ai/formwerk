import { hex, Pixels, ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const envelope = defineSprite({
  id: "envelope", category: "items",
  title: { de: "Umschlag", en: "Envelope" },
  description: {
    de: "Ein verschlossener Umschlag von hinten als Pixel-Symbol für Post, Nachrichten, Quests und Inventare: das Papier mit der dreieckigen Klappe, die beiden Falten der unteren Klappe und ein Wachssiegel auf der Klappenspitze; in der offenen Animation faltet sich die Klappe hoch und ein Brief steigt heraus. 16 × 16 Pixel.",
    en: "A sealed envelope from the back as a pixel symbol for mail, messages, quests and inventories: the paper with its triangular flap, the two folds of the bottom flap and a wax seal on the flap's tip; in the open animation the flap folds up and a letter rises out. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 10, max: 14, default: 12, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Umschlags in Pixeln: 10 ein kurzer Notizzettel, 14 ein breiter Brief.", en: "Width of the envelope in pixels: 10 a short note, 14 a wide letter." } },
    height: { type: "integer", min: 7, max: 9, default: 8, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Umschlags in Pixeln: 7 ein flaches Kuvert, 9 ein hoher Umschlag.", en: "Height of the envelope in pixels: 7 a flat cover, 9 a tall envelope." } },
    flap: { type: "number", min: 0.4, max: 0.8, step: 0.1, default: 0.6, label: { de: "Klappe", en: "Flap" },
      describe: { de: "Wie weit die geschlossene Klappe hinunterreicht, als Anteil der Höhe: 0,4 eine kurze Klappe, 0,8 eine lange, die fast den ganzen Körper bedeckt.", en: "How far the closed flap reaches down, as a share of the height: 0.4 a short flap, 0.8 a long one covering almost the whole body." } },
    seal: { type: "boolean", default: true, label: { de: "Siegel", en: "Seal" },
      describe: { de: "Ein Wachssiegel auf der Spitze der Klappe, wie an einem offiziellen Brief.", en: "A wax seal on the tip of the flap, like on an official letter." } },
    paper: { type: "color", default: "#e8d6a8", label: { de: "Papier", en: "Paper" },
      describe: { de: "Farbe des Papiers: #e8d6a8 Pergament, #f2efe6 weiß, #c09a6a braunes Kraftpapier.", en: "Colour of the paper: #e8d6a8 parchment, #f2efe6 white, #c09a6a brown kraft." } },
    sealColour: { type: "color", default: "#b02a30", label: { de: "Siegelfarbe", en: "Seal colour" },
      describe: { de: "Farbe des Wachssiegels: #b02a30 rot, #2f5fb0 blau, #2f8f4a grün.", en: "Colour of the wax seal: #b02a30 red, #2f5fb0 blue, #2f8f4a green." } },
  },
  presets: {
    letter: { label: { de: "Brief", en: "Letter" }, values: { seal: true } },
    airmail: { label: { de: "Luftpost", en: "Airmail" }, values: { paper: "#f2efe6", seal: false, width: 14, height: 7 } },
    kraft: { label: { de: "Kraftpapier", en: "Kraft" }, values: { paper: "#c09a6a", sealColour: "#2f5fb0", flap: 0.8 } },
    note: { label: { de: "Notiz", en: "Note" }, values: { width: 10, height: 7, flap: 0.4, seal: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "open", frames: 4, fps: 8, loop: false }],
  grounded: false,
  build(p) {
    const m = ramp(p.paper), s = ramp(p.sealColour), letter = ramp("#f2efe6"), ink = hex("#5a4632");
    return (animation, _direction, f) => {
      const b = new Pixels(W, H);
      const step = animation === "open" ? f : 0;
      const x0 = Math.round((16 - p.width) / 2), x1 = x0 + p.width - 1, y0 = 14 - p.height, y1 = 13, cx = (x0 + x1) / 2;
      const deep = Math.max(2, Math.round(p.flap * p.height)), up = Math.min(deep, y0 - 1);
      const line = (xa: number, ya: number, xb: number, yb: number, c: RGBA) => {
        const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya));
        if (n === 0) { b.set(xa, ya, c); return; }
        for (let i = 0; i <= n; i++) {
          b.set(Math.round(xa + (xb - xa) * i / n), Math.round(ya + (yb - ya) * i / n), c);
        }
      };
      if (step >= 2) {
        for (let y = y0 - up; y <= y0 - 1; y++) {
          const t = (y0 - y) / up, half = p.width / 2 * (1 - t);
          for (let x = x0; x <= x1; x++) {
            if (Math.abs(x - cx) <= half) b.set(x, y, m.dark);
          }
        }
      }
      if (step >= 2) {
        const top = step === 2 ? y0 - 1 : Math.max(1, y0 - up + 1);
        b.rect(x0 + 2, top, p.width - 4, y0 + 2 - top, letter.base);
        for (let y = top + 1; y < y0; y += 2) {
          b.rect(x0 + 3, y, p.width - 6 - ((y >> 1) % 2) * 2, 1, ink);
        }
      }
      b.rect(x0, y0, p.width, p.height, m.base);
      const my = y0 + Math.round(p.height * 0.45);
      line(x0, y1, Math.floor(cx), my, m.dark);
      line(x1, y1, Math.ceil(cx), my, m.dark);
      if (step <= 1) {
        const d = step === 0 ? deep : 0;
        for (let x = x0; x <= x1; x++) {
          const t = Math.abs(x - cx) / (p.width / 2), ye = Math.round(y0 + d * (1 - t));
          for (let y = y0; y < ye; y++) b.set(x, y, m.light);
        }
        line(x0, y0, Math.floor(cx), y0 + d, m.deep);
        line(x1, y0, Math.ceil(cx), y0 + d, m.deep);
      }
      if (step === 0 && p.seal) {
        const ty = y0 + deep - 1, sx = Math.floor(cx);
        b.rect(sx, ty, 2, 2, s.base);
        b.set(sx, ty, s.light);
        b.set(sx + 1, ty + 1, s.dark);
      }
      if (step >= 2) b.rect(x0, y0, p.width, 1, m.deep);
      return b;
    };
  },
});
