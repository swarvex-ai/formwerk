import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHUHE = ramp("#3a2a24"), AUGE = hex("#2a2a30"), GLAS = hex("#c8d8e0"), KRAGEN = hex("#ece8e0");
const STOCK = hex("#a07848");

export const teacher = defineSprite({
  id: "teacher", category: "characters",
  title: { de: "Lehrkraft", en: "Teacher" },
  description: {
    de: "Eine Lehrkraft in Jacke mit weißem Kragen und Hose, mit Brille, einem Zeigestock in der Hand und einem Buch unter dem Arm, die mit dem Stock nach vorn an die Tafel zeigt: Statur, Frisur, Brille, Zeigestock, Buch, dazu Haut-, Haar-, Jacken-, Hosen- und Buchfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A teacher in a jacket with a white collar and trousers, with glasses, a pointer in the hand and a book under the arm, who points forward at the board with the pointer: build, hair style, glasses, pointer, book, plus skin, hair, jacket, trouser and book colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun"], default: "bun", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare oder ein Dutt: ein runder Haarknoten von etwa 4 × 3 Pixeln oben am Hinterkopf.", en: "Short hair or a bun: a round knot of hair of about 4 × 3 pixels at the top of the back of the head." } },
    glasses: { type: "boolean", default: true, label: { de: "Brille", en: "Glasses" },
      describe: { de: "Eine Brille mit dunklem Rahmen und hellen Gläsern um beide Augen, von der Seite mit Bügel zum Ohr.", en: "Glasses with a dark frame and light lenses around both eyes, from the side with the arm to the ear." } },
    pointer: { type: "boolean", default: true, label: { de: "Zeigestock", en: "Pointer" },
      describe: { de: "Ein hölzerner Zeigestock von etwa 8 Pixeln in der Hand, der beim Zeigen schräg nach oben weist; ohne Stock zeigt der Finger.", en: "A wooden pointer of about 8 pixels in the hand that slants upward while pointing; without it the finger points." } },
    book: { type: "boolean", default: true, label: { de: "Buch", en: "Book" },
      describe: { de: "Ein Buch von etwa 3 × 5 Pixeln mit hellen Seitenkanten, unter den anderen Arm geklemmt.", en: "A book of about 3 × 5 pixels with light page edges, tucked under the other arm." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a4028", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, braun, schwarz oder blond, grau bei einer älteren Lehrkraft.", en: "Colour of the hair, brown, black or blond, grey for an older teacher." } },
    jacket: { type: "color", default: "#5a4a6a", label: { de: "Jacke", en: "Jacket" },
      describe: { de: "Farbe von Jacke und Ärmeln, etwa Pflaume, Tweedbraun oder Dunkelgrün.", en: "Colour of the jacket and sleeves, such as plum, tweed brown or dark green." } },
    trousers: { type: "color", default: "#33333c", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose.", en: "Colour of the trousers." } },
    bookColour: { type: "color", default: "#8a2a2a", label: { de: "Buchfarbe", en: "Book colour" },
      describe: { de: "Farbe des Bucheinbands, etwa Rot, Blau oder Grün.", en: "Colour of the book cover, such as red, blue or green." } },
  },
  presets: {
    teacher: { label: { de: "Lehrerin", en: "Schoolmistress" }, values: { hair: "bun" } },
    professor: { label: { de: "Professor", en: "Professor" }, values: { hair: "short", build: "stout", hairColour: "#9a9a98", jacket: "#6a5038", book: false } },
    young: { label: { de: "Junger Lehrer", en: "Young teacher" }, values: { hair: "short", glasses: false, jacket: "#3a5a4a", bookColour: "#2a4a7a", hairColour: "#2a2020" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "point", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.jacket), hose = ramp(p.trousers), buch = ramp(p.bookColour);
    const k = p.build === "stout" ? 1 : 0, dutt = p.hair === "bun";
    // The book seen from its spine side: cover with a column of light page edges
    const band = (b: Pixels, x: number, y: number, seiten: number) => { b.part(x, y, 3, 5, buch); b.rect(seiten, y + 1, 1, 3, KRAGEN); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", zeigen = animation === "point";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : zeigen ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The book under the far arm peeks out behind the back
      if (p.book) band(b, 7 - k, 17 + hub, 7 - k);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, jacke);
      b.set(14 + k, 16 + hub, KRAGEN); b.set(14 + k, 17 + hub, KRAGEN);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(11, 11 + hub, haut.dark);
      if (p.glasses) {
        b.rect(11, 10 + hub, 3, 1, AUGE);
        b.rect(14, 10 + hub, 3, 2, AUGE); b.set(15, 10 + hub, GLAS);
      }
      b.set(15, 11 + hub, AUGE);
      b.part(9, 8 + hub, 1, 3, haar);
      b.rect(9, 6 + hub, 9, 2, haar.base);
      if (dutt) b.part(7, 5 + hub, 4, 3, haar, true);
      const stufe = zeigen ? [0, 1, 2, 1][f] : 0;
      if (stufe) {
        // Forearm forward at chest height, the pointer (or the finger) slanting up toward the board
        b.part(11, 16, 2, 3, jacke); b.rect(12, 19, 3, 2, jacke.dark); b.part(15, 18, 1, 2, haut);
        const spitze = stufe === 1 ? [[16, 18], [17, 18], [18, 17], [19, 17], [20, 16], [21, 16]] : [[16, 17], [17, 16], [18, 15], [19, 14], [20, 13], [21, 12]];
        if (p.pointer) for (const [x, y] of spitze) b.set(x, y, STOCK);
        else b.set(16, stufe === 1 ? 18 : 17, haut.base);
      } else {
        // The pointer hangs from the hand along the leg
        if (p.pointer) b.rect(13 + schwung, 19 + hub, 1, 9, STOCK);
        b.part(11 + schwung, 16 + hub, 2, 5, jacke); b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", zeigen = animation === "point", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : zeigen ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, jacke); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, jacke);
      if (!hinten) { b.rect(10, 16 + hub, 4, 1, KRAGEN); b.set(11, 17 + hub, KRAGEN); b.set(12, 17 + hub, KRAGEN); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.base);
        if (p.glasses) {
          b.rect(8, 10 + hub, 3, 2, AUGE); b.rect(13, 10 + hub, 3, 2, AUGE); b.rect(11, 10 + hub, 2, 1, AUGE);
          b.set(9, 10 + hub, GLAS); b.set(14, 10 + hub, GLAS);
        }
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        if (dutt) b.part(10, 3 + hub, 4, 3, haar, true);
      } else {
        b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
        if (dutt) b.part(10, 4 + hub, 4, 4, haar, true);
      }
      // The pointer hand is on the right of the image (from behind on the left); the book arm on the other side
      const stockX = hinten ? 5 - k : 17 + k, buchX = hinten ? 17 + k : 5 - k;
      const stufe = zeigen ? [0, 1, 2, 1][f] : 0;
      if (stufe) {
        // The pointer arm comes up beside the head, the pointer straight up above the hand
        const y = stufe === 1 ? 12 : 9;
        b.part(stockX, 16, 2, 2, jacke); b.part(stockX, y + 2, 2, 16 - y - 2, jacke); b.part(stockX, y, 2, 2, haut);
        if (p.pointer) b.rect(hinten ? stockX : stockX + 1, y - 7, 1, 7, STOCK);
        else b.set(hinten ? stockX : stockX + 1, y - 1, haut.base);
      } else {
        if (p.pointer) b.rect(hinten ? stockX : stockX + 1, 21 + hub, 1, 8, STOCK);
        arm(stockX, gehen && f === 0 ? 1 : 0);
      }
      arm(buchX, gehen && f === 2 ? 1 : 0);
      if (p.book) band(b, hinten ? buchX : buchX - 1, 18 + hub, hinten ? buchX + 2 : buchX - 1);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
