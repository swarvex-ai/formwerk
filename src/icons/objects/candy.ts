import { arc, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const candy = defineIcon({
  id: "candy", category: "objects",
  title: { de: "Bonbon", en: "Candy" },
  description: {
    de: "Ein eingewickeltes Bonbon für Süßigkeiten, Naschen, Belohnungen und den Süßwarenladen: ein rundes oder ovales Bonbon mit zwei gedrehten, gekräuselten Papierenden und auf Wunsch einem Glanz.",
    en: "A wrapped sweet for candy, treats, rewards and the sweet shop: a round or oval sweet with two twisted, crimped wrapper ends and an optional shine.",
  },
  params: {
    shape: { type: "choice", options: ["round", "oval"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "rund", en: "round" }, oval: { de: "oval", en: "oval" } },
      describe: { de: "Ein rundes Bonbon oder ein ovales, das ein Drittel länger als hoch ist.", en: "A round sweet, or an oval one a third longer than it is high." } },
    ends: { type: "number", min: 0.5, max: 1, step: 0.05, default: 0.75, label: { de: "Enden", en: "Ends" },
      describe: { de: "Länge der gedrehten Papierenden als Anteil des Bonbonradius: 0,5 kurz, 0,75 üblich, 1 lang.", en: "Length of the twisted wrapper ends as a share of the sweet's radius: 0.5 short, 0.75 usual, 1 long." } },
    flare: { type: "number", min: 0.6, max: 1, step: 0.05, default: 0.8, label: { de: "Fächer", en: "Flare" },
      describe: { de: "Wie weit sich die Papierenden auffächern, gemessen an ihrer Länge: 0,6 schmal, 0,8 üblich, 1 weit offen.", en: "How far the wrapper ends fan out, measured against their length: 0.6 narrow, 0.8 usual, 1 wide open." } },
    angle: { type: "number", min: 0, max: 45, step: 15, default: 30, unit: "°", label: { de: "Winkel", en: "Angle" },
      describe: { de: "Neigung des Bonbons in Grad: 0 liegend, 30 schräg nach rechts oben, 45 diagonal.", en: "Tilt of the sweet in degrees: 0 lying, 30 rising to the right, 45 diagonal." } },
    pleats: { type: "boolean", default: true, label: { de: "Falten", en: "Pleats" },
      describe: { de: "Gekräuselte Papierenden: eine flache Kerbe in der Mitte jedes Randes.", en: "Crimped wrapper ends: a shallow notch in the middle of each edge." } },
    shine: { type: "boolean", default: false, label: { de: "Glanz", en: "Shine" },
      describe: { de: "Ein kurzer Glanzbogen oben links auf dem Bonbon.", en: "A short arc of shine at the top left of the sweet." } },
  },
  presets: {
    glossy: { label: { de: "Glänzend", en: "Glossy" }, values: { shine: true, angle: 15 } },
    toffee: { label: { de: "Karamell", en: "Toffee" }, values: { shape: "oval", ends: 0.6, flare: 0.7, angle: 0 } },
    party: { label: { de: "Party", en: "Party" }, values: { ends: 1, flare: 1, angle: 45 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, oval = p.shape === "oval";
    const um = (pts: Pt[]) => turn(pts.map(([x, y]): Pt => [12 + x, 12 + y]), -p.angle);
    return largest(1.5, 9, pen, (r): Part[] => {
      // The sweet is an outlined ellipse with half axes a (along) and r (across). Each wrapper end is solid ink: a neck
      // that starts in the outline (the twist) and fans out to an edge, crimped by a notch with pleats.
      // The fan starts beyond the outline's outer edge at the neck, else its side traps a sliver of paper there.
      const a = oval ? r * 4 / 3 : r, nh = Math.max(0.7, 0.35 * r), xe = Math.sqrt(Math.max(0, 1 - (nh / r) ** 2)) * a;
      const x0 = xe + hw + 0.6, xs = xe - 0.5 * hw, L = p.ends * r, H = nh + p.flare * L;
      // The crimp is a shallow notch that starts a short flat in from each tip: a deep one leaves thin horns that
      // break off at 24 px
      const kerbe = (k: number): Pt[] => {
        const x = x0 + L, d = Math.min(0.25 * H, 0.35 * L);
        return [[k * x, -H + 1.6], [k * (x - d), 0], [k * x, H - 1.6]];
      };
      // Each tip is cut off by a short flat (1 back along both edges); a pointed one breaks into a speck at 24 px
      const spitze = (k: number, j: number): Pt[] => {
        const x = x0 + L, sl = Math.hypot(L, H - nh);
        return [[k * (x - L / sl), j * (H - (H - nh) / sl)], [k * x, j * (H - 1)]];
      };
      const ende = (k: number): Part => dot(polygon(...um([
        [k * xs, -nh], [k * x0, -nh], ...spitze(k, -1),
        ...(p.pleats ? kerbe(k) : []),
        ...spitze(k, 1).reverse(), [k * x0, nh], [k * xs, nh],
      ])));
      const koerper: Pt[] = Array.from({ length: 32 }, (_, i) => [a * Math.cos((i * Math.PI) / 16), r * Math.sin((i * Math.PI) / 16)]);
      const teile: Part[] = [area(polygon(...um(koerper))), ende(1), ende(-1)];
      if (p.shine) {
        // Square caps reach out with their corners
        const ecke = pen.corners === "sharp" ? hw * Math.SQRT2 : hw, rho = Math.min(0.6 * r, r - hw - CLEAR - ecke);
        if (rho > 1.2) {
          const c = um([[0, 0]])[0];
          teile.push(detail(arc(c, rho, 250 - p.angle, 350 - p.angle)));
        }
      }
      return teile;
    });
  },
});
