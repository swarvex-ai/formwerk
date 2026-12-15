import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#a87c50"), STAHL = ramp("#a8b0bc"), NUDEL = ramp("#e8d090"), FLAMME = ramp("#4a8ae0");

export const noodleCook = defineSprite({
  id: "noodle-cook", category: "characters",
  title: { de: "Nudelkoch", en: "Noodle cook" },
  description: {
    de: "Eine Nudelköchin oder ein Nudelkoch mit Stirnband oder Kopftuch, kurzen hochgekrempelten Ärmeln und einer Schürze; in der Hand ein Nudelsieb an einem langen Stiel. Bei der Arbeit steht ein Suppentopf auf einem Gasbrenner daneben: das Sieb taucht in den Topf, hebt die Nudeln heraus, wirft sie hoch und schlägt das Wasser ab. Statur, Kopfbedeckung, Schürze, dazu Haut-, Haar-, Hemd-, Schürzen-, Tuch- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A noodle cook with a headband or a head wrap, short rolled-up sleeves and an apron; in the hand a noodle strainer on a long handle. At work a stock pot stands beside them on a gas burner: the strainer dips into the pot, lifts the noodles out, tosses them up and shakes the water off. Build, headwear, apron, plus skin, hair, shirt, apron, cloth and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["headband", "wrap", "none"], default: "headband", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { headband: { de: "Stirnband", en: "headband" }, wrap: { de: "Kopftuch", en: "head wrap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein zusammengedrehtes Tuch um die Stirn, hinten geknotet, wie am Nudelstand üblich; ein Tuch, das das ganze Haar bedeckt; oder nur das Haar.", en: "A twisted cloth round the forehead, knotted at the back, as usual at a noodle stall; a cloth that covers all the hair; or bare hair." } },
    apron: { type: "choice", options: ["bib", "waist"], default: "bib", label: { de: "Schürze", en: "Apron" },
      labels: { bib: { de: "Latzschürze", en: "bib apron" }, waist: { de: "Hüftschürze", en: "waist apron" } },
      describe: { de: "Eine Latzschürze von der Brust bis zu den Knien, oder eine Hüftschürze vom Gürtel bis zu den Knien, über der das Hemd zu sehen ist.", en: "A bib apron from the chest to the knees, or a waist apron from the belt to the knees with the shirt showing above it." } },
    skin: { type: "color", default: "#e0b088", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#2a2420", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe des Haars: schwarz, braun, rot, blond oder grau.", en: "Colour of the hair: black, brown, red, blond or grey." } },
    shirt: { type: "color", default: "#3a3a44", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit kurzen Ärmeln: #3a3a44 Schwarzgrau, #eeeae2 Weiß, #2a4a7a Indigo.", en: "Colour of the short-sleeved shirt: #3a3a44 charcoal, #eeeae2 white, #2a4a7a indigo." } },
    apronColour: { type: "color", default: "#2a4a7a", label: { de: "Schürze", en: "Apron" },
      describe: { de: "Farbe der Schürze: #2a4a7a Indigo, #3a3a44 Schwarzgrau, #8a3a2a Rostrot.", en: "Colour of the apron: #2a4a7a indigo, #3a3a44 charcoal, #8a3a2a rust red." } },
    cloth: { type: "color", default: "#eeeae2", label: { de: "Tuch", en: "Cloth" },
      describe: { de: "Farbe von Stirnband oder Kopftuch: #eeeae2 Weiß, #c83a3a Rot, #2a4a7a Indigo.", en: "Colour of the headband or head wrap: #eeeae2 white, #c83a3a red, #2a4a7a indigo." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a3a40 Anthrazit, #4a4038 Braun, #2a3448 Dunkelblau.", en: "Colour of the trousers, the shoes are darker: #3a3a40 charcoal, #4a4038 brown, #2a3448 dark blue." } },
  },
  presets: {
    "ramen-stall": { label: { de: "Ramen-Stand", en: "Ramen stall" }, values: { headwear: "headband", apron: "waist", cloth: "#c83a3a" } },
    "soba-shop": { label: { de: "Soba-Laden", en: "Soba shop" }, values: { headwear: "wrap", shirt: "#eeeae2", apronColour: "#2a4a7a", cloth: "#2a4a7a" } },
    "night-market": { label: { de: "Nachtmarkt", en: "Night market" }, values: { build: "stout", headwear: "none", apronColour: "#8a3a2a", hairColour: "#6a4a2a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schuerze = ramp(p.apronColour), tuch = ramp(p.cloth), h0 = ramp(p.trousers);
    // Trousers without a light tone; shoes in its deep tone; the sleeves one shade darker than the shirt
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const aermel: Ramp = { ...hemd, base: hemd.dark, light: hemd.base };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0, latz = p.apron === "bib";
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // The apron over a box: a bib from the chest, or from the belt with the shirt above it
    const schurz = (b: Pixels, x: number, y: number, w: number, h: number) => {
      const oben = latz ? 0 : 4;
      b.part(x, y + oben, w, h - oben, schuerze);
      if (!latz) b.rect(x, y + oben, w, 1, schuerze.dark);
    };
    // An arm from the shoulder at x, y down: a short sleeve, a bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 3, aermel); b.part(x, y + 3, 2, 4, haut); };
    // The noodle strainer: a dark wooden handle from the hand at hx, hy to the rim at bx, by, then a steel mesh
    // basket four pixels wide narrowing to two; voll puts noodles on the rim, hoch tosses some above it
    const sieb = (b: Pixels, hx: number, hy: number, bx: number, by: number, voll: boolean, hoch: boolean) => {
      linie(b, hx, hy, bx, by - 1, HOLZ.dark);
      b.rect(bx - 2, by, 4, 1, STAHL.light);
      b.rect(bx - 2, by + 1, 4, 1, STAHL.dark); b.set(bx - 1, by + 1, STAHL.base); b.set(bx + 1, by + 1, STAHL.base);
      b.rect(bx - 1, by + 2, 2, 1, STAHL.dark);
      if (voll) { b.rect(bx - 2, by - 1, 4, 1, NUDEL.base); }
      if (hoch) { b.rect(bx - 1, by - 3, 2, 2, NUDEL.base); }
    };
    // The stock pot on a gas burner, x its middle: a steel pot with a light rim, blue flames under it, the burner
    // ring on two legs in the shoe tone
    const topf = (b: Pixels, x: number) => {
      b.part(x - 3, 20, 7, 7, STAHL);
      b.rect(x - 3, 20, 7, 1, STAHL.light); b.rect(x - 3, 22, 7, 1, STAHL.dark);
      for (let i = -2; i < 3; i++) b.set(x + i, 27, FLAMME.base);
      b.rect(x - 3, 28, 7, 1, AUGE);
      b.rect(x - 3, 29, 1, 2, AUGE); b.rect(x + 3, 29, 1, 2, AUGE);
    };
    // Headwear and hair on a head whose left column is x and width w; seite: where the back of the head is
    // (-1 left, 1 right, 0 seen from the front or behind)
    const kopf = (b: Pixels, x: number, w: number, y: number, hinten: boolean, seite: number) => {
      if (p.headwear === "wrap") b.part(x, 4 + y, w, 4, { ...tuch, light: tuch.base }, true);
      else b.part(x, 5 + y, w, 3, { ...haar, light: haar.base }, true);
      if (p.headwear === "headband") b.rect(x, 7 + y, w, 1, tuch.base);
      if (hinten) b.rect(x, 8 + y, w, 4, haar.base);
      if (p.headwear === "none") return;
      // The knot: two short ends hanging at the back of the head
      const r = p.headwear === "wrap" ? 6 : 7;
      if (seite !== 0) { const kx = seite < 0 ? x - 1 : x + w; b.rect(kx, r + y, 1, 3, tuch.dark); }
      else if (hinten) { b.rect(x + w / 2 - 1, r + y, 2, 1, tuch.dark); b.rect(x + w / 2 - 1, r + 1 + y, 1, 2, tuch.dark); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, hemd);
      schurz(b, 12, 17 + hub, 3 + k, 9);
      // The head goes over the working arm, which reaches forward under the chin
      const gesicht = () => {
        b.part(9, 6 + hub, 9, 10, haut, true);
        b.set(17, 12 + hub, haut.base);
        b.set(15, 11 + hub, AUGE);
        b.set(11, 11 + hub, haut.dark);
        b.rect(15, 14 + hub, 2, 1, haut.dark);
        b.part(9, 8 + hub, 2, 3, haar);
        kopf(b, 9, 9, hub, false, -1);
      };
      if (!arbeit) {
        gesicht();
        // The strainer hangs from the hand, basket down beside the leg
        arm(b, 11, 16 + hub);
        sieb(b, 12, 23 + hub, 13, 26 + hub, false, false);
        return b;
      }
      // Work: dipped into the pot, lifted out with the noodles tossed up, shaken down hard, held to drain
      const hand = [[17, 15], [18, 11], [18, 15], [18, 13]][f], korb = [[20, 21], [21, 12], [21, 17], [21, 15]][f];
      linie(b, 12, 17 + hub, hand[0], hand[1] + 1, aermel.base); linie(b, 13, 17 + hub, hand[0] + 1, hand[1] + 1, aermel.base);
      linie(b, 12 + Math.round((hand[0] - 12) / 2), 17 + Math.round((hand[1] - 16) / 2), hand[0], hand[1] + 1, haut.base);
      sieb(b, hand[0] + 1, hand[1], korb[0], korb[1], f !== 0, f === 1);
      topf(b, 19);
      gesicht();
      b.part(hand[0], hand[1], 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The strainer hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k, s = hinten ? -1 : 1;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, hemd);
      if (!hinten) schurz(b, 8 - k, 17 + hub, 8 + 2 * k, 9);
      else b.rect(8 - k, 21 + hub, 8 + 2 * k, 1, schuerze.dark);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      kopf(b, 7, 10, hub, hinten, 0);
      arm(b, fx, 16 + (arbeit ? 0 : hub));
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        sieb(b, tx + 1, 23 + hub, tx + 1, 26 + hub, false, false);
        return b;
      }
      // Beside the body: the strainer goes into the pot, comes up high, is shaken down and held to drain
      const gx = hinten ? 4 : 19;
      const hy = [14, 8, 13, 11][f], hx = tx + s;
      linie(b, tx, 16, hx, hy + 1, aermel.base); linie(b, tx + 1, 16, hx + 1, hy + 1, aermel.base);
      linie(b, tx, 18, hx, hy + 1, haut.base);
      const bx = gx + (hinten ? 1 : 0), by = [21, hy + 4, hy + 4, hy + 4][f];
      sieb(b, bx, hy + 1, bx, by, f !== 0, f === 1);
      topf(b, gx);
      b.part(hx, hy, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
