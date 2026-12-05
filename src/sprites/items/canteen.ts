import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const BLECH = ramp("#b8bec8"), GLANZ = hex("#ffffff"), DECKEL = ramp("#4a4a50"), KORK = ramp("#b08850"), WASSER = ramp("#7fc8f0");

export const canteen = defineSprite({
  id: "canteen", category: "items",
  title: { de: "Feldflasche", en: "Canteen" },
  description: {
    de: "Eine Feldflasche als Pixel-Symbol für Inventare, Wanderungen, Zeltlager und Durst: eine runde Flasche, eine eckige Armeeflasche mit runden Ecken oder eine schmale Trinkflasche, mit Stoffbezug und Naht oder aus blankem Aluminium, mit Schraubdeckel oder Korken. Im Lauf \"uncap\" hebt sich der Verschluss, kippt zur Seite und ein Tropfen Wasser springt heraus. 16 × 16 Pixel.",
    en: "A canteen as a pixel icon for inventories, hikes, camps and thirst: a round flask, a square army canteen with rounded corners or a slim drinking bottle, with a cloth cover and seam or of bare aluminium, with a screw cap or a cork. In the \"uncap\" loop the stopper lifts, tips aside and a drop of water jumps out. 16 × 16 pixels.",
  },
  params: {
    shape: { type: "choice", options: ["army", "round", "bottle"], default: "army", label: { de: "Form", en: "Shape" },
      labels: { army: { de: "Armeeflasche", en: "army canteen" }, round: { de: "rund", en: "round" }, bottle: { de: "Trinkflasche", en: "bottle" } },
      describe: { de: "Form der Flasche: eckig mit runden Ecken wie eine Armeefeldflasche, eine runde flache Flasche wie bei Pfadfindern, oder eine schmale gerade Trinkflasche mit Schultern.", en: "Shape of the canteen: square with rounded corners like an army canteen, a round flat flask like a scout's, or a slim straight drinking bottle with shoulders." } },
    width: { type: "integer", min: 7, max: 11, default: 9, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite der Flasche in Pixeln (die Trinkflasche ist 3 Pixel schmaler): 7 klein, 9 üblich, 11 eine dicke Flasche für einen langen Marsch.", en: "Width of the canteen in pixels (the bottle is 3 pixels narrower): 7 small, 9 usual, 11 a fat canteen for a long march." } },
    height: { type: "integer", min: 6, max: 9, default: 8, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe der Flasche ohne Hals und Verschluss in Pixeln: 6 flach, 8 üblich, 9 hoch.", en: "Height of the canteen without neck and stopper in pixels: 6 squat, 8 usual, 9 tall." } },
    cap: { type: "choice", options: ["screw", "cork"], default: "screw", label: { de: "Verschluss", en: "Stopper" },
      labels: { screw: { de: "Schraubdeckel", en: "screw cap" }, cork: { de: "Korken", en: "cork" } },
      describe: { de: "Verschluss auf dem Hals: ein breiter dunkler Schraubdeckel, oder ein Korken, der oben breiter ist als unten.", en: "Stopper on the neck: a wide dark screw cap, or a cork that is wider at the top than at the bottom." } },
    cover: { type: "boolean", default: true, label: { de: "Bezug", en: "Cover" },
      describe: { de: "An: ein Bezug aus Filz oder Segeltuch in der gewählten Farbe, mit einer Naht in der Mitte. Aus: blankes Aluminium mit einem Glanzstreifen.", en: "On: a felt or canvas cover in the chosen colour, with a seam down the middle. Off: bare aluminium with a glint." } },
    colour: { type: "color", default: "#6b7040", label: { de: "Bezugsfarbe", en: "Cover colour" },
      describe: { de: "Farbe des Bezugs (nur mit Bezug): #6b7040 olivgrün wie beim Militär, #3a5a8a blau, #8a6a40 braunes Segeltuch.", en: "Colour of the cover (only with a cover): #6b7040 olive drab as in the army, #3a5a8a blue, #8a6a40 brown canvas." } },
  },
  presets: {
    scout: { label: { de: "Pfadfinder", en: "Scout" }, values: { shape: "round", width: 10, height: 9, cap: "cork", colour: "#3a5a8a" } },
    aluminium: { label: { de: "Aluminium", en: "Aluminium" }, values: { shape: "bottle", width: 9, height: 9, cover: false } },
    canvas: { label: { de: "Segeltuch", en: "Canvas" }, values: { width: 11, height: 7, colour: "#8a6a40" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "uncap", frames: 4, fps: 5, loop: true }],
  grounded: false,
  build(p) {
    const stoff = ramp(p.colour), haut = p.cover ? stoff : BLECH;
    const B = p.shape === "bottle" ? p.width - 3 : p.width, Hb = p.height;
    const hals = B % 2 ? 3 : 2, kappe = hals + 2;
    // Rows from the top: stopper 2, neck 1, body Hb; centred, so the lifted stopper still clears the top row
    const links = Math.floor((W - B) / 2), rechts = links + B - 1;
    const oben = Math.floor((H - (Hb + 3)) / 2) + 3, unten = oben + Hb - 1;
    const mitte = (links + rechts) / 2, halsLinks = Math.round(mitte - (hals - 1) / 2);
    const innen = (x: number, y: number) => {
      if (x < links || x > rechts || y < oben || y > unten) return false;
      const i = Math.min(x - links, rechts - x), j = Math.min(y - oben, unten - y);
      if (p.shape === "round") {
        const dx = (x - mitte) / (B / 2), dy = (y - (oben + unten) / 2) / (Hb / 2);
        return dx * dx + dy * dy <= 1.08;
      }
      // The bottle: a shoulder row one pixel in at each side, and the bottom corners cut
      if (p.shape === "bottle") return y === oben ? i >= 1 : !(y === unten && i === 0);
      // The army canteen: square shoulders, a rounder bottom
      return y - oben < unten - y ? i + j >= 1 : i + j >= 2;
    };
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // The body: light along the top and left edge, dark along the bottom and right
      for (let y = oben; y <= unten; y++) for (let x = links; x <= rechts; x++) {
        if (!innen(x, y)) continue;
        const dunkel = !innen(x + 1, y) || !innen(x, y + 1), hell = !innen(x - 1, y) || !innen(x, y - 1);
        b.set(x, y, dunkel ? haut.dark : hell ? haut.light : haut.base);
      }
      if (p.cover) {
        // A seam down the middle of the cover
        const naht = Math.round(mitte + 0.01);
        for (let y = oben + 1; y < unten; y++) if (innen(naht, y - 1) && innen(naht, y + 1)) b.set(naht, y, stoff.deep);
      } else {
        // A glint down the left third of the bare metal
        const gx = links + Math.max(1, Math.floor(B / 4));
        for (let y = oben + 2; y <= unten - 2; y++) if (innen(gx - 1, y)) b.set(gx, y, GLANZ);
      }
      // The neck of bare metal
      for (let x = halsLinks; x < halsLinks + hals; x++) b.set(x, oben - 1, x === halsLinks + hals - 1 ? BLECH.dark : BLECH.light);
      // The stopper: lifts one pixel, moves two to the right while a drop of water jumps out, and sits down again
      const hoch = animation === "uncap" && f > 0 ? 1 : 0, seit = animation === "uncap" && f === 2 ? 2 : 0;
      const kx = halsLinks - (kappe - hals) / 2 + seit, ky = oben - 3 - hoch;
      const r = p.cap === "screw" ? DECKEL : KORK;
      for (let j = 0; j < 2; j++) {
        // The cork narrows to the neck in its lower row; the screw cap is as wide in both rows
        const w = p.cap === "cork" && j === 1 ? hals : kappe;
        const x0 = p.cap === "cork" && j === 1 ? halsLinks + seit : kx;
        for (let x = x0; x < x0 + w; x++) b.set(x, ky + j, x === x0 + w - 1 || j === 1 ? r.dark : r.light);
      }
      if (animation === "uncap" && f === 2) { b.set(halsLinks - 1, oben - 3, WASSER.light); b.set(halsLinks - 1, oben - 2, WASSER.base); }
      return b;
    };
  },
});
