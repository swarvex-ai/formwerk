import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const GLAS = ramp("#d6e2ea"), GLANZ = hex("#ffffff"), PAPIER = ramp("#f2e6c8"), HOLZ = ramp("#b07a42"), SCHNUR = hex("#5a3a22");

export const honeyJar = defineSprite({
  id: "honey-jar", category: "items",
  title: { de: "Honigglas", en: "Honey jar" },
  description: {
    de: "Ein Glas Honig als Pixel-Symbol für Inventar, Bauernhöfe, Läden und Frühstück: ein gerades, bauchiges oder sechseckiges Glas mit goldenem Honig, Schraubdeckel, Stoffhaube oder offen mit Honigstab, auf Wunsch mit Etikett und einem Stück Wabe darin. Im Lauf \"drip\" rinnt ein Tropfen Honig außen am Glas herab. 16 × 16 Pixel.",
    en: "A jar of honey as a pixel icon for inventories, farms, shops and breakfast: a straight, round or hexagonal jar of golden honey with a screw lid, a cloth cover or open with a honey dipper, with a label and a piece of comb inside if you like. In the \"drip\" loop a drop of honey runs down the outside of the jar. 16 × 16 pixels.",
  },
  params: {
    height: { type: "integer", min: 6, max: 10, default: 8, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Glases ohne Deckel in Pixeln: 6 ein kleines Probierglas, 8 üblich, 10 ein großes Kiloglas.", en: "Height of the jar without its lid in pixels: 6 a small tasting jar, 8 usual, 10 a big kilo jar." } },
    width: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Breite", en: "Width" },
      describe: { de: "Halbe Breite des Glases in Pixeln: 3 ein schlankes Glas, 4 üblich, 5 ein breiter Topf.", en: "Half the width of the jar in pixels: 3 a slim jar, 4 usual, 5 a wide pot." } },
    shape: { type: "choice", options: ["straight", "round", "hex"], default: "straight", label: { de: "Form", en: "Shape" },
      labels: { straight: { de: "gerade", en: "straight" }, round: { de: "bauchig", en: "round" }, hex: { de: "sechseckig", en: "hexagonal" } },
      describe: { de: "Form des Glases: gerade wie ein übliches Schraubglas, bauchig mit schmalem Hals, oder sechseckig mit abgeschrägten Schultern und Kanten vorn.", en: "Shape of the jar: straight like a usual screw-top jar, round with a narrow neck, or hexagonal with bevelled shoulders and edges at the front." } },
    top: { type: "choice", options: ["lid", "cloth", "dipper"], default: "lid", label: { de: "Verschluss", en: "Top" },
      labels: { lid: { de: "Schraubdeckel", en: "screw lid" }, cloth: { de: "Stoffhaube", en: "cloth cover" }, dipper: { de: "Honigstab", en: "honey dipper" } },
      describe: { de: "Was oben auf dem Glas ist: ein Schraubdeckel aus Blech, eine gestreifte Stoffhaube mit Schnur wie auf dem Markt, oder offen mit einem hölzernen Honigstab darin.", en: "What sits on top of the jar: a tin screw lid, a striped cloth cover tied with string like at a market, or open with a wooden honey dipper in it." } },
    fill: { type: "number", min: 0.3, max: 1, step: 0.05, default: 0.85, label: { de: "Füllung", en: "Fill" },
      describe: { de: "Wie voll das Glas ist: 0,3 fast leer, 0,85 ein neues Glas, 1 randvoll.", en: "How full the jar is: 0.3 nearly empty, 0.85 a new jar, 1 full to the brim." } },
    label: { type: "boolean", default: true, label: { de: "Etikett", en: "Label" },
      describe: { de: "An: ein Papieretikett vorn mit einer kleinen Biene (ab Höhe 7). Aus: klares Glas.", en: "On: a paper label at the front with a small bee (from height 7). Off: clear glass." } },
    comb: { type: "boolean", default: false, label: { de: "Wabe", en: "Comb" },
      describe: { de: "An: ein Stück Honigwabe steht im Honig, rechts im Glas. Aus: nur flüssiger Honig.", en: "On: a piece of honeycomb stands in the honey, on the right of the jar. Off: runny honey only." } },
    honey: { type: "color", default: "#e8a317", label: { de: "Honig", en: "Honey" },
      describe: { de: "Farbe des Honigs: #e8a317 goldener Blütenhonig, #f5d76e heller Akazienhonig, #a0521a dunkler Waldhonig.", en: "Colour of the honey: #e8a317 golden flower honey, #f5d76e pale acacia honey, #a0521a dark forest honey." } },
    cap: { type: "color", default: "#d4a73a", label: { de: "Deckelfarbe", en: "Lid colour" },
      describe: { de: "Farbe des Deckels oder der Stoffhaube: #d4a73a goldenes Blech, #c8343c rot gestreift, #3f6fb0 blau gestreift.", en: "Colour of the lid or the cloth cover: #d4a73a golden tin, #c8343c red stripes, #3f6fb0 blue stripes." } },
  },
  presets: {
    wildflower: { label: { de: "Blütenhonig", en: "Flower honey" }, values: { shape: "straight", top: "lid" } },
    market: { label: { de: "Vom Markt", en: "Market jar" }, values: { shape: "round", top: "cloth", cap: "#c8343c", honey: "#c07818", height: 9 } },
    "comb-honey": { label: { de: "Wabenhonig", en: "Comb honey" }, values: { shape: "hex", comb: true, label: false, honey: "#f5d76e" } },
    breakfast: { label: { de: "Frühstück", en: "Breakfast" }, values: { shape: "round", top: "dipper", label: false, fill: 0.6, width: 5, height: 7 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "drip", frames: 4, fps: 5, loop: true }],
  grounded: false,
  build(p) {
    const honig = ramp(p.honey), deckel = ramp(p.cap);
    const boden = 13, oben = boden - p.height + 1, hw = p.width;
    // halbe Breite je Zeile des Glases, von oben nach unten: abgerundete Ecken, Bauch oder abgeschrägte Schultern
    const breite = (i: number) => {
      const n = p.height, unten = i === n - 1;
      if (p.shape === "round") {
        if (i === 0) return hw - 2;
        const t = (i - 0.5) / (n - 1) * 2 - 1;
        return Math.max(hw - 2, Math.round(hw - 0.4 - Math.max(0, t * t * 1.4 - 0.4)));
      }
      if (p.shape === "hex") return i === 0 ? hw - 2 : i === 1 || unten ? hw - 1 : hw;
      return i === 0 || unten ? hw - 1 : hw;
    };
    const zeilen = Array.from({ length: p.height }, (_, i) => ({ y: oben + i, l: 8 - breite(i), r: 7 + breite(i) }));
    const pegel = Math.min(boden, Math.round(boden + 1 - p.height * p.fill));
    // Hals über dem Glas, auf dem Deckel oder Haube sitzen
    const hals = Math.max(2, p.shape === "straight" ? hw - 1 : hw - 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // Glas und Honig: links hell, rechts und unten dunkel; über dem Pegel klares Glas
      for (const { y, l, r } of zeilen) for (let x = l; x <= r; x++) {
        const voll = y >= pegel, rechts = x === r || y === boden, links = x === l;
        b.set(x, y, voll ? (y === pegel ? honig.light : rechts ? honig.dark : honig.base) : rechts ? GLAS.dark : links ? GLAS.base : GLAS.light);
      }
      // sechseckig: zwei Kanten vorn
      if (p.shape === "hex") for (const { y, l, r } of zeilen.slice(2, -1)) {
        const k = Math.max(1, Math.round((r - l) / 4));
        for (const x of [l + k, r - k]) b.set(x, y, y >= pegel ? honig.dark : GLAS.base);
      }
      // ein Stück Wabe rechts im Honig: helle Zellen mit dunklen Wänden
      if (p.comb) {
        const r = zeilen[zeilen.length - 1].r, x0 = r - Math.min(4, 2 * hw - 2), y1 = Math.max(pegel - 1, oben + 1);
        for (let y = y1; y < boden; y++) for (let x = x0; x < r; x++) {
          // Zellen zwei Pixel breit und hoch, jede zweite Reihe um einen Pixel versetzt
          const reihe = Math.floor((y - y1) / 3), wand = (y - y1) % 3 === 2 || (x - x0 + reihe) % 3 === 2;
          b.set(x, y, wand ? honig.deep : PAPIER.light);
        }
      }
      // Etikett mit kleiner Biene in der Mitte des Glases
      if (p.label && p.height >= 7) {
        const ly = oben + Math.floor((p.height - 3) / 2) + 1, z = zeilen[ly - oben];
        b.rect(z.l + 1, ly, z.r - z.l - 1, 3, PAPIER.base);
        b.rect(z.l + 1, ly + 2, z.r - z.l - 1, 1, PAPIER.dark);
        b.set(7, ly + 1, honig.deep); b.set(8, ly + 1, honig.base); b.set(7, ly, GLAS.light); b.set(8, ly, GLAS.light);
      }
      // Glanz links oben auf dem Glas
      b.set(zeilen[1].l + 1, oben + 1, GLANZ);
      if (p.height >= 8) b.set(zeilen[2].l + 1, oben + 2, GLAS.light);
      // Verschluss
      if (p.top === "lid") {
        const w = hals + 1;
        b.part(8 - w, oben - 2, 2 * w, 2, deckel);
        for (let x = 9 - w; x < 7 + w; x += 2) b.set(x, oben - 1, deckel.dark);
      } else if (p.top === "cloth") {
        // gestreifte Haube: oben gewölbt, unter der Schnur ein Saum mit Zacken über die Schulter
        const w = hals + 1;
        const reihen: [number, number][] = [[oben - 3, w - 1], [oben - 2, w + 1], [oben, w + 1]];
        for (const [y, ww] of reihen) for (let x = 8 - ww; x < 8 + ww; x++) {
          if (y === oben && (x - (8 - ww)) % 2 === 1) continue;
          b.set(x, y, x === 7 + ww ? deckel.dark : x % 2 === 0 ? deckel.light : deckel.base);
        }
        b.rect(8 - w, oben - 1, 2 * w, 1, SCHNUR);
      } else {
        // offen: Rand aus Glas, der Honigstab lehnt schräg nach rechts oben heraus, sein Kopf steckt im Honig
        b.rect(8 - hals, oben - 1, 2 * hals, 1, GLAS.dark);
        const lang = Math.min(4, oben - 2);
        for (let k = 0; k <= lang; k++) b.set(9 + k, oben - k, k === lang ? HOLZ.dark : HOLZ.base);
        const ky = Math.max(pegel, boden - 3);
        b.part(7, ky, 3, Math.min(3, boden - ky), HOLZ, true);
        b.set(8, ky + 1, HOLZ.deep);
      }
      // ein Tropfen rinnt außen am Glas herab, in jedem Bild ein Stück weiter
      if (animation === "drip") {
        const lang = Math.min([1, 2, 4, 6][f], p.height - 1);
        for (let k = 0; k < lang; k++) {
          const y = oben + k, x = zeilen[k].l;
          b.set(x, y, k === lang - 1 ? honig.dark : y >= pegel ? honig.light : honig.base);
          if (k === lang - 1) b.set(x - 1, y, honig.base);
        }
      }
      return b;
    };
  },
});
