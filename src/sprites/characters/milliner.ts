import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const BAND = { base: hex("#e8c84a"), dark: hex("#a08428") }, HOLZ = hex("#d2b28a");
const DAMPF = hex("#e6e8ee");

export const milliner = defineSprite({
  id: "milliner", category: "characters",
  title: { de: "Hutmacher", en: "Milliner" },
  description: {
    de: "Eine Hutmacherin oder ein Hutmacher in einer Weste über dem Hemd oder in einem langen Arbeitskittel, mit einem gelben Maßband um den Hals und Stecknadeln am Revers, mit kurzem Haar oder einem Dutt. Bei der Arbeit hält die Figur einen Filzhut auf einem hölzernen Hutstock und streicht ihn mit der anderen Hand in Form, während Dampf aus dem Filz steigt. Statur, Kleidung, Frisur, dazu Haut-, Haar-, Hemd-, Kleidungs-, Hosen- und Filzfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A milliner in a waistcoat over a shirt or in a long work smock, with a yellow tape measure round the neck and pins at the lapel, with short hair or a bun. At work they hold a felt hat on a wooden hat block and smooth it into shape with the other hand while steam rises from the felt. Build, clothing, hair style, plus skin, hair, shirt, clothing, trouser and felt colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    garment: { type: "choice", options: ["waistcoat", "smock"], default: "waistcoat", label: { de: "Kleidung", en: "Clothing" },
      labels: { waistcoat: { de: "Weste", en: "waistcoat" }, smock: { de: "Kittel", en: "smock" } },
      describe: { de: "Eine Weste mit Knöpfen über dem Hemd (die Hemdärmel bleiben sichtbar) oder ein langer Arbeitskittel mit Ärmeln, der bis über die Knie reicht.", en: "A buttoned waistcoat over the shirt (the shirt sleeves stay visible) or a long work smock with sleeves that reaches past the knees." } },
    hair: { type: "choice", options: ["short", "bun"], default: "bun", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurzes Haar, oder langes Haar, oben am Hinterkopf zu einem Dutt gesteckt.", en: "Short hair, or long hair pinned up in a bun at the back of the head." } },
    skin: { type: "color", default: "#e8b890", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a3a24", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe des Haars: schwarz, braun, rot, blond oder grau.", en: "Colour of the hair: black, brown, red, blond or grey." } },
    shirt: { type: "color", default: "#e4dccc", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds (Kragen und, zur Weste, die Ärmel): #e4dccc Naturweiß, #a8b8c8 Hellblau, #c8a8a8 Altrosa.", en: "Colour of the shirt (collar and, with the waistcoat, the sleeves): #e4dccc off-white, #a8b8c8 pale blue, #c8a8a8 dusty pink." } },
    clothing: { type: "color", default: "#4a5a3a", label: { de: "Weste oder Kittel", en: "Waistcoat or smock" },
      describe: { de: "Farbe der Weste oder des Kittels: #4a5a3a Moosgrün, #5a3a4a Pflaume, #8a8478 Steingrau.", en: "Colour of the waistcoat or smock: #4a5a3a moss green, #5a3a4a plum, #8a8478 stone grey." } },
    trousers: { type: "color", default: "#3a3a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a3a44 Anthrazit, #4a4038 Braun, #2a3448 Dunkelblau.", en: "Colour of the trousers, the shoes are darker: #3a3a44 charcoal, #4a4038 brown, #2a3448 dark blue." } },
    felt: { type: "color", default: "#8a2e3a", label: { de: "Filz", en: "Felt" },
      describe: { de: "Farbe des Filzhuts in Arbeit: #8a2e3a Weinrot, #3a3a3a Schwarz, #6a5a44 Haselnuss, #2e4a6a Marineblau.", en: "Colour of the felt hat being shaped: #8a2e3a wine red, #3a3a3a black, #6a5a44 hazel, #2e4a6a navy." } },
  },
  presets: {
    "hat-shop": { label: { de: "Hutladen", en: "Hat shop" }, values: { garment: "waistcoat", clothing: "#5a3a4a", shirt: "#a8b8c8", felt: "#2e4a6a" } },
    "workshop": { label: { de: "Werkstatt", en: "Workshop" }, values: { build: "stout", garment: "smock", hair: "short", clothing: "#8a8478", hairColour: "#a0a0a0", felt: "#3a3a3a" } },
    "theatre-wardrobe": { label: { de: "Theaterfundus", en: "Theatre wardrobe" }, values: { garment: "smock", clothing: "#2e3a5a", shirt: "#c8a8a8", trousers: "#4a4038", felt: "#6a5a44" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), tuch = ramp(p.clothing), filz = ramp(p.felt), h0 = ramp(p.trousers);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0, kittel = p.garment === "smock";
    // Sleeves are the shirt with a waistcoat, the smock itself otherwise
    const aermel = kittel ? tuch : hemd;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm from the shoulder at x, y: the sleeve and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 7, aermel); b.rect(x, y + 7, 2, 2, haut.base); };
    // The tape measure hanging from the neck at column x, from y down n pixels, with dark marks
    const band = (b: Pixels, x: number, y: number, n: number) => {
      b.rect(x, y, 1, n, BAND.base);
      for (let i = 1; i < n; i += 2) b.set(x, y + i, BAND.dark);
    };
    // The felt hat on its block, crown top at y and centred at x: crown, brim, the block's neck below
    const hut = (b: Pixels, x: number, y: number, druck: number) => {
      b.part(x - 3, y + druck, 6, 4 - druck, filz);
      b.rect(x - 4, y + 4, 8, 1, filz.dark);
      b.rect(x - 1, y + 5, 2, 2, HOLZ); b.set(x, y + 6, BAND.dark);
    };
    // A puff of steam whose lower left pixel is at x, y
    const dampf = (b: Pixels, x: number, y: number, n: number) => {
      b.rect(x, y - 1, n, 2, DAMPF);
      if (n > 2) b.set(x + 1, y - 2, DAMPF);
    };
    // Hair on a head whose left column is x and width w; the bun sits at the back (side) or on top (front, back)
    const kopf = (b: Pixels, x: number, w: number, y: number, hinten: boolean, seite: boolean) => {
      b.part(x, 5 + y, w, 3, { ...haar, light: haar.base }, true);
      if (p.hair === "bun") {
        if (seite) { b.rect(x - 2, 7 + y, 2, 3, haar.base); b.set(x - 2, 9 + y, haar.dark); }
        else b.rect(x + Math.floor(w / 2) - 2, 3 + y, 4, 2, haar.base);
      }
      if (hinten) b.rect(x, 8 + y, w, p.hair === "bun" ? 5 : 4, haar.base);
    };
    // The body from the shoulders down: waistcoat over the shirt to the hips, or the smock to the knees
    const koerper = (b: Pixels, x: number, w: number, y: number, vorne: boolean) => {
      if (kittel) {
        b.part(x, 16 + y, w, 12, tuch);
        if (vorne) b.rect(x + Math.floor(w / 2) - 1, 16 + y, 2, 1, hemd.base);
        return;
      }
      b.part(x, 16 + y, w, 10, hemd);
      b.part(x, 16 + y, w, 9, tuch);
      if (vorne) {
        // The open V shows the shirt; buttons down the front
        const m = x + Math.floor(w / 2) - 1;
        b.rect(m, 16 + y, 2, 2, hemd.base); b.set(m, 18 + y, hemd.base);
        for (const yy of [20, 22]) b.set(m + 1, yy + y, AUGE);
      }
    };

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      // Work: the far arm holds the block forward at chest height
      if (arbeit) { linie(b, 11, 18, 17, 22, aermel.dark); linie(b, 12, 18, 17, 21, aermel.dark); }
      koerper(b, 9 - k, 6 + 2 * k, hub, false);
      // The tape measure hangs down the chest; pins at the lapel
      band(b, 13 + k, 16 + hub, 6);
      b.set(12 + k, 17 + hub, DAMPF); b.set(12 + k, 19 + hub, DAMPF);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(16, 14 + hub, 1, 1, haut.dark);
      kopf(b, 9, 9, hub, false, true);
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      // The hat on its block, the far hand under the block, the near hand smoothing the felt; steam rises
      const druck = f === 0 ? 1 : 0;
      hut(b, 19, 15, druck);
      b.part(18, 22, 2, 2, haut);
      const hand = [[18, 14], [21, 17], [19, 14], [15, 17]][f];
      linie(b, 12, 17, hand[0] - 1, hand[1] + 1, aermel.base); linie(b, 12, 18, hand[0] - 1, hand[1] + 2, aermel.base);
      b.part(hand[0], hand[1], 2, 2, haut);
      if (f === 1) dampf(b, 17, 13, 2);
      if (f === 2) dampf(b, 17, 12, 3);
      if (f === 3) dampf(b, 18, 11, 3);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      koerper(b, 7 - k, 10 + 2 * k, hub, !hinten);
      if (!hinten) {
        band(b, 9 - k, 16 + hub, 5); band(b, 14 + k, 16 + hub, 7);
        b.set(10 - k, 18 + hub, DAMPF); b.set(10 - k, 20 + hub, DAMPF);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      kopf(b, 7, 10, hub, hinten, false);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // The hat in front of the body, held from below by the left hand; the right hand smooths it
      // Upper arms hang at the sides, the forearms bend in to the hat; from behind the hands are hidden
      b.part(5 - k, 16 + hub, 2, 5, aermel); b.part(17 + k, 16 + hub, 2, 5, aermel);
      if (hinten) {
        // The smoothing arm moves; steam shows over the shoulder
        linie(b, 6 - k, 21, 8 - k, 22, aermel.base); linie(b, 17 + k, 21, 15 + k, 22 - (f % 2), aermel.base);
        if (f === 2) dampf(b, 16, 15, 2);
        if (f === 3) dampf(b, 16, 14, 3);
        return b;
      }
      // The forearms go behind the hat, the hands in front of it
      const r = [[11, 18], [15, 20], [12, 18], [15, 22]][f];
      linie(b, 6 - k, 21, 10, 26, aermel.base); linie(b, 5 - k, 21, 9, 26, aermel.base);
      linie(b, 17 + k, 21, r[0] + 1, r[1] + 1, aermel.base); linie(b, 18 + k, 21, r[0] + 2, r[1] + 1, aermel.base);
      hut(b, 12, 19, f === 0 ? 1 : 0);
      if (f === 1) dampf(b, 8, 19, 2);
      if (f === 2) dampf(b, 7, 18, 3);
      if (f === 3) dampf(b, 7, 17, 3);
      b.part(10, 26, 2, 2, haut); b.part(r[0], r[1], 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
