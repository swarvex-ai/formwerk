import { hex, mixRGBA, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const AUGE = hex("#1c1820");

export const teddyBear = defineSprite({
  id: "teddy-bear", category: "items",
  title: { de: "Teddybär", en: "Teddy bear" },
  description: {
    de: "Ein sitzender Teddybär als Pixel-Symbol für Inventar, Spielzeugläden und Kinderzimmer: runder Kopf mit Ohren, Knopfaugen und heller Schnauze, Bauch, Arme und Beine mit hellen Tatzen, auf Wunsch mit Schleife. Im Lauf \"wave\" winkt er mit einem Arm. 16 × 16 Pixel.",
    en: "A sitting teddy bear as a pixel icon for inventories, toy shops and nurseries: a round head with ears, button eyes and a light muzzle, a belly, arms and legs with light paw pads, with a bow if you like. In the \"wave\" loop it waves one arm. 16 × 16 pixels.",
  },
  params: {
    head: { type: "integer", min: 6, max: 8, default: 7, label: { de: "Kopfbreite", en: "Head width" },
      describe: { de: "Breite des Kopfes in Pixeln: 6 ein schmaler Kopf, 7 üblich, 8 ein großer runder Kopf wie bei einem Babybären.", en: "Width of the head in pixels: 6 a narrow head, 7 usual, 8 a big round head like a baby bear's." } },
    body: { type: "integer", min: 6, max: 9, default: 8, label: { de: "Bauchbreite", en: "Body width" },
      describe: { de: "Breite des Rumpfes in Pixeln: 6 schlank, 8 üblich, 9 ein dicker, runder Bär.", en: "Width of the body in pixels: 6 slim, 8 usual, 9 a fat, round bear." } },
    ears: { type: "choice", options: ["round", "small"], default: "round", label: { de: "Ohren", en: "Ears" },
      labels: { round: { de: "rund", en: "round" }, small: { de: "klein", en: "small" } },
      describe: { de: "Rund: große runde Ohren mit hellem Inneren; klein: kurze Ohren dicht am Kopf.", en: "Round: big round ears with a light inside; small: short ears close to the head." } },
    patches: { type: "boolean", default: true, label: { de: "Helle Flecken", en: "Light patches" },
      describe: { de: "An: Schnauze, Bauch und Tatzen sind heller als das Fell. Aus: alles in einer Farbe, nur die Nase ist dunkel.", en: "On: muzzle, belly and paw pads are lighter than the fur. Off: all one colour, only the nose is dark." } },
    bow: { type: "boolean", default: true, label: { de: "Schleife", en: "Bow" },
      describe: { de: "An: eine Schleife sitzt am Hals. Aus: ein Bär ohne Schmuck.", en: "On: a bow sits at the neck. Off: a bear without a ribbon." } },
    fur: { type: "color", default: "#9a6434", label: { de: "Fell", en: "Fur" },
      describe: { de: "Farbe des Fells: #9a6434 braun, #d0a050 honiggelb, #ece6da weiß wie ein Eisbär, #6a6670 grau.", en: "Colour of the fur: #9a6434 brown, #d0a050 honey, #ece6da white like a polar bear, #6a6670 grey." } },
    ribbon: { type: "color", default: "#c0303a", label: { de: "Schleifenfarbe", en: "Bow colour" },
      describe: { de: "Farbe der Schleife: #c0303a rot, #3a6ac0 blau, #e080a8 rosa.", en: "Colour of the bow: #c0303a red, #3a6ac0 blue, #e080a8 pink." } },
  },
  presets: {
    classic: { label: { de: "Klassischer Teddy", en: "Classic teddy" }, values: { fur: "#9a6434", bow: true } },
    honey: { label: { de: "Honigbär", en: "Honey bear" }, values: { fur: "#d0a050", bow: false, ears: "small", body: 9 } },
    polar: { label: { de: "Eisbär", en: "Polar bear" }, values: { fur: "#ece6da", ribbon: "#3a6ac0", patches: false, head: 8, body: 7 } },
    baby: { label: { de: "Babybär", en: "Baby bear" }, values: { head: 8, body: 6, fur: "#6a6670", ribbon: "#e080a8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "wave", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const fell = ramp(p.fur), band = ramp(p.ribbon);
    // Helle Flecken: das Fell zu Creme gemischt; ohne Flecken das Fell selbst
    const hell = p.patches ? ramp(mixRGBA(hex(p.fur), hex("#f4e8cc"), 0.6)) : fell;
    const hk = p.head / 2, rb = p.body / 2;
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // Der Arm rechts im Bild hebt sich im Lauf "wave": unten, halb, oben, halb
      const hub = animation === "wave" ? [0, 1.5, 3, 1.5][f] : 0;
      // Rumpf mit Bauch
      b.ellipse(8, 10.4, rb, 3, fell);
      if (p.patches) b.ellipse(8, 10.4, Math.max(1.6, rb - 2.2), 2, hell);
      // Beine nach vorn gestreckt, die Sohlen zum Betrachter
      for (const s of [-1, 1]) {
        const x = 8 + s * 2.9;
        b.ellipse(x, 13, 1.9, 1.5, fell);
        b.rect(Math.round(x - 0.5) + (s < 0 ? -1 : 0), 13, 2, 1, hell.light);
      }
      // Arme an den Seiten, der rechte winkt
      b.ellipse(8 - rb - 0.2, 9.8, 1.3, 2, fell);
      b.ellipse(8 + rb + 0.2 + hub / 3, 9.8 - hub, 1.3, 2, fell);
      b.set(Math.round(8 - rb - 0.7), 11, hell.base);
      b.set(Math.round(8 + rb - 0.3 + hub / 3), Math.round(11 - hub), hell.base);
      // Ohren hinter dem Kopf
      const ohr = p.ears === "round" ? 1.5 : 1.1, oy = p.ears === "round" ? 2.4 : 2.1;
      for (const s of [-1, 1]) {
        b.ellipse(8 + s * (hk - 0.7), oy, ohr, ohr, fell);
        if (p.ears === "round") b.set(s < 0 ? Math.round(8 - hk + 0.2) : Math.round(8 + hk - 1.2), 2, hell.dark);
      }
      // Kopf, Augen, Schnauze und Nase
      b.ellipse(8, 5.2, hk + 0.2, 3.1, fell);
      b.set(7 - Math.floor(hk / 2), 4, AUGE); b.set(8 + Math.floor(hk / 2), 4, AUGE);
      b.set(6, 6, hell.base); b.rect(7, 6, 2, 1, AUGE); b.set(9, 6, hell.base);
      b.rect(7, 7, 2, 1, hell.light);
      // Schleife am Hals: zwei Flügel und ein Knoten
      if (p.bow) {
        for (const x of [5, 10]) { b.set(x, 8, band.light); b.set(x, 9, band.dark); }
        b.set(6, 8, band.base); b.set(9, 8, band.base); b.set(6, 9, band.dark); b.set(9, 9, band.dark);
        b.rect(7, 8, 2, 1, band.deep);
      }
      return b;
    };
  },
});
