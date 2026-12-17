import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const MESSING = ramp("#c89a3a"), STAHL = hex("#a4a8b0");

export const locksmith = defineSprite({
  id: "locksmith", category: "characters",
  title: { de: "Schlosser", en: "Locksmith" },
  description: {
    de: "Eine Schlosserin oder ein Schlosser mit hochgekrempelten Ärmeln, einer Weste, einer kurzen Lederschürze oder ohne beides, mit Schiebermütze, Strickmütze oder ohne Kopfbedeckung und mit Schnurrbart, kurzem Bart oder glatt rasiert. Bei der Arbeit steht die Figur neben ihrem Werkzeugkasten und feilt einen Schlüssel nach, dann probiert sie ihn in einem Vorhängeschloss aus, bis der Bügel aufspringt. Statur, Kleidung, Kopfbedeckung, Bart, dazu Haut-, Haar-, Hemd-, Westen-, Hosen-, Mützen- und Kastenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A locksmith with rolled-up sleeves, a waistcoat, a short leather apron or neither, a flat cap, a knitted beanie or bare head, with a moustache, a short beard or clean-shaven. At work they stand beside their toolbox and file a key, then try it in a padlock until the shackle springs open. Build, clothing, headwear, beard, plus skin, hair, shirt, waistcoat, trouser, hat and toolbox colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    outfit: { type: "choice", options: ["waistcoat", "apron", "none"], default: "waistcoat", label: { de: "Kleidung", en: "Clothing" },
      labels: { waistcoat: { de: "Weste", en: "waistcoat" }, apron: { de: "Lederschürze", en: "leather apron" }, none: { de: "nur Hemd", en: "shirt only" } },
      describe: { de: "Eine offene Weste über dem Hemd, eine kurze Schürze vom Gürtel bis zu den Knien oder nur das Hemd.", en: "An open waistcoat over the shirt, a short apron from the belt to the knees, or the shirt alone." } },
    hat: { type: "choice", options: ["cap", "beanie", "none"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { cap: { de: "Schiebermütze", en: "flat cap" }, beanie: { de: "Strickmütze", en: "beanie" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine flache Schiebermütze mit Schirm nach vorn, eine runde Strickmütze mit umgeschlagenem Rand oder bloßes Haar.", en: "A flat cap with its peak to the front, a round knitted beanie with a turned-up edge, or bare hair." } },
    beard: { type: "choice", options: ["none", "moustache", "short"], default: "moustache", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Glatt rasiert, ein Schnurrbart über dem Mund oder ein kurzer Bart ums Kinn, in der Haarfarbe.", en: "Clean-shaven, a moustache over the mouth or a short beard round the chin, in the hair colour." } },
    skin: { type: "color", default: "#e0a888", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Unterarmen, von hell bis dunkel.", en: "Skin colour of face and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a24", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: #5a3a24 Braun, #2a2224 Schwarz, #c8a060 Blond, #a8a49c Grau.", en: "Colour of hair and beard: #5a3a24 brown, #2a2224 black, #c8a060 blond, #a8a49c grey." } },
    shirt: { type: "color", default: "#8aa0b8", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #8aa0b8 Hellblau, #e0dcd0 Weiß, #8a6a4a Khaki.", en: "Colour of the shirt with rolled-up sleeves: #8aa0b8 light blue, #e0dcd0 white, #8a6a4a khaki." } },
    vestColour: { type: "color", default: "#3a3a44", label: { de: "Westenfarbe", en: "Waistcoat colour" },
      describe: { de: "Farbe der Weste oder der Schürze: #3a3a44 Anthrazit, #6a4a30 Leder, #4a5a3a Olivgrün.", en: "Colour of the waistcoat or the apron: #3a3a44 charcoal, #6a4a30 leather, #4a5a3a olive." } },
    trousers: { type: "color", default: "#4a4a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Stiefel sind dunkler: #4a4a40 Grau, #3a4458 Jeansblau, #5a4a3a Braun.", en: "Colour of the trousers, the boots are darker: #4a4a40 grey, #3a4458 denim blue, #5a4a3a brown." } },
    hatColour: { type: "color", default: "#5a5a50", label: { de: "Mützenfarbe", en: "Hat colour" },
      describe: { de: "Farbe der Schiebermütze oder der Strickmütze: #5a5a50 Tweedgrau, #8a2a2a Rot, #2a3a5a Dunkelblau.", en: "Colour of the flat cap or the beanie: #5a5a50 tweed grey, #8a2a2a red, #2a3a5a dark blue." } },
    toolbox: { type: "color", default: "#b03a2a", label: { de: "Werkzeugkasten", en: "Toolbox" },
      describe: { de: "Farbe des Werkzeugkastens neben den Füßen: #b03a2a Rot, #2a5a8a Blau, #6a6a6a Grau.", en: "Colour of the toolbox beside the feet: #b03a2a red, #2a5a8a blue, #6a6a6a grey." } },
  },
  presets: {
    "old-master": { label: { de: "Alter Meister", en: "Old master" }, values: { build: "stout", outfit: "apron", hat: "none", beard: "short", hairColour: "#a8a49c", shirt: "#e0dcd0", vestColour: "#6a4a30", trousers: "#5a4a3a" } },
    "night-call": { label: { de: "Notdienst", en: "Night call" }, values: { outfit: "none", hat: "beanie", beard: "none", hairColour: "#2a2224", skin: "#8a5a3e", shirt: "#2a3a5a", hatColour: "#2a2224", trousers: "#3a4458", toolbox: "#2a5a8a" } },
    "apprentice": { label: { de: "Lehrling", en: "Apprentice" }, values: { hat: "beanie", beard: "none", hairColour: "#c8a060", shirt: "#8a6a4a", vestColour: "#4a5a3a", hatColour: "#8a2a2a", toolbox: "#6a6a6a" } },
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
    const weste = ramp(p.vestColour), muetze = ramp(p.hatColour), kiste = ramp(p.toolbox);
    const hose = { ...h0, light: h0.base }, stiefel: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm: the rolled-up sleeve, the bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 4, hemd); b.rect(x, y + 3, 2, 1, hemd.dark); b.part(x, y + 4, 2, 5, haut); };
    // The key, lying along x: the bow (2 × 2) at x, y, the shaft and its bits to the right (or left with s = -1)
    const schluessel = (b: Pixels, x: number, y: number, s: number) => {
      b.rect(s > 0 ? x : x - 1, y, 2, 2, MESSING.base);
      for (let i = 0; i < 3; i++) b.set(x + s * (2 + i), y + 1, MESSING.light);
      b.set(x + s * 3, y + 2, MESSING.light);
    };
    // The padlock: a brass body 3 × 3 at x, y, the steel shackle above it; open, the short leg lifts out of the body
    const schloss = (b: Pixels, x: number, y: number, offen: boolean) => {
      const o = offen ? 1 : 0;
      b.rect(x, y - 2 - o, 3, 1, STAHL); b.set(x, y - 1 - o, STAHL); b.set(x + 2, y - 1 - o, STAHL);
      b.set(x + 2, y - 1, STAHL);
      b.rect(x, y, 3, 3, MESSING.base); b.set(x + 1, y + 1, AUGE);
    };
    // The toolbox beside the feet, 6 wide from x: a lid line, a steel handle on top
    const kasten = (b: Pixels, x: number) => {
      b.rect(x + 1, 25, 4, 1, STAHL); b.set(x + 1, 26, STAHL); b.set(x + 4, 26, STAHL);
      b.rect(x, 27, 6, 4, kiste.base); b.rect(x, 28, 6, 1, AUGE); b.rect(x + 2, 29, 2, 1, AUGE);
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
      if (hinten) b.rect(x, 7 + y, w, 6, haar.base);
      else if (seite) b.part(x, 8 + y, 2, 3, haar);
      if (p.hat === "cap") {
        // A flat cap: a low crown and the peak to the front
        b.part(x, 4 + y, w, 3, { ...muetze, light: muetze.base }, true);
        if (seite) b.rect(x + w - 2, 7 + y, 3, 1, muetze.dark);
        else if (!hinten) b.rect(x + 1, 7 + y, w - 2, 1, muetze.dark);
        return;
      }
      if (p.hat === "beanie") {
        // A round knitted beanie down to the brow, its turned-up edge one shade darker
        b.part(x, 3 + y, w, 5, { ...muetze, light: muetze.base }, true);
        b.rect(x, 7 + y, w, 1, muetze.dark);
        return;
      }
      b.part(x, 4 + y, w, 3, haar, true); b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
    };
    // The torso with the waistcoat or the apron
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.outfit === "none") return;
      if (p.outfit === "waistcoat") {
        if (hinten) { b.part(x, 16 + y, w, 9, weste); return; }
        if (vorn) {
          // Two front panels, the shirt in a V between them, two buttons
          const m = x + Math.floor(w / 2);
          b.part(x, 16 + y, w, 9, weste);
          b.rect(m - 1, 16 + y, 2, 4, hemd.base); b.set(m - 2, 16 + y, hemd.base); b.set(m + 1, 16 + y, hemd.base);
          b.rect(m - 1, 20 + y, 1, 5, weste.dark);
          b.set(m - 2, 21 + y, MESSING.light); b.set(m - 2, 23 + y, MESSING.light);
        } else b.part(x + 1, 16 + y, w - 1, 9, weste);
        return;
      }
      // A short leather apron from the belt to the knees; from behind only its ties
      if (hinten) { b.rect(x, 21 + y, w, 1, weste.dark); b.rect(x + Math.floor(w / 2) - 1, 22 + y, 1, 2, weste.dark); return; }
      if (vorn) b.part(x + 1, 21 + y, w - 2, 7, weste);
      else b.part(x + w - 2, 21 + y, 3, 7, weste);
      b.rect(x, 21 + y, w, 1, weste.dark);
    };

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 3, r); b.part(x, 28, 4, 3, stiefel); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 6 + 2 * k, hub, false, false);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      kasten(b, 17);
      b.part(11, 16, 2, 4, hemd);
      if (f < 2) {
        // Filing: one hand holds the key out, the other draws the file along its bits
        linie(b, 12, 20, 16, 20, haut.base); schluessel(b, 17, 19, 1);
        linie(b, 12, 19, 15 + f, 18, haut.base); linie(b, 16 + f, 18, 19 + f, 19, STAHL);
        return b;
      }
      // Trying the key: the padlock in one hand, the other turns the key; the shackle springs open in frame 4
      linie(b, 12, 21, 17, 21, haut.base); schloss(b, 18, 19, f === 3);
      linie(b, 12, 19, 16, 18, haut.base); b.rect(17, 18, 2, 1, MESSING.base);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 2, hose); b.part(x, 28 + y, 4, 3, stiefel); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !hinten, hinten);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      kopf(b, 7, 10, hub, false, hinten);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // Sleeves at the sides, the forearms bend in to the key at the chest
      b.part(5 - k, 16, 2, 4, hemd); b.part(17 + k, 16, 2, 4, hemd);
      // The toolbox stands beside the feet: on the right from the front, on the left from behind
      if (hinten) {
        kasten(b, 1);
        linie(b, 6 - k, 20, 8, 22 - (f % 2), haut.base);
        linie(b, 17 + k, 20, 15, f < 2 ? 21 + (f % 2) : 19 - (f % 2), haut.base);
        return b;
      }
      kasten(b, 17);
      if (f < 2) {
        linie(b, 6 - k, 20, 8, 21, haut.base); schluessel(b, 9, 20, 1);
        linie(b, 17 + k, 20, 16 - f, 19, haut.base); linie(b, 15 - f, 19, 12 - f, 20, STAHL);
        return b;
      }
      linie(b, 6 - k, 20, 8, 21, haut.base); schloss(b, 9, 20, f === 3);
      linie(b, 17 + k, 20, 14, 21, haut.base); b.rect(12, 21, 2, 1, MESSING.base);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
