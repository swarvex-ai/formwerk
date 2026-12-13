import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const GURT = ramp("#34363e"), METALL = ramp("#a8aeb6"), KREIDE = hex("#f2f0ea"), SEIL = ramp("#3a8ad8");

export const climber = defineSprite({
  id: "climber", category: "characters",
  title: { de: "Kletterin", en: "Climber" },
  description: {
    de: "Eine Kletterin oder ein Kletterer an der Wand, im T-Shirt mit nackten Unterarmen, in Kletterhose und spitzen Kletterschuhen, mit Klettergurt, Beinschlaufen und einem Kreidebeutel hinten am Gurt. Auf dem Kopf ein Helm mit Kinnriemen, ein Stirnband oder nichts. Bei der Arbeit greift die Hand in den Kreidebeutel und reibt die Hände in einer weißen Wolke, oder sie zieht das Seil vom Gurt hoch und hängt es in die Expressschlinge über dem Kopf: Statur, Kopfbedeckung, Arbeit, dazu Haut-, Haar-, Shirt-, Hosen- und Ausrüstungsfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A climber at the wall, in a T-shirt with bare forearms, climbing trousers and pointed climbing shoes, with a harness, leg loops and a chalk bag at the back of the harness. On the head a helmet with a chin strap, a headband or nothing. At work the hand dips into the chalk bag and rubs the hands in a white cloud, or it pulls the rope up from the harness and clips it into the quickdraw above the head: build, headwear, work, plus skin, hair, shirt, trouser and gear colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["helmet", "headband", "none"], default: "helmet", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { helmet: { de: "Helm", en: "helmet" }, headband: { de: "Stirnband", en: "headband" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein runder Kletterhelm in der Ausrüstungsfarbe mit dunklem Rand und Kinnriemen, wie am Fels und beim Vorstieg, ein Stirnband über den Haaren, wie in der Boulderhalle, oder nichts.", en: "A round climbing helmet in the gear colour with a dark rim and chin strap, as on rock and when leading, a headband over the hair, as in a bouldering gym, or nothing." } },
    work: { type: "choice", options: ["chalk", "clip"], default: "chalk", label: { de: "Arbeit", en: "Work" },
      labels: { chalk: { de: "Kreide nehmen", en: "chalk up" }, clip: { de: "Seil einhängen", en: "clip the rope" } },
      describe: { de: "Kreide nehmen: die Hand greift hinten in den Kreidebeutel, dann reiben die Hände vor der Brust in einer weißen Wolke. Seil einhängen: die Hand zieht das Seil vom Gurt hoch und hängt es in die Expressschlinge über dem Kopf.", en: "Chalk up: the hand dips into the chalk bag at the back, then the hands rub before the chest in a white cloud. Clip the rope: the hand pulls the rope up from the harness and clips it into the quickdraw above the head." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of the face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a24", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau.", en: "Colour of the hair: black, brown, blond, red or grey." } },
    shirt: { type: "color", default: "#4a9a8a", label: { de: "Shirt", en: "Shirt" },
      describe: { de: "Farbe des T-Shirts: #4a9a8a Petrol, #d8d4c8 Naturweiß, #c04a4a Rot.", en: "Colour of the T-shirt: #4a9a8a teal, #d8d4c8 off-white, #c04a4a red." } },
    trousers: { type: "color", default: "#5a5a48", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Kletterhose: #5a5a48 Oliv, #3a4050 Dunkelblau, #8a7a5a Sand.", en: "Colour of the climbing trousers: #5a5a48 olive, #3a4050 navy, #8a7a5a sand." } },
    gear: { type: "color", default: "#e0a020", label: { de: "Ausrüstung", en: "Gear" },
      describe: { de: "Farbe von Helm oder Stirnband, Kreidebeutel, Schlinge und Kletterschuhen: #e0a020 Gelb, #d04a2a Orange, #6a4ab0 Violett.", en: "Colour of the helmet or headband, chalk bag, sling and climbing shoes: #e0a020 yellow, #d04a2a orange, #6a4ab0 purple." } },
  },
  presets: {
    "lead-climber": { label: { de: "Vorstieg", en: "Lead climber" }, values: { headwear: "helmet", work: "clip", shirt: "#c04a4a", trousers: "#3a4050", gear: "#d04a2a" } },
    boulderer: { label: { de: "Boulderer", en: "Boulderer" }, values: { build: "stout", headwear: "headband", work: "chalk", shirt: "#a04a6a", hairColour: "#1e1a18", skin: "#8a5a3a", gear: "#6a4ab0" } },
    "gym-kid": { label: { de: "Kind in der Halle", en: "Gym kid" }, values: { headwear: "none", work: "chalk", shirt: "#e0a020", trousers: "#8a7a5a", hairColour: "#c89a50", gear: "#3a8a4a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), h0 = ramp(p.trousers), zeug = ramp(p.gear);
    // Trousers, shoes and sleeves have no light tone: fewer colours keep the sheet within its palette
    const hose = { ...h0, light: h0.base }, schuh = { ...zeug, base: zeug.dark, light: zeug.base }, aermel = { ...hemd, light: hemd.base };
    const AUGE = GURT.base, k = p.build === "stout" ? 1 : 0, kreide = p.work === "chalk";
    // A line of w × w blocks from x0, y0 to x1, y1 in colour c (a forearm or the rope)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA | ((i: number) => RGBA), w = 1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), w, w, typeof c === "function" ? c(i) : c);
    };
    // The rope through the points, its twist as alternating light pixels
    const seil = (b: Pixels, pts: number[][]) => {
      for (let i = 0; i + 1 < pts.length; i++) linie(b, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (j) => j % 3 === 1 ? KREIDE : SEIL.base);
    };
    // The quickdraw hanging from its bolt at x, y: a hanger, the top carabiner, the sling, the bottom carabiner
    const express = (b: Pixels, x: number, y: number) => {
      b.set(x, y, GURT.base); b.rect(x, y + 1, 2, 2, KREIDE); b.set(x + 1, y + 2, METALL.dark);
      b.rect(x, y + 3, 1, 3, zeug.base);
      b.rect(x, y + 6, 2, 2, KREIDE); b.set(x + 1, y + 7, METALL.dark);
    };
    // A puff of chalk dust rising from x, y: small and low, then larger and higher; its pixels touch, so it reads as one cloud
    const wolke = (b: Pixels, x: number, y: number, gross: boolean) => {
      if (!gross) { b.rect(x, y - 1, 2, 2, KREIDE); b.set(x + 1, y - 2, KREIDE); return; }
      b.rect(x, y - 2, 3, 2, KREIDE); b.rect(x + 1, y - 4, 2, 2, KREIDE); b.set(x - 1, y - 1, KREIDE); b.set(x + 3, y - 3, KREIDE);
    };
    // Hair and headwear on a head whose left column is x and width w
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean) => {
      if (p.headwear === "helmet") {
        // The helmet: a rounded shell over the top of the head and a dark rim; the front view adds the chin straps
        b.rect(x + 1, 2 + y, w - (seite ? 3 : 2), 1, zeug.base); b.part(x - 1, 3 + y, w + (seite ? 1 : 2), 5, zeug, true); b.rect(x - 1, 7 + y, w + (seite ? 1 : 2), 1, zeug.deep);
        return;
      }
      b.part(x, 4 + y, w, 3, { ...haar, light: haar.base }, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.headwear === "headband") b.rect(x, 6 + y, w, 1, zeug.base);
    };
    // The torso from x, y, w wide: shirt, harness belt across the hips, the belay loop in front
    const rumpf = (b: Pixels, x: number, y: number, w: number, mitte: number | null) => {
      b.part(x, y, w, 9, hemd);
      b.rect(x, y + 7, w, 1, GURT.base);
      if (mitte !== null) b.rect(mitte - 1, y + 8, 2, 1, METALL.dark);
    };
    // A short sleeve from the shoulder at x, y, the bare forearm and hand below it
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 3, aermel); b.part(x, y + 3, 2, 6, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp, s: Ramp) => {
        b.part(x, 25, 3, 3, r); b.rect(x, 26, 3, 1, GURT.base);
        b.part(x, 28, 4, 3, s); b.set(x + 4, 30, s.base);
      };
      bein(10 - schritt, { ...hose, base: hose.dark }, { ...schuh, base: schuh.deep });
      bein(11 + schritt, hose, schuh);
      // The chalk bag hangs at the back of the harness, chalk on its rim
      const beutel = (y: number) => { b.part(6 - k, 21 + y, 3, 4, zeug); b.rect(6 - k, 21 + y, 3, 1, KREIDE); };
      beutel(hub);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, null);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.part(9, 8 + hub, 2, 3, haar);
      haare(b, 9, 9, hub, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (!arbeit) {
        arm(b, 11, 16 + hub);
        return b;
      }
      if (kreide) {
        if (f === 0) {
          // The hand reaches back into the bag
          b.part(11, 16, 2, 3, aermel); linie(b, 11, 19, 8, 21, haut.base, 2);
          b.rect(7 - k, 21, 2, 1, haut.base);
          return b;
        }
        if (f === 1) {
          // Out of the bag with white fingers
          b.part(11, 16, 2, 3, aermel); linie(b, 11, 19, 9, 20, haut.base, 2);
          b.rect(8, 19, 2, 1, KREIDE);
          return b;
        }
        // Both hands rub before the chest in a white cloud
        b.part(11, 16, 2, 3, aermel); linie(b, 12, 19, 15, 19, haut.base, 2);
        b.rect(15 + (f === 3 ? 1 : 0), 18, 2, 2, haut.light);
        wolke(b, 17, 19, f === 3);
        return b;
      }
      // Clipping: the quickdraw hangs from a bolt before the head; the hand takes the rope from the tie-in up to it
      express(b, 19, 3);
      if (f === 0) {
        seil(b, [[15, 23], [17, 27], [20, 30]]);
        b.part(11, 16, 2, 3, aermel); linie(b, 12, 19, 14, 22, haut.base, 2);
        return b;
      }
      if (f === 1) {
        seil(b, [[15, 23], [16, 16], [18, 20], [20, 30]]);
        b.part(11, 16, 2, 3, aermel); linie(b, 12, 17, 15, 15, haut.base, 2);
        return b;
      }
      if (f === 2) {
        seil(b, [[15, 23], [18, 11], [20, 17], [20, 30]]);
        b.part(11, 16, 2, 3, aermel); linie(b, 12, 15, 17, 10, haut.base, 2);
        return b;
      }
      // Clipped: the rope runs from the tie-in up through the bottom carabiner and down to the floor
      seil(b, [[15, 23], [19, 11], [21, 13], [21, 30]]);
      arm(b, 11, 16);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // Rope and work arm are drawn for the front view into their own layers and mirrored for the back,
      // where the rope passes behind the body
      const r = new Pixels(W, H), l = new Pixels(W, H), ax = 17 + k, fx = hinten ? 17 + k : 5 - k;
      if (arbeit && !kreide) {
        express(l, 19, 2);
        if (f === 0) seil(r, [[12, 24], [13, 27], [14, 30]]);
        if (f === 1) seil(r, [[12, 24], [17, 15], [16, 22], [15, 30]]);
        if (f === 2) seil(r, [[12, 24], [18, 9], [19, 16], [19, 30]]);
        if (f === 3) seil(r, [[12, 24], [19, 9], [21, 11], [21, 30]]);
      }
      if (hinten) b.blit(r, 0, 0, true);
      const bein = (x: number, y: number) => {
        b.part(x, 25 + y, 4, 3, hose); b.rect(x, 26 + y, 4, 1, GURT.base);
        b.part(x, 28 + y, 4, 3, schuh);
      };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, hinten ? null : 12);
      // From behind the chalk bag hangs in the middle of the harness
      if (hinten) { b.part(10, 21 + hub, 4, 4, zeug); b.rect(10, 21 + hub, 4, 1, KREIDE); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (hinten) b.rect(7, 7 + hub, 10, 6, haar.base);
      else for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      haare(b, 7, 10, hub, false);
      if (p.headwear === "helmet" && !hinten) for (const x of [7, 16]) b.rect(x, 8 + hub, 1, 5, GURT.base);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.blit(r, 0, 0);
      }
      if (!arbeit) {
        arm(b, 5 - k, 16 + hub);
        arm(b, 17 + k, 16 + hub);
        return b;
      }
      if (kreide) {
        if (f <= 1) {
          // One hand behind the back in the bag, then out with white fingers; from behind the hand shows at the bag
          arm(b, fx, 16);
          l.part(ax, 16, 2, 3, aermel);
          if (hinten) { linie(l, ax, 19, 14, 21, haut.base, 2); if (f === 1) l.rect(14, 20, 2, 1, KREIDE); }
          else { l.part(ax, 19, 2, 3, haut); if (f === 1) l.rect(ax, 22, 2, 1, KREIDE); }
        } else {
          // Both forearms bent in, the hands rubbing before the chest in a white cloud; from behind it rises beside the shoulder
          for (const [x, s] of [[5 - k, 1], [17 + k, -1]]) { b.part(x, 16, 2, 3, aermel); if (!hinten) linie(b, x, 19, x + s * (f === 2 ? 3 : 2), 20, haut.base, 2); }
          if (!hinten) b.rect(10, 19 + (f === 3 ? 1 : 0), 4, 2, haut.light);
          wolke(b, hinten ? 18 : 11, hinten ? 18 : 20, f === 3);
        }
      } else {
        arm(b, fx, 16);
        if (f === 0) { l.part(ax, 16, 2, 3, aermel); linie(l, ax, 19, 14, 22, haut.base, 2); }
        if (f === 1) { l.part(ax, 13, 2, 5, aermel); l.part(ax, 11, 2, 3, haut); l.rect(ax - 1, 14, 2, 2, haut.base); }
        if (f === 2) { l.part(ax, 10, 2, 8, aermel); l.part(ax, 8, 2, 3, haut); }
        if (f === 3) arm(l, ax, 16);
      }
      b.blit(l, 0, 0, hinten);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
