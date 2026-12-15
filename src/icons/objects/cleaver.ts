import { circle, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, hole, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const cleaver = defineIcon({
  id: "cleaver", category: "objects",
  title: { de: "Hackbeil", en: "Cleaver" },
  description: {
    de: "Ein Hackbeil aus der Metzgerei: eine breite, rechteckige Klinge mit dem Rücken oben und der Schneide unten, der Griff hinten am Rücken, auf Wunsch mit einem Loch zum Aufhängen; für Metzger, Fleisch, Küche, Kochen und Grillen.",
    en: "A butcher's cleaver: a broad rectangular blade with the spine on top and the edge below, the handle at the back of the spine, with a hole for hanging if you like; for butchers, meat, kitchens, cooking and barbecue.",
  },
  params: {
    tilt: { type: "number", min: 0, max: 45, step: 5, default: 35, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Winkel des Beils in Grad: 0 liegt es waagerecht mit dem Griff rechts, 35 die übliche Schräge mit dem Griff nach rechts oben, 45 eine steile Diagonale.", en: "Angle of the cleaver in degrees: 0 it lies level with the handle on the right, 35 the usual slant with the handle up to the right, 45 a steep diagonal." } },
    blade: { type: "number", min: 0.5, max: 0.7, step: 0.05, default: 0.6, label: { de: "Klingenlänge", en: "Blade length" },
      describe: { de: "Länge der Klinge als Anteil der ganzen Länge, der Rest ist der Griff: 0,5 eine kurze Klinge mit langem Griff, 0,6 üblich, 0,7 eine lange Klinge.", en: "Length of the blade as a share of the whole length, the rest is the handle: 0.5 a short blade with a long handle, 0.6 usual, 0.7 a long blade." } },
    depth: { type: "number", min: 0.35, max: 0.55, step: 0.05, default: 0.45, label: { de: "Klingenhöhe", en: "Blade depth" },
      describe: { de: "Höhe der Klinge vom Rücken bis zur Schneide als Anteil der ganzen Länge: 0,35 ein schmales Küchenbeil, 0,45 üblich, 0,55 ein schweres, hohes Fleischerbeil.", en: "Height of the blade from spine to edge as a share of the whole length: 0.35 a slim kitchen cleaver, 0.45 usual, 0.55 a heavy, deep butcher's cleaver." } },
    edge: { type: "choice", options: ["straight", "curved"], default: "curved", label: { de: "Schneide", en: "Edge" },
      labels: { straight: { de: "Gerade", en: "Straight" }, curved: { de: "Gebogen", en: "Curved" } },
      describe: { de: "Gerade: die Schneide läuft parallel zum Rücken; gebogen: sie wölbt sich in der Mitte leicht nach unten und läuft vorne rund aus.", en: "Straight: the edge runs parallel to the spine; curved: it bulges down a little in the middle and rounds off at the front." } },
    hole: { type: "boolean", default: false, label: { de: "Loch", en: "Hole" },
      describe: { de: "An: ein rundes Loch vorne oben in der Klinge, zum Aufhängen am Haken. Aus: die Klinge ist geschlossen.", en: "On: a round hole at the top front of the blade, for hanging on a hook. Off: the blade is closed." } },
  },
  presets: {
    butcher: { label: { de: "Fleischerbeil", en: "Butcher's cleaver" }, values: { depth: 0.55, blade: 0.65, edge: "straight", hole: true } },
    kitchen: { label: { de: "Küchenbeil", en: "Kitchen cleaver" }, values: { depth: 0.35, blade: 0.65 } },
    solid: { label: { de: "Voll", en: "Solid" }, values: { style: "filled", edge: "straight" } },
  },
  build(p, pen) {
    // The handle is wide enough that its outline keeps clear paper inside at every stroke
    const breit = pen.width + 2.2;
    const beil = (L: number): Part[] => {
      // Level, y down: the spine along y = 0 from the blade's front at x = 0 to its back at x = W, the handle beyond it;
      // the whole cleaver turned anticlockwise about the middle of the spine, so the handle rises to the right
      // The hole of radius rl sits d in from the spine and the front, so a blade with a hole is at least 2 d deep and long
      const rl = pen.width / 2 + 0.9, d = rl + pen.width + CLEAR + 0.3;
      const loch = p.hole ? 2 * d + 0.3 : 0, W = Math.max(loch, p.blade * L), H = Math.max(loch, pen.width + 6) + (p.depth - 0.35) * L, f = Math.min(0.8, 0.1 * H);
      // The curved edge rounds up into the front with radius r
      const rund = p.edge === "curved", r = rund ? Math.min(0.2 * W, 0.3 * H) : f;
      const drehen = (pts: Pt[]) => turn(pts, -p.tilt, [W / 2, 0]);
      const klinge: Pt[] = [[f, 0], [W, 0], [W, H]];
      if (rund) {
        // The edge bulges down by a twelfth of the depth between the back and the front corner
        const bauch = H / 12, n = 10;
        for (let i = 1; i < n; i++) klinge.push([W - ((W - r) * i) / n, H + bauch * Math.sin((Math.PI * i) / n)]);
        for (let i = 0; i <= 4; i++) { const a = (Math.PI / 2) * (i / 4); klinge.push([r - r * Math.sin(a), H - r + r * Math.cos(a)]); }
      } else klinge.push([f, H], [0, H - f]);
      klinge.push([0, f]);
      // The handle sits a little below the spine and ends in two cut corners
      const y0 = Math.max(0.6, 0.12 * H), ende = Math.min(breit / 2, 1.2), griff = L - W;
      const teile: Part[] = [
        area(polygon(...drehen(klinge))),
        area(polygon(...drehen([[W, y0], [W + griff - ende, y0], [W + griff, y0 + ende], [W + griff, y0 + breit - ende], [W + griff - ende, y0 + breit], [W, y0 + breit]]))),
      ];
      if (p.hole) {
        // The hole sits in the top front corner with a clear margin to the spine and the front at every stroke
        teile.push(hole(circle(drehen([[d, d]])[0], rl)));
      }
      return teile;
    };
    return largest(10, 24, pen, beil);
  },
});
