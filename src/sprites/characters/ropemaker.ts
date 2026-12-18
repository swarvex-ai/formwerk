import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;

export const ropemaker = defineSprite({
  id: "ropemaker", category: "characters",
  title: { de: "Seiler", en: "Ropemaker" },
  description: {
    de: "Eine Seilerin oder ein Seiler mit hochgekrempelten Ärmeln, einer Weste, einer kurzen Schürze oder nur im Hemd, mit kurzem Haar, einer Schiebermütze oder einer Glatze und mit Schnurrbart, kurzem Bart oder glatt rasiert. Bei der Arbeit steht die Figur neben einer Seilrolle auf dem Boden, zieht das Seil Hand über Hand heraus und legt es als Bund über die andere Hand. Statur, Kleidung, Frisur, Bart, dazu Haut-, Haar-, Hemd-, Westen-, Hosen- und Seilfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A ropemaker with rolled-up sleeves, a waistcoat, a short apron or the shirt alone, with short hair, a flat cap or a bald head, and a moustache, a short beard or clean-shaven. At work they stand beside a coil of rope on the floor, pull the rope out hand over hand and lay it as a hank over the other hand. Build, clothes, hair, beard, plus skin, hair, shirt, waistcoat, trouser and rope colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    clothes: { type: "choice", options: ["waistcoat", "apron", "none"], default: "waistcoat", label: { de: "Kleidung", en: "Clothes" },
      labels: { waistcoat: { de: "Weste", en: "waistcoat" }, apron: { de: "kurze Schürze", en: "short apron" }, none: { de: "nur Hemd", en: "shirt only" } },
      describe: { de: "Eine Weste über dem Hemd bis zur Hüfte, eine kurze Schürze vom Gürtel bis zu den Knien oder nur das Hemd.", en: "A waistcoat over the shirt down to the hips, a short apron from the belt to the knees, or the shirt alone." } },
    hair: { type: "choice", options: ["short", "cap", "bald"], default: "cap", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, cap: { de: "Schiebermütze", en: "flat cap" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, eine flache Schiebermütze mit Schirm in der Westenfarbe über kurzem Haar oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, a flat cap with a peak in the waistcoat colour over short hair, or a bald head with a fringe of hair above the ears." } },
    beard: { type: "choice", options: ["none", "moustache", "short"], default: "short", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Glatt rasiert, ein Schnurrbart über dem Mund oder ein kurzer Bart ums Kinn, in der Haarfarbe.", en: "Clean-shaven, a moustache over the mouth or a short beard round the chin, in the hair colour." } },
    skin: { type: "color", default: "#d8a07c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Unterarmen, von hell bis dunkel.", en: "Skin colour of face and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a30", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: #6a4a30 Braun, #2a2224 Schwarz, #c8a060 Blond, #a8a49c Grau.", en: "Colour of hair and beard: #6a4a30 brown, #2a2224 black, #c8a060 blond, #a8a49c grey." } },
    shirt: { type: "color", default: "#8aa0b8", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #8aa0b8 Hellblau, #e0dcd0 Weiß, #a05a48 Ziegelrot.", en: "Colour of the shirt with rolled-up sleeves: #8aa0b8 light blue, #e0dcd0 white, #a05a48 brick red." } },
    waistcoat: { type: "color", default: "#4a4a3a", label: { de: "Westenfarbe", en: "Waistcoat colour" },
      describe: { de: "Farbe von Weste, Schürze und Mütze: #4a4a3a Olivgrau, #5a3a2a Braun, #6a4a30 Leder.", en: "Colour of the waistcoat, apron and cap: #4a4a3a olive grey, #5a3a2a brown, #6a4a30 leather." } },
    trousers: { type: "color", default: "#5a4a3a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #5a4a3a Braun, #3a3a40 Anthrazit, #3a4458 Dunkelblau.", en: "Colour of the trousers; the shoes are darker: #5a4a3a brown, #3a3a40 charcoal, #3a4458 dark blue." } },
    rope: { type: "color", default: "#c0a06a", label: { de: "Seil", en: "Rope" },
      describe: { de: "Farbe von Seilrolle und Bund: #c0a06a Hanf, #a08a5a Manila, #8a6a44 geteert.", en: "Colour of the coil and the hank: #c0a06a hemp, #a08a5a manila, #8a6a44 tarred." } },
  },
  presets: {
    "master-ropemaker": { label: { de: "Seilermeister", en: "Master ropemaker" }, values: { build: "stout", hair: "bald", hairColour: "#a8a49c", shirt: "#e0dcd0", waistcoat: "#5a3a2a" } },
    "rigger": { label: { de: "Takler", en: "Rigger" }, values: { clothes: "apron", beard: "none", skin: "#8a5a3e", hairColour: "#2a2224", shirt: "#e0dcd0", waistcoat: "#6a4a30", trousers: "#3a3a40", rope: "#8a6a44" } },
    "apprentice": { label: { de: "Lehrling", en: "Apprentice" }, values: { clothes: "none", hair: "short", beard: "none", hairColour: "#c8a060", shirt: "#a05a48", trousers: "#3a4458" } },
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
    const weste = ramp(p.waistcoat), seil = ramp(p.rope);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A rope 2 px thick: the light side and the dark side, so it shows over the shirt
    const tau = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => {
      linie(b, x0 + 1, y0, x1 + 1, y1, seil.dark); linie(b, x0, y0, x1, y1, seil.light);
    };
    // A hanging arm: the rolled-up sleeve, the bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 4, hemd); b.rect(x, y + 3, 2, 1, hemd.dark); b.part(x, y + 4, 2, 5, haut); };
    // The coil on the floor, 7 wide from x, seen from a little above: the ring of the top turn (rows 25 to 27)
    // round the dark hole, below it the side of the coil, two turns with a dark groove between them
    const rolle = (b: Pixels, x: number) => {
      b.rect(x + 1, 25, 5, 1, seil.base);
      b.rect(x, 26, 7, 1, seil.light); b.rect(x + 2, 26, 3, 1, AUGE);
      b.rect(x, 27, 7, 1, seil.base); b.rect(x + 1, 27, 5, 1, seil.light);
      b.rect(x, 28, 7, 3, seil.base); b.rect(x + 1, 29, 5, 1, seil.dark);
      b.set(x, 30, seil.dark); b.set(x + 6, 30, seil.dark);
    };
    // The hank over a hand at x, y: a loop of rope 4 wide and 7 long hanging down, dark between the turns
    const bund = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 4, 7, seil.light); b.rect(x + 1, y + 1, 2, 5, seil.dark);
      b.set(x, y + 6, seil.base); b.set(x + 3, y + 6, seil.base);
    };
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.beard !== "none" && !hinten) {
        if (p.beard === "moustache") {
          if (seite) b.rect(14, 13 + y, 3, 1, haar.base);
          else b.rect(x + 3, 13 + y, w - 6, 1, haar.base);
        } else if (seite) { b.rect(12, 12 + y, 6, 3, haar.base); b.rect(12, 10 + y, 1, 2, haar.base); b.rect(15, 13 + y, 2, 1, haut.dark); }
        else {
          b.rect(x + 1, 13 + y, w - 2, 2, haar.base); b.rect(x + 4, 14 + y, 2, 1, haut.dark);
          b.rect(x, 10 + y, 1, 4, haar.base); b.rect(x + w - 1, 10 + y, 1, 4, haar.base);
        }
      }
      if (p.hair === "bald") {
        // A fringe of hair above the ears and round the back; the crown stays bare
        if (hinten) { b.rect(x, 9 + y, w, 4, haar.base); return; }
        if (seite) { b.rect(x, 8 + y, 3, 4, haar.base); return; }
        b.rect(x, 8 + y, 1, 3, haar.base); b.rect(x + w - 1, 8 + y, 1, 3, haar.base);
        return;
      }
      if (hinten) b.rect(x, 7 + y, w, 5, haar.base);
      else if (seite) b.part(x, 8 + y, 2, 3, haar);
      if (p.hair === "short") { b.part(x, 4 + y, w, 3, haar, true); b.rect(x + 2, 4 + y, w - 4, 1, haar.light); return; }
      // The flat cap: a low crown over the hair and a dark peak, forward from the side and over the brow from the front
      b.part(x, 3 + y, w, 4, weste, true); b.rect(x + 2, 3 + y, w - 4, 1, weste.light);
      if (seite) b.rect(x + w - 2, 6 + y, 3, 1, weste.dark);
      else if (!hinten) b.rect(x, 7 + y, w, 1, weste.dark);
    };
    // The torso with the waistcoat or the short apron
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.clothes === "waistcoat") {
        if (hinten) { b.part(x, 16 + y, w, 8, weste); return; }
        if (vorn) {
          // Two front panels open over the shirt in the middle, buttons down the left edge, points at the bottom
          const m = x + Math.floor(w / 2);
          b.part(x, 16 + y, m - x - 1, 8, weste); b.part(m + 1, 16 + y, x + w - m - 1, 8, weste);
          b.set(m - 1, 24 + y, weste.dark); b.set(m + 1, 24 + y, weste.dark);
          for (const r of [18, 20, 22]) b.set(m - 2, r + y, weste.light);
          return;
        }
        b.part(x, 16 + y, w - 1, 8, weste); b.set(x + w - 1, 24 + y, weste.dark);
        return;
      }
      if (p.clothes === "none") return;
      if (hinten) { b.rect(x, 21 + y, w, 1, weste.dark); b.rect(x + Math.floor(w / 2) - 1, 22 + y, 1, 2, weste.dark); return; }
      // A short apron from the belt to the knees
      if (vorn) b.part(x + 1, 21 + y, w - 2, 7, weste);
      else b.part(x + w - 2, 21 + y, 3, 7, weste);
      b.rect(x, 21 + y, w, 1, weste.dark);
    };
    // Where the pulling hand is in each work frame: low at the coil, halfway up, up at the hank, and laying the turn on
    const zug = [[0, 0], [-1, -3], [-3, -6], [-5, -5]];

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 6 + 2 * k, hub, false, false);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      // The coil in front of the feet, the hank hangs from the far hand in front of the chest,
      // the near hand pulls the rope up out of the coil to it
      rolle(b, 16);
      bund(b, 15, 17); b.rect(16, 16, 2, 1, haut.base);
      b.part(11, 16, 2, 4, hemd);
      const [dx, dy] = zug[f], hx = 20 + dx, hy = 22 + dy;
      tau(b, 19, 25, hx, hy + 1); tau(b, hx, hy, 17, 17);
      linie(b, 12, 20, hx, hy, haut.base); b.set(hx, hy, haut.dark);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !hinten, hinten);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      kopf(b, 7, 10, hub, false, hinten);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      b.part(5 - k, 16, 2, 4, hemd); b.part(17 + k, 16, 2, 4, hemd);
      const [dx, dy] = zug[f];
      if (hinten) {
        // From behind the coil stands on the left, the rope runs up out of it into the left hand and on in front of the body
        rolle(b, 1);
        const hx = 4 - dx, hy = 22 + dy;
        linie(b, 17 + k, 20, 15, 18, haut.base);
        tau(b, 4, 25, hx, hy + 1); tau(b, hx, hy, 6 - k, 18);
        linie(b, 6 - k, 20, hx, hy, haut.base); b.set(hx, hy, haut.dark);
        return b;
      }
      // From the front the coil stands on the right; the hank hangs from the left hand in front of the body,
      // the right hand pulls the rope up out of the coil to it
      rolle(b, 16);
      linie(b, 6 - k, 20, 9, 17, haut.base); bund(b, 8, 17); b.rect(9, 16, 2, 1, haut.base);
      const hx = 20 + dx * 2, hy = 22 + dy;
      tau(b, 19, 25, hx, hy + 1); tau(b, hx, hy, 11, 17);
      linie(b, 17 + k, 20, hx, hy, haut.base); b.set(hx, hy, haut.dark);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
