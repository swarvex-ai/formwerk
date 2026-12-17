import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const GEHAEUSE = hex("#b8803c"), CHROM = hex("#b8bcc4"), TUCH = hex("#a8cce4");

export const tattooist = defineSprite({
  id: "tattooist", category: "characters",
  title: { de: "Tätowierer", en: "Tattooist" },
  description: {
    de: "Eine Tätowiererin oder ein Tätowierer in einem Trägershirt oder einem T-Shirt, mit tätowierten Armen, kurzem Haar, einem Irokesen oder einem Dutt und schwarzen, blauen oder keinen Handschuhen. Bei der Arbeit hält die Figur die Tätowiermaschine vor der Brust, die Nadel zuckt auf und ab, dann wischt sie mit einem blauen Papiertuch darunter. Statur, Oberteil, Frisur, Handschuhe, dazu Haut-, Haar-, Oberteil-, Hosen- und Tintenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A tattooist in a tank top or a T-shirt, with tattooed arms, short hair, a mohawk or a bun, and black, blue or no gloves. At work they hold the tattoo machine in front of the chest while the needle jabs up and down, then wipe beneath it with a blue paper towel. Build, top, hair style, gloves, plus skin, hair, top, trouser and ink colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    top: { type: "choice", options: ["tank", "tee"], default: "tank", label: { de: "Oberteil", en: "Top" },
      labels: { tank: { de: "Trägershirt", en: "tank top" }, tee: { de: "T-Shirt", en: "T-shirt" } },
      describe: { de: "Ein Trägershirt, das die ganzen Arme zeigt, oder ein T-Shirt mit kurzen Ärmeln über den Schultern.", en: "A tank top that shows the whole arms, or a T-shirt with short sleeves over the shoulders." } },
    hair: { type: "choice", options: ["short", "mohawk", "bun"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, mohawk: { de: "Irokese", en: "mohawk" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurzes Haar, ein hoher Haarkamm in der Mitte über rasierten Seiten (Irokese) oder langes Haar, oben zu einem Dutt gesteckt.", en: "Short hair, a tall crest down the middle over shaved sides (mohawk), or long hair pinned up in a bun." } },
    gloves: { type: "choice", options: ["black", "blue", "none"], default: "black", label: { de: "Handschuhe", en: "Gloves" },
      labels: { black: { de: "schwarz", en: "black" }, blue: { de: "blau", en: "blue" }, none: { de: "keine", en: "none" } },
      describe: { de: "Dünne Einmalhandschuhe in Schwarz oder Blau, wie im Studio üblich, oder bloße Hände.", en: "Thin disposable gloves in black or blue, as usual in a studio, or bare hands." } },
    skin: { type: "color", default: "#d8a080", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Armen, von hell bis dunkel.", en: "Skin colour of face and arms, from light to dark." } },
    hairColour: { type: "color", default: "#2a2224", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe des Haars: #2a2224 Schwarz, #6a3a24 Braun, #c8342c gefärbtes Rot, #3a8ab0 gefärbtes Blau.", en: "Colour of the hair: #2a2224 black, #6a3a24 brown, #c8342c dyed red, #3a8ab0 dyed blue." } },
    shirt: { type: "color", default: "#8a2a2a", label: { de: "Oberteil", en: "Top" },
      describe: { de: "Farbe des Oberteils: #2e2e34 Schwarz, #e0dcd4 Weiß, #8a2a2a Weinrot, #4a5a3a Oliv.", en: "Colour of the top: #2e2e34 black, #e0dcd4 white, #8a2a2a wine red, #4a5a3a olive." } },
    trousers: { type: "color", default: "#3a4458", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a4458 Jeansblau, #2a2a2a Schwarz, #5a4a3a Braun.", en: "Colour of the trousers, the shoes are darker: #3a4458 denim blue, #2a2a2a black, #5a4a3a brown." } },
    ink: { type: "color", default: "#2a3a5c", label: { de: "Tinte", en: "Ink" },
      describe: { de: "Farbe der Tätowierungen auf den Armen: #2a3a5c Blauschwarz, #1e1e1e Schwarz, #8a2a2a Rot, #2a5a3a Grün.", en: "Colour of the tattoos on the arms: #2a3a5c blue black, #1e1e1e black, #8a2a2a red, #2a5a3a green." } },
  },
  presets: {
    "old-school": { label: { de: "Alte Schule", en: "Old school" }, values: { build: "stout", top: "tee", shirt: "#e0dcd4", ink: "#1e1e1e", hairColour: "#6a3a24" } },
    "punk": { label: { de: "Punk", en: "Punk" }, values: { hair: "mohawk", hairColour: "#c8342c", ink: "#8a2a2a", trousers: "#2a2a2a" } },
    "fine-line": { label: { de: "Feine Linie", en: "Fine line" }, values: { top: "tee", hair: "bun", gloves: "blue", shirt: "#4a5a3a", skin: "#8a5a3e", hairColour: "#3a2a24", ink: "#2a5a3a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), h0 = ramp(p.trousers);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, TINTE = hex(p.ink), k = p.build === "stout" ? 1 : 0, tee = p.top === "tee";
    const hand = p.gloves === "black" ? hex("#26262c") : p.gloves === "blue" ? hex("#4a78c0") : haut.base;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // An upper arm from the shoulder at x, y, h rows long: the sleeve of a tee, then skin with tattoos
    const oberarm = (b: Pixels, x: number, y: number, h: number) => {
      b.part(x, y, 2, h, haut);
      const s = tee ? 2 : 0;
      if (tee) b.part(x, y, 2, 2, hemd);
      for (let r = s; r < h; r++) {
        const m = (r - s) % 4;
        if (m === 0 || m === 1) b.set(x + (m === 0 ? 0 : 1), y + r, TINTE);
        if (m === 3) b.rect(x, y + r, 2, 1, TINTE);
      }
    };
    // A hanging arm with its hand
    const arm = (b: Pixels, x: number, y: number) => { oberarm(b, x, y, 7); b.rect(x, y + 7, 2, 2, hand); };
    // The machine in the hand at x, y: the brass coil frame on top, the chrome grip down to the needle tip
    const maschine = (b: Pixels, x: number, y: number, stich: boolean) => {
      b.rect(x - 1, y - 2, 3, 2, GEHAEUSE);
      b.part(x, y, 2, 2, { deep: hand, dark: hand, base: hand, light: hand });
      b.set(x + 1, y + 2, CHROM);
      if (stich) b.set(x + 1, y + 3, CHROM);
    };
    const kopf = (b: Pixels, x: number, w: number, y: number, hinten: boolean, seite: boolean) => {
      const m = x + Math.floor(w / 2) - 1;
      if (p.hair === "mohawk") {
        // Shaved sides: a darker skin tone where the hair was, the crest down the middle
        b.rect(x + 1, 6 + y, w - 2, 1, haut.dark);
        if (seite) {
          // From the side the crest runs front to back with spikes along its top
          b.rect(x + 1, 4 + y, w - 3, 2, haar.base);
          for (let i = 0; i < w - 3; i += 2) b.set(x + 2 + i, 3 + y, haar.light);
        }
        else { b.rect(m, 2 + y, 2, 5, haar.base); b.set(m, 2 + y, haar.light); }
        if (hinten) b.rect(m, 7 + y, 2, 4, haar.base);
        return;
      }
      b.part(x, 5 + y, w, 3, { ...haar, light: haar.base }, true);
      if (p.hair === "bun") {
        if (seite) { b.rect(x - 2, 7 + y, 2, 3, haar.base); b.set(x - 2, 9 + y, haar.dark); }
        else b.rect(m - 1, 3 + y, 4, 2, haar.base);
      }
      if (hinten) b.rect(x, 8 + y, w, p.hair === "bun" ? 5 : 4, haar.base);
    };
    // The body from the shoulders down; the tank top leaves the shoulders bare
    const koerper = (b: Pixels, x: number, w: number, y: number, vorne: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (!tee) { b.set(x, 16 + y, haut.base); b.set(x + w - 1, 16 + y, haut.base); }
      if (vorne) b.rect(x + Math.floor(w / 2) - 1, 16 + y, 2, 1, haut.base);
    };

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      // Wiping: the far arm brings the paper towel under the machine
      if (arbeit && f >= 2) { linie(b, 11, 18, 16, 22, haut.dark); b.rect(15 + f - 2, 23, 3, 2, TUCH); }
      koerper(b, 9 - k, 6 + 2 * k, hub, false);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(16, 14 + hub, 1, 1, haut.dark);
      kopf(b, 9, 9, hub, false, true);
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      // The near arm holds the machine forward at chest height, the needle pointing down
      oberarm(b, 11, 16, 4);
      linie(b, 12, 20, 16, 20, haut.base); linie(b, 12, 19, 16, 19, haut.base);
      b.set(14, 19, TINTE);
      maschine(b, 17, 19 - (f >= 2 ? 1 : 0), f === 1);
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
      }
      kopf(b, 7, 10, hub, hinten, false);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // Upper arms at the sides, the forearms bend in to the chest
      oberarm(b, 5 - k, 16, 5); oberarm(b, 17 + k, 16, 5);
      const w = f >= 2 ? f - 2 : 0;
      if (hinten) {
        linie(b, 6 - k, 21, 8 - k, 22, haut.base);
        linie(b, 17 + k, 21, 15 + k - w, 22, haut.base);
        return b;
      }
      // The right hand holds the machine over the skin, the needle jabs in frame 2
      linie(b, 6 - k, 21, 8, 22, haut.dark);
      maschine(b, 8, 22 - (f >= 2 ? 1 : 0), f === 1);
      if (f < 2) {
        // The other hand stretches the skin beside the needle
        linie(b, 17 + k, 21, 15, 23, haut.dark);
        b.part(13, 23, 2, 2, { deep: hand, dark: hand, base: hand, light: hand });
      } else {
        // Wiping: the paper towel in the other hand rubs under the machine, one pixel to the side and back
        linie(b, 17 + k, 21, 15 - w, 24, haut.dark);
        b.rect(11 - w, 24, 4, 2, TUCH);
        b.rect(13 - w, 24, 2, 1, hand);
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
