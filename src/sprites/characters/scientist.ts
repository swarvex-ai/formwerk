import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2a30"), GLAS = hex("#c8d8e0"), BRETT = hex("#9a7048");

export const scientist = defineSprite({
  id: "scientist", category: "characters",
  title: { de: "Forscherin", en: "Scientist" },
  description: {
    de: "Eine Forscherin oder ein Forscher im langen weißen Laborkittel über der Hose, mit Schutzbrille und einem Glaskolben oder einem Klemmbrett in der Hand. Bei der Arbeit hebt die Figur den Kolben vor die Augen und schwenkt ihn, oder sie schreibt auf dem Klemmbrett: Statur, Frisur, Schutzbrille, was sie hält, dazu Haut-, Haar-, Kittel-, Hosen- und Flüssigkeitsfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A scientist in a long white lab coat over trousers, with safety goggles and a flask or a clipboard in the hand. At work they lift the flask to their eyes and swirl it, or write on the clipboard: build, hair style, goggles, what they hold, plus skin, hair, coat, trouser and liquid colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare oder ein Dutt: ein runder Haarknoten von etwa 4 × 3 Pixeln oben am Hinterkopf.", en: "Short hair or a bun: a round knot of hair of about 4 × 3 pixels at the top of the back of the head." } },
    goggles: { type: "choice", options: ["forehead", "worn", "none"], default: "forehead", label: { de: "Schutzbrille", en: "Goggles" },
      labels: { forehead: { de: "auf der Stirn", en: "on the forehead" }, worn: { de: "aufgesetzt", en: "worn" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Schutzbrille mit hellen Gläsern und dunklem Band: hochgeschoben auf der Stirn, vor den Augen oder gar keine.", en: "Safety goggles with light lenses and a dark strap: pushed up on the forehead, over the eyes or none at all." } },
    holding: { type: "choice", options: ["flask", "clipboard"], default: "flask", label: { de: "In der Hand", en: "Holding" },
      labels: { flask: { de: "Glaskolben", en: "flask" }, clipboard: { de: "Klemmbrett", en: "clipboard" } },
      describe: { de: "Was die Figur hält: einen kleinen Glaskolben mit farbiger Flüssigkeit (etwa 3 × 5 Pixel) oder ein hölzernes Klemmbrett mit Papier (etwa 5 × 6 Pixel).", en: "What the figure holds: a small flask with coloured liquid (about 3 × 5 pixels) or a wooden clipboard with paper (about 5 × 6 pixels)." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, braun, schwarz oder blond, grau bei einer älteren Forscherin.", en: "Colour of the hair, brown, black or blond, grey for an older scientist." } },
    coat: { type: "color", default: "#e8ecee", label: { de: "Kittel", en: "Coat" },
      describe: { de: "Farbe des Kittels: #e8ecee weiß wie im Labor, #a8c8e0 hellblau, #7a9a6a grün wie im Gewächshaus.", en: "Colour of the coat: #e8ecee white as in a laboratory, #a8c8e0 light blue, #7a9a6a green as in a greenhouse." } },
    trousers: { type: "color", default: "#3a4058", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe sind ein dunkler Ton davon.", en: "Colour of the trousers; the shoes are a dark shade of it." } },
    liquid: { type: "color", default: "#5ac05a", label: { de: "Flüssigkeit", en: "Liquid" },
      describe: { de: "Farbe der Flüssigkeit im Kolben: #5ac05a grün, #4fa3d8 blau, #d0405e rot. Beim Klemmbrett die Farbe der Schrift.", en: "Colour of the liquid in the flask: #5ac05a green, #4fa3d8 blue, #d0405e red. With the clipboard the colour of the writing." } },
  },
  presets: {
    chemist: { label: { de: "Chemikerin", en: "Chemist" }, values: { hair: "bun", goggles: "worn", holding: "flask", hairColour: "#8a4a28", liquid: "#4fa3d8" } },
    professor: { label: { de: "Professor", en: "Professor" }, values: { hair: "short", build: "stout", goggles: "none", holding: "clipboard", hairColour: "#b0b0ae", trousers: "#5a4838" } },
    botanist: { label: { de: "Botanikerin", en: "Botanist" }, values: { hair: "bun", goggles: "none", holding: "clipboard", coat: "#7a9a6a", hairColour: "#2a2020", skin: "#8a5a3a", liquid: "#3a6a2a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kittel = ramp(p.coat), hose = ramp(p.trousers), fl = ramp(p.liquid);
    const k = p.build === "stout" ? 1 : 0, dutt = p.hair === "bun", kolben = p.holding === "flask";
    const schuh: Ramp = { ...hose, light: hose.dark, base: hose.deep, dark: hose.deep };
    // A small flask: a glass neck of two pixels, then a body of liquid three wide; s swirls the light pixel
    const flasche = (b: Pixels, x: number, y: number, s: number) => {
      b.rect(x, y, 1, 2, GLAS);
      b.rect(x - 1, y + 2, 3, 2, fl.base); b.rect(x - 1, y + 4, 3, 1, fl.dark); b.set(x + (s % 2 ? 1 : -1), y + 2, fl.light);
    };
    // A clipboard seen from the front: a wooden board with paper, a clip and n lines of writing
    const brett = (b: Pixels, x: number, y: number, n: number) => {
      b.rect(x, y, 5, 6, BRETT); b.rect(x + 1, y + 1, 3, 4, kittel.light); b.set(x + 2, y, AUGE);
      for (let i = 0; i < Math.min(n, 3); i++) b.rect(x + 1, y + 2 + i, i % 2 ? 2 : 3, 1, fl.dark);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The long coat: a dark fold at the back, the front edge a dark seam
      b.part(9 - k, 16 + hub, 6 + 2 * k, 11, kittel);
      b.rect(8 - k, 22 + hub, 1, 5, kittel.dark);
      b.rect(14 + k, 17 + hub, 1, 9, kittel.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(11, 11 + hub, haut.dark);
      b.set(15, 11 + hub, AUGE);
      b.part(9, 8 + hub, 1, 3, haar);
      b.rect(9, 6 + hub, 9, 2, haar.base);
      if (dutt) b.part(7, 5 + hub, 4, 3, haar, true);
      if (p.goggles === "worn") { b.rect(9, 10 + hub, 5, 1, AUGE); b.rect(14, 10 + hub, 3, 2, GLAS); b.set(15, 11 + hub, AUGE); b.set(17, 10 + hub, AUGE); }
      if (p.goggles === "forehead") { b.rect(9, 8 + hub, 5, 1, AUGE); b.rect(14, 7 + hub, 3, 2, GLAS); b.set(17, 8 + hub, AUGE); }
      if (arbeit) {
        // Forearm forward and up: the flask at eye height, swirled; or the clipboard held in front at the chest
        b.part(11, 16, 2, 3, kittel); b.rect(12, 18, 3, 2, kittel.dark);
        b.part(15, 15, 2, 4, kittel);
        if (kolben) { flasche(b, 19, 9, f); b.part(17, 14, 2, 2, haut); }
        else { b.rect(19, 13, 1, 7, BRETT); b.set(19, 12, AUGE); b.part(17, 17, 2, 2, haut); b.set(18, 13 + (f % 2) * 2, fl.dark); }
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, kittel);
        if (kolben) flasche(b, 12 + schwung, 22 + hub, 0);
        else { b.rect(13 + schwung, 19 + hub, 1, 6, BRETT); b.set(13 + schwung, 19 + hub, AUGE); }
        b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, kittel); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, schuh); b.part(12, 29 + rechts, 4, 2, schuh);
      // The coat reaches over the knees; open at the front over a dark shirt, with a breast pocket
      b.part(7 - k, 16 + hub, 10 + 2 * k, 11, kittel);
      if (!hinten) {
        b.rect(11, 16 + hub, 2, 3, hose.dark); b.rect(11, 19 + hub, 1, 8, kittel.dark);
        b.rect(13, 18 + hub, 2, 1, kittel.dark);
      } else b.rect(11, 22 + hub, 1, 5, kittel.dark);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        if (dutt) b.part(10, 3 + hub, 4, 3, haar, true);
        if (p.goggles === "worn") {
          b.rect(7, 10 + hub, 10, 1, AUGE); b.rect(8, 10 + hub, 3, 2, GLAS); b.rect(13, 10 + hub, 3, 2, GLAS);
          b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        }
        if (p.goggles === "forehead") { b.rect(7, 8 + hub, 10, 1, AUGE); b.rect(8, 7 + hub, 3, 2, GLAS); b.rect(13, 7 + hub, 3, 2, GLAS); }
      } else {
        b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
        if (dutt) b.part(10, 4 + hub, 4, 4, haar, true);
        if (p.goggles !== "none") b.rect(7, p.goggles === "worn" ? 10 + hub : 8 + hub, 10, 1, AUGE);
      }
      // The holding hand is on the right of the image (from behind on the left)
      const handX = hinten ? 5 - k : 17 + k, freiX = hinten ? 17 + k : 5 - k;
      if (arbeit && kolben) {
        // The arm comes up beside the head, the flask above the hand, swirled from side to side
        const y = f % 2 ? 12 : 13;
        b.part(handX, 16, 2, 2, kittel); b.part(handX, y + 2, 2, 14 - y, kittel);
        flasche(b, hinten ? handX : handX + 1, y - 5, f);
        b.part(handX, y, 2, 2, haut);
        arm(freiX, 0);
      } else if (arbeit) {
        // Both forearms in front: the clipboard against the chest, the other hand writes
        b.part(handX, 16, 2, 4, kittel); b.part(freiX, 16, 2, 4, kittel);
        if (!hinten) {
          brett(b, 10, 17, f);
          b.part(14, 20, 2, 2, haut); b.part(8, 19 + (f % 2), 2, 2, haut); b.set(10, 19 + (f % 2), AUGE);
        } else { b.part(handX + (handX < 12 ? 2 : -2), 19, 2, 2, haut); b.part(freiX + (freiX < 12 ? 2 : -2), 19, 2, 2, haut); }
      } else {
        const vor = gehen && f === 0 ? 1 : 0, x = hinten ? handX : handX + 1;
        if (kolben) flasche(b, x, 22 + hub + vor, 0);
        else brett(b, handX - 1, 20 + hub + vor, 3);
        arm(handX, vor);
        arm(freiX, gehen && f === 2 ? 1 : 0);
      }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
