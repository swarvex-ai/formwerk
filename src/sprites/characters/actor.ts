import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const LOCH = hex("#1e1820"), KRAGEN = ramp("#ece6d4");

export const actor = defineSprite({
  id: "actor", category: "characters",
  title: { de: "Schauspieler", en: "Actor" },
  description: {
    de: "Eine Schauspielerin oder ein Schauspieler im Kostüm einer alten Bühne: ein Wams mit Knopfleiste, Puffärmeln und kurzem Schoß, eine Halskrause oder ein flacher Kragen, Strumpfhosen und Schuhe, dazu eine Maske, die bei der Arbeit vor das Gesicht gehoben wird, oder eine Schriftrolle, die bei der Arbeit aufgerollt wird: Statur, Kragen, Kopfbedeckung, Requisit, dazu Haut-, Haar-, Wams-, Strumpf- und Maskenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An actor in an old stage costume: a doublet with a row of buttons, puffed sleeves and a short skirt, a ruff or a flat collar, tights and shoes, carrying a mask that is lifted before the face at work, or a scroll that is unrolled at work: build, collar, headwear, prop, plus skin, hair, doublet, tights and mask colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    collar: { type: "choice", options: ["ruff", "flat"], default: "ruff", label: { de: "Kragen", en: "Collar" },
      labels: { ruff: { de: "Halskrause", en: "ruff" }, flat: { de: "flacher Kragen", en: "flat collar" } },
      describe: { de: "Eine gefältelte weiße Halskrause rund um den Hals, breiter als der Hals, oder ein flacher weißer Kragen mit zwei Spitzen auf der Brust.", en: "A pleated white ruff all round the neck, wider than the neck, or a flat white collar with two points on the chest." } },
    hat: { type: "choice", options: ["none", "cap"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { none: { de: "keine", en: "none" }, cap: { de: "Barett", en: "cap" } },
      describe: { de: "Kein Hut, oder ein flaches Barett in der Farbe der Strümpfe mit einer weißen Feder, die oben nach hinten schwingt.", en: "No hat, or a flat cap in the colour of the tights with a white feather sweeping back from its top." } },
    prop: { type: "choice", options: ["mask", "scroll"], default: "mask", label: { de: "Requisit", en: "Prop" },
      labels: { mask: { de: "Maske", en: "mask" }, scroll: { de: "Schriftrolle", en: "scroll" } },
      describe: { de: "Eine lachende Maske, die an der Hand hängt und bei der Arbeit vor das Gesicht gehoben wird, oder eine Schriftrolle mit der Rolle, die bei der Arbeit vor der Brust aufgerollt wird.", en: "A smiling mask hanging from the hand that is lifted before the face at work, or a scroll that is unrolled before the chest at work to read the role from." } },
    skin: { type: "color", default: "#e0a882", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of the face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond, rot oder grau.", en: "Colour of the hair: brown, black, blond, red or grey." } },
    doublet: { type: "color", default: "#8a2a3a", label: { de: "Wams", en: "Doublet" },
      describe: { de: "Farbe von Wams und Puffärmeln: #8a2a3a weinrot, #2a4a7a königsblau, #3a5a2a waldgrün, #c89a3a ocker.", en: "Colour of the doublet and its puffed sleeves: #8a2a3a wine red, #2a4a7a royal blue, #3a5a2a forest green, #c89a3a ochre." } },
    tights: { type: "color", default: "#2a2a34", label: { de: "Strümpfe", en: "Tights" },
      describe: { de: "Farbe von Strumpfhose, Schuhen und Barett: #2a2a34 schwarz, #6a4a8a violett, #c8b890 hellbeige.", en: "Colour of the tights, shoes and cap: #2a2a34 black, #6a4a8a purple, #c8b890 pale beige." } },
    maskColour: { type: "color", default: "#d8b040", label: { de: "Maskenfarbe", en: "Mask colour" },
      describe: { de: "Farbe der Maske: #d8b040 Gold, #e8e0d0 weiß wie Porzellan, #b8c0c8 Silber; schwarz verschluckt die Augenlöcher.", en: "Colour of the mask: #d8b040 gold, #e8e0d0 porcelain white, #b8c0c8 silver; black swallows the eye holes." } },
  },
  presets: {
    "leading-role": { label: { de: "Hauptrolle", en: "Leading role" }, values: { collar: "ruff", hat: "cap", prop: "mask" } },
    "rehearsal": { label: { de: "Probe", en: "Rehearsal" }, values: { build: "stout", collar: "flat", hat: "none", prop: "scroll", doublet: "#2a4a7a", hairColour: "#8a8a88" } },
    "jester": { label: { de: "Narr", en: "Jester" }, values: { hat: "cap", doublet: "#c89a3a", tights: "#6a4a8a", maskColour: "#e8e0d0", hairColour: "#b85a2a" } },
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
    const haut = ramp(p.skin), hl = ramp(p.hairColour), haar = { ...hl, light: hl.base }, wams = ramp(p.doublet), hose = ramp(p.tights), mk = ramp(p.maskColour);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = LOCH;
    const k = p.build === "stout" ? 1 : 0, krause = p.collar === "ruff", maske = p.prop === "mask", kappe = p.hat === "cap";
    // An arm from the shoulder at x, y down: the puffed sleeve with a white slash, the narrow sleeve, the cuff and the hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 5, wams); b.set(x, y + 1, KRAGEN.base); b.rect(x, y + 5, 2, 1, KRAGEN.light); b.part(x, y + 6, 2, 2, haut);
    };
    // The mask seen from the front, x its left column, y its top row: 6 wide and 5 high, eye holes and a smile
    const maskeVorn = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 6, 4, mk.base); b.rect(x + 1, y + 4, 4, 1, mk.dark);
      b.set(x + 1, y + 1, AUGE); b.set(x + 4, y + 1, AUGE);
      b.set(x + 1, y + 2, AUGE); b.rect(x + 2, y + 3, 2, 1, AUGE); b.set(x + 4, y + 2, AUGE);
    };
    // A small mask hanging from a hand, 4 wide and 4 high
    const maskeKlein = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 4, 3, mk.base); b.rect(x + 1, y + 3, 2, 1, mk.dark);
      b.set(x, y + 1, AUGE); b.set(x + 3, y + 1, AUGE); b.rect(x + 1, y + 2, 2, 1, AUGE);
    };
    // The scroll unrolled from a roller at the top, x its left column, y the roller row, n rows of paper with lines of text
    const rolle = (b: Pixels, x: number, y: number, w: number, n: number) => {
      b.rect(x, y, w, 1, KRAGEN.dark); b.rect(x, y + 1, w, n, KRAGEN.light);
      for (let i = 1; i < n; i += 2) b.rect(x + 1, y + 1 + i, w - 2 - (i % 4 === 3 ? 1 : 0), 1, hose.dark);
      b.rect(x, y + 1 + n, w, 1, KRAGEN.dark);
    };
    // The hair on a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, haar, true);
      if (!kappe) b.rect(x + 2, 5 + y, w - 4, 1, hl.light);
      if (seite) b.part(x, 6 + y, 3, 6, haar);
      else if (hinten) b.part(x, 6 + y, w, 7, haar);
      else { b.part(x, 6 + y, 2, 5, haar); b.part(x + w - 2, 6 + y, 2, 5, haar); }
      if (!kappe) return;
      // The cap: a flat crown over the hair with a brim one pixel wider, the feather sweeping back from its top
      if (seite) { b.part(x - 1, 3 + y, w + 1, 2, hose); b.rect(x + 1, 2 + y, w - 3, 1, hose.base); b.rect(x - 1, 2 + y, 2, 1, KRAGEN.light); b.set(x - 2, 3 + y, KRAGEN.base); }
      else { b.part(x - 1, 3 + y, w + 2, 2, hose); b.rect(x + 1, 2 + y, w - 2, 1, hose.base); b.rect(x + w - 2, 2 + y, 2, 1, KRAGEN.light); b.set(x + w, 3 + y, KRAGEN.base); }
    };
    // The torso from x, y, w wide: the doublet with a belt and a short skirt over the tights; vorn: buttons, hinten: a seam
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 8, w, 2, hose);
      b.part(x, y, w, 8, wams);
      b.rect(x, y + 6, w, 1, hose.deep);
      b.rect(x - 1, y + 7, w + 2, 2, wams.dark); b.rect(x, y + 7, w, 1, wams.base);
      if (vorn) for (let i = 2; i < 6; i += 2) b.set(mitte, y + i, KRAGEN.base);
      else if (hinten) b.rect(mitte, y + 1, 1, 5, wams.dark);
    };
    // The collar at the neck, x its left column, w wide, y the chin row: a ruff of three rows with zigzag pleats, or a flat collar below the chin
    const kragen = (b: Pixels, x: number, y: number, w: number) => {
      if (krause) { b.part(x, y, w, 3, KRAGEN); for (let i = 0; i < w; i++) b.set(x + i, y + 1 + (i % 2), KRAGEN.dark); }
      else { b.rect(x + 1, y + 1, w - 2, 1, KRAGEN.light); b.set(x + w / 2 - 2, y + 2, KRAGEN.light); b.set(x + w / 2 + 1, y + 2, KRAGEN.light); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, dunkel: boolean) => { b.part(x, 25, 3, 3, dunkel ? { ...hose, base: hose.dark, light: hose.base } : hose); b.part(x, 28, 4, 3, SCHUHE); };
      bein(10 - schritt, true);
      bein(11 + schritt, false);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      haare(b, 9, 9, hub, true, false);
      kragen(b, 10, 15 + hub, 8);
      const y = 16 + (arbeit ? 0 : hub);
      if (maske) {
        // At work the arm lifts the mask from the chest to before the face
        const v = arbeit ? [0, 1, 2, 1][f] : -1;
        if (v < 0) { arm(b, 11, y); maskeKlein(b, 11, y + 8); return b; }
        const my = [17, 14, 9][v], hy = my + 5;
        b.part(11, y, 2, 3, wams); b.part(13, Math.min(hy, y + 1), 2, Math.max(2, y + 3 - hy), wams); b.part(15, hy, 2, 2, haut);
        b.rect(16, my, 3, 4, mk.base); b.set(17, my + 1, AUGE); b.set(17, my + 3, AUGE); b.rect(16, my + 4, 2, 1, mk.dark);
        return b;
      }
      // The scroll is held upright before the chest; at work it unrolls downwards
      const n = arbeit ? [2, 4, 6, 4][f] : 0;
      b.part(11, y, 2, 4, wams); b.rect(13, y + 3, 1, 2, KRAGEN.light); b.part(14, y + 3, 2, 2, haut);
      if (n) rolle(b, 16, y + 2, 3, n);
      else b.part(16, y, 2, 6, KRAGEN);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The prop hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k;
      b.part(8, 25 + links, 3, 3, hose); b.part(13, 25 + rechts, 3, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUHE); b.part(12, 28 + rechts, 4, 3, SCHUHE);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      haare(b, 7, 10, hub, false, hinten);
      kragen(b, 6, 15 + hub, 12);
      // The free arm hangs at the side
      arm(b, hinten ? 17 + k : 5 - k, 16 + hub);
      const y = 16 + (arbeit ? 0 : hub);
      const v = arbeit ? [0, 1, 2, 1][f] : -1;
      if (v < 0) {
        arm(b, tx, y);
        if (maske) maskeKlein(b, hinten ? tx - 2 : tx - 1, y + 8);
        else if (!hinten) b.part(tx - 1, y + 7, 4, 2, KRAGEN);
        return b;
      }
      if (hinten) {
        // From behind the prop is hidden; the elbow lifts
        b.part(tx, y, 2, 3, wams); b.part(tx + 1, y + 3 - v, 2, 3, wams);
        return b;
      }
      if (maske) {
        // The mask rises from the chest to before the face
        const my = [18, 14, 9][v];
        const top = Math.min(my + 2, y);
        b.part(tx, top, 2, y + 3 - top, wams); b.part(tx - 2, my + 2, 2, 2, haut);
        maskeVorn(b, 9, my);
        return b;
      }
      // The scroll is held before the chest by both hands and unrolls downwards
      const n = [2, 4, 6, 4][f];
      b.part(tx, y, 2, 3, wams); b.part(tx - 2, y + 3, 2, 2, haut);
      rolle(b, 9, y + 3, 6, n);
      b.part(8, y + 3, 1, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
