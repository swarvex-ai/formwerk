import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), WEISS = hex("#f4f2ea"), GRAU = hex("#c4c2ba"), STAHL = hex("#a8acb4"), KOPF = hex("#5a5e68");
const WEISSES: Ramp = { deep: AUGE, dark: GRAU, base: WEISS, light: WEISS };

export const golfer = defineSprite({
  id: "golfer", category: "characters",
  title: { de: "Golferin", en: "Golfer" },
  description: {
    de: "Eine Golferin oder ein Golfer im Polohemd, mit einem weißen Handschuh, weißen Golfschuhen und einem Eisen. Beim Schlag steht die Figur breitbeinig über dem Ball, holt den Schläger über die Schulter hoch, trifft den Ball, der davonfliegt, und schwingt hoch durch: Statur, Frisur, Kopfbedeckung, Oberteil, lange oder kurze Hose, dazu Haut-, Haar-, Hemd-, Besatz- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A golfer in a polo shirt with one white glove, white golf shoes and an iron. Swinging, they stand wide over the ball, take the club up over the shoulder, strike the ball, which flies off, and follow through high: build, hair style, headwear, top, long or short trousers, plus skin, hair, shirt, trim and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Schultern sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the shoulders sit further out." } },
    hair: { type: "choice", options: ["short", "ponytail"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" } },
      describe: { de: "Kurze Haare oder ein Pferdeschwanz hinten am Kopf, auch unter Mütze oder Sonnenblende.", en: "Short hair or a ponytail at the back of the head, also under a cap or visor." } },
    hat: { type: "choice", options: ["none", "cap", "visor"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { none: { de: "keine", en: "none" }, cap: { de: "Schirmmütze", en: "cap" }, visor: { de: "Sonnenblende", en: "visor" } },
      describe: { de: "Keine, eine Schirmmütze oder eine Sonnenblende, ein Stirnband mit Schirm, über dem die Haare frei bleiben; beide in der Besatzfarbe.", en: "None, a peaked cap or a visor, a headband with a peak and the hair free above it; both in the trim colour." } },
    top: { type: "choice", options: ["polo", "band", "vest"], default: "polo", label: { de: "Oberteil", en: "Top" },
      labels: { polo: { de: "Polohemd", en: "polo shirt" }, band: { de: "Brustband", en: "chest band" }, vest: { de: "Pullunder", en: "sweater vest" } },
      describe: { de: "Ein einfarbiges Polohemd mit Kragen in der Besatzfarbe, ein Polohemd mit breitem Band über der Brust, oder ein Pullunder in der Besatzfarbe über dem Hemd wie bei Golfern früher.", en: "A plain polo shirt with a collar in the trim colour, a polo shirt with a wide band across the chest, or a sweater vest in the trim colour over the shirt as golfers wore it long ago." } },
    legs: { type: "choice", options: ["trousers", "shorts"], default: "trousers", label: { de: "Hose", en: "Legs" },
      labels: { trousers: { de: "lange Hose", en: "trousers" }, shorts: { de: "kurze Hose", en: "shorts" } },
      describe: { de: "Eine lange Hose bis auf die Schuhe oder eine kurze Hose, unter der die Beine zu sehen sind.", en: "Long trousers down to the shoes or shorts with the legs showing below them." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Armen und der Hand ohne Handschuh, von hell bis dunkel.", en: "Skin colour of face, neck, arms and the hand without a glove, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #4a3428 braun, #1e1a18 schwarz, #c8a060 blond, #b0b0ae grau.", en: "Colour of the hair: #4a3428 brown, #1e1a18 black, #c8a060 blond, #b0b0ae grey." } },
    shirtColour: { type: "color", default: "#3a6ab0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Polohemds: #3a6ab0 blau, #d85a7a rosa, #3a8a5a grün, #e8e4d8 weiß.", en: "Colour of the polo shirt: #3a6ab0 blue, #d85a7a pink, #3a8a5a green, #e8e4d8 white." } },
    trim: { type: "color", default: "#e8e4d8", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Kragen, Brustband oder Pullunder, Mütze oder Sonnenblende und der Schuhkappen: #e8e4d8 weiß, #2a2a30 schwarz, #8a2a3a weinrot.", en: "Colour of the collar, chest band or sweater vest, the cap or visor and the shoe toes: #e8e4d8 white, #2a2a30 black, #8a2a3a wine red." } },
    trousers: { type: "color", default: "#c8b890", label: { de: "Hosenfarbe", en: "Trousers" },
      describe: { de: "Farbe der Hose: #c8b890 sandfarben, #2a3a5a marineblau, #5a5a60 grau.", en: "Colour of the trousers: #c8b890 sand, #2a3a5a navy, #5a5a60 grey." } },
  },
  presets: {
    "sunday-round": { label: { de: "Sonntagsrunde", en: "Sunday round" }, values: { hat: "cap", top: "polo", shirtColour: "#3a8a5a", trousers: "#2a3a5a" } },
    "classic": { label: { de: "Alte Schule", en: "Old school" }, values: { build: "stout", hat: "none", top: "vest", hairColour: "#b0b0ae", shirtColour: "#e8e4d8", trim: "#8a2a3a", trousers: "#5a5a60" } },
    "summer": { label: { de: "Sommer", en: "Summer" }, values: { hair: "ponytail", hat: "visor", legs: "shorts", skin: "#8a5a3a", hairColour: "#1e1a18", shirtColour: "#d85a7a", trim: "#f0ece4", trousers: "#e8e4d8" } },
    "tour-pro": { label: { de: "Profi", en: "Tour pro" }, values: { hat: "cap", top: "band", hairColour: "#c8a060", shirtColour: "#2a2a30", trim: "#c83a3a", trousers: "#e8e4d8" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirtColour), besatz = ramp(p.trim), hose = ramp(p.trousers);
    const SCHUHE: Ramp = { deep: AUGE, dark: GRAU, base: WEISS, light: WEISS };
    const k = p.build === "stout" ? 1 : 0, kurz = p.legs === "shorts", zopf = p.hair === "ponytail";
    const rumpf = p.top === "vest" ? besatz : hemd;
    // A white shoe with the toe in the trim colour
    const schuh = (b: Pixels, x: number, y: number, vorn: number) => { b.part(x, y, 4, 2, SCHUHE); b.rect(vorn, y, 1, 2, besatz.base); };
    // A leg six pixels long; shorts end halfway and the skin shows below
    const bein = (b: Pixels, x: number, w: number, r: Ramp) => { b.part(x, 23, w, kurz ? 3 : 6, r); if (kurz) b.part(x, 26, w, 3, haut); };
    // A line one pixel wide from (x0, y0) to (x1, y1)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, ab = 0) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = ab; i <= n; i++) b.set(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c);
    };
    // An arm two pixels thick from the shoulder to the hand: a short sleeve, then skin
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number) => {
      const n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1);
      for (let i = 0; i < n; i++) b.rect(Math.round(sx + (hx - sx) * i / n), Math.round(sy + (hy - sy) * i / n), 2, 2, i < 2 ? hemd.base : haut.base);
    };
    // The iron: a steel shaft from the grip to the head, a dark head two pixels long pointing to `zehe`
    const eisen = (b: Pixels, gx: number, gy: number, tx: number, ty: number, zehe: number) => {
      linie(b, gx, gy, tx, ty, STAHL);
      b.rect(zehe < 0 ? tx - 1 : tx, ty, 2, 1, KOPF);
    };
    const ball = (b: Pixels, x: number, y: number) => { b.rect(x, y, 2, 2, WEISS); b.set(x + 1, y + 1, GRAU); };
    const handschuh = (b: Pixels, x: number, y: number) => b.part(x, y, 2, 2, WEISSES);

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const gebeugt = arbeit && f < 3;
      const hub = gebeugt ? 1 : gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const hinten = { ...hose, base: hose.dark, light: hose.base };
      if (arbeit && f === 3) {
        // The finish: the back heel lifted, the shoe on its toe
        bein(b, 10, 3, hinten); b.part(12, 28, 3, 2, SCHUHE);
        bein(b, 12, 3, hose); schuh(b, 12, 29, 15);
      } else {
        bein(b, 10 - schritt, 3, hinten); schuh(b, 10 - schritt, 29, 13 - schritt);
        bein(b, 11 + schritt, 3, hose); schuh(b, 11 + schritt, 29, 14 + schritt);
      }
      if (arbeit && f < 2) ball(b, 20, 29);
      if (arbeit && f === 2) ball(b, 21, 23);
      // Raised, the club passes behind the head
      if (arbeit && f === 1) { arm(b, 11, 16 + hub, 8, 11 + hub); eisen(b, 7, 9 + hub, 3, 3, -1); }
      if (arbeit && f === 3) { arm(b, 12, 16, 14, 5); eisen(b, 14, 4, 5, 9, -1); }
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, rumpf);
      if (p.top === "band") b.rect(9 - k, 19 + hub, 6 + 2 * k, 2, besatz.base);
      if (p.top === "vest") b.part(9 - k, 16 + hub, 2, 2, hemd);
      b.rect(13, 16 + hub, 2, 1, p.top === "vest" ? hemd.light : besatz.light);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      if (zopf) b.part(6, 8 + hub, 3, 5, haar, true);
      if (p.hat === "cap") { b.part(9, 5 + hub, 9, 3, besatz, true); b.rect(16, 7 + hub, 4, 1, besatz.dark); b.rect(10, 8 + hub, 1, 2, haar.base); }
      else if (p.hat === "visor") { b.rect(9, 5 + hub, 8, 1, haar.base); b.rect(9, 6 + hub, 9, 1, haar.base); b.rect(9, 7 + hub, 9, 1, besatz.base); b.rect(16, 8 + hub, 4, 1, besatz.dark); }
      else b.rect(9, 6 + hub, 9, 2, haar.base);
      if (arbeit && f === 1) { handschuh(b, 7, 9 + hub); return b; }
      if (arbeit && f === 3) { handschuh(b, 14, 3); return b; }
      if (gehen) {
        // Walking, the club rests on the shoulder with its head behind the back
        arm(b, 11, 16 + hub, 14, 18 + hub); eisen(b, 15, 19 + hub, 7, 13 + hub, -1); handschuh(b, 14, 18 + hub);
        return b;
      }
      if (!arbeit) {
        // At rest, both hands on the grip and the club head on the floor before the feet
        arm(b, 11, 16 + hub, 14, 20 + hub); eisen(b, 15, 23 + hub, 17, 30, 1); handschuh(b, 14, 21 + hub);
        return b;
      }
      // Address and impact: the hands low before the hips, the club head at the ball
      const vor = f === 2 ? 1 : 0;
      arm(b, 11, 16 + hub, 13 + vor, 21 + hub); eisen(b, 15 + vor, 24, 18 + vor, 30, 1); handschuh(b, 14 + vor, 22);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      // From behind everything sits mirrored: the target is on the viewer's left
      const X = (x: number, w = 1) => (hinten ? W - x - w : x);
      const R = (x: number, y: number, w: number, h: number, c: RGBA) => b.rect(X(x, w), y, w, h, c);
      const P = (x: number, y: number, w: number, h: number, r: Ramp, rund = false) => b.part(X(x, w), y, w, h, r, rund);
      const L = (x0: number, y0: number, x1: number, y1: number, c: RGBA) => linie(b, X(x0), y0, X(x1), y1, c);
      const A = (sx: number, sy: number, hx: number, hy: number) => arm(b, X(sx, 2), sy, X(hx, 2), hy);
      const E = (gx: number, gy: number, tx: number, ty: number, zehe: number) => { L(gx, gy, tx, ty, STAHL); R(zehe < 0 ? tx - 1 : tx, ty, 2, 1, KOPF); };
      const G = (x: number, y: number) => handschuh(b, X(x, 2), y);
      const Ball = (x: number, y: number) => ball(b, X(x, 2), y);
      const gebeugt = arbeit && f < 3;
      const hub = gebeugt ? 1 : gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const oben = arbeit && (f === 1 || f === 3);
      // Address, backswing and impact: the ball between the feet; after impact it flies off towards the target
      if (arbeit && f < 2) Ball(12, 29);
      if (arbeit && f === 2) Ball(19, 24);
      if (gehen) {
        const links = f === 0 ? -1 : 0, rechts = f === 2 ? -1 : 0;
        b.part(X(8, 4), 23 + links, 4, kurz ? 3 : 6, hose); if (kurz) b.part(X(8, 4), 26 + links, 4, 3, haut);
        b.part(X(12, 4), 23 + rechts, 4, kurz ? 3 : 6, hose); if (kurz) b.part(X(12, 4), 26 + rechts, 4, 3, haut);
        schuh(b, X(8, 4), 29 + links, X(8)); schuh(b, X(12, 4), 29 + rechts, X(15));
      } else if (arbeit && f === 3) {
        // The finish: the back leg turned in on its toe, the front leg straight
        P(8, 23, 4, kurz ? 3 : 5, hose); if (kurz) P(8, 26, 4, 2, haut); P(9, 28, 3, 2, SCHUHE);
        P(13, 23, 4, kurz ? 3 : 6, hose); if (kurz) P(13, 26, 4, 3, haut); schuh(b, X(13, 4), 29, X(16));
      } else {
        // A wide stance
        const a = arbeit ? 5 : 7, c = arbeit ? 15 : 13;
        P(a, 23, 4, kurz ? 3 : 6, hose); if (kurz) P(a, 26, 4, 3, haut); schuh(b, X(a, 4), 29, X(a));
        P(c, 23, 4, kurz ? 3 : 6, hose); if (kurz) P(c, 26, 4, 3, haut); schuh(b, X(c, 4), 29, X(c + 3));
      }
      // From behind, the club and hands before the body are hidden by it
      const tief = !gehen && !oben;
      if (tief && hinten) {
        if (!arbeit) E(11, 23 + hub, 11, 30, 1);
        else E(11 + (f === 2 ? 1 : 0), 24, 10 + (f === 2 ? 2 : 0), 30, f === 2 ? 1 : -1);
      }
      if (oben) {
        if (f === 1) E(5, 6 + hub, 17, 1, 1);
        else E(17, 6, 4, 1, -1);
      }
      P(7 - k, 16 + hub, 10 + 2 * k, 8, rumpf);
      if (p.top === "band") R(7 - k, 19 + hub, 10 + 2 * k, 2, besatz.base);
      if (!hinten) {
        if (p.top === "vest") { R(10, 16 + hub, 4, 1, hemd.light); R(11, 17 + hub, 2, 1, hemd.light); }
        else { R(9, 16 + hub, 6, 1, besatz.light); R(11, 16 + hub, 2, 1, haut.dark); R(12, 18 + hub, 1, 1, rumpf.dark); R(12, 20 + hub, 1, 1, rumpf.dark); }
      } else R(9, 16 + hub, 6, 1, p.top === "vest" ? hemd.light : besatz.light);
      // Raised, both arms go up behind the head to the hands above one shoulder
      if (oben && f === 1) { A(17 + k, 16 + hub, 6, 9 + hub); A(5 - k, 16 + hub, 4, 9 + hub); }
      if (oben && f === 3) { A(5 - k, 16, 17, 9); A(17 + k, 16, 18, 9); }
      P(7, 7 + hub, 10, 9, haut, true);
      if (!hinten) {
        R(9, 11 + hub, 1, 1, AUGE); R(14, 11 + hub, 1, 1, AUGE);
        R(11, 13 + hub, 2, 1, haut.dark);
        if (p.hat === "cap") { P(7, 4 + hub, 10, 4, besatz, true); R(7, 8 + hub, 10, 1, besatz.dark); R(7, 9 + hub, 1, 1, haar.base); R(16, 9 + hub, 1, 1, haar.base); }
        else if (p.hat === "visor") { R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 1, haar.base); R(7, 7 + hub, 10, 1, besatz.base); R(6, 8 + hub, 12, 1, besatz.dark); R(7, 9 + hub, 1, 1, haar.base); R(16, 9 + hub, 1, 1, haar.base); }
        else { R(7, 6 + hub, 10, 2, haar.base); R(7, 8 + hub, 1, 2, haar.base); R(16, 8 + hub, 1, 2, haar.base); }
      } else {
        if (p.hat === "cap") { P(7, 4 + hub, 10, 5, besatz, true); R(8, 9 + hub, 8, 3, haar.base); }
        else if (p.hat === "visor") { R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 1, haar.base); R(7, 7 + hub, 10, 1, besatz.base); R(7, 8 + hub, 10, 4, haar.base); }
        else { R(8, 6 + hub, 8, 1, haar.base); R(7, 7 + hub, 10, 7, haar.base); }
        if (zopf) P(10, 12 + hub, 4, 5, haar, true);
      }
      if (gehen) {
        // Walking, the club hangs from the gloved hand with its head down by the foot; the other arm swings
        const hand = 4 - k, frei = 18 + k;
        A(5 - k, 16 + hub, hand, 21 + hub); G(hand, 22 + hub); E(hand, 24 + hub, hand, 30, -1);
        A(17 + k, 16 + hub, frei, 21 + hub + (f === 0 ? 1 : f === 2 ? -1 : 0));
        return b;
      }
      if (oben) {
        // Backswing: the hands above the trailing shoulder; finish: above the leading one
        if (f === 1) G(4, 6 + hub); else G(18, 6);
        return b;
      }
      if (hinten) {
        // From behind only the upper arms show beside the body
        A(5 - k, 16 + hub, 7, 20 + hub); A(17 + k, 16 + hub, 15, 20 + hub);
        return b;
      }
      if (!arbeit) {
        // At rest, both hands on the grip before the waist and the club head on the floor
        A(5 - k, 16 + hub, 9, 20 + hub); A(17 + k, 16 + hub, 13, 20 + hub); E(11, 23 + hub, 11, 30, 1); G(11, 21 + hub);
        return b;
      }
      // Address and impact: the arms hang straight to the grip, the club head at the ball
      const vor = f === 2 ? 1 : 0;
      A(5 - k, 16 + hub, 9 + vor, 21 + hub); A(17 + k, 16 + hub, 12 + vor, 21 + hub);
      E(11 + vor, 24, 10 + 2 * vor, 30, vor ? 1 : -1); G(11 + vor, 22);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
