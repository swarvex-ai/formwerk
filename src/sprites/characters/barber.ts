import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = ramp("#b8bec8");

export const barber = defineSprite({
  id: "barber", category: "characters",
  title: { de: "Barbier", en: "Barber" },
  description: {
    de: "Ein Barbier im weißen Kittel, der die Hände hängen lässt oder mit Schere und Kamm in den erhobenen Händen Haare schneidet: Statur, Frisur, Schnurrbart oder Vollbart, Kittel oder Weste über dem Hemd, ein Kamm in der Brusttasche, dazu Haut-, Haar-, Kittel- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A barber in a white jacket who stands with hands hanging or cuts hair with scissors and comb raised in both hands: build, hair, moustache or full beard, a jacket or a waistcoat over the shirt, a comb in the breast pocket, plus skin, hair, jacket and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["parted", "short", "bald"], default: "parted", label: { de: "Frisur", en: "Hair" },
      labels: { parted: { de: "gescheitelt", en: "parted" }, short: { de: "kurz", en: "short" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Glatt gekämmtes Haar mit Seitenscheitel, kurzes Haar oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Hair combed flat with a side parting, short hair, or a bald head with a fringe of hair above the ears." } },
    beard: { type: "choice", options: ["none", "moustache", "full"], default: "moustache", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, full: { de: "Vollbart", en: "full beard" } },
      describe: { de: "Glatt rasiert, ein breiter Schnurrbart über dem Mund oder ein kurzer Vollbart um Kinn und Wangen, in der Haarfarbe.", en: "Clean-shaven, a wide moustache above the mouth, or a short full beard round chin and cheeks, in the hair colour." } },
    dress: { type: "choice", options: ["jacket", "waistcoat"], default: "jacket", label: { de: "Kleidung", en: "Dress" },
      labels: { jacket: { de: "Kittel", en: "jacket" }, waistcoat: { de: "Weste", en: "waistcoat" } },
      describe: { de: "Ein hüftlanger Kittel mit Stehkragen und Knöpfen an der Seite, oder ein Hemd in der Kittelfarbe unter einer Weste in der Hosenfarbe.", en: "A hip-length jacket with a stand-up collar and buttons at the side, or a shirt in the jacket colour under a waistcoat in the trouser colour." } },
    comb: { type: "boolean", default: true, label: { de: "Kamm", en: "Comb" },
      describe: { de: "Ein schwarzer Kamm, der aus der Brusttasche ragt.", en: "A black comb sticking out of the breast pocket." } },
    skin: { type: "color", default: "#e0b08a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: schwarz, braun, rot oder grau.", en: "Colour of hair and beard: black, brown, red or grey." } },
    jacket: { type: "color", default: "#e8e8e2", label: { de: "Kittel", en: "Jacket" },
      describe: { de: "Farbe des Kittels oder des Hemdes, meist Weiß, ein helles Blau oder ein blasses Grün.", en: "Colour of the jacket or the shirt, usually white, a pale blue or a pale green." } },
    trousers: { type: "color", default: "#3a3a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose und der Weste; die Schuhe sind ein dunklerer Ton davon.", en: "Colour of the trousers and the waistcoat; the shoes are a darker shade of it." } },
  },
  presets: {
    barber: { label: { de: "Barbier", en: "Barber" }, values: { hair: "parted" } },
    "old-barber": { label: { de: "Alter Barbier", en: "Old barber" }, values: { hair: "bald", build: "stout", hairColour: "#c0bcb4", beard: "full", dress: "waistcoat", trousers: "#4a2e2a" } },
    hairdresser: { label: { de: "Friseurin", en: "Hairdresser" }, values: { hair: "short", beard: "none", hairColour: "#8a3a22", jacket: "#cfe0dc", trousers: "#2e3a4a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kittel = ramp(p.jacket), hose = ramp(p.trousers);
    const SCHUH = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0, weste = p.dress === "waistcoat";
    // The hair on a head whose left column is x and width w (front w = 10, side w = 9)
    const frisur = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.hair === "bald") {
        if (seite) b.part(x, 8 + y, 2, 3, haar);
        else { b.rect(x, 8 + y, 1, 3, haar.base); b.rect(x + w - 1, 8 + y, 1, 3, haar.base); if (hinten) b.rect(x + 1, 10 + y, w - 2, 3, haar.base); }
        return;
      }
      b.part(x, 5 + y, w, 3, haar, true);
      if (seite) b.part(x, 8 + y, 2, 3, haar);
      // The side parting: a light line two pixels in from the left as seen from the front, a shine over the side
      if (p.hair === "parted") {
        if (seite) b.rect(x + 2, 6 + y, 5, 1, haar.light);
        else if (!hinten) { b.rect(x + 3, 5 + y, 1, 2, haut.dark); b.rect(x + 4, 6 + y, w - 5, 1, haar.light); }
      }
    };
    // Moustache or beard in the hair colour, mouth row m
    const bart = (b: Pixels, x: number, w: number, m: number, seite: boolean) => {
      if (p.beard === "none") return;
      if (p.beard === "moustache") { if (seite) b.rect(x, m - 1, 3, 1, haar.base); else b.rect(x, m - 1, w, 1, haar.base); return; }
      if (seite) { b.rect(x - 2, m - 3, 2, 3, haar.base); b.rect(x, m - 1, 3, 2, haar.base); b.set(x + 1, m, haut.dark); }
      else { b.rect(x - 2, m - 2, 1, 3, haar.base); b.rect(x + w + 1, m - 2, 1, 3, haar.base); b.rect(x - 1, m - 1, w + 2, 3, haar.base); b.rect(x, m, w, 1, haut.dark); }
    };
    // An arm: sleeve to the wrist (shirt sleeve under the waistcoat), hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 6, kittel); b.rect(x, y + 6, 2, 1, haut.base); };
    // The scissors held upright at the hand (x, y): rings at the hand, blades open or shut above
    const schere = (b: Pixels, x: number, y: number, offen: boolean) => {
      b.rect(x, y - 1, 2, 1, STAHL.dark);
      if (offen) { b.set(x, y - 2, STAHL.base); b.set(x - 1, y - 3, STAHL.base); b.set(x + 1, y - 2, STAHL.base); b.set(x + 2, y - 3, STAHL.base); }
      else b.rect(x, y - 4, 2, 3, STAHL.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", schneiden = animation === "cut";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUH); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The comb hand behind the body: raised before the chest while cutting
      if (schneiden) { b.rect(15 + k, 17, 3, 2, haut.base); b.rect(18 + k, 15, 1, 4, AUGE); }
      b.part(9 - k, 16 + hub, 6 + 2 * k, weste ? 8 : 9, kittel);
      if (weste) { b.part(10 - k, 17 + hub, 5 + 2 * k, 7, hose); b.rect(14 + k, 18 + hub, 1, 5, hose.light); }
      else { b.rect(10, 16 + hub, 4, 1, kittel.dark); for (const y of [18, 20, 22]) b.set(13 + k, y + hub, kittel.deep); }
      if (p.comb) b.rect(13 + k, 17 + hub, 1, 2, AUGE);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      bart(b, 15, 3, 14 + hub, true);
      frisur(b, 9, 9, hub, true, false);
      if (!schneiden) { arm(b, 11, 16 + hub); return b; }
      // Cutting: the near arm lifts the scissors before the face, the blades open and shut
      b.part(11, 16, 2, 3, kittel);
      b.rect(13, 17, 3, 2, kittel.base); b.rect(16, 16, 2, 2, haut.base);
      schere(b, 16, 16, f % 2 === 0);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", schneiden = animation === "cut";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUH); b.part(12, 28 + rechts, 4, 3, SCHUH);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, kittel);
      if (weste) {
        if (!hinten) { b.part(8 - k, 17 + hub, 3 + k, 7, hose); b.part(13, 17 + hub, 3 + k, 7, hose); for (const y of [19, 21]) b.set(12, y + hub, hose.deep); }
        else b.part(8 - k, 16 + hub, 8 + 2 * k, 8, hose);
      } else if (!hinten) {
        // The stand-up collar and the row of buttons down the side of the chest
        b.rect(9, 16 + hub, 6, 1, kittel.dark);
        for (const y of [18, 20, 22]) b.set(13, y + hub, kittel.deep);
      } else b.rect(9, 16 + hub, 6, 1, kittel.dark);
      if (p.comb && !hinten) b.rect(9, 17 + hub, 1, 2, AUGE);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        bart(b, 9, 6, 14 + hub, false);
      } else if (p.hair !== "bald") b.rect(7, 7 + hub, 10, 6, haar.base);
      frisur(b, 7, 10, hub, false, hinten);
      // The scissors hand is on the left as seen from the front; the comb is in the other
      const sx = hinten ? 17 + k : 5 - k, kx = hinten ? 5 - k : 17 + k;
      if (!schneiden) { arm(b, kx, 16 + hub); arm(b, sx, 16 + hub); return b; }
      // Cutting: both hands raised to the shoulders, the scissors open and shut, the comb held across
      const auf = f % 2 === 0 ? 0 : 1;
      for (const x of [sx, kx]) { b.part(x, 16, 2, 3, kittel); b.rect(x, 14 + auf, 2, 2, haut.base); }
      schere(b, sx, 14 + auf, f % 2 === 0);
      b.rect(kx - 1, 13 + auf, 4, 1, AUGE);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
