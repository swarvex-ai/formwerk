import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = ramp("#c9ced6"), BAND = ramp("#e8c84a");

export const tailor = defineSprite({
  id: "tailor", category: "characters",
  title: { de: "Schneider", en: "Tailor" },
  description: {
    de: "Ein Schneider in Weste und Hemd mit dem Maßband um den Hals, der eine Schere in der Hand trägt oder ein Stück Stoff zuschneidet: Statur, Frisur, Brille, Maßband, Nadelkissen am Handgelenk, dazu Haut-, Haar-, Hemd-, Westen-, Stoff- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A tailor in waistcoat and shirt with a tape measure round the neck who carries scissors or cuts a piece of cloth: build, hair, spectacles, tape measure, a pincushion on the wrist, plus skin, hair, shirt, waistcoat, cloth and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, ein Haarknoten am Hinterkopf oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, a bun at the back of the head, or a bald head with a fringe of hair above the ears." } },
    spectacles: { type: "boolean", default: true, label: { de: "Brille", en: "Spectacles" },
      describe: { de: "Eine schmale Brille mit grauem Rand für die feine Arbeit.", en: "Narrow grey-rimmed spectacles for the fine work." } },
    tape: { type: "boolean", default: true, label: { de: "Maßband", en: "Tape measure" },
      describe: { de: "Ein gelbes Maßband mit Strichen, um den Hals gelegt, beide Enden hängen vorn bis zur Taille.", en: "A yellow tape measure with marks laid round the neck, both ends hanging down the front to the waist." } },
    pincushion: { type: "boolean", default: true, label: { de: "Nadelkissen", en: "Pincushion" },
      describe: { de: "Ein Nadelkissen aus dem Stoff mit einer Stecknadel am Handgelenk der Hand ohne Schere.", en: "A pincushion of the cloth with a pin in it on the wrist of the hand without the scissors." } },
    skin: { type: "color", default: "#e0b08a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder grau.", en: "Colour of the hair: brown, black, blond or grey." } },
    shirt: { type: "color", default: "#ece6da", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemdes mit den langen Ärmeln, meist Weiß oder ein helles Blau.", en: "Colour of the shirt with its long sleeves, usually white or a pale blue." } },
    waistcoat: { type: "color", default: "#3c4a5c", label: { de: "Weste", en: "Waistcoat" },
      describe: { de: "Farbe der Weste mit der Knopfleiste: Dunkelblau, Grau, Braun oder ein Weinrot.", en: "Colour of the waistcoat with its row of buttons: dark blue, grey, brown or a wine red." } },
    cloth: { type: "color", default: "#7a8a5a", label: { de: "Stoff", en: "Cloth" },
      describe: { de: "Farbe des Stoffstücks, das beim Zuschneiden in den Händen liegt, und des Nadelkissens: Tuch in Grün, Blau, Grau oder Rot.", en: "Colour of the piece of cloth held while cutting and of the pincushion: woollen cloth in green, blue, grey or red." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe sind ein dunklerer Ton davon.", en: "Colour of the trousers; the shoes are a darker shade of it." } },
  },
  presets: {
    tailor: { label: { de: "Schneider", en: "Tailor" }, values: { hair: "short" } },
    seamstress: { label: { de: "Schneiderin", en: "Seamstress" }, values: { hair: "bun", hairColour: "#a8743a", waistcoat: "#7a3040", cloth: "#4a6a9a", trousers: "#4a4038" } },
    "master-tailor": { label: { de: "Schneidermeister", en: "Master tailor" }, values: { hair: "bald", build: "stout", hairColour: "#b8b4ac", waistcoat: "#5a4a3a", cloth: "#5a5a60", pincushion: false } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "cut", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), weste = ramp(p.waistcoat), stoff = ramp(p.cloth), hose = ramp(p.trousers);
    const SCHUH = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // The tape measure hanging straight down from (x, y) for n pixels, a mark on every second pixel
    const band = (b: Pixels, x: number, y: number, n: number) => { for (let i = 0; i < n; i++) b.set(x, y + i, i % 2 === 1 ? hose.light : BAND.base); };
    // The hair on a head whose left column is x and width w (front w = 10, side w = 9)
    const frisur = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.hair === "bald") {
        if (seite) b.part(x, 8 + y, 2, 3, haar);
        else { b.rect(x, 8 + y, 1, 3, haar.base); b.rect(x + w - 1, 8 + y, 1, 3, haar.base); if (hinten) b.rect(x + 1, 10 + y, w - 2, 3, haar.base); }
        return;
      }
      b.part(x, 5 + y, w, 3, haar, true);
      if (seite) b.part(x, 8 + y, 2, 3, haar);
      if (p.hair === "bun") {
        if (seite) b.part(x - 2, 6 + y, 3, 3, haar, true);
        else b.part(x + w / 2 - 2, 3 + y, 4, 3, haar, true);
      }
    };
    // Scissors: closed, the blades a line of three pixels from the handle at (x, y) along dx, dy; open, the blades spread
    const schere = (b: Pixels, x: number, y: number, dx: number, dy: number, offen: boolean) => {
      b.set(x, y, hose.deep);
      for (let i = 1; i <= 3; i++) {
        if (!offen) b.set(x + dx * i, y + dy * i, STAHL.light);
        else { const sx = dy !== 0 ? 1 : 0, sy = dx !== 0 ? 1 : 0, w = i >= 2 ? 1 : 0; b.set(x + dx * i - sx * w, y + dy * i - sy * w, STAHL.light); b.set(x + dx * i + sx * w, y + dy * i + sy * w, STAHL.light); }
      }
    };
    const kissen = (b: Pixels, x: number, y: number) => { b.rect(x, y, 3, 1, stoff.base); b.rect(x, y + 1, 3, 1, stoff.dark); b.set(x + 1, y - 1, STAHL.light); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", schneiden = animation === "cut";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUH); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The waistcoat over the shirt, its front edge with buttons
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, weste);
      b.set(13 + k, 16 + hub, hemd.light);
      for (const y of [18, 20, 22]) b.set(14 + k, y + hub, weste.deep);
      if (p.tape) band(b, 13 + k, 16 + hub, 6);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (p.spectacles) { b.set(16, 11 + hub, STAHL.light); b.rect(12, 11 + hub, 3, 1, hose.light); }
      frisur(b, 9, 9, hub, true, false);
      if (!schneiden) {
        // The near arm hangs, the scissors point down from the hand
        b.part(11, 16 + hub, 2, 5, hemd); b.part(11, 21 + hub, 2, 2, haut);
        if (p.pincushion) kissen(b, 10, 19 + hub);
        schere(b, 12, 23 + hub, 0, 1, false);
        return b;
      }
      // Cutting: the cloth hangs over the far hand in front, the near hand snips into it from above
      b.rect(15, 20, 5, 4, stoff.base); b.rect(15, 24, 5, 1, stoff.dark);
      b.rect(16, 20, 1, f >= 2 ? 3 : 2, AUGE);
      b.part(11, 16, 2, 3, hemd); b.part(12, 18, 3, 2, hemd); b.part(15, 17, 2, 2, haut);
      if (p.pincushion) kissen(b, 12, 17);
      schere(b, 16, 16 + (f >= 2 ? 1 : 0), 0, 1, f % 2 === 0);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", schneiden = animation === "cut";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUH); b.part(12, 28 + rechts, 4, 3, SCHUH);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, weste);
      if (!hinten) {
        // The shirt shows in a V at the neck; the buttons run down the middle
        b.rect(10, 16 + hub, 4, 1, hemd.light); b.rect(11, 17 + hub, 2, 1, hemd.base);
        for (const y of [19, 21, 23]) b.set(11, y + hub, weste.deep);
        if (p.tape) { band(b, 9, 16 + hub, 7); band(b, 14, 16 + hub, 7); }
      } else {
        b.rect(10, 22 + hub, 4, 1, weste.dark); b.set(12, 22 + hub, STAHL.light);
        if (p.tape) b.rect(8, 16 + hub, 8, 1, BAND.base);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        // Rims beside each eye, the bridge a row higher
        if (p.spectacles) { for (const x of [8, 10, 13, 15]) b.set(x, 11 + hub, hose.light); b.rect(11, 10 + hub, 2, 1, hose.light); }
      } else if (p.hair !== "bald") b.rect(7, 7 + hub, 10, 6, haar.base);
      frisur(b, 7, 10, hub, false, hinten);
      // The scissors hand is on the left as seen from the front; the pincushion sits on the other wrist
      const sx = hinten ? 17 + k : 5 - k, kx = hinten ? 5 - k : 17 + k;
      if (!schneiden || hinten) {
        const aus = schneiden && f % 2 === 1 ? 1 : 0;
        for (const x of [sx, kx]) { b.part(x, 16 + hub, 2, 5, hemd); b.part(x + (x === sx ? (hinten ? aus : -aus) : 0), 21 + hub, 2, 2, haut); }
        if (p.pincushion) kissen(b, kx + (hinten ? -1 : 0), 19 + hub);
        if (!hinten) schere(b, sx + 1, 23 + hub, 0, 1, false);
        return b;
      }
      // Cutting: the cloth held up before the waistcoat, the scissors snip into it from the side
      b.part(kx, 16, 2, 3, hemd); b.part(kx - 1, 19, 2, 2, hemd); b.part(kx - 2, 20, 2, 2, haut);
      b.part(sx, 16, 2, 3, hemd); b.part(sx + 1, 19, 2, 2, hemd);
      b.rect(9, 19, 7, 3, stoff.base); b.rect(9, 22, 7, 1, stoff.dark);
      const tief = f >= 2 ? 3 : 2;
      b.rect(9, 21, tief, 1, AUGE);
      b.part(sx + 1, 20, 2, 2, haut);
      schere(b, sx + 3, 21, 1, 0, f % 2 === 0);
      if (p.pincushion) kissen(b, kx - 1, 18);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
