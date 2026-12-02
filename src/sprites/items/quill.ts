import { Pixels, ramp } from "../../core/pixels";
import { rng } from "../../core/rng";
import { defineSprite } from "../define";

const W = 16, H = 16;
const KIEL = ramp("#e8dfc6"), TINTE = ramp("#1e2440"), GLAS = ramp("#3c5a6e"), MESSING = ramp("#c9a04a");

export const quill = defineSprite({
  id: "quill", category: "items",
  title: { de: "Federkiel", en: "Quill" },
  description: {
    de: "Eine Schreibfeder als Pixel-Symbol für Inventar, Schreibstuben, Bibliotheken und Questlogs: eine Vogelfeder mit hellem Kiel und einer in Tinte getauchten Spitze, schräg liegend oder in einem Tintenfass. Im Lauf \"write\" schreibt sie eine kleine Tintenlinie, im Tintenfass hebt sie sich heraus und taucht wieder ein. 16 × 16 Pixel.",
    en: "A quill pen as a pixel icon for inventories, scriptoria, libraries and quest logs: a bird's feather with a pale shaft and a tip dipped in ink, lying at a slant or standing in an inkwell. In the \"write\" loop it writes a small line of ink; in the inkwell it lifts out and dips back in. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 9, max: 13, default: 12, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Feder von der Spitze bis zum Ende in Pixeln entlang der Schräge: 9 eine kurze Feder, 12 üblich, 13 eine lange Schwungfeder. Flach liegend oder im Tintenfass wird sie so weit gekürzt, dass sie ins Bild passt.", en: "Length of the quill from the nib to the end in pixels along its slant: 9 a short feather, 12 usual, 13 a long flight feather. Lying flat or in the inkwell it is shortened as far as needed to fit the frame." } },
    vane: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Fahnenbreite", en: "Vane width" },
      describe: { de: "Wie weit die Fahne auf der breiten Seite vom Kiel absteht, in Pixeln: 1 schmal wie eine Gänsefeder zum Schreiben, 2 üblich, 3 eine breite, prächtige Feder.", en: "How far the vane reaches from the shaft on its wide side, in pixels: 1 slim like a trimmed goose quill, 2 usual, 3 a broad, showy plume." } },
    angle: { type: "number", min: 35, max: 65, step: 5, default: 45, label: { de: "Neigung", en: "Slant" },
      describe: { de: "Winkel der Feder zur Waagerechten in Grad: 35 flach liegend, 45 schräg, 65 fast aufrecht wie in einem Tintenfass.", en: "Angle of the quill to the horizontal in degrees: 35 lying flat, 45 slanted, 65 almost upright as in an inkwell." } },
    barrel: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Kiellänge", en: "Barrel" },
      describe: { de: "Pixel blanker Kiel zwischen der Spitze und dem Beginn der Fahne: 2 kurz, 3 üblich, 4 ein langer, gerupfter Schaft zum Halten.", en: "Pixels of bare shaft between the nib and the start of the vane: 2 short, 3 usual, 4 a long stripped barrel to hold." } },
    splits: { type: "integer", min: 0, max: 3, default: 1, label: { de: "Risse", en: "Splits" },
      describe: { de: "Kleine Risse im Rand der Fahne, wo sich die Äste getrennt haben: 0 eine glatte, neue Feder, 1 üblich, 3 eine zerzauste, viel benutzte.", en: "Small splits in the edge of the vane where the barbs have parted: 0 a smooth new feather, 1 usual, 3 a ragged, well-used one." } },
    inkwell: { type: "boolean", default: false, label: { de: "Tintenfass", en: "Inkwell" },
      describe: { de: "An: die Feder steht mit der Spitze in einem gläsernen Tintenfass mit Messingrand unten links. Aus: sie liegt frei.", en: "On: the quill stands with its nib in a glass inkwell with a brass rim at the bottom left. Off: it lies on its own." } },
    plume: { type: "color", default: "#f2eee4", label: { de: "Feder", en: "Feather" },
      describe: { de: "Farbe der Fahne: #f2eee4 weiße Gans, #2c2a34 schwarze Krähe, #b8743a brauner Fasan, #3a7a8a blaugrüner Pfau.", en: "Colour of the vane: #f2eee4 white goose, #2c2a34 black crow, #b8743a brown pheasant, #3a7a8a blue-green peacock." } },
  },
  presets: {
    goose: { label: { de: "Gänsekiel", en: "Goose quill" }, values: { plume: "#f2eee4", vane: 2, splits: 1 } },
    inkwell: { label: { de: "Im Tintenfass", en: "In the inkwell" }, values: { inkwell: true, angle: 60, length: 12, barrel: 3 } },
    crow: { label: { de: "Krähenfeder", en: "Crow feather" }, values: { plume: "#2c2a34", vane: 1, length: 11, splits: 2 } },
    pheasant: { label: { de: "Fasanenfeder", en: "Pheasant plume" }, values: { plume: "#b8743a", vane: 3, length: 13, barrel: 2, splits: 0 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "write", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p, seed) {
    const fahne = ramp(p.plume), a = (p.angle * Math.PI) / 180, dx = Math.cos(a), dy = -Math.sin(a);
    // In the inkwell the quill is shortened so that it stays in the frame while it lifts
    let L = p.inkwell ? Math.min(p.length, Math.floor(Math.min(10 / Math.sin(a), 8.5 / Math.cos(a)))) : p.length, u0 = p.barrel, breit = p.vane, schmal = Math.max(0.6, p.vane * 0.55);
    // Splits at random places along the vane, each on the wide or the narrow side
    const r = rng(seed), risse = Array.from({ length: p.splits }, () => ({ t: 0.2 + 0.65 * r(), seite: r() < 0.6 ? -1 : 1 }));
    // Pixel kind at (u along the quill from the nib, v across it; v < 0 is the wide upper side)
    const art = (u: number, vv: number): "kiel" | "spitze" | "fahne" | null => {
      if (u < -0.3 || u > L + 0.4) return null;
      // The shaft bends gently towards the narrow side, by 0.8 pixels at the end
      const v = vv + 0.8 * (Math.max(0, u) / L) ** 2;
      if (Math.abs(v) < 0.5) return u < 1.4 ? "spitze" : "kiel";
      if (u < u0) return null;
      // The vane widens over its first third and runs out to a point at the end
      const t = Math.min(1, (u - u0) / (L - u0)), w = (Math.min(1, t / 0.3) ** 0.7 * (1 - t) ** 0.45 / 0.85) * (v < 0 ? breit : schmal) + 0.5;
      if (Math.abs(v) > w) return null;
      for (const s of risse) if (Math.sign(v) === s.seite && Math.abs(t - s.t) * (L - u0) < 0.5 && Math.abs(v) > 0.9) return null;
      return "fahne";
    };
    // Where the nib sits: inside the inkwell, or so that the quill, the 3 pixels it moves while writing and the line
    // of ink below it are centred in the frame (measured on the pixels it covers with the nib at 0.5, 0.5)
    // A long quill at a flat slant would not fit with its writing stroke, so it is shortened until it does
    let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
    for (;;) {
      x0 = 99; x1 = -99; y0 = 99; y1 = -99;
      for (let y = -16; y < 16; y++) for (let x = -16; x < 16; x++) {
        if (!art(x * dx + y * dy, y * dx - x * dy)) continue;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      if (p.inkwell || (x1 - x0 + 4 <= 14 && y1 - y0 + 2 <= 14)) break;
      L--;
    }
    const nx = p.inkwell ? 5.5 : Math.round((15 - x0 - x1 - 3) / 2) + 0.5;
    const ny = p.inkwell ? 13.5 : Math.round((15 - y0 - y1 - 1) / 2) + 0.5;
    return (animation, _d, f) => {
      const b = new Pixels(W, H), t = animation === "write" ? f : 0;
      // Free: the nib writes 3 pixels to the right (at rest it sits in the middle); in the inkwell it lifts out and dips back in
      const ox = nx + (p.inkwell ? 0 : animation === "write" ? t : 1), oy = ny - (p.inkwell ? [0, 1, 2, 1][t] : 0);
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const px = x + 0.5 - ox, py = y + 0.5 - oy, u = px * dx + py * dy, v = py * dx - px * dy;
        const k = art(u, v);
        if (k === "spitze") b.set(x, y, u < 0.6 ? TINTE.base : KIEL.dark);
        else if (k === "kiel") b.set(x, y, KIEL.light);
        // The wide side catches the light at its edge, the narrow side is in shadow; barbs as faint diagonal stripes
        else if (k === "fahne") b.set(x, y, v > 0 ? fahne.dark : Math.abs(v) > (breit > 1 ? breit - 0.2 : 0.9) ? fahne.light : Math.floor(u + v * 0.7) % 3 === 0 ? fahne.dark : fahne.base);
      }
      // The line of ink the nib leaves behind, one pixel per frame, in the row below it
      if (!p.inkwell) for (let i = 0; i < t; i++) b.set(Math.floor(nx) + i, Math.floor(ny) + 1, TINTE.base);
      if (p.inkwell) {
        // A squat glass pot with ink showing in the neck and a brass rim, drawn over the nib
        b.part(2, 11, 6, 4, GLAS, true);
        b.set(3, 12, GLAS.light);
        b.rect(3, 10, 4, 1, MESSING.base);
        b.set(3, 10, MESSING.light);
        b.rect(4, 11, 2, 1, TINTE.base);
      }
      return b;
    };
  },
});
