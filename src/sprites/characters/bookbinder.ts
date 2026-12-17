import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const PAPIER = hex("#f1e9d2");

export const bookbinder = defineSprite({
  id: "bookbinder", category: "characters",
  title: { de: "Buchbinder", en: "Bookbinder" },
  description: {
    de: "Eine Buchbinderin oder ein Buchbinder mit hochgekrempelten Ärmeln, einer Latzschürze, einer kurzen Schürze oder nur im Hemd, mit kurzem Haar, einem Dutt oder einer Glatze, mit Schnurrbart, kurzem Bart oder glatt rasiert und auf Wunsch mit einer runden Brille. Bei der Arbeit steht die Figur neben einem Stapel Bücher, näht einen gefalzten Bogen mit Nadel und Faden und klopft dann mit einem Hammer den Rücken eines Buchs rund. Statur, Schürze, Frisur, Bart, Brille, dazu Haut-, Haar-, Hemd-, Schürzen-, Hosen- und Einbandfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A bookbinder with rolled-up sleeves, a bib apron, a short apron or the shirt alone, with short hair, a bun or a bald head, a moustache, a short beard or clean-shaven, and optionally round spectacles. At work they stand beside a stack of books, sew a folded section with a needle and thread, then round the spine of a book with a hammer. Build, apron, hair, beard, spectacles, plus skin, hair, shirt, apron, trouser and cover colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    apron: { type: "choice", options: ["bib", "waist", "none"], default: "bib", label: { de: "Schürze", en: "Apron" },
      labels: { bib: { de: "Latzschürze", en: "bib apron" }, waist: { de: "kurze Schürze", en: "short apron" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Latzschürze von der Brust bis zu den Knien mit einem Band um den Hals, eine kurze Schürze vom Gürtel bis zu den Knien oder nur das Hemd.", en: "A bib apron from the chest to the knees with a strap round the neck, a short apron from the belt to the knees, or the shirt alone." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, hochgestecktes Haar mit einem Dutt am Hinterkopf oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, hair put up in a bun at the back of the head, or a bald head with a fringe of hair above the ears." } },
    beard: { type: "choice", options: ["none", "moustache", "short"], default: "none", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Glatt rasiert, ein Schnurrbart über dem Mund oder ein kurzer Bart ums Kinn, in der Haarfarbe.", en: "Clean-shaven, a moustache over the mouth or a short beard round the chin, in the hair colour." } },
    spectacles: { type: "boolean", default: true, label: { de: "Brille", en: "Spectacles" },
      describe: { de: "Eine runde Brille mit hellen Gläsern und dunkler Fassung auf der Nase.", en: "Round spectacles with light lenses and a dark frame on the nose." } },
    skin: { type: "color", default: "#e0a888", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Unterarmen, von hell bis dunkel.", en: "Skin colour of face and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a30", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: #6a4a30 Braun, #2a2224 Schwarz, #c8a060 Blond, #a8a49c Grau.", en: "Colour of hair and beard: #6a4a30 brown, #2a2224 black, #c8a060 blond, #a8a49c grey." } },
    shirt: { type: "color", default: "#e0dcd0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #e0dcd0 Weiß, #8aa0b8 Hellblau, #6a8a5a Salbeigrün.", en: "Colour of the shirt with rolled-up sleeves: #e0dcd0 white, #8aa0b8 light blue, #6a8a5a sage green." } },
    apronColour: { type: "color", default: "#4a5a6a", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze aus Leinen oder Leder: #4a5a6a Blaugrau, #6a4a30 Leder, #8a7a5a Leinen.", en: "Colour of the linen or leather apron: #4a5a6a blue grey, #6a4a30 leather, #8a7a5a linen." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #3a3a40 Anthrazit, #5a4a3a Braun, #3a4458 Dunkelblau.", en: "Colour of the trousers, the shoes are darker: #3a3a40 charcoal, #5a4a3a brown, #3a4458 dark blue." } },
    cover: { type: "color", default: "#8a2a2a", label: { de: "Einband", en: "Cover" },
      describe: { de: "Farbe der Bucheinbände im Stapel und in der Hand: #8a2a2a Weinrot, #2a4a3a Dunkelgrün, #3a3a5a Nachtblau.", en: "Colour of the book covers in the stack and in the hand: #8a2a2a wine red, #2a4a3a dark green, #3a3a5a midnight blue." } },
  },
  presets: {
    "master-binder": { label: { de: "Buchbindermeister", en: "Master binder" }, values: { build: "stout", hair: "bald", beard: "short", hairColour: "#a8a49c", apronColour: "#6a4a30", trousers: "#5a4a3a" } },
    "restorer": { label: { de: "Restauratorin", en: "Restorer" }, values: { apron: "waist", hair: "bun", hairColour: "#2a2224", skin: "#8a5a3e", shirt: "#8aa0b8", apronColour: "#8a7a5a", cover: "#2a4a3a" } },
    "apprentice": { label: { de: "Lehrling", en: "Apprentice" }, values: { apron: "none", spectacles: false, hairColour: "#c8a060", shirt: "#6a8a5a", trousers: "#3a4458", cover: "#3a3a5a" } },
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
    const schurz = ramp(p.apronColour), band = ramp(p.cover);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, EISEN = h0.base, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm: the rolled-up sleeve, the bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 4, hemd); b.rect(x, y + 3, 2, 1, hemd.dark); b.part(x, y + 4, 2, 5, haut); };
    // A folded section held open at x, y: two cream leaves with the fold dark in the middle
    const bogen = (b: Pixels, x: number, y: number) => { b.rect(x, y, 5, 2, PAPIER); b.rect(x + 2, y, 1, 2, band.dark); };
    // A closed book standing on its fore edge at x, y: the cover with the spine on top, the page edge below
    const buch = (b: Pixels, x: number, y: number) => { b.rect(x, y, 4, 2, band.base); b.rect(x, y, 4, 1, band.dark); b.rect(x + 1, y + 2, 2, 1, PAPIER); };
    // The hammer: its iron head 2 wide at x, y, the handle down and back to the hand
    const hammer = (b: Pixels, x: number, y: number, s: number) => { b.rect(x, y, 2, 1, EISEN); b.set(x + (s > 0 ? 0 : 1), y + 1, AUGE); };
    // The stack of three books lying beside the feet, 6 wide from x: each a cover row over a row of page edges,
    // the spine closing the pages at one end, the spines alternating sides
    const stapel = (b: Pixels, x: number) => {
      for (let i = 0; i < 3; i++) {
        const y = 25 + 2 * i, xx = i === 0 ? x + 1 : x, w = i === 0 ? 5 : 6, c = i % 2 ? band.dark : band.base;
        b.rect(xx, y, w, 1, c); b.rect(xx, y + 1, w, 1, PAPIER); b.set(i % 2 ? xx + w - 1 : xx, y + 1, c);
      }
    };
    // Round spectacles from the front round the eye at x, y
    const brille = (b: Pixels, x: number, y: number) => {
      b.rect(x - 1, y, 3, 2, PAPIER); b.set(x, y, AUGE);
      b.rect(x - 1, y - 1, 3, 1, AUGE); b.rect(x - 1, y + 2, 3, 1, AUGE);
      b.set(x - 2, y, AUGE); b.set(x + 2, y, AUGE);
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
      if (hinten) b.rect(x, 7 + y, w, p.hair === "bun" ? 6 : 5, haar.base);
      else if (seite) b.part(x, 8 + y, 2, 3, haar);
      b.part(x, 4 + y, w, 3, haar, true); b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair === "bun") {
        // The bun at the back of the head: behind it from the side, on top from the front and from behind
        if (seite) { b.rect(x - 2, 5 + y, 3, 3, haar.base); b.set(x - 2, 7 + y, haar.dark); }
        else b.rect(x + Math.floor(w / 2) - 2, 2 + y, 4, 2, haar.base);
      }
    };
    // The torso with the bib apron or the short apron
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.apron === "none") return;
      if (hinten) {
        // From behind only the ties: crossed straps for the bib, a belt and a bow for both
        if (p.apron === "bib") { linie(b, x + 1, 16 + y, x + w - 2, 20 + y, schurz.dark); linie(b, x + w - 2, 16 + y, x + 1, 20 + y, schurz.dark); }
        b.rect(x, 21 + y, w, 1, schurz.dark); b.rect(x + Math.floor(w / 2) - 1, 22 + y, 1, 2, schurz.dark);
        return;
      }
      if (p.apron === "bib") {
        if (vorn) {
          // The bib over the chest on a strap round the neck, the skirt down to the knees
          const m = x + Math.floor(w / 2);
          b.part(m - 3, 18 + y, 6, 3, schurz); b.part(x + 1, 21 + y, w - 2, 7, schurz);
          b.set(m - 3, 17 + y, schurz.dark); b.set(m + 2, 17 + y, schurz.dark); b.set(m - 3, 16 + y, schurz.dark); b.set(m + 2, 16 + y, schurz.dark);
          b.rect(m - 2, 19 + y, 4, 1, schurz.dark);
        } else { b.part(x + w - 2, 17 + y, 3, 4, schurz); b.part(x + w - 2, 21 + y, 3, 7, schurz); }
        b.rect(x, 21 + y, w, 1, schurz.dark);
        return;
      }
      // A short apron from the belt to the knees
      if (vorn) b.part(x + 1, 21 + y, w - 2, 7, schurz);
      else b.part(x + w - 2, 21 + y, 3, 7, schurz);
      b.rect(x, 21 + y, w, 1, schurz.dark);
    };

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
      if (p.spectacles) { linie(b, 12, 10 + hub, 16, 10 + hub, AUGE); b.rect(16, 11 + hub, 1, 2, PAPIER); b.set(16, 13 + hub, AUGE); }
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      stapel(b, 17);
      b.part(11, 16, 2, 4, hemd);
      if (f < 2) {
        // Sewing: one hand holds the open section, the other pulls the needle and thread up out of the fold
        linie(b, 12, 20, 15, 21, haut.base); bogen(b, 16, 20);
        const y = 19 - 2 * f;
        linie(b, 12, 19, 16, y, haut.base); b.set(17, y - 1, EISEN); linie(b, 18, 20, 17, y, PAPIER);
        return b;
      }
      // Rounding: the book stands on the hand at the chest, the hammer comes down on its spine in frame 4
      linie(b, 12, 21, 16, 22, haut.base); buch(b, 16, 19);
      if (f === 2) { linie(b, 12, 19, 15, 15, haut.base); hammer(b, 16, 14, 1); }
      else { linie(b, 12, 19, 16, 17, haut.base); hammer(b, 17, 17, 1); }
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
        if (p.spectacles) { brille(b, 9, 11 + hub); brille(b, 14, 11 + hub); }
      }
      kopf(b, 7, 10, hub, false, hinten);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // Sleeves at the sides, the forearms bend in to the work at the chest
      b.part(5 - k, 16, 2, 4, hemd); b.part(17 + k, 16, 2, 4, hemd);
      // The stack of books stands beside the feet: on the right from the front, on the left from behind
      if (hinten) {
        stapel(b, 1);
        linie(b, 6 - k, 20, 8, 22, haut.base);
        linie(b, 17 + k, 20, 15, f < 2 ? 21 - 2 * (f % 2) : 19 + 2 * (f % 2), haut.base);
        return b;
      }
      stapel(b, 17);
      if (f < 2) {
        linie(b, 6 - k, 20, 8, 22, haut.base); bogen(b, 8, 22);
        const y = 20 - 2 * f;
        linie(b, 17 + k, 20, 14, y, haut.base); b.set(13, y - 1, EISEN); linie(b, 11, 22, 13, y, PAPIER);
        return b;
      }
      linie(b, 6 - k, 20, 9, 23, haut.base); buch(b, 9, 21);
      if (f === 2) { linie(b, 17 + k, 20, 15, 16, haut.base); hammer(b, 13, 15, -1); }
      else { linie(b, 17 + k, 20, 14, 19, haut.base); hammer(b, 11, 20, -1); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
