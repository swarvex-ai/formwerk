import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#9a7448"), EISEN = ramp("#8a9098"), RINDE = ramp("#5a4030"), SCHNITT = ramp("#d0b080");

export const lumberjack = defineSprite({
  id: "lumberjack", category: "characters",
  title: { de: "Holzfäller", en: "Lumberjack" },
  description: {
    de: "Eine Holzfällerin oder ein Holzfäller im karierten Hemd mit hochgekrempelten Ärmeln, mit Hosenträgern, schweren Stiefeln, Bart und Strickmütze; in der Hand eine Axt mit langem Stiel. Bei der Arbeit holt die Axt weit aus und spaltet einen Klotz auf dem Hackklotz, die Hälften fallen auseinander: Statur, Bart, Mütze, Hosenträger, Hemdmuster, dazu Haut-, Haar-, Hemd-, Mützen-, Hosen- und Stiefelfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A lumberjack in a checked shirt with rolled-up sleeves, braces, heavy boots, a beard and a woolly hat; in the hand an axe on a long handle. At work the axe swings up high and splits a log on the chopping block, and the halves fall apart: build, beard, hat, braces, shirt pattern, plus skin, hair, shirt, hat, trouser and boot colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    beard: { type: "choice", options: ["none", "short", "full"], default: "full", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, short: { de: "kurz", en: "short" }, full: { de: "Vollbart", en: "full beard" } },
      describe: { de: "Ein glattes Kinn, ein kurzer Bart ums Kinn oder ein dichter Vollbart von den Ohren bis über den Kragen, in der Haarfarbe.", en: "A smooth chin, a short beard round the chin or a bushy full beard from the ears down over the collar, in the hair colour." } },
    hat: { type: "choice", options: ["none", "beanie"], default: "beanie", label: { de: "Mütze", en: "Hat" },
      labels: { none: { de: "keine", en: "none" }, beanie: { de: "Strickmütze", en: "woolly hat" } },
      describe: { de: "Barhäuptig oder eine Strickmütze mit umgeschlagenem Rand.", en: "Bare-headed or a woolly hat with a turned-up band." } },
    braces: { type: "boolean", default: true, label: { de: "Hosenträger", en: "Braces" },
      describe: { de: "Hosenträger über dem Hemd, vorn zwei Streifen, hinten gekreuzt, in der Mützenfarbe.", en: "Braces over the shirt, two straps at the front, crossed at the back, in the hat colour." } },
    pattern: { type: "choice", options: ["check", "plain"], default: "check", label: { de: "Hemdmuster", en: "Shirt pattern" },
      labels: { check: { de: "kariert", en: "checked" }, plain: { de: "einfarbig", en: "plain" } },
      describe: { de: "Ein grob kariertes Flanellhemd mit dunklen Streifen alle drei Pixel oder ein einfarbiges Hemd.", en: "A coarse checked flannel shirt with dark stripes every three pixels, or a plain shirt." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a3e22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: schwarz, braun, rot, blond oder grau.", en: "Colour of hair and beard: black, brown, red, blond or grey." } },
    shirt: { type: "color", default: "#b03a30", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Grundfarbe des Hemds, die Karos sind dunkler: #b03a30 Rot, #3a6a4a Tannengrün, #3a4a7a Blau.", en: "Base colour of the shirt, the checks are darker: #b03a30 red, #3a6a4a fir green, #3a4a7a blue." } },
    hatColour: { type: "color", default: "#3a3a40", label: { de: "Mütze", en: "Hat" },
      describe: { de: "Farbe von Strickmütze und Hosenträgern: #3a3a40 Anthrazit, #c8a040 Senfgelb, #8a2a2a Weinrot.", en: "Colour of the woolly hat and braces: #3a3a40 charcoal, #c8a040 mustard, #8a2a2a burgundy." } },
    trousers: { type: "color", default: "#3a4a6a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Arbeitshose: #3a4a6a Jeansblau, #5a5040 Segeltuch-Braun, #4a4a3a Oliv.", en: "Colour of the work trousers: #3a4a6a denim blue, #5a5040 canvas brown, #4a4a3a olive." } },
    boots: { type: "color", default: "#4a3020", label: { de: "Stiefel", en: "Boots" },
      describe: { de: "Farbe der schweren Schnürstiefel: #4a3020 braunes Leder, #1e1e22 schwarz, #8a6a40 Wildleder.", en: "Colour of the heavy lace-up boots: #4a3020 brown leather, #1e1e22 black, #8a6a40 suede." } },
  },
  presets: {
    woodcutter: { label: { de: "Holzhacker", en: "Woodcutter" }, values: { build: "stout", beard: "full", hat: "beanie", braces: true, pattern: "check", shirt: "#b03a30" } },
    "green-flannel": { label: { de: "Waldarbeiterin", en: "Forest worker" }, values: { build: "slim", beard: "none", hat: "beanie", braces: false, shirt: "#3a6a4a", hairColour: "#c8904a", trousers: "#5a5040" } },
    "old-timer": { label: { de: "Alter Holzfäller", en: "Old timer" }, values: { beard: "full", hat: "none", shirt: "#3a4a7a", hatColour: "#8a2a2a", hairColour: "#a8a49c", boots: "#1e1e22" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), muetze = ramp(p.hatColour), h0 = ramp(p.trousers), s0 = ramp(p.boots);
    // Trousers and boots have no light tone: fewer edge colours keep the sheet within its palette
    const hose = { ...h0, light: h0.base }, stiefel = { ...s0, light: s0.base };
    const AUGE = stiefel.dark, k = p.build === "stout" ? 1 : 0, kariert = p.pattern === "check";
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // Shirt cloth over a box: the checks are dark stripes every third column and row
    const stoff = (b: Pixels, x: number, y: number, w: number, h: number) => {
      b.part(x, y, w, h, hemd);
      if (!kariert) return;
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
        if (i % 3 === 0 || j % 3 === 0) b.set(i, j, hemd.dark);
      }
    };
    // An arm from the shoulder at x, y down: a checked sleeve rolled up to a light cuff, a bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => {
      stoff(b, x, y, 2, 4); b.rect(x, y + 4, 2, 1, hemd.light); b.part(x, y + 5, 2, 2, haut);
    };
    // The axe from the hand at hx, hy to the head at ax, ay: the handle as a line, the head a block of iron across its end
    // with a pale edge on the side s (1 right, -1 left, 0 down)
    const axt = (b: Pixels, hx: number, hy: number, ax: number, ay: number, s: number) => {
      linie(b, hx, hy, ax, ay, HOLZ.base);
      if (s === 0) { b.rect(ax - 1, ay, 2, 3, EISEN.base); b.rect(ax - 1, ay + 3, 3, 1, EISEN.light); return; }
      b.rect(s > 0 ? ax : ax - 2, ay - 1, 3, 3, EISEN.base);
      b.rect(s > 0 ? ax + 3 : ax - 3, ay - 2, 1, 4, EISEN.light);
    };
    // The chopping block, x its middle on the floor: bark sides, a pale cut top; on it a log or its two split halves
    const klotz = (b: Pixels, x: number, gespalten: boolean) => {
      b.rect(x - 3, 28, 7, 3, RINDE.base); b.rect(x - 3, 27, 7, 1, SCHNITT.base);
      if (!gespalten) { b.rect(x - 1, 23, 3, 4, RINDE.base); b.rect(x - 1, 22, 3, 1, SCHNITT.base); return; }
      b.rect(x - 3, 25, 2, 2, SCHNITT.base); b.rect(x - 3, 24, 2, 1, RINDE.base);
      b.rect(x + 2, 25, 2, 2, SCHNITT.base); b.rect(x + 2, 24, 2, 1, RINDE.base);
      b.set(x - 2, 21, SCHNITT.base); b.set(x + 2, 20, SCHNITT.base);
    };
    // The hair, beard and hat on a head whose left column is x and width w; seite: seen from the side (facing right)
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      const mitMuetze = p.hat === "beanie";
      if (p.beard !== "none" && !hinten) {
        const voll = p.beard === "full";
        if (seite) { b.rect(12, 12 + y, 6, voll ? 4 : 3, haar.base); b.rect(12, 10 + y, 1, 2, haar.base); b.rect(15, 12 + y, 2, 1, haut.dark); if (voll) b.rect(14, 16 + y, 3, 1, haar.dark); }
        else {
          b.rect(x + 1, 13 + y, w - 2, voll ? 3 : 2, haar.base); b.rect(x + 4, 13 + y, 2, 1, haut.dark);
          b.rect(x, 10 + y, 1, 4, haar.base); b.rect(x + w - 1, 10 + y, 1, 4, haar.base);
          if (voll) b.rect(x + 2, 16 + y, w - 4, 1, haar.dark);
        }
      }
      if (!mitMuetze) { b.part(x, 4 + y, w, 3, haar, true); b.rect(x + 2, 4 + y, w - 4, 1, haar.light); return; }
      b.part(x, 3 + y, w, 5, { ...muetze, light: muetze.base }, true); b.rect(x, 7 + y, w, 1, muetze.dark);
      for (let i = x + 1; i < x + w; i += 2) b.set(i, 5 + y, muetze.dark);
    };
    // The torso from x, y, w wide down to the hips: the shirt, and the braces
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      stoff(b, x, y, w, 7);
      if (!p.braces) return;
      if (vorn) for (const sx of [x + 2, x + w - 3]) b.rect(sx, y, 1, 7, muetze.base);
      else if (hinten) for (let i = 0; i < 7; i++) { b.set(mitte - 3 + Math.round(i * 5 / 6), y + i, muetze.base); b.set(mitte + 2 - Math.round(i * 5 / 6), y + i, muetze.base); }
      else b.rect(x + w - 3, y, 1, 7, muetze.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp, s: Ramp) => { b.part(x, 24, 3, 3, r); b.part(x, 27, 3, 1, s); b.part(x, 28, 4, 3, s); };
      bein(10 - schritt, { ...hose, base: hose.dark }, { ...stiefel, base: stiefel.dark });
      bein(11 + schritt, hose, stiefel);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      // Work: swung back behind the head, coming over in front, striking the log, lifting again. Raised, the arms
      // and the axe are drawn before the head, so it covers the forearms and only the hands show before the face
      const hand = [[13, 9], [19, 10], [17, 19], [18, 14]][f], kopfAxt = [[6, 3], [19, 3], [20, 21], [19, 8]][f];
      const schwung = () => {
        linie(b, 12, 17, hand[0], hand[1], hemd.base); linie(b, 13, 17, hand[0], hand[1] + 1, hemd.base);
        axt(b, hand[0], hand[1], kopfAxt[0], kopfAxt[1], [-1, 1, 0, 1][f]);
      };
      if (arbeit && f !== 2) schwung();
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) {
        // The axe hangs from the hand, head down, the handle along the leg
        arm(b, 11, 16 + hub);
        axt(b, 12, 22 + hub, 13, 26 + hub, 0);
        return b;
      }
      klotz(b, 19, f === 2);
      if (f === 2) schwung();
      b.part(hand[0] - 1, hand[1] - 1, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The axe hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k, s = hinten ? -1 : 1;
      const bein = (x: number, y: number) => { b.part(x, 25 + y, 4, 2, hose); b.part(x, 27 + y, 4, 4, stiefel); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      } else b.rect(7, 7 + hub, 10, 6, haar.base);
      kopf(b, 7, 10, hub, false, hinten);
      arm(b, fx, 16 + (arbeit ? 0 : hub));
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        axt(b, tx + (hinten ? 0 : 1), 22 + hub, tx + (hinten ? 0 : 1), 26 + hub, 0);
        return b;
      }
      // Chopping beside the feet: the axe swings up high on the axe side and comes down onto the log
      const gx = hinten ? 4 : 19;
      klotz(b, gx, f === 2);
      // The head stays inside the frame: its edge one column off the ring
      const ax = (n: number) => s > 0 ? Math.min(19, tx + n * s) : Math.max(4, tx + n * s);
      const hand = [[tx + s, 9], [tx + s, 12], [tx, 19], [tx + s, 14]][f], kopfAxt = [[ax(1), 3], [ax(2), 6], [gx, 21], [ax(2), 9]][f];
      linie(b, tx, 16, hand[0], hand[1] + 1, hemd.base); linie(b, tx + 1, 16, hand[0] + 1, hand[1] + 1, hemd.base);
      axt(b, hand[0], hand[1], kopfAxt[0], kopfAxt[1], f === 2 ? 0 : s);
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
