import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const weatherBalloon = defineSprite({
  id: "weather-balloon", category: "items",
  title: { de: "Wetterballon", en: "Weather balloon" },
  description: {
    de: "Ein Wetterballon als Pixel-Symbol für Wetter, Forschung und Höhe: ein großer Ballon mit Hals, darunter wahlweise ein kleiner Fallschirm und an der Schnur die Radiosonde, ein Kästchen mit Messfühler, das im Wind pendelt. 16 × 16 Pixel.",
    en: "A weather balloon as a pixel icon for weather, research and altitude: a big balloon with a neck, below it a small parachute if wanted, and on the cord the radiosonde, a little box with a sensor arm that sways in the wind. 16 × 16 pixels.",
  },
  params: {
    size: { type: "integer", min: 5, max: 7, default: 6, label: { de: "Größe", en: "Size" },
      describe: { de: "Höhe des Ballons in Pixeln: 5 ein kleiner Ballon an einer langen Schnur, 7 ein großer, der den Fallschirm dicht unter sich hat.", en: "Height of the balloon in pixels: 5 a small balloon on a long cord, 7 a big one with the parachute close beneath it." } },
    shape: { type: "choice", options: ["round", "wide"], default: "round", label: { de: "Form", en: "Shape" },
      labels: { round: { de: "rund", en: "round" }, wide: { de: "breit", en: "wide" } },
      describe: { de: "Rund wie beim Start, so breit wie hoch, oder breit wie in großer Höhe, wo sich das Gas ausdehnt: zwei Pixel breiter als hoch.", en: "Round as at launch, as wide as tall, or wide as high up where the gas expands: two pixels wider than tall." } },
    box: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Sonde", en: "Sonde" },
      describe: { de: "Breite der Radiosonde in Pixeln: 3 ein kleines Kästchen, 5 ein breites.", en: "Width of the radiosonde in pixels: 3 a small box, 5 a wide one." } },
    parachute: { type: "boolean", default: true, label: { de: "Fallschirm", en: "Parachute" },
      describe: { de: "Ein kleiner Fallschirm unter dem Ballonhals, der die Sonde nach dem Platzen sanft zu Boden bringt.", en: "A small parachute under the balloon's neck that brings the sonde down gently after the balloon bursts." } },
    antenna: { type: "boolean", default: true, label: { de: "Fühler", en: "Sensor arm" },
      describe: { de: "Ein dünner Messfühler, der unten aus der Sonde hängt.", en: "A thin sensor arm hanging from the bottom of the sonde." } },
    colour: { type: "color", default: "#ece6da", label: { de: "Ballon", en: "Balloon" },
      describe: { de: "Farbe des Ballons: #ece6da naturweißer Latex, #d8462e rot, #e8c040 gelb.", en: "Colour of the balloon: #ece6da natural white latex, #d8462e red, #e8c040 yellow." } },
    chute: { type: "color", default: "#e8682a", label: { de: "Fallschirmfarbe", en: "Parachute colour" },
      describe: { de: "Farbe des Fallschirms: #e8682a orange, #d83a3a rot, #3a7bd5 blau.", en: "Colour of the parachute: #e8682a orange, #d83a3a red, #3a7bd5 blue." } },
    sonde: { type: "color", default: "#e4e2da", label: { de: "Sondenfarbe", en: "Sonde colour" },
      describe: { de: "Farbe der Radiosonde: #e4e2da weißes Styropor, #9aa0a8 grau, #3a7bd5 blau.", en: "Colour of the radiosonde: #e4e2da white foam, #9aa0a8 grey, #3a7bd5 blue." } },
  },
  presets: {
    "high-altitude": { label: { de: "In großer Höhe", en: "High altitude" }, values: { size: 7, shape: "wide" } },
    "pilot-balloon": { label: { de: "Pilotballon", en: "Pilot balloon" }, values: { size: 5, box: 3, parachute: false, antenna: false, colour: "#d8462e" } },
    "research": { label: { de: "Forschungsballon", en: "Research balloon" }, values: { box: 5, colour: "#e8c040", chute: "#3a7bd5", sonde: "#9aa0a8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "float", frames: 4, fps: 4, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.colour), s = ramp(p.chute), k = ramp(p.sonde);
    const glanz = hex("#ffffff"), schnur = hex("#8a8478"), draht = hex("#4a4a52");
    const h = p.size, w = p.size + (p.shape === "wide" ? 2 : 0), cx = 8;
    const bx0 = cx - Math.floor((p.box - 1) / 2), boxTop = 12, boxBot = 13;
    const hals = h + 1;
    return (animation, _d, fr) => {
      const b = new Pixels(W, H);
      // the balloon: an ellipse lit from the upper left, a glint and a deep rim on the lower right
      const a = cx - Math.floor(w / 2);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const dx = (i + 0.5 - w / 2) / (w / 2), dy = (j + 0.5 - h / 2) / (h / 2), q = dx * dx + dy * dy;
        if (q > 1.08) continue;
        const seite = dx * 0.6 + dy * 0.8;
        b.set(a + i, 1 + j, q > 0.55 && seite > 0.35 ? c.deep : seite > 0.1 ? c.dark : seite < -0.4 ? c.light : c.base);
      }
      b.set(a + 1 + (w >= 7 ? 1 : 0), 2, glanz);
      if (w >= 7) b.set(a + 1, 3, c.light);
      b.set(cx, hals, c.dark);
      // below the neck the cord sways with the sonde in the float frames; the parachute hangs on it a row lower
      const dx = animation === "float" ? [0, 1, 0, -1][fr] : 0;
      const zug = (y: number) => cx + Math.round(dx * (y - hals) / (boxTop - hals));
      let y = hals + 1;
      if (p.parachute) {
        const m = zug(y + 1);
        b.set(m - 1, y, s.light); b.set(m, y, s.base); b.set(m + 1, y, s.dark);
        for (let x = m - 2; x <= m + 2; x++) b.set(x, y + 1, x === m - 2 ? s.light : x === m + 2 ? s.deep : x === m + 1 ? s.dark : s.base);
        y += 2;
      }
      for (; y < boxTop; y++) b.set(zug(y), y, schnur);
      // the sonde: two rows lit from the left, the sensor arm under its right corner
      for (let x = bx0; x < bx0 + p.box; x++) {
        const l = x === bx0, r = x === bx0 + p.box - 1;
        b.set(x + dx, boxTop, l ? k.light : r ? k.dark : k.base);
        b.set(x + dx, boxBot, l ? k.base : r ? k.deep : k.dark);
      }
      if (p.antenna) b.set(bx0 + p.box - 1 + dx, boxBot + 1, draht);
      return b;
    };
  },
});
