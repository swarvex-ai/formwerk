import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const AUGE = hex("#1c1820"), GLANZ = hex("#fff8e8"), BACKE = hex("#f08a8a");

export const rubberDuck = defineSprite({
  id: "rubber-duck", category: "items",
  title: { de: "Quietscheente", en: "Rubber duck" },
  description: {
    de: "Eine Quietscheente als Pixel-Symbol für Inventar, Badezimmer und Kinderspiele: runder Körper mit hochgestelltem Schwanz, Flügel, Kopf mit Auge und orangem Schnabel, auf Wunsch auf Wasser mit Wellen. Im Lauf \"bob\" schaukelt sie auf und ab. 16 × 16 Pixel.",
    en: "A rubber duck as a pixel icon for inventories, bathrooms and children's games: a round body with an upturned tail, a wing, a head with an eye and an orange beak, on water with ripples if you like. In the \"bob\" loop it bobs up and down. 16 × 16 pixels.",
  },
  params: {
    body: { type: "integer", min: 7, max: 10, default: 9, label: { de: "Körperlänge", en: "Body length" },
      describe: { de: "Länge des Körpers in Pixeln: 7 eine kleine runde Ente, 9 üblich, 10 eine lange, flache Ente.", en: "Length of the body in pixels: 7 a small round duck, 9 usual, 10 a long, flat duck." } },
    head: { type: "integer", min: 5, max: 7, default: 6, label: { de: "Kopfgröße", en: "Head size" },
      describe: { de: "Durchmesser des Kopfes in Pixeln: 5 ein kleiner Kopf, 6 üblich, 7 ein großer Kopf wie bei einem Entenküken.", en: "Diameter of the head in pixels: 5 a small head, 6 usual, 7 a big head like a duckling's." } },
    beak: { type: "integer", min: 1, max: 2, default: 2, label: { de: "Schnabellänge", en: "Beak length" },
      describe: { de: "Wie weit der Schnabel vorsteht, in Pixeln: 1 kurz und stumpf, 2 ein langer flacher Entenschnabel.", en: "How far the beak sticks out, in pixels: 1 short and blunt, 2 a long flat duck's bill." } },
    water: { type: "boolean", default: true, label: { de: "Wasser", en: "Water" },
      describe: { de: "An: die Ente schwimmt, das Wasser deckt den Bauch, Wellen laufen mit. Aus: sie steht frei, etwa im Inventar.", en: "On: the duck floats, the water covers its belly, ripples move along. Off: it stands on its own, as in an inventory." } },
    cheek: { type: "boolean", default: false, label: { de: "Bäckchen", en: "Cheek" },
      describe: { de: "An: ein rosa Fleck unter dem Auge. Aus: ein schlichter Kopf.", en: "On: a pink spot below the eye. Off: a plain head." } },
    colour: { type: "color", default: "#f2c418", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Ente: #f2c418 gelb, #ece8dc weiß, #e070a0 rosa, #4a8ad0 blau.", en: "Colour of the duck: #f2c418 yellow, #ece8dc white, #e070a0 pink, #4a8ad0 blue." } },
    bill: { type: "color", default: "#e8701c", label: { de: "Schnabelfarbe", en: "Beak colour" },
      describe: { de: "Farbe des Schnabels: #e8701c orange, #d8a020 gelborange, #c03030 rot.", en: "Colour of the beak: #e8701c orange, #d8a020 yellow-orange, #c03030 red." } },
  },
  presets: {
    classic: { label: { de: "Klassische Ente", en: "Classic duck" }, values: { colour: "#f2c418", water: true } },
    duckling: { label: { de: "Entenküken", en: "Duckling" }, values: { body: 7, head: 7, beak: 1, cheek: true } },
    white: { label: { de: "Weiße Ente", en: "White duck" }, values: { colour: "#ece8dc", bill: "#d8a020", body: 10, head: 5, water: false } },
    pink: { label: { de: "Rosa Ente", en: "Pink duck" }, values: { colour: "#e070a0", cheek: true, water: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "bob", frames: 4, fps: 5, loop: true }],
  grounded: false,
  build(p) {
    const ente = ramp(p.colour), schnabel = ramp(p.bill), wasser = ramp("#4a9ad8");
    const rx = p.body / 2, r = p.head / 2;
    // Die ganze Ente mittig: hinten der Schwanz, vorn Kopf und Schnabel
    const breite = 1.45 * rx + r + p.beak + 0.8;
    const cx = Math.round(1 + 0.8 + rx + (14 - breite) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const hub = animation === "bob" ? [0, 1, 1, 0][f] : 0;
      // Auf dem Wasser liegt der Körper tiefer, das Wasser deckt den Bauch
      const by = (p.water ? 11.2 : 11.6) + hub, ry = p.water ? 3 : 2.6;
      // Schwanz hinten, hochgestellt
      b.ellipse(cx - rx + 0.4, by - 1.6, 1.4, 1.3, ente);
      b.set(cx - rx - 0.3, by - 3, ente.base);
      // Körper und Flügel
      b.ellipse(cx, by, rx, ry, ente);
      b.ellipse(cx - 0.6, by - 0.2, Math.max(1.8, rx * 0.5), 1.2, { deep: ente.deep, dark: ente.deep, base: ente.dark, light: ente.base });
      // Kopf vorn auf dem Körper
      const hx = cx + 0.45 * rx, hy = by - ry - r + 1.2;
      b.ellipse(hx, hy, r, r, ente);
      // Schnabel: oben hell, unten dunkel, aus der Kopfmitte nach vorn
      const sx = Math.round(hx + r - 0.6), sy = Math.round(hy + 0.3);
      b.rect(sx, sy, p.beak + 1, 1, schnabel.base);
      b.rect(sx, sy + 1, p.beak, 1, schnabel.dark);
      // Auge mit Glanzpunkt, auf Wunsch ein Bäckchen
      const ax = Math.round(hx + r * 0.25), ay = Math.round(hy - r * 0.35);
      b.set(ax, ay, AUGE);
      if (p.head >= 6) b.set(ax, ay - 1, GLANZ);
      if (p.cheek) b.set(ax - 1, ay + 1, BACKE);
      // Wasser: zwei Reihen, die Wellenkämme wandern im Lauf "bob" nach rechts
      if (p.water) {
        b.rect(1, 13, 14, 2, wasser.base);
        b.rect(1, 14, 14, 1, wasser.dark);
        for (let x = 1 + ((f * 2) % 4); x < 15; x += 4) b.set(x, 13, wasser.light);
      }
      return b;
    };
  },
});
