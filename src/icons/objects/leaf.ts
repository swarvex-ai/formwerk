import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, stroke, type Part } from "../define";
import { inkRadius, largest, turn } from "../shared";

/** Distance from p to the segment a–b. */
function abstand(p: Pt, a: Pt, b: Pt): number {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}

export const leaf = defineIcon({
  id: "leaf", category: "objects",
  title: { de: "Blatt", en: "Leaf" },
  description: {
    de: "Ein einzelnes Blatt mit Mittelrippe und kurzem Stiel, schräg und leicht gebogen, für Natur, Umwelt, Pflanzen und Gärten.",
    en: "A single leaf with a midrib and a short stem, tilted and slightly curved, for nature, ecology, plants and gardens.",
  },
  params: {
    breadth: { type: "number", min: 0.35, max: 0.6, step: 0.05, default: 0.45, label: { de: "Breite", en: "Breadth" },
      describe: { de: "Breite des Blatts im Verhältnis zu seiner Länge: 0,35 ein Weidenblatt, 0,45 ein Apfelblatt, 0,6 ein rundes Birkenblatt.", en: "Width of the blade as a share of its length: 0.35 a willow leaf, 0.45 an apple leaf, 0.6 a round birch leaf." } },
    tilt: { type: "number", min: 0, max: 60, step: 5, default: 45, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel des Blatts in Grad, Spitze nach rechts oben: 0 aufrecht, 45 üblich.", en: "Angle of the leaf in degrees, tip towards the top right: 0 upright, 45 usual." } },
    bend: { type: "number", min: 0, max: 0.15, step: 0.05, default: 0.1, label: { de: "Biegung", en: "Bend" },
      describe: { de: "Wie weit Blatt und Mittelrippe zur Seite gebogen sind, im Verhältnis zur Länge: 0 gerade, 0,1 üblich, 0,15 ein stark gebogenes, fallendes Blatt.", en: "How far blade and midrib curve sideways, as a share of the length: 0 straight, 0.1 a usual leaf, 0.15 a strongly curved, falling leaf." } },
    stem: { type: "boolean", default: true, label: { de: "Stiel", en: "Stem" },
      describe: { de: "Ein kurzer Stiel unter dem Blatt, der die Mittelrippe fortsetzt.", en: "A short stem below the blade that continues the midrib." } },
  },
  presets: {
    apple: { label: { de: "Apfelblatt", en: "Apple leaf" }, values: { bend: 0.1 } },
    willow: { label: { de: "Weidenblatt", en: "Willow leaf" }, values: { breadth: 0.35, bend: 0.15 } },
    birch: { label: { de: "Birkenblatt", en: "Birch leaf" }, values: { breadth: 0.6, bend: 0, tilt: 30 } },
    eco: { label: { de: "Öko", en: "Eco" }, values: { tilt: 45, stem: false, style: "filled" } },
  },
  build(p, pen) {
    const N = 20;
    const blatt = (L: number): Part[] => {
      // The centre line from the base (t = 0, bottom) to the tip (t = 1, top), offset sideways by the bend
      const mitte = (t: number): Pt => [p.bend * L * 4 * t * (1 - t), L / 2 - t * L];
      const breite = (t: number) => (p.breadth * L / 2) * Math.sin(Math.PI * t);
      const links: Pt[] = [], rechts: Pt[] = [];
      for (let i = 0; i <= N; i++) {
        // Both sides stand off the centre line at a right angle to it
        const t = i / N, [x, y] = mitte(t), w = breite(t), sx = p.bend * 4 * (1 - 2 * t), n = Math.hypot(1, sx);
        links.push([x - w / n, y - (w * sx) / n]); rechts.push([x + w / n, y + (w * sx) / n]);
      }
      const umriss = [...links, ...rechts.slice(1, -1).reverse()];
      // The tip and the base are solid up to where the blade is wide enough for paper at 24 px (as tipDepth): a
      // piece of the outline itself, cut straight across, so no notch is left beside it
      const weit = pen.width * 1.15 + 1.25, offen = (i: number) => Math.hypot(links[i][0] - rechts[i][0], links[i][1] - rechts[i][1]) >= weit;
      let a = 1, b = N - 1;
      while (a < N / 2 && !offen(a)) a++;
      while (b > N / 2 && !offen(b)) b--;
      const basis = [...links.slice(0, a + 1), ...rechts.slice(1, a + 1).reverse()], spitze = [...links.slice(b, N + 1), ...rechts.slice(b, N).reverse()];
      // The midrib keeps clear of the outline and of both cut edges at every point; points without room are left out
      const frei = pen.width / 2 + inkRadius(pen) + 1.1, rippe: Pt[] = [];
      for (let i = 0; i <= 30; i++) {
        const q = mitte(0.75 * i / 30);
        const d = Math.min(abstand(q, links[a], rechts[a]), abstand(q, links[b], rechts[b]), ...umriss.map((e, k) => abstand(q, e, umriss[(k + 1) % umriss.length])));
        if (d >= frei) rippe.push(q); else if (rippe.length) break;
      }
      const L0 = mitte(0), dir = [mitte(0.02)[0] - L0[0], mitte(0.02)[1] - L0[1]], dl = Math.hypot(dir[0], dir[1]);
      const fuss: Pt = [L0[0] - (dir[0] / dl) * 0.2 * L, L0[1] - (dir[1] / dl) * 0.2 * L];
      const drehen = (pts: Pt[]) => turn(pts, p.tilt, [0, 0]);
      const teile: Part[] = [area(polygon(...drehen(umriss))), dot(polygon(...drehen(basis))), dot(polygon(...drehen(spitze)))];
      // A midrib shorter than 0.3 of the length would read as a dash or an eye: then the blade stays plain
      if (rippe.length > 12) teile.push(detail(line(...drehen(rippe))));
      if (p.stem) teile.push(stroke(line(...drehen([L0, fuss]))));
      return teile;
    };
    return largest(8, 26, pen, blatt);
  },
});
