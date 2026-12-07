import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622"), SILBER = hex("#c8ccd0");
const KOFFER = hex("#8a5a30"), RIEMEN = AUGE;

export const bellhop = defineSprite({
  id: "bellhop", category: "characters",
  title: { de: "Hotelpage", en: "Bellhop" },
  description: {
    de: "Eine Hotelpagin, ein Hotelpage oder ein Portier in einer kurzen Jacke mit Stehkragen und einer Knopfreihe, im langen Portiersmantel mit zwei Knopfreihen oder in Weste mit Fliege, mit Pillbox-Hut, Schirmmütze oder ohne, mit einem Koffer, der bei der Arbeit angehoben und abgestellt wird, oder einem silbernen Tablett mit einem Brief, das bei der Arbeit nach vorn gereicht wird: Statur, Kleidung, Kopfbedeckung, Frisur, Gepäck, dazu Haut-, Haar-, Uniform-, Besatz- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A hotel bellhop or doorman in a short jacket with a stand-up collar and one row of buttons, a long doorman's coat with two rows of buttons or a waistcoat with a bow tie, with a pillbox hat, a peaked cap or bare-headed, carrying a suitcase that is lifted and set down at work, or a silver salver with a letter that is held out at work: build, clothes, headwear, hair, load, plus skin, hair, uniform, trim and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    wear: { type: "choice", options: ["jacket", "coat", "waistcoat"], default: "jacket", label: { de: "Kleidung", en: "Clothes" },
      labels: { jacket: { de: "Pagenjacke", en: "bellhop jacket" }, coat: { de: "Portiersmantel", en: "doorman's coat" }, waistcoat: { de: "Weste", en: "waistcoat" } },
      describe: { de: "Eine kurze Jacke in der Uniformfarbe mit Stehkragen und Ärmelaufschlägen in der Besatzfarbe und einer Knopfreihe in der Mitte, wie beim Pagen; ein langer Mantel bis über die Knie mit zwei Knopfreihen und einem Saum in der Besatzfarbe, wie beim Portier an der Tür; oder eine Weste über einem weißen Hemd mit Fliege.", en: "A short jacket in the uniform colour with a stand-up collar and cuffs in the trim colour and one row of buttons down the middle, as a bellhop wears; a long coat to below the knees with two rows of buttons and a hem in the trim colour, as the doorman wears at the door; or a waistcoat over a white shirt with a bow tie." } },
    headwear: { type: "choice", options: ["pillbox", "peaked", "none"], default: "pillbox", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { pillbox: { de: "Pillbox-Hut", en: "pillbox hat" }, peaked: { de: "Schirmmütze", en: "peaked cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein kleiner runder Hut ohne Krempe oben auf dem Kopf, wie ihn Pagen tragen, eine Schirmmütze mit dunklem Schirm nach vorn, wie beim Portier, beide in der Uniformfarbe mit einem Band in der Besatzfarbe, oder keine.", en: "A small round hat without a brim on top of the head, as bellhops wear, a peaked cap with a dark peak to the front, as a doorman wears, both in the uniform colour with a band in the trim colour, or none." } },
    hair: { type: "choice", options: ["short", "bun"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare oder ein Dutt am Hinterkopf, unter einer Mütze tief im Nacken.", en: "Short hair or a bun at the back of the head, low on the nape under a cap." } },
    load: { type: "choice", options: ["suitcase", "salver"], default: "suitcase", label: { de: "Gepäck", en: "Load" },
      labels: { suitcase: { de: "Koffer", en: "suitcase" }, salver: { de: "Tablett", en: "salver" } },
      describe: { de: "Ein brauner Lederkoffer, der an der Hand hängt und bei der Arbeit angehoben und wieder abgestellt wird, oder ein kleines silbernes Tablett mit einem weißen Brief auf der flachen Hand, das bei der Arbeit nach vorn gereicht wird.", en: "A brown leather suitcase hanging from the hand that is lifted and set down again at work, or a small silver salver with a white letter on the flat hand that is held out to the front at work." } },
    skin: { type: "color", default: "#c88a64", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#2e2018", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond, rot oder grau.", en: "Colour of the hair: brown, black, blond, red or grey." } },
    uniform: { type: "color", default: "#b02a2a", label: { de: "Uniform", en: "Uniform" },
      describe: { de: "Farbe von Jacke, Mantel oder Weste und der Mütze: #b02a2a rot wie beim klassischen Pagen, #2a4a3a dunkelgrün, #2a3448 dunkelblau.", en: "Colour of the jacket, coat or waistcoat and of the hat: #b02a2a red as for the classic bellhop, #2a4a3a dark green, #2a3448 navy." } },
    trim: { type: "color", default: "#d8a83a", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Knöpfen, Kragen, Ärmelaufschlägen, Mantelsaum, Mützenband und Fliege, etwa Messing #d8a83a oder Silber #c8ccd0.", en: "Colour of the buttons, collar, cuffs, coat hem, hat band and bow tie, such as brass #d8a83a or silver #c8ccd0." } },
    trousers: { type: "color", default: "#22242c", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: meist dunkel, #22242c schwarzblau, #2a2a2c schwarz.", en: "Colour of the trousers and shoes: usually dark, #22242c blue-black, #2a2a2c black." } },
  },
  presets: {
    bellboy: { label: { de: "Page", en: "Bellboy" }, values: { wear: "jacket", headwear: "pillbox", load: "suitcase" } },
    doorman: { label: { de: "Portier", en: "Doorman" }, values: { build: "stout", wear: "coat", headwear: "peaked", uniform: "#2a4a3a", hairColour: "#8a8a88" } },
    concierge: { label: { de: "Concierge", en: "Concierge" }, values: { wear: "waistcoat", headwear: "none", hair: "bun", load: "salver", uniform: "#2a3448", trim: "#c8ccd0", hairColour: "#a8642a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 8, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), uni = ramp(p.uniform), hose = ramp(p.trousers), HEMD = ramp("#ecebe4");
    const BESATZ = hex(p.trim);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, mantel = p.wear === "coat", weste = p.wear === "waistcoat";
    const koffer = p.load === "suitcase", muetze = p.headwear !== "none";
    // The sleeve colour: the uniform's own, or the white shirt under the waistcoat
    const aermel = weste ? HEMD : uni;
    // An arm from the shoulder at x, y down: a sleeve with a trim cuff (jacket and coat) and the hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 5, aermel);
      if (!weste) b.rect(x, y + 4, 2, 1, BESATZ);
      b.part(x, y + 5, 2, 2, haut);
    };
    // The suitcase hanging from a hand whose top is at y: seen from the side (x is its left edge) or edge-on from the front
    const kofferSeite = (b: Pixels, x: number, y: number) => {
      b.rect(x + 2, y, 2, 1, RIEMEN);
      b.rect(x, y + 1, 6, 5, KOFFER); b.rect(x, y + 3, 6, 1, RIEMEN); b.set(x + 2, y + 2, BESATZ);
    };
    const kofferKante = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 3, 1, RIEMEN); b.rect(x, y + 1, 3, 5, KOFFER); b.rect(x, y + 3, 3, 1, RIEMEN);
    };
    // The salver on a flat hand: a silver plate with a white letter on it, x its left edge, y the plate row
    const tablett = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 6, 1, SILBER); b.rect(x + 1, y - 1, 3, 1, HEMD.light);
    };
    // The hair on top of a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair !== "bun") return;
      if (seite) b.part(x - 1, (muetze ? 10 : 3) + y, 3, muetze ? 3 : 4, haar, true);
      else if (hinten) b.part(x + w / 2 - 2, (muetze ? 10 : 3) + y, 4, 3, haar, true);
      else if (!muetze) b.part(x + w / 2 - 2, 2 + y, 4, 3, haar, true);
    };
    // The hat on a head whose left column is x and width w: a pillbox on top, or a peaked cap with its peak to the front (vorn) or to the right (seite)
    const hut = (b: Pixels, x: number, w: number, y: number, seite: boolean, vorn: boolean) => {
      if (p.headwear === "pillbox") {
        b.part(x + 2, 2 + y, w - 4, 3, uni, true);
        b.rect(x + 2, 4 + y, w - 4, 1, BESATZ);
        return;
      }
      b.part(x, 3 + y, w, 4, uni, true);
      b.rect(x, 6 + y, w, 1, BESATZ);
      if (seite) b.rect(x + w - 2, 7 + y, 4, 1, AUGE);
      else if (vorn) b.rect(x + 1, 7 + y, w - 2, 1, AUGE);
    };
    // The torso from x, y, w wide: a short jacket with a stand-up collar and one row of buttons, a long coat with two rows and a hem, or a waistcoat over the shirt with a bow tie
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      if (mantel) {
        b.part(x, y, w, 11, uni);
        b.rect(x, y + 10, w, 1, BESATZ);
        if (vorn) {
          b.rect(mitte - 2, y, 4, 1, uni.light);
          for (const yy of [y + 2, y + 4, y + 6]) { b.set(mitte - 2, yy, BESATZ); b.set(mitte + 1, yy, BESATZ); }
          b.rect(mitte, y + 8, 1, 2, uni.dark);
        } else if (hinten) { b.rect(x + 1, y, w - 2, 1, uni.light); b.rect(mitte, y + 7, 1, 3, uni.dark); }
        else { b.rect(x + w - 2, y, 2, 1, uni.light); for (const yy of [y + 2, y + 4, y + 6]) b.set(x + w - 1, yy, BESATZ); }
        return;
      }
      if (!weste) {
        b.part(x, y, w, 8, uni);
        if (vorn) {
          b.rect(mitte - 2, y, 4, 1, BESATZ);
          for (const yy of [y + 2, y + 4, y + 6]) b.rect(mitte - 1, yy, 2, 1, BESATZ);
        } else if (hinten) b.rect(x + 1, y, w - 2, 1, BESATZ);
        else { b.rect(x + w - 2, y, 2, 1, BESATZ); for (const yy of [y + 2, y + 4, y + 6]) b.set(x + w - 1, yy, BESATZ); }
        return;
      }
      // Waistcoat: the white shirt at the neck and the sleeves, the bow tie at the collar
      b.part(x, y, w, 7, HEMD);
      if (vorn) {
        b.part(x + 1, y + 1, mitte - x - 1, 7, uni); b.part(mitte + 1, y + 1, x + w - mitte - 2, 7, uni);
        b.rect(mitte - 2, y, 2, 1, BESATZ); b.rect(mitte + 1, y, 2, 1, BESATZ); b.set(mitte, y, BESATZ);
        for (const yy of [y + 3, y + 5]) b.set(mitte + 1, yy, BESATZ);
      } else if (hinten) b.part(x + 1, y + 1, w - 2, 7, uni);
      else { b.part(x + 1, y + 1, w - 2, 7, uni); b.rect(x + w - 1, y, 1, 1, BESATZ); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      haare(b, 9, 9, hub, true, false);
      if (muetze) hut(b, 9, 9, hub, true, false);
      if (koffer) {
        // The near arm hangs with the case in its hand; at work it lifts the case to the hip and sets it down
        const h = arbeit ? [0, 2, 4, 2][f] : 0;
        const y = arbeit ? 16 : 16 + hub;
        b.part(11, y, 2, 5 - h / 2, aermel);
        if (!weste && h === 0) b.rect(11, y + 4, 2, 1, BESATZ);
        b.part(11, y + 5 - h, 2, 2, haut);
        kofferSeite(b, 9, y + 7 - h);
        return b;
      }
      // The forearm forward at the chest, the salver on the flat hand; at work it is held further out and a little higher
      const v = arbeit ? [0, 1, 2, 1][f] : 0, y = arbeit ? 16 : 16 + hub;
      b.part(11, y, 2, 3, aermel); b.part(13, y + 2, 2 + v, 2, aermel); b.part(15 + v, y + 2 - (v > 1 ? 1 : 0), 2, 2, haut);
      tablett(b, 14 + v, y + 1 - (v > 1 ? 1 : 0));
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The load hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUHE); b.part(12, 28 + rechts, 4, 3, SCHUHE);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, p.hair === "short" ? 5 : 3, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      if (muetze) hut(b, 7, 10, hub, false, !hinten);
      // The free arm hangs at the side
      arm(b, hinten ? 17 + k : 5 - k, 16 + hub);
      if (koffer) {
        // The case hangs edge-on beside the leg, on the outer side; at work it is lifted to the hip and set down
        const h = arbeit ? [0, 2, 4, 2][f] : 0, y = arbeit ? 16 : 16 + hub;
        b.part(tx, y, 2, 5 - h / 2, aermel);
        if (!weste && h === 0) b.rect(tx, y + 4, 2, 1, BESATZ);
        b.part(tx, y + 5 - h, 2, 2, haut);
        kofferKante(b, hinten ? tx - 1 : tx, y + 7 - h);
        return b;
      }
      if (hinten) {
        // From behind the elbow shows, bent forward; at work it moves out and in
        const e = arbeit ? [0, 1, 2, 1][f] : 0, y = arbeit ? 16 : 16 + hub;
        b.part(tx - e, y, 2, 3, aermel); b.part(tx - e + 1, y + 3, 2, 2, aermel);
        return b;
      }
      // The salver held before the chest on the flat hand; at work it is lifted towards the viewer
      const v = arbeit ? [0, 1, 2, 1][f] : 0, y = arbeit ? 16 : 16 + hub;
      b.part(tx, y, 2, 3, aermel); b.part(tx - 1, y + 3 - v, 2, 2, aermel); b.part(tx - 3, y + 3 - v, 2, 2, haut);
      tablett(b, tx - 6, y + 3 - v);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
