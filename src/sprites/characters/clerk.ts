import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2a30"), HOLZ = hex("#9a7048"), TINTE = hex("#b8323a"), BLENDE = hex("#4a9a5a");

export const clerk = defineSprite({
  id: "clerk", category: "characters",
  title: { de: "Büroangestellter", en: "Clerk" },
  description: {
    de: "Ein Büroangestellter oder eine Büroangestellte: Hemd mit Krawatte, auf Wunsch eine Weste darüber, Ärmelhalter an den Oberarmen, eine Brille und ein grüner Augenschirm, wenn man will, dazu ein Stempel oder ein Kontobuch in der Hand. Bei der Arbeit stempelt die Figur ein Blatt Papier oder schreibt ins Buch: Statur, Frisur, Kleidung, Ärmelhalter, Brille, Augenschirm, Arbeit, dazu Haut-, Haar-, Hemd-, Krawatten- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An office clerk in a shirt and tie, with a waistcoat over it if you like, sleeve garters on the upper arms, glasses and a green eyeshade as options, and a rubber stamp or a ledger in the hand. At work they stamp a sheet of paper or write in the ledger: build, hair style, outfit, sleeve garters, glasses, eyeshade, task, plus skin, hair, shirt, tie and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare oder ein Dutt: ein runder Haarknoten von etwa 4 × 3 Pixeln oben am Hinterkopf.", en: "Short hair or a bun: a round knot of hair of about 4 × 3 pixels at the top of the back of the head." } },
    outfit: { type: "choice", options: ["tie", "waistcoat"], default: "tie", label: { de: "Kleidung", en: "Outfit" },
      labels: { tie: { de: "Hemd und Krawatte", en: "shirt and tie" }, waistcoat: { de: "mit Weste", en: "with waistcoat" } },
      describe: { de: "Hemd und Krawatte, oder dazu eine Weste in der Hosenfarbe mit hellen Knöpfen; die Ärmel bleiben Hemdsärmel.", en: "Shirt and tie, or a waistcoat in the trouser colour with light buttons over them; the sleeves stay shirt sleeves." } },
    garters: { type: "boolean", default: true, label: { de: "Ärmelhalter", en: "Sleeve garters" },
      describe: { de: "Ärmelhalter: ein dunkles Band um jeden Oberarm, das die Hemdsärmel hochhält, wie im Kontor um 1900.", en: "Sleeve garters: a dark band round each upper arm that holds the shirt sleeves up, as in an office around 1900." } },
    glasses: { type: "boolean", default: false, label: { de: "Brille", en: "Glasses" },
      describe: { de: "Eine Brille mit zwei hellen Gläsern von je 3 × 2 Pixeln in der hellsten Hemdfarbe und einem dunklen Steg.", en: "Glasses with two light lenses of 3 × 2 pixels each in the lightest shirt shade and a dark bridge." } },
    visor: { type: "boolean", default: false, label: { de: "Augenschirm", en: "Eyeshade" },
      describe: { de: "Ein grüner Augenschirm über der Stirn, der das Licht der Schreibtischlampe abhält, wie bei Buchhaltern früher.", en: "A green eyeshade over the forehead that keeps off the light of the desk lamp, as bookkeepers wore it." } },
    task: { type: "choice", options: ["stamp", "write"], default: "stamp", label: { de: "Arbeit", en: "Task" },
      labels: { stamp: { de: "stempeln", en: "stamp" }, write: { de: "schreiben", en: "write" } },
      describe: { de: "Was die Figur tut: mit einem Holzstempel ein Blatt Papier stempeln (danach steht ein roter Abdruck darauf) oder mit der Feder in ein Kontobuch schreiben; in Ruhe hält sie den Stempel oder das Buch.", en: "What the figure does: stamp a sheet of paper with a wooden stamp (a red mark shows on it afterwards) or write in a ledger with a pen; at rest it holds the stamp or the book." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, braun, schwarz oder blond, grau bei einem alten Buchhalter.", en: "Colour of the hair, brown, black or blond, grey for an old bookkeeper." } },
    shirt: { type: "color", default: "#e6e2d6", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #e6e2d6 weiß, #c8d8e8 hellblau, #e0d0b0 vergilbt.", en: "Colour of the shirt: #e6e2d6 white, #c8d8e8 light blue, #e0d0b0 yellowed." } },
    tie: { type: "color", default: "#8a2a32", label: { de: "Krawatte", en: "Tie" },
      describe: { de: "Farbe der Krawatte: #8a2a32 weinrot, #2a3a6a dunkelblau, #2a5a3a dunkelgrün; das Kontobuch hat dieselbe Farbe.", en: "Colour of the tie: #8a2a32 wine red, #2a3a6a navy, #2a5a3a dark green; the ledger has the same colour." } },
    trousers: { type: "color", default: "#3a3a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose und der Weste; die Schuhe sind ein dunkler Ton davon.", en: "Colour of the trousers and the waistcoat; the shoes are a dark shade of it." } },
  },
  presets: {
    "post-clerk": { label: { de: "Postbeamtin", en: "Post office clerk" }, values: { hair: "bun", task: "stamp", tie: "#2a3a6a", trousers: "#2a3448" } },
    bookkeeper: { label: { de: "Buchhalter", en: "Bookkeeper" }, values: { outfit: "waistcoat", glasses: true, visor: true, task: "write", hairColour: "#a8a8a4", shirt: "#e0d0b0" } },
    "bank-clerk": { label: { de: "Bankangestellter", en: "Bank clerk" }, values: { build: "stout", outfit: "waistcoat", garters: false, glasses: true, task: "write", skin: "#8a5a3a", hairColour: "#1e1a18", tie: "#2a5a3a", trousers: "#4a3a30" } },
    "town-hall": { label: { de: "Amtsschreiberin", en: "Town hall clerk" }, values: { hair: "bun", garters: false, task: "stamp", hairColour: "#c89a50", shirt: "#c8d8e8" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schlips = ramp(p.tie), hose = ramp(p.trousers);
    const k = p.build === "stout" ? 1 : 0, dutt = p.hair === "bun", weste = p.outfit === "waistcoat", stempeln = p.task === "stamp";
    const schuh: Ramp = { ...hose, light: hose.dark, base: hose.deep, dark: hose.deep };
    // A rubber stamp: a wooden handle on a dark rubber plate four pixels wide
    const stempel = (b: Pixels, x: number, y: number) => { b.rect(x, y, 2, 2, HOLZ); b.rect(x - 1, y + 2, 4, 1, AUGE); };
    // A ledger seen from the front: a cover in the tie colour with the pages and n lines of writing
    const buch = (b: Pixels, x: number, y: number, n: number) => {
      b.rect(x, y, 5, 6, schlips.base); b.rect(x + 1, y + 1, 3, 4, hemd.light); b.rect(x, y, 1, 6, schlips.dark);
      for (let i = 0; i < Math.min(n, 3); i++) b.rect(x + 1, y + 2 + i, i % 2 ? 2 : 3, 1, hose.dark);
    };
    // A sleeve with the garter band on the upper arm and the hand below
    const aermel = (b: Pixels, x: number, y: number, h: number) => {
      b.part(x, y, 2, h, hemd);
      if (p.garters) b.rect(x, y + 1, 2, 1, AUGE);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 23, 3, 6, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The shirt tucked into the trousers; a waistcoat covers the body, the tie hangs down the front
      b.part(10 - k, 16 + hub, 6 + k, 7, weste ? hose : hemd);
      b.part(10 - k, 22 + hub, 6 + k, 2, hose);
      if (weste) b.rect(15, 16 + hub, 1, 2, hemd.base);
      b.rect(15, 16 + hub, 1, 1, schlips.dark); b.rect(15, 17 + hub, 1, weste ? 1 : 4, schlips.base);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(11, 11 + hub, haut.dark);
      b.set(15, 11 + hub, AUGE);
      b.part(9, 8 + hub, 1, 3, haar);
      b.rect(9, 6 + hub, 9, 2, haar.base);
      if (dutt) b.part(7, 5 + hub, 4, 3, haar, true);
      if (p.glasses) { b.rect(14, 10 + hub, 3, 2, hemd.light); b.set(15, 11 + hub, AUGE); b.rect(11, 10 + hub, 3, 1, AUGE); }
      if (p.visor) { b.rect(9, 7 + hub, 7, 1, BLENDE); b.rect(15, 8 + hub, 4, 1, BLENDE); }
      if (arbeit) {
        // Forearm forward: the stamp raised and pressed down on the sheet, or the ledger held up and written in
        aermel(b, 11, 16, 3); b.rect(12, 18, 4, 2, hemd.dark);
        if (stempeln) {
          // The far hand holds the sheet at the hips; the red mark shows from the second stroke on
          const hy = 16 + 2 * (f % 2);
          b.rect(14, 23, 6, 1, hemd.light); if (f >= 2) b.rect(15, 23, 4, 1, TINTE);
          stempel(b, 16, hy + 2); b.part(16, hy, 2, 2, haut);
        } else { b.rect(19, 13, 1, 7, schlips.base); b.set(19, 13, hemd.light); b.part(17, 17, 2, 2, haut); b.set(18, 13 + (f % 2) * 2, AUGE); }
      } else {
        aermel(b, 11 + schwung, 16 + hub, 5);
        if (stempeln) stempel(b, 12 + schwung, 23 + hub);
        else { b.rect(13 + schwung, 19 + hub, 1, 6, schlips.base); b.set(13 + schwung, 24 + hub, hemd.light); }
        b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { aermel(b, x, 16 + hub + vor, 5); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 23 + links, 4, 6, hose); b.part(12, 23 + rechts, 4, 6, hose);
      b.part(8, 29 + links, 4, 2, schuh); b.part(12, 29 + rechts, 4, 2, schuh);
      // The shirt tucked into the trousers at the waist; a waistcoat over it in the trouser colour
      b.part(7 - k, 16 + hub, 10 + 2 * k, 7, weste ? hose : hemd);
      b.part(8 - k, 22 + hub, 8 + 2 * k, 2, hose);
      if (!hinten) {
        if (weste) {
          // The waistcoat opens in a V over the shirt and tie, with three light buttons down the front
          b.rect(10, 16 + hub, 4, 2, hemd.base); b.rect(11, 18 + hub, 2, 1, hemd.base);
          for (let i = 0; i < 3; i++) b.set(12, 19 + hub + i, hose.light);
        }
        b.rect(11, 16 + hub, 2, 1, schlips.dark);
        b.rect(11, 17 + hub, 2, weste ? 2 : 4, schlips.base); if (!weste) b.set(11, 21 + hub, schlips.dark);
      } else if (weste) b.rect(9, 16 + hub, 6, 1, hemd.base);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        if (dutt) b.part(10, 3 + hub, 4, 3, haar, true);
        if (p.glasses) { b.rect(8, 10 + hub, 3, 2, hemd.light); b.rect(13, 10 + hub, 3, 2, hemd.light); b.rect(11, 10 + hub, 2, 1, AUGE); b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE); }
        if (p.visor) { b.rect(7, 7 + hub, 10, 1, BLENDE); b.rect(8, 8 + hub, 8, 1, BLENDE); }
      } else {
        b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
        if (dutt) b.part(10, 4 + hub, 4, 4, haar, true);
        if (p.visor) b.rect(7, 7 + hub, 10, 1, BLENDE);
      }
      // The working hand is on the right of the image (from behind on the left)
      const handX = hinten ? 5 - k : 17 + k, freiX = hinten ? 17 + k : 5 - k;
      if (arbeit && stempeln) {
        const tief = f % 2;
        if (!hinten) {
          // The sheet is held in front of the hips; the forearm comes across the chest to the stamp
          const hy = 16 + 2 * tief;
          aermel(b, handX, 16, 3); b.rect(14, hy, 3 + k, 2, hemd.dark);
          aermel(b, freiX, 16, 5);
          b.rect(7, 23, 8, 2, hemd.light); if (f >= 2) b.rect(11, 23, 4, 1, TINTE);
          b.part(freiX + 1, 22, 2, 2, haut);
          stempel(b, 12, hy + 2); b.part(12, hy, 2, 2, haut);
        } else { aermel(b, handX, 16, 4 + tief); aermel(b, freiX, 16, 4); b.part(handX + 2, 18 + tief, 2, 2, haut); b.part(freiX - 2, 20, 2, 2, haut); }
      } else if (arbeit) {
        // Both forearms in front: the ledger against the chest, the other hand writes
        aermel(b, handX, 16, 4); aermel(b, freiX, 16, 4);
        if (!hinten) {
          buch(b, 10, 17, f);
          b.part(14, 20, 2, 2, haut); b.part(8, 19 + (f % 2), 2, 2, haut); b.set(10, 19 + (f % 2), AUGE);
        } else { b.part(handX + (handX < 12 ? 2 : -2), 19, 2, 2, haut); b.part(freiX + (freiX < 12 ? 2 : -2), 19 + (f % 2), 2, 2, haut); }
      } else {
        const vor = gehen && f === 0 ? 1 : 0;
        if (stempeln) stempel(b, handX, 23 + hub + vor);
        else buch(b, handX - 1, 20 + hub + vor, 3);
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
