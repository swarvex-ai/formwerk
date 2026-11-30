import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHUHE = ramp("#3a2a24"), AUGE = hex("#2a2a30"), SCHIRM = hex("#2a2a30"), STIEL = hex("#5a4030");

export const conductor = defineSprite({
  id: "conductor", category: "characters",
  title: { de: "Schaffner", en: "Conductor" },
  description: {
    de: "Ein Schaffner oder Bahnbeamter im langen Uniformmantel mit zwei Knopfreihen und Schirmmütze, der zur Abfahrt pfeift, die Kelle hebt oder die Fahne zeigt: Statur, Mütze, Schnurrbart, Uhrkette, Signal, dazu Haut-, Haar-, Uniform-, Besatz-, Signal- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A railway conductor or station official in a long uniform coat with two rows of buttons and a peaked cap, who blows the whistle, raises the signal paddle or shows the flag for departure: build, cap, moustache, watch chain, signal, plus skin, hair, uniform, trim, signal and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    cap: { type: "boolean", default: true, label: { de: "Mütze", en: "Cap" },
      describe: { de: "Eine Schirmmütze in der Uniformfarbe mit einem Band in der Besatzfarbe und dunklem Schirm nach vorn; ohne Mütze sind die Haare zu sehen.", en: "A peaked cap in the uniform colour with a band in the trim colour and a dark peak to the front; without it the hair shows." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "Ein Schnurrbart in der Haarfarbe, vier Pixel breit über dem Mund.", en: "A moustache in the hair colour, four pixels wide above the mouth." } },
    chain: { type: "boolean", default: true, label: { de: "Uhrkette", en: "Watch chain" },
      describe: { de: "Eine Taschenuhrkette in der Besatzfarbe, die vorn vom Knopf zur Manteltasche hängt.", en: "A pocket watch chain in the trim colour that hangs from a button to the coat pocket at the front." } },
    signal: { type: "choice", options: ["whistle", "paddle", "flag"], default: "whistle", label: { de: "Signal", en: "Signal" },
      labels: { whistle: { de: "Pfeife", en: "Whistle" }, paddle: { de: "Kelle", en: "Paddle" }, flag: { de: "Fahne", en: "Flag" } },
      describe: { de: "Womit er in der Signal-Animation die Abfahrt gibt: die Pfeife an den Mund, die runde Kelle an einem Stiel hoch über den Kopf oder eine kleine Fahne am Stab.", en: "What he gives the departure signal with in the signal animation: the whistle to the mouth, the round paddle on a handle high above the head, or a small flag on a stick." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Schnurrbart, braun oder schwarz, grau bei einem älteren Schaffner.", en: "Colour of the hair and moustache, brown or black, grey for an older conductor." } },
    uniform: { type: "color", default: "#2a3448", label: { de: "Uniform", en: "Uniform" },
      describe: { de: "Farbe von Mantel, Ärmeln und Mütze, meist Dunkelblau, auch Schwarz oder Flaschengrün.", en: "Colour of the coat, sleeves and cap, usually navy, also black or bottle green." } },
    trimColour: { type: "color", default: "#c89a3a", label: { de: "Besatzfarbe", en: "Trim colour" },
      describe: { de: "Farbe von Mützenband, Knöpfen, Uhrkette und Pfeife, etwa Messing oder Silber.", en: "Colour of the cap band, buttons, watch chain and whistle, such as brass or silver." } },
    signalColour: { type: "color", default: "#c83a2a", label: { de: "Signalfarbe", en: "Signal colour" },
      describe: { de: "Farbe der Kelle oder Fahne: Grün heißt Abfahrt, Rot heißt Halt.", en: "Colour of the paddle or flag: green means depart, red means stop." } },
    trousers: { type: "color", default: "#22242c", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose.", en: "Colour of the trousers." } },
  },
  presets: {
    conductor: { label: { de: "Schaffner", en: "Conductor" }, values: { signal: "whistle" } },
    guard: { label: { de: "Zugbegleiter", en: "Guard" }, values: { signal: "flag", signalColour: "#3a8a3a", uniform: "#1e1e26", moustache: false, chain: false } },
    dispatcher: { label: { de: "Aufsicht", en: "Dispatcher" }, values: { signal: "paddle", signalColour: "#2a8a4a", build: "stout", hairColour: "#8a8a88" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "signal", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), uni = ramp(p.uniform), hose = ramp(p.trousers), sig = ramp(p.signalColour);
    const BESATZ = hex(p.trimColour);
    const k = p.build === "stout" ? 1 : 0;
    // The cap: crown in the uniform colour, band in the trim colour (rows 4 to 7)
    const muetze = (b: Pixels, x: number, w: number, y: number) => { b.part(x, 4 + y, w, 3, uni, true); b.rect(x, 7 + y, w, 1, BESATZ); };
    // The signal held up in the hand whose top row is y: the round paddle (5 × 5) on a short handle, or a flag on a stick
    const zeichen = (b: Pixels, x: number, y: number) => {
      if (p.signal === "paddle") { b.rect(x, y - 2, 1, 2, STIEL); b.part(x - 2, y - 7, 5, 5, sig, true); }
      else if (p.signal === "flag") { b.rect(x, y - 6, 1, 6, STIEL); b.part(x + 1, y - 6, 3, 3, sig); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", geben = animation === "signal";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : geben ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The long coat reaches over the knees
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, uni);
      b.set(14 + k, 18 + hub, BESATZ); b.set(14 + k, 21 + hub, BESATZ);
      if (p.chain) b.set(13 + k, 22 + hub, BESATZ);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (p.moustache) b.rect(15, 13 + hub, 2, 1, haar.base);
      if (p.cap) {
        muetze(b, 9, 9, hub);
        b.rect(15, 8 + hub, 5, 1, SCHIRM);
        b.part(9, 8 + hub, 1, 3, haar);
      } else {
        b.part(9, 8 + hub, 1, 3, haar);
        b.rect(9, 6 + hub, 9, 2, haar.base);
      }
      const stufe = geben ? [0, 1, 2, 1][f] : 0;
      if (stufe && p.signal === "whistle") {
        if (stufe === 1) { b.part(11, 16, 2, 3, uni); b.rect(12, 19, 2, 2, uni.dark); b.part(14, 19, 1, 2, haut); }
        else { b.part(11, 16, 2, 2, uni); b.rect(13, 15, 2, 2, uni.dark); b.part(15, 14, 2, 2, haut); b.rect(17, 14, 2, 1, BESATZ); }
      } else if (stufe === 1) {
        b.part(11, 16, 2, 4, uni); b.rect(12, 20, 5, 2, uni.dark); b.part(17, 20, 2, 2, haut);
        zeichen(b, p.signal === "flag" ? 18 : 19, 20);
      } else if (stufe === 2) {
        b.part(11, 16, 2, 2, uni); b.rect(12, 17, 6, 2, uni.dark); b.part(18, 16, 2, 2, haut);
        zeichen(b, p.signal === "flag" ? 19 : 20, 16);
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, uni); b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", geben = animation === "signal", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : geben ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, uni); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 26 + links, 4, 3, hose); b.part(12, 26 + rechts, 4, 3, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, uni);
      if (!hinten) {
        // Two rows of buttons, the coat parting below them
        for (const y of [18, 21]) { b.set(10, y + hub, BESATZ); b.set(13, y + hub, BESATZ); }
        b.rect(11, 24 + hub, 2, 2, uni.dark);
        if (p.chain) { b.set(14, 22 + hub, BESATZ); b.set(15, 21 + hub, BESATZ); }
      } else b.rect(11, 22 + hub, 2, 4, uni.dark);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        if (p.moustache) b.rect(10, 13 + hub, 4, 1, haar.dark);
        else b.rect(11, 13 + hub, 2, 1, haut.base);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.cap) {
          muetze(b, 7, 10, hub);
          b.rect(8, 8 + hub, 8, 1, SCHIRM);
          b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        } else b.rect(7, 6 + hub, 10, 2, haar.base);
      } else if (p.cap) {
        muetze(b, 7, 10, hub); b.rect(7, 8 + hub, 10, 6, haar.base);
      } else { b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base); }
      const stufe = geben ? [0, 1, 2, 1][f] : 0;
      // The arm on the right of the image gives the signal; the other one hangs still
      const ax = hinten ? 5 - k : 17 + k;
      if (stufe && p.signal === "whistle") {
        arm(hinten ? 17 + k : 5 - k, 0);
        if (hinten) { b.part(ax, 16, 2, 2, uni); b.part(ax + 1, 14, 2, 2, uni); }
        else if (stufe === 1) { b.part(ax, 16, 2, 3, uni); b.rect(15, 19, 2 + k, 2, uni.dark); b.part(14, 19, 1, 2, haut); }
        else { b.part(ax, 15, 2, 3, uni); b.rect(14, 15, 3 + k, 2, uni.dark); b.part(12, 14, 2, 3, haut); b.rect(10, 14, 2, 1, BESATZ); }
      } else if (stufe) {
        arm(hinten ? 17 + k : 5 - k, 0);
        // Halfway the forearm points up and out, then the arm goes straight up beside the head
        const x1 = hinten ? ax - 1 : ax + 2, x2 = hinten ? ax - 1 : ax + 1;
        if (stufe === 1) { b.part(ax, 14, 2, 3, uni); b.part(x1, 11, 2, 3, uni); b.part(x1, 9, 2, 2, haut); zeichen(b, x1, 9); }
        else { b.part(ax, 15, 2, 2, uni); b.part(x2, 10, 2, 5, uni); b.part(x2, 8, 2, 2, haut); zeichen(b, x2 + (hinten ? 0 : 1), 8); }
      } else {
        arm(5 - k, gehen && f === 2 ? 1 : 0); arm(17 + k, gehen && f === 0 ? 1 : 0);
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
