import { BoxGeometry, BufferGeometry, CylinderGeometry, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

// The front leans back by this angle for every size, so the pendulum swings about one fixed axis: the front's normal
const LEAN = (6 * Math.PI) / 180;

/** A four-sided block from a bottom rectangle to a top one: x half widths, z from back to front, y from y0 to y1 */
const block = (y0: number, y1: number, bottom: [number, number, number], top: [number, number, number]): BufferGeometry => {
  const g = new BoxGeometry(1, 1, 1), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const [w, back, front] = pos.getY(i) > 0 ? top : bottom;
    pos.setXYZ(i, pos.getX(i) * 2 * w, pos.getY(i) > 0 ? y1 : y0, back + (pos.getZ(i) + 0.5) * (front - back));
  }
  g.computeVertexNormals();
  return g;
};

export const metronome = defineAsset({
  id: "metronome", category: "props",
  title: { de: "Metronom", en: "Metronome" },
  description: {
    de: "Ein mechanisches Metronom für Klavier, Musikzimmer, Schreibtisch und Unterricht: ein Holzgehäuse in Pyramidenform auf einem Sockel, vorn eine helle Skala, davor das Pendel mit seinem verschiebbaren Gewicht und an der Seite der Aufziehschlüssel. Das Pendel schwingt als bewegliches Teil „pendulum“.",
    en: "A mechanical metronome for a piano, a music room, a desk or a lesson: a wooden pyramid case on a plinth, a light scale on the front, the pendulum with its sliding weight in front of it and the winding key at the side. The pendulum swings as the movable part \"pendulum\".",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.18, max: 0.3, step: 0.01, default: 0.23, unit: "m",
      describe: { de: "Höhe des Gehäuses mit der Spitze: 0,18 m ein kleines Reisemetronom, 0,23 m üblich, 0,3 m ein großes altes Metronom.", en: "Height of the case with its top: 0.18 m a small travel metronome, 0.23 m usual, 0.3 m a large old metronome." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.1, max: 0.16, step: 0.01, default: 0.12, unit: "m",
      describe: { de: "Breite des Gehäuses unten; die Tiefe ist drei Viertel davon: 0,1 m schmal, 0,12 m üblich, 0,16 m breit und schwer.", en: "Width of the case at the bottom; the depth is three quarters of it: 0.1 m narrow, 0.12 m usual, 0.16 m wide and heavy." } },
    taper: { type: "number", label: { de: "Verjüngung", en: "Taper" }, min: 0.3, max: 0.7, step: 0.01, default: 0.42,
      describe: { de: "Wie breit das Gehäuse oben ist, als Anteil der Breite unten: 0,3 eine spitze Pyramide, 0,42 üblich, 0,7 fast ein Kasten.", en: "How wide the case is at the top, as a share of its width at the bottom: 0.3 a pointed pyramid, 0.42 usual, 0.7 almost a box." } },
    weight: { type: "number", label: { de: "Gewicht", en: "Weight" }, min: 0, max: 1, step: 0.05, default: 0.5,
      describe: { de: "Wo das Schiebegewicht auf dem Pendel sitzt: 0 ganz unten, das schnellste Tempo (etwa 208 Schläge pro Minute), 0,5 in der Mitte, 1 ganz oben, das langsamste (etwa 40).", en: "Where the sliding weight sits on the pendulum: 0 at the bottom, the fastest tempo (about 208 beats a minute), 0.5 in the middle, 1 at the top, the slowest (about 40)." } },
    top: { type: "choice", label: { de: "Spitze", en: "Top" }, options: ["peak", "flat"],
      labels: { peak: { de: "Spitze", en: "Peak" }, flat: { de: "flach", en: "Flat" } }, default: "peak",
      describe: { de: "Der Abschluss oben: eine kleine Pyramide mit Messingkugel wie an alten Metronomen, oder eine flache Platte wie an heutigen.", en: "The top of the case: a small pyramid with a brass ball as on old metronomes, or a flat plate as on modern ones." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a3420",
      describe: { de: "Farbe des Gehäuses: Nussbaum #5a3420, Mahagoni #6a2e1e, Eiche #9a7448, schwarz lackiert #1a1816.", en: "Colour of the case: walnut #5a3420, mahogany #6a2e1e, oak #9a7448, black lacquer #1a1816." } },
    metal: { type: "color", label: { de: "Metall", en: "Metal" }, default: "#b8913a",
      describe: { de: "Farbe von Pendel, Gewicht, Schlüssel und Skalenstrichen: Messing #b8913a, Stahl #a8acb0, Chrom #d0d4d8.", en: "Colour of the pendulum, weight, key and scale marks: brass #b8913a, steel #a8acb0, chrome #d0d4d8." } },
  },
  presets: {
    classic: { label: { de: "Klassisch", en: "Classic" }, values: { top: "peak", wood: "#5a3420" } },
    modern: { label: { de: "Modern", en: "Modern" }, values: { top: "flat", height: 0.2, taper: 0.55, wood: "#1a1816", metal: "#d0d4d8" } },
    tall: { label: { de: "Hoch", en: "Tall" }, values: { height: 0.29, width: 0.11, taper: 0.32, weight: 0.7, wood: "#6a2e1e" } },
  },
  rig: {
    pendulum: { label: { de: "Pendel", en: "Pendulum" }, type: "rotate", axis: [0, Math.sin(LEAN), Math.cos(LEAN)], min: -30, max: 30 },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 2000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    // The case is hollow around the clockwork: lighter than solid wood
    const holz = material("wood", p.wood, 3, 450);
    const blech = material("metal", p.metal, 2);
    const skala = material("paint", "#e6dcc4", 1);
    const W = p.width, D = W * 0.75, tan = Math.tan(LEAN);
    // Plinth, then the case up to its top, then the peak or the flat plate
    const hp = 0.018, kappe = p.top === "peak" ? 0.04 * (W / 0.12) : 0.012;
    const y0 = hp, y1 = p.height - kappe, hc = y1 - y0;
    t.add(holz, rounded(W + 0.016, hp, D + 0.016, 0.003, 0, hp / 2, 0));
    const Wt = W * p.taper, front = D / 2 - hc * tan, Dt = Math.max(0.03, D * p.taper);
    const oben: [number, number, number] = [Wt / 2, front - Dt, front];
    t.add(holz, block(y0, y1, [W / 2, -D / 2, D / 2], oben));
    if (p.top === "peak") {
      const mz = front - Dt / 2;
      t.add(holz, block(y1, p.height - 0.006, oben, [Wt * 0.08, mz - Dt * 0.08, mz + Dt * 0.08]));
      t.add(blech, new SphereGeometry(0.008, 10, 6).translate(0, p.height - 0.004, mz));
    } else {
      t.add(holz, rounded(Wt + 0.01, kappe, Dt + 0.01, 0.002, 0, y1 + kappe / 2, front - Dt / 2));
    }
    // Everything on the front is built flat (x across, s up the face, o out of it), then laid onto the leaning face
    const S = hc / Math.cos(LEAN);
    const breite = (s: number) => W + (Wt - W) * (s / S);
    const aufFront = (g: BufferGeometry) => g.rotateX(-LEAN).translate(0, y0, D / 2);
    // The scale: a light plate up the middle of the face with marks on both sides of the pendulum
    const s0 = S * 0.22, s1 = S * 0.9;
    t.add(skala, aufFront(block(s0, s1, [breite(s0) * 0.22, 0, 0.0015], [breite(s1) * 0.22, 0, 0.0015])));
    for (let i = 0; i < 9; i++) {
      const s = s0 + (s1 - s0) * (0.12 + 0.1 * i), b = breite(s) * 0.22;
      for (const k of [-1, 1]) t.add(blech, aufFront(new BoxGeometry(b * 0.4, 0.0015, 0.001).translate(k * b * 0.65, s, 0.002)));
    }
    // Winding key on the right side, low on the case: a shaft and a flat wing
    const yk = y0 + hc * 0.22, xk = (W + (Wt - W) * (yk - y0) / hc) / 2;
    t.add(blech, new CylinderGeometry(0.003, 0.003, 0.014, 8).rotateZ(Math.PI / 2).translate(xk + 0.006, yk, 0));
    t.add(blech, rounded(0.012, 0.024, 0.003, 0.0012, xk + 0.017, yk, 0));
    // Pendulum: a rod from the pivot low on the face up past the scale, a hub, the sliding weight and a tip;
    // it swings about the face's normal through the pivot
    const sp = S * 0.16, st = S * 0.97, o = 0.007;
    const pivot = [0, y0 + sp * Math.cos(LEAN) + o * Math.sin(LEAN), D / 2 - sp * Math.sin(LEAN) + o * Math.cos(LEAN)];
    const pendel = t.moving("pendulum", pivot[0], pivot[1], pivot[2]);
    pendel.add(blech, aufFront(new CylinderGeometry(0.0017, 0.0017, st - sp + 0.012, 8).translate(0, (st + sp - 0.012) / 2, o)));
    pendel.add(blech, aufFront(new CylinderGeometry(0.006, 0.006, 0.005, 12).rotateX(Math.PI / 2).translate(0, sp, o)));
    const sg = sp + (st - sp) * (0.3 + 0.55 * p.weight);
    pendel.add(blech, aufFront(block(sg - 0.011, sg + 0.011, [0.011, o - 0.005, o + 0.005], [0.008, o - 0.004, o + 0.004])));
    pendel.add(blech, aufFront(new SphereGeometry(0.0035, 8, 6).translate(0, st, o)));
    return t.group();
  },
});
