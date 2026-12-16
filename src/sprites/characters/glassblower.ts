import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = ramp("#a0a6ae");

export const glassblower = defineSprite({
  id: "glassblower", category: "characters",
  title: { de: "Glasbläser", en: "Glassblower" },
  description: {
    de: "Eine Glasbläserin oder ein Glasbläser in einer Lederschürze von der Brust bis zu den Knien, mit hochgekrempelten Ärmeln und bloßen Unterarmen, mit einem Kopftuch, einer Schirmmütze oder ohne Kopfbedeckung; in der Hand eine lange Glasmacherpfeife aus Stahl. Bei der Arbeit wird in die Pfeife geblasen und sie dabei gedreht: am unteren Ende wächst ein glühender Glasposten. Statur, Kopfbedeckung, dazu Haut-, Haar-, Hemd-, Schürzen-, Hosen- und Glutfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A glassblower in a leather apron from the chest to the knees, with rolled-up sleeves and bare forearms, in a head scarf, a peaked cap or bare-headed; in the hand a long steel blowpipe. At work they blow into the pipe and turn it: a glowing gather of glass grows at its lower end. Build, headwear, plus skin, hair, shirt, apron, trouser and glow colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["scarf", "cap", "none"], default: "scarf", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { scarf: { de: "Kopftuch", en: "head scarf" }, cap: { de: "Schirmmütze", en: "peaked cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein eng gebundenes Kopftuch in der Hemdfarbe, eine Schirmmütze aus Leder wie die Schürze, oder nur das Haar.", en: "A tightly tied head scarf in the shirt colour, a peaked cap of leather like the apron, or bare hair." } },
    skin: { type: "color", default: "#e0b088", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a1e", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe des Haars: schwarz, braun, rot, blond oder grau.", en: "Colour of the hair: black, brown, red, blond or grey." } },
    shirt: { type: "color", default: "#5a7a9a", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #5a7a9a Taubenblau, #b0a690 Leinen, #8a3a30 Ziegelrot.", en: "Colour of the shirt with rolled-up sleeves: #5a7a9a dove blue, #b0a690 linen, #8a3a30 brick red." } },
    apron: { type: "color", default: "#8a5a34", label: { de: "Schürze", en: "Apron" },
      describe: { de: "Farbe der Lederschürze (und der Mütze): #8a5a34 Leder, #5a4030 dunkles Leder, #a08a60 helles Wildleder.", en: "Colour of the leather apron (and of the cap): #8a5a34 leather, #5a4030 dark leather, #a08a60 light suede." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a3a40 Anthrazit, #4a4038 Braun, #2a3448 Dunkelblau.", en: "Colour of the trousers, the shoes are darker: #3a3a40 charcoal, #4a4038 brown, #2a3448 dark blue." } },
    glow: { type: "color", default: "#f07a28", label: { de: "Glut", en: "Glow" },
      describe: { de: "Farbe des glühenden Glases an der Pfeife: #f07a28 Orange, #f0b040 Gelborange, #d8482a Dunkelrot (kühleres Glas).", en: "Colour of the glowing glass on the pipe: #f07a28 orange, #f0b040 yellow orange, #d8482a dark red (cooler glass)." } },
  },
  presets: {
    "studio-gaffer": { label: { de: "Glasstudio", en: "Studio gaffer" }, values: { headwear: "none", shirt: "#b0a690", apron: "#5a4030" } },
    "old-glassworks": { label: { de: "Alte Glashütte", en: "Old glassworks" }, values: { build: "stout", headwear: "cap", shirt: "#8a3a30", hairColour: "#a0a0a0", glow: "#f0b040" } },
    "night-shift": { label: { de: "Nachtschicht", en: "Night shift" }, values: { headwear: "scarf", shirt: "#3a4a3a", apron: "#a08a60", trousers: "#2a3448", glow: "#d8482a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), leder = ramp(p.apron), glut = ramp(p.glow), h0 = ramp(p.trousers);
    // Trousers without a light tone; shoes in its deep tone
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // An arm from the shoulder at x, y down: the sleeve, the rolled cuff above the elbow, the bare forearm and hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 3, hemd); b.rect(x, y + 3, 2, 1, hemd.light); b.part(x, y + 4, 2, 3, haut);
    };
    // The leather apron from the chest to the knees with a strap round the neck
    const schurz = (b: Pixels, x: number, y: number, w: number, h: number) => {
      b.part(x, y, w, h, leder);
      b.rect(x + 1, y + 4, w - 2, 1, leder.dark);
    };
    // The glowing gather centred at x, y with size n (2 to 4), a bright core turning with f
    const posten = (b: Pixels, x: number, y: number, n: number, f: number) => {
      b.part(x - Math.floor(n / 2), y - Math.floor(n / 2), n, n, glut, n > 3);
      b.set(x - (f % 2), y - (f >> 1 & 1), glut.light);
    };
    // Headwear and hair on a head whose left column is x and width w
    const kopf = (b: Pixels, x: number, w: number, y: number, hinten: boolean, seite: boolean) => {
      if (p.headwear === "scarf") {
        b.part(x, 4 + y, w, 4, hemd, true);
        b.rect(x, 7 + y, w, 1, hemd.dark);
        if (seite) b.rect(x - 1, 8 + y, 2, 2, hemd.dark);
        else if (hinten) b.rect(x + Math.floor(w / 2) - 1, 8 + y, 2, 2, hemd.dark);
      } else if (p.headwear === "cap") {
        b.part(x, 4 + y, w, 3, leder, true);
        if (seite) b.rect(x + w - 1, 7 + y, 3, 1, leder.dark);
        else if (!hinten) b.rect(x, 7 + y, w, 1, leder.dark);
        b.part(x, 7 + y, w, 1, haar);
      } else b.part(x, 5 + y, w, 3, { ...haar, light: haar.base }, true);
      if (hinten) b.rect(x, 8 + y, w, 4, haar.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      // Work: the pipe runs from the mouth forward and down to the gather; the far hand holds it high, the near hand low
      const oben = [19, 17 + (f === 1 ? 1 : 0)], unten = [21, 21 - (f === 3 ? 1 : 0)];
      if (arbeit) linie(b, 11, 17, oben[0] - 1, oben[1] + 1, hemd.dark);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, hemd);
      schurz(b, 12, 17 + hub, 3 + k, 9);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      // Blowing puffs the cheek
      if (arbeit && (f === 1 || f === 2)) b.rect(14, 13, 2, 1, haut.light);
      b.rect(16, 14 + hub, 1, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub, false, true);
      if (!arbeit) {
        // The cold pipe stands upright beside the leg, held at the hand
        b.rect(14, 15 + hub, 1, 15 - hub, STAHL.base); b.rect(14, 15 + hub, 1, 1, STAHL.light);
        arm(b, 12, 16 + hub);
        b.rect(14, 21 + hub, 1, 2, haut.base);
        return b;
      }
      linie(b, 12, 17 + hub, unten[0] - 1, unten[1] + 1, hemd.base); linie(b, 13, 17 + hub, unten[0], unten[1] + 1, hemd.base);
      linie(b, 12 + Math.round((unten[0] - 12) / 2), 17 + Math.round((unten[1] - 16) / 2), unten[0] - 1, unten[1] + 1, haut.base);
      // The pipe over the near arm, the hands over the pipe
      linie(b, 17, 14, 21, 23, STAHL.light); linie(b, 18, 14, 22, 23, STAHL.base);
      b.set(20, 18 + [0, 1, 2, 1][f], STAHL.light);
      posten(b, 21, 25, [2, 3, 3, 4][f], f);
      b.part(oben[0] - 1, oben[1], 2, 2, haut);
      b.part(unten[0] - 1, unten[1], 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The pipe hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, hemd);
      if (!hinten) {
        schurz(b, 8 - k, 17 + hub, 8 + 2 * k, 9);
        b.rect(9 - k, 16 + hub, 1, 1, leder.dark); b.rect(14 + k, 16 + hub, 1, 1, leder.dark);
      } else b.rect(7 - k, 21 + hub, 10 + 2 * k, 1, leder.dark);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (arbeit && (f === 1 || f === 2)) { b.set(9, 13, haut.light); b.set(14, 13, haut.light); }
      }
      kopf(b, 7, 10, hub, hinten, false);
      if (!arbeit) {
        arm(b, fx, 16 + hub);
        // The cold pipe stands upright in the hand
        const px = tx + 1;
        b.rect(px, 10 + hub, 1, 20 - hub, STAHL.base); b.rect(px, 10 + hub, 1, 1, STAHL.light);
        arm(b, tx, 16 + hub);
        return b;
      }
      // Both hands on the pipe in front of the chest; from behind the body hides pipe and gather
      const lx = 9 - k, rx = 13 + k, ly = 17 + (f === 1 ? 1 : 0), ry = 20 - (f === 3 ? 1 : 0);
      if (!hinten) {
        b.rect(11, 15, 2, 8, STAHL.base); b.rect(11, 15, 1, 8, STAHL.light);
        b.set(12, 16 + [0, 2, 4, 2][f], STAHL.light);
        posten(b, 12, 24, [2, 3, 4, 4][f], f);
      }
      for (const [sx, hx, hy] of [[5 - k, lx, ly], [17 + k, rx, ry]]) {
        linie(b, sx, 16, hx, hy + 1, hemd.base); linie(b, sx + 1, 16, hx + 1, hy + 1, hemd.base);
        linie(b, sx + (hx < sx ? 0 : 1), 19, hx + (hx < sx ? 0 : 1), hy + 1, haut.base);
      }
      b.part(lx, ly, 2, 2, haut); b.part(rx, ry, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
