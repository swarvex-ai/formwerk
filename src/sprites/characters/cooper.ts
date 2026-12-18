import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;

export const cooper = defineSprite({
  id: "cooper", category: "characters",
  title: { de: "Böttcher", en: "Cooper" },
  description: {
    de: "Eine Böttcherin oder ein Böttcher mit hochgekrempelten Ärmeln, einer Lederschürze, einer Weste oder nur im Hemd, mit kurzem Haar, einer Schiebermütze oder einer Glatze und mit Schnurrbart, kurzem Bart oder glatt rasiert. Bei der Arbeit steht die Figur neben einem Fass, hält mit einer Hand den Reifentreiber auf den obersten Reifen und schlägt ihn mit dem Hammer in der anderen Hand fest. Statur, Kleidung, Frisur, Bart, dazu Haut-, Haar-, Hemd-, Schürzen-, Hosen- und Holzfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A cooper with rolled-up sleeves, a leather apron, a waistcoat or the shirt alone, with short hair, a flat cap or a bald head, and a moustache, a short beard or clean-shaven. At work they stand beside a barrel, hold the hoop driver on the top hoop with one hand and drive it down with the hammer in the other. Build, clothes, hair, beard, plus skin, hair, shirt, apron, trouser and wood colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    clothes: { type: "choice", options: ["apron", "waistcoat", "none"], default: "apron", label: { de: "Kleidung", en: "Clothes" },
      labels: { apron: { de: "Lederschürze", en: "leather apron" }, waistcoat: { de: "Weste", en: "waistcoat" }, none: { de: "nur Hemd", en: "shirt only" } },
      describe: { de: "Eine Lederschürze von der Brust bis zu den Knien, eine Weste über dem Hemd bis zur Hüfte oder nur das Hemd.", en: "A leather apron from the chest to the knees, a waistcoat over the shirt down to the hips, or the shirt alone." } },
    hair: { type: "choice", options: ["short", "cap", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, cap: { de: "Schiebermütze", en: "flat cap" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, eine flache Schiebermütze mit Schirm in der Schürzenfarbe über kurzem Haar oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, a flat cap with a peak in the apron colour over short hair, or a bald head with a fringe of hair above the ears." } },
    beard: { type: "choice", options: ["none", "moustache", "short"], default: "moustache", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Glatt rasiert, ein Schnurrbart über dem Mund oder ein kurzer Bart ums Kinn, in der Haarfarbe.", en: "Clean-shaven, a moustache over the mouth or a short beard round the chin, in the hair colour." } },
    skin: { type: "color", default: "#d8a07c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Unterarmen, von hell bis dunkel.", en: "Skin colour of face and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: #3a2a22 Dunkelbraun, #2a2224 Schwarz, #c8a060 Blond, #a8a49c Grau.", en: "Colour of hair and beard: #3a2a22 dark brown, #2a2224 black, #c8a060 blond, #a8a49c grey." } },
    shirt: { type: "color", default: "#e0dcd0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #e0dcd0 Weiß, #8aa0b8 Hellblau, #6a7a5a Graugrün.", en: "Colour of the shirt with rolled-up sleeves: #e0dcd0 white, #8aa0b8 light blue, #6a7a5a grey green." } },
    apron: { type: "color", default: "#7a5236", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe von Schürze, Weste und Mütze: #7a5236 Leder, #4a4a3a Olivgrau, #3a3a40 Anthrazit.", en: "Colour of the apron, waistcoat and cap: #7a5236 leather, #4a4a3a olive grey, #3a3a40 charcoal." } },
    trousers: { type: "color", default: "#4a4a52", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #4a4a52 Grau, #5a4a3a Braun, #3a4458 Dunkelblau.", en: "Colour of the trousers; the shoes are darker: #4a4a52 grey, #5a4a3a brown, #3a4458 dark blue." } },
    wood: { type: "color", default: "#a8743e", label: { de: "Holz", en: "Wood" },
      describe: { de: "Holzfarbe des Fasses und des Hammerstiels: #a8743e Eiche, #c89a62 helle Eiche, #6a4a2e dunkle Eiche.", en: "Wood colour of the barrel and the hammer shaft: #a8743e oak, #c89a62 light oak, #6a4a2e dark oak." } },
  },
  presets: {
    "master-cooper": { label: { de: "Böttchermeister", en: "Master cooper" }, values: { hair: "bald", beard: "short", hairColour: "#a8a49c" } },
    "cellar-cooper": { label: { de: "Kellerböttcher", en: "Cellar cooper" }, values: { build: "slim", clothes: "waistcoat", hair: "cap", beard: "none", skin: "#8a5a3e", hairColour: "#2a2224", shirt: "#8aa0b8", apron: "#4a4a3a", trousers: "#5a4a3a", wood: "#6a4a2e" } },
    "apprentice": { label: { de: "Lehrling", en: "Apprentice" }, values: { build: "slim", clothes: "none", beard: "none", hairColour: "#c8a060", shirt: "#6a7a5a", trousers: "#3a4458", wood: "#c89a62" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), h0 = ramp(p.trousers);
    const leder = ramp(p.apron), holz = ramp(p.wood), eisen = ramp("#5c5e66");
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm: the rolled-up sleeve, the bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 4, hemd); b.rect(x, y + 3, 2, 1, hemd.dark); b.part(x, y + 4, 2, 5, haut); };
    // The barrel beside the feet, 7 wide from x and 10 tall (rows 21 to 30): narrower at both ends, the light top
    // ring of the head, staves with dark joints and four iron hoops
    const fass = (b: Pixels, x: number) => {
      b.part(x + 1, 21, 5, 10, holz); b.part(x, 23, 7, 6, holz);
      b.rect(x + 1, 21, 5, 1, holz.light); b.rect(x + 2, 21, 3, 1, holz.dark);
      for (const r of [23, 25, 26, 28]) { b.set(x + 2, r, holz.dark); b.set(x + 4, r, holz.dark); }
      b.rect(x + 1, 22, 5, 1, eisen.base); b.rect(x, 24, 7, 1, eisen.base);
      b.rect(x, 27, 7, 1, eisen.base); b.rect(x + 1, 29, 5, 1, eisen.base);
    };
    // The hoop driver: a short iron bar standing on the top hoop at x, its top struck by the hammer
    const treiber = (b: Pixels, x: number) => { b.rect(x, 18, 1, 4, eisen.light); b.set(x, 18, eisen.base); };
    // The hammer: an upright iron head 2 wide and 3 tall at hx, hy (top-left), striking with its lower face,
    // and the wooden shaft from its middle to the hand at gx, gy (s = 1: the shaft leaves the head to the right)
    const hammer = (b: Pixels, gx: number, gy: number, hx: number, hy: number, s: number) => {
      linie(b, gx, gy, s > 0 ? hx + 2 : hx - 1, hy + 1, holz.dark);
      b.rect(hx, hy, 2, 3, eisen.base); b.rect(hx, hy, 1, 3, eisen.light);
      b.set(gx, gy, haut.dark);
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
      b.part(x, 3 + y, w, 4, leder, true); b.rect(x + 2, 3 + y, w - 4, 1, leder.light);
      if (seite) b.rect(x + w - 2, 6 + y, 3, 1, leder.dark);
      else if (!hinten) b.rect(x, 7 + y, w, 1, leder.dark);
    };
    // The torso with the leather apron or the waistcoat
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.clothes === "waistcoat") {
        if (hinten) { b.part(x, 16 + y, w, 8, leder); return; }
        if (vorn) {
          // Two front panels open over the shirt in the middle, buttons down the left edge, points at the bottom
          const m = x + Math.floor(w / 2);
          b.part(x, 16 + y, m - x - 1, 8, leder); b.part(m + 1, 16 + y, x + w - m - 1, 8, leder);
          b.set(m - 1, 24 + y, leder.dark); b.set(m + 1, 24 + y, leder.dark);
          for (const r of [18, 20, 22]) b.set(m - 2, r + y, leder.light);
          return;
        }
        b.part(x, 16 + y, w - 1, 8, leder); b.set(x + w - 1, 24 + y, leder.dark);
        return;
      }
      if (p.clothes === "none") return;
      // The leather apron: a bib on the chest with a strap round the neck, wide from the belt to the knees
      if (hinten) {
        b.rect(x, 21 + y, w, 1, leder.dark); b.rect(x + Math.floor(w / 2) - 1, 22 + y, 1, 2, leder.dark);
        b.rect(x + 2, 16 + y, 1, 5, leder.dark); b.rect(x + w - 3, 16 + y, 1, 5, leder.dark);
        return;
      }
      if (vorn) {
        b.part(x + 2, 17 + y, w - 4, 4, leder); b.part(x + 1, 21 + y, w - 2, 7, leder);
        b.set(x + 2, 16 + y, leder.dark); b.set(x + w - 3, 16 + y, leder.dark);
      } else {
        b.part(x + w - 2, 17 + y, 2, 4, leder); b.part(x + w - 2, 21 + y, 3, 7, leder);
      }
      b.rect(x, 21 + y, w, 1, leder.dark);
    };
    // The rows of the hammer head in each work frame: raised high, coming down, striking the driver, lifting again
    const hoch = [5, 9, 15, 11];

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
      // The barrel in front of the feet; the far hand holds the driver on the top hoop,
      // the near hand swings the hammer down onto it
      fass(b, 16);
      b.part(13 + k, 16, 2, 3, hemd); linie(b, 15 + k, 19, 18, 20, haut.base);
      treiber(b, 19);
      const hy = hoch[f], gx = [18, 18, 16, 17][f], gy = hy + [6, 4, 1, 3][f];
      b.part(11, 16, 2, 3, hemd);
      linie(b, 12, 19, gx, gy, haut.base);
      hammer(b, gx, gy, 19, hy, -1);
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
      const hy = hoch[f], gy = hy + [6, 4, 2, 3][f];
      if (hinten) {
        // From behind the barrel stands on the left; the driver stands on its top hoop, the hand that holds it
        // is hidden by the body, and the left hand swings the hammer up and down onto it
        fass(b, 1); treiber(b, 4);
        linie(b, 5 - k, 20, 1, gy, haut.base);
        hammer(b, 1, gy, 3, hy, -1);
        return b;
      }
      // From the front the barrel stands on the right; the right hand reaches across the body and holds the driver
      // on the top hoop, the left hand swings the hammer up and down onto it
      fass(b, 16); treiber(b, 19);
      linie(b, 6 - k, 20, 18, 20, haut.base);
      linie(b, 18 + k, 20, 22, gy, haut.base);
      hammer(b, 22, gy, 19, hy, 1);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
