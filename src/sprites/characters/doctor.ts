import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2a30"), STAHL = hex("#98a4b0"), BRETT = hex("#9a7048"), GUMMI = hex("#c84a3a");

export const doctor = defineSprite({
  id: "doctor", category: "characters",
  title: { de: "Ärztin", en: "Doctor" },
  description: {
    de: "Eine Ärztin oder ein Arzt im langen weißen Kittel über der Hose, mit einem Stethoskop um den Hals, einem Stirnspiegel, wenn man will, und einem Klemmbrett oder einem Reflexhammer in der Hand. Bei der Arbeit schreibt die Figur auf dem Klemmbrett oder klopft mit dem Hammer: Statur, Frisur, Stethoskop, Stirnspiegel, was sie hält, dazu Haut-, Haar-, Kittel- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A doctor in a long white coat over trousers, with a stethoscope round the neck, a head mirror if you like, and a clipboard or a reflex hammer in the hand. At work they write on the clipboard or tap with the hammer: build, hair style, stethoscope, head mirror, what they hold, plus skin, hair, coat and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare oder ein Dutt: ein runder Haarknoten von etwa 4 × 3 Pixeln oben am Hinterkopf.", en: "Short hair or a bun: a round knot of hair of about 4 × 3 pixels at the top of the back of the head." } },
    stethoscope: { type: "boolean", default: true, label: { de: "Stethoskop", en: "Stethoscope" },
      describe: { de: "Ein Stethoskop um den Hals: ein dunkler Schlauch, der vorn auf beiden Seiten herabhängt, mit einem hellen Bruststück am Ende.", en: "A stethoscope round the neck: a dark tube hanging down the front on both sides, with a light chest piece at its end." } },
    mirror: { type: "boolean", default: false, label: { de: "Stirnspiegel", en: "Head mirror" },
      describe: { de: "Ein runder Stirnspiegel von 3 × 3 Pixeln an einem dunklen Band um den Kopf, wie beim Hals-Nasen-Ohren-Arzt.", en: "A round head mirror of 3 × 3 pixels on a dark band round the head, as an ear, nose and throat doctor wears it." } },
    holding: { type: "choice", options: ["clipboard", "hammer"], default: "clipboard", label: { de: "In der Hand", en: "Holding" },
      labels: { clipboard: { de: "Klemmbrett", en: "clipboard" }, hammer: { de: "Reflexhammer", en: "reflex hammer" } },
      describe: { de: "Was die Figur hält: ein hölzernes Klemmbrett mit Papier (etwa 5 × 6 Pixel) oder einen Reflexhammer mit hellem Stiel und rotem Gummikopf (etwa 3 × 6 Pixel).", en: "What the figure holds: a wooden clipboard with paper (about 5 × 6 pixels) or a reflex hammer with a light handle and a red rubber head (about 3 × 6 pixels)." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, braun, schwarz oder blond, grau bei einem alten Landarzt.", en: "Colour of the hair, brown, black or blond, grey for an old country doctor." } },
    coat: { type: "color", default: "#e8ecee", label: { de: "Kittel", en: "Coat" },
      describe: { de: "Farbe des Kittels: #e8ecee weiß wie in der Praxis, #a8c8e0 hellblau, #7aa89a grün wie im Krankenhaus.", en: "Colour of the coat: #e8ecee white as in a surgery, #a8c8e0 light blue, #7aa89a green as in a hospital." } },
    trousers: { type: "color", default: "#3a4058", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe und das Hemd unter dem Kittel sind ein dunkler Ton davon, die Schrift auf dem Klemmbrett ebenso.", en: "Colour of the trousers; the shoes and the shirt under the coat are a dark shade of it, and so is the writing on the clipboard." } },
  },
  presets: {
    "family-doctor": { label: { de: "Hausärztin", en: "Family doctor" }, values: { hair: "bun", holding: "clipboard", hairColour: "#8a4a28" } },
    "ear-doctor": { label: { de: "Ohrenarzt", en: "Ear doctor" }, values: { hair: "short", mirror: true, stethoscope: false, holding: "clipboard", skin: "#8a5a3a", hairColour: "#1e1a18" } },
    "country-doctor": { label: { de: "Landarzt", en: "Country doctor" }, values: { build: "stout", hair: "short", holding: "hammer", hairColour: "#b0b0ae", trousers: "#5a4838" } },
    "hospital-doctor": { label: { de: "Krankenhausärztin", en: "Hospital doctor" }, values: { hair: "bun", coat: "#7aa89a", trousers: "#5a8478", hairColour: "#2a2020" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kittel = ramp(p.coat), hose = ramp(p.trousers);
    const k = p.build === "stout" ? 1 : 0, dutt = p.hair === "bun", brettHand = p.holding === "clipboard";
    const schuh: Ramp = { ...hose, light: hose.dark, base: hose.deep, dark: hose.deep };
    // A clipboard seen from the front: a wooden board with paper, a clip and n lines of writing
    const brett = (b: Pixels, x: number, y: number, n: number) => {
      b.rect(x, y, 5, 6, BRETT); b.rect(x + 1, y + 1, 3, 4, kittel.light); b.set(x + 2, y, AUGE);
      for (let i = 0; i < Math.min(n, 3); i++) b.rect(x + 1, y + 2 + i, i % 2 ? 2 : 3, 1, hose.dark);
    };
    // A reflex hammer hanging from the hand: a light handle and the red rubber head below it
    const hammer = (b: Pixels, x: number, y: number) => { b.rect(x, y, 1, 3, STAHL); b.rect(x - 1, y + 3, 3, 2, GUMMI); };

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
      // The stethoscope round the neck, hanging down the front to the chest piece
      if (p.stethoscope) { b.rect(12, 16 + hub, 2, 1, AUGE); b.rect(14 + k, 17 + hub, 1, 3, AUGE); b.rect(14 + k, 20 + hub, 2, 2, STAHL); }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(11, 11 + hub, haut.dark);
      b.set(15, 11 + hub, AUGE);
      b.part(9, 8 + hub, 1, 3, haar);
      b.rect(9, 6 + hub, 9, 2, haar.base);
      if (dutt) b.part(7, 5 + hub, 4, 3, haar, true);
      if (p.mirror) { b.rect(9, 8 + hub, 6, 1, AUGE); b.rect(15, 6 + hub, 2, 3, STAHL); b.set(16, 7 + hub, AUGE); }
      if (arbeit) {
        // Forearm forward: the clipboard held up at the chest and written on, or the hammer raised and struck down
        b.part(11, 16, 2, 3, kittel); b.rect(12, 18, 3, 2, kittel.dark);
        b.part(15, 15, 2, 4, kittel);
        if (brettHand) { b.rect(19, 13, 1, 7, BRETT); b.set(19, 12, AUGE); b.part(17, 17, 2, 2, haut); b.set(18, 13 + (f % 2) * 2, hose.dark); }
        else if (f % 2 === 0) { b.rect(18, 13, 1, 4, STAHL); b.rect(17, 11, 3, 2, GUMMI); b.part(17, 16, 2, 2, haut); }
        else { b.rect(19, 18, 2, 1, STAHL); b.rect(21, 17, 2, 3, GUMMI); b.part(17, 17, 2, 2, haut); }
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, kittel);
        if (brettHand) { b.rect(13 + schwung, 19 + hub, 1, 6, BRETT); b.set(13 + schwung, 19 + hub, AUGE); }
        else hammer(b, 12 + schwung, 23 + hub);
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
        // The stethoscope: the tube round the neck and down both sides of the chest, the chest piece on the right
        if (p.stethoscope) {
          b.rect(9, 16 + hub, 1, 4, AUGE); b.rect(14, 16 + hub, 1, 4, AUGE);
          b.set(9, 20 + hub, STAHL); b.rect(14, 20 + hub, 2, 2, STAHL);
        }
      } else {
        b.rect(11, 22 + hub, 1, 5, kittel.dark);
        if (p.stethoscope) b.rect(9, 16 + hub, 6, 1, AUGE);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        if (dutt) b.part(10, 3 + hub, 4, 3, haar, true);
        if (p.mirror) { b.rect(7, 8 + hub, 10, 1, AUGE); b.rect(8, 6 + hub, 3, 3, STAHL); b.set(9, 7 + hub, AUGE); }
      } else {
        b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
        if (dutt) b.part(10, 4 + hub, 4, 4, haar, true);
        if (p.mirror) b.rect(7, 8 + hub, 10, 1, AUGE);
      }
      // The holding hand is on the right of the image (from behind on the left)
      const handX = hinten ? 5 - k : 17 + k, freiX = hinten ? 17 + k : 5 - k;
      if (arbeit && !brettHand) {
        // The forearm comes up in front of the chest; the hammer is raised, then taps down two pixels lower
        const tief = f % 2, hx = handX + (hinten ? 2 : -2);
        b.part(handX, 16, 2, 4 + tief, kittel);
        if (!hinten) { b.rect(hx + 1, 14 + 2 * tief, 1, 4, STAHL); b.rect(hx, 12 + 2 * tief, 3, 2, GUMMI); }
        b.part(hx, 18 + tief, 2, 2, haut);
        arm(freiX, 0);
      } else if (arbeit) {
        // Both forearms in front: the clipboard against the chest, the other hand writes
        b.part(handX, 16, 2, 4, kittel); b.part(freiX, 16, 2, 4, kittel);
        if (!hinten) {
          brett(b, 10, 17, f);
          b.part(14, 20, 2, 2, haut); b.part(8, 19 + (f % 2), 2, 2, haut); b.set(10, 19 + (f % 2), AUGE);
        } else { b.part(handX + (handX < 12 ? 2 : -2), 19, 2, 2, haut); b.part(freiX + (freiX < 12 ? 2 : -2), 19 + (f % 2), 2, 2, haut); }
      } else {
        const vor = gehen && f === 0 ? 1 : 0;
        if (brettHand) brett(b, handX - 1, 20 + hub + vor, 3);
        else hammer(b, handX + (hinten ? 0 : 1), 23 + hub + vor);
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
