import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#a87c50"), STAHL = ramp("#a8b0bc"), FLEISCH = ramp("#b8404a"), STROH = ramp("#d8bc78");

export const butcher = defineSprite({
  id: "butcher", category: "characters",
  title: { de: "Metzger", en: "Butcher" },
  description: {
    de: "Eine Metzgerin oder ein Metzger im weißen Kittel mit hochgekrempelten Ärmeln und einer gestreiften Schürze, mit weißem Käppi oder Strohhut; in der Hand ein Hackbeil. Bei der Arbeit holt das Beil über den Kopf aus und schlägt auf ein Stück Fleisch auf dem Hackblock, das in zwei Teile fällt: Statur, Kopfbedeckung, Schürzenstreifen, Schnurrbart, dazu Haut-, Haar-, Kittel-, Schürzen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A butcher in a white coat with rolled-up sleeves and a striped apron, with a white cap or a straw boater; in the hand a cleaver. At work the cleaver swings up over the head and comes down on a piece of meat on the butcher's block, which falls into two parts: build, headwear, apron stripes, moustache, plus skin, hair, coat, apron and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "choice", options: ["cap", "boater", "none"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { cap: { de: "weißes Käppi", en: "white cap" }, boater: { de: "Strohhut", en: "straw boater" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein flaches weißes Käppi im Kittelstoff, ein flacher Strohhut mit breiter Krempe und einem Band in der Schürzenfarbe wie beim Metzger von früher, oder nur das Haar.", en: "A flat white cap of the coat cloth, a flat straw boater with a wide brim and a band in the apron colour like an old-time butcher's, or bare hair." } },
    stripes: { type: "boolean", default: true, label: { de: "Streifen", en: "Stripes" },
      describe: { de: "An: helle Längsstreifen in der Kittelfarbe auf der Schürze, jede zweite Spalte. Aus: eine einfarbige Schürze.", en: "On: light lengthwise stripes in the coat colour on the apron, every other column. Off: a plain apron." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "Ein breiter Schnurrbart in der Haarfarbe über dem Mund.", en: "A broad moustache in the hair colour above the mouth." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3424", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Schnurrbart: schwarz, braun, rot, blond oder grau.", en: "Colour of hair and moustache: black, brown, red, blond or grey." } },
    coat: { type: "color", default: "#eeeae2", label: { de: "Kittel", en: "Coat" },
      describe: { de: "Farbe des Kittels, des Käppis und der Schürzenstreifen: #eeeae2 weiß, #d8e4ec hellblau.", en: "Colour of the coat, the cap and the apron stripes: #eeeae2 white, #d8e4ec pale blue." } },
    apronColour: { type: "color", default: "#2a3a6a", label: { de: "Schürze", en: "Apron" },
      describe: { de: "Grundfarbe der Schürze und des Hutbands: #2a3a6a Marineblau, #8a2a2a Weinrot, #2a5a3a Dunkelgrün.", en: "Base colour of the apron and the hat band: #2a3a6a navy, #8a2a2a burgundy, #2a5a3a dark green." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a3a40 Anthrazit, #4a4038 Braun, #2a3448 Dunkelblau.", en: "Colour of the trousers, the shoes are darker: #3a3a40 charcoal, #4a4038 brown, #2a3448 dark blue." } },
  },
  presets: {
    "village-butcher": { label: { de: "Dorfmetzger", en: "Village butcher" }, values: { hat: "boater", stripes: true, moustache: true } },
    "deli-counter": { label: { de: "Fleischtheke", en: "Deli counter" }, values: { build: "slim", hat: "cap", moustache: false, hairColour: "#c8904a", apronColour: "#8a2a2a" } },
    "market-stall": { label: { de: "Marktstand", en: "Market stall" }, values: { hat: "none", stripes: false, apronColour: "#2a5a3a", hairColour: "#a8a49c" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), m0 = ramp(p.coat), schuerze = ramp(p.apronColour), h0 = ramp(p.trousers);
    // Trousers without a light tone; shoes in its deep tone; the sleeves one shade darker than the coat
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const mantel = m0, aermel: Ramp = { ...m0, base: m0.dark, light: m0.base };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // The apron over a box: light stripes in the coat colour every other column
    const latz = (b: Pixels, x: number, y: number, w: number, h: number) => {
      b.part(x, y, w, h, schuerze);
      if (p.stripes) for (let i = x + 1; i < x + w - 1; i += 2) b.rect(i, y + 1, 1, h - 2, mantel.base);
    };
    // An arm from the shoulder at x, y down: the sleeve rolled up to the elbow, a bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 3, aermel); b.part(x, y + 3, 2, 4, haut); };
    // The cleaver from the hand at hx, hy: a short dark handle, then the blade, a steel block with a pale edge.
    // s: where the blade points (1 right, -1 left, 0 down, 2 or -2 up with the edge to the right or left)
    const beil = (b: Pixels, hx: number, hy: number, s: number) => {
      if (s === 0) { b.rect(hx, hy + 1, 1, 2, HOLZ.dark); b.rect(hx - 1, hy + 3, 3, 3, STAHL.base); b.rect(hx - 1, hy + 6, 3, 1, STAHL.light); return; }
      if (Math.abs(s) === 2) { b.rect(hx, hy - 2, 1, 2, HOLZ.dark); b.rect(hx - 1, hy - 6, 3, 4, STAHL.base); b.rect(s > 0 ? hx + 2 : hx - 2, hy - 6, 1, 4, STAHL.light); return; }
      const x = s > 0 ? hx + 1 : hx - 2;
      b.rect(x, hy, 2, 1, HOLZ.dark);
      const bx = s > 0 ? x + 2 : x - 3;
      b.rect(bx, hy - 1, 3, 4, STAHL.base); b.rect(bx, hy + 3, 3, 1, STAHL.light);
    };
    // The butcher's block, x its middle: a thick end-grain top on two legs; on it the meat, a red piece with a pale
    // rind of fat, or its two halves after the blow
    const block = (b: Pixels, x: number, halb: boolean) => {
      b.rect(x - 3, 21, 7, 3, HOLZ.base); b.rect(x - 3, 21, 7, 1, STROH.base);
      b.rect(x - 3, 24, 1, 7, HOLZ.dark); b.rect(x + 3, 24, 1, 7, HOLZ.dark);
      if (!halb) { b.rect(x - 2, 18, 5, 3, FLEISCH.base); b.rect(x - 2, 18, 5, 1, STROH.base); return; }
      b.rect(x - 3, 19, 2, 2, FLEISCH.base); b.rect(x - 3, 19, 2, 1, STROH.base);
      b.rect(x + 2, 19, 2, 2, FLEISCH.base); b.rect(x + 2, 19, 2, 1, STROH.base);
    };
    // Headwear and hair on a head whose left column is x and width w
    const kopf = (b: Pixels, x: number, w: number, y: number, hinten: boolean) => {
      if (p.hat === "boater") {
        b.part(x + 1, 2 + y, w - 2, 4, { ...STROH, light: STROH.base, dark: HOLZ.base }, true);
        b.rect(x + 1, 5 + y, w - 2, 1, schuerze.base);
        b.rect(x - 1, 6 + y, w + 2, 1, HOLZ.base);
        b.part(x, 7 + y, w, 1, haar);
      } else if (p.hat === "cap") {
        b.part(x, 4 + y, w, 3, { ...mantel, light: mantel.base }, true);
        b.rect(x, 6 + y, w, 1, mantel.dark);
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
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, mantel);
      latz(b, 12, 17 + hub, 3 + k, 9);
      // Work: raised over the head, coming down in front, striking the meat, lifting again
      const hand = [[7, 7], [19, 9], [17, 16], [19, 13]][f], seite = [-1, 2, 0, 2][f];
      const schwung = () => {
        linie(b, 12, 17 + hub, hand[0], hand[1] + 1, aermel.base); linie(b, 13, 17 + hub, hand[0] + 1, hand[1] + 1, aermel.base);
        linie(b, 12 + Math.round((hand[0] - 12) / 2), 17 + Math.round((hand[1] - 16) / 2), hand[0], hand[1] + 1, haut.base);
        beil(b, hand[0], hand[1], seite);
      };
      if (arbeit && f !== 2) schwung();
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      if (p.moustache) b.rect(14, 13 + hub, 3, 1, haar.base);
      kopf(b, 9, 9, hub, false);
      if (!arbeit) {
        // The cleaver hangs from the hand, blade down beside the leg
        arm(b, 11, 16 + hub);
        beil(b, 11, 22 + hub, 0);
        return b;
      }
      block(b, 19, f === 2);
      if (f === 2) schwung();
      b.part(hand[0], hand[1], 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The cleaver hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k, s = hinten ? -1 : 1;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, mantel);
      if (!hinten) latz(b, 8 - k, 17 + hub, 8 + 2 * k, 9);
      else b.rect(11, 20 + hub, 2, 1, schuerze.base);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.moustache) b.rect(9, 13 + hub, 6, 1, haar.base);
      }
      kopf(b, 7, 10, hub, hinten);
      arm(b, fx, 16 + (arbeit ? 0 : hub));
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        beil(b, tx + (hinten ? 0 : 1), 22 + hub, 0);
        return b;
      }
      // Chopping beside the body: the cleaver goes up over the shoulder and comes down onto the meat
      const gx = hinten ? 4 : 19;
      block(b, gx, f === 2);
      const hand = [[tx + s, 8], [tx + s, 11], [tx, 15], [tx + s, 13]][f];
      linie(b, tx, 16, hand[0], hand[1] + 1, aermel.base); linie(b, tx + 1, 16, hand[0] + 1, hand[1] + 1, aermel.base);
      linie(b, tx, 18, hand[0], hand[1] + 1, haut.base);
      if (f === 2) beil(b, gx, hand[1], 0);
      else beil(b, hand[0] + (s > 0 ? 0 : 1), hand[1], 2 * s);
      b.part(hand[0], hand[1], 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
