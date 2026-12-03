import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SEHNE = hex("#ecece4"), SCHAFT = hex("#d8b880"), FEDER = hex("#d83828");

export const archer = defineSprite({
  id: "archer", category: "characters",
  title: { de: "Bogenschütze", en: "Archer" },
  description: {
    de: "Eine Bogenschützin oder ein Bogenschütze in gegürtetem Kittel, Beinlingen und Lederstiefeln, mit Kapuze oder Filzhut mit Feder, einem Langbogen oder Reiterbogen in der Hand und einem Köcher voller Pfeile auf dem Rücken; bei der Arbeit wird ein Pfeil aufgelegt, die Sehne bis zur Wange gezogen und losgelassen: Statur, Kopfbedeckung, Bogen, Köcher, dazu Haut-, Haar-, Kittel-, Kapuzen- und Lederfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An archer in a belted tunic, hose and leather boots, with a hood or a felt hat with a feather, a longbow or a recurve bow in hand and a quiver full of arrows on the back; at work they nock an arrow, draw the string to the cheek and loose it: build, headwear, bow, quiver, plus skin, hair, tunic, hood and leather colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "choice", options: ["hood", "hat", "none"], default: "hood", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { hood: { de: "Kapuze", en: "hood" }, hat: { de: "Filzhut", en: "felt hat" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Kapuze, die Kopf und Schultern bedeckt und hinten spitz ausläuft, ein spitzer Filzhut mit roter Feder, oder keine Kopfbedeckung mit kurzem Haar.", en: "A hood over head and shoulders that ends in a point at the back, a peaked felt hat with a red feather, or no headwear with short hair." } },
    bow: { type: "choice", options: ["longbow", "recurve"], default: "longbow", label: { de: "Bogen", en: "Bow" },
      labels: { longbow: { de: "Langbogen", en: "longbow" }, recurve: { de: "Reiterbogen", en: "recurve bow" } },
      describe: { de: "Ein Langbogen fast so groß wie die Figur, gleichmäßig gebogen, oder ein kürzerer Reiterbogen, dessen Enden sich nach vorn zurückbiegen.", en: "A longbow almost as tall as the figure, curved evenly, or a shorter recurve bow whose tips curl forward again." } },
    quiver: { type: "choice", options: ["back", "none"], default: "back", label: { de: "Köcher", en: "Quiver" },
      labels: { back: { de: "auf dem Rücken", en: "on the back" }, none: { de: "keiner", en: "none" } },
      describe: { de: "Ein Lederköcher mit Pfeilen, deren rote Federn über die Schulter ragen, an einem Riemen quer über die Brust, oder kein Köcher.", en: "A leather quiver with arrows whose red feathers rise over the shoulder, on a strap across the chest, or no quiver." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#7a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder rot.", en: "Colour of the hair: brown, black, blond or red." } },
    tunic: { type: "color", default: "#5a7a3a", label: { de: "Kittel", en: "Tunic" },
      describe: { de: "Farbe des Kittels: Waldgrün, Braun, Grau oder in den Farben eines Hauses.", en: "Colour of the tunic: forest green, brown, grey, or the colours of a house." } },
    hood: { type: "color", default: "#3a5a2a", label: { de: "Kapuze und Beinlinge", en: "Hood and hose" },
      describe: { de: "Farbe von Kapuze oder Hut und den Beinlingen: meist dunkler als der Kittel.", en: "Colour of the hood or hat and the hose: usually darker than the tunic." } },
    leather: { type: "color", default: "#8a5a32", label: { de: "Leder und Bogen", en: "Leather and bow" },
      describe: { de: "Farbe von Bogen, Köcher, Gürtel, Riemen und Stiefeln: Braun wie Eibenholz, Rotbraun oder Schwarz.", en: "Colour of the bow, quiver, belt, strap and boots: brown like yew wood, russet or black." } },
  },
  presets: {
    archer: { label: { de: "Bogenschütze", en: "Archer" }, values: { bow: "longbow" } },
    huntress: { label: { de: "Jägerin", en: "Huntress" }, values: { hat: "none", bow: "recurve", hairColour: "#c86a30", skin: "#e8bc98", tunic: "#8a6a44", hood: "#4a3a2a", leather: "#5a3a24" } },
    "town-guard": { label: { de: "Stadtwache", en: "Town guard" }, values: { build: "stout", hat: "hat", tunic: "#a83a30", hood: "#3a3a44", leather: "#3a2a22", skin: "#8a5a3c", hairColour: "#2a221e" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kittel = ramp(p.tunic), kapuze = ramp(p.hood), leder = ramp(p.leather);
    const AUGE = haar.deep, k = p.build === "stout" ? 1 : 0, lang = p.bow === "longbow", koecher = p.quiver === "back";
    const hinten: Ramp = { ...kapuze, light: kapuze.base, base: kapuze.dark, dark: kapuze.dark };
    const aermel: Ramp = { ...kittel, light: kittel.base, base: kittel.dark, dark: kittel.dark };
    // A line one pixel wide from x0, y0 to x1, y1 (the string)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof SEHNE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A bow standing upright with its grip at gx, gy, the belly bulging towards richtung (+1 right, -1 left);
    // returns its two tips for the string
    const bogen = (b: Pixels, gx: number, gy: number, richtung: number): [number, number, number, number] => {
      const halb = lang ? 10 : 7;
      for (let j = -halb; j <= halb; j++) {
        const a = Math.abs(j), zurueck = a > halb - 2 ? 1 : 0;
        // A recurve's tips bend forward again past the last two rows
        const x = gx - richtung * (lang ? (a > 4 ? 1 : 0) + (a > 8 ? 1 : 0) : (a > 2 ? 1 : 0) + (a > 4 ? 1 : 0) - zurueck * 1);
        b.set(x, gy + j, a <= 1 ? leder.dark : j < 0 ? leder.light : leder.base);
      }
      const ende = gx - richtung * (lang ? 2 : 1);
      return [ende, gy - halb, ende, gy + halb];
    };
    const sehne = (b: Pixels, t: [number, number, number, number], hx: number, hy: number) => {
      linie(b, t[0], t[1], hx, hy, SEHNE); linie(b, hx, hy, t[2], t[3], SEHNE);
    };
    // An arrow lying on row y from the nock at x0 to the head at x1 (either way round)
    const pfeil = (b: Pixels, x0: number, x1: number, y: number) => {
      const s = Math.sign(x1 - x0);
      for (let x = x0; x !== x1; x += s) b.set(x, y, SCHAFT);
      b.set(x1, y, AUGE);
      b.set(x0 + s, y - 1, FEDER); b.set(x0 + 2 * s, y - 1, FEDER); b.set(x0 + s, y, FEDER);
    };
    // Two arrows rising out of the quiver over a shoulder in columns x and x + 2: red feathers in rows y and y + 1,
    // light shafts below
    const federn = (b: Pixels, x: number, y: number) => {
      for (const i of [0, 2]) { b.rect(x + i, y, 1, 2, FEDER); b.rect(x + i, y + 2, 1, 2, SCHAFT); }
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9)
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, rueck: boolean) => {
      if (p.hat === "hood") {
        if (seite) {
          b.part(x - 1, 4 + y, w, 5, kapuze, true); b.part(x - 1, 8 + y, 3, 7, kapuze);
          b.part(x - 3, 7 + y, 3, 3, kapuze); b.set(x - 4, 9 + y, kapuze.dark);
          b.rect(x + w - 2, 5 + y, 1, 5, kapuze.dark);
        } else if (rueck) b.part(x - 1, 4 + y, w + 2, 12, kapuze, true);
        else {
          b.part(x - 1, 4 + y, w + 2, 5, kapuze, true);
          b.part(x - 1, 8 + y, 2, 8, kapuze); b.part(x + w - 1, 8 + y, 2, 8, kapuze);
          b.rect(x + 1, 8 + y, w - 2, 1, kapuze.dark);
        }
      } else if (p.hat === "hat") {
        b.part(x + 1, 3 + y, w - 2, 4, kapuze, true);
        if (seite) { b.rect(x - 1, 6 + y, w + 2, 1, kapuze.dark); b.rect(x - 2, 2 + y, 1, 4, FEDER); b.set(x - 1, 3 + y, FEDER); }
        else { b.rect(x - 1, 7 + y, w + 2, 1, kapuze.dark); b.rect(x + w - 2, 2 + y, 1, 4, FEDER); b.set(x + w - 3, 3 + y, FEDER); }
        if (!rueck) b.rect(x, 8 + y, w, 1, haar.base);
      } else { b.rect(x + 1, 5 + y, w - 2, 1, haar.base); b.rect(x, 6 + y, w, 2, haar.base); }
    };
    // Tunic, belt and hose between columns x and x + w - 1
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, rueck: boolean) => {
      b.part(x, 16 + y, w, 9, kittel);
      b.rect(x, 21 + y, w, 1, leder.dark);
      if (vorn) { b.set(x + w / 2, 21 + y, SCHAFT); b.rect(x + w / 2 - 1, 16 + y, 2, 2, kittel.dark); }
      // The quiver strap across the chest, or the quiver itself across the back
      if (koecher && vorn) for (let i = 0; i < 5; i++) b.set(x + w - 2 - i, 16 + y + i, leder.dark);
      if (koecher && rueck) { b.part(x + w - 5, 13 + y, 3, 9, leder); b.rect(x + w - 5, 15 + y, 3, 1, leder.dark); federn(b, x + w - 5, 9 + y); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // The quiver behind the back, its feathers above the shoulder
      if (koecher) { b.part(6 - k, 13 + hub, 3, 9, leder); b.rect(6 - k, 15 + hub, 3, 1, leder.dark); federn(b, 6 - k, 9 + hub); }
      const bein = (x: number, r: Ramp) => { b.part(x + 1, 25, 2, 4, r); b.part(x + 1, 28, 4, 3, leder); };
      bein(9 - schritt, hinten);
      bein(10 + schritt, kapuze);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, kittel);
      b.rect(9 - k, 21 + hub, 6 + 2 * k, 1, leder.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.rect(9, 8 + hub, 2, 3, haar.base);
      kopf(b, 9, 9, hub, true, false);
      if (koecher) for (let i = 0; i < 4; i++) b.set(13 + k - i, 17 + hub + i, leder.dark);
      if (!arbeit) {
        // The bow held upright at the side, seen edge-on as a straight stave beside the hanging hand
        b.part(12, 16 + hub, 2, 4, aermel);
        const halb = lang ? 10 : 7;
        b.rect(14, 19 + hub - halb, 1, 2 * halb + 1, leder.base); b.rect(14, 19 + hub - halb, 1, halb, leder.light);
        b.part(12, 19 + hub, 3, 2, haut);
        return b;
      }
      // Nock, half draw, full draw to the jaw, loose: the bow arm held out at shoulder height, the arrow on the hand
      const gy = 15, gx = 21, zug = [19, 17, 15, 12][f];
      b.part(13, 16, gx - 13, 2, aermel);
      const t = bogen(b, gx, gy, 1);
      if (f < 3) { sehne(b, t, zug, gy); pfeil(b, zug, gx + 1, gy); }
      else sehne(b, t, t[0], gy);
      b.part(gx - 1, gy, 2, 2, haut);
      b.part(zug - 1, gy, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", rueck = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The bow hand is on the right as seen from the front, on the left from behind
      const bx = rueck ? 5 - k : 17 + k, fx = rueck ? 17 + k : 5 - k, aussen = rueck ? -1 : 1;
      // The feathers of the quiver over the far shoulder, seen from the front
      if (koecher && !rueck) federn(b, 3 - k, 12 + hub);
      b.part(9, 25 + links, 3, 4, kapuze); b.part(12, 25 + rechts, 3, 4, hinten);
      b.part(8, 28 + links, 4, 3, leder); b.part(12, 28 + rechts, 4, 3, leder);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !rueck, rueck);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!rueck) { b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE); b.rect(11, 13 + hub, 2, 1, haut.dark); }
      else b.rect(7, 7 + hub, 10, 7, haar.base);
      kopf(b, 7, 10, hub, false, rueck);
      b.part(fx, 16 + hub, 2, 5, aermel); b.part(fx, 21 + hub, 2, 2, haut);
      if (!arbeit) {
        b.part(bx, 16 + hub, 2, 3, aermel);
        const t = bogen(b, bx + aussen * 2 + (aussen < 0 ? 1 : 0), 19 + hub, aussen);
        sehne(b, t, t[0], 19 + hub);
        b.part(bx + (aussen > 0 ? 1 : 0), 19 + hub, 2, 2, haut);
        return b;
      }
      // Standing side-on to the target: the bow arm out to the side at shoulder height, the string drawn to the chin
      const gy = 15, gx = rueck ? 2 : 21, zug = rueck ? [4, 6, 8, 11][f] : [20, 18, 16, 13][f];
      if (rueck) b.part(3, 16, 5 - k, 2, aermel); else b.part(17 + k, 16, 4 - k, 2, aermel);
      const t = bogen(b, gx, gy, aussen);
      if (f < 3) { sehne(b, t, zug, gy); pfeil(b, zug, gx + aussen, gy); }
      else sehne(b, t, t[0], gy);
      b.part(gx - (aussen > 0 ? 1 : 0), gy, 2, 2, haut);
      b.part(zug - 1, gy, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
