import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const WEISS = ramp("#ece8e0");

export const confectioner = defineSprite({
  id: "confectioner", category: "characters",
  title: { de: "Zuckerbäcker", en: "Confectioner" },
  description: {
    de: "Eine Zuckerbäckerin oder ein Zuckerbäcker in einer weißen Schürze mit Streifen in der Schürzenfarbe, mit kurzen Ärmeln und bloßen Unterarmen, mit einer kleinen weißen Kochmütze, einer gestreiften Mütze oder ohne Kopfbedeckung; in der Hand eine weiße Papiertüte voller Bonbons. Bei der Arbeit wird ein Strang Zuckermasse zwischen beiden Händen gezogen: zusammengedrückt, auseinandergezogen, lang und dünn gezogen und zur Schlaufe zusammengelegt. Statur, Kopfbedeckung, Streifen, dazu Haut-, Haar-, Hemd-, Streifen-, Hosen- und Zuckerfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A confectioner in a white apron with stripes in the apron colour, short sleeves and bare forearms, in a small white chef's hat, a striped cap or bare-headed; in the hand a white paper bag full of sweets. At work a rope of candy is pulled between both hands: pressed together, pulled apart, drawn out long and thin and folded into a loop. Build, headwear, stripes, plus skin, hair, shirt, stripe, trouser and candy colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["toque", "cap", "none"], default: "toque", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { toque: { de: "Kochmütze", en: "chef's hat" }, cap: { de: "gestreifte Mütze", en: "striped cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine kleine weiße Kochmütze mit gebauschtem Oberteil über einem Band, eine flache Mütze mit Streifen wie die Schürze, oder nur das Haar.", en: "A small white chef's hat with a puffed top over a band, a flat cap striped like the apron, or bare hair." } },
    stripes: { type: "choice", options: ["wide", "thin"], default: "wide", label: { de: "Streifen", en: "Stripes" },
      labels: { wide: { de: "breit", en: "wide" }, thin: { de: "schmal", en: "thin" } },
      describe: { de: "Breite Streifen, zwei Pixel farbig und zwei weiß, wie bei einer Zuckerstange, oder schmale Streifen, abwechselnd ein Pixel farbig und einer weiß.", en: "Wide stripes, two pixels of colour and two of white like a candy cane, or thin stripes, one pixel of colour and one of white in turn." } },
    skin: { type: "color", default: "#e0b088", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe des Haars: schwarz, braun, rot, blond oder grau.", en: "Colour of the hair: black, brown, red, blond or grey." } },
    shirt: { type: "color", default: "#8ac0e0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit kurzen Ärmeln: #8ac0e0 Hellblau, #e88aa8 Rosa, #eeeae2 Weiß.", en: "Colour of the short-sleeved shirt: #8ac0e0 light blue, #e88aa8 pink, #eeeae2 white." } },
    apronColour: { type: "color", default: "#c83a4a", label: { de: "Streifen", en: "Stripe colour" },
      describe: { de: "Farbe der Streifen auf der weißen Schürze: #c83a4a Kirschrot, #3a8a5a Minzgrün, #6a4ab0 Veilchenlila.", en: "Colour of the stripes on the white apron: #c83a4a cherry red, #3a8a5a mint green, #6a4ab0 violet." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a3a40 Anthrazit, #4a4038 Braun, #2a3448 Dunkelblau.", en: "Colour of the trousers, the shoes are darker: #3a3a40 charcoal, #4a4038 brown, #2a3448 dark blue." } },
    candy: { type: "color", default: "#f0a0c0", label: { de: "Zuckermasse", en: "Candy" },
      describe: { de: "Farbe der gezogenen Zuckermasse und der Bonbons in der Tüte: #f0a0c0 Rosa, #f0d060 Zitronengelb, #90d0b0 Minzgrün.", en: "Colour of the pulled candy and the sweets in the bag: #f0a0c0 pink, #f0d060 lemon yellow, #90d0b0 mint green." } },
  },
  presets: {
    "candy-kitchen": { label: { de: "Bonbonküche", en: "Candy kitchen" }, values: { headwear: "toque", shirt: "#eeeae2", apronColour: "#c83a4a" } },
    "seaside-rock": { label: { de: "Zuckerstangen am Strand", en: "Seaside rock" }, values: { headwear: "cap", stripes: "thin", apronColour: "#2a5ab0", shirt: "#e88aa8", candy: "#f0d060" } },
    "mint-shop": { label: { de: "Minzladen", en: "Mint shop" }, values: { build: "stout", headwear: "none", apronColour: "#3a8a5a", candy: "#90d0b0", hairColour: "#a0a0a0" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), streifen = ramp(p.apronColour), zucker = ramp(p.candy), h0 = ramp(p.trousers);
    // Trousers without a light tone; shoes in its deep tone; the sleeves one shade darker than the shirt
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const aermel: Ramp = { ...hemd, base: hemd.dark, light: hemd.base };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0, breit = p.stripes === "wide";
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // Vertical stripes over a box, counted from x0 so that both halves of a mirrored view agree
    const gestreift = (b: Pixels, x: number, y: number, w: number, h: number, x0: number) => {
      for (let i = x; i < x + w; i++) {
        const m = (((i - x0) % 4) + 4) % 4;
        if (breit ? m < 2 : m % 2 === 0) b.rect(i, y, 1, h, streifen.base);
      }
    };
    // The white apron from the chest to the knees with its stripes
    const schurz = (b: Pixels, x: number, y: number, w: number, h: number, x0: number) => {
      b.part(x, y, w, h, { ...WEISS, light: WEISS.base });
      gestreift(b, x + 1, y + 1, w - 2, h - 2, x0);
    };
    // An arm from the shoulder at x, y down: a short sleeve, a bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 3, aermel); b.part(x, y + 3, 2, 4, haut); };
    // The paper bag hanging from the hand at x, y: a white bag with a folded top and sweets peeking out
    const tuete = (b: Pixels, x: number, y: number) => {
      b.rect(x - 1, y + 1, 4, 4, WEISS.base); b.rect(x - 1, y + 5, 4, 1, WEISS.dark);
      b.rect(x - 1, y, 1, 1, zucker.base); b.rect(x + 2, y, 1, 1, zucker.dark);
    };
    // The candy rope from a to b, sagging by s in the middle: twisted, two pixels of candy, one of white;
    // dick makes it two pixels thick
    const strang = (b: Pixels, ax: number, ay: number, bx: number, by: number, s: number, dick: boolean) => {
      const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
      for (let i = 0; i < n + 1; i++) {
        const t = i / n, x = Math.round(ax + (bx - ax) * t), y = Math.round(ay + (by - ay) * t + s * 4 * t * (1 - t));
        const c = i % 3 === 2 ? WEISS.light : zucker.base;
        b.set(x, y, c);
        if (dick) b.set(x, y + 1, i % 3 === 2 ? zucker.base : zucker.dark);
      }
    };
    // The folded loop hanging from the hands: two strands two pixels thick down from x and x + w - 2, joined at
    // the bottom, the inner pixels in the dark candy tone
    const schlaufe = (b: Pixels, x: number, y: number, w: number, h: number) => {
      b.rect(x, y, 2, h, zucker.base); b.rect(x + w - 2, y, 2, h, zucker.base); b.rect(x, y + h - 2, w, 2, zucker.base);
      b.rect(x + 1, y, 1, h - 1, zucker.dark); b.rect(x + w - 2, y, 1, h - 1, zucker.dark); b.rect(x + 1, y + h - 2, w - 2, 1, zucker.dark);
      for (let j = 1; j < h - 2; j += 3) { b.set(x, y + j, WEISS.light); b.set(x + w - 1, y + j + 1, WEISS.light); }
    };
    // Headwear and hair on a head whose left column is x and width w
    const kopf = (b: Pixels, x: number, w: number, y: number, hinten: boolean) => {
      if (p.headwear === "toque") {
        b.part(x - 2, 2 + y, w + 4, 3, WEISS, true);
        b.rect(x, 5 + y, w, 2, WEISS.base); b.rect(x, 5 + y, w, 1, WEISS.dark);
        b.part(x, 7 + y, w, 1, haar);
      } else if (p.headwear === "cap") {
        b.part(x, 4 + y, w, 3, { ...WEISS, light: WEISS.base }, true);
        gestreift(b, x, 5 + y, w, 2, x);
        b.part(x, 7 + y, w, 1, haar);
      } else b.part(x, 5 + y, w, 3, { ...haar, light: haar.base }, true);
      if (hinten) b.rect(x, 8 + y, w, 4, haar.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      // Work: the far hand holds the upper end of the rope, the near hand the lower end
      const oben = [[17, 16], [18, 13], [18, 10], [17, 16]][f], unten = [[17, 18], [18, 20], [18, 22], [17, 17]][f];
      if (arbeit) linie(b, 11, 17, oben[0], oben[1] + 1, aermel.dark);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, hemd);
      schurz(b, 12, 17 + hub, 3 + k, 9, 13);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub, false);
      if (!arbeit) {
        // The bag hangs from the hand beside the leg
        arm(b, 11, 16 + hub);
        tuete(b, 12, 23 + hub);
        return b;
      }
      // Pressed into a lump, pulled apart, drawn out long, folded into a loop that hangs below the hands
      if (f === 0) { b.part(18, 16, 4, 4, zucker); b.set(19, 17, WEISS.light); }
      else if (f === 3) schlaufe(b, 19, 17, 4, 7);
      else strang(b, oben[0] + 1, oben[1] + 1, unten[0] + 1, unten[1], f === 1 ? 2 : 3, f === 1);
      b.part(oben[0], oben[1], 2, 2, haut);
      linie(b, 12, 17 + hub, unten[0], unten[1] + 1, aermel.base); linie(b, 13, 17 + hub, unten[0] + 1, unten[1] + 1, aermel.base);
      linie(b, 12 + Math.round((unten[0] - 12) / 2), 17 + Math.round((unten[1] - 16) / 2), unten[0], unten[1] + 1, haut.base);
      b.part(unten[0], unten[1], 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The bag hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      // Work: both hands in front of the chest; the rope between them, behind the body when seen from behind
      const lx = [8, 4, 3, 8][f] - k, rx = [14, 18, 19, 14][f] + k, hy = [18, 17, 14, 16][f];
      const zug = () => {
        if (f === 0) { b.part(9, hy - 1, 6, 4, zucker); b.set(11, hy, WEISS.light); }
        else if (f === 3) schlaufe(b, 9, hy + 1, 6, 8);
        else strang(b, lx + 2, hy + 1, rx - 1, hy + 1, f === 1 ? 2 : 3, f === 1);
      };
      if (arbeit && hinten) zug();
      bein(8, links); bein(12, rechts);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, hemd);
      if (!hinten) schurz(b, 8 - k, 17 + hub, 8 + 2 * k, 9, 8 - k);
      else b.rect(8 - k, 21 + hub, 8 + 2 * k, 1, streifen.base);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      kopf(b, 7, 10, hub, hinten);
      if (!arbeit) {
        arm(b, fx, 16 + hub);
        arm(b, tx, 16 + hub);
        tuete(b, tx + (hinten ? 0 : 1), 23 + hub);
        return b;
      }
      for (const [sx, hx] of [[5 - k, lx], [17 + k, rx]]) {
        linie(b, sx, 16, hx, hy + 1, aermel.base); linie(b, sx + 1, 16, hx + 1, hy + 1, aermel.base);
        linie(b, sx + (hx < sx ? 0 : 1), 18, hx + (hx < sx ? 0 : 1), hy + 1, haut.base);
      }
      if (!hinten) zug();
      b.part(lx, hy, 2, 2, haut); b.part(rx, hy, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
