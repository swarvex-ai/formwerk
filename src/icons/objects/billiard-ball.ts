import { arc, circle, legibility, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, detail, dot, hole, paint, type Part } from "../define";
import { CLEAR, largest, tipDepth } from "../shared";

export const billiardBall = defineIcon({
  id: "billiard-ball", category: "objects",
  title: { de: "Billardkugel", en: "Billiard ball" },
  description: {
    de: "Eine Billardkugel, voll mit ihrer hellen Zahlenscheibe oder halb mit einem breiten Band: für Billard, Pool, Kneipen, Spielhallen und Turniere.",
    en: "A billiard ball, solid with its light number disc or striped with a wide band: for billiards, pool, pubs, game rooms and tournaments.",
  },
  params: {
    kind: { type: "choice", options: ["solid", "striped"], default: "solid", label: { de: "Art", en: "Kind" },
      labels: { solid: { de: "Voll", en: "Solid" }, striped: { de: "Gestreift", en: "Striped" } },
      describe: { de: "Voll: die ganze Kugel in ihrer Farbe wie die Kugeln 1 bis 8; gestreift: ein breites Band um die Kugel mit hellen Kappen oben und unten wie die Kugeln 9 bis 15.", en: "Solid: the whole ball in its colour like balls 1 to 8; striped: a wide band around the ball with light caps above and below like balls 9 to 15." } },
    mark: { type: "number", min: 0.35, max: 0.55, step: 0.05, default: 0.45, label: { de: "Zeichen", en: "Marking" },
      describe: { de: "Wie groß das Zeichen der Kugel ist, im Verhältnis zum Halbmesser: auf einer vollen Kugel der Halbmesser der hellen Zahlenscheibe (0,35 klein, 0,45 üblich, 0,55 groß), auf einer gestreiften die halbe Breite des Bands, 0,05 schmaler (0,3 schmal, 0,4 üblich, 0,5 breit mit kleinen Kappen).", en: "How large the ball's marking is, as a share of the radius: on a solid ball the radius of the light number disc (0.35 small, 0.45 usual, 0.55 large), on a striped ball half the width of the band, 0.05 narrower (0.3 narrow, 0.4 usual, 0.5 wide with small caps)." } },
    turn: { type: "number", min: 0, max: 0.3, step: 0.05, default: 0.2, label: { de: "Drehung", en: "Turn" },
      describe: { de: "Wie weit die Kugel die Scheibe zur Seite dreht, als Anteil vom Halbmesser: 0 die Scheibe genau in der Mitte, 0,2 üblich, 0,3 weit zur Seite und schmaler. Nur auf einer vollen Kugel.", en: "How far the ball turns the disc aside, as a share of the radius: 0 the disc right in the middle, 0.2 usual, 0.3 far aside and narrower. Only on a solid ball." } },
    tilt: { type: "number", min: 0, max: 45, step: 5, default: 25, unit: "°", label: { de: "Neigung", en: "Tilt" },
      describe: { de: "In welche Richtung die Scheibe gedreht ist und wie schräg das Band liegt, gegen den Uhrzeigersinn von rechts: 0° nach rechts und ein waagrechtes Band, 25° üblich nach rechts oben, 45° schräg.", en: "Which way the disc is turned and how far the band slants, anticlockwise from the right: 0° to the right with a level band, 25° usual towards the top right, 45° slanted." } },
    shine: { type: "boolean", default: true, label: { de: "Glanz", en: "Shine" },
      describe: { de: "Ein kurzer Glanzbogen oben links auf einer vollen Kugel; wo der Strich keinen Platz lässt, fällt er weg.", en: "A short arc of shine at the top left of a solid ball; it is left out where a bold stroke leaves no room." } },
  },
  presets: {
    "eight-ball": { label: { de: "Achterkugel", en: "Eight ball" }, values: { kind: "solid", mark: 0.4, style: "filled" } },
    stripe: { label: { de: "Halbe", en: "Stripe" }, values: { kind: "striped", style: "filled" } },
    turned: { label: { de: "Gedreht", en: "Turned" }, values: { turn: 0.3, tilt: 40, mark: 0.55, style: "duotone" } },
    "wide-stripe": { label: { de: "Breites Band", en: "Wide stripe" }, values: { kind: "striped", mark: 0.55, tilt: 35, style: "duotone" } },
  },
  build(p, pen) {
    const w = pen.width, frei = w + CLEAR;
    const a = (p.tilt * Math.PI) / 180, u: Pt = [Math.cos(a), -Math.sin(a)], n: Pt = [Math.sin(a), Math.cos(a)];
    const bild = (R: number, glanz: boolean): Part[] => {
      const teile: Part[] = [area(circle([0, 0], R))];
      const B = (p.mark - 0.05) * R;
      if (p.kind === "striped") {
        // Caps: the parts of the ball beyond the band on both sides, as holes that stay paper in every style. Where the
        // band's edge meets the rim the cap's corner is solid up to where it has room (tipDepth), else it pinches at 24 px;
        // the solid corner follows the rim, so no sliver of paper stays between them
        const c = Math.acos(Math.min(1, B / R)), v: Pt = [R * Math.sin(c), B];
        const tief = Math.min(0.7 * v[0], tipDepth([v[0] - 1, B], v, [v[0] - Math.cos(c), B + Math.sin(c)], pen));
        const ecke: Pt[] = [v], dc = 2 * Math.asin(Math.min(1, tief / (2 * R)));
        for (let i = 1; i <= 8; i++) { const t = c - (dc * i) / 8; ecke.push([R * Math.sin(t), R * Math.cos(t)]); }
        ecke.push([v[0] - tief, B]);
        // The cap itself leaves its corners out, so its rim has no sharp point (a mitre would poke out of the ball)
        const kappe: Pt[] = [[tief - v[0], B]];
        for (let i = 0; i <= 16; i++) { const t = -(c - dc) + (2 * (c - dc) * i) / 16; kappe.push([R * Math.sin(t), R * Math.cos(t)]); }
        kappe.push([v[0] - tief, B]);
        for (const s of [-1, 1]) {
          const lage = (q: Pt): Pt => [u[0] * q[0] + s * n[0] * q[1], u[1] * q[0] + s * n[1] * q[1]];
          teile.push(hole(polygon(...kappe.map(lage))));
          for (const x0 of [-1, 1]) teile.push(dot(polygon(...ecke.map(([x, y]): Pt => lage([x0 * x, y])))));
        }
      }
      // Disc (solid balls; at 24 px it has no room in a band, and over the band it reads as a ring buoy): a circle on the
      // ball seen turned aside, so it narrows along the turn
      const k = Math.sqrt(1 - p.turn ** 2), m = p.turn * R;
      const rd = Math.min(p.mark * R, (R - frei - m) / k);
      if (p.kind === "solid" && rd * k - w >= 0.9) {
        const scheibe: Pt[] = [];
        for (let i = 0; i < 32; i++) {
          const t = (2 * Math.PI * i) / 32, x = m + rd * k * Math.cos(t), y = rd * Math.sin(t);
          scheibe.push([u[0] * x + n[0] * y, u[1] * x + n[1] * y]);
        }
        teile.push(hole(polygon(...scheibe)));
      }
      // Shine: an arc at the top left, opposite the disc
      if (glanz) teile.push(detail(arc([0, 0], 0.68 * R, 285 - p.tilt, 325 - p.tilt)));
      return teile;
    };
    for (const glanz of p.shine && p.kind === "solid" ? [true, false] : [false]) {
      const teile = largest(4, 11, pen, (R) => bild(R, glanz));
      if (!glanz || !legibility(paint(teile, p.style, pen), pen)) return teile;
    }
    return [];
  },
});
