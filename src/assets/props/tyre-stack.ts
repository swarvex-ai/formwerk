import { BoxGeometry, CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, stave, turned } from "../shapes";

export const tyreStack = defineAsset({
  id: "tyre-stack", category: "props",
  title: { de: "Reifenstapel", en: "Tyre stack" },
  description: {
    de: "Eine Reifenbarriere wie an der Rennstrecke: alte Reifen in Säulen gestapelt und verschraubt, abwechselnd rot und weiß gestrichen, vorne ein Förderband als Prallschutz. Gerade oder als Bogen für eine Kurve.",
    en: "A tyre barrier as at a race track: old tyres stacked in columns and bolted together, painted red and white in turn, with a conveyor belt across the front against impacts. Straight, or bent round a corner.",
  },
  params: {
    columns: { type: "integer", label: { de: "Säulen", en: "Columns" }, min: 2, max: 8, default: 4,
      describe: { de: "Wie viele Reifensäulen nebeneinander in der vorderen Reihe stehen: 4 sind gut 2,5 m lang, 8 gut 5 m.", en: "How many tyre columns stand side by side in the front row: 4 make about 2.5 m, 8 about 5 m." } },
    layers: { type: "integer", label: { de: "Lagen", en: "Layers" }, min: 1, max: 6, default: 4,
      describe: { de: "Wie viele Reifen in jeder Säule übereinanderliegen: 2 an einer Kartbahn, 4 bis 5 an einer Rennstrecke.", en: "How many tyres lie on top of each other in each column: 2 at a karting track, 4 to 5 at a race track." } },
    rows: { type: "integer", label: { de: "Reihen", en: "Rows" }, min: 1, max: 2, default: 1,
      describe: { de: "Eine Reihe, oder zwei Reihen, bei denen die hintere versetzt in den Lücken der vorderen steht.", en: "One row, or two rows with the back one set into the gaps of the front one." } },
    tyreRadius: { type: "number", label: { de: "Reifenradius", en: "Tyre radius" }, min: 0.26, max: 0.38, step: 0.01, default: 0.31, unit: "m",
      describe: { de: "Außenradius eines Reifens: 0,28 m ein kleiner Autoreifen, 0,31 m ein üblicher, 0,37 m ein Transporterreifen.", en: "Outer radius of one tyre: 0.28 m a small car tyre, 0.31 m a usual one, 0.37 m a van tyre." } },
    tyreWidth: { type: "number", label: { de: "Reifenbreite", en: "Tyre width" }, min: 0.16, max: 0.28, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Breite eines Reifens und damit die Höhe jeder Lage: 0,2 m bei Autoreifen, 0,26 m bei breiten Sportreifen.", en: "Width of one tyre, and so the height of each layer: 0.2 m for car tyres, 0.26 m for wide sports tyres." } },
    bend: { type: "number", label: { de: "Bogen", en: "Bend" }, min: 0, max: 90, step: 1, default: 0, unit: "°",
      describe: { de: "Wie weit die Barriere sich um eine Kurve biegt, die Enden nach vorne: 0° gerade, 45° ein Bogen, 90° eine Ecke.", en: "How far the barrier bends round a corner, its ends towards the front: 0° straight, 45° a curve, 90° a corner." } },
    paint: { type: "choice", label: { de: "Anstrich", en: "Paint" }, options: ["none", "columns", "layers"],
      labels: { none: { de: "Ungestrichen", en: "Unpainted" }, columns: { de: "Säulenweise", en: "By column" }, layers: { de: "Lagenweise", en: "By layer" } }, default: "columns",
      describe: { de: "Schwarze Reifen ohne Farbe, Säulen abwechselnd in den beiden Farben, oder Lagen abwechselnd in den beiden Farben.", en: "Black tyres without paint, columns in the two colours in turn, or layers in the two colours in turn." } },
    belt: { type: "boolean", label: { de: "Förderband", en: "Belt" }, default: true,
      describe: { de: "Ein Förderband vorne über alle Säulen, an jeden Reifen geschraubt, damit ein Fahrzeug abgleitet statt sich zu verhaken.", en: "A conveyor belt across the front of all columns, bolted to every tyre, so a car slides along instead of catching." } },
    colourA: { type: "color", label: { de: "Farbe 1", en: "Colour 1" }, default: "#d42a24",
      describe: { de: "Erste Anstrichfarbe: an Rennstrecken meist Rot.", en: "First paint colour: usually red at race tracks." } },
    colourB: { type: "color", label: { de: "Farbe 2", en: "Colour 2" }, default: "#eeeee8",
      describe: { de: "Zweite Anstrichfarbe: an Rennstrecken meist Weiß.", en: "Second paint colour: usually white at race tracks." } },
  },
  presets: {
    "race-track": { label: { de: "Rennstrecke", en: "Race track" }, values: { columns: 6, layers: 5, rows: 2, paint: "columns", belt: true } },
    karting: { label: { de: "Kartbahn", en: "Karting track" }, values: { columns: 8, layers: 2, tyreRadius: 0.28, tyreWidth: 0.18, paint: "layers", belt: false, colourA: "#f2c12e", colourB: "#2a62c9" } },
    corner: { label: { de: "Kurve", en: "Corner" }, values: { columns: 7, rows: 2, bend: 60, belt: true } },
    "scrap-pile": { label: { de: "Altreifen", en: "Scrap tyres" }, values: { columns: 3, layers: 3, rows: 2, tyreRadius: 0.36, tyreWidth: 0.24, paint: "none", belt: false } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 30000, drawCalls: 5 },
  build(p) {
    // Tyres are hollow: an effective density gives about 9 kg for a car tyre
    const gummi = material("plastic", "#1d1e1f", 1, 240), farbe = [material("paint", p.colourA, 1, 240), material("paint", p.colourB, 1, 240)];
    const band = material("plastic", "#2b2d30", 1, 1100), metall = material("metal", "#9aa0a6");
    const t = new Parts(), R = p.tyreRadius, w = p.tyreWidth, n = p.columns, H = p.layers * w, ri = 0.62 * R;
    // One tyre lying flat: flat sidewalls, rounded shoulders, the tread outside and the bead round the hole
    const reifen = [[ri, 0.02], [ri + 0.03, 0], [R - 0.03, 0], [R, 0.035], [R, w - 0.035], [R - 0.03, w], [ri + 0.03, w], [ri, w - 0.02], [ri, 0.02]] as [number, number][];
    // Columns touch their neighbours: on a bend they sit on an arc of radius ra round a centre in front (+z)
    const bogen = (p.bend * Math.PI) / 180, gerade = bogen < 1e-3;
    const ra = gerade ? 0 : ((n - 1) * 2 * R) / bogen, schritt = gerade ? 0 : 2 * Math.asin(Math.min(1, R / ra));
    const hinten = gerade ? Math.sqrt(3) * R : ra * Math.cos(schritt / 2) + Math.sqrt(3) * R - ra;
    // Position and front direction of column i (fractional between columns) in row j
    const ort = (i: number, j: number) => {
      const m = i - (n - 1) / 2;
      if (gerade) return { x: m * 2 * R, z: -j * hinten, a: 0 };
      const a = m * schritt, r = ra + j * hinten;
      return { x: r * Math.sin(a), z: ra - r * Math.cos(a), a };
    };
    const saeulen: { x: number; z: number; a: number; i: number; j: number }[] = [];
    for (let i = 0; i < n; i++) saeulen.push({ ...ort(i, 0), i, j: 0 });
    if (p.rows > 1) for (let i = 0; i + 1 < n; i++) saeulen.push({ ...ort(i + 0.5, 1), i: i + 1, j: 1 });
    // Centre the footprint on the origin
    const xs = saeulen.map((s) => s.x), zs = saeulen.map((s) => s.z);
    const dx = -(Math.min(...xs) + Math.max(...xs)) / 2, dz = -(Math.min(...zs) + Math.max(...zs)) / 2;
    for (const s of saeulen) {
      const x = s.x + dx, z = s.z + dz;
      for (let k = 0; k < p.layers; k++) {
        const m = p.paint === "none" ? gummi : farbe[(p.paint === "columns" ? s.i : k) % 2];
        t.add(m, turned(reifen, 18, x, k * w, z));
      }
      // A threaded rod down the hole and a flat bar across the top tyre with a nut hold the column together
      t.add(metall, new CylinderGeometry(0.01, 0.01, H + 0.02, 6).translate(x, (H + 0.02) / 2, z));
      t.add(metall, new BoxGeometry(2 * ri + 0.1, 0.008, 0.05).rotateY(-s.a).translate(x, H + 0.004, z));
      t.add(metall, new CylinderGeometry(0.016, 0.016, 0.014, 6).translate(x, H + 0.015, z));
    }
    if (p.belt) {
      // The belt hangs in front of the front row from just above the floor to just under the top, bolted to every tyre
      const y0 = Math.min(0.03, w / 2), h = H - 0.02 - y0, dicke = 0.012;
      if (gerade) t.add(band, rounded((n - 1) * 2 * R + 1.2 * R, h, dicke, 0.004, dx, y0 + h / 2, dz + R + dicke / 2 + 0.001));
      else {
        const rb = ra - R - 0.001, rand = 0.6 * schritt, a0 = -((n - 1) / 2) * schritt - rand, a1 = -a0;
        t.add(band, stave(() => rb, h, a0 - Math.PI / 2, a1 - Math.PI / 2, dicke, 1, 4 * n).translate(dx, y0, dz + ra));
      }
      for (const s of saeulen) if (s.j === 0) for (let k = 0; k < p.layers; k++) {
        const x = s.x + dx, z = s.z + dz, nx = -Math.sin(s.a), nz = Math.cos(s.a), d = R + dicke + 0.006;
        t.add(metall, new CylinderGeometry(0.018, 0.018, 0.012, 6).rotateX(Math.PI / 2).rotateY(-s.a).translate(x + nx * d, k * w + w / 2, z + nz * d));
      }
    }
    return t.group();
  },
});
