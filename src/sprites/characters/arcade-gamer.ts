import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const PULT = ramp("#34343f"), KORDEL = hex("#e8e4dc"), KNOPF = hex("#3a8ad8"), LICHT = hex("#f4e04a");

export const arcadeGamer = defineSprite({
  id: "arcade-gamer", category: "characters",
  title: { de: "Spielhallen-Spieler", en: "Arcade gamer" },
  description: {
    de: "Eine Spielerin oder ein Spieler in der Spielhalle, im Kapuzenpullover, in einer offenen Jacke über einem dunklen Shirt oder im T-Shirt, dazu eine Schirmmütze, Kopfhörer oder nichts auf dem Kopf: steht und geht, oder steht am Bedienfeld eines Spielautomaten, kippt mit einer Hand den Steuerknüppel hin und her und hämmert mit der anderen auf die Knöpfe, die beim Drücken aufleuchten. Statur, Oberteil, Kopfbedeckung, Bedienfeld, dazu Haut-, Haar-, Oberteil-, Hosen- und Mützenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A gamer in an arcade, in a hoodie, an open jacket over a dark shirt or a T-shirt, with a cap, headphones or nothing on the head: stands and walks, or stands at the control panel of an arcade machine, tilting the joystick to and fro with one hand and hammering the buttons with the other, which light up when pressed. Build, top, headwear, control panel, plus skin, hair, top, trouser and cap colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    top: { type: "choice", options: ["hoodie", "jacket", "tee"], default: "hoodie", label: { de: "Oberteil", en: "Top" },
      labels: { hoodie: { de: "Kapuzenpullover", en: "hoodie" }, jacket: { de: "Jacke", en: "jacket" }, tee: { de: "T-Shirt", en: "T-shirt" } },
      describe: { de: "Ein Kapuzenpullover mit Kapuze im Nacken, zwei hellen Kordeln und einer Bauchtasche; eine offene Jacke mit Kragen über einem dunklen Shirt; oder ein T-Shirt mit kurzen Ärmeln und nackten Unterarmen.", en: "A hoodie with the hood at the back of the neck, two light drawstrings and a front pocket; an open jacket with a collar over a dark shirt; or a T-shirt with short sleeves and bare forearms." } },
    head: { type: "choice", options: ["cap", "headphones", "none"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { cap: { de: "Schirmmütze", en: "cap" }, headphones: { de: "Kopfhörer", en: "headphones" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Schirmmütze mit dem Schirm nach vorn; große Kopfhörer mit einem Bügel über dem Kopf und runden Muscheln auf den Ohren; oder nur kurzes Haar. Mütze und Kopfhörer haben die Mützenfarbe.", en: "A cap with the peak at the front; big headphones with a band over the head and round cups on the ears; or short hair only. Cap and headphones take the cap colour." } },
    panel: { type: "boolean", default: true, label: { de: "Bedienfeld", en: "Control panel" },
      describe: { de: "Beim Spielen ein kleines Bedienfeld eines Automaten vor der Figur, mit Steuerknüppel und zwei Knöpfen auf einem Unterbau bis zum Boden; ausgeschaltet greifen die Hände ins Leere, und das Spiel stellt einen eigenen Automaten davor.", en: "While playing, a small control panel of an arcade machine in front of the figure, with a joystick and two buttons on a base down to the floor; switched off, the hands play in the air and the game places its own machine in front." } },
    skin: { type: "color", default: "#d8a882", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder gefärbt, etwa #c84a8a Pink.", en: "Colour of the hair: brown, black, blond or dyed, such as #c84a8a pink." } },
    topColour: { type: "color", default: "#5a4a9a", label: { de: "Oberteilfarbe", en: "Top colour" },
      describe: { de: "Farbe von Pullover, Jacke oder T-Shirt: #5a4a9a Violett, #2a2a30 Schwarz, #c83a3a Rot.", en: "Colour of the hoodie, jacket or T-shirt: #5a4a9a purple, #2a2a30 black, #c83a3a red." } },
    trousers: { type: "color", default: "#3a4a6a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, etwa Jeansblau oder Schwarz.", en: "Colour of the trousers, such as denim blue or black." } },
    capColour: { type: "color", default: "#d84a3a", label: { de: "Mützenfarbe", en: "Cap colour" },
      describe: { de: "Farbe der Schirmmütze oder der Kopfhörer und der Kugel auf dem Steuerknüppel: #d84a3a Rot, #2a2a30 Schwarz, #e8e4dc Weiß.", en: "Colour of the cap or the headphones and of the ball on the joystick: #d84a3a red, #2a2a30 black, #e8e4dc white." } },
  },
  presets: {
    "high-score": { label: { de: "Highscore-Jäger", en: "High-score hunter" }, values: { top: "hoodie", head: "cap" } },
    "retro-kid": { label: { de: "Achtziger-Kind", en: "Eighties kid" }, values: { top: "jacket", head: "none", topColour: "#2a8a8a", hairColour: "#c89a50", trousers: "#5a6a8a" } },
    streamer: { label: { de: "Streamer", en: "Streamer" }, values: { build: "stout", top: "tee", head: "headphones", topColour: "#2a2a30", capColour: "#e8e4dc", skin: "#8a5a3a", hairColour: "#1a1a1e" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 8, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), ober = ramp(p.topColour), hose = ramp(p.trousers), muetze = ramp(p.capColour);
    const AUGE = haar.deep, SCHUHE = PULT, k = p.build === "stout" ? 1 : 0, tee = p.top === "tee", feld = p.panel;
    // A sleeve or arm two pixels thick from (x0, y0) to (x1, y1); a T-shirt shows skin below the short sleeve
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, nackt: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), 2, 2, tee && i > 1 ? nackt : c);
    };
    // A hanging arm: sleeve from row y, the hand below it
    const armHaengend = (b: Pixels, x: number, y: number, r: Ramp) => {
      if (tee) { b.part(x, y, 2, 2, r); b.part(x, y + 2, 2, 5, haut); }
      else { b.part(x, y, 2, 5, r); b.part(x, y + 5, 2, 2, haut); }
    };
    // The joystick: a ball 2 × 2 in the cap colour on a three-pixel steel shaft standing on row yb, tilted by t (−1, 0, 1)
    const knueppel = (b: Pixels, x: number, yb: number, t: number) => {
      b.set(x, yb, PULT.light); b.set(x + (t > 0 ? 1 : t < 0 ? -1 : 0), yb - 1, PULT.light); b.set(x + t, yb - 2, PULT.light);
      const bx = x + t - (t < 0 ? 1 : 0), by = yb - 4;
      b.set(bx, by, muetze.light); b.set(bx + 1, by, muetze.base); b.set(bx, by + 1, muetze.base); b.set(bx + 1, by + 1, muetze.dark);
    };
    // A button two pixels wide on row y, blue, lit yellow while pressed
    const knopf = (b: Pixels, x: number, y: number, gedrueckt: boolean) => {
      b.rect(x, y, 2, 1, gedrueckt ? LICHT : KNOPF);
    };

    // The head from the side, facing right, top at row y
    const kopfSeite = (b: Pixels, y: number) => {
      b.part(9, y, 9, 10, haut, true);
      b.set(17, y + 6, haut.base);
      b.set(15, y + 5, AUGE);
      b.set(11, y + 5, haut.dark);
      b.part(9, y + 2, 1, 4, haar);
      b.rect(9, y, 9, 2, haar.base);
      if (p.head === "cap") {
        b.part(9, y - 1, 9, 3, muetze, true);
        b.rect(16, y + 2, 4, 1, muetze.dark);
      } else if (p.head === "headphones") {
        b.rect(10, y - 1, 6, 1, muetze.dark); b.rect(12, y, 1, 3, muetze.dark);
        b.part(11, y + 3, 3, 4, muetze); b.rect(11, y + 6, 3, 1, muetze.dark);
      }
    };
    // The body from the side
    const rumpfSeite = (b: Pixels, y: number) => {
      b.part(9 - k, y, 6 + 2 * k, 8, ober);
      if (p.top === "hoodie") { b.part(8 - k, y - 1, 3, 3, ober); b.rect(14 + k, y + 5, 1, 2, ober.dark); b.set(14 + k, y + 1, KORDEL); }
      else if (p.top === "jacket") { b.rect(14 + k, y + 1, 1, 6, PULT.dark); b.set(13 + k, y, ober.light); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", spiel = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      const hinterArm: Ramp = { ...ober, light: ober.base, base: ober.dark, dark: ober.deep };
      if (!spiel) {
        rumpfSeite(b, 16 + hub);
        kopfSeite(b, 6 + hub);
        armHaengend(b, 11 + schwung, 16 + hub, ober);
        return b;
      }
      // Playing: the far hand on the joystick, the near hand hammering the buttons; the head leans in
      const kipp = [-1, 0, 1, 0][f], druck = f % 2 === 1;
      if (feld) { b.part(18, 24, 4, 7, PULT); b.part(15, 22, 7, 2, PULT); }
      arm(b, 10, 17, 16 + kipp, 19, hinterArm.base, haut.dark);
      if (feld) knueppel(b, 18, 21, kipp);
      b.part(17 + kipp, 19, 2, 2, haut);
      rumpfSeite(b, 16);
      kopfSeite(b, 7);
      if (feld) knopf(b, 15, 21, druck);
      arm(b, 11, 17, 13, 18 + (druck ? 1 : 0), ober.base, haut.base);
      b.part(15, 18 + (druck ? 1 : 0), 2, 2, haut);
      return b;
    };

    // The head from the front or behind, top at row y
    const kopfVorn = (b: Pixels, y: number, hinten: boolean) => {
      b.part(7, y, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, y + 7, 2, 1, haut.dark);
        b.set(9, y + 5, AUGE); b.set(14, y + 5, AUGE);
        b.rect(7, y, 10, 2, haar.base); b.set(7, y + 2, haar.base); b.set(16, y + 2, haar.base);
      } else {
        b.rect(8, y, 8, 1, haar.base); b.rect(7, y + 1, 10, 5, haar.base);
      }
      if (p.head === "cap") {
        b.part(7, y - 1, 10, 3, muetze, true);
        if (!hinten) b.rect(7, y + 2, 10, 1, muetze.dark);
        else b.rect(10, y + 2, 4, 1, muetze.dark);
      } else if (p.head === "headphones") {
        b.rect(8, y - 1, 8, 1, muetze.dark);
        b.part(5, y + 3, 2, 4, muetze); b.part(17, y + 3, 2, 4, muetze);
      }
    };
    const rumpfVorn = (b: Pixels, y: number, hinten: boolean) => {
      b.part(7 - k, y, 10 + 2 * k, 8, ober);
      if (hinten) { if (p.top === "hoodie") b.part(8, y, 8, 3, { ...ober, base: ober.dark, light: ober.base }); return; }
      if (p.top === "hoodie") { b.set(10, y + 1, KORDEL); b.set(13, y + 1, KORDEL); b.set(10, y + 2, KORDEL); b.set(13, y + 2, KORDEL); b.rect(9, y + 5, 6, 1, ober.dark); }
      else if (p.top === "jacket") { b.rect(11, y, 2, 7, PULT.dark); b.set(10, y, ober.light); b.set(13, y, ober.light); }
      else b.rect(10, y, 4, 1, ober.dark);
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", spiel = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      if (!spiel) {
        b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
        b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
        rumpfVorn(b, 16 + hub, hinten);
        kopfVorn(b, 6 + hub, hinten);
        armHaengend(b, 5 - k, 16 + hub + (gehen && f === 2 ? 1 : 0), ober); armHaengend(b, 17 + k, 16 + hub + (gehen && f === 0 ? 1 : 0), ober);
        return b;
      }
      // Playing: the joystick under the player's left hand, the two buttons under the right; from the front the panel hides the legs
      const kipp = [-1, 0, 1, 0][f], druck = f % 2 === 1, taste = f < 2 ? 0 : 1;
      // From the front the player's left hand is on the right of the image
      const kx = hinten ? 5 : 18, bx = hinten ? [14, 17] : [7, 4];
      const deck = () => { b.part(3, 22, 18, 2, PULT); b.part(5, 24, 14, 7, PULT); };
      if (hinten && feld) deck();
      if (hinten) { b.part(8, 24, 4, 5, hose); b.part(12, 24, 4, 5, hose); b.part(8, 29, 4, 2, SCHUHE); b.part(12, 29, 4, 2, SCHUHE); }
      if (hinten && feld) { knueppel(b, kx, 21, kipp); knopf(b, bx[0], 21, druck && taste === 0); knopf(b, bx[1], 21, druck && taste === 1); }
      rumpfVorn(b, 16, hinten);
      kopfVorn(b, 6, hinten);
      if (!hinten) {
        if (feld) { deck(); knopf(b, bx[0], 21, druck && taste === 0); knopf(b, bx[1], 21, druck && taste === 1); }
        arm(b, 17 + k, 16, kx + kipp, 18, ober.base, haut.base); b.part(kx + kipp, 19, 2, 2, haut);
        // The stick stands between the hand and the viewer
        if (feld) knueppel(b, kx, 21, kipp);
        const hx = bx[taste];
        arm(b, 5 - k, 16, hx, 18 + (druck ? 1 : 0), ober.base, haut.base); b.part(hx, 18 + (druck ? 1 : 0), 2, 2, haut);
      } else {
        // From behind only the elbows show beside the back
        b.part(5 - k, 16, 2, 4, tee ? haut : ober); b.part(17 + k, 16, 2, 4 - (druck ? 1 : 0), tee ? haut : ober);
        if (tee) { b.part(5 - k, 16, 2, 2, ober); b.part(17 + k, 16, 2, 2, ober); }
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
