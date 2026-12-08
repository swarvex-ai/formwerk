import { BoxGeometry, BufferGeometry, CircleGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

// The tenpin outline as height and radius in parts of the pin's height (after the regulation pin: 38.1 cm tall,
// 12.1 cm across the belly at 11.4 cm, 4.6 cm across the neck at 25.4 cm, 6.5 cm across the head at 34.3 cm)
const UMRISS: [number, number][] = [
  [0, 0.059], [0.02, 0.078], [0.06, 0.11], [0.12, 0.142], [0.2, 0.158], [0.3, 0.155], [0.4, 0.13], [0.5, 0.093],
  [0.58, 0.068], [0.64, 0.059], [0.7, 0.06], [0.78, 0.072], [0.86, 0.085], [0.92, 0.083], [0.96, 0.07], [0.985, 0.045], [1, 0],
];
// Two stripes round the neck, as heights in parts of the pin's height
const STREIFEN: [number, number][] = [[0.6, 0.625], [0.655, 0.68]];

// Radius at a height (0 to 1) by a smooth curve between the outline points
function radius(y: number): number {
  for (let i = 0; i < UMRISS.length - 1; i++) {
    const [y0, r0] = UMRISS[i], [y1, r1] = UMRISS[i + 1];
    if (y > y1) continue;
    const t = (y - y0) / (y1 - y0);
    const m0 = i > 0 ? (r1 - UMRISS[i - 1][1]) / (y1 - UMRISS[i - 1][0]) : (r1 - r0) / (y1 - y0);
    const m1 = i < UMRISS.length - 2 ? (UMRISS[i + 2][1] - r0) / (UMRISS[i + 2][0] - y0) : (r1 - r0) / (y1 - y0);
    // Cubic Hermite between the points, with slopes from the neighbours
    const d = y1 - y0, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * r0 + (t3 - 2 * t2 + t) * d * m0 + (-2 * t3 + 3 * t2) * r1 + (t3 - t2) * d * m1;
  }
  return 0;
}

export const bowlingPins = defineAsset({
  id: "bowling-pins", category: "props",
  title: { de: "Bowlingpins", en: "Bowling pins" },
  description: {
    de: "Bowlingpins wie am Ende einer Bowlingbahn: weiße, gedrechselte Pins mit bauchigem Körper, schmalem Hals und rundem Kopf, mit zwei roten Streifen um den Hals, im Dreieck aufgestellt. Einige können umgefallen daneben liegen, wie nach einem Wurf. Für Bowlingcenter, Kegelbahnen, Jahrmärkte und Kinderzimmer.",
    en: "Bowling pins as at the end of a bowling lane: white turned pins with a round belly, a narrow neck and a round head, with two red stripes round the neck, set up in a triangle. Some can lie knocked over beside them, as after a throw. For bowling alleys, skittle lanes, fairs and playrooms.",
  },
  params: {
    count: { type: "integer", label: { de: "Anzahl", en: "Count" }, min: 1, max: 10, default: 10,
      describe: { de: "Wie viele Pins es sind, in der Reihenfolge der Aufstellung von vorn: 1 nur der Kopfpin, 3 die ersten beiden Reihen, 6 drei Reihen, 10 das volle Dreieck.", en: "How many pins there are, in the order of the set-up from the front: 1 only the head pin, 3 the first two rows, 6 three rows, 10 the full triangle." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.15, max: 0.5, step: 0.01, default: 0.38, unit: "m",
      describe: { de: "Höhe eines Pins; die Breite wächst mit: 0,38 m beim Bowling, 0,22 m ein Kinderspiel aus Kunststoff, 0,5 m ein Riesenpin auf dem Jahrmarkt.", en: "Height of one pin; the width grows with it: 0.38 m in bowling, 0.22 m a plastic toy set, 0.5 m a giant pin at a fair." } },
    spacing: { type: "number", label: { de: "Abstand", en: "Spacing" }, min: 0.2, max: 0.45, step: 0.005, default: 0.305, unit: "m",
      describe: { de: "Abstand von Pin zu Pin, Mitte zu Mitte: 0,305 m beim Bowling, 0,2 m ein Kinderspiel, 0,45 m weit gestellt.", en: "Distance from pin to pin, centre to centre: 0.305 m in bowling, 0.2 m a toy set, 0.45 m set wide." } },
    knocked: { type: "integer", label: { de: "Umgefallen", en: "Knocked over" }, min: 0, max: 10, default: 0,
      describe: { de: "Wie viele der Pins umgefallen auf dem Boden liegen statt zu stehen, zufällig gewählt: 0 alle stehen, 7 drei bleiben für einen Spare, 10 ein Strike.", en: "How many of the pins lie knocked over on the floor instead of standing, chosen at random: 0 all stand, 7 three are left for a spare, 10 a strike." } },
    deck: { type: "boolean", label: { de: "Pindeck", en: "Pin deck" }, default: false,
      describe: { de: "An: die Pins stehen auf einem Stück Bahn aus hellem Ahorn mit einem dunklen Punkt unter jedem Platz. Aus: die Pins stehen auf dem Boden.", en: "On: the pins stand on a piece of lane in light maple with a dark spot under every place. Off: the pins stand on the floor." } },
    stripes: { type: "boolean", label: { de: "Streifen", en: "Stripes" }, default: true,
      describe: { de: "An: zwei Streifen um den Hals jedes Pins. Aus: schlichte Pins in einer Farbe.", en: "On: two stripes round the neck of every pin. Off: plain pins in one colour." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#f4f2ec",
      describe: { de: "Farbe der Pins: Weiß #f4f2ec wie beim Bowling, Gelb #e8c02a oder Blau #3a6ec8 bei einem Kinderspiel.", en: "Colour of the pins: white #f4f2ec as in bowling, yellow #e8c02a or blue #3a6ec8 in a toy set." } },
    stripe: { type: "color", label: { de: "Streifenfarbe", en: "Stripe colour" }, default: "#c8302a",
      describe: { de: "Farbe der Halsstreifen: Rot #c8302a wie beim Bowling, Blau #2a4ea8, Schwarz #222222.", en: "Colour of the neck stripes: red #c8302a as in bowling, blue #2a4ea8, black #222222." } },
  },
  presets: {
    spare: { label: { de: "Spare", en: "Spare" }, values: { knocked: 7 } },
    strike: { label: { de: "Strike", en: "Strike" }, values: { knocked: 10, deck: true } },
    lane: { label: { de: "Bahnende", en: "Lane end" }, values: { deck: true } },
    toy: { label: { de: "Kinderkegel", en: "Toy set" }, values: { count: 6, height: 0.22, spacing: 0.2, colour: "#e8c02a", stripe: "#2a4ea8" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p, seed) {
    // Pins are maple under a plastic coat, 1.5 kg at 38 cm: drawn solid, an effective density for their mass
    const lack = material("plastic", p.colour, 1, 800), rot = material("paint", p.stripe, 1, 800, { plain: true });
    const ahorn = material("wood", "#d8b47a", 1, 650, { grain: "z" }), punkt = material("paint", "#5a3a28", 1, 600, { plain: true });
    const t = new Parts();
    const z = rng(seed);
    const n = p.count, h = p.height, a = p.spacing, seg = 20;
    const rmax = 0.158 * h;
    // The pin as one lathe profile, sampled densely so the stripes can lie on it
    const pin = (): BufferGeometry => turned(Array.from({ length: 33 }, (_, i) => [radius(i / 32) * h, (i / 32) * h] as [number, number]), seg);
    const band = (y0: number, y1: number): BufferGeometry =>
      turned(Array.from({ length: 5 }, (_, i) => { const y = y0 + ((y1 - y0) * i) / 4; return [radius(y) * h + 0.0006, y * h] as [number, number]; }), seg);

    // The places: pin 1 in front, the rows behind it from left to right (pins 2–3, 4–6, 7–10)
    const reihe = (a * Math.sqrt(3)) / 2;
    const plaetze: { x: number; z: number }[] = [];
    for (let k = 0; k < 4; k++) for (let i = 0; i <= k; i++) plaetze.push({ x: (i - k / 2) * a, z: -k * reihe });
    const benutzt = plaetze.slice(0, n).map((q) => ({ ...q }));
    // The origin under the middle of the triangle the pins stand on
    const xs = benutzt.map((q) => q.x), zs = benutzt.map((q) => q.z);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    for (const q of benutzt) { q.x -= cx; q.z -= cz; }

    // The deck: a piece of maple lane under the places, with a dark spot under each
    const dick = p.deck ? 0.02 : 0;
    const breit = Math.max(1.06, 3 * a + 2 * rmax + 0.2), tief = 3 * reihe + 2 * rmax + 0.3, mitte = -3 * reihe / 2 - cz;
    if (p.deck) {
      t.add(ahorn, new BoxGeometry(breit, dick, tief).translate(0, dick / 2, mitte));
      for (const q of plaetze) t.add(punkt, new CircleGeometry(Math.min(0.026, 0.36 * rmax), 16).rotateX(-Math.PI / 2).translate(q.x - cx, dick + 0.0004, q.z - cz));
    }

    // Which pins lie: a random choice of the places
    const liegt = new Set<number>();
    const offen = benutzt.map((_, i) => i);
    for (let k = 0; k < Math.min(p.knocked, n); k++) liegt.add(offen.splice(Math.floor(z() * offen.length), 1)[0]);

    // A lying pin rests on its belly and its head: the tilt that lets both touch the floor
    const kopf = 0.085 * h, lang = 0.86 * h - 0.2 * h;
    const neig = Math.asin((rmax - kopf) / lang);
    const stehend = benutzt.filter((_, i) => !liegt.has(i));
    const gelegt: { x0: number; z0: number; x1: number; z1: number }[] = [];
    // Distance from a point to a segment, to keep a lying pin clear of the standing ones and of each other
    const abstand = (px: number, pz: number, s: { x0: number; z0: number; x1: number; z1: number }) => {
      const dx = s.x1 - s.x0, dz = s.z1 - s.z0, l2 = dx * dx + dz * dz;
      const u = Math.max(0, Math.min(1, ((px - s.x0) * dx + (pz - s.z0) * dz) / l2));
      return Math.hypot(px - s.x0 - u * dx, pz - s.z0 - u * dz);
    };
    for (const i of [...liegt].sort((u, v) => u - v)) {
      const q = benutzt[i];
      // Try directions and shifts and keep the one with the most room (a belly is rmax round, two need 2 rmax)
      let best = { w: 0, dx: 0, dz: 0, frei: -Infinity };
      for (let v = 0; v < 48; v++) {
        const w = z() * 2 * Math.PI, r = z() * Math.max(0.8 * a, 0.9 * h), sx = Math.cos(z() * 2 * Math.PI) * r, sz = Math.sin(z() * 2 * Math.PI) * r;
        const fx = Math.cos(w), fz = -Math.sin(w);
        const s = { x0: q.x + sx, z0: q.z + sz, x1: q.x + sx + fx * h, z1: q.z + sz + fz * h };
        let frei = Infinity;
        for (const o of stehend) frei = Math.min(frei, abstand(o.x, o.z, s) - 2 * rmax);
        for (const o of gelegt) for (let k = 0; k <= 4; k++) frei = Math.min(frei, abstand(o.x0 + ((o.x1 - o.x0) * k) / 4, o.z0 + ((o.z1 - o.z0) * k) / 4, s) - 2 * rmax);
        // On the deck, a lying pin stays on it
        if (p.deck) for (const [ex, ez] of [[s.x0, s.z0], [s.x1, s.z1]]) frei = Math.min(frei, breit / 2 - Math.abs(ex) - rmax, tief / 2 - Math.abs(ez - mitte) - rmax);
        if (frei > best.frei) best = { w, dx: sx, dz: sz, frei };
      }
      const fx = Math.cos(best.w), fz = -Math.sin(best.w);
      gelegt.push({ x0: q.x + best.dx, z0: q.z + best.dz, x1: q.x + best.dx + fx * h, z1: q.z + best.dz + fz * h });
      const lege = (g: BufferGeometry) => g.rotateZ(-Math.PI / 2 - neig).rotateY(best.w).translate(q.x + best.dx, 0, q.z + best.dz);
      const g = lege(pin());
      g.computeBoundingBox();
      const hoch = dick - g.boundingBox!.min.y;
      t.add(lack, g.translate(0, hoch, 0));
      if (p.stripes) for (const [y0, y1] of STREIFEN) t.add(rot, lege(band(y0, y1)).translate(0, hoch, 0));
    }
    for (const q of stehend) {
      t.add(lack, pin().translate(q.x, dick, q.z));
      if (p.stripes) for (const [y0, y1] of STREIFEN) t.add(rot, band(y0, y1).translate(q.x, dick, q.z));
    }
    return t.group();
  },
});
