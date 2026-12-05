import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STIEFEL = ramp("#2a2420"), AUGE = hex("#2a2a30"), HEMD = hex("#f0eee6"), STOCK = hex("#2a2a30");

export const ringmaster = defineSprite({
  id: "ringmaster", category: "characters",
  title: { de: "Zirkusdirektor", en: "Ringmaster" },
  description: {
    de: "Ein Zirkusdirektor im roten Frack mit goldenen Knöpfen und langen Schößen, weißer Hose, hohen Stiefeln und Zylinder, der die nächste Nummer ansagt: Er lässt die Peitsche knallen oder reckt den Spazierstock in die Höhe. Statur, Zylinder, Schnurrbart, Requisit, dazu Haut-, Haar-, Frack-, Besatz-, Hosen- und Hutfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A circus ringmaster in a red tailcoat with gold buttons and long tails, white trousers, tall boots and a top hat, who announces the next act: he cracks the whip or raises his cane high. Build, top hat, moustache, prop, plus skin, hair, coat, trim, trouser and hat colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "boolean", default: true, label: { de: "Zylinder", en: "Top hat" },
      describe: { de: "Ein hoher Zylinder in der Hutfarbe mit einem Band in der Frackfarbe und breiter Krempe; ohne Zylinder sind die Haare zu sehen.", en: "A tall top hat in the hat colour with a band in the coat colour and a wide brim; without it the hair shows." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "Ein breiter Schnurrbart in der Haarfarbe, acht Pixel breit über dem Mund.", en: "A wide moustache in the hair colour, eight pixels across above the mouth." } },
    prop: { type: "choice", options: ["whip", "cane"], default: "whip", label: { de: "Requisit", en: "Prop" },
      labels: { whip: { de: "Peitsche", en: "Whip" }, cane: { de: "Spazierstock", en: "Cane" } },
      describe: { de: "Was er bei der Ansage hochhebt: die Peitsche, deren Schnur oben knallt, oder einen schwarzen Spazierstock mit Knauf in der Besatzfarbe.", en: "What he raises while announcing: the whip, whose lash cracks at the top, or a black cane with a knob in the trim colour." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2618", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart, braun oder schwarz, grau bei einem älteren Direktor.", en: "Colour of the hair and moustache, brown or black, grey for an older ringmaster." } },
    coat: { type: "color", default: "#b8282a", label: { de: "Frack", en: "Coat" },
      describe: { de: "Farbe von Frack, Ärmeln und Hutband, meist Scharlachrot, auch Königsblau oder Grün.", en: "Colour of the tailcoat, sleeves and hat band, usually scarlet, also royal blue or green." } },
    trimColour: { type: "color", default: "#e0b040", label: { de: "Besatzfarbe", en: "Trim colour" },
      describe: { de: "Farbe der Knöpfe, des Stockknaufs und des Funkens beim Peitschenknall, etwa Gold oder Silber.", en: "Colour of the buttons, the cane knob and the spark of the whip crack, such as gold or silver." } },
    trousers: { type: "color", default: "#ece6d8", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Reithose über den Stiefeln, meist Weiß oder Cremeweiß, auch Schwarz.", en: "Colour of the riding trousers above the boots, usually white or cream, also black." } },
    hatColour: { type: "color", default: "#26262e", label: { de: "Hutfarbe", en: "Hat colour" },
      describe: { de: "Farbe des Zylinders: Schwarz, auch Rot oder Weiß in einer Manege.", en: "Colour of the top hat: black, also red or white in a circus ring." } },
  },
  presets: {
    ringmaster: { label: { de: "Zirkusdirektor", en: "Ringmaster" }, values: { prop: "whip" } },
    "lion-tamer": { label: { de: "Dompteur", en: "Lion tamer" }, values: { prop: "whip", hat: false, moustache: false, coat: "#3a5a34", trimColour: "#c8c8c0", trousers: "#d8c8a0", hairColour: "#8a5a2a" } },
    showman: { label: { de: "Schausteller", en: "Showman" }, values: { prop: "cane", build: "stout", coat: "#2a3a8a", trousers: "#22242c", hairColour: "#9a9a96" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "announce", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), frack = ramp(p.coat), hose = ramp(p.trousers), hut = ramp(p.hatColour);
    const BESATZ = hex(p.trimColour);
    const k = p.build === "stout" ? 1 : 0;
    // The top hat: crown (rows 2 to 6) with a band in the coat colour on its lowest row, brim on row 7
    const zylinder = (b: Pixels, x: number, w: number, brim: number, y: number) => {
      b.part(x, 2 + y, w, 5, hut); b.rect(x, 6 + y, w, 1, frack.base); b.rect(x - brim, 7 + y, w + 2 * brim, 1, hut.dark);
    };
    // The prop in the hand whose top row is y, at step 1 (half up) or 2 (high); s is the side the whip lash swings to
    const requisit = (b: Pixels, x: number, y: number, stufe: number, s: number) => {
      if (p.prop === "cane") { b.rect(x, y - 6, 1, 6, STOCK); b.set(x, y - 7, BESATZ); return; }
      b.rect(x, y - 2, 1, 2, STOCK);
      if (stufe === 1) { b.set(x + s, y - 3, STOCK); b.set(x + 2 * s, y - 2, STOCK); b.rect(x + 2 * s, y - 1, 1, 2, STOCK); }
      else { b.set(x, y - 3, STOCK); b.rect(x + s, y - 5, 1, 2, STOCK); b.set(x + 2 * s, y - 6, STOCK); b.set(x + 2 * s, y - 7, BESATZ); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", sagen = animation === "announce";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : sagen ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp, st: Ramp) => { b.part(x, 22, 3, 4, r); b.part(x, 26, 3, 3, st); b.part(x, 29, 4, 2, st); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base }, { ...STIEFEL, base: STIEFEL.dark, light: STIEFEL.base });
      bein(11 + schritt, hose, STIEFEL);
      // The tailcoat ends at the waist in front; its tails hang down behind to the knees
      b.part(8 - k, 21 + hub, 3, 6, frack);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 6, frack);
      b.rect(14 + k, 16 + hub, 1, 2, HEMD);
      b.set(14 + k, 19 + hub, BESATZ);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (p.moustache) { b.rect(15, 13 + hub, 3, 1, haar.base); b.set(17, 12 + hub, haar.base); }
      b.part(9, 8 + hub, 1, 3, haar);
      if (p.hat) zylinder(b, 11, 5, 2, hub);
      else b.rect(9, 6 + hub, 9, 2, haar.base);
      const stufe = sagen ? [0, 1, 2, 1][f] : 0;
      if (stufe === 1) {
        b.part(11, 16, 2, 4, frack); b.rect(12, 20, 5, 2, frack.dark); b.part(17, 20, 2, 2, haut);
        requisit(b, 19, 20, 1, 1);
      } else if (stufe === 2) {
        b.part(11, 16, 2, 2, frack); b.rect(12, 17, 6, 2, frack.dark); b.part(18, 16, 2, 2, haut);
        requisit(b, 20, 16, 2, 1);
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, frack); b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", sagen = animation === "announce", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : sagen ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, frack); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 22, 4, 4 + links, hose); b.part(12, 22, 4, 4 + rechts, hose);
      b.part(8, 26 + links, 4, 5, STIEFEL); b.part(12, 26 + rechts, 4, 5, STIEFEL);
      if (!hinten) {
        // From the front the tails show at both sides of the trousers
        b.part(7 - k, 21 + hub, 2, 5, frack); b.part(15 + k, 21 + hub, 2, 5, frack);
        b.part(7 - k, 16 + hub, 10 + 2 * k, 6, frack);
        b.rect(11, 16 + hub, 2, 3, HEMD); b.rect(11, 16 + hub, 2, 1, STOCK);
        for (const y of [18, 20]) { b.set(9, y + hub, BESATZ); b.set(14, y + hub, BESATZ); }
      } else {
        b.part(7 - k, 16 + hub, 10 + 2 * k, 6, frack);
        b.part(8, 21 + hub, 8, 6, frack); b.rect(11, 22 + hub, 2, 5, frack.dark);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        if (p.moustache) b.rect(8, 13 + hub, 8, 1, haar.dark);
        else b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.hat) { b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base); zylinder(b, 9, 6, 2, hub); }
        else b.rect(7, 6 + hub, 10, 2, haar.base);
      } else if (p.hat) {
        b.rect(7, 8 + hub, 10, 6, haar.base); zylinder(b, 9, 6, 2, hub);
      } else { b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base); }
      const stufe = sagen ? [0, 1, 2, 1][f] : 0;
      // The arm on the right of the image raises the prop; the other one hangs still
      const ax = hinten ? 5 - k : 17 + k, s = hinten ? -1 : 1;
      if (stufe) {
        arm(hinten ? 17 + k : 5 - k, 0);
        // Halfway the forearm points up and out, then the arm goes straight up beside the head
        const x1 = hinten ? ax - 1 : ax + 2, x2 = hinten ? ax - 1 : ax + 1;
        if (stufe === 1) { b.part(ax, 14, 2, 3, frack); b.part(x1, 11, 2, 3, frack); b.part(x1, 9, 2, 2, haut); requisit(b, x1, 9, 1, s); }
        else { b.part(ax, 15, 2, 2, frack); b.part(x2, 10, 2, 5, frack); b.part(x2, 8, 2, 2, haut); requisit(b, x2 + (hinten ? 0 : 1), 8, 2, s); }
      } else {
        arm(5 - k, gehen && f === 2 ? 1 : 0); arm(17 + k, gehen && f === 0 ? 1 : 0);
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
