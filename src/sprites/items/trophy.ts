import { hex, mixRGBA, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const trophy = defineSprite({
  id: "trophy", category: "items",
  title: { de: "Pokal", en: "Trophy" },
  description: {
    de: "Ein Pokal als Pixel-Symbol für Siege, Ranglisten und Erfolge: ein Becher mit zwei Henkeln auf einem Fuß mit Stufen, in Gold, Silber oder Bronze, mit einem Stern oder einem Band und einem blinkenden Glanz. 16 × 16 Pixel.",
    en: "A trophy as a pixel icon for wins, leaderboards and achievements: a cup with two handles on a stepped base, in gold, silver or bronze, with a star or a band and a twinkling glint. 16 × 16 pixels.",
  },
  params: {
    bowl: { type: "choice", options: ["cup", "cone", "beaker"], default: "cup", label: { de: "Becher", en: "Bowl" },
      labels: { cup: { de: "rund", en: "round cup" }, cone: { de: "spitz", en: "cone" }, beaker: { de: "hoch", en: "beaker" } },
      describe: { de: "Form des Bechers: rund wie ein klassischer Pokal, spitz zulaufend wie ein Kelch, oder hoch mit geraden Wänden.", en: "Shape of the bowl: round like a classic cup, tapering like a goblet, or tall with straight sides." } },
    width: { type: "integer", min: 6, max: 10, default: 8, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Bechers in Pixeln: 6 ein schmaler Becher, 10 ein großer Pokal.", en: "Width of the bowl in pixels: 6 a slim cup, 10 a big trophy." } },
    depth: { type: "integer", min: 3, max: 6, default: 5, label: { de: "Tiefe", en: "Depth" },
      describe: { de: "Höhe des Bechers unter dem Rand in Pixeln: 3 eine flache Schale, 6 ein tiefer Becher.", en: "Height of the bowl below the rim in pixels: 3 a shallow dish, 6 a deep cup." } },
    stem: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Stiel", en: "Stem" },
      describe: { de: "Länge des Stiels in Pixeln; bei 3 sitzt ein Knauf in der Mitte.", en: "Length of the stem in pixels; at 3 a knob sits in its middle." } },
    steps: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Stufen", en: "Steps" },
      describe: { de: "Stufen des Sockels: 1 ein flacher Sockel, 3 ein hoher Sockel mit Stufen.", en: "Steps of the base: 1 a flat base, 3 a tall stepped base." } },
    handles: { type: "choice", options: ["none", "small", "large"], default: "large", label: { de: "Henkel", en: "Handles" },
      labels: { none: { de: "keine", en: "none" }, small: { de: "klein", en: "small" }, large: { de: "groß", en: "large" } },
      describe: { de: "Henkel an beiden Seiten: keine, kleine Ösen oben am Becher, oder große Henkel vom Rand bis zum Boden des Bechers.", en: "Handles on both sides: none, small loops at the top of the bowl, or large handles from the rim down to the bottom of the bowl." } },
    emblem: { type: "choice", options: ["none", "star", "band"], default: "star", label: { de: "Zeichen", en: "Emblem" },
      labels: { none: { de: "keins", en: "none" }, star: { de: "Stern", en: "star" }, band: { de: "Band", en: "band" } },
      describe: { de: "Was auf dem Becher steht: nichts, ein heller Stern in der Mitte, oder ein dunkles Band rundherum.", en: "What the bowl shows: nothing, a bright star in the middle, or a dark band around it." } },
    plate: { type: "boolean", default: true, label: { de: "Schild", en: "Plate" },
      describe: { de: "Ein kleines Metallschild vorn am Sockel, wie für eine Gravur.", en: "A small metal plate on the front of the base, as for an engraving." } },
    metal: { type: "color", default: "#f0b429", label: { de: "Metall", en: "Metal" },
      describe: { de: "Gold #f0b429, Silber #c8cdd6, Bronze #c07a3a.", en: "Gold #f0b429, silver #c8cdd6, bronze #c07a3a." } },
    base: { type: "color", default: "#4a3428", label: { de: "Sockel", en: "Base" },
      describe: { de: "Farbe des Sockels: #4a3428 dunkles Holz, #2e2e38 schwarzer Stein, #e8e4dc weißer Marmor.", en: "Colour of the base: #4a3428 dark wood, #2e2e38 black stone, #e8e4dc white marble." } },
  },
  presets: {
    "silver-cup": { label: { de: "Silberpokal", en: "Silver cup" }, values: { bowl: "beaker", handles: "small", emblem: "band", metal: "#c8cdd6", base: "#2e2e38" } },
    "bronze-goblet": { label: { de: "Bronzekelch", en: "Bronze goblet" }, values: { bowl: "cone", width: 9, depth: 4, stem: 3, steps: 1, handles: "none", metal: "#c07a3a" } },
    champions: { label: { de: "Meisterpokal", en: "Champions' cup" }, values: { width: 10, depth: 6, stem: 3, steps: 3, base: "#e8e4dc" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "shine", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const m = ramp(p.metal), s = ramp(p.base), weiss = hex("#fffbea"), glanz = mixRGBA(m.light, weiss, 0.45);
    const w = p.width, sw = w % 2 ? 3 : 2;
    // a span of n pixels centred like the bowl (same parity, so everything lines up)
    const links = (n: number) => Math.floor((W - n) / 2);
    // rows from the top: rim, bowl, stem, base (the bottom step two rows, the others one)
    const unten = Math.max(w, sw + 2 * p.steps);
    const reihen = 1 + p.depth + p.stem + 1 + p.steps;
    const top = Math.floor((H - reihen) / 2);
    const form = (t: number) => p.bowl === "cone" ? 1 - t : p.bowl === "beaker" ? Math.sqrt(Math.max(0, 1 - t ** 8)) : Math.sqrt(Math.max(0, 1 - t * t));
    const breiten = [w];
    for (let i = 0; i < p.depth; i++) breiten.push(sw + 2 * Math.round(((w - sw) / 2) * form((i + 0.5) / p.depth)));
    // a row of metal shaded like a cylinder lit from the left: light, a bright streak, base, dark, deep at the right edge
    const metallReihe = (b: Pixels, y: number, n: number, streif: boolean) => {
      const x0 = links(n), x1 = x0 + n - 1;
      for (let x = x0; x <= x1; x++) {
        const u = (x - (x0 + x1) / 2) / (n / 2);
        let c = u < -0.45 ? m.light : u < 0.3 ? m.base : m.dark;
        if (x === x1 && n > 2) c = m.deep;
        if (streif && n >= 5 && x === x0 + 1) c = glanz;
        b.set(x, y, c);
      }
    };
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // rim: a bright lip, dark at its right end
      const r0 = links(w);
      for (let x = r0; x < r0 + w; x++) b.set(x, top, x === r0 + w - 1 ? m.dark : x === r0 + 1 ? weiss : glanz);
      // bowl, its bottom row in shadow
      for (let i = 1; i <= p.depth; i++) metallReihe(b, top + i, breiten[i], i < p.depth);
      const nb = breiten[p.depth];
      for (let x = links(nb); x < links(nb) + nb; x++) b.set(x, top + p.depth, x < W / 2 ? m.base : m.dark);
      // emblem in the middle of the bowl
      const ym = top + 1 + Math.ceil((p.depth - 1) / 2);
      if (p.emblem === "star" && p.depth >= 3) {
        const cx = Math.floor((W - 1) / 2);
        for (const [a, c] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) b.set(cx + a, ym + c, glanz);
        b.set(cx, ym, weiss);
      } else if (p.emblem === "band") {
        const n = breiten[ym - top], x0 = links(n);
        for (let x = x0 + 1; x < x0 + n - 1; x++) b.set(x, ym, m.dark);
      }
      // handles: a loop on each side from the bowl's edge out and back
      if (p.handles !== "none") {
        const ra = p.handles === "large" ? top : top + 1, rb = p.handles === "large" ? top + p.depth - 1 : Math.min(top + 3, top + p.depth - 1);
        for (const seite of [-1, 1]) {
          const aussen = (n: number) => seite < 0 ? links(n) - 1 : links(n) + n;
          const xo = seite < 0 ? r0 - 2 : r0 + w + 1;
          const hell = seite < 0 ? m.light : m.dark;
          b.set(aussen(breiten[ra - top]), ra, hell);
          for (let y = ra + 1; y < rb; y++) b.set(xo, y, hell);
          const xe = aussen(breiten[rb - top]);
          for (let x = Math.min(xo, xe); x <= Math.max(xo, xe); x++) b.set(x, rb, seite < 0 ? m.base : m.dark);
        }
      }
      // stem, with a knob in the middle when it is three long
      let y = top + p.depth + 1;
      for (let k = 0; k < p.stem; k++, y++) metallReihe(b, y, p.stem === 3 && k === 1 ? sw + 2 : sw, false);
      // base: the upper steps one row each, narrower towards the top; the bottom step a lit top and a front
      for (let k = p.steps - 1; k >= 1; k--, y++) {
        const n = unten - 2 * k, x0 = links(n);
        for (let x = x0; x < x0 + n; x++) b.set(x, y, x === x0 ? s.light : x === x0 + n - 1 ? s.dark : s.base);
      }
      const x0 = links(unten);
      for (let x = x0; x < x0 + unten; x++) {
        b.set(x, y, x === x0 + unten - 1 ? s.base : s.light);
        b.set(x, y + 1, x === x0 + unten - 1 ? s.deep : s.dark);
      }
      if (p.plate && unten >= 6) { const n = unten >= 9 ? 4 : 2 + (unten % 2); for (let x = links(n); x < links(n) + n; x++) b.set(x, y + 1, x === links(n) ? m.light : m.base); }
      // glint on the bowl's upper left, twinkling in the shine frames
      const g = animation === "shine" ? [0, 1, 2, 1][f] : 0;
      const gx = r0 + 1, gy = top + 2;
      if (g >= 1 && p.depth >= 2) b.set(gx, gy, weiss);
      if (g >= 2) { b.set(gx - 1, gy, glanz); b.set(gx, gy - 1, glanz); b.set(gx + 1, gy, glanz); b.set(gx, gy + 1, glanz); }
      return b;
    };
  },
});
