import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const WASSER = hex("#7ab8e0");
const BLATT = hex("#4a7a34"), PAPIER = hex("#c9a46a"), ZINK = ramp("#8e9aa0");

export const florist = defineSprite({
  id: "florist", category: "characters",
  title: { de: "Floristin", en: "Florist" },
  description: {
    de: "Eine Floristin oder ein Florist in einem Hemd mit hochgekrempelten Ärmeln und einer Latzschürze oder einer Hüftschürze mit Tasche, aus der eine Schere ragt, mit einem Blumenstrauß in Packpapier, der bei der Arbeit nach vorn gereicht wird, oder einer Gießkanne aus Zink, mit der bei der Arbeit gegossen wird: Statur, Schürze, Frisur, Last, dazu Haut-, Haar-, Hemd-, Schürzen-, Hosen- und Blütenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A florist in a shirt with rolled-up sleeves and a bib apron or a waist apron with a pocket that a pair of scissors sticks out of, carrying a bouquet in brown paper that is held out at work, or a zinc watering can that pours at work: build, apron, hair, load, plus skin, hair, shirt, apron, trouser and bloom colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    apron: { type: "choice", options: ["bib", "waist"], default: "bib", label: { de: "Schürze", en: "Apron" },
      labels: { bib: { de: "Latzschürze", en: "bib apron" }, waist: { de: "Hüftschürze", en: "waist apron" } },
      describe: { de: "Eine Latzschürze von der Brust bis über die Knie mit Trägern über den Schultern, oder eine Hüftschürze von der Taille bis über die Knie mit einem Bund; beide mit einer Tasche vorn, aus der eine Schere ragt, hinten zur Schleife gebunden.", en: "A bib apron from the chest to below the knees with straps over the shoulders, or a waist apron from the waist to below the knees with a waistband; both with a pocket at the front that a pair of scissors sticks out of, tied in a bow at the back." } },
    hair: { type: "choice", options: ["short", "bun", "long"], default: "bun", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, long: { de: "lang", en: "long" } },
      describe: { de: "Kurze Haare, ein Dutt oben am Hinterkopf oder lange Haare bis auf die Schultern.", en: "Short hair, a bun high at the back of the head or long hair down to the shoulders." } },
    load: { type: "choice", options: ["bouquet", "can"], default: "bouquet", label: { de: "Last", en: "Load" },
      labels: { bouquet: { de: "Blumenstrauß", en: "bouquet" }, can: { de: "Gießkanne", en: "watering can" } },
      describe: { de: "Ein Blumenstrauß in einer Tüte aus Packpapier, aufrecht in der Hand vor der Brust, der bei der Arbeit nach vorn gereicht wird, oder eine Gießkanne aus Zink, die an der Hand hängt und bei der Arbeit gekippt wird, mit fallenden Tropfen.", en: "A bouquet in a cone of brown paper, held upright in the hand before the chest, that is held out to the front at work, or a zinc watering can hanging from the hand that is tipped at work, with falling drops." } },
    skin: { type: "color", default: "#c88a64", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of the face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#7a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond, rot oder grau.", en: "Colour of the hair: brown, black, blond, red or grey." } },
    shirt: { type: "color", default: "#e8e2d0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds und der hochgekrempelten Ärmel: #e8e2d0 cremeweiß, #8aa4c8 hellblau, #c86a5a ziegelrot.", en: "Colour of the shirt and its rolled-up sleeves: #e8e2d0 cream, #8aa4c8 light blue, #c86a5a brick red." } },
    apronColour: { type: "color", default: "#3a6a4a", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze: #3a6a4a flaschengrün wie im Blumenladen, #5a4a3a braunes Leinen, #2a3448 dunkelblau.", en: "Colour of the apron: #3a6a4a bottle green as in a flower shop, #5a4a3a brown linen, #2a3448 navy." } },
    trousers: { type: "color", default: "#3a3a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: #3a3a44 dunkelgrau, #2a3448 Jeansblau, #5a4a3a braun.", en: "Colour of the trousers and shoes: #3a3a44 dark grey, #2a3448 denim blue, #5a4a3a brown." } },
    bloom: { type: "color", default: "#d83a5a", label: { de: "Blüten", en: "Blooms" },
      describe: { de: "Farbe der Blüten im Strauß: #d83a5a rote Rosen, #f0c83a gelbe Tulpen, #e890b8 rosa Pfingstrosen, #8a5ac8 lila Flieder.", en: "Colour of the blooms in the bouquet: #d83a5a red roses, #f0c83a yellow tulips, #e890b8 pink peonies, #8a5ac8 purple lilac." } },
  },
  presets: {
    "flower-shop": { label: { de: "Blumenladen", en: "Flower shop" }, values: { apron: "bib", hair: "bun", load: "bouquet" } },
    "market-stall": { label: { de: "Marktstand", en: "Market stall" }, values: { build: "stout", apron: "waist", hair: "short", load: "can", shirt: "#8aa4c8", apronColour: "#5a4a3a", hairColour: "#2e2018" } },
    "wedding-florist": { label: { de: "Hochzeitsfloristin", en: "Wedding florist" }, values: { apron: "waist", hair: "long", apronColour: "#9a7a8a", bloom: "#e890b8", hairColour: "#d8b070", skin: "#f0c8a8" } },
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
    const haut = ramp(p.skin), hl = ramp(p.hairColour), haar = { ...hl, light: hl.base }, hemd = ramp(p.shirt), schurz = ramp(p.apronColour), hose = ramp(p.trousers), bl = ramp(p.bloom);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep, SCHERE = hemd.light;
    const k = p.build === "stout" ? 1 : 0, latz = p.apron === "bib", strauss = p.load === "bouquet";
    // An arm from the shoulder at x, y down: the sleeve, the rolled-up cuff, the bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 3, hemd); b.rect(x, y + 3, 2, 1, hemd.light); b.part(x, y + 4, 2, 3, haut);
    };
    // The bouquet upright, x its left column, y the top row of blooms: four blooms over leaves, the paper cone below
    const bouquet = (b: Pixels, x: number, y: number) => {
      b.rect(x - 1, y + 2, 6, 1, BLATT); b.set(x - 1, y + 1, BLATT); b.set(x + 4, y + 1, BLATT);
      b.rect(x, y, 4, 2, bl.base); b.set(x + 1, y - 1, bl.base); b.set(x + 2, y - 1, bl.base);
      b.set(x + 1, y + 1, bl.dark); b.set(x + 2, y + 1, bl.dark); b.set(x, y, bl.dark); b.set(x + 3, y, bl.dark);
      b.rect(x, y + 3, 4, 2, PAPIER); b.rect(x + 1, y + 5, 2, 2, PAPIER); b.set(x + 1, y + 7, PAPIER);
    };
    // The can from the side (spout to the right): body, handle bow, spout level or tipped
    const kanne = (b: Pixels, x: number, y: number, gekippt: boolean) => {
      b.part(x, y, 4, 3, ZINK);
      b.set(x + 1, y - 1, ZINK.dark); b.set(x + 2, y - 1, ZINK.dark);
      if (gekippt) { b.set(x + 4, y + 2, ZINK.base); b.set(x + 5, y + 3, ZINK.light); }
      else { b.set(x + 4, y + 1, ZINK.base); b.set(x + 5, y, ZINK.light); }
    };
    // Three drops falling from the spout, one pixel further down in every other frame
    const tropfen = (b: Pixels, x0: number, y0: number, s: number) => {
      for (let i = 0; i < 3; i++) { const y = y0 + 2 * i + s; if (y < 30) b.set(x0 + (i % 2), y, WASSER); }
    };
    // The hair on a head (its shine on the second row, so the outline stays dark) whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 5 + y, w - 4, 1, hl.light);
      if (p.hair === "bun") {
        if (seite) b.part(x - 1, 3 + y, 3, 3, haar, true);
        else b.part(x + w / 2 - 2, 2 + y, 4, 3, haar, true);
      } else if (p.hair === "long") {
        if (seite) b.part(x, 6 + y, 3, 10, haar);
        else if (hinten) b.part(x, 6 + y, w, 11, haar);
        else { b.part(x, 6 + y, 2, 10, haar); b.part(x + w - 2, 6 + y, 2, 10, haar); }
      }
    };
    // The torso from x, y, w wide: the shirt over the trousers and the apron, a pocket with scissors in front; vorn: from the front, hinten: from behind
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y, w, 8, hemd);
      b.part(x, y + 7, w, 3, hose);
      const oben = latz ? y + 1 : y + 6;
      if (vorn) {
        b.part(x + 1, oben, w - 2, y + 12 - oben, schurz);
        if (latz) { b.set(x + 1, y, schurz.dark); b.set(x + w - 2, y, schurz.dark); }
        else b.rect(x + 1, y + 6, w - 2, 1, schurz.dark);
        b.rect(mitte - 2, y + 8, 3, 2, schurz.dark); b.rect(mitte - 2, y + 8, 3, 1, schurz.light);
        b.set(mitte - 1, y + 7, SCHERE); b.set(mitte, y + 6, SCHERE);
      } else if (hinten) {
        if (latz) for (let i = 0; i <= 5; i++) { b.set(x + 2 + i, y + i, schurz.dark); b.set(x + w - 3 - i, y + i, schurz.dark); }
        b.rect(x, y + 6, w, 1, schurz.dark);
        b.rect(mitte - 2, y + 6, 4, 2, schurz.base); b.set(mitte - 1, y + 8, schurz.dark); b.set(mitte, y + 8, schurz.dark);
      } else {
        b.part(x + w - 2, oben, 2, y + 12 - oben, schurz);
        if (latz) b.set(x + w - 3, y, schurz.dark);
        b.set(x, y + 6, schurz.dark); b.set(x - 1, y + 7, schurz.dark);
        b.set(x + w - 1, y + 7, SCHERE); b.set(x + w, y + 6, SCHERE);
      }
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
      const y = arbeit ? 16 : 16 + hub;
      if (strauss) {
        // The forearm forward at the chest, the bouquet upright in the hand; at work it is held further out and a little higher
        const v = arbeit ? [0, 1, 2, 1][f] : 0, u = v > 1 ? 1 : 0;
        b.part(11, y, 2, 4, hemd); b.rect(13, y + 3, 1, 2, hemd.light); b.part(14, y + 3, 1 + v, 2, haut);
        bouquet(b, 15 + v, y + 1 - u);
        b.part(15 + v, y + 4 - u, 2, 2, haut);
        return b;
      }
      if (arbeit) {
        // The arm holds the can out in front; at stage 2 it tips and pours
        const stufe = [1, 2, 2, 1][f];
        b.part(11, 16, 2, 2, hemd); b.rect(12, 18, 1, 2, hemd.light); b.rect(13, 18, 2, 2, haut.base); b.part(15, 18, 1, 2, haut);
        kanne(b, 16, 19, stufe === 2);
        if (stufe === 2) tropfen(b, 21, 24, f === 1 ? 0 : 1);
        return b;
      }
      arm(b, 11, y);
      kanne(b, 10, y + 8, false);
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
        if (p.hair !== "long") for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, p.hair === "short" ? 5 : 3, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      // The free arm hangs at the side
      arm(b, hinten ? 17 + k : 5 - k, 16 + hub);
      const y = arbeit ? 16 : 16 + hub, s = f === 1 ? 0 : 1;
      if (strauss) {
        // From the front the bouquet is held before the chest; at work it is lifted towards the viewer. From behind the elbow moves out and in
        const v = arbeit ? [0, 1, 2, 1][f] : 0;
        if (hinten) { b.part(tx - v, y, 2, 3, hemd); b.part(tx - v + 1, y + 3, 2, 2, haut); return b; }
        b.part(tx, y, 2, 4, hemd); b.rect(tx - 1, y + 4, 2, 1, hemd.light); b.rect(tx - 2, y + 5 - v, 2, 1, haut.base);
        bouquet(b, tx - 6, y + 2 - v);
        b.part(tx - 4, y + 6 - v, 2, 2, haut);
        return b;
      }
      const stufe = arbeit ? [1, 2, 2, 1][f] : 0;
      if (stufe && !hinten) {
        // The hand holds the can out in front and tips it
        b.part(tx, 16, 2, 3, hemd); b.rect(tx - 1, 19, 2, 2, hemd.light); b.rect(tx - 2, 19, 1, 2, haut.base); b.part(14, 19, 1, 2, haut);
        b.part(14, 21, 4, 3, ZINK); b.set(15, 20, ZINK.dark); b.set(16, 20, ZINK.dark);
        if (stufe === 2) { b.set(13, 23, ZINK.base); b.set(12, 24, ZINK.light); tropfen(b, 11, 26, s); }
        else { b.set(13, 22, ZINK.base); b.set(12, 21, ZINK.light); }
        return b;
      }
      if (stufe) {
        // From behind the can is hidden; the elbow lifts while pouring
        b.part(tx, 16, 2, 3, hemd); b.part(tx - 1, 19 - (stufe - 1), 3, 2, hemd);
        if (stufe === 2) tropfen(b, tx - 2, 23, s);
        return b;
      }
      // The can hangs from the hand, seen end on
      arm(b, tx, y);
      const x = hinten ? tx - 2 : tx - 1;
      b.part(x, y + 8, 4, 3, ZINK); b.set(x + 1, y + 7, ZINK.dark); b.set(x + 2, y + 7, ZINK.dark);
      if (!hinten) b.set(x + 1, y + 9, ZINK.light);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
