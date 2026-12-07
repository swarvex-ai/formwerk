import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622"), SCHEIN = hex("#9ac08a"), SCHEIN_DUNKEL = hex("#5a8a5a");

export const banker = defineSprite({
  id: "banker", category: "characters",
  title: { de: "Bankier", en: "Banker" },
  description: {
    de: "Eine Bankierin oder ein Bankier im dreiteiligen Anzug: Sakko oder langer Gehrock über einer Weste mit goldener Uhrkette, Krawatte oder Fliege, auf Wunsch Melone oder Zylinder; bei der Arbeit zählt die Figur Geldscheine von einem Bündel in die andere Hand oder zieht die Taschenuhr an der Kette hervor und schaut darauf: Statur, Jacke, Halsschmuck, Hut, Frisur, Schnurrbart, Arbeit, dazu Haut-, Haar-, Anzug-, Hemd-, Krawatten-, Ketten- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A banker in a three-piece suit: a lounge jacket or a long frock coat over a waistcoat with a gold watch chain, a tie or a bow tie, a bowler or a top hat if you like; at work they count banknotes from a bundle into the other hand or draw the pocket watch out on its chain and look at it: build, coat, neckwear, hat, hair, moustache, task, plus skin, hair, suit, shirt, tie, chain and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    coat: { type: "choice", options: ["lounge", "frock"], default: "lounge", label: { de: "Jacke", en: "Coat" },
      labels: { lounge: { de: "Sakko", en: "lounge jacket" }, frock: { de: "Gehrock", en: "frock coat" } },
      describe: { de: "Ein Sakko, das an der Hüfte endet, wie in einer Bank von heute, oder ein langer Gehrock mit Schößen bis über die Knie, wie um 1900.", en: "A lounge jacket that ends at the hips, as in a bank today, or a long frock coat with skirts down past the knees, as around 1900." } },
    neckwear: { type: "choice", options: ["tie", "bow"], default: "tie", label: { de: "Halsschmuck", en: "Neckwear" },
      labels: { tie: { de: "Krawatte", en: "tie" }, bow: { de: "Fliege", en: "bow tie" } },
      describe: { de: "Eine Krawatte, die unter der Weste verschwindet, oder eine Fliege von vier Pixeln Breite am Kragen.", en: "A tie that disappears under the waistcoat, or a bow tie four pixels wide at the collar." } },
    hat: { type: "choice", options: ["none", "bowler", "top"], default: "bowler", label: { de: "Hut", en: "Hat" },
      labels: { none: { de: "keiner", en: "none" }, bowler: { de: "Melone", en: "bowler" }, top: { de: "Zylinder", en: "top hat" } },
      describe: { de: "Kein Hut, eine runde Melone mit schmaler Krempe oder ein hoher Zylinder mit geraden Seiten und einem Band, beide in einem sehr dunklen Ton der Anzugfarbe.", en: "No hat, a round bowler with a narrow brim, or a tall top hat with straight sides and a band, both in a very dark shade of the suit colour." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurze Haare, ein Dutt am Hinterkopf (unter einem Hut tief im Nacken) oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, a bun at the back of the head (low on the nape under a hat) or bald with a fringe of hair above the ears." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "An: ein Schnurrbart in der Haarfarbe über dem Mund. Aus: glatt rasiert.", en: "On: a moustache in the hair colour above the mouth. Off: clean-shaven." } },
    task: { type: "choice", options: ["count", "watch"], default: "count", label: { de: "Arbeit", en: "Task" },
      labels: { count: { de: "Scheine zählen", en: "count notes" }, watch: { de: "auf die Uhr schauen", en: "check the watch" } },
      describe: { de: "Was die Figur bei der Arbeit tut: grüne Geldscheine von einem Bündel in der einen Hand in die andere zählen (in Ruhe hält sie das Bündel), oder die goldene Taschenuhr an der Kette bis vor das Gesicht heben, den Deckel aufklappen und sie wieder sinken lassen.", en: "What the figure does at work: count green banknotes from a bundle in one hand into the other (at rest it holds the bundle), or lift the gold pocket watch on its chain up before the face, flip the lid open and lower it again." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a4232", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Schnurrbart: #5a4232 braun, #1e1a18 schwarz, #b0b0ac grau, #c89a50 blond.", en: "Colour of the hair and moustache: #5a4232 brown, #1e1a18 black, #b0b0ac grey, #c89a50 blond." } },
    suit: { type: "color", default: "#2e3038", label: { de: "Anzug", en: "Suit" },
      describe: { de: "Farbe von Sakko oder Gehrock und Weste; der Hut ist ein dunkler Ton davon: #2e3038 anthrazit, #24283a dunkelblau, #3a3430 braun.", en: "Colour of the jacket or frock coat and the waistcoat; the hat is a dark shade of it: #2e3038 charcoal, #24283a navy, #3a3430 brown." } },
    shirt: { type: "color", default: "#eceae4", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe von Hemdkragen und Manschetten: #eceae4 weiß, #c8d8e8 hellblau.", en: "Colour of the shirt collar and cuffs: #eceae4 white, #c8d8e8 light blue." } },
    tie: { type: "color", default: "#7a2a34", label: { de: "Krawatte", en: "Tie" },
      describe: { de: "Farbe von Krawatte oder Fliege: #7a2a34 weinrot, #2a3a6a dunkelblau, #1e1e22 schwarz.", en: "Colour of the tie or bow tie: #7a2a34 burgundy, #2a3a6a navy, #1e1e22 black." } },
    chain: { type: "color", default: "#e0b040", label: { de: "Uhrkette", en: "Watch chain" },
      describe: { de: "Farbe von Uhrkette, Taschenuhr und Knöpfen: Gold #e0b040 oder Silber #c8ccd0.", en: "Colour of the watch chain, the pocket watch and the buttons: gold #e0b040 or silver #c8ccd0." } },
    trousers: { type: "color", default: "#2e3038", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose: meist wie der Anzug, #6a6a6e grau zum Gehrock wie früher in der City.", en: "Colour of the trousers: usually the same as the suit, #6a6a6e grey with a frock coat as in the City of old." } },
  },
  presets: {
    "city-banker": { label: { de: "Bankier in der City", en: "City banker" }, values: { hat: "bowler", coat: "lounge", neckwear: "tie" } },
    "old-money": { label: { de: "Alter Bankier", en: "Old money" }, values: { build: "slim", coat: "frock", neckwear: "bow", hat: "top", hair: "bald", task: "watch", hairColour: "#b0b0ac", suit: "#1e1e24", tie: "#1e1e22", trousers: "#6a6a6e" } },
    "bank-manager": { label: { de: "Filialleiterin", en: "Bank manager" }, values: { build: "slim", hat: "none", hair: "bun", moustache: false, skin: "#8a5a3a", hairColour: "#1e1a18", suit: "#24283a", trousers: "#24283a", tie: "#2a3a6a", chain: "#c8ccd0" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), anzug = ramp(p.suit), hemd = ramp(p.shirt), hose = ramp(p.trousers);
    const KRAWATTE = hex(p.tie), KETTE = hex(p.chain);
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: AUGE, light: anzug.deep };
    const HUT: Ramp = { deep: AUGE, dark: AUGE, base: anzug.deep, light: anzug.dark };
    const k = p.build === "stout" ? 1 : 0, gehrock = p.coat === "frock", fliege = p.neckwear === "bow", zaehlen = p.task === "count";
    const glatze = p.hair === "bald", hut = p.hat !== "none";
    // A bundle of banknotes, three wide: light on top, a dark edge below
    const buendel = (b: Pixels, x: number, y: number) => { b.rect(x, y, 3, 1, SCHEIN); b.rect(x, y + 1, 3, 1, SCHEIN_DUNKEL); };
    // An arm from the shoulder at x, y down, with the white cuff and the hand at the end
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 5, anzug); b.rect(x, y + 4, 2, 1, hemd.base); b.part(x, y + 5, 2, 2, haut);
    };
    // The pocket watch, 2 × 2 in the chain colour with a light face; open: the lid stands up above it
    const uhr = (b: Pixels, x: number, y: number, offen: boolean) => {
      b.rect(x, y, 2, 2, KETTE); b.set(x + 1, y + 1, hemd.light);
      if (offen) { b.set(x, y + 1, hemd.light); b.rect(x, y - 1, 2, 1, KETTE); }
    };
    // The hair on top of a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (glatze) return;
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair !== "bun") return;
      if (seite) b.part(x - 1, (hut ? 10 : 3) + y, 3, hut ? 3 : 4, haar, true);
      else if (hinten) b.part(x + w / 2 - 2, (hut ? 10 : 3) + y, 4, 3, haar, true);
      else if (!hut) b.part(x + w / 2 - 2, 2 + y, 4, 3, haar, true);
    };
    // The hat on a head whose left column is x and width w: a round bowler or a tall top hat with a band, the brim
    // one pixel wider on each side
    const kopfbedeckung = (b: Pixels, x: number, w: number, y: number) => {
      if (p.hat === "bowler") { b.part(x + 1, 3 + y, w - 2, 4, HUT, true); b.rect(x + 3, 3 + y, w - 6, 1, anzug.dark); }
      else { b.part(x + 1, 2 + y, w - 2, 5, HUT); b.rect(x + 1, 5 + y, w - 2, 1, AUGE); }
      b.rect(x - 1, 7 + y, w + 2, 1, HUT.base);
    };
    // The torso from x, y, w wide down to the hips: the coat with the waistcoat, collar, neckwear and watch chain
    // showing at the front (mitte is the middle column); a frock coat hangs down in skirts below the hips
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      b.part(x, y, w, 8, anzug);
      if (vorn) {
        // The open coat: lapels light, the waistcoat darker between them with two buttons, the chain from a button to the pocket
        b.rect(mitte - 2, y, 4, 7, anzug.dark);
        b.rect(mitte - 3, y, 1, 4, anzug.light); b.rect(mitte + 2, y, 1, 4, anzug.light);
        b.rect(mitte - 2, y, 4, 1, hemd.base); b.rect(mitte - 1, y + 1, 2, 1, hemd.base);
        if (fliege) { b.set(mitte - 2, y, KRAWATTE); b.rect(mitte - 1, y, 2, 1, AUGE); b.set(mitte + 1, y, KRAWATTE); b.rect(mitte - 1, y + 1, 2, 1, KRAWATTE); }
        else b.rect(mitte - 1, y, 2, 3, KRAWATTE);
        b.set(mitte - 1, y + 4, anzug.light); b.set(mitte - 1, y + 6, anzug.light);
        b.set(mitte, y + 4, KETTE); b.set(mitte + 1, y + 5, KETTE);
        if (gehrock) { b.part(x, y + 7, 3, 5, anzug); b.part(x + w - 3, y + 7, 3, 5, anzug); }
      } else if (hinten) {
        b.rect(x + 1, y, w - 2, 1, hemd.base);
        if (gehrock) { b.part(x + 1, y + 7, w - 2, 5, anzug); b.rect(mitte, y + 8, 1, 4, anzug.deep); }
      } else {
        b.rect(x + w - 2, y, 2, 1, hemd.base);
        b.rect(x + w - 1, y + 2, 1, 5, anzug.dark);
        if (fliege) { b.rect(x + w - 1, y, 2, 1, KRAWATTE); } else b.rect(x + w - 1, y + 1, 1, 1, KRAWATTE);
        b.set(x + w - 2, y + 4, KETTE);
        if (gehrock) b.part(x - 1, y + 7, 4, 5, anzug);
      }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (p.moustache) b.rect(15, 13 + hub, 3, 1, haar.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, glatze ? 9 + hub : 8 + hub, 2, glatze ? 2 : 3, haar);
      haare(b, 9, 9, hub, true, false);
      if (hut) kopfbedeckung(b, 9, 9, hub);
      if (!arbeit) {
        arm(b, 11 + schwung, 16 + hub);
        if (zaehlen) buendel(b, 11 + schwung, 23 + hub);
        return b;
      }
      // The forearm comes forward to the chest
      b.part(11, 16, 2, 3, anzug); b.part(13, 18, 2, 2, anzug); b.rect(15, 18, 1, 2, hemd.base);
      if (zaehlen) {
        // The bundle lies in the hand; the thumb lifts the top note's corner higher each frame
        b.rect(16, 17, 3, 1, SCHEIN); b.rect(16, 18, 3, 1, SCHEIN_DUNKEL);
        b.part(16, 18, 2, 2, haut);
        const h = [0, 1, 2, 0][f];
        if (h) b.rect(18, 17 - h, 1, h, SCHEIN);
        return b;
      }
      // The watch comes up before the face on its chain, the lid flips open, and it goes down again
      const h = [3, 0, 0, 3][f];
      b.rect(13, 16, 2, 1, anzug.base);
      b.part(15, 14 + h, 2, 2, haut); uhr(b, 17, 13 + h, f === 1 || f === 2);
      for (let yy = 15 + h; yy < 21; yy += 2) b.set(16, yy, KETTE);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The working hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUHE); b.part(12, 28 + rechts, 4, 3, SCHUHE);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        if (p.moustache) b.rect(10, 13 + hub, 4, 1, haar.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, glatze ? 9 + hub : 7 + hub, 1, 2, haar.base);
      } else if (glatze) b.rect(7, 10 + hub, 10, 2, haar.base);
      else b.rect(7, 7 + hub, 10, p.hair === "short" ? 5 : 3, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      if (hut) kopfbedeckung(b, 7, 10, hub);
      if (!arbeit) {
        const vor = gehen && f === 0 ? 1 : 0;
        arm(b, tx, 16 + hub + vor); arm(b, fx, 16 + hub + (gehen && f === 2 ? 1 : 0));
        if (zaehlen) buendel(b, tx - (hinten ? 0 : 1), 22 + hub + vor);
        return b;
      }
      if (hinten) {
        // From behind only the elbows show, moving out and in
        const e = [0, 1, 0, 1][f];
        b.part(tx - e, 16, 2, 3, anzug); b.part(tx - e + 1, 19, 2, 2, anzug);
        if (zaehlen) { b.part(fx + e, 16, 2, 3, anzug); b.part(fx + e - 1, 19, 2, 2, anzug); } else arm(b, fx, 16);
        return b;
      }
      if (zaehlen) {
        // Both forearms come to the middle: the bundle in the free hand, a note travels across to the counting hand
        b.part(fx, 16, 2, 3, anzug); b.part(fx + 2, 19, 2, 2, anzug);
        b.part(tx, 16, 2, 3, anzug); b.part(tx - 2, 19, 2, 2, anzug);
        b.rect(9 - k, 18, 4, 1, SCHEIN); b.rect(9 - k, 19, 4, 1, SCHEIN_DUNKEL);
        b.part(fx + 4, 19, 2, 2, haut);
        b.rect(14 + k, 18, 2, 1, SCHEIN_DUNKEL);
        b.part(tx - 4, 19, 2, 2, haut);
        const n = [[11, 17], [12, 16], [13, 16], [14, 17]][f];
        b.rect(n[0], n[1], 2, 1, SCHEIN);
        return b;
      }
      // The watch comes up beside the chin on its chain, the lid flips open, and it goes down again
      arm(b, fx, 16);
      const h = [4, 1, 1, 4][f];
      b.part(tx, 16, 2, 3, anzug); b.part(tx, 15 + h, 2, 2, anzug);
      b.part(tx - 2, 14 + h, 2, 2, haut); uhr(b, tx - 4, 14 + h, f === 1 || f === 2);
      for (let yy = 16 + h; yy < 21; yy += 2) b.set(tx - 4, yy, KETTE);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
