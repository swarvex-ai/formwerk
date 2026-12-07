import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622");

export const museumGuard = defineSprite({
  id: "museum-guard", category: "characters",
  title: { de: "Museumswärter", en: "Museum guard" },
  description: {
    de: "Eine Museumswärterin oder ein Museumswärter im dunklen Sakko mit Krawatte und Namensschild oder im hellen Uniformhemd mit Schulterklappen, mit Schirmmütze oder ohne; im Stehen sind die Hände auf dem Rücken verschränkt, bei der Arbeit hebt die Figur das Funkgerät an den Mund oder lässt den Schlüsselbund klimpern: Statur, Kleidung, Kopfbedeckung, Frisur, Schnurrbart, Gerät, dazu Haut-, Haar-, Uniform-, Hemd-, Krawatten-, Besatz- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A museum guard in a dark blazer with a tie and a name badge or a light uniform shirt with epaulettes, with a peaked cap or bare-headed; standing still the hands are clasped behind the back, at work the guard lifts the radio to the mouth or jingles a bunch of keys: build, clothes, headwear, hair, moustache, tool, plus skin, hair, uniform, shirt, tie, trim and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    wear: { type: "choice", options: ["blazer", "shirt"], default: "blazer", label: { de: "Kleidung", en: "Clothes" },
      labels: { blazer: { de: "Sakko", en: "blazer" }, shirt: { de: "Uniformhemd", en: "uniform shirt" } },
      describe: { de: "Ein Sakko in der Uniformfarbe über einem Hemd mit Krawatte, mit einem Namensschild in der Besatzfarbe auf der Brust, wie in einer Gemäldegalerie; oder ein kurzärmeliges Hemd in der Hemdfarbe mit Krawatte und Schulterklappen in der Uniformfarbe, wie beim Wachdienst.", en: "A blazer in the uniform colour over a shirt and tie, with a name badge in the trim colour on the chest, as in a picture gallery; or a short-sleeved shirt in the shirt colour with a tie and epaulettes in the uniform colour, as a security guard wears." } },
    headwear: { type: "choice", options: ["peaked", "none"], default: "none", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { peaked: { de: "Schirmmütze", en: "peaked cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Schirmmütze in der Uniformfarbe mit einem Band in der Besatzfarbe und einem dunklen Schirm nach vorn, oder keine.", en: "A peaked cap in the uniform colour with a band in the trim colour and a dark peak to the front, or none." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "bald", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurze Haare, ein Dutt am Hinterkopf (unter einer Mütze tief im Nacken) oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, a bun at the back of the head (low on the nape under a cap) or bald with a fringe of hair above the ears." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "An: ein Schnurrbart in der Haarfarbe über dem Mund. Aus: glatt rasiert.", en: "On: a moustache in the hair colour above the mouth. Off: clean-shaven." } },
    tool: { type: "choice", options: ["radio", "keys"], default: "radio", label: { de: "Gerät", en: "Tool" },
      labels: { radio: { de: "Funkgerät", en: "radio" }, keys: { de: "Schlüsselbund", en: "keys" } },
      describe: { de: "Ein schwarzes Funkgerät mit Antenne am Gürtel, das die Figur bei der Arbeit an den Mund hebt und wieder senkt, oder ein Schlüsselbund am Gürtel, der bei der Arbeit vor der Brust hin und her schwingt.", en: "A black radio with an aerial on the belt, which the guard lifts to the mouth and lowers again at work, or a bunch of keys on the belt that swings to and fro before the chest at work." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, beim Uniformhemd auch der Unterarme, von hell bis dunkel.", en: "Skin colour of face and hands, with the uniform shirt also the forearms, from light to dark." } },
    hairColour: { type: "color", default: "#9a9a96", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Schnurrbart: #9a9a96 grau, #4a3020 braun, #1e1a18 schwarz, #c89a50 blond.", en: "Colour of the hair and moustache: #9a9a96 grey, #4a3020 brown, #1e1a18 black, #c89a50 blond." } },
    uniform: { type: "color", default: "#2a3448", label: { de: "Uniform", en: "Uniform" },
      describe: { de: "Farbe von Sakko, Schulterklappen und Mütze: #2a3448 dunkelblau, #3a3e40 anthrazit, #5a2430 weinrot.", en: "Colour of the blazer, epaulettes and cap: #2a3448 navy, #3a3e40 charcoal, #5a2430 maroon." } },
    shirt: { type: "color", default: "#e4e8ec", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #e4e8ec weiß, #b8cce0 hellblau, #d8d0b8 beige.", en: "Colour of the shirt: #e4e8ec white, #b8cce0 light blue, #d8d0b8 beige." } },
    tie: { type: "color", default: "#8a2430", label: { de: "Krawatte", en: "Tie" },
      describe: { de: "Farbe der Krawatte: #8a2430 weinrot, #2a3448 dunkelblau, #1e1e22 schwarz.", en: "Colour of the tie: #8a2430 burgundy, #2a3448 navy, #1e1e22 black." } },
    trim: { type: "color", default: "#d8a83a", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Namensschild, Knöpfen, Mützenband, Gürtelschnalle und Schlüsseln, etwa Messing #d8a83a oder Silber #c8ccd0.", en: "Colour of the name badge, buttons, cap band, belt buckle and keys, such as brass #d8a83a or silver #c8ccd0." } },
    trousers: { type: "color", default: "#22242c", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: meist dunkel, #22242c schwarzblau, #2a2a2c schwarz, #3a3e40 anthrazit.", en: "Colour of the trousers and shoes: usually dark, #22242c blue-black, #2a2a2c black, #3a3e40 charcoal." } },
  },
  presets: {
    gallery: { label: { de: "Gemäldegalerie", en: "Picture gallery" }, values: { wear: "blazer", headwear: "none" } },
    security: { label: { de: "Wachdienst", en: "Security" }, values: { build: "slim", wear: "shirt", headwear: "peaked", hair: "short", moustache: false, tool: "keys", shirt: "#b8cce0", tie: "#1e1e22", hairColour: "#1e1a18", skin: "#8a5a3a", trim: "#c8ccd0" } },
    attendant: { label: { de: "Saalaufsicht", en: "Gallery attendant" }, values: { build: "slim", hair: "bun", moustache: false, uniform: "#5a2430", tie: "#2a3448", hairColour: "#c89a50", skin: "#f0c8a8" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), uni = ramp(p.uniform), hose = ramp(p.trousers), hemd = ramp(p.shirt);
    const BESATZ = hex(p.trim), KRAWATTE = hex(p.tie);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, sakko = p.wear === "blazer", funk = p.tool === "radio", muetze = p.headwear !== "none";
    const glatze = p.hair === "bald";
    // The sleeve colour: the blazer's own, or the shirt's short sleeve over a bare forearm
    const aermel = sakko ? uni : hemd;
    const unterarm = sakko ? uni : haut;
    // An arm from the shoulder at x, y down, with the hand at the end (hand false: it is hidden behind the back)
    const arm = (b: Pixels, x: number, y: number, hand = true) => {
      if (sakko) b.part(x, y, 2, 5, uni);
      else { b.part(x, y, 2, 3, hemd); b.part(x, y + 3, 2, 2, haut); }
      if (hand) b.part(x, y + 5, 2, 2, haut);
    };
    // The radio or the keys hanging at the belt at x, y
    const amGuertel = (b: Pixels, x: number, y: number) => {
      if (funk) { b.rect(x, y, 2, 3, AUGE); b.set(x, y - 1, AUGE); b.set(x + 1, y, BESATZ); }
      else { b.set(x, y, BESATZ); b.set(x + 1, y + 1, BESATZ); b.set(x, y + 2, BESATZ); }
    };
    // The radio upright in the hand: the body 2 × 4 with the aerial above it and a button in the trim colour
    const funkgeraet = (b: Pixels, x: number, y: number) => { b.rect(x, y, 2, 4, AUGE); b.rect(x + 1, y - 2, 1, 2, AUGE); b.set(x, y, BESATZ); };
    // A bunch of keys hanging from a ring below x, y, swung s pixels to the side
    const schluessel = (b: Pixels, x: number, y: number, s: number) => {
      b.set(x, y, BESATZ); b.set(x + s, y + 1, BESATZ); b.set(x + s - 1, y + 2, BESATZ); b.set(x + s + 1, y + 2, BESATZ);
    };
    // The hair on top of a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (glatze) return;
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair !== "bun") return;
      if (seite) b.part(x - 1, (muetze ? 10 : 3) + y, 3, muetze ? 3 : 4, haar, true);
      else if (hinten) b.part(x + w / 2 - 2, (muetze ? 10 : 3) + y, 4, 3, haar, true);
      else if (!muetze) b.part(x + w / 2 - 2, 2 + y, 4, 3, haar, true);
    };
    // The peaked cap on a head whose left column is x and width w, with its peak to the front (vorn) or to the right (seite)
    const hut = (b: Pixels, x: number, w: number, y: number, seite: boolean, vorn: boolean) => {
      b.part(x, 3 + y, w, 4, uni, true);
      b.rect(x, 6 + y, w, 1, BESATZ);
      if (seite) b.rect(x + w - 2, 7 + y, 4, 1, AUGE);
      else if (vorn) b.rect(x + 1, 7 + y, w - 2, 1, AUGE);
    };
    // The torso from x, y, w wide down to the hips: a blazer over shirt and tie with a badge, or a shirt with tie and
    // epaulettes; a dark belt with a buckle in the trim colour
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      if (sakko) {
        b.part(x, y, w, 8, uni);
        if (vorn) {
          b.rect(mitte - 2, y, 4, 1, hemd.base); b.rect(mitte - 1, y + 1, 2, 1, hemd.base);
          b.rect(mitte - 1, y, 2, 1, KRAWATTE); b.rect(mitte - 1, y + 2, 2, 2, KRAWATTE);
          b.rect(mitte + 2, y + 2, 2, 1, BESATZ);
          for (const yy of [y + 5, y + 6]) b.set(mitte - 1, yy, BESATZ);
        } else if (hinten) b.rect(x + 1, y, w - 2, 1, uni.light);
        else { b.rect(x + w - 2, y, 2, 1, hemd.base); b.rect(x + w - 1, y + 1, 1, 2, KRAWATTE); b.set(x + w - 1, y + 5, BESATZ); }
        return;
      }
      b.part(x, y, w, 7, hemd);
      b.rect(x, y + 7, w, 1, hose.deep);
      if (vorn) {
        b.rect(mitte - 1, y, 2, 5, KRAWATTE);
        b.rect(x, y, 2, 1, uni.base); b.rect(x + w - 2, y, 2, 1, uni.base);
        b.rect(mitte + 2, y + 2, 2, 1, BESATZ);
        b.rect(mitte - 1, y + 7, 2, 1, BESATZ);
      } else if (hinten) { b.rect(x, y, 2, 1, uni.base); b.rect(x + w - 2, y, 2, 1, uni.base); }
      else { b.rect(x + 1, y, 3, 1, uni.base); b.rect(x + w - 1, y, 1, 4, KRAWATTE); }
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
      if (p.moustache) b.rect(15, 13 + hub, 3, 1, haar.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, glatze ? 9 + hub : 8 + hub, 2, glatze ? 2 : 3, haar);
      haare(b, 9, 9, hub, true, false);
      if (muetze) hut(b, 9, 9, hub, true, false);
      if (!arbeit) {
        if (gehen) { arm(b, 11, 16 + hub); return b; }
        // Standing still the hands are clasped behind the back; the tool hangs at the belt before the hip
        amGuertel(b, 14 + k, 23 + hub);
        b.part(10, 16 + hub, 2, 4, aermel); b.part(8 - k, 19 + hub, 2, 2, unterarm); b.part(7 - k, 21 + hub, 2, 2, haut);
        return b;
      }
      if (funk) {
        // The radio goes up to the mouth and down to the chest again
        const h = [0, 1, 0, 3][f];
        b.part(11, 16, 2, 3, aermel); b.part(13, 17 + h / 3, 2, 2, unterarm);
        b.part(15, 15 + h, 2, 2, haut); funkgeraet(b, 17, 13 + h);
        return b;
      }
      // The keys held out before the chest, swinging
      const s = [0, 1, 0, -1][f];
      b.part(11, 16, 2, 3, aermel); b.part(13, 18, 2, 2, unterarm); b.part(15, 18, 2, 2, haut);
      schluessel(b, 17, 19, s);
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
        if (p.moustache) b.rect(10, 13 + hub, 4, 1, haar.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, glatze ? 9 + hub : 7 + hub, 1, 2, haar.base);
      } else if (glatze) b.rect(7, 10 + hub, 10, 2, haar.base);
      else b.rect(7, 7 + hub, 10, p.hair === "short" ? 5 : 3, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      if (muetze) hut(b, 7, 10, hub, false, !hinten);
      if (!arbeit && !gehen) {
        // Standing still: both arms go to the back, the hands clasped at the small of the back show only from behind
        arm(b, tx, 16 + hub, false); arm(b, fx, 16 + hub, false);
        if (hinten) { b.part(9, 21 + hub, 6, 2, haut); b.rect(7 - k, 20 + hub, 2, 1, unterarm.base); b.rect(15 + k, 20 + hub, 2, 1, unterarm.base); }
        else amGuertel(b, 14 + k, 23 + hub);
        return b;
      }
      // The free arm hangs at the side
      arm(b, fx, 16 + hub);
      if (!arbeit) { arm(b, tx, 16 + hub); if (!hinten) amGuertel(b, 14 + k, 23 + hub); return b; }
      if (hinten) {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 0, 1][f];
        b.part(tx - e, 16, 2, 3, aermel); b.part(tx - e + 1, 19, 2, 2, unterarm);
        return b;
      }
      if (funk) {
        // The radio goes up beside the mouth and down to the chest again
        const h = [0, 1, 0, 4][f];
        b.part(tx, 16, 2, 3, aermel); b.part(tx, 14 + h, 2, 2, unterarm);
        b.part(tx - 2, 13 + h, 2, 2, haut); funkgeraet(b, tx - 3, 11 + h);
        return b;
      }
      // The keys held before the chest, swinging from side to side
      const s = [0, 1, 0, -1][f];
      b.part(tx, 16, 2, 3, aermel); b.part(tx - 2, 19, 2, 2, unterarm); b.part(tx - 4, 19, 2, 2, haut);
      schluessel(b, tx - 3, 21, s);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
