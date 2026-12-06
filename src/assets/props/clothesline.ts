import { BoxGeometry, CatmullRomCurve3, CylinderGeometry, TubeGeometry, Vector3, type Material } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

type Kind = "towel" | "shirt" | "trousers" | "socks" | "sheet";
const WIDTH: Record<Kind, [number, number]> = { towel: [0.45, 0.7], shirt: [0.5, 0.6], trousers: [0.38, 0.46], socks: [0.22, 0.26], sheet: [1.1, 1.5] };
const DROP: Record<Kind, [number, number]> = { towel: [0.4, 0.65], shirt: [0.6, 0.72], trousers: [0.85, 1.0], socks: [0.24, 0.3], sheet: [0.7, 0.95] };

// One cloth card from the top edge down, both faces (formwerk materials render front faces only). x(u, v) gives the
// position across, from 0 to 1 over the card's width; the line's y at that x is the top; the cloth ripples a little in z.
function cloth(t: Parts, m: Material, nu: number, nv: number, xAt: (u: number, v: number) => number, top: (x: number) => number,
  drop: number, z: number, ripple: number, phase: number) {
  const at = (u: number, v: number) => {
    const x = xAt(u, v);
    return new Vector3(x, top(x) - drop * v, z + ripple * (0.3 + 0.7 * v) * Math.sin(phase + x * 14));
  };
  t.add(m, grid(nu, nv, at, () => new Vector3(0, 0, 1)));
  t.add(m, grid(nu, nv, at, () => new Vector3(0, 0, -1)));
}

export const clothesline = defineAsset({
  id: "clothesline", category: "props",
  title: { de: "Wäscheleine", en: "Clothesline" },
  description: {
    de: "Eine Wäscheleine für Gärten, Hinterhöfe und Dachterrassen: zwei Pfosten mit einem Querholm, dazwischen ein bis vier durchhängende Leinen, an denen Handtücher, Hemden, Hosen, Socken und Laken mit Klammern hängen, in zwei Farben.",
    en: "A clothesline for gardens, back yards and roof terraces: two posts with a cross arm each, one to four sagging lines between them, and towels, shirts, trousers, socks and sheets hanging from them with pegs, in two colours.",
  },
  params: {
    span: { type: "number", label: { de: "Spannweite", en: "Span" }, min: 2, max: 8, step: 0.1, default: 4, unit: "m",
      describe: { de: "Abstand zwischen den Pfosten: 2,5 m ein Balkon oder kleiner Hof, 4 m üblich im Garten, 7 m eine lange Leine.", en: "Distance between the posts: 2.5 m a balcony or small yard, 4 m usual in a garden, 7 m a long line." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.5, max: 2.2, step: 0.01, default: 1.85, unit: "m",
      describe: { de: "Höhe der Leinen an den Pfosten: 1,6 m für kleine Leute, 1,85 m üblich, 2,1 m für lange Laken.", en: "Height of the lines at the posts: 1.6 m for short people, 1.85 m usual, 2.1 m for long sheets." } },
    arm: { type: "number", label: { de: "Querholm", en: "Cross arm" }, min: 0.3, max: 1, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Länge des Querholms oben an jedem Pfosten, über den die Leinen nebeneinander laufen: 0,3 m schmal, 0,6 m üblich, 1 m breit.", en: "Length of the cross arm on top of each post that holds the lines side by side: 0.3 m narrow, 0.6 m usual, 1 m wide." } },
    lines: { type: "integer", label: { de: "Leinen", en: "Lines" }, min: 1, max: 4, default: 3,
      describe: { de: "Zahl der Leinen nebeneinander: 1 eine einzelne Leine, 3 üblich, 4 eine volle Anlage.", en: "Number of lines side by side: 1 a single line, 3 usual, 4 a full rig." } },
    sag: { type: "number", label: { de: "Durchhang", en: "Sag" }, min: 0.02, max: 0.25, step: 0.01, default: 0.08, unit: "m",
      describe: { de: "Wie tief die Leinen in der Mitte durchhängen: 0,03 m straff gespannt, 0,08 m üblich, 0,2 m schlaff unter nasser Wäsche.", en: "How far the lines sag in the middle: 0.03 m pulled tight, 0.08 m usual, 0.2 m slack under wet washing." } },
    fill: { type: "number", label: { de: "Wäsche", en: "Washing" }, min: 0, max: 1, step: 0.01, default: 0.6,
      describe: { de: "Wie viel der Leinen mit Wäsche behängt ist: 0 leere Leinen, 0,6 üblich, 1 Stück an Stück.", en: "How much of the lines is hung with washing: 0 empty lines, 0.6 usual, 1 piece next to piece." } },
    posts: { type: "choice", label: { de: "Pfosten", en: "Posts" }, options: ["wood", "metal"],
      labels: { wood: { de: "Holz", en: "Wood" }, metal: { de: "Metallrohr", en: "Metal pipe" } }, default: "wood",
      describe: { de: "Bauart der Pfosten: Kanthölzer mit Streben unter dem Querholm und Holzklammern, oder verzinkte Rohre mit Metallklammern.", en: "How the posts are built: square timbers with braces under the cross arm and wooden pegs, or galvanised pipes with metal pegs." } },
    laundry: { type: "color", label: { de: "Wäsche", en: "Laundry" }, default: "#e6e2d8",
      describe: { de: "Farbe der meisten Wäschestücke: #e6e2d8 weiße Bettwäsche, #6d7f99 Jeans.", en: "Colour of most pieces: #e6e2d8 white linen, #6d7f99 denim." } },
    laundry2: { type: "color", label: { de: "Wäsche 2", en: "Laundry 2" }, default: "#5b84b1",
      describe: { de: "Farbe der übrigen Stücke, etwa jedes dritte: #5b84b1 blaue Hemden, #c0504d rote Handtücher.", en: "Colour of the other pieces, about one in three: #5b84b1 blue shirts, #c0504d red towels." } },
  },
  presets: {
    garden: { label: { de: "Garten", en: "Garden" }, values: { fill: 0.75 } },
    yard: { label: { de: "Hinterhof", en: "Back yard" }, values: { span: 2.6, arm: 0.35, lines: 2, posts: "metal", fill: 0.9, laundry2: "#c0504d" } },
    empty: { label: { de: "Leer", en: "Empty" }, values: { span: 5, lines: 4, sag: 0.04, fill: 0 } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p, seed) {
    const r = rng(seed), t = new Parts();
    const L = p.span, H = p.height, wood = p.posts === "wood";
    const pfosten = wood ? material("wood", "#8a6a48", 1, undefined, { grain: "part" }) : material("metal", "#a4aaae", 1);
    const leine = material("plastic", "#ece9e1", 1, 1200, { plain: true });
    const tuch = material("paint", p.laundry, 1, 150, { plain: true });
    const tuch2 = material("paint", p.laundry2, 1, 150, { plain: true });

    // The posts at both ends of the span, each with its cross arm along z on top; the lines rest on the arms at y = H
    const zs = Array.from({ length: p.lines }, (_, i) => p.lines === 1 ? 0 : -p.arm / 2 + 0.04 + ((p.arm - 0.08) * i) / (p.lines - 1));
    for (const s of [-1, 1]) {
      const x = s * L / 2;
      if (wood) {
        t.add(pfosten, grained(rounded(0.08, H - 0.06, 0.08, 0.006, x, (H - 0.06) / 2, 0), "y"));
        t.add(pfosten, grained(rounded(0.07, 0.06, p.arm, 0.006, x, H - 0.03, 0), "z"));
        // Two braces from the post up to the arm, at 45°
        const b = Math.min(0.25, p.arm / 2 - 0.06), len = Math.SQRT2 * b + 0.03;
        for (const k of [-1, 1]) {
          const g = rounded(0.04, len, 0.04, 0.004, 0, 0, 0).rotateX(k * Math.PI / 4);
          t.add(pfosten, grained(g.translate(x, H - 0.06 - b / 2, k * (0.04 + b / 2 - 0.02)), "y"));
        }
      } else {
        t.post(pfosten, 0.024, H - 0.04, x, 0, 0, 12);
        t.add(pfosten, new CylinderGeometry(0.02, 0.02, p.arm, 12).rotateX(Math.PI / 2).translate(x, H - 0.02, 0));
        // A sleeve where the arm crosses the post
        t.add(pfosten, new CylinderGeometry(0.03, 0.03, 0.08, 12).translate(x, H - 0.04, 0));
      }
    }

    // Each line hangs as a parabola from post to post, lowest by `sag` in the middle
    const yLine = (x: number) => H + 0.0025 - p.sag * (1 - (2 * x / L) ** 2);
    for (const z of zs) {
      const pts = Array.from({ length: 17 }, (_, i) => { const x = -L / 2 + (L * i) / 16; return new Vector3(x, yLine(x), z); });
      t.add(leine, new TubeGeometry(new CatmullRomCurve3(pts), 48, 0.0025, 5, false));
    }

    // Washing on every line: pieces drawn at random until they cover `fill` of the free length, then spread evenly
    const peg = (x: number, z: number) => t.add(pfosten, new BoxGeometry(0.012, 0.07, 0.016).translate(x, yLine(x) - 0.02, z));
    const free = L - 0.5;
    for (const z of zs) {
      const items: { kind: Kind; w: number; drop: number }[] = [];
      let used = 0;
      while (true) {
        const u = r();
        const kind: Kind = u < 0.3 ? "towel" : u < 0.55 ? "shirt" : u < 0.72 ? "trousers" : u < 0.87 ? "socks" : "sheet";
        const w = WIDTH[kind][0] + (WIDTH[kind][1] - WIDTH[kind][0]) * r(), drop = DROP[kind][0] + (DROP[kind][1] - DROP[kind][0]) * r();
        if (used + w > p.fill * free || items.length >= 12) break;
        items.push({ kind, w, drop }); used += w + 0.04;
      }
      const gap = items.length ? (free - items.reduce((a, b) => a + b.w, 0)) / (items.length + 1) : 0;
      let x0 = -free / 2 + gap;
      for (const { kind, w, drop: d } of items) {
        const m = r() < 0.35 ? tuch2 : tuch, phase = r() * 6.28, x1 = x0 + w;
        // Keep every piece at least 0.15 m above the floor
        const drop = Math.min(d, yLine((x0 + x1) / 2) - 0.17);
        const top = (x: number) => yLine(x) + 0.001;
        const across = (a: number, b: number) => (u: number) => a + (b - a) * u;
        if (kind === "towel") cloth(t, m, 8, 5, (u) => across(x0, x1)(u), top, drop, z, 0.012, phase);
        else if (kind === "sheet") {
          // folded over the line: one half on each side
          for (const k of [-1, 1]) cloth(t, m, 12, 6, (u) => across(x0, x1)(u), top, drop, z + k * 0.008, 0.006, phase + k);
        } else if (kind === "shirt") {
          // a T-shirt hung by the shoulders: short sleeves at the top, the narrower body below
          const body = 0.62;
          cloth(t, m, 8, 8, (u, v) => { const half = v < 0.3 ? 1 : v > 0.42 ? body : 1 - (1 - body) * (v - 0.3) / 0.12; return (x0 + x1) / 2 + (u - 0.5) * w * half; },
            top, drop, z, 0.01, phase);
        } else if (kind === "trousers") {
          const xm = (x0 + x1) / 2, waist = 0.25;
          cloth(t, m, 6, 2, (u) => across(x0, x1)(u), top, drop * waist + 0.01, z, 0.008, phase);
          for (const k of [-1, 1]) {
            const a = k < 0 ? x0 : xm + 0.015, b = k < 0 ? xm - 0.015 : x1;
            const at = (u: number, v: number) => { const x = a + (b - a) * u; return new Vector3(x, top(x) - drop * (waist + (1 - waist) * v), z + 0.008 * Math.sin(phase + x * 14)); };
            t.add(m, grid(3, 6, at, () => new Vector3(0, 0, 1)));
            t.add(m, grid(3, 6, at, () => new Vector3(0, 0, -1)));
          }
        } else {
          // a pair of socks, each with its foot turned to one side
          for (const k of [0, 1]) {
            const a = x0 + k * (w / 2 + 0.01), sw = w / 2 - 0.03;
            cloth(t, m, 2, 5, (u, v) => a + sw * u + (v > 0.7 ? 0.06 * (v - 0.7) / 0.3 * u : 0), top, drop, z, 0.004, phase);
          }
        }
        // Two pegs at the corners, three on a sheet
        for (const x of kind === "sheet" ? [x0 + 0.03, (x0 + x1) / 2, x1 - 0.03] : [x0 + 0.03, x1 - 0.03]) peg(x, z);
        x0 = x1 + gap;
      }
    }
    return t.group();
  },
});
