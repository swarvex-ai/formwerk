import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2a30"), GLAS = hex("#c8d8e0"), KRAGEN = hex("#ece8e0");
const KETTE = hex("#d0a848"), STIEL = hex("#a07848");

export const librarian = defineSprite({
  id: "librarian", category: "characters",
  title: { de: "Bibliothekarin", en: "Librarian" },
  description: {
    de: "Eine Bibliothekarin in einer geknöpften Strickjacke mit weißem Kragen, mit einer Brille an einer goldenen Kette, die einen Stapel Bücher vor sich trägt oder einen Stempel in der Hand hält. Bei der Arbeit hebt sie das oberste Buch an, drückt den Stempel auf oder greift mit leeren Händen nach oben in ein Regal. Statur, Frisur, Brille, was sie trägt, Zahl der Bücher, Rock oder Hose, dazu Haut-, Haar-, Jacken-, Rock- und Buchfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A librarian in a buttoned cardigan with a white collar, with glasses on a gold chain, carrying a stack of books before her or holding a rubber stamp. At work she lifts the top book, presses the stamp down or, with empty hands, reaches up to a shelf. Build, hair style, glasses, what she carries, number of books, skirt or trousers, plus skin, hair, cardigan, skirt and book colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun"], default: "bun", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare oder ein Dutt: ein runder Haarknoten von etwa 4 × 3 Pixeln oben am Hinterkopf.", en: "Short hair or a bun: a round knot of hair of about 4 × 3 pixels at the top of the back of the head." } },
    glasses: { type: "choice", options: ["worn", "chain", "none"], default: "worn", label: { de: "Brille", en: "Glasses" },
      labels: { worn: { de: "auf der Nase", en: "worn" }, chain: { de: "an der Kette", en: "on the chain" }, none: { de: "keine", en: "none" } },
      describe: { de: "Auf der Nase: eine Brille mit dunklem Rahmen, deren goldene Kette neben den Wangen zum Hals hängt. An der Kette: die Brille hängt vor der Brust. Keine: ohne Brille und Kette.", en: "Worn: glasses with a dark frame whose gold chain hangs beside the cheeks to the neck. On the chain: the glasses hang before the chest. None: no glasses and no chain." } },
    carry: { type: "choice", options: ["books", "stamp", "none"], default: "books", label: { de: "In der Hand", en: "Carries" },
      labels: { books: { de: "Bücherstapel", en: "stack of books" }, stamp: { de: "Stempel", en: "stamp" }, none: { de: "nichts", en: "nothing" } },
      describe: { de: "Bücherstapel: sie hält einen Stapel Bücher mit beiden Händen vor dem Bauch. Stempel: ein hölzerner Stempel von etwa 3 × 3 Pixeln in einer Hand. Nichts: die Hände hängen frei.", en: "Stack of books: she holds a stack of books in both hands before her waist. Stamp: a wooden rubber stamp of about 3 × 3 pixels in one hand. Nothing: the hands hang free." } },
    books: { type: "integer", min: 1, max: 3, default: 3, label: { de: "Bücher", en: "Books" },
      describe: { de: "Wie viele Bücher im Stapel liegen, jedes 2 Pixel dick: 1 ein einzelnes Buch, 3 ein hoher Stapel bis zur Brust.", en: "How many books lie in the stack, each 2 pixels thick: 1 a single book, 3 a tall stack up to the chest." } },
    skirt: { type: "boolean", default: true, label: { de: "Rock", en: "Skirt" },
      describe: { de: "An: ein langer Rock bis kurz über die Schuhe. Aus: eine Hose mit zwei Beinen.", en: "On: a long skirt down to just above the shoes. Off: trousers with two legs." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#8a8a88", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: grau, braun, schwarz oder blond.", en: "Colour of the hair: grey, brown, black or blond." } },
    cardigan: { type: "color", default: "#7a5a7a", label: { de: "Strickjacke", en: "Cardigan" },
      describe: { de: "Farbe der Strickjacke und der Ärmel, etwa Malve, Senfgelb oder Flaschengrün.", en: "Colour of the cardigan and sleeves, such as mauve, mustard or bottle green." } },
    bottom: { type: "color", default: "#4a4a5a", label: { de: "Rock oder Hose", en: "Skirt or trousers" },
      describe: { de: "Farbe des Rocks oder der Hose, etwa Anthrazit, Marine oder Tweedbraun.", en: "Colour of the skirt or trousers, such as charcoal, navy or tweed brown." } },
    bookColour: { type: "color", default: "#8a2a2a", label: { de: "Buchfarbe", en: "Book colour" },
      describe: { de: "Farbe der Bucheinbände im Stapel, etwa Rot, Blau oder Grün; jedes zweite Buch ist etwas heller.", en: "Colour of the book covers in the stack, such as red, blue or green; every other book is a shade lighter." } },
  },
  presets: {
    librarian: { label: { de: "Bibliothekarin", en: "Librarian" }, values: { carry: "books" } },
    desk: { label: { de: "An der Ausleihe", en: "At the desk" }, values: { carry: "stamp", glasses: "chain", hair: "short", cardigan: "#b08a3a", hairColour: "#4a3020" } },
    archivist: { label: { de: "Archivar", en: "Archivist" }, values: { skirt: false, hair: "short", build: "stout", books: 2, cardigan: "#3a5a4a", bottom: "#5a4a38", hairColour: "#d8d4cc" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.cardigan), unten = ramp(p.bottom), buch = ramp(p.bookColour);
    // The shoes come from the deepest shades of the skirt or trousers
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: unten.deep, light: unten.dark };
    const k = p.build === "stout" ? 1 : 0, dutt = p.hair === "bun", stapel = p.carry === "books", stempel = p.carry === "stamp";
    // One book of the stack lying flat, w wide. Stacks alternate: every other book shows its light page edges between
    // the covers, the others lie one pixel further right and show a lighter spine with a gold title
    const liegend = (b: Pixels, x: number, y: number, w: number, i: number) => {
      if (i % 2 === 0) { b.rect(x, y, w, 1, buch.base); b.rect(x, y + 1, w, 1, buch.dark); b.rect(x + 1, y + 1, w - 2, 1, KRAGEN); }
      else { b.rect(x + 1, y, w - 1, 1, buch.light); b.rect(x + 1, y + 1, w - 1, 1, buch.base); b.rect(x + (w >> 1), y + 1, 2, 1, KETTE); }
    };
    // The stamp upright: a round wooden knob, a neck and a dark rubber foot
    const stempelBild = (b: Pixels, x: number, y: number) => { b.rect(x, y, 2, 1, STIEL); b.set(x, y + 1, STIEL); b.rect(x - 1, y + 2, 3, 1, AUGE); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen && !stapel ? [-1, 0, 1, 0][f] : 0;
      if (p.skirt) {
        b.part(10 - schritt, 29, 4, 2, SCHUHE); b.part(11 + schritt, 29, 4, 2, SCHUHE);
        b.part(9 - k, 22 + hub, 7 + 2 * k, 7 - hub, unten);
      } else {
        const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
        bein(10 - schritt, { ...unten, base: unten.dark, light: unten.base });
        bein(11 + schritt, unten);
      }
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, jacke);
      b.set(14 + k, 16 + hub, KRAGEN); b.set(14 + k, 17 + hub, KRAGEN);
      b.set(14 + k, 19 + hub, jacke.light); b.set(14 + k, 21 + hub, jacke.light);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(11, 11 + hub, haut.dark);
      if (p.glasses === "worn") {
        b.rect(11, 10 + hub, 3, 1, AUGE);
        b.rect(14, 10 + hub, 3, 2, AUGE); b.set(16, 11 + hub, GLAS);
      } else if (p.glasses === "chain") {
        b.set(14 + k, 18 + hub, AUGE); b.set(15 + k, 18 + hub, GLAS); b.set(15 + k, 19 + hub, AUGE);
        b.set(13 + k, 17 + hub, KETTE);
      }
      b.set(15, 11 + hub, AUGE);
      b.part(9, 8 + hub, 1, 3, haar);
      b.rect(9, 6 + hub, 9, 2, haar.base);
      if (dutt) b.part(7, 5 + hub, 4, 3, haar, true);
      if (stapel) {
        // Upper arm down the side, forearm forward under the stack, the hand at its front; at work the top book lifts
        const auf = arbeit ? [0, 1, 2, 1][f] : 0, unterkante = 23 + hub;
        b.part(11, 16 + hub, 2, 5, jacke); b.rect(12, 21 + hub, 4, 2, jacke.dark);
        for (let i = 0; i < p.books; i++) liegend(b, 13 + k, unterkante - 2 * (i + 1) - (i === p.books - 1 ? auf : 0), 6, i);
        b.part(18 + k, 20 + hub, 2, 2, haut);
      } else if (stempel && arbeit) {
        // The forearm reaches forward; the stamp lifts and comes down on the desk height
        const h = [2, 3, 1, 0][f];
        b.part(11, 16, 2, 3, jacke); b.rect(12, 18, 3, 2, jacke.dark); b.part(15, 17 - h + 1, 2, 2, haut);
        stempelBild(b, 15, 19 - h + 1);
      } else if (arbeit) {
        // Empty hands: the forearm reaches forward and up to a shelf
        const s = [0, 1, 2, 1][f];
        b.part(11, 16, 2, 3, jacke); b.rect(13, 17 - s, 2, 2, jacke.dark); b.part(15, 16 - 2 * s, 2, 2, haut);
      } else {
        if (stempel) stempelBild(b, 12 + schwung, 23 + hub);
        b.part(11 + schwung, 16 + hub, 2, 5, jacke); b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, jacke); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      if (p.skirt) b.part(7 - k, 22 + hub, 10 + 2 * k, 7 - hub, unten);
      else { b.part(8, 24 + links, 4, 5, unten); b.part(12, 24 + rechts, 4, 5, unten); }
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, jacke);
      if (!hinten) {
        b.rect(10, 16 + hub, 4, 1, KRAGEN); b.set(11, 17 + hub, KRAGEN); b.set(12, 17 + hub, KRAGEN);
        for (const y of [19, 21]) b.set(11, y + hub, jacke.light);
        if (p.glasses === "chain") {
          // The glasses hang from the chain before the chest
          b.set(8, 16 + hub, KETTE); b.set(15, 16 + hub, KETTE); b.set(9, 17 + hub, KETTE); b.set(14, 17 + hub, KETTE);
          b.set(9, 18 + hub, KETTE); b.set(14, 18 + hub, KETTE);
          b.rect(9, 19 + hub, 2, 2, AUGE); b.rect(13, 19 + hub, 2, 2, AUGE); b.rect(11, 19 + hub, 2, 1, AUGE);
          b.set(10, 20 + hub, GLAS); b.set(13, 20 + hub, GLAS);
        }
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.base);
        if (p.glasses === "worn") {
          // A dark rim above light lenses with the eyes in them; the chain hangs from the ends past the cheeks
          b.rect(8, 10 + hub, 8, 1, AUGE); b.rect(8, 11 + hub, 3, 1, GLAS); b.rect(13, 11 + hub, 3, 1, GLAS);
          for (const y of [11, 12, 13, 14, 15]) { b.set(6, y + hub, KETTE); b.set(17, y + hub, KETTE); }
        }
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        if (dutt) b.part(10, 3 + hub, 4, 3, haar, true);
      } else {
        b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
        if (dutt) b.part(10, 4 + hub, 4, 4, haar, true);
        if (p.glasses !== "none") { b.set(7, 14 + hub, KETTE); b.set(16, 14 + hub, KETTE); b.rect(8, 15 + hub, 8, 1, KETTE); }
      }
      if (stapel) {
        // Both arms bend in to hold the stack before the waist; at work the top book lifts. From behind only the
        // elbows show
        const auf = arbeit ? [0, 1, 2, 1][f] : 0, ellbogen = auf ? 1 : 0;
        b.part(5 - k, 16 + hub - ellbogen, 2, 6, jacke); b.part(17 + k, 16 + hub - ellbogen, 2, 6, jacke);
        if (!hinten) {
          for (let i = 0; i < p.books; i++) liegend(b, 8, 24 + hub - 2 * (i + 1) - (i === p.books - 1 ? auf : 0), 8, i);
          b.part(6 - k, 21 + hub, 2 + k, 2, haut); b.part(16, 21 + hub, 2 + k, 2, haut);
        } else { b.part(5 - k, 22 + hub - ellbogen, 2, 1, jacke); b.part(17 + k, 22 + hub - ellbogen, 2, 1, jacke); }
      } else {
        // The stamp hand is on the right of the image (from behind on the left)
        const stempelX = hinten ? 5 - k : 17 + k, freiX = hinten ? 17 + k : 5 - k;
        const h = stempel && arbeit ? [2, 3, 1, 0][f] : -1, s = !stempel && arbeit ? [0, 1, 2, 1][f] : 0;
        if (h >= 0) {
          // The forearm comes up before the body, the stamp below the hand presses down
          b.part(stempelX, 16, 2, 3, jacke); b.part(hinten ? stempelX + 1 : stempelX - 2, 18 - h, 3, 2, haut);
          if (!hinten) stempelBild(b, stempelX - 1, 20 - h);
        } else if (s) {
          // Empty hands: the arm reaches up beside the head to a shelf
          const y = s === 1 ? 12 : 9;
          b.part(stempelX, 16, 2, 2, jacke); b.part(stempelX, y + 2, 2, 16 - y - 2, jacke); b.part(stempelX, y, 2, 2, haut);
        } else {
          if (stempel) stempelBild(b, hinten ? stempelX : stempelX + 1, 23 + hub + (gehen && f === 0 ? 1 : 0));
          arm(stempelX, gehen && f === 0 ? 1 : 0);
        }
        arm(freiX, gehen && f === 2 ? 1 : 0);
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
