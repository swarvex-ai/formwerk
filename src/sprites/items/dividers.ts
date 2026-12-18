import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#b8c2cc"), WEISS = hex("#ffffff");

export const dividers = defineSprite({
  id: "dividers", category: "items",
  title: { de: "Stechzirkel", en: "Dividers" },
  description: {
    de: "Ein Stechzirkel als Pixel-Symbol für Inventare, Kartenzeichner, Navigation und Geometrie: zwei Messingschenkel, oben in einem runden Gelenk mit Griff verbunden, unten gespreizt mit Stahlspitzen. Im Lauf \"shine\" wandert ein Glanz den linken Schenkel hinab. 16 × 16 Pixel.",
    en: "A pair of dividers as a pixel icon for inventories, cartographers, navigation and geometry: two brass legs joined at the top in a round hinge with a handle, spread apart at the bottom with steel points. In the \"shine\" loop a glint runs down the left leg. 16 × 16 pixels.",
  },
  params: {
    opening: { type: "choice", options: ["narrow", "open", "wide"], default: "open", label: { de: "Öffnung", en: "Opening" },
      labels: { narrow: { de: "schmal", en: "narrow" }, open: { de: "offen", en: "open" }, wide: { de: "weit", en: "wide" } },
      describe: { de: "Wie weit die Schenkel gespreizt sind: schmal (etwa 50°) für kurze Strecken, offen (etwa 70°) üblich beim Abgreifen auf der Karte, weit (90°); weit gespreizt sind die Schenkel höchstens 7 Zeilen lang.", en: "How far the legs are spread: narrow (about 50°) for short distances, open (about 70°) usual when taking off a distance on a chart, wide (90°); spread wide, the legs are at most 7 rows long." } },
    length: { type: "integer", min: 6, max: 10, default: 9, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Schenkel in Pixelzeilen vom Gelenk bis zur Spitze: 6 ein kleiner Taschenzirkel, 9 üblich, 10 ein großer Kartenzirkel.", en: "Length of the legs in pixel rows from the hinge to the points: 6 a small pocket pair, 9 usual, 10 a large chart pair." } },
    head: { type: "choice", options: ["knob", "bow"], default: "knob", label: { de: "Kopf", en: "Head" },
      labels: { knob: { de: "Gelenk mit Knauf", en: "hinge with knob" }, bow: { de: "Federbügel", en: "spring bow" } },
      describe: { de: "Form des Kopfes: ein rundes Gelenk mit einem kleinen gedrehten Griff darüber wie bei Kartenzirkeln, oder ein Ring aus Federstahl wie bei Federzirkeln.", en: "Shape of the head: a round hinge with a small turned handle above it as on chart dividers, or a ring of spring steel as on spring bow dividers." } },
    points: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Spitzen", en: "Points" },
      describe: { de: "Länge der Stahlspitzen in Pixelzeilen: 1 kurz, 2 üblich, 3 lange Nadelspitzen.", en: "Length of the steel points in pixel rows: 1 short, 2 usual, 3 long needle points." } },
    metal: { type: "color", default: "#c89a3c", label: { de: "Metall", en: "Metal" },
      describe: { de: "Farbe der Schenkel und des Kopfes: #c89a3c Messing, #b07040 Bronze, #a8b0b8 Neusilber.", en: "Colour of the legs and the head: #c89a3c brass, #b07040 bronze, #a8b0b8 nickel silver." } },
  },
  presets: {
    "chart-dividers": { label: { de: "Kartenzirkel", en: "Chart dividers" }, values: { length: 10, opening: "narrow" } },
    "spring-bow": { label: { de: "Federzirkel", en: "Spring bow" }, values: { head: "bow", opening: "narrow", length: 8, metal: "#a8b0b8" } },
    pocket: { label: { de: "Taschenzirkel", en: "Pocket dividers" }, values: { length: 6, opening: "wide", points: 1, metal: "#b07040" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const m = ramp(p.metal);
    const r = p.opening === "narrow" ? 0.5 : p.opening === "open" ? 0.67 : 1, pt = p.points as number;
    // Rows from the top: the head takes 4 (knob: handle 1, hinge 3; bow: a 4 × 4 ring), the legs fill the rest; wide legs
    // reach the frame's sides after 7 rows
    const L = Math.min(p.length as number, r === 1 ? 7 : 10);
    const y0 = 6, y1 = y0 + L - 1, cx = 8;
    // Column of each leg at row y: from beside the middle under the hinge, r pixels outwards per row
    const spalte = (s: number, y: number) => (s < 0 ? cx - 1 : cx) + s * Math.floor((y - y0) * r + 0.5);
    const bild = (f: number, shine: boolean) => {
      const b = new Pixels(24, 24);
      for (const s of [-1, 1]) for (let y = y0; y <= y1; y++) {
        // One pixel wide, steel at the point; the left leg lit
        const x = spalte(s, y);
        b.set(x, y, y > y1 - pt ? STAHL.base : s < 0 ? m.light : m.base);
      }
      if (p.head === "bow") {
        // A spring ring: 4 × 4 without corners, its inside in the deep tone
        for (let y = 2; y <= 5; y++) for (let x = cx - 2; x <= cx + 1; x++) {
          const rand = y === 2 || y === 5 || x === cx - 2 || x === cx + 1, ecke = (y === 2 || y === 5) && (x === cx - 2 || x === cx + 1);
          if (!ecke) b.set(x, y, rand ? (x < cx ? m.light : m.base) : m.deep);
        }
      } else {
        // Turned handle on top, the hinge as a round knuckle with its pin in the middle
        b.set(cx - 1, 2, m.light); b.set(cx, 2, m.base);
        for (let y = 3; y <= 5; y++) for (let x = cx - 2; x <= cx + 1; x++) {
          if (y === 3 && (x === cx - 2 || x === cx + 1)) continue;
          b.set(x, y, x === cx - 2 || (y === 3 && x === cx - 1) ? m.light : x === cx + 1 || y === 5 ? m.dark : m.base);
        }
        b.set(cx - 1, 4, m.deep);
      }
      if (shine) {
        // A white glint on the left leg, moving from the hinge down to the steel point over the four frames
        const y = y0 + Math.round((f * (L - pt - 1)) / 3);
        b.set(spalte(-1, y), y, WEISS);
      }
      return b;
    };
    // Centre the still drawing once and reuse the offset for every frame
    const ruhe = bild(0, false);
    let X0 = 24, X1 = 0, Y0 = 24, Y1 = 0;
    for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (ruhe.alpha(x, y)) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
    const dx = Math.floor((W - 1 - X0 - X1) / 2), dy = Math.floor((H - 1 - Y0 - Y1) / 2);
    return (animation, _d, f) => {
      const out = new Pixels(W, H);
      out.blit(bild(f, animation === "shine"), dx, dy);
      return out;
    };
  },
});
