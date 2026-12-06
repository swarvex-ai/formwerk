import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const bone = defineSprite({
  id: "bone", category: "items",
  title: { de: "Knochen", en: "Bone" },
  description: {
    de: "Ein Hundeknochen als Pixel-Symbol für Inventare, Tierhandlungen, Haustier-Apps und Belohnungen: ein Schaft mit zwei Knubbeln an jedem Ende, schräg oder waagerecht, ganz oder angekaut mit Zahnspuren und einem abgebissenen Knubbel. 16 × 16 Pixel.",
    en: "A dog bone as a pixel icon for inventories, pet shops, pet apps and rewards: a shaft with two knobs at each end, slanted or level, whole or chewed with tooth marks and one knob bitten off. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 10, max: 14, default: 14, label: { de: "Länge", en: "Length" },
      describe: { de: "Wie weit der Knochen im Bild reicht, in Pixeln von Knubbel zu Knubbel: 10 ein kleiner Leckerbissen, 12 mittel, 14 füllt das Bild.", en: "How far the bone reaches across the frame, in pixels from knob to knob: 10 a small treat, 12 medium, 14 fills the frame." } },
    shaft: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Schaft", en: "Shaft" },
      describe: { de: "Dicke des Schafts in Pixeln: 2 schlank wie ein Hühnerknochen, 3 üblich, 4 ein dicker Kauknochen.", en: "Thickness of the shaft in pixels: 2 slim like a chicken bone, 3 usual, 4 a thick chew bone." } },
    knobs: { type: "integer", min: 2, max: 3, default: 2, label: { de: "Knubbel", en: "Knobs" },
      describe: { de: "Halbmesser der runden Knubbel an den Enden in Pixeln: 2 klein, 3 groß wie bei einem Comic-Knochen. Sie sind immer breiter als der Schaft; ein kurzer Knochen bekommt kleinere Knubbel, damit ein Stück Schaft dazwischen bleibt.", en: "Radius of the round knobs at the ends in pixels: 2 small, 3 big like a cartoon bone. They are always wider than the shaft; a short bone gets smaller knobs so that some shaft stays between them." } },
    angle: { type: "choice", options: ["slanted", "level"], default: "slanted", label: { de: "Lage", en: "Angle" },
      labels: { slanted: { de: "schräg", en: "slanted" }, level: { de: "waagerecht", en: "level" } },
      describe: { de: "Wie der Knochen liegt: schräg von unten links nach oben rechts wie in den meisten Spielen, oder waagerecht.", en: "How the bone lies: slanted from bottom left to top right as in most games, or level." } },
    chewed: { type: "boolean", default: false, label: { de: "Angekaut", en: "Chewed" },
      describe: { de: "An: ein Knubbel oben rechts ist abgebissen und der Schaft trägt dunkle Zahnspuren. Aus: ganz.", en: "On: one knob at the top right is bitten off and the shaft shows dark tooth marks. Off: whole." } },
    colour: { type: "color", default: "#e8dcc0", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Knochens: #e8dcc0 ein Knochen, #f4f0e6 ein weißer Kauknochen, #b87a3c ein gebackener Hundekeks.", en: "Colour of the bone: #e8dcc0 a real bone, #f4f0e6 a white chew bone, #b87a3c a baked dog biscuit." } },
  },
  presets: {
    treat: { label: { de: "Hundekeks", en: "Dog biscuit" }, values: { length: 12, angle: "level", colour: "#b87a3c" } },
    chewed: { label: { de: "Abgenagt", en: "Gnawed" }, values: { shaft: 2, chewed: true } },
    cartoon: { label: { de: "Comic", en: "Cartoon" }, values: { knobs: 3, colour: "#f4f0e6" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const ton = ramp(p.colour);
    const schraeg = p.angle === "slanted", r2 = schraeg ? Math.SQRT2 : 1, D = 0.9;
    // Knobs wider than the shaft, but small enough that a short bone keeps a shaft between them (a fifth of its length
    // when slanted, where the knobs sit beside the shaft's ends; three tenths when level)
    const kFit = schraeg ? ((p.length / 2) * r2 - 0.2 * p.length * r2) / (r2 + D) : p.length / 2 - 0.3 * p.length;
    const k = Math.min(Math.max(p.knobs - 0.35, p.shaft / 2 + 0.6), kFit), d = D * k, s = Math.min(p.shaft / 2, k - 0.5);
    // u runs along the bone, w across it (negative towards the top left, the lit side)
    const achse = (px: number, py: number) => schraeg ? [(px - py) / Math.SQRT2, (px + py) / Math.SQRT2] : [px, py];
    // Half the length between the knob centres, so the knobs reach `length` pixels across the frame
    const L = (p.length / 2 - k) * r2 - (schraeg ? d : 0);
    const knubbel = (u: number, w: number) => {
      let best = Infinity;
      for (const su of [-1, 1]) for (const sw of [-1, 1]) {
        if (p.chewed && su === 1 && sw === -1) continue;
        best = Math.min(best, Math.hypot(u - su * L, w - sw * d) - k);
      }
      return best;
    };
    const innen = (px: number, py: number) => {
      const [u, w] = achse(px, py);
      return (Math.abs(u) <= L && Math.abs(w) <= s) || knubbel(u, w) <= 0;
    };
    return () => {
      let b = new Pixels(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const px = x + 0.5 - W / 2, py = y + 0.5 - H / 2;
        if (!innen(px, py)) continue;
        const [u, w] = achse(px, py);
        const unten = !innen(px + 1, py) || !innen(px, py + 1), oben = !innen(px - 1, py) || !innen(px, py - 1);
        let farbe = unten ? ton.dark : oben ? ton.light : w < -0.3 * s && Math.abs(u) < L ? ton.light : ton.base;
        // Tooth marks: two dark dents in the lit edge of the shaft
        if (p.chewed && oben && Math.abs(u) < L - k && Math.abs(Math.abs(u + 0.3 * L) - 0.25 * L) < 0.6) farbe = ton.deep;
        b.set(x, y, farbe);
      }
      // Centre the drawing in the frame (a bitten-off knob shifts it)
      let x0 = W, x1 = 0, y0 = H, y1 = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const mitte = new Pixels(W, H);
      mitte.blit(b, Math.floor((W - 1 - x0 - x1) / 2), Math.floor((H - 1 - y0 - y1) / 2));
      b = mitte;
      return b;
    };
  },
});
