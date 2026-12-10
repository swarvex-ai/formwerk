import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STROH = { ...ramp("#c8a050"), light: hex("#c8a050") }, TRAUBE = hex("#5a2a5a"), BEERE = hex("#8a4a8a"), GLAS = hex("#dce6ea");

export const winemaker = defineSprite({
  id: "winemaker", category: "characters",
  title: { de: "Winzer", en: "Winemaker" },
  description: {
    de: "Eine Winzerin oder ein Winzer im Hemd mit hochgekrempelten Ärmeln und einer Latz- oder Hüftschürze, ohne Kopfbedeckung, mit Strohhut oder Baskenmütze; in der Hand ein Weidenkorb voller Trauben oder ein Weinglas. Bei der Arbeit pflückt die freie Hand eine Traube und legt sie in den Korb, oder das Glas wird geschwenkt und zum Kosten an den Mund gehoben: Statur, Schürze, Kopfbedeckung, Gerät, dazu Haut-, Haar-, Hemd-, Schürzen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A winemaker in a shirt with rolled-up sleeves and a bib or waist apron, bare-headed, in a straw hat or a beret; in the hand a wicker basket full of grapes or a wine glass. At work the free hand picks a bunch and lays it in the basket, or the glass is swirled and raised to the mouth for a taste: build, apron, headwear, tool, plus skin, hair, shirt, apron and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    apron: { type: "choice", options: ["bib", "waist"], default: "bib", label: { de: "Schürze", en: "Apron" },
      labels: { bib: { de: "Latzschürze", en: "bib apron" }, waist: { de: "Hüftschürze", en: "waist apron" } },
      describe: { de: "Eine Latzschürze mit Trägern und Tasche bis zu den Knien, oder eine kurze Hüftschürze, die hinten gebunden ist.", en: "A bib apron with straps and a pocket down to the knees, or a short waist apron tied at the back." } },
    hat: { type: "choice", options: ["none", "straw", "beret"], default: "straw", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { none: { de: "keine", en: "none" }, straw: { de: "Strohhut", en: "straw hat" }, beret: { de: "Baskenmütze", en: "beret" } },
      describe: { de: "Ohne Kopfbedeckung, ein breiter Strohhut mit dunklem Band für die Lese in der Sonne, oder eine flache Baskenmütze in der Schürzenfarbe.", en: "Bare-headed, a wide straw hat with a dark band for the harvest in the sun, or a flat beret in the apron colour." } },
    tool: { type: "choice", options: ["basket", "glass"], default: "basket", label: { de: "Gerät", en: "Tool" },
      labels: { basket: { de: "Traubenkorb", en: "grape basket" }, glass: { de: "Weinglas", en: "wine glass" } },
      describe: { de: "Ein Weidenkorb voller blauer Trauben, in den die freie Hand bei der Arbeit eine gepflückte Traube legt, oder ein Weinglas mit Rotwein, das bei der Arbeit geschwenkt und zum Kosten an den Mund gehoben wird.", en: "A wicker basket full of purple grapes, into which the free hand lays a picked bunch at work, or a glass of red wine that is swirled and raised to the mouth for a taste at work." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel, oft sonnengebräunt.", en: "Skin colour of face, forearms and hands, from light to dark, often tanned." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau bei einem alten Winzer.", en: "Colour of the hair: black, brown, blond, red, or grey for an old winemaker." } },
    shirt: { type: "color", default: "#e2dccc", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #e2dccc Leinen, #8aa0c0 Hellblau, #3a3a3e schwarz bei der Weinprobe.", en: "Colour of the shirt: #e2dccc linen, #8aa0c0 light blue, #3a3a3e black at a wine tasting." } },
    apronColour: { type: "color", default: "#4a5a34", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe von Schürze und Baskenmütze: #4a5a34 Olivgrün, #6a2a34 Weinrot, #2a2a2c schwarz, #6a4a32 Leder.", en: "Colour of apron and beret: #4a5a34 olive green, #6a2a34 wine red, #2a2a2c black, #6a4a32 leather." } },
    trousers: { type: "color", default: "#4a4038", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: meist dunkel, #4a4038 Braun, #2e3440 dunkelblau, #2a2a2c schwarz.", en: "Colour of trousers and shoes: usually dark, #4a4038 brown, #2e3440 navy, #2a2a2c black." } },
  },
  presets: {
    harvest: { label: { de: "Weinlese", en: "Harvest" }, values: { apron: "bib", hat: "straw", tool: "basket" } },
    tasting: { label: { de: "Weinprobe", en: "Wine tasting" }, values: { apron: "waist", hat: "none", tool: "glass", shirt: "#3a3a3e", apronColour: "#6a2a34", trousers: "#2a2a2c", hairColour: "#9a9690" } },
    cellar: { label: { de: "Weinkeller", en: "Wine cellar" }, values: { build: "stout", apron: "bib", hat: "beret", tool: "glass", shirt: "#8aa0c0", apronColour: "#6a4a32", hairColour: "#2a2018", skin: "#8a5a3a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schurz = ramp(p.apronColour), hose = ramp(p.trousers);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0, latz = p.apron === "bib", korb = p.tool === "basket";
    // An arm from the shoulder at x, y down: a shirt sleeve rolled up to a light cuff, a bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 4, hemd); b.rect(x, y + 4, 2, 1, hemd.light); b.part(x, y + 5, 2, 2, haut);
    };
    // A bunch of grapes whose top left is x, y: three berries over three over one, a light berry in the middle
    const traube = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 3, 2, TRAUBE); b.set(x + 1, y + 1, BEERE); b.set(x + 1, y + 2, TRAUBE);
    };
    // A wicker basket whose rim starts at x, y, 6 wide: grapes heaped over the rim, woven sides
    const korbZeichnen = (b: Pixels, x: number, y: number) => {
      b.part(x, y + 1, 6, 3, STROH);
      b.rect(x + 1, y + 2, 1, 2, STROH.dark); b.rect(x + 4, y + 2, 1, 2, STROH.dark);
      b.rect(x + 1, y, 4, 1, TRAUBE); b.set(x + 2, y + 1, BEERE); b.set(x + 3, y + 1, TRAUBE);
    };
    // A wine glass whose bowl starts at x, y: a light bowl with red wine below its rim, a stem and a foot
    const glas = (b: Pixels, x: number, y: number, schwenk: boolean) => {
      b.rect(x, y, 3, 2, GLAS); b.rect(x, y + 1, 3, 1, TRAUBE); if (schwenk) b.set(x, y, TRAUBE);
      b.set(x + 1, y + 2, GLAS); b.rect(x, y + 3, 3, 1, GLAS);
    };
    // What the hand at x, y holds: the basket hanging from its handle, or the glass upright in the fingers
    const halten = (b: Pixels, x: number, y: number) => {
      if (korb) { b.rect(x + 2, y - 1, 1, 2, STROH.dark); korbZeichnen(b, x - 2, y + 1); }
      else glas(b, x, y - 3, false);
    };
    // The hair and headwear on a head whose left column is x and width w; seite: seen from the side (facing right)
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean) => {
      // Under a hat the hair has no light tone: only its sideburns show
      b.part(x, 4 + y, w, 3, p.hat === "none" ? haar : { ...haar, light: haar.base }, true);
      if (p.hat === "none") b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hat === "straw") {
        b.part(x + 1, 3 + y, w - 2, 3, { ...STROH, dark: STROH.base }, true); b.rect(x + 1, 5 + y, w - 2, 1, hose.deep);
        b.rect(x - 2, 6 + y, w + 4, 1, STROH.base);
      } else if (p.hat === "beret") {
        b.part(x - 1, 3 + y, w + 1, 3, schurz, true);
        b.rect(seite ? x + 2 : x + w / 2 - 1, 2 + y, 1, 1, schurz.dark);
      }
    };
    // The torso from x, y, w wide down to the hips: the shirt with a placket, and the bib or waist apron
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      b.part(x, y, w, 7, hemd);
      if (vorn) { b.rect(mitte - 2, y, 4, 1, hemd.light); if (latz) b.rect(mitte, y, 1, 2, hemd.dark); else b.rect(mitte, y + 1, 1, 5, hemd.dark); }
      if (latz) {
        b.part(vorn ? mitte - 3 : x + w - 3, y + 2, vorn ? 6 : 3, 5, schurz);
        if (vorn) { b.part(x, y + 6, w, 6, schurz); b.rect(mitte - 2, y + 8, 4, 2, schurz.dark); }
        else if (!hinten) b.part(x + w - 3, y + 6, 3, 6, schurz);
        if (vorn || hinten) for (const sx of [x + 1, x + w - 2]) b.rect(sx, y, 1, vorn ? 2 : 6, schurz.base);
        if (hinten) b.rect(x, y + 6, w, 1, schurz.base);
        return;
      }
      // Waist apron: a short skirt from the waist, tied in a bow at the back
      if (vorn) { b.part(x, y + 6, w, 5, schurz); b.rect(x, y + 6, w, 1, schurz.dark); }
      else if (!hinten) { b.part(x + w - 3, y + 6, 3, 5, schurz); b.rect(x, y + 6, w, 1, schurz.dark); }
      else { b.rect(x, y + 6, w, 1, schurz.dark); b.rect(mitte - 2, y + 6, 4, 1, schurz.base); b.rect(mitte - 1, y + 7, 1, 2, schurz.base); b.rect(mitte, y + 7, 1, 2, schurz.dark); }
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
      haare(b, 9, 9, hub, true);
      if (!arbeit) {
        // The near arm hangs, the tool hangs from the hand
        arm(b, 11, 16 + hub);
        halten(b, 11, 23 + hub);
        return b;
      }
      if (korb) {
        // Picking: the basket rests on the hip, the hand reaches forward and up to the vine, takes a bunch and lays it in
        korbZeichnen(b, 14, 21);
        b.part(11, 16, 2, 3, hemd);
        if (f === 2) {
          // Up at the vine: the forearm stands upright before the face, the bunch hangs beside the hand
          b.part(13, 17, 5, 2, haut); b.part(18, 13, 2, 6, haut);
          traube(b, 20, 13);
          return b;
        }
        const hx = [15, 18, 0, 16][f], hy = [21, 17, 0, 18][f];
        b.part(13, Math.min(hy, 18), Math.max(2, hx - 12), 2, haut);
        b.part(hx, hy, 2, 2, haut);
        if (f === 3) traube(b, hx, hy + 2);
        return b;
      }
      // Tasting: the glass is swirled before the chest, then raised to the lips and lowered again
      const gy = [18, 18, 12, 15][f], gx = f === 2 ? 18 : 17;
      b.part(11, 16, 2, 3, hemd);
      b.part(13, Math.min(gy + 2, 18), gx - 13, 2, haut);
      glas(b, gx, gy - 1, f === 1);
      b.part(gx - 1, gy + 1, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUHE); b.part(12, 28 + rechts, 4, 3, SCHUHE);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, 5, haar.base);
      haare(b, 7, 10, hub, false);
      if (!arbeit) {
        arm(b, fx, 16 + hub);
        arm(b, tx, 16 + hub);
        halten(b, tx, 23 + hub);
        return b;
      }
      if (!hinten && korb) {
        // Picking: the free arm holds the basket before the hip, the other hand reaches up, takes a bunch and lays it in
        arm(b, fx, 16);
        korbZeichnen(b, fx - 1 + 2, 22);
        const hy = [21, 17, 12, 17][f], hx = [15, 18 + k, 19 + k, 17][f];
        b.part(tx, Math.min(hy, 16), 2, Math.max(3, 18 - hy), hemd);
        if (hy > 17) b.part(hx, 18, tx - hx, 2, haut);
        b.part(hx, hy, 2, 2, haut);
        if (f >= 2) traube(b, hx - 1, hy + 2);
        return b;
      }
      arm(b, fx, 16 + hub);
      if (!hinten) {
        // Tasting: the glass is swirled before the chest, raised to the lips and lowered again
        const gy = [19, 19, 14, 17][f], gx = [14, 14, 11, 13][f];
        b.part(tx, 16, 2, 3, hemd); b.part(gx + 3, Math.min(gy + 1, 18), tx - gx - 2, 2, haut);
        glas(b, gx, gy - 2, f === 1);
        b.part(gx + 2, gy, 2, 2, haut);
      } else {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 3, hemd); b.part(tx - e + 1, 19, 2, 2, haut);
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
