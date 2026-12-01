import { Pixels, ramp } from "../../core/pixels";
import { rng } from "../../core/rng";
import { defineSprite } from "../define";

const W = 16, H = 16;
const METALL = ramp("#a8adb5"), SCHAUM = ramp("#faf8f2");
// Hair at the root, along the knot and at the tips
const HAAR = {
  badger: { wurzel: ramp("#d8cdb8"), band: ramp("#4a3e34"), spitze: ramp("#ece6da") },
  boar: { wurzel: ramp("#e2d2a8"), band: ramp("#c9ad78"), spitze: ramp("#efe4c6") },
  synthetic: { wurzel: ramp("#3a3a40"), band: ramp("#2a2a30"), spitze: ramp("#8a8a92") },
};

export const shavingBrush = defineSprite({
  id: "shaving-brush", category: "items",
  title: { de: "Rasierpinsel", en: "Shaving brush" },
  description: {
    de: "Ein Rasierpinsel als Pixel-Symbol für Inventar, Barbierstuben und Badezimmer: ein Haarbüschel in einer Metallzwinge auf einem gedrechselten oder geraden Griff, auf Wunsch mit Schaum. Im Lauf \"lather\" schlägt der Pinsel Schaum und das Büschel neigt sich hin und her. 16 × 16 Pixel.",
    en: "A shaving brush as a pixel icon for inventories, barber shops and bathrooms: a knot of hair in a metal ferrule on a turned or straight handle, with lather if you like. In the \"lather\" loop the brush whips up foam and the knot leans from side to side. 16 × 16 pixels.",
  },
  params: {
    knot: { type: "integer", min: 6, max: 10, default: 8, label: { de: "Büschelbreite", en: "Knot width" },
      describe: { de: "Breite des Haarbüschels an seiner breitesten Stelle in Pixeln: 6 ein schmaler Reisepinsel, 8 üblich, 10 ein dicker Pinsel.", en: "Width of the knot of hair at its widest in pixels: 6 a slim travel brush, 8 usual, 10 a fat brush." } },
    loft: { type: "integer", min: 3, max: 6, default: 5, label: { de: "Haarlänge", en: "Loft" },
      describe: { de: "Reihen Haar über der Zwinge: 3 kurz und fest, 5 üblich, 6 lang und weich.", en: "Rows of hair above the ferrule: 3 short and firm, 5 usual, 6 long and soft." } },
    handle: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Grifflänge", en: "Handle length" },
      describe: { de: "Reihen des Griffs unter der Zwinge: 3 kurz und gedrungen, 4 üblich, 5 ein langer Griff.", en: "Rows of the handle below the ferrule: 3 short and stubby, 4 usual, 5 a long handle." } },
    shape: { type: "choice", options: ["bulb", "fan"], default: "bulb", label: { de: "Büschelform", en: "Knot shape" },
      labels: { bulb: { de: "Kugel", en: "Bulb" }, fan: { de: "Fächer", en: "Fan" } },
      describe: { de: "Kugel: das Büschel ist oben gerundet; Fächer: es wird nach oben breiter und endet flach.", en: "Bulb: the knot is rounded on top; fan: it widens upwards and ends flat." } },
    grip: { type: "choice", options: ["turned", "straight"], default: "turned", label: { de: "Griffform", en: "Grip" },
      labels: { turned: { de: "gedrechselt", en: "turned" }, straight: { de: "gerade", en: "straight" } },
      describe: { de: "Gedrechselt hat eine schmale Taille und einen breiten Fuß; gerade ist ein Zylinder, so breit wie die Zwinge.", en: "Turned has a narrow waist and a wide foot; straight is a cylinder as wide as the ferrule." } },
    hair: { type: "choice", options: ["badger", "boar", "synthetic"], default: "badger", label: { de: "Haar", en: "Hair" },
      labels: { badger: { de: "Dachs", en: "Badger" }, boar: { de: "Borste", en: "Boar" }, synthetic: { de: "Kunsthaar", en: "Synthetic" } },
      describe: { de: "Dachs: helle Wurzeln, ein dunkles Band und helle Spitzen; Borste: blond; Kunsthaar: schwarz mit grauen Spitzen.", en: "Badger: light roots, a dark band and light tips; boar: blond; synthetic: black with grey tips." } },
    lather: { type: "boolean", default: true, label: { de: "Schaum", en: "Lather" },
      describe: { de: "An: weißer Schaum mit Bläschen sitzt oben auf dem Büschel. Aus: ein trockener Pinsel.", en: "On: white foam with bubbles sits on top of the knot. Off: a dry brush." } },
    wood: { type: "color", default: "#7a4a2a", label: { de: "Griff", en: "Handle" },
      describe: { de: "Farbe des Griffs: #7a4a2a Nussbaum, #e8dcc4 Bein oder Elfenbein-Ersatz, #22262c schwarzes Horn.", en: "Colour of the handle: #7a4a2a walnut, #e8dcc4 bone or faux ivory, #22262c black horn." } },
  },
  presets: {
    badger: { label: { de: "Dachshaar", en: "Badger" }, values: { hair: "badger", grip: "turned" } },
    travel: { label: { de: "Reisepinsel", en: "Travel brush" }, values: { knot: 6, loft: 4, handle: 3, grip: "straight", lather: false, wood: "#22262c" } },
    "boar-fan": { label: { de: "Borstenfächer", en: "Boar fan" }, values: { hair: "boar", shape: "fan", knot: 10, loft: 4, wood: "#22262c" } },
    synthetic: { label: { de: "Kunsthaar", en: "Synthetic" }, values: { hair: "synthetic", lather: false, loft: 6 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "lather", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p, seed) {
    const holz = ramp(p.wood), haar = HAAR[p.hair as keyof typeof HAAR], schaum = p.lather ? 2 : 0;
    // Senkrecht mittig: Schaum, Haar, eine Reihe Zwinge, Griff
    const top = 1 + Math.floor((14 - (schaum + p.loft + 1 + p.handle)) / 2), hy = top + schaum, zy = hy + p.loft;
    // Die Zwinge ist 2 Pixel schmaler als das Büschel (beim Fächer 4), mindestens 4
    const fw = Math.max(4, p.knot - (p.shape === "fan" ? 4 : 2)), links = (w: number) => 8 - Math.floor(w / 2);
    // Bläschen im Schaum: eine Phase pro Spalte aus dem Seed
    const r = rng(seed), phase = Array.from({ length: W }, () => Math.floor(r() * 4));
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // Im Lauf "lather" neigt sich die obere Hälfte des Büschels: 0, rechts, 0, links
      const neig = animation === "lather" ? [0, 1, 0, -1][f] : 0, t = animation === "lather" ? f : 0;
      // Das Haar: von der Zwinge aus breiter bis zur vollen Breite; Kugel oben gerundet, Fächer oben am breitesten
      for (let j = 0; j < p.loft; j++) {
        const y = zy - 1 - j, h = j / Math.max(1, p.loft - 1);
        let w = p.shape === "fan" ? Math.round(fw + (p.knot - fw) * h) : j === 0 ? fw : p.knot;
        if (p.shape === "bulb" && j === p.loft - 1) w = p.knot - 2;
        const dx = j >= p.loft / 2 ? neig : 0, x0 = links(w) + dx;
        // Wurzel unten, das Band in der Mitte, die Spitzen oben
        const tone = j === 0 ? haar.wurzel : j >= p.loft - (p.loft >= 4 ? 2 : 1) ? haar.spitze : haar.band;
        for (let i = 0; i < w; i++) b.set(x0 + i, y, i === 0 ? tone.light : i === w - 1 ? tone.dark : (i + j) % 3 === 0 ? tone.dark : tone.base);
      }
      // Schaum oben auf dem Büschel, mit Bläschen, die beim Schlagen wandern
      if (schaum) {
        const ws = p.shape === "fan" ? p.knot : p.knot - 2, x1 = links(ws) + neig;
        b.part(x1 + 1, top, ws - 2, 1, SCHAUM);
        b.part(x1, top + 1, ws, 1, SCHAUM);
        for (let i = 1; i < ws - 1; i++) if (((phase[i] + t) & 3) === 0) b.set(x1 + i, top + ((i + t) & 1), SCHAUM.dark);
        b.set(x1 + 1, top + 1, SCHAUM.light);
      }
      // Die Zwinge
      b.part(links(fw), zy, fw, 1, METALL);
      b.set(links(fw) + 1, zy, METALL.light);
      // Der Griff: gerade so breit wie die Zwinge, gedrechselt mit Kragen, schmaler Taille und Fuß
      for (let j = 0; j < p.handle; j++) {
        const y = zy + 1 + j, letzte = j === p.handle - 1;
        const w = p.grip === "straight" || letzte || j === 0 ? fw : Math.max(2, fw - 2);
        const x0 = links(w);
        for (let i = 0; i < w; i++) b.set(x0 + i, y, i === 0 ? holz.light : i === w - 1 || letzte ? holz.dark : holz.base);
      }
      return b;
    };
  },
});
