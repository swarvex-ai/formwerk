import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const METALL = { gold: "#e3b02c", silver: "#c4cad3", platinum: "#a9b2b8" } as const;

export const goldBars = defineSprite({
  id: "gold-bars", category: "items",
  title: { de: "Goldbarren", en: "Gold bars" },
  description: {
    de: "Goldbarren als Pixel-Symbol für Schätze, Banken, Tresore und Handelsspiele: ein einzelner Barren, zwei nebeneinander oder ein kleiner Stapel aus drei, von vorn oben mit schrägen Seiten, heller Oberseite und auf Wunsch einem Prägestempel; ein Glanz läuft über die Oberseite. 16 × 16 Pixel.",
    en: "Gold bars as a pixel icon for treasure, banks, safes and trading games: a single bar, two side by side or a small stack of three, seen from the front and above with sloping sides, a light top and a stamp if you like; a shine runs across the top. 16 × 16 pixels.",
  },
  params: {
    stack: { type: "choice", options: ["single", "pair", "pyramid"], default: "pyramid", label: { de: "Anordnung", en: "Stack" },
      labels: { single: { de: "einzeln", en: "single" }, pair: { de: "zwei nebeneinander", en: "pair" }, pyramid: { de: "Stapel aus drei", en: "pyramid" } },
      describe: { de: "Ein einzelner Barren, zwei Barren nebeneinander, oder zwei unten und einer darauf als kleiner Stapel.", en: "A single bar, two bars side by side, or two below and one on top as a small stack." } },
    length: { type: "integer", min: 11, max: 14, default: 13, label: { de: "Länge", en: "Length" },
      describe: { de: "Breite der ganzen Gruppe in Pixeln: 11 schmal, 13 üblich, 14 so breit wie das Bild; zwei oder drei Barren teilen sich die Breite, jeder 5 oder 6 Pixel.", en: "Width of the whole group in pixels: 11 narrow, 13 usual, 14 as wide as the picture; two or three bars share the width, each 5 or 6 pixels." } },
    height: { type: "integer", min: 2, max: 3, default: 2, label: { de: "Höhe", en: "Height" },
      describe: { de: "Zeilen der schrägen Vorderseite eines Barrens: 2 ein flacher Barren, 3 ein dicker; die Oberseite ist schmaler als der Fuß.", en: "Rows of the sloping front of one bar: 2 a flat bar, 3 a thick one; the top is narrower than the foot." } },
    depth: { type: "integer", min: 2, max: 3, default: 3, label: { de: "Tiefe", en: "Depth" },
      describe: { de: "Zeilen der hellen Oberseite: 2 von flach vorn gesehen, 3 mehr von oben, mit Platz für den Stempel; zwei oder drei Barren zeigen immer 2.", en: "Rows of the light top: 2 seen low from the front, 3 more from above, with room for the stamp; two or three bars always show 2." } },
    stamp: { type: "boolean", default: true, label: { de: "Stempel", en: "Stamp" },
      describe: { de: "An: ein eingeprägtes Feld in der Mitte der Oberseite (ab Tiefe 3 und genug Breite). Aus: glatt.", en: "On: a stamped panel in the middle of the top (from depth 3 and enough width). Off: plain." } },
    metal: { type: "choice", options: ["gold", "silver", "platinum"], default: "gold", label: { de: "Metall", en: "Metal" },
      labels: { gold: { de: "Gold", en: "gold" }, silver: { de: "Silber", en: "silver" }, platinum: { de: "Platin", en: "platinum" } },
      describe: { de: "Gold für den Schatz, Silber und Platin für andere Werte.", en: "Gold for the treasure, silver and platinum for other values." } },
  },
  presets: {
    bullion: { label: { de: "Barrenstapel", en: "Bullion stack" }, values: { stack: "pyramid", length: 14, height: 2 } },
    single: { label: { de: "Einzelner Barren", en: "Single bar" }, values: { stack: "single", length: 12, height: 3 } },
    silver: { label: { de: "Silberbarren", en: "Silver bars" }, values: { stack: "pair", metal: "silver", stamp: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 6, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const m = ramp(METALL[p.metal as keyof typeof METALL]), glanz = hex("#fffbe8");
    const n = p.stack === "single" ? 1 : 2, T = p.height;
    // Bars share the width; small bars keep a flat top of two rows so they stay wider than tall
    const bw = n === 1 ? p.length : Math.floor((p.length - 1) / 2), D = n === 1 ? p.depth : 2;
    // How far the top sits in from the foot: two pixels on a single bar, one on the small ones
    const ein = n === 1 ? Math.min(T, 2) : 1;
    const breite = n === 1 ? bw : 2 * bw + 1;
    const lage = T + D, hoehe = p.stack === "pyramid" ? 2 * lage - 1 : lage;
    const x0 = Math.floor((W - breite) / 2), unten = Math.floor((H + hoehe) / 2) - 1;
    // One bar with its bottom front row at y; returns its top face rows
    const barren = (b: Pixels, x: number, y: number, w: number, r: Ramp) => {
      for (let j = 0; j < T; j++) {
        const l = x + Math.min(j, ein - 1), rr = x + w - 1 - Math.min(j, ein - 1), yy = y - j;
        b.rect(l, yy, rr - l + 1, 1, j === 0 ? r.dark : r.base);
        b.set(l, yy, j === 0 ? r.base : r.light); b.set(rr, yy, r.dark);
      }
      const tl = x + ein, tw = w - 2 * ein;
      for (let i = 0; i < D; i++) b.rect(tl, y - T - i, tw, 1, r.light);
      return { tl, tw, top: y - T - D + 1 };
    };
    return (animation, _d, f) => {
      const b = new Pixels(W, H), oben: { tl: number; tw: number; top: number }[] = [];
      for (let k = 0; k < n; k++) oben.push(barren(b, x0 + k * (bw + 1), unten, bw, m));
      if (p.stack === "pyramid") {
        // The third bar rests on both; its bottom row in the deep tone sets it off the tops below
        const y = unten - lage + 1, x = x0 + Math.floor((bw + 1) / 2);
        oben.length = 0;
        oben.push(barren(b, x, y, bw, m));
        b.rect(x + 1, y + 1, bw - 2, 1, m.deep);
      }
      const o = oben[oben.length - 1];
      if (p.stamp && D >= 3 && o.tw >= 4) b.rect(o.tl + 1, o.top + 1, o.tw - 2, 1, m.base);
      for (const q of oben) {
        // The shine: a light pixel at the back left, or one moving across the top while it plays
        const s = animation === "shine" ? Math.round((f / 5) * (q.tw + 1)) - 1 : 0;
        if (s >= 0 && s < q.tw) b.set(q.tl + s, q.top, glanz);
      }
      return b;
    };
  },
});
