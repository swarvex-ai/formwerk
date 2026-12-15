import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const martialBelt = defineSprite({
  id: "martial-belt", category: "items",
  title: { de: "Gürtel für Kampfsport", en: "Martial arts belt" },
  description: {
    de: "Ein gebundener Gürtel für Karate, Judo und Taekwondo als Pixel-Symbol für Inventare, Ränge, Prüfungen und Abzeichen: eine Schlaufe aus Stoff mit dem Knoten vorn und zwei herabhängenden Enden, auf Wunsch mit Streifen für den Rang. 16 × 16 Pixel.",
    en: "A tied belt for karate, judo and taekwondo as a pixel icon for inventories, ranks, gradings and badges: a loop of cloth with the knot at the front and two hanging ends, with rank stripes if you like. 16 × 16 pixels.",
  },
  params: {
    loop: { type: "integer", min: 7, max: 9, default: 8, label: { de: "Schlaufe", en: "Loop" },
      describe: { de: "Höhe der Schlaufe in Pixelzeilen: 7 flach wie schräg von vorn gesehen, 8 üblich, 9 weit offen wie von oben.", en: "Height of the loop in pixel rows: 7 flat as seen at a slant from the front, 8 usual, 9 wide open as seen from above." } },
    ends: { type: "integer", min: 3, max: 5, default: 5, label: { de: "Enden", en: "Ends" },
      describe: { de: "Länge der herabhängenden Enden unter dem Knoten in Pixeln: 3 kurz gebunden, 4 mittel, 5 lange Enden.", en: "Length of the hanging ends below the knot in pixels: 3 tied short, 4 medium, 5 long ends." } },
    band: { type: "integer", min: 2, max: 3, default: 2, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Enden und des Knotens in Pixeln: 2 ein schmaler Gürtel, 3 ein breiter Gürtel.", en: "Width of the ends and the knot in pixels: 2 a narrow belt, 3 a wide belt." } },
    hang: { type: "choice", options: ["straight", "spread"], default: "spread", label: { de: "Hängen", en: "Hang" },
      labels: { straight: { de: "gerade", en: "straight" }, spread: { de: "gespreizt", en: "spread" } },
      describe: { de: "Wie die Enden fallen: gerade nebeneinander nach unten, oder gespreizt nach links und rechts, wie nach einem festen Knoten.", en: "How the ends fall: straight down side by side, or spread to the left and right, as after a firm knot." } },
    stripes: { type: "integer", min: 0, max: 2, default: 0, label: { de: "Streifen", en: "Stripes" },
      describe: { de: "Rangstreifen quer über das rechte Ende in der Streifenfarbe: 0 keine, 1 oder 2 Streifen wie bei Zwischengraden oder Dan-Graden; kurze Enden (3 Pixel) fassen nur einen.", en: "Rank stripes across the right end in the stripe colour: 0 none, 1 or 2 stripes as for intermediate grades or dan grades; short ends (3 pixels) hold only one." } },
    colour: { type: "color", default: "#f2efe6", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe des Gürtels: #f2efe6 weiß, #e8c832 gelb, #e07a28 orange, #3a8a3a grün, #2c5aa0 blau, #6a4024 braun, #26262a schwarz.", en: "Colour of the belt: #f2efe6 white, #e8c832 yellow, #e07a28 orange, #3a8a3a green, #2c5aa0 blue, #6a4024 brown, #26262a black." } },
    stripeColour: { type: "color", default: "#d8b040", label: { de: "Streifenfarbe", en: "Stripe colour" },
      describe: { de: "Farbe der Streifen: #d8b040 gold auf schwarzen Gürteln, #26262a schwarz auf farbigen, #c0302a rot.", en: "Colour of the stripes: #d8b040 gold on black belts, #26262a black on coloured ones, #c0302a red." } },
  },
  presets: {
    "black-belt": { label: { de: "Schwarzgurt", en: "Black belt" }, values: { colour: "#26262a", stripes: 2 } },
    "yellow-belt": { label: { de: "Gelbgurt", en: "Yellow belt" }, values: { colour: "#e8c832", hang: "straight", stripes: 1, stripeColour: "#26262a" } },
    "wide-brown": { label: { de: "Breiter Braungurt", en: "Wide brown belt" }, values: { colour: "#6a4024", band: 3, loop: 9 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const stoff = ramp(p.colour), streifen = ramp(p.stripeColour);
    const R = p.loop, E = p.ends, B = p.band, weit = p.hang === "spread";
    // The loop spans rows oben to oben + R - 1, the knot sits on its front and rises one row into the opening, the ends hang below
    const oben = 1 + Math.floor((14 - (R + E)) / 2), fuss = oben + R - 1;
    return () => {
      const b = new Pixels(W, H);
      // The loop: a rounded ring two pixels thick, light along the top and the left, dark along the bottom and the right
      for (let j = 0; j < R; j++) {
        const y = oben + j, rand = j === 0 || j === R - 1 ? 2 : j === 1 || j === R - 2 ? 1 : 0;
        const loch = j >= 2 && j <= R - 3, eng = j === 2 || j === R - 3;
        for (let x = 1 + rand; x <= 14 - rand; x++) {
          if (loch && x >= 3 + (eng ? 1 : 0) && x <= 12 - (eng ? 1 : 0)) continue;
          const c = j === 0 || x <= 1 + rand ? stoff.light : j === R - 1 || x >= 14 - rand ? stoff.dark : stoff.base;
          b.set(x, y, c);
        }
      }
      // The knot at the front of the loop: a block one pixel wider than the ends on each side, with deep edges
      const k0 = 8 - B - 1, k1 = 7 + B + 1;
      for (let y = fuss - 2; y <= fuss; y++) for (let x = k0; x <= k1; x++) {
        const c = x === k0 || x === k1 ? stoff.deep : y === fuss - 2 ? stoff.light : y === fuss ? stoff.dark : stoff.base;
        b.set(x, y, c);
      }
      // A fold across the knot from upper left to lower right
      b.set(8 - 1, fuss - 1, stoff.dark); b.set(8, fuss, stoff.deep);
      // The two ends below the knot, the right one a shade darker; straight, the right one hangs one pixel apart, so a dark seam
      // parts them; spread, they lean out one pixel every two rows
      const zahl = Math.min(p.stripes, Math.floor(E / 2));
      for (let k = 0; k < E; k++) {
        const y = fuss + 1 + k, aus = weit ? Math.floor((k + 1) / 2) : 0, auf = weit ? aus : 1;
        for (let i = 0; i < B; i++) {
          b.set(8 - B + i - aus, y, i === 0 ? stoff.light : stoff.base);
          const s = E - 2 - k, quer = s >= 0 && s % 2 === 0 && s / 2 < zahl;
          b.set(8 + i + auf, y, quer ? (i === B - 1 ? streifen.dark : streifen.base) : i === B - 1 ? stoff.deep : stoff.dark);
        }
      }
      return b;
    };
  },
});
