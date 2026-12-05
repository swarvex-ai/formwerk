import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const SCHNUR = ramp("#b08850"), TINTE = hex("#2a2630");

export const priceTag = defineSprite({
  id: "price-tag", category: "items",
  title: { de: "Preisschild", en: "Price tag" },
  description: {
    de: "Ein Preisschild als Pixel-Symbol für Läden, Märkte, Inventare und Handel: ein schräger Anhänger aus Karton mit spitzer, abgeschrägter oder gerader Kante am Loch, mit einer Schnur oder ohne, bedruckt mit einem Preisstreifen, einem Strichcode oder leer. Im Lauf \"swing\" pendelt das Schild an seiner Schnur hin und her. 16 × 16 Pixel.",
    en: "A price tag as a pixel icon for shops, markets, inventories and trading: a slanted card tag with a pointed, clipped or straight end at the hole, with a string or none, printed with a price stripe, a barcode or blank. In the \"swing\" loop the tag sways to and fro on its string. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 6, max: 9, default: 8, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Schilds quer zur Schräge, in Pixelstufen: 6 ein schmales Etikett an einem Kleidungsstück, 8 üblich, 9 ein breites Schild am Marktstand.", en: "Width of the tag across the slant, in pixel steps: 6 a slim label on a garment, 8 usual, 9 a broad sign at a market stall." } },
    length: { type: "integer", min: 11, max: 14, default: 13, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge des Schilds mit der Spitze entlang der Schräge, in Pixelstufen: 11 kurz, 13 üblich, 14 lang wie ein Kofferanhänger.", en: "Length of the tag including its point along the slant, in pixel steps: 11 short, 13 usual, 14 long like a luggage tag." } },
    end: { type: "choice", options: ["pointed", "clipped", "straight"], default: "pointed", label: { de: "Ende", en: "End" },
      labels: { pointed: { de: "spitz", en: "pointed" }, clipped: { de: "abgeschrägt", en: "clipped" }, straight: { de: "gerade", en: "straight" } },
      describe: { de: "Form des Endes mit dem Loch: spitz wie ein Hausdach, mit abgeschrägten Ecken wie ein Kofferanhänger, oder gerade wie ein Etikett.", en: "Shape of the end with the hole: pointed like a roof, with clipped corners like a luggage tag, or straight like a label." } },
    string: { type: "boolean", default: true, label: { de: "Schnur", en: "String" },
      describe: { de: "An: eine Schnur läuft vom Loch schräg über die Spitze hinaus zu einem Knoten. Aus: nur das Loch.", en: "On: a string runs from the hole out past the point to a knot. Off: only the hole." } },
    print: { type: "choice", options: ["price", "barcode", "blank"], default: "price", label: { de: "Aufdruck", en: "Print" },
      labels: { price: { de: "Preisstreifen", en: "price stripe" }, barcode: { de: "Strichcode", en: "barcode" }, blank: { de: "leer", en: "blank" } },
      describe: { de: "Was auf dem Schild steht: ein farbiger Streifen quer über das Ende, ein schwarzer Strichcode wie im Supermarkt, oder nichts.", en: "What is on the tag: a coloured stripe across the far end, a black barcode as in a supermarket, or nothing." } },
    colour: { type: "color", default: "#f2ead8", label: { de: "Karton", en: "Card" },
      describe: { de: "Farbe des Kartons: #f2ead8 weiß, #d8bc84 Packpapier wie ein Kofferanhänger, #f0c838 gelb für ein Angebot.", en: "Colour of the card: #f2ead8 white, #d8bc84 manila like a luggage tag, #f0c838 yellow for a special offer." } },
    stripe: { type: "color", default: "#c0392b", label: { de: "Streifen", en: "Stripe" },
      describe: { de: "Farbe des Preisstreifens: #c0392b rot für ein Angebot, #2c5a9a blau, #2f7a3a grün.", en: "Colour of the price stripe: #c0392b red for a sale, #2c5a9a blue, #2f7a3a green." } },
  },
  presets: {
    supermarket: { label: { de: "Supermarkt", en: "Supermarket" }, values: { end: "straight", print: "barcode", string: false } },
    luggage: { label: { de: "Kofferanhänger", en: "Luggage tag" }, values: { end: "clipped", print: "blank", length: 14, colour: "#d8bc84" } },
    sale: { label: { de: "Angebot", en: "Sale" }, values: { length: 14, colour: "#f0c838" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "swing", frames: 4, fps: 5, loop: true }],
  grounded: false,
  build(p) {
    const karton = ramp(p.colour), streifen = ramp(p.stripe);
    // On the diagonal from the corner (ox, oy): a = x + y counts the steps along the tag from the end with the hole (top
    // left) to the far end (bottom right), c = x - y the steps across it. A point keeps the corner square, like a tag
    // symbol.
    const N = p.length, hw = p.width / 2;
    const halb = (a: number) => p.end === "pointed" ? Math.min(hw, a) : p.end === "clipped" ? Math.min(hw, hw - 2 + a) : hw;
    const loch = p.end === "pointed" ? Math.min(Math.ceil(hw), 4) >> 1 : 1;
    const zeichne = (b: Pixels, ox: number, oy: number, dx: number) => {
      const innen = (x: number, y: number) => {
        const a = x - ox - dx + y - oy, c = x - ox - dx - y + oy;
        return a >= 0 && a <= N && Math.abs(c) <= halb(a);
      };
      for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) {
        if (!innen(x, y)) continue;
        const a = x - ox - dx + y - oy, c = x - ox - dx - y + oy;
        const rand = !innen(x + 1, y) || !innen(x, y + 1) || !innen(x - 1, y) || !innen(x, y - 1);
        let farbe = !innen(x + 1, y) || !innen(x, y + 1) ? karton.dark : rand ? karton.light : karton.base;
        // A price stripe across the far end: two diagonal rows
        if (!rand && p.print === "price" && a >= N - 5 && a <= N - 4) farbe = a === N - 4 ? streifen.dark : streifen.base;
        // A barcode: bars two steps wide along the tag with two steps of card between them (narrower bars break into dots)
        if (!rand && p.print === "barcode" && a >= 2 * loch + 3 && a <= N - 3 && Math.abs(c) <= hw - 2 && (c + 40) % 4 < 2) farbe = TINTE;
        b.set(x, y, farbe);
      }
      // The hole near the point
      const hx = ox + dx + loch, hy = oy + loch;
      b.set(hx, hy, karton.deep);
      // The string: from the hole up and left past the point to a knot that stays put while the tag sways
      if (p.string) {
        const kx = ox - 2, ky = oy - 2, schritte = Math.max(Math.abs(hx - kx), hy - ky);
        for (let i = 1; i <= schritte; i++) b.set(Math.round(hx + ((kx - hx) * i) / schritte), Math.round(hy + ((ky - hy) * i) / schritte), i === schritte ? SCHNUR.dark : SCHNUR.base);
      }
    };
    // Centre the resting tag with its string in the frame; the swing keeps that place, so the knot stays put
    const probe = new Pixels(48, 48);
    zeichne(probe, 16, 16, 0);
    let x0 = 48, x1 = 0, y0 = 48, y1 = 0;
    for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) if (probe.alpha(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const ox = 16 - x0 + Math.floor((W - (x1 - x0 + 1)) / 2), oy = 16 - y0 + Math.floor((H - (y1 - y0 + 1)) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      zeichne(b, ox, oy, animation === "swing" ? [0, 1, 0, -1][f] : 0);
      return b;
    };
  },
});
