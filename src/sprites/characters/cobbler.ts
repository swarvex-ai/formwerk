import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = ramp("#b8bec8"), HOLZ = ramp("#b08858");

export const cobbler = defineSprite({
  id: "cobbler", category: "characters",
  title: { de: "Schuster", en: "Cobbler" },
  description: {
    de: "Ein Schuster mit aufgekrempelten Ärmeln und Lederschürze, der die Hände hängen lässt oder mit dem Hammer auf die Sohle eines Schuhs klopft, den er in der anderen Hand hält: Statur, Frisur, Schiebermütze, Brille, Ahle in der Schürzentasche, dazu Haut-, Haar-, Hemd-, Schürzen-, Schuh- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A cobbler with rolled-up sleeves and a leather apron who stands with hands hanging or taps a hammer on the sole of a shoe held in the other hand: build, hair, flat cap, spectacles, an awl in the apron pocket, plus skin, hair, shirt, apron, shoe and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, ein Haarknoten am Hinterkopf oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, a bun at the back of the head, or a bald head with a fringe of hair above the ears." } },
    cap: { type: "boolean", default: true, label: { de: "Schiebermütze", en: "Flat cap" },
      describe: { de: "Eine flache Schiebermütze aus Tuch in der Hosenfarbe, mit dem Schirm nach vorn.", en: "A flat cloth cap in the trouser colour with its peak to the front." } },
    spectacles: { type: "boolean", default: false, label: { de: "Brille", en: "Spectacles" },
      describe: { de: "Eine schmale Brille mit grauem Rand für die feine Arbeit an den Nähten.", en: "Narrow grey-rimmed spectacles for the fine work on the seams." } },
    awl: { type: "boolean", default: true, label: { de: "Ahle", en: "Awl" },
      describe: { de: "Eine Tasche vorn auf der Schürze, aus der der Holzgriff einer Ahle ragt.", en: "A pocket on the front of the apron with the wooden handle of an awl sticking out." } },
    skin: { type: "color", default: "#e0b08a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a28", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder grau.", en: "Colour of the hair: brown, black, blond or grey." } },
    shirt: { type: "color", default: "#d8d0bc", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemdes, meist ein ungefärbtes Leinen, Weiß oder ein helles Blau.", en: "Colour of the shirt, usually undyed linen, white or a pale blue." } },
    apron: { type: "color", default: "#7a4a2a", label: { de: "Schürze", en: "Apron" },
      describe: { de: "Farbe der Lederschürze bis über die Knie: Braun, Ocker oder Schwarz.", en: "Colour of the leather apron reaching below the knees: brown, tan or black." } },
    shoe: { type: "color", default: "#2e2420", label: { de: "Schuh", en: "Shoe" },
      describe: { de: "Farbe des Schuhs in der Hand, mit der Sohle nach oben: Schwarz, Braun oder Ochsenblut.", en: "Colour of the shoe in the hand, sole up: black, brown or oxblood." } },
    trousers: { type: "color", default: "#4a4a52", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose und der Mütze; die Schuhe an den Füßen sind ein dunklerer Ton davon.", en: "Colour of the trousers and the cap; the shoes on the feet are a darker shade of it." } },
  },
  presets: {
    cobbler: { label: { de: "Schuster", en: "Cobbler" }, values: { hair: "short" } },
    "shoemaker-woman": { label: { de: "Schuhmacherin", en: "Shoemaker" }, values: { hair: "bun", hairColour: "#8a5a30", cap: false, apron: "#a0703a", shoe: "#6a2a24", shirt: "#c8d4e4" } },
    "master-cobbler": { label: { de: "Schustermeister", en: "Master cobbler" }, values: { hair: "bald", build: "stout", hairColour: "#b8b4ac", cap: false, spectacles: true, apron: "#3a2a22", trousers: "#2e2e2e" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "hammer", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schurz = ramp(p.apron), schuh = ramp(p.shoe), hose = ramp(p.trousers);
    const SCHUH = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // The hair on a head whose left column is x and width w (front w = 10, side w = 9)
    const frisur = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.hair === "bald") {
        if (seite) b.part(x, 8 + y, 2, 3, haar);
        else { b.rect(x, 8 + y, 1, 3, haar.base); b.rect(x + w - 1, 8 + y, 1, 3, haar.base); if (hinten) b.rect(x + 1, 10 + y, w - 2, 3, haar.base); }
        return;
      }
      if (!p.cap) b.part(x, 5 + y, w, 3, haar, true);
      if (seite) b.part(x, 8 + y, 2, 3, haar);
      if (p.hair === "bun") {
        if (seite) b.part(x - 2, 7 + y, 3, 3, haar, true);
        else if (!p.cap || hinten) b.part(x + w / 2 - 2, p.cap ? 7 + y : 3 + y, 4, 3, haar, true);
      }
    };
    // The flat cap: a crown over the head, the peak sticking out at the front
    const muetze = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (!p.cap) return;
      b.rect(x + 1, 4 + y, w - 2, 1, hose.base);
      b.rect(x, 5 + y, w, 2, hose.base);
      b.rect(x, 6 + y, w, 1, hose.dark);
      if (seite) b.rect(x + w, 6 + y, 2, 1, hose.deep);
      else if (!hinten) b.rect(x + 1, 7 + y, w - 2, 1, hose.deep);
    };
    // An arm with the sleeve rolled to the elbow: sleeve, forearm and hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 3, hemd);
      b.rect(x, y + 3, 2, 3, haut.base); b.rect(x, y + 6, 2, 1, haut.dark);
    };
    // The shoe held sole up from the side, toe to the right: sole and heel on top, the upper below, deepest at the heel
    const schuhSeite = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 6, 1, HOLZ.base); b.rect(x, y - 1, 2, 1, HOLZ.base);
      b.rect(x, y + 1, 6, 1, schuh.base); b.rect(x, y + 2, 4, 1, schuh.base); b.rect(x, y + 3, 2, 1, schuh.base);
    };
    // The hammer: a handle of n pixels from the hand at (x, y) along dx, dy, then the iron head across it
    const hammer = (b: Pixels, x: number, y: number, dx: number, dy: number, n: number) => {
      for (let i = 1; i <= n; i++) b.set(x + dx * i, y + dy * i, HOLZ.base);
      const hx = x + dx * (n + 1), hy = y + dy * (n + 1);
      if (dx !== 0) b.rect(hx, hy - 1, 1, 3, STAHL.base); else b.rect(hx - 1, hy, 3, 1, STAHL.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", klopfen = animation === "hammer";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUH); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, hemd);
      // The leather apron: the bib on the chest, the skirt from the waist to below the knees
      b.rect(13 + k, 17 + hub, 2, 4, schurz.base);
      b.part(9 - k, 21 + hub, 7 + 2 * k, 6 - hub, schurz);
      b.set(12, 16 + hub, schurz.dark);
      if (p.awl) { b.rect(14 + k, 23 + hub, 2, 2, schurz.dark); b.set(14 + k, 22 + hub, HOLZ.base); }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (p.spectacles) { b.set(16, 11 + hub, STAHL.base); b.rect(12, 11 + hub, 3, 1, hose.light); }
      frisur(b, 9, 9, hub, true, false);
      muetze(b, 9, 9, hub, true, false);
      if (!klopfen) { arm(b, 11, 16 + hub); return b; }
      // Hammering: the far hand holds the shoe sole up before the waist, the near hand lifts the hammer and strikes
      schuhSeite(b, 15, 20);
      b.part(16, 22, 2, 2, haut);
      b.part(11, 16, 2, 3, hemd);
      if (f % 2 === 0) { b.rect(13, 17, 3, 1, haut.base); b.rect(16, 16, 2, 2, haut.base); hammer(b, 18, 16, 0, -1, 2); }
      else { b.rect(13, 18, 3, 2, haut.base); b.rect(16, 18, 1, 1, haut.dark); hammer(b, 16, 18, 1, 0, 1); }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", klopfen = animation === "hammer";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUH); b.part(12, 28 + rechts, 4, 3, SCHUH);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, hemd);
      if (!hinten) {
        // The bib with its neck strap, the skirt down to below the knees
        b.rect(9, 16 + hub, 1, 1, schurz.dark); b.rect(14, 16 + hub, 1, 1, schurz.dark);
        b.part(9, 17 + hub, 6, 4, schurz);
        b.part(7 - k, 21 + hub, 10 + 2 * k, 6 - hub, schurz);
        b.rect(7 - k, 21 + hub, 10 + 2 * k, 1, schurz.dark);
        if (p.awl) { b.rect(13, 23 + hub, 3, 2, schurz.dark); b.rect(14, 20 + hub, 1, 3, HOLZ.base); }
      } else {
        // The straps cross on the back and tie at the waist
        for (let i = 0; i < 5; i++) { b.set(8 + i, 16 + i + hub, schurz.dark); b.set(15 - i, 16 + i + hub, schurz.dark); }
        b.rect(7 - k, 21 + hub, 10 + 2 * k, 1, schurz.dark); b.rect(11, 21 + hub, 2, 2, schurz.base);
        b.rect(7 - k, 24 + hub, 1, 3 - hub, schurz.base); b.rect(16 + k, 24 + hub, 1, 3 - hub, schurz.base);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.spectacles) { for (const x of [8, 10, 13, 15]) b.set(x, 11 + hub, hose.light); b.rect(11, 10 + hub, 2, 1, hose.light); }
      } else if (p.hair !== "bald") b.rect(7, 7 + hub, 10, 6, haar.base);
      frisur(b, 7, 10, hub, false, hinten);
      muetze(b, 7, 10, hub, false, hinten);
      // The hammer hand is on the left as seen from the front; the shoe lies in the other
      const sx = hinten ? 17 + k : 5 - k, kx = hinten ? 5 - k : 17 + k;
      if (!klopfen || hinten) {
        const aus = klopfen && f % 2 === 0 ? 2 : 0;
        arm(b, kx, 16 + hub);
        arm(b, sx, 16 + hub - aus);
        return b;
      }
      // Hammering: the shoe lies sole up across the far hand before the apron, the hammer rises and falls on it
      b.part(kx, 16, 2, 3, hemd);
      b.rect(kx - 7, 19, 7, 1, HOLZ.base); b.rect(kx - 7, 18, 2, 1, HOLZ.base); b.rect(kx - 7, 20, 6, 1, schuh.base); b.rect(kx - 7, 21, 3, 1, schuh.base);
      b.rect(kx - 1, 19, 2, 2, haut.base); b.rect(kx - 1, 21, 2, 1, haut.dark);
      b.part(sx, 16, 2, 3, hemd);
      if (f % 2 === 0) { b.rect(sx, 14, 2, 2, haut.base); hammer(b, sx, 14, 0, -1, 2); }
      else { b.rect(sx, 19, 2, 1, haut.base); b.rect(sx + 1, 17, 3, 2, haut.base); hammer(b, sx + 3, 17, 1, 0, 2); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
