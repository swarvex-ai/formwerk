import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = ramp("#b8bec8"), PAPIER = ramp("#e6e0cc"), BAND = ramp("#a83a3a");

export const printer = defineSprite({
  id: "printer", category: "characters",
  title: { de: "Drucker", en: "Printer" },
  description: {
    de: "Ein Buchdrucker mit aufgekrempelten Ärmeln und langer Schürze, der die Hände hängen lässt oder Lettern in einen Winkelhaken setzt: Statur, Frisur, Papiermütze, Ärmelhalter, Druckerschwärze an Schürze und Fingern, dazu Haut-, Haar-, Hemd-, Schürzen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A letterpress printer with rolled-up sleeves and a long apron who stands with hands hanging or sets type into a composing stick: build, hair, paper hat, sleeve garters, printing ink on apron and fingers, plus skin, hair, shirt, apron and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, ein Haarknoten am Hinterkopf oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, a bun at the back of the head, or a bald head with a fringe of hair above the ears." } },
    paperHat: { type: "boolean", default: true, label: { de: "Papiermütze", en: "Paper hat" },
      describe: { de: "Eine gefaltete Mütze aus Zeitungspapier mit Druckzeilen, wie Drucker sie gegen Farbe und Staub trugen.", en: "A cap folded from newspaper with lines of print, as printers wore it against ink and dust." } },
    garters: { type: "boolean", default: true, label: { de: "Ärmelhalter", en: "Sleeve garters" },
      describe: { de: "Ein rotes Band um jeden Oberarm, das die aufgekrempelten Ärmel hält.", en: "A red band round each upper arm that holds the rolled-up sleeves." } },
    inked: { type: "boolean", default: true, label: { de: "Druckerschwärze", en: "Printing ink" },
      describe: { de: "Schwarze Farbflecken auf der Schürze und schwarze Fingerspitzen von der Druckerschwärze.", en: "Black stains on the apron and black fingertips from the printing ink." } },
    skin: { type: "color", default: "#e0b08a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a28", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder grau.", en: "Colour of the hair: brown, black, blond or grey." } },
    shirt: { type: "color", default: "#d8dce4", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemdes, meist Weiß, ein helles Blau oder ein helles Grau.", en: "Colour of the shirt, usually white, a pale blue or a light grey." } },
    apron: { type: "color", default: "#8a7a5a", label: { de: "Schürze", en: "Apron" },
      describe: { de: "Farbe der langen Schürze bis über die Knie: Segeltuch in Beige, Grau, Blau oder Braun.", en: "Colour of the long apron reaching below the knees: canvas in beige, grey, blue or brown." } },
    trousers: { type: "color", default: "#3a3a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe sind ein dunklerer Ton davon.", en: "Colour of the trousers; the shoes are a darker shade of it." } },
  },
  presets: {
    printer: { label: { de: "Drucker", en: "Printer" }, values: { hair: "short" } },
    compositor: { label: { de: "Setzerin", en: "Compositor" }, values: { hair: "bun", hairColour: "#2a2420", paperHat: false, inked: false, shirt: "#c8d4e4", apron: "#4a5a6a" } },
    "master-printer": { label: { de: "Druckermeister", en: "Master printer" }, values: { hair: "bald", build: "stout", hairColour: "#b8b4ac", garters: false, apron: "#5a4a3a", trousers: "#2e2e2e" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "set", frames: 4, fps: 4, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schurz = ramp(p.apron), hose = ramp(p.trousers);
    const SCHUH = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep, TINTE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // The hair on a head whose left column is x and width w (front w = 10, side w = 9)
    const frisur = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.hair === "bald") {
        if (seite) b.part(x, 8 + y, 2, 3, haar);
        else { b.rect(x, 8 + y, 1, 3, haar.base); b.rect(x + w - 1, 8 + y, 1, 3, haar.base); if (hinten) b.rect(x + 1, 10 + y, w - 2, 3, haar.base); }
        return;
      }
      if (!p.paperHat) b.part(x, 5 + y, w, 3, haar, true);
      if (seite) b.part(x, 8 + y, 2, 3, haar);
      if (p.hair === "bun") {
        if (seite) b.part(x - 2, 6 + y, 3, 3, haar, true);
        else if (!p.paperHat || hinten) b.part(x + w / 2 - 2, p.paperHat ? 6 + y : 3 + y, 4, 3, haar, true);
      }
    };
    // The folded paper hat: a band over the brow and a peak above it, with lines of print
    const muetze = (b: Pixels, x: number, w: number, y: number, seite: boolean) => {
      if (!p.paperHat) return;
      b.rect(x - 1, 6 + y, w + 2, 1, PAPIER.base);
      if (seite) { b.rect(x, 5 + y, w, 1, PAPIER.base); b.rect(x + 1, 4 + y, w - 2, 1, PAPIER.base); b.rect(x + 3, 3 + y, w - 6, 1, PAPIER.base); }
      else { b.rect(x, 5 + y, w, 1, PAPIER.base); b.rect(x + 1, 4 + y, w - 2, 1, PAPIER.base); b.rect(x + 2, 3 + y, w - 4, 1, PAPIER.base); b.rect(x + 3, 2 + y, w - 6, 1, PAPIER.base); }
      for (let i = x + 2; i < x + w - 2; i += 2) b.set(i, 5 + y, hose.light);
    };
    // An arm with the sleeve rolled to the elbow: sleeve, garter, forearm and hand, fingertips inked
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 3, hemd);
      if (p.garters) b.rect(x, y + 1, 2, 1, BAND.base);
      b.rect(x, y + 3, 2, 2, haut.base); b.rect(x, y + 5, 2, 1, haut.dark);
      if (p.inked) b.rect(x, y + 6, 2, 1, TINTE); else b.rect(x, y + 6, 2, 1, haut.dark);
    };
    const flecken = (b: Pixels, pts: [number, number][]) => { if (p.inked) for (const [x, y] of pts) b.set(x, y, TINTE); };
    // The composing stick from the side: a steel bar with a lip at its end and the letters set in it
    const winkel = (b: Pixels, x: number, y: number, n: number) => { b.rect(x, y, 5, 1, STAHL.light); b.set(x + 4, y - 1, STAHL.light); for (let i = 0; i < n; i++) b.set(x + 3 - i, y - 1, hose.light); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", setzen = animation === "set";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUH); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, hemd);
      // The apron: the bib on the chest, the skirt from the waist to below the knees
      b.rect(13 + k, 17 + hub, 2, 4, schurz.base);
      b.part(9 - k, 21 + hub, 7 + 2 * k, 6 - hub, schurz);
      b.set(12, 16 + hub, schurz.dark);
      flecken(b, [[14 + k, 23 + hub], [12, 25 + hub]]);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      frisur(b, 9, 9, hub, true, false);
      muetze(b, 9, 9, hub, true);
      if (!setzen) { arm(b, 11, 16 + hub); return b; }
      // Setting type: the far hand holds the stick before the chest, the near hand reaches for a letter and sets it
      winkel(b, 15, 20, f >= 2 ? 2 : 1);
      b.part(16, 20, 2, 2, haut);
      if (f < 2) { b.part(11, 16, 2, 3, hemd); if (p.garters) b.rect(11, 17, 2, 1, BAND.base); b.rect(13, 17, 4, 2, haut.base); b.rect(17, 17 - (f % 2), 2, 2, haut.dark); b.set(18, 16 - (f % 2), hose.light); }
      else { b.part(11, 16, 2, 3, hemd); if (p.garters) b.rect(11, 17, 2, 1, BAND.base); b.rect(13, 18, 3, 2, haut.base); b.rect(16, 18, 2, 1, haut.dark); }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", setzen = animation === "set";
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
        flecken(b, [[10, 23 + hub], [14, 19 + hub], [13, 25 + hub]]);
      } else {
        // The straps cross on the back and tie in a bow at the waist
        for (let i = 0; i < 5; i++) { b.set(8 + i, 16 + i + hub, schurz.dark); b.set(15 - i, 16 + i + hub, schurz.dark); }
        b.rect(7 - k, 21 + hub, 10 + 2 * k, 1, schurz.dark); b.rect(11, 21 + hub, 2, 2, schurz.base);
        b.rect(7 - k, 24 + hub, 1, 3 - hub, schurz.base); b.rect(16 + k, 24 + hub, 1, 3 - hub, schurz.base);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      } else if (p.hair !== "bald") b.rect(7, 7 + hub, 10, 6, haar.base);
      frisur(b, 7, 10, hub, false, hinten);
      muetze(b, 7, 10, hub, false);
      // The near hand is on the left as seen from the front; the stick lies in the other
      const sx = hinten ? 17 + k : 5 - k, kx = hinten ? 5 - k : 17 + k;
      if (!setzen || hinten) {
        const aus = setzen && f % 2 === 1 ? 1 : 0;
        arm(b, kx, 16 + hub);
        arm(b, sx, 16 + hub - aus);
        return b;
      }
      // Setting type: the stick lies across the far hand before the apron, the near hand lifts a letter and sets it
      b.part(kx, 16, 2, 3, hemd); if (p.garters) b.rect(kx, 17, 2, 1, BAND.base);
      b.rect(kx - 6, 20, 6, 1, STAHL.light); b.rect(kx - 6, 21, 6, 1, AUGE); b.set(kx - 6, 19, STAHL.light);
      for (let i = 0; i < (f >= 2 ? 2 : 1); i++) b.set(kx - 5 + i, 19, hose.light);
      b.rect(kx - 1, 19, 2, 2, haut.base); b.rect(kx - 1, 21, 2, 1, p.inked ? TINTE : haut.dark);
      b.part(sx, 16, 2, 3, hemd); if (p.garters) b.rect(sx, 17, 2, 1, BAND.base);
      if (f < 2) { b.rect(sx, 19, 2, 1, haut.base); b.rect(sx + 1, 18 - f, 3, 2, haut.base); b.rect(sx + 1, 20 - f, 3, 1, haut.dark); b.set(sx + 4, 18 - f, hose.light); }
      else { b.rect(sx, 19, 5, 1, haut.base); b.rect(sx, 20, 5, 1, haut.dark); b.set(sx + 5, 20, p.inked ? TINTE : haut.dark); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
