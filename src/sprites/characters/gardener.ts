import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const WASSER = hex("#7ac0e8");

export const gardener = defineSprite({
  id: "gardener", category: "characters",
  title: { de: "Gärtner", en: "Gardener" },
  description: {
    de: "Ein Gärtner in hellem Hemd und grüner Arbeitshose mit Latzschürze, breitem Strohhut und einer Gießkanne, der steht, geht und die Beete gießt: Statur, Hut, Schürze, Kanne, dazu Haut-, Haar-, Hemd-, Arbeitskleidungs-, Hut- und Kannenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A gardener in a light shirt and green work trousers with a bib apron, a wide straw hat and a watering can, who stands, walks and waters the beds: build, hat, apron, can, plus skin, hair, shirt, workwear, hat and can colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "boolean", default: true, label: { de: "Hut", en: "Hat" },
      describe: { de: "Ein breiter Strohhut mit dunklem Band, dessen Krempe auf jeder Seite zwei Pixel über den Kopf ragt; ohne Hut sind die Haare zu sehen.", en: "A wide straw hat with a dark band whose brim reaches two pixels past the head on each side; without it the hair shows." } },
    apron: { type: "boolean", default: true, label: { de: "Schürze", en: "Apron" },
      describe: { de: "Eine Latzschürze von der Brust bis zu den Knien mit Tasche vorn und zwei Trägern, die sich auf dem Rücken kreuzen.", en: "A bib apron from the chest to the knees with a pocket at the front and two straps that cross on the back." } },
    can: { type: "boolean", default: true, label: { de: "Gießkanne", en: "Watering can" },
      describe: { de: "Eine Gießkanne mit Bügel und Tülle in der Hand, beim Gießen gekippt, mit fallenden Wassertropfen; ohne Kanne bewegt sich nur der Arm.", en: "A watering can with a handle and spout in the hand, tipped while watering, with falling drops of water; without it only the arm moves." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a4020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, braun oder schwarz, grau bei einem älteren Gärtner.", en: "Colour of the hair, brown or black, grey for an older gardener." } },
    shirt: { type: "color", default: "#d8c8a0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe von Hemd und Ärmeln, meist hell wie Leinen, auch kariert rot oder blau.", en: "Colour of the shirt and sleeves, usually light like linen, also red or blue." } },
    workwear: { type: "color", default: "#4a6a3a", label: { de: "Arbeitskleidung", en: "Workwear" },
      describe: { de: "Farbe von Schürze und Hose aus festem Stoff, meist Grün, auch Blau oder Braun; die Stiefel sind dunkler.", en: "Colour of the apron and trousers of sturdy cloth, usually green, also blue or brown; the boots are darker." } },
    hatColour: { type: "color", default: "#d8b860", label: { de: "Hutfarbe", en: "Hat colour" },
      describe: { de: "Farbe des Strohhuts, hell wie frisches Stroh oder bräunlich wie altes.", en: "Colour of the straw hat, light like fresh straw or brownish like old straw." } },
    canColour: { type: "color", default: "#5a8a8a", label: { de: "Kannenfarbe", en: "Can colour" },
      describe: { de: "Farbe der Gießkanne, etwa verzinktes Blech, grün lackiert oder Kupfer.", en: "Colour of the watering can, such as galvanised tin, green paint or copper." } },
  },
  presets: {
    gardener: { label: { de: "Gärtner", en: "Gardener" }, values: { hat: true } },
    "head-gardener": { label: { de: "Obergärtner", en: "Head gardener" }, values: { build: "stout", hairColour: "#8a8a88", workwear: "#3a4a5a", canColour: "#8a6a4a" } },
    allotment: { label: { de: "Schrebergärtner", en: "Allotment gardener" }, values: { hat: false, apron: false, shirt: "#8a3a3a", canColour: "#3a7a3a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "water", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schurz = ramp(p.workwear), hut = ramp(p.hatColour), kanne = ramp(p.canColour);
    const hose = schurz, stiefel: Ramp = { deep: hose.deep, dark: hose.deep, base: hose.dark, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    const mitHut = p.hat, mitSchuerze = p.apron, mitKanne = p.can;
    // The can from the side (spout to the right): body, handle bow, spout level or tipped
    const kanneSeitlich = (b: Pixels, x: number, y: number, gekippt: boolean) => {
      b.part(x, y, 4, 3, kanne);
      b.set(x + 1, y - 1, kanne.dark); b.set(x + 2, y - 1, kanne.dark);
      if (gekippt) { b.set(x + 4, y + 2, kanne.base); b.set(x + 5, y + 3, kanne.light); }
      else { b.set(x + 4, y + 1, kanne.base); b.set(x + 5, y, kanne.light); }
    };
    // Three drops falling from the spout, one pixel further down in every other frame
    const tropfen = (b: Pixels, x0: number, y0: number, s: number) => {
      for (let i = 0; i < 3; i++) { const y = y0 + 2 * i + s; if (y < 30) b.set(x0 + (i % 2), y, WASSER); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", giessen = animation === "water";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : giessen ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, stiefel); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, hemd);
      if (mitSchuerze) { b.part(13 + k, 17 + hub, 2, 9, schurz); b.set(12 + k, 16 + hub, schurz.dark); }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      if (mitHut) {
        b.part(10, 4 + hub, 7, 3, hut, true); b.rect(10, 6 + hub, 7, 1, hut.dark); b.rect(7, 7 + hub, 13, 1, hut.base);
      } else b.rect(9, 6 + hub, 9, 2, haar.base);
      if (giessen) {
        // The arm holds the can out in front; at stage 2 it tips and pours
        const stufe = [1, 2, 2, 1][f];
        b.part(11, 16, 2, 2, hemd); b.rect(12, 18, 3, 2, hemd.dark); b.part(15, 18, 1, 2, haut);
        if (mitKanne) {
          kanneSeitlich(b, 16, 19, stufe === 2);
          if (stufe === 2) tropfen(b, 21, 24, f === 1 ? 0 : 1);
        }
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, hemd); b.part(11 + schwung, 21 + hub, 2, 2, haut);
        if (mitKanne) kanneSeitlich(b, 10 + schwung, 24 + hub, false);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", giessen = animation === "water", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : giessen ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, hemd); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, stiefel); b.part(12, 29 + rechts, 4, 2, stiefel);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, hemd);
      if (mitSchuerze && !hinten) {
        b.part(9, 18 + hub, 6, 9, schurz); b.rect(10, 22 + hub, 4, 2, schurz.dark);
        b.rect(9, 16 + hub, 1, 2, schurz.dark); b.rect(14, 16 + hub, 1, 2, schurz.dark);
      } else if (mitSchuerze) {
        // From behind: the straps cross on the back down to the bow
        for (let i = 0; i <= 5; i++) { b.set(9 + i, 16 + hub + i, schurz.dark); b.set(14 - i, 16 + hub + i, schurz.dark); }
        b.rect(10, 22 + hub, 4, 1, schurz.base);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (mitHut) { b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base); }
        else b.rect(7, 6 + hub, 10, 2, haar.base);
      } else if (mitHut) b.rect(7, 8 + hub, 10, 6, haar.base);
      else { b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base); }
      if (mitHut) { b.part(8, 4 + hub, 8, 3, hut, true); b.rect(8, 6 + hub, 8, 1, hut.dark); b.rect(5, 7 + hub, 14, 1, hut.base); }
      const stufe = giessen ? [1, 2, 2, 1][f] : 0, s = f === 1 ? 0 : 1;
      if (stufe && !hinten) {
        // The hand on the right of the image holds the can out in front; the other arm hangs still
        arm(5 - k, 0);
        b.part(17 + k, 16, 2, 3, hemd); b.rect(15, 19, 4 + k, 2, hemd.dark); b.part(14, 19, 1, 2, haut);
        if (mitKanne) {
          b.part(14, 21, 4, 3, kanne); b.set(15, 20, kanne.dark); b.set(16, 20, kanne.dark);
          if (stufe === 2) { b.set(13, 23, kanne.base); b.set(12, 24, kanne.light); tropfen(b, 11, 26, s); }
          else { b.set(13, 22, kanne.base); b.set(12, 21, kanne.light); }
        }
      } else if (stufe) {
        // From behind: the can is hidden, the right elbow lifts while pouring
        arm(5 - k, 0);
        b.part(17 + k, 16, 2, 3, hemd); b.part(17 + k, 19 - (stufe - 1), 3, 2, hemd);
        if (mitKanne && stufe === 2) tropfen(b, 20 + k, 23, s);
      } else {
        const vor = gehen && f === 0 ? 1 : 0;
        arm(5 - k, gehen && f === 2 ? 1 : 0); arm(17 + k, vor);
        if (mitKanne) {
          // The can hangs from the hand, seen end on
          const x = 16 + k, y = 23 + hub + vor;
          b.part(x, y, 4, 3, kanne); b.set(x + 1, y - 1, kanne.dark); b.set(x + 2, y - 1, kanne.dark);
          if (!hinten) b.set(x + 1, y + 1, kanne.light);
        }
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
