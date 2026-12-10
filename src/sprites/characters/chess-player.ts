import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHUHE = ramp("#3a2c26"), AUGE = hex("#2a2a30"), HOCKER = ramp("#8a5a34"), RAHMEN = hex("#20202a"), GLAS = hex("#d8e4ea");

export const chessPlayer = defineSprite({
  id: "chess-player", category: "characters",
  title: { de: "Schachspieler", en: "Chess player" },
  description: {
    de: "Eine Schachspielerin oder ein Schachspieler in Hemd und Hose, auf Wunsch mit Strickjacke und Brille: steht und geht, oder sitzt auf einem Hocker vor dem Brett, stützt beim Nachdenken das Kinn in die Hand oder hebt eine Figur an, trägt sie zwei Felder weiter und setzt sie ab. Statur, Brille, Strickjacke, Farbe der Figuren, dazu Haut-, Haar-, Hemd-, Jacken- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile; das Brett zeichnet das Spiel davor.",
    en: "A chess player in shirt and trousers, optionally with a cardigan and glasses: stands and walks, or sits on a stool at the board, rests the chin on one hand while thinking, or lifts a piece, carries it two squares on and sets it down. Build, glasses, cardigan, colour of the pieces, plus skin, hair, shirt, cardigan and trouser colours. 24 × 32 pixels per frame, feet on the bottom row; the game draws the board in front.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    glasses: { type: "boolean", default: true, label: { de: "Brille", en: "Glasses" },
      describe: { de: "Eine Brille mit dunklem Rahmen und hellen Gläsern vor beiden Augen; von hinten nur die Bügel.", en: "Glasses with a dark frame and light lenses in front of both eyes; from behind only the arms." } },
    cardigan: { type: "boolean", default: true, label: { de: "Strickjacke", en: "Cardigan" },
      describe: { de: "Eine offene Strickjacke über dem Hemd von den Schultern bis zur Hüfte, mit langen Ärmeln; vorn bleibt ein Streifen Hemd zu sehen.", en: "An open cardigan over the shirt from the shoulders to the hips, with long sleeves; a strip of shirt stays visible at the front." } },
    pieces: { type: "choice", options: ["white", "black"], default: "white", label: { de: "Figuren", en: "Pieces" },
      labels: { white: { de: "Weiß", en: "white" }, black: { de: "Schwarz", en: "black" } },
      describe: { de: "Die Farbe der Figur, die beim Zug in der Hand ist: Weiß (helles Elfenbein) oder Schwarz (dunkles Holz).", en: "Colour of the piece held during a move: white (light ivory) or black (dark wood)." } },
    skin: { type: "color", default: "#d8a882", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a4030", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond, oder grau bei einem alten Vereinsspieler.", en: "Colour of the hair: brown, black, blond, or grey for an old club player." } },
    shirt: { type: "color", default: "#dfe4ea", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds, meist Weiß oder Hellblau; ohne Strickjacke auch die Ärmel.", en: "Colour of the shirt, usually white or light blue; without a cardigan also the sleeves." } },
    cardiganColour: { type: "color", default: "#6a7a4a", label: { de: "Jackenfarbe", en: "Cardigan colour" },
      describe: { de: "Farbe der Strickjacke, etwa Olivgrün, Bordeaux oder Grau.", en: "Colour of the cardigan, such as olive green, burgundy or grey." } },
    trousers: { type: "color", default: "#4a4440", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose.", en: "Colour of the trousers." } },
  },
  presets: {
    "club-player": { label: { de: "Vereinsspieler", en: "Club player" }, values: { cardigan: true, glasses: true } },
    grandmaster: { label: { de: "Großmeister", en: "Grandmaster" }, values: { cardigan: true, glasses: false, pieces: "black", hairColour: "#9a9a98", cardiganColour: "#2a2a3a", trousers: "#2a2a30" } },
    junior: { label: { de: "Jugendspieler", en: "Junior player" }, values: { cardigan: false, glasses: false, build: "stout", shirt: "#4a7ac0", hairColour: "#2a2018", skin: "#8a5a3a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "think", frames: 4, fps: 3, loop: true },
    { name: "move", frames: 6, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), jacke = ramp(p.cardiganColour), hose = ramp(p.trousers);
    const figur = ramp(p.pieces === "white" ? "#e8dcc0" : "#3a2c24");
    const k = p.build === "stout" ? 1 : 0, brille = p.glasses, mitJacke = p.cardigan;
    const aermel = mitJacke ? jacke : hemd;
    // A piece 2 wide and 3 tall standing on row yb: a round head on a wider foot
    const stein = (b: Pixels, x: number, yb: number) => { b.set(x, yb - 2, figur.light); b.set(x + 1, yb - 2, figur.base); b.rect(x, yb - 1, 2, 1, figur.base); b.rect(x, yb, 2, 1, figur.dark); };
    // An arm two pixels thick from (x0, y0) to the hand at (x1, y1)
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), 2, 2, c);
    };

    // The head from the side, facing right, top at row y
    const kopfSeite = (b: Pixels, y: number, blinzeln: boolean) => {
      b.part(9, y, 9, 10, haut, true);
      b.set(17, y + 6, haut.base);
      b.set(15, y + 5, blinzeln ? haut.dark : AUGE);
      b.set(11, y + 5, haut.dark);
      b.part(9, y + 2, 1, 3, haar);
      b.rect(9, y, 9, 2, haar.base);
      if (brille) { b.rect(11, y + 4, 4, 1, RAHMEN); b.rect(15, y + 4, 2, 2, GLAS); b.set(15, y + 5, AUGE); }
    };
    // The body from the side: shirt, or cardigan with a strip of shirt at the front
    const rumpfSeite = (b: Pixels, y: number, h: number) => {
      b.part(9 - k, y, 6 + 2 * k, h, mitJacke ? jacke : hemd);
      if (mitJacke) b.rect(14 + k, y, 1, h - 1, hemd.base);
    };

    // Standing and walking, facing right; left is its mirror image
    const stehend = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      rumpfSeite(b, 16 + hub, 8);
      kopfSeite(b, 6 + hub, false);
      b.part(11 + schwung, 16 + hub, 2, 5, aermel); b.part(11 + schwung, 21 + hub, 2, 2, haut);
      return b;
    };

    // Seated on a stool, facing right: thighs forward, shins down, the board in front at hand height
    const sitzendSeite = (animation: string, f: number) => {
      const b = new Pixels(W, H), denken = animation === "think";
      b.rect(7, 25, 7, 1, HOCKER.base); b.part(8, 26, 1, 5, HOCKER); b.part(12, 26, 1, 5, HOCKER);
      rumpfSeite(b, 18, 5);
      b.part(9, 23, 9, 2, hose);
      b.part(15, 25, 3, 4, hose); b.part(15, 29, 4, 2, SCHUHE);
      if (denken) {
        // Elbow on the knee, hand under the chin; the hand taps and the eye blinks once
        const tippen = f % 2;
        kopfSeite(b, 9, f === 3);
        arm(b, 11, 19, 16, 21, aermel.dark);
        b.part(18, 18, 2, 5, aermel);
        b.part(18, 16 + tippen, 2, 2, haut);
      } else {
        // Reach, lift, carry two squares on, set down, let go
        const teil = [[19, 22], [19, 22], [19, 20], [21, 19], [21, 22], [21, 22]][f];
        const hand = [[14, 21], [17, 20], [17, 18], [19, 17], [19, 20], [16, 21]][f];
        kopfSeite(b, 9, false);
        stein(b, teil[0], teil[1]);
        arm(b, 11, 19, hand[0] - 1, hand[1], aermel.dark);
        b.part(hand[0], hand[1], 2, 2, haut);
      }
      return b;
    };

    // The head from the front or behind, top at row y
    const kopfVorn = (b: Pixels, y: number, hinten: boolean, blinzeln: boolean) => {
      b.part(7, y, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, y + 7, 2, 1, haut.base);
        b.set(9, y + 5, blinzeln ? haut.dark : AUGE); b.set(14, y + 5, blinzeln ? haut.dark : AUGE);
        if (brille) { b.rect(8, y + 4, 3, 2, GLAS); b.rect(13, y + 4, 3, 2, GLAS); b.rect(11, y + 4, 2, 1, RAHMEN); b.set(7, y + 4, RAHMEN); b.set(16, y + 4, RAHMEN); b.set(9, y + 5, AUGE); b.set(14, y + 5, AUGE); }
        b.rect(7, y, 10, 2, haar.base);
      } else {
        b.rect(8, y, 8, 1, haar.base); b.rect(7, y + 1, 10, 3, haar.base);
        if (brille) { b.set(7, y + 4, RAHMEN); b.set(16, y + 4, RAHMEN); }
      }
    };
    const rumpfVorn = (b: Pixels, y: number, h: number, hinten: boolean) => {
      b.part(7 - k, y, 10 + 2 * k, h, mitJacke ? jacke : hemd);
      if (mitJacke && !hinten) b.rect(11, y, 2, h - 1, hemd.base);
    };

    const stehendVorn = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const armVorn = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, aermel); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      rumpfVorn(b, 16 + hub, 8, hinten);
      kopfVorn(b, 6 + hub, hinten, false);
      armVorn(5 - k, gehen && f === 2 ? 1 : 0); armVorn(17 + k, gehen && f === 0 ? 1 : 0);
      return b;
    };

    const sitzendVorn = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), denken = animation === "think", hinten = d === "up";
      b.rect(5 - k, 24, 14 + 2 * k, 1, HOCKER.base); b.part(5 - k, 25, 1, 6, HOCKER); b.part(18 + k, 25, 1, 6, HOCKER);
      if (!hinten) {
        b.part(7, 24, 4, 2, hose); b.part(13, 24, 4, 2, hose);
        b.part(7, 26, 4, 3, hose); b.part(13, 26, 4, 3, hose);
        b.part(7, 29, 4, 2, SCHUHE); b.part(13, 29, 4, 2, SCHUHE);
      } else {
        b.part(6, 29, 4, 2, SCHUHE); b.part(14, 29, 4, 2, SCHUHE);
      }
      rumpfVorn(b, 19, 5, hinten);
      if (denken) {
        // Hand under the chin on the right of the image, the other hand on the lap
        const tippen = f % 2, nicken = hinten ? f % 2 : 0;
        kopfVorn(b, 9 + nicken, hinten, f === 3);
        b.part(5 - k, 19, 2, 4, aermel); b.part(6 - k, 23, 2, 1, haut);
        if (!hinten) { b.part(17 + k, 19, 2, 3, aermel); arm(b, 16, 22, 14, 20, aermel.base); b.part(12, 18 + tippen, 2, 2, haut); }
        else { b.part(17 + k, 19, 2, 3, aermel); b.part(16 + k, 21, 2, 2, aermel); }
      } else {
        // The hand on the right of the image takes a piece from the left square and sets it two squares on
        const teil = [[8, 26], [8, 26], [8, 24], [11, 23], [13, 26], [13, 26]][f];
        const hand = [[17, 24], [10, 25], [10, 23], [13, 22], [15, 25], [17, 24]][f];
        kopfVorn(b, 9, hinten, false);
        b.part(5 - k, 19, 2, 4, aermel); b.part(5 - k, 23, 2, 1, haut);
        if (!hinten) { stein(b, teil[0], teil[1]); arm(b, 17 + k, 19, hand[0], hand[1] - 2, aermel.base); b.part(hand[0], hand[1] - 1, 2, 2, haut); }
        else { const vor = [0, 1, 1, 2, 1, 0][f]; b.part(17 + k, 19, 2, 3, aermel); b.part(16 + k - vor, 21 - vor, 2, 2, aermel); }
      }
      return b;
    };

    const seitlich = (animation: string, f: number) => animation === "idle" || animation === "walk" ? stehend(animation, f) : sitzendSeite(animation, f);
    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return animation === "idle" || animation === "walk" ? stehendVorn(animation, d, f) : sitzendVorn(animation, d, f);
    };
  },
});
