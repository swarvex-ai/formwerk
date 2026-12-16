import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const LINSE = hex("#bcd8e4"), GLANZ = hex("#ffffff"), LEDER = hex("#d8c27a");

export const optician = defineSprite({
  id: "optician", category: "characters",
  title: { de: "Optiker", en: "Optician" },
  description: {
    de: "Eine Optikerin oder ein Optiker in einem hellen Kittel bis zur Hüfte oder in einer Weste über dem Hemd, mit einer Brille auf der Nase (rund, eckig, Halbrand oder ohne) und einem Stift in der Brusttasche, mit kurzem Haar oder einem Dutt. Bei der Arbeit poliert die Figur ein Brillenglas mit einem Ledertuch und hält es dann ins Licht, wo es aufblitzt. Statur, Kleidung, Frisur, Brille, dazu Haut-, Haar-, Hemd-, Kleidungs-, Hosen- und Fassungsfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An optician in a pale smock to the hips or in a waistcoat over a shirt, with spectacles on the nose (round, square, half-rim or none) and a pen in the breast pocket, with short hair or a bun. At work they polish a lens with a chamois cloth, then hold it up to the light, where it glints. Build, clothing, hair style, spectacles, plus skin, hair, shirt, clothing, trouser and frame colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    garment: { type: "choice", options: ["smock", "waistcoat"], default: "smock", label: { de: "Kleidung", en: "Clothing" },
      labels: { smock: { de: "Kittel", en: "smock" }, waistcoat: { de: "Weste", en: "waistcoat" } },
      describe: { de: "Ein heller Kittel mit Ärmeln bis zur Hüfte, seitlich geknöpft, oder eine Weste mit Knöpfen über dem Hemd (die Hemdärmel bleiben sichtbar).", en: "A pale smock with sleeves to the hips, buttoned at the side, or a buttoned waistcoat over the shirt (the shirt sleeves stay visible)." } },
    hair: { type: "choice", options: ["short", "bun"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurzes Haar oder langes Haar, oben am Hinterkopf zu einem Dutt gesteckt.", en: "Short hair, or long hair pinned up in a bun at the back of the head." } },
    spectacles: { type: "choice", options: ["round", "square", "half-rim", "none"], default: "round", label: { de: "Brille", en: "Spectacles" },
      labels: { round: { de: "rund", en: "round" }, square: { de: "eckig", en: "square" }, "half-rim": { de: "Halbrand", en: "half-rim" }, none: { de: "keine", en: "none" } },
      describe: { de: "Die Brille auf der Nase: runde oder eckige Fassung um jedes Auge, nur ein Rand über den Augen (Halbrand) oder keine Brille.", en: "The spectacles on the nose: a round or square frame around each eye, only a rim above the eyes (half-rim) or none." } },
    skin: { type: "color", default: "#c89070", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a26", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe des Haars: schwarz, braun, rot, blond oder grau.", en: "Colour of the hair: black, brown, red, blond or grey." } },
    shirt: { type: "color", default: "#8aa0b8", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds (Kragen und, zur Weste, die Ärmel): #8aa0b8 Hellblau, #e4dccc Naturweiß, #b8c0a0 Salbei.", en: "Colour of the shirt (collar and, with the waistcoat, the sleeves): #8aa0b8 light blue, #e4dccc off-white, #b8c0a0 sage." } },
    clothing: { type: "color", default: "#dcdcd6", label: { de: "Kittel oder Weste", en: "Smock or waistcoat" },
      describe: { de: "Farbe des Kittels oder der Weste: #dcdcd6 Weiß, #7a9aa8 Blaugrau, #3a3440 Dunkelgrau, #6a4a34 Braun.", en: "Colour of the smock or waistcoat: #dcdcd6 white, #7a9aa8 blue grey, #3a3440 dark grey, #6a4a34 brown." } },
    trousers: { type: "color", default: "#34384a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #34384a Dunkelblau, #4a4038 Braun, #3a3a3a Anthrazit.", en: "Colour of the trousers, the shoes are darker: #34384a dark blue, #4a4038 brown, #3a3a3a charcoal." } },
    frameColour: { type: "color", default: "#2a2220", label: { de: "Fassung", en: "Frame" },
      describe: { de: "Farbe der Brillenfassung: #2a2220 Schwarz, #7a4a2a Horn, #b8943a Gold.", en: "Colour of the spectacle frame: #2a2220 black, #7a4a2a horn, #b8943a gold." } },
  },
  presets: {
    "eye-clinic": { label: { de: "Augenpraxis", en: "Eye clinic" }, values: { hair: "bun", spectacles: "square", hairColour: "#1e1a1a", skin: "#8a5a3e" } },
    "old-shop": { label: { de: "Alter Laden", en: "Old shop" }, values: { build: "stout", garment: "waistcoat", spectacles: "half-rim", clothing: "#6a4a34", shirt: "#e4dccc", hairColour: "#a8a8a8", frameColour: "#b8943a", trousers: "#4a4038" } },
    "boutique": { label: { de: "Brillenladen", en: "Eyewear boutique" }, values: { garment: "waistcoat", hair: "bun", clothing: "#3a3440", shirt: "#b8c0a0", frameColour: "#7a4a2a", trousers: "#3a3a3a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), tuch = ramp(p.clothing), h0 = ramp(p.trousers);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, RAND = hex(p.frameColour), k = p.build === "stout" ? 1 : 0, kittel = p.garment === "smock";
    // Sleeves are the smock itself, the shirt with a waistcoat
    const aermel = kittel ? tuch : hemd;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm from the shoulder at x, y: the sleeve and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 7, aermel); b.rect(x, y + 7, 2, 2, haut.base); };
    // The lens whose upper left pixel is at x, y; when it glints, a white spark and a ray beside it
    const linse = (b: Pixels, x: number, y: number, blitz: boolean) => {
      b.rect(x, y, 2, 2, LINSE);
      if (blitz) { b.set(x, y, GLANZ); b.set(x + 2, y - 1, GLANZ); }
    };
    // Spectacles from the front round the eye at x, y: light glass beside and under the eye in a frame
    const brille = (b: Pixels, x: number, y: number) => {
      if (p.spectacles === "none") return;
      b.rect(x - 1, y, 3, 2, LINSE); b.set(x, y, AUGE);
      if (p.spectacles === "half-rim") { b.rect(x - 2, y - 1, 5, 1, RAND); return; }
      b.rect(x - 1, y - 1, 3, 1, RAND); b.rect(x - 1, y + 2, 3, 1, RAND);
      if (p.spectacles === "round") { b.set(x - 2, y, RAND); b.set(x + 2, y, RAND); }
      else { b.rect(x - 2, y, 1, 2, RAND); b.rect(x + 2, y, 1, 2, RAND); }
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
    // The body from the shoulders down: the smock to the hips, or the waistcoat over the shirt
    const koerper = (b: Pixels, x: number, w: number, y: number, vorne: boolean) => {
      const m = x + Math.floor(w / 2) - 1;
      if (kittel) {
        b.part(x, 16 + y, w, 11, tuch);
        // The shirt at the neck; the smock buttons down one side
        if (vorne) { b.rect(m, 16 + y, 2, 1, hemd.base); for (const yy of [18, 21, 24]) b.set(m + 2, yy + y, tuch.dark); }
      } else {
        b.part(x, 16 + y, w, 10, hemd);
        b.part(x, 16 + y, w, 9, tuch);
        if (vorne) {
          // The open V shows the shirt; buttons down the front
          b.rect(m, 16 + y, 2, 2, hemd.base); b.set(m, 18 + y, hemd.base);
          for (const yy of [20, 22]) b.set(m + 1, yy + y, AUGE);
        }
      }
      // The breast pocket with a pen clipped in it
      if (vorne) { b.rect(x + 1, 19 + y, 2, 2, tuch.dark); b.set(x + 2, 18 + y, AUGE); }
    };

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      // Work: polishing, the far arm reaches the hands at chest height
      if (arbeit && f < 2) linie(b, 11, 18, 16, 21, aermel.dark);
      koerper(b, 9 - k, 6 + 2 * k, hub, false);
      b.rect(13 + k, 16 + hub, 1, 1, hemd.base);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(16, 14 + hub, 1, 1, haut.dark);
      kopf(b, 9, 9, hub, false, true);
      // The spectacles from the side: the temple back to the ear, the glass in front of the eye under the rim
      if (p.spectacles !== "none") {
        linie(b, 12, 10 + hub, 16, 10 + hub, RAND);
        b.rect(16, 11 + hub, 1, 2, LINSE);
        if (p.spectacles !== "half-rim") b.rect(p.spectacles === "square" ? 15 : 16, 13 + hub, p.spectacles === "square" ? 2 : 1, 1, RAND);
      }
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      if (f < 2) {
        // Both hands in front of the chest rub the lens in the cloth
        linie(b, 12, 17, 16, 20, aermel.base); linie(b, 12, 18, 16, 21, aermel.base);
        linse(b, 18, 19, false);
        b.part(17, 20, 2, 2, haut);
        b.rect(17 + f, 18, 2, 2, LEDER); b.set(19 + f, 20, LEDER);
      } else {
        // The near arm holds the lens up to the light at eye level; the cloth stays in the far hand behind the body
        linie(b, 12, 17, 18, 13, aermel.base); linie(b, 12, 18, 18, 14, aermel.base);
        linse(b, 19, 10, f === 3);
        b.part(19, 12, 2, 2, haut);
      }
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
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        brille(b, 9, 11 + hub); brille(b, 14, 11 + hub);
      }
      kopf(b, 7, 10, hub, hinten, false);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // Upper arms hang at the sides, the forearms bend in; from behind the hands are hidden
      b.part(5 - k, 16 + hub, 2, 5, aermel);
      if (f < 2) b.part(17 + k, 16 + hub, 2, 5, aermel);
      if (hinten) {
        linie(b, 6 - k, 21, 8 - k, 22, aermel.base);
        if (f < 2) linie(b, 17 + k, 21, 15 + k, 22, aermel.base);
        else {
          // The right arm holds the lens up beside the head
          b.rect(17 + k, 12, 2, 8, aermel.base);
          linse(b, 17 + k, 9, f === 3);
        }
        return b;
      }
      if (f < 2) {
        // Both hands meet in front of the chest and rub the lens in the cloth
        linie(b, 6 - k, 21, 9, 22, aermel.dark); linie(b, 17 + k, 21, 14, 22, aermel.dark);
        linse(b, 11, 20, false);
        b.part(9, 22, 2, 2, haut); b.part(13, 22, 2, 2, haut);
        b.rect(10 + f, 21, 3, 2, LEDER);
      } else {
        // The cloth hangs from the left hand, the right hand holds the lens up to the light beside the face
        linie(b, 6 - k, 21, 7 - k, 23, aermel.dark);
        b.rect(6 - k, 24, 2, 3, LEDER);
        b.part(18 + k, 13, 2, 7, aermel);
        b.part(18 + k, 11, 2, 2, haut);
        linse(b, 18 + k, 9, f === 3);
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
