import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const PAPIER = hex("#f4f0e2"), DUFT = hex("#dcc8e4");

export const perfumer = defineSprite({
  id: "perfumer", category: "characters",
  title: { de: "Parfümeur", en: "Perfumer" },
  description: {
    de: "Eine Parfümeurin oder ein Parfümeur in einem langen hellen Laborkittel oder in einer Weste über dem Hemd, mit Duftstreifen aus Papier in der Brusttasche, mit kurzem Haar oder einem Dutt. Bei der Arbeit hält die Figur ein kleines offenes Fläschchen, taucht einen Papierstreifen hinein, hebt ihn an die Nase und riecht mit geschlossenen Augen daran, während ein Hauch Duft aufsteigt. Statur, Kleidung, Frisur, dazu Haut-, Haar-, Hemd-, Kleidungs-, Hosen- und Glasfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A perfumer in a long pale lab coat or in a waistcoat over a shirt, with paper blotters in the breast pocket, with short hair or a bun. At work they hold a small open bottle, dip a paper blotter into it, raise it to the nose and smell it with closed eyes while a breath of scent rises. Build, clothing, hair style, plus skin, hair, shirt, clothing, trouser and glass colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    garment: { type: "choice", options: ["coat", "waistcoat"], default: "coat", label: { de: "Kleidung", en: "Clothing" },
      labels: { coat: { de: "Laborkittel", en: "lab coat" }, waistcoat: { de: "Weste", en: "waistcoat" } },
      describe: { de: "Ein langer Laborkittel mit Ärmeln, der bis über die Knie reicht, oder eine Weste mit Knöpfen über dem Hemd (die Hemdärmel bleiben sichtbar).", en: "A long lab coat with sleeves that reaches past the knees, or a buttoned waistcoat over the shirt (the shirt sleeves stay visible)." } },
    hair: { type: "choice", options: ["short", "bun"], default: "bun", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurzes Haar oder langes Haar, oben am Hinterkopf zu einem Dutt gesteckt.", en: "Short hair, or long hair pinned up in a bun at the back of the head." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#2e2420", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe des Haars: schwarz, braun, rot, blond oder grau.", en: "Colour of the hair: black, brown, red, blond or grey." } },
    shirt: { type: "color", default: "#9aa8c0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds (Kragen und, zur Weste, die Ärmel): #9aa8c0 Taubenblau, #e4dccc Naturweiß, #c8a8a8 Altrosa.", en: "Colour of the shirt (collar and, with the waistcoat, the sleeves): #9aa8c0 dove blue, #e4dccc off-white, #c8a8a8 dusty pink." } },
    clothing: { type: "color", default: "#d4d2ca", label: { de: "Kittel oder Weste", en: "Coat or waistcoat" },
      describe: { de: "Farbe des Kittels oder der Weste: #d4d2ca Laborweiß, #2e2a36 Schwarz, #5a4a6a Lavendel, #6a5a44 Haselnuss.", en: "Colour of the coat or waistcoat: #d4d2ca lab white, #2e2a36 black, #5a4a6a lavender, #6a5a44 hazel." } },
    trousers: { type: "color", default: "#3a3a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a3a44 Anthrazit, #4a4038 Braun, #2a3448 Dunkelblau.", en: "Colour of the trousers, the shoes are darker: #3a3a44 charcoal, #4a4038 brown, #2a3448 dark blue." } },
    glass: { type: "color", default: "#a8662a", label: { de: "Glas", en: "Glass" },
      describe: { de: "Farbe des Fläschchens: #a8662a Braunglas, #8aa8b0 helles Glas, #6a4a8a Violett, #4a7a5a Grün.", en: "Colour of the little bottle: #a8662a amber glass, #8aa8b0 pale glass, #6a4a8a violet, #4a7a5a green." } },
  },
  presets: {
    "boutique": { label: { de: "Parfümerie", en: "Boutique" }, values: { garment: "waistcoat", clothing: "#2e2a36", shirt: "#e4dccc", glass: "#6a4a8a" } },
    "laboratory": { label: { de: "Duftlabor", en: "Fragrance lab" }, values: { build: "stout", hair: "short", hairColour: "#a0a0a0", glass: "#8aa8b0" } },
    "lavender-farm": { label: { de: "Lavendelhof", en: "Lavender farm" }, values: { garment: "waistcoat", clothing: "#5a4a6a", shirt: "#c8a8a8", trousers: "#4a4038", hairColour: "#8a5a2e", glass: "#4a7a5a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 4, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), tuch = ramp(p.clothing), glas = ramp(p.glass), h0 = ramp(p.trousers);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0, kittel = p.garment === "coat";
    // Sleeves are the coat itself, the shirt with a waistcoat
    const aermel = kittel ? tuch : hemd;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm from the shoulder at x, y: the sleeve and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 7, aermel); b.rect(x, y + 7, 2, 2, haut.base); };
    // The open bottle whose neck is at x, y: a light rim, the body below
    const flasche = (b: Pixels, x: number, y: number) => {
      b.set(x, y, glas.light);
      b.part(x - 1, y + 1, 3, 4, glas);
    };
    // A breath of scent whose lower left pixel is at x, y
    const duft = (b: Pixels, x: number, y: number) => {
      b.rect(x, y - 1, 2, 2, DUFT); b.set(x + 1, y - 2, DUFT);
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
    // The body from the shoulders down: the coat to the knees, or the waistcoat over the shirt to the hips
    const koerper = (b: Pixels, x: number, w: number, y: number, vorne: boolean) => {
      const m = x + Math.floor(w / 2) - 1;
      if (kittel) {
        b.part(x, 16 + y, w, 12, tuch);
        if (vorne) { b.rect(m, 16 + y, 2, 1, hemd.base); b.rect(m + 1, 17 + y, 1, 11, tuch.dark); }
      } else {
        b.part(x, 16 + y, w, 10, hemd);
        b.part(x, 16 + y, w, 9, tuch);
        if (vorne) {
          // The open V shows the shirt; buttons down the front
          b.rect(m, 16 + y, 2, 2, hemd.base); b.set(m, 18 + y, hemd.base);
          for (const yy of [20, 22]) b.set(m + 1, yy + y, AUGE);
        }
      }
      // The breast pocket with two blotters sticking out of it
      if (vorne) { b.rect(x + 1, 19 + y, 2, 2, tuch.dark); b.rect(x + 1, 18 + y, 1, 1, PAPIER); b.set(x + 2, 17 + y, PAPIER); b.set(x + 2, 18 + y, PAPIER); }
    };

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      // Work: the far arm holds the bottle forward at chest height
      if (arbeit) { linie(b, 11, 18, 17, 23, aermel.dark); linie(b, 12, 18, 17, 22, aermel.dark); }
      koerper(b, 9 - k, 6 + 2 * k, hub, false);
      b.rect(13 + k, 16 + hub, 1, 1, hemd.base);
      if (arbeit) {
        // The bottle in the far hand; the near forearm passes under the chin, so the head is drawn over it
        flasche(b, 19, 18);
        b.part(18, 23, 2, 2, haut);
        const hand = [[18, 13], [20, 11], [18, 13], [18, 13]][f];
        linie(b, 12, 17, hand[0] - 1, hand[1] + 1, aermel.base); linie(b, 12, 18, hand[0] - 1, hand[1] + 2, aermel.base);
        // The blotter: hanging into the neck, hanging as it rises, then held up with its tip at the nose
        const streifen = [[19, 15, 3], [20, 13, 4], [18, 10, 3], [18, 10, 3]][f];
        b.rect(streifen[0], streifen[1], 1, streifen[2], PAPIER);
        b.part(hand[0], hand[1], 2, 2, haut);
        if (f === 3) duft(b, 19, 10);
      }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      // At the nose the eyes close
      b.set(15, 11 + hub, arbeit && f > 1 ? haut.dark : AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(16, 14 + hub, 1, 1, haut.dark);
      kopf(b, 9, 9, hub, false, true);
      if (!arbeit) arm(b, 11, 16 + hub);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      koerper(b, 7 - k, 10 + 2 * k, hub, !hinten);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        const zu = arbeit && f > 1 ? haut.dark : AUGE;
        b.set(9, 11 + hub, zu); b.set(14, 11 + hub, zu);
      }
      kopf(b, 7, 10, hub, hinten, false);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // Upper arms hang at the sides, the forearms bend in; from behind the hands are hidden
      b.part(5 - k, 16 + hub, 2, 5, aermel); b.part(17 + k, 16 + hub, 2, 5, aermel);
      if (hinten) {
        // The far arm lifts the blotter to the face; the scent shows over the shoulder
        linie(b, 6 - k, 21, 8 - k, 22, aermel.base);
        if (f < 2) linie(b, 17 + k, 21, 15 + k, 22 - f, aermel.base);
        else { b.rect(17 + k, 14, 2, 3, aermel.base); b.set(16 + k, 13, aermel.base); }
        if (f === 3) duft(b, 18 + k, 11);
        return b;
      }
      // The left hand holds the bottle low in front of the body; the right hand dips, lifts and smells the blotter
      linie(b, 6 - k, 21, 9, 25, aermel.dark); linie(b, 5 - k, 21, 8, 25, aermel.dark);
      flasche(b, 10, 21);
      b.part(9, 25, 2, 2, haut);
      if (f === 0) {
        linie(b, 17 + k, 21, 12, 18, aermel.dark); linie(b, 18 + k, 21, 13, 18, aermel.dark);
        b.rect(10, 18, 1, 3, PAPIER); b.part(10, 16, 2, 2, haut);
      } else if (f === 1) {
        linie(b, 17 + k, 21, 15, 18, aermel.dark); linie(b, 18 + k, 21, 16, 18, aermel.dark);
        b.rect(14, 18, 1, 4, PAPIER); b.part(14, 16, 2, 2, haut);
      } else {
        // The blotter held up to the nose, the hand under the chin
        linie(b, 17 + k, 20, 14, 18, aermel.dark); linie(b, 18 + k, 20, 15, 18, aermel.dark);
        b.rect(12, 12, 1, 4, PAPIER); b.part(12, 16, 2, 2, haut);
        if (f === 3) duft(b, 17, 12);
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
