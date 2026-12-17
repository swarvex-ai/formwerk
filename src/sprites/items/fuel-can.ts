import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#9aa2ac"), GLANZ = hex("#ffffff");

export const fuelCan = defineSprite({
  id: "fuel-can", category: "items",
  title: { de: "Benzinkanister", en: "Fuel can" },
  description: {
    de: "Ein Benzinkanister als Pixel-Symbol für Inventare, Tankstellen, Überlebensspiele und Fahrzeuge: ein flacher, hoher Blechkanister mit abgeschrägter Ecke, einem Tragegriff oben, einem Schraubdeckel oder einem Ausgießrohr und einem eingeprägten Kreuz, Rippen oder glatten Seiten. Im Lauf \"slosh\" schwappt der Kanister hin und her. 16 × 16 Pixel.",
    en: "A fuel can as a pixel icon for inventories, petrol stations, survival games and vehicles: a flat, tall jerrycan with a bevelled corner, a carrying handle on top, a screw cap or a pouring spout, and a pressed cross, ribs or plain sides. In the \"slosh\" loop the can rocks from side to side. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 8, max: 10, default: 9, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Kanisters in Pixeln: 8 ein schmaler 10-Liter-Kanister, 9 üblich, 10 ein breiter 20-Liter-Kanister.", en: "Width of the can in pixels: 8 a slim 10 litre can, 9 usual, 10 a wide 20 litre can." } },
    height: { type: "integer", min: 9, max: 11, default: 10, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Kanisters ohne Griff in Pixeln: 9 gedrungen, 10 üblich, 11 hoch.", en: "Height of the can without the handle in pixels: 9 squat, 10 usual, 11 tall." } },
    spout: { type: "choice", options: ["cap", "nozzle"], default: "cap", label: { de: "Verschluss", en: "Spout" },
      labels: { cap: { de: "Deckel", en: "cap" }, nozzle: { de: "Ausgießrohr", en: "nozzle" } },
      describe: { de: "Was auf der abgeschrägten Ecke sitzt: ein kurzer Schraubdeckel oder ein Ausgießrohr, das schräg nach oben zeigt.", en: "What sits on the bevelled corner: a short screw cap or a pouring nozzle that points up at a slant." } },
    emboss: { type: "choice", options: ["cross", "ribs", "plain"], default: "cross", label: { de: "Prägung", en: "Emboss" },
      labels: { cross: { de: "Kreuz", en: "cross" }, ribs: { de: "Rippen", en: "ribs" }, plain: { de: "glatt", en: "plain" } },
      describe: { de: "Muster in der Seitenwand: ein eingeprägtes X wie beim klassischen Blechkanister, zwei waagrechte Rippen oder eine glatte Wand wie bei einem Kunststoffkanister.", en: "Pattern pressed into the side: an X like the classic steel jerrycan, two level ribs, or a plain wall like a plastic can." } },
    colour: { type: "color", default: "#b8322a", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Kanisters: #b8322a rot für Benzin, #d8a823 gelb für Diesel, #4f5a2e olivgrün beim Militär, #2c62a8 blau für Wasser.", en: "Colour of the can: #b8322a red for petrol, #d8a823 yellow for diesel, #4f5a2e olive drab for the army, #2c62a8 blue for water." } },
  },
  presets: {
    petrol: { label: { de: "Benzin", en: "Petrol" }, values: { colour: "#b8322a" } },
    army: { label: { de: "Armee", en: "Army" }, values: { width: 10, height: 11, colour: "#4f5a2e" } },
    diesel: { label: { de: "Diesel", en: "Diesel" }, values: { spout: "nozzle", emboss: "ribs", colour: "#d8a823" } },
    water: { label: { de: "Wasser", en: "Water" }, values: { width: 8, emboss: "plain", colour: "#2c62a8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "slosh", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const lack = ramp(p.colour), B = p.width, Hb = p.height;
    const rohr = p.spout === "nozzle" ? 2 : 0;
    const L0 = Math.floor((W - (B + rohr)) / 2), T = Math.floor((H - (Hb + 2)) / 2) + 2;
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const dx = animation === "slosh" ? [0, 1, 0, -1][f] : 0;
      const L = L0 + dx, R = L + B - 1, U = T + Hb - 1;
      const weg = (x: number, y: number) => (R - x) + (y - T) < 3 || (y === U && (x === L || x === R)) || (x === L && y === T);
      // The body: a flat can, light along the left and top, dark along the right and bottom
      for (let y = T; y <= U; y++) for (let x = L; x <= R; x++) {
        if (weg(x, y)) continue;
        const rand = x === R || y === U || weg(x + 1, y - 1) && !weg(x, y - 1) && x > L + 2;
        b.set(x, y, rand ? lack.dark : x === L || y === T ? lack.light : lack.base);
      }
      b.set(L + 1, T + 1, GLANZ);
      // The emboss: an X pressed in, two ribs, or nothing
      const px0 = L + 1, px1 = R - 1, py0 = T + 2, py1 = U - 1;
      if (p.emboss === "cross") {
        for (let y = py0; y <= py1; y++) {
          const t = (y - py0) / (py1 - py0);
          b.set(px0 + Math.round(t * (px1 - px0)), y, lack.deep); b.set(px1 - Math.round(t * (px1 - px0)), y, lack.deep);
        }
      } else if (p.emboss === "ribs") {
        for (const y of [T + Math.round(Hb / 3), T + Math.round(2 * Hb / 3)]) for (let x = L + 1; x < R; x++) { b.set(x, y, lack.light); b.set(x, y + 1, lack.dark); }
      }
      // The handle: a bar on posts over the left part of the top, the gaps under it in the deep tone
      const h0 = L + 1, h1 = R - 3;
      for (let x = h0; x <= h1; x++) {
        b.set(x, T - 2, lack.light);
        b.set(x, T - 1, x === h0 || x === h1 || (h1 - h0 >= 5 && x === Math.round((h0 + h1) / 2)) ? lack.base : lack.deep);
      }
      // The spout on the bevel: a steel cap, or a nozzle pointing up and to the right
      if (rohr) {
        for (let i = 0; i < 3; i++) { b.set(R - 1 + i, T - i, STAHL.light); b.set(R + i, T - i, STAHL.dark); }
      } else {
        b.set(R - 1, T, STAHL.light); b.set(R, T, STAHL.base); b.set(R - 1, T - 1, STAHL.light); b.set(R, T - 1, STAHL.dark); b.set(R, T + 1, STAHL.dark);
      }
      return b;
    };
  },
});
