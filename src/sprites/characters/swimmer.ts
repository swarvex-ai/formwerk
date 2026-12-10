import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 24;
const AUGE = hex("#1e1820"), WEISS = hex("#f0f4f6"), GLAS = hex("#2a3a4a");

export const swimmer = defineSprite({
  id: "swimmer", category: "characters",
  title: { de: "Schwimmer", en: "Swimmer" },
  description: {
    de: "Eine Schwimmerin oder ein Schwimmer im Wasser, nur Kopf und Schultern über der Oberfläche, der Körper dunkel darunter: tritt Wasser mit kleinen Wellen, oder schwimmt Kraul mit Armen über dem Kopf oder Brust mit Schwimmzügen unter der Oberfläche, dazu Gischt an Händen und Füßen. Mit Badekappe oder Haaren, mit oder ohne Schwimmbrille, in Haut-, Haar-, Kappen- und Wasserfarbe. 24 × 24 Pixel pro Bild, die Wasserlinie in der Mitte.",
    en: "A swimmer in the water, only the head and shoulders above the surface, the body dark below it: treads water with small ripples, or swims front crawl with arms over the head or breaststroke with strokes under the surface, with spray at the hands and feet. With a swim cap or hair, with or without goggles, in skin, hair, cap and water colours. 24 × 24 pixels per frame, the waterline in the middle.",
  },
  params: {
    stroke: { type: "choice", options: ["crawl", "breaststroke"], default: "crawl", label: { de: "Schwimmstil", en: "Stroke" },
      labels: { crawl: { de: "Kraul", en: "front crawl" }, breaststroke: { de: "Brust", en: "breaststroke" } },
      describe: { de: "Kraul: die Arme schwingen abwechselnd über den Kopf und tauchen vor dem Gesicht mit Gischt ein. Brust: der Kopf hebt und senkt sich, beide Arme ziehen gleichzeitig unter der Oberfläche.", en: "Front crawl: the arms swing over the head in turn and enter the water before the face with spray. Breaststroke: the head rises and dips, both arms pull together under the surface." } },
    headwear: { type: "choice", options: ["cap", "none"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { cap: { de: "Badekappe", en: "swim cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine glatte Badekappe bis über die Ohren, oder keine Kappe mit nassem, anliegendem Haar.", en: "A smooth swim cap down over the ears, or no cap with wet, flat hair." } },
    goggles: { type: "boolean", default: true, label: { de: "Schwimmbrille", en: "Goggles" },
      describe: { de: "Eine Schwimmbrille mit dunklen Gläsern und einem Band um den Kopf; aus für Badegäste ohne Brille.", en: "Goggles with dark lenses and a strap around the head; off for bathers without goggles." } },
    skin: { type: "color", default: "#e0b08c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Schultern und Armen, von hell bis dunkel.", en: "Skin colour of the face, shoulders and arms, from light to dark." } },
    hairColour: { type: "color", default: "#4a3424", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der nassen Haare ohne Kappe: braun, schwarz, blond oder rot; nasses Haar wirkt dunkler.", en: "Colour of the wet hair without a cap: brown, black, blond or red; wet hair looks darker." } },
    capColour: { type: "color", default: "#e0402c", label: { de: "Kappenfarbe", en: "Cap colour" },
      describe: { de: "Farbe der Badekappe: Rot, Gelb, Weiß oder Blau; Rettungsschwimmer tragen oft Rot oder Gelb.", en: "Colour of the swim cap: red, yellow, white or blue; lifeguards often wear red or yellow." } },
    waterColour: { type: "color", default: "#3c8ccc", label: { de: "Wasserfarbe", en: "Water colour" },
      describe: { de: "Farbe des Wassers um den Körper: Hellblau im Becken #3c8ccc, Grünblau im See #3a8478, Dunkelblau im Meer #2a5a98.", en: "Colour of the water around the body: light blue in a pool #3c8ccc, green-blue in a lake #3a8478, dark blue at sea #2a5a98." } },
  },
  presets: {
    "pool-swimmer": { label: { de: "Bahnenschwimmer", en: "Lap swimmer" }, values: { stroke: "crawl", headwear: "cap", goggles: true } },
    "lake-bather": { label: { de: "Badegast im See", en: "Lake bather" }, values: { stroke: "breaststroke", headwear: "none", goggles: false, hairColour: "#c8a050", waterColour: "#3a8478" } },
    "sea-swimmer": { label: { de: "Meeresschwimmer", en: "Sea swimmer" }, values: { stroke: "crawl", headwear: "cap", goggles: true, skin: "#8a5a3c", capColour: "#f0d030", waterColour: "#2a5a98" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "swim", frames: 4, fps: 6, loop: true },
  ],
  grounded: false,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kappe = ramp(p.capColour), wasser = ramp(p.waterColour);
    const kopfR: Ramp = p.headwear === "cap" ? kappe : haar, kraul = p.stroke === "crawl";
    // A line two pixels wide from x0, y0 to x1, y1 in one ramp (an arm, above or below the water)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, a: Ramp["base"], c: Ramp["base"]) => {
      const n = 2 * Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) {
        const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
        b.set(x, y, a); b.set(x + 1, y, c);
      }
    };
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => linie(b, x0, y0, x1, y1, haut.base, haut.dark);
    const unter = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => linie(b, x0, y0, x1, y1, wasser.deep, wasser.deep);
    const gischt = (b: Pixels, pts: [number, number][]) => pts.forEach(([x, y]) => b.set(x, y, WEISS));

    // Front (down) or back (up): the head over a round patch of water, the body dark beneath the surface
    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), hinten = d === "up", schwimmt = animation === "swim";
      const hub = schwimmt ? (kraul ? 0 : [0, -1, 0, 1][f]) : f === 1 ? 1 : 0;
      b.ellipse(12, 16, 10, 4.2, wasser);
      // Ripples on the surface: two short light dashes that swap places
      const w = f % 2 === 0;
      b.rect(w ? 4 : 5, w ? 15 : 17, 2, 1, wasser.light); b.rect(w ? 18 : 17, w ? 17 : 15, 2, 1, wasser.light);
      // The submerged body and legs
      b.rect(9, 16, 6, 3, wasser.deep); b.rect(10, 19, 4, 1, wasser.deep);
      // Shoulders at the surface, the head above them
      b.part(6, 13 + hub, 12, 2, haut);
      b.rect(6, 15 + hub, 12, 1, wasser.light);
      b.part(8, 4 + hub, 8, 9, haut, true);
      if (hinten) b.part(8, 4 + hub, 8, 8, kopfR, true);
      else if (p.headwear === "cap") b.part(8, 4 + hub, 8, 4, kappe, true);
      else { b.part(8, 4 + hub, 8, 3, haar, true); b.rect(8, 7 + hub, 1, 3, haar.dark); b.rect(15, 7 + hub, 1, 3, haar.dark); }
      if (!hinten) {
        if (p.goggles) { b.set(9, 9 + hub, GLAS); b.set(14, 9 + hub, GLAS); b.rect(11, 9 + hub, 2, 1, haut.dark); }
        b.set(10, 9 + hub, AUGE); b.set(13, 9 + hub, AUGE);
        b.rect(11, 11 + hub, 2, 1, schwimmt && f % 2 === 1 ? AUGE : haut.dark);
      } else if (p.goggles) b.rect(8, 9 + hub, 8, 1, GLAS);
      if (!schwimmt) {
        // Treading water: the hands scull under the surface beside the body
        const s = f === 1 ? 1 : 0;
        unter(b, 7, 16, 4 + s, 17 - s); unter(b, 15, 16, 18 - s, 17 - s);
        return b;
      }
      if (kraul) {
        // One arm high over the head, then entering the water before the face; then the other arm
        const seite = f < 2 ? -1 : 1, x = seite < 0 ? 5 : 17;
        if (f % 2 === 0) { arm(b, x, 13, x + 2 * seite, 4); b.part(x + 2 * seite, 2, 2, 2, haut); }
        else { arm(b, x, 13, x + 3 * seite, 11); b.part(x + 3 * seite, 12, 2, 2, haut); gischt(b, [[x + 3 * seite - 1, 14], [x + 3 * seite + 2, 14], [x + 3 * seite, 11]]); }
        const g = seite < 0 ? 16 : 6;
        unter(b, g, 16, g + 2 * -seite, 18);
        return b;
      }
      // Breaststroke: both hands reach forward, sweep out to the sides at the surface, then pull in under the chin
      const [hx, hy] = ([[10, 19], [4, 16], [6, 17], [11, 17]] as const)[f];
      if (f === 1) { arm(b, 6, 14, 3, 15); arm(b, 16, 14, 19, 15); b.part(2, 15, 2, 2, haut); b.part(20, 15, 2, 2, haut); gischt(b, [[2, 17], [21, 17], [4, 14], [19, 14]]); }
      else { unter(b, 8, 16, hx, hy); unter(b, 15, 16, 22 - hx, hy); }
      if (f === 3) gischt(b, [[11, 20], [12, 20]]);
      return b;
    };

    // One frame facing right; left is its mirror image. The body lies along the surface, the head to the right
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), schwimmt = animation === "swim";
      const hub = schwimmt ? (kraul ? 0 : [-1, 0, 1, 0][f]) : f === 1 ? 1 : 0;
      b.ellipse(12, 16, 10.5, 3.6, wasser);
      // The body and legs dark under the surface, the shoulder just above it
      b.rect(4, 16, 11, 2, wasser.deep); b.rect(2, 16, 2, 1, wasser.deep);
      b.rect(6, 14, 7, 1, haut.dark);
      b.part(11, 12 + hub, 5, 3, haut);
      b.part(14, 7 + hub, 7, 7, haut, true);
      b.set(21, 11 + hub, haut.base);
      if (p.headwear === "cap") { b.part(14, 7 + hub, 7, 3, kappe, true); b.rect(14, 10 + hub, 2, 2, kappe.dark); }
      else { b.part(14, 7 + hub, 7, 3, haar, true); b.rect(14, 10 + hub, 2, 2, haar.dark); }
      if (p.goggles) { b.rect(16, 10 + hub, 2, 1, GLAS); b.set(18, 10 + hub, GLAS); }
      b.set(19, 10 + hub, AUGE);
      b.rect(19, 12 + hub, 2, 1, haut.dark);
      // The surface line in front of the chin
      b.rect(12, 14, 10, 1, wasser.light);
      // Kicks: spray at the feet in turn
      if (schwimmt) gischt(b, f % 2 === 0 ? [[2, 14], [4, 13], [3, 15]] : [[3, 13], [5, 14], [2, 15]]);
      else { b.rect(f === 1 ? 4 : 3, 14, 2, 1, wasser.light); return b; }
      if (kraul) {
        // The near arm: out at the back, high over the head, entering before the face, pulling under the body
        if (f === 0) { arm(b, 12, 13, 9, 9); arm(b, 9, 9, 7, 12); gischt(b, [[6, 13], [9, 14]]); }
        else if (f === 1) { arm(b, 12, 12, 11, 4); arm(b, 11, 4, 15, 3); b.part(15, 2, 2, 2, haut); }
        else if (f === 2) { arm(b, 15, 12, 18, 5); arm(b, 18, 5, 20, 10); b.part(20, 10, 2, 2, haut); gischt(b, [[22, 12], [19, 13], [21, 9]]); }
        else unter(b, 14, 16, 21, 17);
        return b;
      }
      // Breaststroke: the arms reach forward under the surface, sweep, and draw in under the chin
      const [hx, hy] = ([[21, 16], [17, 17], [15, 16], [20, 15]] as const)[f];
      unter(b, 13, 16, hx, hy);
      if (f === 3) gischt(b, [[21, 14], [22, 15]]);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
