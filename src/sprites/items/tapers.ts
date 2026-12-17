import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const DOCHT = hex("#d8cfbc");

export const tapers = defineSprite({
  id: "tapers", category: "items",
  title: { de: "Kerzenpaar", en: "Tapers" },
  description: {
    de: "Ein Paar gezogener Kerzen als Pixel-Symbol für Inventare, Kerzenzieher, Krämer und Kapellen: zwei schlanke Kerzen, unten dicker als oben, hängen an ihrem gemeinsamen Docht über einem Holzstab oder in einer freien Schlaufe, auf Wunsch mit einem Wachstropfen an der Spitze. 16 × 16 Pixel.",
    en: "A pair of dipped candles as a pixel icon for inventories, chandlers, general stores and chapels: two slim candles, thicker at the bottom than at the top, hang from their shared wick over a wooden rod or in a free loop, optionally with a drop of wax at the tip. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 6, max: 10, default: 8, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Kerzen in Pixelzeilen: 6 kurze Kerzen für den Tisch, 8 üblich, 10 lange Altarkerzen (bei wenig Platz etwas kürzer).", en: "Length of the candles in pixel rows: 6 short table candles, 8 usual, 10 long altar candles (a little shorter where room runs out)." } },
    girth: { type: "choice", options: ["slim", "thick"], default: "slim", label: { de: "Dicke", en: "Girth" },
      labels: { slim: { de: "schlank", en: "slim" }, thick: { de: "dick", en: "thick" } },
      describe: { de: "Wie dick die Kerzen unten sind: schlank (3 Pixel) wie nach wenigen Tauchgängen, dick (4 Pixel) wie nach vielen.", en: "How thick the candles are at the bottom: slim (3 pixels) as after a few dips, thick (4 pixels) as after many." } },
    spread: { type: "integer", min: 3, max: 5, default: 3, label: { de: "Abstand", en: "Spread" },
      describe: { de: "Pixel zwischen den beiden Kerzen: 3 dicht beieinander, 5 weit auseinander, damit sie sich beim Tauchen nicht berühren.", en: "Pixels between the two candles: 3 close together, 5 far apart so they do not touch while dipping." } },
    hang: { type: "choice", options: ["rod", "loop"], default: "rod", label: { de: "Aufhängung", en: "Hanging" },
      labels: { rod: { de: "über einem Stab", en: "over a rod" }, loop: { de: "freie Schlaufe", en: "free loop" } },
      describe: { de: "Woran die Kerzen hängen: der Docht liegt über einem Holzstab, oder er bildet oben eine spitze Schlaufe zum Aufhängen an einem Nagel.", en: "What the candles hang from: the wick lies over a wooden rod, or it forms a pointed loop at the top for hanging on a nail." } },
    drip: { type: "boolean", default: true, label: { de: "Tropfen", en: "Drip" },
      describe: { de: "Ein Wachstropfen hängt an der unteren Spitze jeder Kerze, wie frisch aus dem Wachsbad.", en: "A drop of wax hangs at the bottom tip of each candle, as if fresh from the wax vat." } },
    wax: { type: "color", default: "#efe6cf", label: { de: "Wachs", en: "Wax" },
      describe: { de: "Farbe des Wachses: Elfenbein #efe6cf, Bienenwachs #d9a441, Rot #b0302a, Grün #4a7a4a.", en: "Colour of the wax: ivory #efe6cf, beeswax #d9a441, red #b0302a, green #4a7a4a." } },
    wood: { type: "color", default: "#8a5a34", label: { de: "Holz", en: "Wood" },
      describe: { de: "Farbe des Stabs: Eiche #8a5a34, Kiefer #c09060, dunkel #5a3a24.", en: "Colour of the rod: oak #8a5a34, pine #c09060, dark #5a3a24." } },
  },
  presets: {
    beeswax: { label: { de: "Bienenwachs", en: "Beeswax" }, values: { girth: "thick", length: 7, spread: 4, wax: "#d9a441" } },
    altar: { label: { de: "Altarkerzen", en: "Altar" }, values: { length: 10, hang: "loop", drip: false } },
    festive: { label: { de: "Festkerzen", en: "Festive" }, values: { spread: 5, wax: "#b0302a", wood: "#5a3a24" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const w = ramp(p.wax), h = ramp(p.wood);
    const bw = p.girth === "thick" ? 4 : 3, gap = p.spread as number, c = Math.floor((bw - 1) / 2);
    const L = 2, R = L + bw + gap, a = L + c, d = R - L;
    // Rows above the candles: the wick row, two rod rows and a wick row, or the wick rising to the peak of the loop
    const top = p.hang === "rod" ? 4 : 1 + Math.floor(d / 2);
    const len = Math.min(p.length as number, 14 - top - (p.drip ? 1 : 0));
    return () => {
      const b = new Pixels(20, 20);
      const yt = 2 + top;
      // Each candle: narrow under the wick, wider further down, rounded at the tip; light on the left, dark on the right
      for (const x0 of [L, R]) {
        for (let k = 0; k < len; k++) {
          const wk = k === len - 1 ? bw - 1 : k < 2 ? bw - 2 : k < Math.ceil(len * 0.45) ? bw - 1 : bw;
          const s = x0 + Math.floor((bw - wk) / 2);
          for (let i = 0; i < wk; i++) b.set(s + i, yt + k, wk === 1 ? w.base : i === 0 ? w.light : i === wk - 1 ? w.dark : w.base);
        }
        if (p.drip) b.set(x0 + c, yt + len, w.light);
      }
      if (p.hang === "rod") {
        // The rod runs across behind the wick, as far past the candles as the frame allows
        const over = Math.min(2, Math.floor((14 - d - bw) / 2));
        for (let x = L - over; x <= R + bw - 1 + over; x++) { b.set(x, 3, h.light); b.set(x, 4, h.dark); }
        b.set(L - over, 4, h.base); b.set(R + bw - 1 + over, 3, h.base);
        // The wick goes up in front of the rod and over its top
        for (let x = a; x <= a + d; x++) b.set(x, 2, DOCHT);
        for (const x of [a, a + d]) for (let y = 3; y < yt; y++) b.set(x, y, DOCHT);
      } else {
        // The wick rises a row from each candle, then climbs diagonally to a point in the middle
        for (const x of [a, a + d]) b.set(x, yt - 1, DOCHT);
        for (let i = 1; a + i <= a + d - i; i++) { b.set(a + i, yt - 1 - i, DOCHT); b.set(a + d - i, yt - 1 - i, DOCHT); }
      }
      // Centre the drawing in the frame
      let X0 = 20, X1 = 0, Y0 = 20, Y1 = 0;
      for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (b.alpha(x, y)) { X0 = Math.min(X0, x); X1 = Math.max(X1, x); Y0 = Math.min(Y0, y); Y1 = Math.max(Y1, y); }
      const out = new Pixels(W, H);
      out.blit(b, Math.floor((W - 1 - X0 - X1) / 2), Math.floor((H - 1 - Y0 - Y1) / 2));
      return out;
    };
  },
});
