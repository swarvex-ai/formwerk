import { circle, legibility, line, type Pt } from "../../core/vector";
import { area, defineIcon, detail, paint, type Part } from "../define";
import { largest, turn } from "../shared";

export const basketballIcon = defineIcon({
  id: "basketball-icon", category: "objects",
  title: { de: "Basketball", en: "Basketball" },
  description: {
    de: "Ein Basketball mit seinen Nähten, einem Kreuz und zwei Bögen an den Seiten: für Basketball, Ballsport, Sporthallen, Vereine und Spielpläne.",
    en: "A basketball with its seams, a cross and two curves at the sides: for basketball, ball games, sports halls, clubs and fixtures.",
  },
  params: {
    curve: { type: "number", min: 0.38, max: 0.5, step: 0.02, default: 0.44, label: { de: "Bögen", en: "Curves" },
      describe: { de: "Wo die Bögen an den Seiten die waagrechte Naht kreuzen, als Anteil vom Halbmesser: 0,38 nah an der Mitte, 0,44 üblich, 0,5 weiter außen.", en: "Where the side curves cross the level seam, as a share of the radius: 0.38 close to the middle, 0.44 usual, 0.5 further out." } },
    tilt: { type: "number", min: 0, max: 45, step: 5, default: 20, unit: "°", label: { de: "Drehung", en: "Tilt" },
      describe: { de: "Wie weit die Nähte im Uhrzeigersinn gedreht sind: 0° ein aufrechtes Kreuz, 20° üblich, 45° ein schräges Kreuz.", en: "How far the seams are turned clockwise: 0° an upright cross, 20° usual, 45° a slanted cross." } },
    seams: { type: "choice", options: ["classic", "cross"], default: "classic", label: { de: "Nähte", en: "Seams" },
      labels: { classic: { de: "Klassisch", en: "Classic" }, cross: { de: "Kreuz", en: "Cross" } },
      describe: { de: "Klassisch: das Kreuz und zwei Bögen an den Seiten; Kreuz: nur die beiden geraden Nähte. Wo der Strich keinen Platz lässt, fallen die Bögen weg.", en: "Classic: the cross and two curves at the sides; cross: only the two straight seams. The curves are left out where a bold stroke leaves no room." } },
  },
  presets: {
    ball: { label: { de: "Ball", en: "Ball" }, values: { seams: "classic" } },
    streetball: { label: { de: "Streetball", en: "Streetball" }, values: { curve: 0.4, tilt: 35, style: "duotone" } },
    simple: { label: { de: "Schlicht", en: "Simple" }, values: { seams: "cross", tilt: 0 } },
    team: { label: { de: "Mannschaft", en: "Team" }, values: { curve: 0.48, tilt: 25, style: "filled" } },
  },
  build(p, pen) {
    const w = pen.width;
    const bild = (R: number, boegen: boolean): Part[] => {
      // Ball around (0, 0), screen y down. The seams end where their round caps reach a little into the rim, so they join it
      // in outline; in the filled style their cuts run on into the rim and leave 1.1 units of it whole
      const e = R - w + (p.style === "filled" ? Math.max(0, w - 1.1) : 0.6), seiten: Pt[][] = [[[0, -e], [0, e]], [[-e, 0], [e, 0]]];
      if (boegen) {
        // Each side curve is an arc of a circle that meets the rim at a right angle (no narrow wedges against it), its
        // middle at curve × e from the centre
        const d = (1 + p.curve ** 2) / (2 * p.curve), r = Math.sqrt(d * d - 1), von = Math.atan2(Math.sqrt(1 - 1 / (d * d)), 1 / d - d);
        for (const s of [-1, 1]) {
          seiten.push(Array.from({ length: 17 }, (_, i): Pt => {
            const a = von + ((2 * Math.PI - 2 * von) * i) / 16;
            return [s * e * (d + r * Math.cos(a)), e * r * Math.sin(a)];
          }));
        }
      }
      return [area(circle([0, 0], R)), ...seiten.map((n) => detail(line(...turn(n, p.tilt, [0, 0]))))];
    };
    // Where the curves leave too little paper at 24 px, the cross alone
    for (const boegen of p.seams === "classic" ? [true, false] : [false]) {
      const teile = largest(4, 11, pen, (R) => bild(R, boegen));
      if (!boegen || !legibility(paint(teile, p.style, pen), pen)) return teile;
    }
    return [];
  },
});
