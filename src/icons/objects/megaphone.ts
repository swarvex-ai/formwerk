import { arc, line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, fits, inkRadius, largest, solidTip, turn } from "../shared";

export const megaphone = defineIcon({
  id: "megaphone", category: "objects",
  title: { de: "Megafon", en: "Megaphone" },
  description: {
    de: "Ein Megafon mit Trichter, Mundstück und Griff, mit bis zu drei Schallwellen vor der Öffnung; für Durchsagen, Ankündigungen, Werbung, Zirkus und Sport.",
    en: "A megaphone with a horn, a mouthpiece and a grip, with up to three sound waves in front of the opening; for announcements, news, marketing, circus and sport.",
  },
  params: {
    mouth: { type: "number", min: 0.6, max: 1, step: 0.05, default: 0.8, label: { de: "Öffnung", en: "Mouth" },
      describe: { de: "Höhe der Trichteröffnung als Anteil der Trichterlänge: 0,6 schlank, 0,8 üblich, 1 weit ausgestellt.", en: "Height of the horn's opening as a share of the horn's length: 0.6 slender, 0.8 usual, 1 widely flared." } },
    tilt: { type: "number", min: 0, max: 30, step: 5, default: 15, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie weit die Öffnung nach oben zeigt, in Grad: 0 waagrecht, 15 üblich, 30 steil nach oben.", en: "How far the opening points upwards, in degrees: 0 level, 15 usual, 30 steeply up." } },
    waves: { type: "integer", min: 0, max: 3, default: 2, label: { de: "Wellen", en: "Waves" },
      describe: { de: "Zahl der Schallwellen vor der Öffnung, 0 bis 3; bei kräftigem Strich werden es automatisch weniger, damit sie ins Raster passen.", en: "Number of sound waves in front of the opening, 0 to 3; with a heavy stroke fewer are drawn so they fit the grid." } },
    grip: { type: "boolean", default: true, label: { de: "Griff", en: "Grip" },
      describe: { de: "Der Pistolengriff unter dem Trichter; ohne ihn ist es ein einfaches Sprachrohr.", en: "The pistol grip under the horn; without it, it is a plain speaking trumpet." } },
  },
  presets: {
    announce: { label: { de: "Durchsage", en: "Announcement" }, values: { waves: 3, tilt: 10 } },
    cheer: { label: { de: "Anfeuern", en: "Cheer" }, values: { grip: false, mouth: 0.95, tilt: 25, waves: 1 } },
    quiet: { label: { de: "Ohne Ton", en: "Silent" }, values: { waves: 0, tilt: 0, style: "filled" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, step = pen.width + CLEAR;
    const make = (n: number) => (h: number): Part[] => {
      // The horn opens towards +x from its throat at (0, 0): the throat keeps paper inside it at every stroke
      const t = Math.max(0.12 * h, hw + 0.8), m = Math.max((p.mouth * h) / 2, t + 1), L = h;
      const horn: Pt[] = [[0, -t], [L, -m], [L, m], [0, t]];
      const kurz = Math.max(0.12 * h, 1.4), halb = Math.max(0.65 * t, 0.7);
      // The opening's corners are acute: solid inside, so no sliver of paper is left in them
      const teile: Part[] = [area(polygon(...horn)), dot(solidTip(horn[0], horn[1], horn[2], pen)), dot(solidTip(horn[1], horn[2], horn[3], pen)), dot(polygon([-kurz, -halb], [0.5, -halb], [0.5, halb], [-kurz, halb]))];
      if (p.grip) {
        // The grip leaves the underside of the horn along its normal (down and a little back): its cap then ends at the
        // inside of the wall, and the joint leaves no pinhole
        const gx = 0.28 * L, gy = t + ((m - t) * gx) / L, l = Math.hypot(L, m - t), nx = -(m - t) / l, ny = L / l, g = 0.32 * h;
        teile.push(stroke(line([gx, gy], [gx + nx * g, gy + ny * g])));
      }
      // Waves around a point inside the horn, each clear of the opening's corners by one stroke and a gap
      const spread = 70, c = Math.cos((spread / 2) * Math.PI / 180);
      const cx = L - 0.25 * m;
      const ecke = 90 - (Math.atan2(m - t, L) * 180) / Math.PI, r1 = (L + step + inkRadius(pen, ecke) - hw - cx) / c;
      for (let i = 0; i < n; i++) teile.push(stroke(arc([cx, 0], r1 + i * step, 90 - spread / 2, 90 + spread / 2)));
      // Tilted up about the throat: turn() turns clockwise, so the opening rises with -tilt
      return teile.map((q) => {
        const f = q.shape;
        if (f.kind === "line") return { ...q, shape: { ...f, points: turn(f.points, -p.tilt, [0, 0]) } };
        if (f.kind === "arc") return { ...q, shape: { ...f, c: turn([f.c], -p.tilt, [0, 0])[0], from: f.from - p.tilt, to: f.to - p.tilt } };
        return q;
      });
    };
    // Waves give way before the horn gets smaller than 10
    let n = p.waves;
    while (n > 0 && !fits(make(n)(10), pen)) n--;
    return largest(10, 22, pen, make(n));
  },
});
