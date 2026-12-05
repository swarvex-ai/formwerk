import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const BLECH = ramp("#b8bec8"), GLANZ = hex("#ffffff");

export const oilCan = defineSprite({
  id: "oil-can", category: "items",
  title: { de: "Ölkanne", en: "Oil can" },
  description: {
    de: "Eine Ölkanne als Pixel-Symbol für Inventare, Werkstätten, Garagen und Reparatur: ein runder Blechbauch mit spitzem Deckel und einem langen, schrägen Ausguss, mit Bügelgriff, Daumenpumpe oder ohne Griff, auf Wunsch mit einem Tropfen Öl an der Spitze. Im Lauf \"squirt\" drückt die Pumpe und ein Tropfen fällt. 16 × 16 Pixel.",
    en: "An oil can as a pixel icon for inventories, workshops, garages and repairs: a round tin body with a pointed top and a long slanted spout, with a loop handle, a thumb pump or no handle, and a drop of oil at the tip if you like. In the \"squirt\" loop the pump presses and a drop falls. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 6, max: 8, default: 7, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Bauchs in Pixeln: 6 eine schlanke Nähmaschinen-Ölkanne, 7 üblich, 8 eine dicke Werkstattkanne.", en: "Width of the body in pixels: 6 a slim sewing machine oiler, 7 usual, 8 a fat workshop can." } },
    height: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Bauchs ohne Deckel in Pixeln: 4 flach wie ein Fahrradöler, 5 üblich, 6 hoch.", en: "Height of the body without the top in pixels: 4 squat like a bicycle oiler, 5 usual, 6 tall." } },
    spout: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Ausguss", en: "Spout" },
      describe: { de: "Länge des schrägen Ausgusses in Pixeln: 3 kurz, 4 üblich, 5 ein langer Ausguss, der in enge Stellen reicht.", en: "Length of the slanted spout in pixels: 3 short, 4 usual, 5 a long spout that reaches into tight spots." } },
    handle: { type: "choice", options: ["loop", "pump", "none"], default: "pump", label: { de: "Griff", en: "Handle" },
      labels: { loop: { de: "Bügel", en: "loop" }, pump: { de: "Daumenpumpe", en: "thumb pump" }, none: { de: "ohne", en: "none" } },
      describe: { de: "Griff hinten an der Kanne: ein Bügel, ein Bügel mit einem Daumenhebel oben daran wie bei einer Pumpölkanne, oder kein Griff.", en: "Handle at the back of the can: a loop, a loop with a thumb lever at its top like a pump oiler, or no handle." } },
    drip: { type: "boolean", default: true, label: { de: "Tropfen", en: "Drip" },
      describe: { de: "An: ein Tropfen Öl hängt an der Spitze des Ausgusses. Aus: die Spitze ist trocken.", en: "On: a drop of oil hangs at the tip of the spout. Off: the tip is dry." } },
    colour: { type: "color", default: "#c0392b", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Lackfarbe des Bauchs: #c0392b rot, #2f7a3a grün, #2c5a9a blau, #c8a040 Messing.", en: "Paint colour of the body: #c0392b red, #2f7a3a green, #2c5a9a blue, #c8a040 brass." } },
    oil: { type: "color", default: "#d09a20", label: { de: "Öl", en: "Oil" },
      describe: { de: "Farbe des Öltropfens: #d09a20 goldenes Maschinenöl, #5a3a1a altes dunkles Öl.", en: "Colour of the drop of oil: #d09a20 golden machine oil, #5a3a1a old dark oil." } },
  },
  presets: {
    workshop: { label: { de: "Werkstatt", en: "Workshop" }, values: { width: 8, height: 6, handle: "loop", colour: "#2f7a3a" } },
    brass: { label: { de: "Messing", en: "Brass" }, values: { width: 6, height: 4, spout: 5, handle: "none", colour: "#c8a040" } },
    dry: { label: { de: "Trocken", en: "Dry" }, values: { drip: false, spout: 3, colour: "#2c5a9a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "squirt", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const lack = ramp(p.colour), oel = ramp(p.oil);
    const B = p.width, Hb = p.height, S = p.spout, griff = p.handle !== "none" ? 2 : 0;
    // The cone narrows by one pixel at each side per row, from B - 2 down to 1 or 2 pixels
    const kegel: number[] = [];
    for (let w = B - 2; w >= 1; w -= 2) kegel.push(w);
    // Columns: handle 2, then the body or the spout, which runs S columns right from the top of the cone
    const spitzeRechts = Math.floor((B - 1) / 2) + 1 + S;
    const breite = griff + Math.max(B, spitzeRechts), hoehe = Hb + kegel.length + S;
    const links = Math.floor((W - breite) / 2) + griff, rechts = links + B - 1;
    const unten = Math.floor((H + hoehe) / 2) - 1, oben = unten - Hb + 1;
    const hals = oben - kegel.length, halsRechts = links + Math.floor((B - 1) / 2) + (B % 2 === 0 ? 1 : 0);
    const [tx, ty] = [halsRechts + S, hals - S];
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const druck = animation === "squirt" && (f === 1 || f === 2);
      // The body: a painted drum, the bottom row one pixel in, light along the left, dark along the right and bottom
      for (let y = oben; y <= unten; y++) {
        const e = y === unten ? 1 : 0;
        for (let x = links + e; x <= rechts - e; x++) b.set(x, y, x === rechts - e || y === unten ? lack.dark : x === links + e ? lack.light : lack.base);
      }
      b.set(links + 1, oben + 1, GLANZ);
      // The cone of tin, narrowing to the neck
      kegel.forEach((w, k) => {
        const y = oben - 1 - k, x0 = links + (B - w) / 2;
        for (let x = x0; x < x0 + w; x++) b.set(x, y, x === x0 + w - 1 && w > 1 ? BLECH.dark : k === 0 ? BLECH.base : BLECH.light);
      });
      // The spout: a thin tin line up to the right from the neck, light on top and dark below
      for (let i = 1; i <= S; i++) {
        b.set(halsRechts + i, hals + 1 - i, BLECH.light);
        if (i < S) b.set(halsRechts + i + 1, hals + 1 - i, BLECH.dark);
      }
      // The handle: a loop down the back of the body; the pump adds a thumb lever at its top, pressed down in the loop
      if (griff) {
        const aussen = links - 2;
        b.set(links - 1, oben, BLECH.light); b.set(links - 1, unten - 1, BLECH.dark);
        for (let y = oben + 1; y <= unten - 1; y++) b.set(aussen, y, y === oben + 1 ? BLECH.light : BLECH.base);
        if (p.handle === "pump") {
          if (druck) b.set(aussen, oben, BLECH.base);
          else { b.set(aussen, oben, BLECH.base); b.set(aussen, oben - 1, BLECH.light); }
        }
      }
      // The drop: hangs under the tip; in the loop it swells, hangs, falls and is gone
      const tropfen = animation === "squirt" ? f : p.drip ? 2 : -1;
      if (tropfen === 1) b.set(tx, ty + 2, oel.base);
      if (tropfen === 2) { b.set(tx, ty + 2, oel.light); b.set(tx, ty + 3, oel.dark); }
      if (tropfen === 3) { b.set(tx, ty + 4, oel.light); b.set(tx, ty + 5, oel.dark); }
      return b;
    };
  },
});
