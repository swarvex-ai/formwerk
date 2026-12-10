import { Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 24, H = 24;

export const jellyfish = defineSprite({
  id: "jellyfish", category: "creatures",
  title: { de: "Qualle", en: "Jellyfish" },
  description: {
    de: "Eine Qualle im Wasser, von der Seite: eine runde oder flache Glocke mit gewelltem Rand, dünne Tentakel darunter und auf Wunsch gekräuselte Mundarme in der Mitte. Sie treibt und pulsiert langsam, oder schwimmt: die Glocke zieht sich zusammen, stößt die Qualle nach oben und öffnet sich wieder, die Tentakel ziehen hinterher. Mit Ringen, Streifen oder Punkten auf der Glocke, Größe, Tentakelzahl und -länge und Farben frei. 24 × 24 Pixel pro Bild.",
    en: "A jellyfish in the water, from the side: a round or flat bell with a wavy rim, thin tentacles below and, if you like, frilly oral arms in the middle. It drifts and pulses slowly, or swims: the bell contracts, pushes the jellyfish up and opens again, the tentacles trailing behind. With rings, stripes or spots on the bell, size, number and length of tentacles and colours as you like. 24 × 24 pixels per frame.",
  },
  params: {
    bell: { type: "choice", options: ["dome", "flat"], default: "dome", label: { de: "Glocke", en: "Bell" },
      describe: { de: "Form der Glocke: rund und hoch wie bei der Kompassqualle, oder flach wie ein Teller wie bei der Ohrenqualle.", en: "Shape of the bell: round and tall like a sea nettle, or flat like a saucer like a moon jelly." },
      labels: { dome: { de: "rund", en: "dome" }, flat: { de: "flach", en: "flat" } } },
    bellWidth: { type: "integer", min: 8, max: 16, default: 12, label: { de: "Glockenbreite", en: "Bell width" },
      describe: { de: "Breite der Glocke in Pixeln: 8 eine kleine Qualle, 12 üblich, 16 eine große, die das Bild füllt.", en: "Width of the bell in pixels: 8 a small jellyfish, 12 usual, 16 a big one that fills the frame." } },
    tentacles: { type: "integer", min: 2, max: 5, default: 4, label: { de: "Tentakel", en: "Tentacles" },
      describe: { de: "Zahl der dünnen Tentakel am Rand; lange halten vier Pixel Abstand, kurze drei, und mit Mundarmen bleibt die Mitte frei; eine schmale Glocke trägt daher weniger.", en: "Number of thin tentacles along the rim; long ones keep four pixels apart, short ones three, and with oral arms the middle stays free, so a narrow bell holds fewer." } },
    tentacleLength: { type: "integer", min: 3, max: 10, default: 7, label: { de: "Tentakellänge", en: "Tentacle length" },
      describe: { de: "Länge der Tentakel in Pixeln: 3 kurze Fransen wie bei der Ohrenqualle, 10 lange Fäden wie bei der Kompassqualle.", en: "Length of the tentacles in pixels: 3 short fringes like a moon jelly, 10 long threads like a sea nettle." } },
    oralArms: { type: "boolean", default: true, label: { de: "Mundarme", en: "Oral arms" },
      describe: { de: "Gekräuselte, breitere Mundarme in der Mitte unter der Glocke; aus für eine Qualle nur mit Tentakeln.", en: "Frilly, wider oral arms in the middle under the bell; off for a jellyfish with tentacles only." } },
    markings: { type: "choice", options: ["none", "rings", "stripes", "spots"], default: "none", label: { de: "Zeichnung", en: "Markings" },
      describe: { de: "Zeichnung auf der Glocke: keine, Ringe wie die vier Ringe der Ohrenqualle, Streifen vom Scheitel zum Rand, oder helle Punkte.", en: "Marking on the bell: none, rings like the four rings of a moon jelly, stripes from the top to the rim, or light spots." },
      labels: { none: { de: "keine", en: "none" }, rings: { de: "Ringe", en: "rings" }, stripes: { de: "Streifen", en: "stripes" }, spots: { de: "Punkte", en: "spots" } } },
    colour: { type: "color", default: "#b8c4f0", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Glocke und der Mundarme: Blassblau #b8c4f0 wie die Ohrenqualle, Orange #e0883c wie die Kompassqualle, Rosa #e878c0.", en: "Colour of the bell and the oral arms: pale blue #b8c4f0 like a moon jelly, orange #e0883c like a sea nettle, pink #e878c0." } },
    tentacleColour: { type: "color", default: "#d8dcf4", label: { de: "Tentakelfarbe", en: "Tentacle colour" },
      describe: { de: "Farbe der Tentakel: meist heller als die Glocke, Weißblau #d8dcf4, Rotbraun #b05a30 bei der Kompassqualle.", en: "Colour of the tentacles: usually lighter than the bell, white-blue #d8dcf4, reddish brown #b05a30 on a sea nettle." } },
  },
  presets: {
    "moon-jelly": { label: { de: "Ohrenqualle", en: "Moon jelly" }, values: { bell: "flat", bellWidth: 14, tentacles: 5, tentacleLength: 3, markings: "rings" } },
    "sea-nettle": { label: { de: "Kompassqualle", en: "Sea nettle" }, values: { bell: "dome", bellWidth: 11, tentacles: 5, tentacleLength: 10, markings: "stripes", colour: "#e0883c", tentacleColour: "#b05a30" } },
    "glow-jelly": { label: { de: "Leuchtqualle", en: "Glowing jelly" }, values: { bell: "dome", bellWidth: 9, tentacles: 4, tentacleLength: 8, oralArms: false, markings: "spots", colour: "#e878c0", tentacleColour: "#f4b8e0" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [
    { name: "drift", frames: 4, fps: 4, loop: true },
    { name: "swim", frames: 6, fps: 8, loop: true },
  ],
  grounded: false,
  build(p) {
    const g = ramp(p.colour), t = ramp(p.tentacleColour), flach = p.bell === "flat";
    const hoehe0 = flach ? Math.max(3, Math.round(p.bellWidth * 0.32)) : Math.min(8, Math.round(p.bellWidth * 0.6));
    const arme = p.oralArms ? Math.round(p.tentacleLength * 0.7) + 1 : 0;
    // The rim at rest, placed so the whole swim stroke (up two pixels, bell two taller) stays inside the frame
    const zugMax = p.bellWidth < 12 ? 1 : 2, gesamt = Math.max(p.tentacleLength, arme) + hoehe0 + zugMax + 2;
    const rand0 = 1 + Math.floor((22 - gesamt) / 2) + 1 + hoehe0 + zugMax;
    return (a, _d, f) => {
      const b = new Pixels(W, H), schwimm = a === "swim";
      // Swim: the bell contracts (narrower, taller) and pushes up, then opens again and sinks
      const zug = schwimm ? [0, 1, 2, 2, 1, 0][f] >> (p.bellWidth < 12 ? 1 : 0) : [0, 0, 1, 0][f] > 0 && p.bellWidth > 10 ? 1 : 0;
      const dy = schwimm ? [0, 0, -1, -2, -2, -1][f] : [0, -1, -1, 0][f];
      const breite = p.bellWidth - 2 * zug, hoehe = hoehe0 + zug;
      const links = 12 - Math.floor(breite / 2), rechts = links + breite - 1, mitte = (links + rechts) / 2;
      const rand = rand0 + dy, oben = rand - hoehe + 1;
      // The bell: rows from the top, an ellipse half (dome) or a saucer (flat) that is widest at the rim
      for (let i = 0; i < hoehe; i++) {
        const y = oben + i, s = (hoehe - i - 0.5) / hoehe, k = flach ? Math.pow(1 - Math.pow(s, 2.5), 0.5) : Math.sqrt(1 - s * s);
        const hw = (breite / 2) * k, x0 = Math.round(mitte - hw + 0.5), x1 = Math.round(mitte + hw - 0.5);
        for (let x = x0; x <= x1; x++) {
          const c = i === 0 || x === x0 ? g.light : x === x1 ? g.dark : i === hoehe - 1 ? ((x - links + f) % 2 ? g.dark : g.base) : g.base;
          b.set(x, y, c);
        }
        if (i === 1 && x1 - x0 >= 5) { b.set(x0 + 2, y, g.light); b.set(x0 + 3, y, g.light); }
      }
      // Markings inside the bell, kept off its edges
      const innen = (x: number, y: number) => b.alpha(x - 1, y) && b.alpha(x + 1, y) && b.alpha(x, y - 1) && y < rand;
      const mal = (x: number, y: number, c: typeof g.base) => { if (innen(x, y)) b.set(x, y, c); };
      const my = rand - Math.max(1, Math.floor(hoehe / 3));
      if (p.markings === "rings") {
        const n = breite >= 13 ? 3 : 2, schritt = 4, x0 = Math.round(mitte - ((n - 1) * schritt) / 2 - 1);
        for (let k = 0; k < n; k++) { const x = x0 + k * schritt; mal(x, my - 1, g.light); mal(x + 2, my - 1, g.light); mal(x, my, g.light); mal(x + 1, my, g.light); mal(x + 2, my, g.light); }
      } else if (p.markings === "stripes") {
        for (let x = links + 2; x <= rechts - 2; x += 3) for (let y = oben + 1; y < rand; y++) {
          const xx = Math.round(mitte + (x - mitte) * Math.min(1, (y - oben + 1) / hoehe + 0.2));
          mal(xx, y, g.dark);
        }
      } else if (p.markings === "spots") {
        [[-0.3, 0.45], [0.15, 0.3], [0.32, 0.7], [-0.1, 0.75], [0.05, 0.55]].forEach(([u, v]) => mal(Math.round(mitte + u * breite), oben + Math.round(v * hoehe), g.light));
      }
      // Tentacles hang from the rim, waving all in the same phase so they never touch. Without oral arms they spread
      // evenly; with them they start at both edges of the rim and keep clear of the arms. Long ones keep four pixels apart,
      // short fringes three.
      const welle = (j: number) => Math.round(Math.sin(j * 0.55 - f * (schwimm ? 1.05 : 1.57)) * Math.min(1, j / 2) * (schwimm && zug === 2 ? 0 : 1));
      const cx = Math.floor(mitte), armBreite = breite % 2 ? 3 : 2;
      const spanne = breite - 3, schritt = p.tentacleLength <= 4 ? 3 : 4;
      const n = Math.min(p.tentacles, Math.floor((p.bellWidth - 3) / schritt) + 1);
      for (let k = 0; k < p.tentacles; k++) {
        let x: number;
        if (p.oralArms) {
          x = k % 2 ? rechts - schritt * (k >> 1) : links + schritt * (k >> 1);
          if (Math.abs(x - mitte) < armBreite / 2 + 2) continue;
        } else if (k < n) x = Math.round(mitte - spanne / 2 + (k * spanne) / (n - 1));
        else continue;
        const lang = p.tentacleLength - (k % 2) * Math.min(2, p.tentacleLength - 3);
        for (let j = 1; j <= lang; j++) b.set(x + welle(j), rand + j, j === lang ? t.light : j === 1 ? t.dark : t.base);
      }
      // Oral arms: a band in the middle, three pixels wide under an odd bell width and two under an even one so it sits centred, light folds running down it
      if (p.oralArms) {
        for (let j = 1; j <= arme; j++) {
          const x = cx + welle(j), y = rand + j;
          if (armBreite === 3) b.set(x - 1, y, g.light);
          b.set(x, y, j % 3 === f % 3 ? g.light : g.base); b.set(x + 1, y, g.dark);
        }
      }
      return b;
    };
  },
});
