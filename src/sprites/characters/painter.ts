import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#201828"), HOLZ = hex("#c89a62");
const LEER: RGBA = [0, 0, 0, 0];
const ROT = hex("#c8402e"), BLAU = hex("#3a66b4");

export const painter = defineSprite({
  id: "painter", category: "characters",
  title: { de: "Maler", en: "Painter" },
  description: {
    de: "Ein Kunstmaler in einem weiten, langen Malerkittel mit Farbflecken und einem Halstuch, der in einer Hand eine Palette mit Farbtupfern und in der anderen einen Pinsel hält. Bei der Arbeit hebt er den Pinsel und tupft Farbe auf eine Leinwand vor sich. Statur, Frisur, Bart, Kopfbedeckung, Farbflecken und was er trägt, dazu Haut-, Haar-, Kittel-, Mützen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An artist in a loose, long painter's smock with paint spots and a neckerchief, holding a palette with dabs of paint in one hand and a brush in the other. At work he raises the brush and dabs paint onto a canvas before him. Build, hair, beard, headwear, paint spots and what he carries, plus skin, hair, smock, beret and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "long", "bald"], default: "long", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, long: { de: "lang", en: "long" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurze Haare, lange Haare bis auf die Schultern oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, long hair down to the shoulders, or a bald head with a fringe of hair above the ears." } },
    beard: { type: "choice", options: ["goatee", "full", "none"], default: "goatee", label: { de: "Bart", en: "Beard" },
      labels: { goatee: { de: "Spitzbart", en: "goatee" }, full: { de: "Vollbart", en: "full beard" }, none: { de: "keiner", en: "none" } },
      describe: { de: "Ein schmaler Spitzbart am Kinn mit einem Schnurrbart darüber, ein Vollbart über Kinn und Wangen oder ein glattes Gesicht.", en: "A narrow goatee on the chin with a moustache above it, a full beard over chin and cheeks, or a clean-shaven face." } },
    hat: { type: "choice", options: ["beret", "none"], default: "beret", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { beret: { de: "Baskenmütze", en: "beret" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine flache Baskenmütze, schräg aufgesetzt und zur Seite überhängend, oder keine.", en: "A flat beret worn at a slant and hanging over to one side, or none." } },
    carry: { type: "choice", options: ["palette", "brush", "none"], default: "palette", label: { de: "In der Hand", en: "Carries" },
      labels: { palette: { de: "Palette und Pinsel", en: "palette and brush" }, brush: { de: "Pinsel", en: "brush" }, none: { de: "nichts", en: "nothing" } },
      describe: { de: "Palette und Pinsel: eine Holzpalette mit Farbtupfern in der linken Hand und ein Pinsel in der rechten. Pinsel: nur der Pinsel. Nichts: leere Hände; bei der Arbeit hebt er die Hand, als zeichne er mit dem Finger.", en: "Palette and brush: a wooden palette with dabs of paint in the left hand and a brush in the right. Brush: the brush only. Nothing: empty hands; at work he raises the hand as if drawing with a finger." } },
    spots: { type: "boolean", default: true, label: { de: "Farbflecken", en: "Paint spots" },
      describe: { de: "Drei Farbflecken vorn auf dem Kittel: Rot, Blau und ein heller Ton der Mützenfarbe.", en: "Three spots of paint on the front of the smock: red, blue and a light shade of the beret colour." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: braun, schwarz, rot, blond oder grau.", en: "Colour of hair and beard: brown, black, red, blond or grey." } },
    smock: { type: "color", default: "#e6e0d2", label: { de: "Kittel", en: "Smock" },
      describe: { de: "Farbe des Malerkittels, etwa Naturweiß, Hellgrau oder Blau.", en: "Colour of the painter's smock, such as natural white, light grey or blue." } },
    beret: { type: "color", default: "#7a2a3a", label: { de: "Mützenfarbe", en: "Beret colour" },
      describe: { de: "Farbe der Baskenmütze und des Halstuchs, etwa Weinrot, Schwarz oder Dunkelblau.", en: "Colour of the beret and the neckerchief, such as wine red, black or navy." } },
    trousers: { type: "color", default: "#3e3c48", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe nehmen ihre dunkelsten Töne.", en: "Colour of the trousers; the shoes take their darkest shades." } },
  },
  presets: {
    artist: { label: { de: "Kunstmaler", en: "Artist" }, values: { carry: "palette" } },
    "art-teacher": { label: { de: "Kunstlehrerin", en: "Art teacher" }, values: { hair: "long", beard: "none", hat: "none", carry: "brush", smock: "#8aa8c8", beret: "#2a3a5a", hairColour: "#a8502a", trousers: "#4a3a32" } },
    "old-master": { label: { de: "Alter Meister", en: "Old master" }, values: { build: "stout", hair: "bald", beard: "full", smock: "#cfc8b8", beret: "#2a2630", hairColour: "#c8c4bc" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kittel = ramp(p.smock), muetze = ramp(p.beret), hose = ramp(p.trousers);
    // The shoes come from the deepest shades of the trousers
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, pinsel = p.carry !== "none", palette = p.carry === "palette";
    // The palette: a wooden board 5 wide with its corners cut and three dabs of paint along the top
    const paletteBild = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 5, 3, HOLZ); b.set(x, y + 2, LEER); b.set(x + 4, y, LEER);
      b.set(x, y, ROT); b.set(x + 1, y, BLAU); b.set(x + 2, y, muetze.light);
    };
    // Long sleeves of the smock, then the hand
    const armHaengend = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 6, kittel); b.part(x, y + 6, 2, 2, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const bob = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen && !pinsel ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The smock flares out towards its hem above the knees
      b.part(9 - k, 16 + bob, 6 + 2 * k, 7, kittel); b.part(8 - k, 22 + bob, 8 + 2 * k, 4, kittel);
      if (p.spots) { b.set(13 + k, 19 + bob, ROT); b.set(14 + k, 23 + bob, BLAU); }
      b.part(9, 7 + bob, 9, 9, haut, true);
      b.set(17, 12 + bob, haut.base);
      b.set(15, 11 + bob, AUGE);
      // The neckerchief knotted at the front of the neck
      b.rect(13, 16 + bob, 3, 1, muetze.base); b.set(15, 17 + bob, muetze.dark);
      if (p.hair === "bald") { b.rect(9, 10 + bob, 3, 2, haar.base); b.set(10, 9 + bob, haut.light); }
      else {
        b.part(9, 7 + bob, 9, 2, haar); b.rect(9, 9 + bob, 2, 2, haar.base);
        if (p.hair === "long") b.part(8, 9 + bob, 3, 7, haar);
      }
      if (p.beard === "goatee") { b.rect(15, 13 + bob, 3, 1, haar.base); b.rect(16, 14 + bob, 2, 2, haar.base); }
      else if (p.beard === "full") { b.part(12, 12 + bob, 6, 4, haar); b.set(17, 13 + bob, haar.deep); }
      if (p.hat === "beret") { b.part(8, 5 + bob, 10, 3, muetze); b.set(16, 4 + bob, muetze.dark); }
      if (arbeit) {
        // The palette held forward at the waist by the far hand, the near arm reaching to the canvas
        if (palette) paletteBild(b, 13, 21);
        const s = [0, 1, 2, 1][f];
        b.part(11, 16, 2, 3, kittel); b.part(12, 19 - s, 3, 2, kittel); b.part(15, 18 - s, 2, 2, haut);
        if (pinsel) { b.rect(17, 18 - s, 2, 1, AUGE); b.set(19, 18 - s, ROT); }
      } else {
        armHaengend(b, 11 + schwung, 16 + bob);
        // The brush held pointing forward and down
        if (pinsel) { b.rect(13 + schwung, 23 + bob, 2, 1, AUGE); b.set(15 + schwung, 24 + bob, ROT); }
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const bob = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + bob, 10 + 2 * k, 7, kittel); b.part(6 - k, 22 + bob, 12 + 2 * k, 4, kittel);
      if (p.spots && !hinten) { b.set(9, 19 + bob, ROT); b.set(14, 21 + bob, BLAU); b.set(10, 24 + bob, muetze.light); }
      b.part(7, 7 + bob, 10, 9, haut, true);
      if (!hinten) {
        b.rect(10, 16 + bob, 4, 1, muetze.base); b.rect(11, 17 + bob, 2, 1, muetze.dark);
        b.set(9, 11 + bob, AUGE); b.set(14, 11 + bob, AUGE);
        if (p.beard === "full") { b.part(8, 13 + bob, 8, 3, haar); b.rect(7, 11 + bob, 1, 2, haar.base); b.rect(16, 11 + bob, 1, 2, haar.base); b.rect(11, 14 + bob, 2, 1, haar.deep); }
        else if (p.beard === "goatee") { b.rect(10, 13 + bob, 4, 1, haar.base); b.rect(11, 14 + bob, 2, 2, haar.base); }
        else b.rect(11, 13 + bob, 2, 1, haut.base);
        if (p.hair === "bald") { b.rect(7, 9 + bob, 1, 3, haar.base); b.rect(16, 9 + bob, 1, 3, haar.base); b.set(10, 8 + bob, haut.light); }
        else {
          b.part(7, 7 + bob, 10, 2, haar);
          if (p.hair === "long") { b.part(6, 8 + bob, 2, 8, haar); b.part(16, 8 + bob, 2, 8, haar); }
        }
      } else {
        if (p.hair === "bald") b.rect(7, 10 + bob, 10, 2, haar.base);
        else if (p.hair === "long") b.part(6, 7 + bob, 12, 10, haar, true);
        else b.part(7, 7 + bob, 10, 5, haar, true);
        b.rect(10, 16 + bob, 4, 1, muetze.base);
      }
      if (p.hat === "beret") { b.part(6, 5 + bob, 12, 3, muetze); b.rect(hinten ? 5 : 17, 6 + bob, 1, 2, muetze.dark); b.set(12, 4 + bob, muetze.dark); }
      // The brush hand is on the left of the image (from behind on the right), the palette hand opposite
      const pinselX = hinten ? 17 + k : 5 - k, paletteX = hinten ? 5 - k : 17 + k;
      if (arbeit && !hinten) {
        // Dabbing: the brush hand comes up before the chest, the palette stays at the waist
        const s = [0, 1, 2, 1][f];
        b.part(pinselX, 16, 2, 3, kittel); b.part(pinselX + 1, 19 - s, 2, 2, haut);
        if (pinsel) { b.rect(pinselX + 2, 16 - s, 1, 3, AUGE); b.set(pinselX + 2, 15 - s, ROT); }
        b.part(paletteX, 16, 2, 4, kittel); b.part(paletteX - 1, 20, 2, 2, haut);
        if (palette) paletteBild(b, paletteX - 3, 21);
      } else if (arbeit) {
        // From behind the raised brush shows above the shoulder
        const s = [0, 1, 2, 1][f];
        b.part(5 - k, 16, 2, 3, kittel); b.part(4 - k, 19, 2, 2, haut);
        b.part(17 + k, 14 - s, 2, 5 + s, kittel); b.part(17 + k, 12 - s, 2, 2, haut);
        if (pinsel) { b.rect(18 + k, 9 - s, 1, 3, AUGE); b.set(18 + k, 8 - s, ROT); }
      } else {
        const vorP = gehen && f === 0 ? 1 : 0, vorF = gehen && f === 2 ? 1 : 0;
        armHaengend(b, pinselX, 16 + bob + vorP); armHaengend(b, paletteX, 16 + bob + vorF);
        if (pinsel && !hinten) { b.rect(pinselX, 24 + bob + vorP, 1, 2, AUGE); b.set(pinselX, 26 + bob + vorP, ROT); }
        if (palette && !hinten) paletteBild(b, paletteX - 3, 22 + bob + vorF);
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
