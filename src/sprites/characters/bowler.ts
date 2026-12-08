import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), CREME = hex("#e8dcc0");

export const bowler = defineSprite({
  id: "bowler", category: "characters",
  title: { de: "Bowlingspielerin", en: "Bowler" },
  description: {
    de: "Eine Bowlingspielerin oder ein Bowlingspieler im kurzärmeligen Bowlinghemd mit Kragen, in zweifarbigen Bowlingschuhen und mit einer Kugel mit drei Grifflöchern. Beim Wurf holt die Figur mit der Kugel aus, gleitet in einen tiefen Ausfallschritt, lässt die Kugel flach los und schwingt den Arm nach oben durch: Statur, Frisur oder Kappe, Hemdmuster, dazu Haut-, Haar-, Hemd-, Besatz-, Hosen- und Kugelfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A bowler in a short-sleeved bowling shirt with a collar, two-tone bowling shoes and a ball with three finger holes. Bowling, they swing the ball back, slide into a deep lunge, let the ball go low and follow through with the arm up: build, hair style or cap, shirt pattern, plus skin, hair, shirt, trim, trouser and ball colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "ponytail", "cap"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" }, cap: { de: "Kappe", en: "cap" } },
      describe: { de: "Kurze Haare, ein Pferdeschwanz hinten am Kopf oder eine Schirmmütze in der Besatzfarbe, unter der an den Schläfen Haare zu sehen sind.", en: "Short hair, a ponytail at the back of the head or a peaked cap in the trim colour with hair showing at the temples." } },
    shirt: { type: "choice", options: ["plain", "stripes", "yoke"], default: "stripes", label: { de: "Hemdmuster", en: "Shirt pattern" },
      labels: { plain: { de: "einfarbig", en: "plain" }, stripes: { de: "Streifen", en: "stripes" }, yoke: { de: "Schulterpasse", en: "yoke" } },
      describe: { de: "Einfarbig mit Kragen in der Besatzfarbe, zwei senkrechte Streifen vorn wie bei alten Vereinshemden, oder eine Schulterpasse: Schultern und Ärmel in der Besatzfarbe.", en: "Plain with a collar in the trim colour, two upright stripes down the front as on old league shirts, or a yoke: shoulders and sleeves in the trim colour." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Armen und Händen, von hell bis dunkel.", en: "Skin colour of face, neck, arms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #4a3428 braun, #1e1a18 schwarz, #c8a060 blond, #b0b0ae grau.", en: "Colour of the hair: #4a3428 brown, #1e1a18 black, #c8a060 blond, #b0b0ae grey." } },
    shirtColour: { type: "color", default: "#2a7a8a", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #2a7a8a petrol, #b83a3a rot, #c8a040 senfgelb wie in den Fünfzigern.", en: "Colour of the shirt: #2a7a8a petrol, #b83a3a red, #c8a040 mustard as in the fifties." } },
    trim: { type: "color", default: "#e8dcc0", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Kragen, Streifen oder Schulterpasse, der Kappe und der Schuhspitzen: #e8dcc0 creme, #3a2a24 dunkelbraun.", en: "Colour of the collar, stripes or yoke, the cap and the shoe toes: #e8dcc0 cream, #3a2a24 dark brown." } },
    trousers: { type: "color", default: "#3a3a48", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose.", en: "Colour of the trousers." } },
    ball: { type: "color", default: "#6a3a9a", label: { de: "Kugel", en: "Ball" },
      describe: { de: "Farbe der Bowlingkugel: #6a3a9a violett, #a02a2a rot, #2a4a9a blau.", en: "Colour of the bowling ball: #6a3a9a purple, #a02a2a red, #2a4a9a blue." } },
  },
  presets: {
    "league-night": { label: { de: "Ligaabend", en: "League night" }, values: { shirt: "stripes", shirtColour: "#2a3a5a", trim: "#e8dcc0", ball: "#a02a2a" } },
    "retro": { label: { de: "Fünfziger", en: "Fifties" }, values: { build: "stout", hair: "short", shirt: "yoke", hairColour: "#1e1a18", shirtColour: "#c8a040", trim: "#3a2a24", trousers: "#4a3a30", ball: "#2a4a9a" } },
    "weekend": { label: { de: "Wochenende", en: "Weekend" }, values: { hair: "ponytail", shirt: "plain", skin: "#8a5a3a", hairColour: "#1e1a18", shirtColour: "#d85a7a", trim: "#f0e8e0", trousers: "#3a4a6a", ball: "#3aa0c8" } },
    "pro": { label: { de: "Profi", en: "Pro" }, values: { hair: "cap", shirt: "yoke", hairColour: "#c8a060", shirtColour: "#2a2a30", trim: "#c83a3a", ball: "#e0a020" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirtColour), besatz = ramp(p.trim), hose = ramp(p.trousers), kugel = ramp(p.ball);
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: CREME, light: CREME };
    const k = p.build === "stout" ? 1 : 0, kappe = p.hair === "cap", zopf = p.hair === "ponytail";
    const aermel = p.shirt === "yoke" ? besatz : hemd;
    // A ball six pixels across with two finger holes and the thumb hole below them
    const ball = (b: Pixels, cx: number, cy: number, loecher = true) => {
      b.ellipse(cx, cy, 3, 3, kugel);
      if (loecher) { b.set(cx - 2, cy - 2, AUGE); b.set(cx - 1, cy - 2, AUGE); b.set(cx, cy, AUGE); }
    };
    // A two-tone shoe: cream with the toe in the trim colour
    const schuh = (b: Pixels, x: number, y: number, vorn: number) => { b.part(x, y, 4, 2, SCHUHE); b.rect(vorn, y, 1, 2, besatz.base); };
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 2, aermel); b.part(x, y + 2, 2, 5, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const tief = arbeit && f >= 2;
      const hub = tief ? 2 : gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : arbeit && f === 1 ? 1 : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      if (arbeit && f === 1) ball(b, 6, 21, false);
      if (tief) {
        // The slide: the front knee bent forward, the back leg trailing far behind with the toe on the floor
        b.part(11, 24, 4, 2, hose); b.part(13, 26, 3, 3, hose); schuh(b, 12, 29, 15);
        for (let j = 0; j < 5; j++) b.rect(8 - j, 24 + j, 3, 1, hose.dark);
        b.part(1, 29, 4, 1, SCHUHE); b.set(1, 29, besatz.base);
      } else {
        const bein = (x: number, r: Ramp) => { b.part(x, 23, 3, 6, r); schuh(b, x, 29, x + 3); };
        bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
        bein(11 + schritt, hose);
      }
      // The shirt hangs to the hips; a collar at the neck, stripes down the front or a yoke over the shoulder
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, hemd);
      if (p.shirt === "stripes") b.rect(13 + k, 17 + hub, 1, 7, besatz.base);
      if (p.shirt === "yoke") b.rect(9 - k, 16 + hub, 6 + 2 * k, 2, besatz.base);
      b.rect(13, 16 + hub, 2, 1, besatz.light);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      if (kappe) { b.part(9, 5 + hub, 9, 3, besatz, true); b.rect(16, 7 + hub, 4, 1, besatz.dark); b.rect(10, 8 + hub, 1, 2, haar.base); }
      else {
        b.rect(9, 6 + hub, 9, 2, haar.base);
        if (zopf) b.part(6, 8 + hub, 3, 5, haar, true);
      }
      if (gehen) { arm(b, 11 + schwung, 16 + hub); ball(b, 13 + schwung, 25 + hub); b.part(11 + schwung, 22 + hub, 2, 2, haut); return b; }
      if (!arbeit || f === 0) {
        // The ball held before the chest, the hand under it
        b.part(11, 16 + hub, 2, 2, aermel); b.part(13, 18 + hub, 3, 2, haut);
        ball(b, 19, 18 + hub - (arbeit ? 1 : 0)); b.part(16, 19 + hub, 2, 2, haut);
        return b;
      }
      if (f === 1) {
        // Backswing: the arm straight down and back, the ball behind the hip
        b.part(10, 16, 2, 2, aermel); b.rect(9, 18, 2, 2, haut.base); b.rect(7, 20, 2, 2, haut.base);
        return b;
      }
      b.part(11, 18, 2, 2, aermel);
      if (f === 2) {
        // Release: the arm reaches down in front, the ball leaves the hand just above the lane
        b.part(13, 20, 2, 4, haut); ball(b, 19, 27); b.part(15, 24, 2, 2, haut);
        return b;
      }
      // Follow-through: the arm swings up before the face, the ball rolls away down the lane
      b.part(13, 16, 2, 2, haut); b.part(15, 12, 2, 4, haut);
      b.ellipse(20, 28, 2.5, 2.5, kugel);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const tief = arbeit && f >= 2;
      const hub = tief ? 2 : gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      // From the front the ball is on the figure's right (the viewer's left); from behind on the viewer's right
      const hand = hinten ? 17 + k : 5 - k, frei = hinten ? 5 - k : 17 + k, aussen = hinten ? 1 : -1;
      if (arbeit && f === 1 && !hinten) ball(b, 5, 20, false);
      if (tief) {
        // The slide: one leg bent under the body, the other trailing out to the side behind it
        b.part(9, 25, 4, 4, hose); schuh(b, 9, 29, 12);
        b.part(14, 26, 3, 3, { ...hose, base: hose.dark, light: hose.base }); b.part(15, 29, 4, 1, SCHUHE);
      } else {
        const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
        b.part(8, 23 + links, 4, 6, hose); b.part(12, 23 + rechts, 4, 6, hose);
        schuh(b, 8, 29 + links, 8); schuh(b, 12, 29 + rechts, 15);
      }
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, hemd);
      if (p.shirt === "yoke") b.rect(7 - k, 16 + hub, 10 + 2 * k, 2, besatz.base);
      if (!hinten) {
        // A collar in the trim colour with a small V of skin, stripes down both sides of the buttons
        b.rect(9, 16 + hub, 6, 1, besatz.light); b.rect(11, 16 + hub, 2, 1, haut.dark); b.set(11, 17 + hub, haut.dark);
        if (p.shirt === "stripes") { b.rect(9, 17 + hub, 1, 7, besatz.base); b.rect(14, 17 + hub, 1, 7, besatz.base); }
        b.set(12, 19 + hub, hemd.dark); b.set(12, 21 + hub, hemd.dark);
      } else b.rect(9, 16 + hub, 6, 1, besatz.light);
      b.part(7, 7 + hub, 10, 9, haut, true);
      if (!hinten) {
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        if (kappe) { b.part(7, 4 + hub, 10, 4, besatz, true); b.rect(7, 8 + hub, 10, 1, besatz.dark); b.set(7, 9 + hub, haar.base); b.set(16, 9 + hub, haar.base); }
        else { b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base); }
      } else {
        if (kappe) { b.part(7, 4 + hub, 10, 5, besatz, true); b.rect(8, 9 + hub, 8, 3, haar.base); }
        else {
          b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
          if (zopf) b.part(10, 12 + hub, 4, 5, haar, true);
        }
      }
      if (gehen) {
        // Walking, the ball hangs in one hand and the other arm swings
        arm(b, hand, 16 + hub); ball(b, hand + 1, 25 + hub, !hinten); b.part(hand, 22 + hub, 2, 2, haut);
        arm(b, frei, 16 + hub + (f === 0 ? 1 : 0));
        return b;
      }
      if (!arbeit || f === 0) {
        if (hinten) {
          // From behind the elbows bend in around the ball held at the chest
          for (const [x, s] of [[5 - k, 1], [17 + k, -1]] as const) { b.part(x, 16 + hub, 2, 2, aermel); b.part(x + s, 18 + hub, 2, 3, haut); }
          return b;
        }
        for (const x of [5 - k, 17 + k]) b.part(x, 16 + hub, 2, 2, aermel);
        b.part(7, 18 + hub, 2, 2, haut); b.part(15, 18 + hub, 2, 2, haut);
        ball(b, 12, 20 + hub - (arbeit ? 1 : 0)); b.part(8, 20 + hub, 2, 2, haut); b.part(14, 20 + hub, 2, 2, haut);
        return b;
      }
      // The free arm goes out to the side for balance
      b.part(frei, 16 + hub, 2, 2, aermel); b.part(frei - aussen * 2, 17 + hub, 2, 2, haut);
      if (f === 1) {
        // Backswing: from the front the ball shows behind the hip, from behind it comes up beside the back
        b.part(hand, 16, 2, 2, aermel); b.part(hand, 18, 2, 4, haut);
        if (hinten) { ball(b, 19, 22, false); b.part(hand, 21, 2, 2, haut); }
        return b;
      }
      b.part(hand, 18, 2, 2, aermel);
      if (f === 2) {
        // Release: the arm hangs straight down to the ball just above the lane
        b.part(hand, 20, 2, 4, haut);
        if (!hinten) { ball(b, 6, 27); b.part(hand, 23, 2, 2, haut); }
        return b;
      }
      // Follow-through: the arm swings up beside the head
      b.part(hand, 12, 2, 6, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
