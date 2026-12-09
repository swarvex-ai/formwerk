import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const BLECH = ramp("#b8bec8"), GLANZ = hex("#ffffff");

export const sprayCan = defineSprite({
  id: "spray-can", category: "items",
  title: { de: "Sprühdose", en: "Spray can" },
  description: {
    de: "Eine Sprühdose als Pixel-Symbol für Inventare, Graffiti, Werkstätten und Bastelecken: eine stehende Blechdose mit gewölbter Schulter und einem Sprühkopf in der Farbe des Lacks, mit breitem Etikett, zwei Streifen oder ohne. Im Lauf \"spray\" drückt der Kopf nieder und eine Wolke aus Farbe sprüht nach rechts, breit gefächert oder als schmaler Strahl. 16 × 16 Pixel.",
    en: "A spray can as a pixel icon for inventories, graffiti, workshops and craft corners: an upright tin can with a domed shoulder and a nozzle cap in the colour of the paint, with a wide label, two stripes or none. In the \"spray\" loop the cap presses down and a cloud of paint sprays to the right, as a wide fan or a narrow jet. 16 × 16 pixels.",
  },
  params: {
    width: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Dose in Pixeln: 4 eine schlanke Dose für Modellbau, 5 üblich, 6 eine dicke Dose für Grundierung.", en: "Width of the can in pixels: 4 a slim can for model making, 5 usual, 6 a fat can of primer." } },
    height: { type: "integer", min: 7, max: 11, default: 10, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des Dosenkörpers ohne Schulter und Sprühkopf in Pixeln: 7 eine kurze Dose, 10 üblich, 11 eine hohe Dose für Graffiti.", en: "Height of the can's body without the shoulder and the nozzle cap in pixels: 7 a short can, 10 usual, 11 a tall graffiti can." } },
    label: { type: "choice", options: ["band", "stripes", "plain"], default: "band", label: { de: "Etikett", en: "Label" },
      labels: { band: { de: "breit", en: "wide band" }, stripes: { de: "zwei Streifen", en: "two stripes" }, plain: { de: "ohne", en: "none" } },
      describe: { de: "Was in der Farbe des Lacks auf die Dose gedruckt ist: ein breites Etikett über die Mitte, zwei schmale Streifen oder nichts, nur die blanke Dose.", en: "What is printed on the can in the colour of the paint: a wide label across the middle, two narrow stripes, or nothing but the bare can." } },
    spread: { type: "choice", options: ["fan", "jet"], default: "fan", label: { de: "Sprühbild", en: "Spread" },
      labels: { fan: { de: "Fächer", en: "fan" }, jet: { de: "Strahl", en: "jet" } },
      describe: { de: "Form der Farbwolke im Sprühen: ein breiter Fächer wie bei Lack, der sich nach rechts öffnet, oder ein schmaler, langer Strahl wie bei einer feinen Graffiti-Düse.", en: "Shape of the paint cloud while spraying: a wide fan opening to the right as with lacquer, or a long narrow jet as with a fine graffiti nozzle." } },
    colour: { type: "color", default: "#33343c", label: { de: "Dose", en: "Can" },
      describe: { de: "Farbe der Dose: #33343c schwarz wie bei Graffiti-Dosen, #c8ccd2 blankes Blech, #e8e4da weiß lackiert.", en: "Colour of the can: #33343c black as on graffiti cans, #c8ccd2 bare tin, #e8e4da painted white." } },
    paint: { type: "color", default: "#e0306a", label: { de: "Lack", en: "Paint" },
      describe: { de: "Farbe des Lacks, die auch Sprühkopf und Etikett tragen: #e0306a pink, #2a8ad8 blau, #f0c020 gelb, #8a8e96 graue Grundierung.", en: "Colour of the paint, also worn by the nozzle cap and the label: #e0306a pink, #2a8ad8 blue, #f0c020 yellow, #8a8e96 grey primer." } },
  },
  presets: {
    graffiti: { label: { de: "Graffiti", en: "Graffiti" }, values: { height: 11, spread: "jet", paint: "#30c060" } },
    primer: { label: { de: "Grundierung", en: "Primer" }, values: { width: 6, height: 9, label: "plain", colour: "#c8ccd2", paint: "#8a8e96" } },
    lacquer: { label: { de: "Lack", en: "Lacquer" }, values: { label: "stripes", colour: "#e8e4da", paint: "#2a8ad8" } },
    model: { label: { de: "Modellbau", en: "Model kit" }, values: { width: 4, height: 7, paint: "#f0c020" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "spray", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const dose = ramp(p.colour), lack = ramp(p.paint);
    const B = p.width, Hb = p.height;
    // Rows from the bottom: body Hb, shoulder 1, valve cup 1, nozzle cap 1; the can stands on row 14 and sits left, the cloud fills the right
    const unten = 14, oben = unten - Hb + 1, schulter = oben - 1, ventil = oben - 2, kopf = oben - 3;
    const links = B === 6 ? 2 : 3, rechts = links + B - 1;
    const mitte = links + Math.floor((B - 1) / 2);
    // The cap is two pixels wide over the middle; its nozzle is the dark pixel on its right
    const kx = mitte, dx = kx + 2;
    // The cloud: one row each side per two pixels out, at most 2 (fan) or 1 (jet) and never past rows 1 and 14
    const lang = p.spread === "jet" ? 14 - dx : Math.min(6, 14 - dx);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const druck = animation === "spray";
      // The body: a tin drum, the bottom row one pixel in, light along the left, dark along the right, a shine one pixel in
      for (let y = oben; y <= unten; y++) {
        const e = y === unten ? 1 : 0;
        for (let x = links + e; x <= rechts - e; x++) b.set(x, y, x === rechts - e || y === unten ? dose.deep : x === links + e ? dose.light : dose.base);
        if (!e && y < unten - 1) b.set(links + 1, y, y === oben ? GLANZ : dose.light);
      }
      // The label in the colour of the paint: a wide band across the middle or two stripes
      const etikett: number[] = [];
      const drittel = Math.floor(Hb / 3);
      if (p.label === "band") for (let y = oben + drittel; y <= unten - drittel; y++) etikett.push(y);
      if (p.label === "stripes") etikett.push(oben + drittel - 1, unten - drittel + 1);
      for (const y of etikett) for (let x = links; x <= rechts; x++) b.set(x, y, x === rechts ? lack.dark : x === links ? lack.base : x === links + 1 ? lack.light : lack.base);
      // The domed shoulder of tin, one pixel in at each side, and the valve cup on it
      for (let x = links + 1; x <= rechts - 1; x++) b.set(x, schulter, x === rechts - 1 ? BLECH.dark : BLECH.light);
      // The nozzle cap: pressed down onto the shoulder while spraying, so the valve cup hides
      const ky = druck ? ventil : kopf;
      if (!druck) { b.set(kx, ventil, BLECH.base); b.set(kx + 1, ventil, BLECH.dark); }
      b.set(kx, ky, lack.light); b.set(kx + 1, ky, lack.deep);
      if (!druck) return b;
      // The cloud: from the nozzle to the right, growing over three frames and drifting away thin in the fourth
      const reich = [2, Math.ceil(lang / 2) + 1, lang, lang][f];
      const breit = Math.min(p.spread === "jet" ? 1 : 2, ky - 1, 14 - ky);
      for (let i = 1; i <= reich; i++) {
        const x = kx + 1 + i, h = Math.min(breit, Math.floor(i / 2));
        if (f === 3 && i < 3) continue;
        for (let j = -h; j <= h; j++) {
          const rand = Math.abs(j) === h && h > 0 && i > 2, fern = i === reich && reich > 2;
          // The core is solid; the outer edge beyond two pixels and the far end are speckled; in the fourth frame only every other pixel is left
          if ((rand || fern || f === 3) && (x + j) % 2 === 1) continue;
          b.set(x, ky + j, Math.abs(j) < h || h === 0 ? lack.light : lack.base);
        }
      }
      return b;
    };
  },
});
