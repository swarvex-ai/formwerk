import { SphereGeometry } from "three";
import { material } from "../../materials";
import { rng } from "../../core/rng";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const gumballMachine = defineAsset({
  id: "gumball-machine", category: "props",
  title: { de: "Kaugummiautomat", en: "Gumball machine" },
  description: {
    de: "Ein Kaugummiautomat für Süßwarenläden, Kioske, Spielhallen und Flure: eine Glaskugel voller bunter Kaugummikugeln auf einem lackierten Gussgehäuse, rund oder eckig, vorn eine Chromplatte mit Drehgriff und darunter der Ausgabeschacht mit Klappe, oben ein Deckel mit Knauf, auf einer Säule mit Fuß oder für die Theke.",
    en: "A gumball machine for sweet shops, kiosks, arcades and hallways: a glass globe full of bright gumballs on a painted cast body, round or square, at the front a chrome plate with a turning crank and below it the chute with a flap, on top a lid with a knob, on a pedestal with a foot or for the counter.",
  },
  params: {
    globe: { type: "number", label: { de: "Kugeldurchmesser", en: "Globe diameter" }, min: 0.22, max: 0.36, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Durchmesser der Glaskugel: 0,22 m ein kleiner Thekenautomat, 0,3 m üblich, 0,36 m ein großer Automat.", en: "Diameter of the glass globe: 0.22 m a small counter machine, 0.3 m usual, 0.36 m a big machine." } },
    stand: { type: "number", label: { de: "Säule", en: "Pedestal" }, min: 0, max: 0.9, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Höhe der Säule mit Fuß unter dem Gehäuse: 0 steht der Automat auf der Theke, 0,7 m üblich im Laden, 0,9 m ein hoher Ständer.", en: "Height of the pedestal with its foot under the body: 0 the machine stands on a counter, 0.7 m usual in a shop, 0.9 m a tall stand." } },
    body: { type: "choice", label: { de: "Gehäuse", en: "Body" }, options: ["round", "square"], default: "round",
      labels: { round: { de: "Rund", en: "Round" }, square: { de: "Eckig", en: "Square" } },
      describe: { de: "Rund: ein gedrehtes Gussgehäuse, unten breit wie eine Glocke; eckig: ein Kasten mit runden Kanten.", en: "Round: a turned cast body, wide at the bottom like a bell; square: a box with rounded edges." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0.15, max: 1, step: 0.01, default: 0.75,
      describe: { de: "Wie hoch die Kugeln in der Glaskugel liegen: 0,15 fast leer, 0,75 gut gefüllt, 1 bis unter den Deckel.", en: "How high the gumballs lie in the globe: 0.15 nearly empty, 0.75 well filled, 1 up to the lid." } },
    ball: { type: "number", label: { de: "Kugelgröße", en: "Gumball size" }, min: 0.024, max: 0.035, step: 0.001, default: 0.025, unit: "m",
      describe: { de: "Durchmesser einer Kaugummikugel: 0,024 m klein, 0,025 m üblich (ein Zoll), 0,035 m große Kugeln.", en: "Diameter of one gumball: 0.024 m small, 0.025 m usual (one inch), 0.035 m big balls." } },
    share: { type: "number", label: { de: "Anteil zweite Farbe", en: "Second colour share" }, min: 0, max: 1, step: 0.01, default: 0.5,
      describe: { de: "Anteil der Kugeln in der zweiten Farbe: 0 alle in der ersten, 0,5 halb und halb, 1 alle in der zweiten.", en: "Share of the gumballs in the second colour: 0 all in the first, 0.5 half and half, 1 all in the second." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Body colour" }, default: "#c8242b",
      describe: { de: "Lackfarbe von Gehäuse, Deckel und Säule: Rot #c8242b, Dunkelgrün #24573a, Schwarz #1e1e22, Creme #ece2c6.", en: "Paint colour of the body, lid and pedestal: red #c8242b, dark green #24573a, black #1e1e22, cream #ece2c6." } },
    first: { type: "color", label: { de: "Erste Kugelfarbe", en: "First gumball colour" }, default: "#f2c230",
      describe: { de: "Farbe der ersten Kaugummikugeln: Gelb #f2c230, Rot #e0373a, Weiß #f4f1ea, Rosa #f08cb4.", en: "Colour of the first gumballs: yellow #f2c230, red #e0373a, white #f4f1ea, pink #f08cb4." } },
    second: { type: "color", label: { de: "Zweite Kugelfarbe", en: "Second gumball colour" }, default: "#3a8ee0",
      describe: { de: "Farbe der zweiten Kaugummikugeln: Blau #3a8ee0, Grün #4cc45a, Orange #f28a2e, Lila #8a5ad0.", en: "Colour of the second gumballs: blue #3a8ee0, green #4cc45a, orange #f28a2e, purple #8a5ad0." } },
  },
  presets: {
    "sweet-shop": { label: { de: "Süßwarenladen", en: "Sweet shop" }, values: { stand: 0.75, fill: 0.85, first: "#e0373a", second: "#f4f1ea" } },
    "counter-top": { label: { de: "Auf der Theke", en: "Counter top" }, values: { stand: 0, globe: 0.24, body: "square", colour: "#24573a", first: "#4cc45a", second: "#f28a2e", share: 0.4 } },
    "nearly-empty": { label: { de: "Fast leer", en: "Nearly empty" }, values: { fill: 0.2, colour: "#1e1e22", first: "#f08cb4", second: "#8a5ad0" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 30000, drawCalls: 5 },
  build(p, seed) {
    // Five draw calls: the paint (body, lid, pedestal), the chrome, the glass and the gumballs in two colours.
    // A cast body that is hollow inside and a glass globe 4 mm thick drawn solid: effective densities
    const lack = material("paint", p.colour, 1, 600), chrom = material("metal", "#d6d9de");
    const glas = material("glass", "#e4f0f2", 1, 200);
    const kugel = [material("plastic", p.first), material("plastic", p.second)];
    const t = new Parts();
    const R = p.globe / 2, S = p.stand, hb = 0.8 * R;

    // The pedestal: a round foot, a column and a flange under the body
    if (S > 0) {
      const F = Math.max(0.16, 1.05 * R), c = 0.03;
      t.add(lack, turned([[0.001, 0], [F, 0], [F, 0.015], [0.8 * F, 0.04], [0.3 * F, 0.065], [c, 0.09], [c, S - 0.04], [0.45 * R, S - 0.015], [0.45 * R, S], [0.001, S]], 32));
    }

    // The body: a turned bell or a rounded box, with a ring on top that holds the globe
    const mund = 0.6 * R;
    if (p.body === "round") {
      t.add(lack, turned([[0.001, 0], [0.74 * R, 0], [0.74 * R, 0.05 * R], [0.68 * R, 0.14 * R], [0.58 * R, 0.45 * R], [0.56 * R, 0.62 * R],
        [0.66 * R, hb - 0.08 * R], [0.66 * R, hb], [mund - 0.02 * R, hb], [0.001, hb - 0.02 * R]], 40, 0, S, 0));
    } else {
      t.add(lack, rounded(1.36 * R, hb - 0.08 * R, 1.36 * R, 0.06 * R, 0, S + (hb - 0.08 * R) / 2, 0, 2));
      t.add(lack, turned([[0.001, hb - 0.09 * R], [0.66 * R, hb - 0.09 * R], [0.66 * R, hb], [mund - 0.02 * R, hb], [0.001, hb - 0.02 * R]], 40, 0, S, 0));
    }
    // The front of the body where the plate sits: the bell's radius at that height, or the box face
    const yp = S + 0.42 * hb, zf = p.body === "round" ? 0.58 * R : 0.68 * R;

    // The globe resting in the ring, and the lid on its top with a chrome knob
    const gy = S + hb + Math.sqrt(R * R - mund * mund);
    t.add(glas, new SphereGeometry(R, 36, 24).translate(0, gy, 0));
    const lr = 0.42 * R, ly = gy + Math.sqrt(R * R - lr * lr) - 0.01 * R;
    t.add(lack, turned([[0.001, 0], [lr + 0.02 * R, 0], [lr + 0.02 * R, 0.06 * R], [0.34 * R, 0.13 * R], [0.12 * R, 0.17 * R], [0.001, 0.17 * R]], 32, 0, ly, 0));
    t.add(chrom, new SphereGeometry(0.07 * R, 14, 8).translate(0, ly + 0.2 * R, 0));

    // The coin plate on the front with the crank: a hub and a bar with two grips; the chute below it with its flap
    const pw = 0.5 * R, ph = 0.42 * R;
    t.add(chrom, rounded(pw, ph, 0.14 * R, 0.02 * R, 0, yp + 0.05 * R, zf - 0.03 * R, 2));
    const zv = zf + 0.04 * R, yc = yp + 0.1 * R;
    t.add(chrom, turned([[0.001, 0], [0.1 * R, 0], [0.1 * R, 0.04 * R], [0.06 * R, 0.07 * R], [0.06 * R, 0.1 * R], [0.001, 0.1 * R]], 24).rotateX(Math.PI / 2).translate(0, yc, zv));
    t.add(chrom, rounded(0.42 * R, 0.06 * R, 0.04 * R, 0.02 * R, 0, yc, zv + 0.12 * R, 2));
    for (const s of [-1, 1]) t.add(chrom, turned([[0.001, 0], [0.035 * R, 0], [0.04 * R, 0.06 * R], [0.03 * R, 0.1 * R], [0.001, 0.1 * R]], 12).rotateX(Math.PI / 2).translate(s * 0.18 * R, yc, zv + 0.14 * R));
    const ch = 0.2 * R, cy = yp - ph / 2 - 0.01 * R;
    t.add(chrom, rounded(0.34 * R, ch, 0.2 * R, 0.03 * R, 0, cy, zf - 0.01 * R, 2));
    t.add(chrom, rounded(0.3 * R, 0.16 * R, 0.012 * R, 0.005 * R, 0, cy - 0.01 * R, zf + 0.095 * R, 1));

    // The gumballs: only the outer layer against the glass and the top of the pile are drawn (the core is hidden).
    // A Fibonacci shell up to the fill height, and a hexagonal layer on top whose balls sit a little higher or lower
    const r = rng(seed), rb = p.ball / 2, Ri = R - 0.004 - rb;
    const lo = gy - Ri, top = Math.min(gy + 0.8 * Ri, lo + p.fill * 1.8 * Ri), hide = S + hb - 0.02 * R;
    const at: [number, number, number][] = [];
    const ball = (x: number, y: number, z: number) => {
      at.push([x, y, z]);
      t.add(kugel[r() < p.share ? 1 : 0], new SphereGeometry(rb, 7, 4).translate(x, y, z));
    };
    const n = Math.floor((4 * Math.PI * Ri * Ri) / (4.6 * rb * rb)), ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const v = 1 - (2 * (i + 0.5)) / n, s = Math.sqrt(1 - v * v), a = i * ga, y = gy - Ri * v;
      if (y > top - rb || y < hide) continue;
      ball(Ri * s * Math.cos(a), y, Ri * s * Math.sin(a));
    }
    // The top layer, kept clear of the shell balls
    const shell = at.length, rt = Math.sqrt(Math.max(0, Ri * Ri - (top - gy) ** 2)), dx = 2.1 * rb, dz = dx * Math.sqrt(3) / 2;
    for (let j = -Math.ceil(rt / dz); j <= Math.ceil(rt / dz); j++) for (let i = -Math.ceil(rt / dx) - 1; i <= Math.ceil(rt / dx) + 1; i++) {
      const x = (i + (j & 1 ? 0.5 : 0)) * dx, z = j * dz, y = top - rb * (0.2 + 0.5 * r());
      if (Math.hypot(x, y - gy, z) > Ri) continue;
      let frei = true;
      for (let k = 0; k < shell && frei; k++) frei = Math.hypot(at[k][0] - x, at[k][1] - y, at[k][2] - z) >= 2.02 * rb;
      if (frei) ball(x, y, z);
    }
    return t.group();
  },
});
