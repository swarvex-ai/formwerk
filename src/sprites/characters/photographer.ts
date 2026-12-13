import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#201828"), BLITZ = hex("#fffcec");
// Camera black and reflector silver with few shades, so the sheet stays inside its colour budget
const KAMERA: Ramp = { ...ramp("#34363c"), light: hex("#34363c") }, SILBER: Ramp = { ...ramp("#b8bcc4"), light: BLITZ };

export const photographer = defineSprite({
  id: "photographer", category: "characters",
  title: { de: "Fotograf", en: "Photographer" },
  description: {
    de: "Ein Fotograf oder eine Fotografin mit einer Kamera am Riemen vor der Brust, auf Wunsch in einer Fotografenweste mit Taschen und mit einer Schiebermütze. Bei der Arbeit hebt er die Kamera vors Gesicht, der Blitz geht hell auf und verglimmt. Statur, Frisur, Kamera (moderne Spiegelreflexkamera mit Aufsteckblitz oder alte Pressekamera mit rundem Blitzschirm), Weste und Mütze, dazu Haut-, Haar-, Hemd-, Westen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A photographer with a camera on a strap before the chest, if wanted in a photographer's vest with pockets and a flat cap. At work the camera comes up before the face, the flash goes off brightly and fades. Build, hair, camera (a modern reflex camera with a flash on top or an old press camera with a round flash reflector), vest and cap, plus skin, hair, shirt, vest and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Oberkörper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "long"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, long: { de: "lang", en: "long" } },
      describe: { de: "Kurze Haare oder lange Haare bis auf die Schultern.", en: "Short hair, or long hair down to the shoulders." } },
    camera: { type: "choice", options: ["reflex", "press"], default: "reflex", label: { de: "Kamera", en: "Camera" },
      labels: { reflex: { de: "Spiegelreflex", en: "reflex" }, press: { de: "Pressekamera", en: "press" } },
      describe: { de: "Eine moderne schwarze Spiegelreflexkamera mit Objektiv und Aufsteckblitz, oder eine alte Pressekamera mit einem runden silbernen Blitzschirm an der Seite, wie bei Reportern um 1940.", en: "A modern black reflex camera with a lens and a flash on top, or an old press camera with a round silver flash reflector at its side, as reporters used around 1940." } },
    vest: { type: "choice", options: ["on", "off"], default: "on", label: { de: "Weste", en: "Vest" },
      labels: { on: { de: "mit", en: "on" }, off: { de: "ohne", en: "off" } },
      describe: { de: "Eine Fotografenweste mit aufgesetzten Taschen über dem Hemd, oder nur das Hemd.", en: "A photographer's vest with patch pockets over the shirt, or the shirt alone." } },
    hat: { type: "choice", options: ["none", "cap"], default: "none", label: { de: "Mütze", en: "Cap" },
      labels: { none: { de: "keine", en: "none" }, cap: { de: "Schiebermütze", en: "flat cap" } },
      describe: { de: "Ohne Kopfbedeckung, oder eine flache Schiebermütze mit kurzem Schirm in der Westenfarbe.", en: "Bare-headed, or a flat cap with a short peak in the vest colour." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of the face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, rot, blond oder grau.", en: "Colour of the hair: brown, black, red, blond or grey." } },
    shirt: { type: "color", default: "#4a6a9a", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe von Hemd und Ärmeln: #4a6a9a Blau, #e6e2d8 Weiß, #5a5a6c Grau; sehr dunkle Töne verschlucken die schwarze Kamera.", en: "Colour of the shirt and sleeves: #4a6a9a blue, #e6e2d8 white, #5a5a6c grey; very dark shades swallow the black camera." } },
    vestColour: { type: "color", default: "#9a8a5a", label: { de: "Westenfarbe", en: "Vest colour" },
      describe: { de: "Farbe von Weste und Mütze: #9a8a5a Khaki, #5a6a44 Oliv, #3a3a40 Anthrazit.", en: "Colour of the vest and the cap: #9a8a5a khaki, #5a6a44 olive, #3a3a40 charcoal." } },
    trousers: { type: "color", default: "#3e3c48", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe nehmen ihre dunkelsten Töne.", en: "Colour of the trousers; the shoes take their darkest shades." } },
  },
  presets: {
    "nature-photographer": { label: { de: "Naturfotografin", en: "Nature photographer" }, values: { hair: "long", vest: "on", hat: "cap", vestColour: "#5a6a44", shirt: "#c8b890", hairColour: "#a8502a" } },
    "press-photographer": { label: { de: "Pressefotograf", en: "Press photographer" }, values: { camera: "press", vest: "off", hat: "cap", shirt: "#e6e2d8", vestColour: "#5a5248", trousers: "#4a4440" } },
    "wedding-photographer": { label: { de: "Hochzeitsfotograf", en: "Wedding photographer" }, values: { build: "stout", vest: "off", hat: "none", shirt: "#5a5a6c", trousers: "#2c2c34", skin: "#8a5a3a", hairColour: "#201c1c" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 5, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar: Ramp = { ...ramp(p.hairColour), light: hex(p.hairColour) }, hemd = ramp(p.shirt), weste = ramp(p.vestColour), hose = ramp(p.trousers);
    // The shoes come from the deepest shades of the trousers
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, presse = p.camera === "press", mitWeste = p.vest === "on", muetze = p.hat === "cap";
    // A line of w × w blocks from x0, y0 to x1, y1 (an arm)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, w = 2) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), w, w, c);
    };
    // The flash at cx, cy: a white burst with rays (stufe 2), a small white glow (stufe 1)
    const blitz = (b: Pixels, cx: number, cy: number, stufe: number) => {
      const n = stufe === 2 ? 3 : 1;
      for (let i = 1; i <= n; i++) { b.set(cx - i, cy, BLITZ); b.set(cx + i, cy, BLITZ); b.set(cx, cy - i, BLITZ); b.set(cx, cy + i, BLITZ); }
      if (stufe === 2) { b.rect(cx - 1, cy - 1, 3, 3, BLITZ); for (const [dx, dy] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) b.set(cx + dx, cy + dy, BLITZ); }
      b.set(cx, cy, BLITZ);
    };
    // The camera seen from the front, its top left at x, y: a black body with the lens to the viewer and the flash on top,
    // or the press camera with its round reflector to the right; returns the centre of the flash
    const kameraVorn = (b: Pixels, x: number, y: number): [number, number] => {
      b.part(x, y, 7, 4, KAMERA);
      b.rect(x + 2, y + 1, 3, 3, AUGE); b.set(x + 3, y + 2, SILBER.light);
      if (!presse) { b.part(x + 2, y - 2, 3, 2, KAMERA); b.rect(x + 2, y - 2, 3, 1, SILBER.base); return [x + 3, y - 3]; }
      b.rect(x + 7, y - 5, 3, 5, SILBER.base); b.rect(x + 6, y - 4, 5, 3, SILBER.base); b.rect(x + 7, y - 5, 3, 1, SILBER.light); b.set(x + 8, y - 3, BLITZ);
      return [x + 8, y - 3];
    };
    // The camera from the side (facing right), its top left at x, y; returns the centre of the flash
    const kameraSeite = (b: Pixels, x: number, y: number): [number, number] => {
      b.part(x, y, 4, 4, KAMERA);
      b.part(x + 4, y + 1, 2, 3, KAMERA); b.set(x + 5, y + 1, SILBER.light);
      if (!presse) { b.part(x + 1, y - 2, 3, 2, KAMERA); b.rect(x + 3, y - 2, 1, 2, SILBER.base); return [x + 4, y - 4]; }
      b.rect(x + 3, y - 6, 2, 6, SILBER.base); b.rect(x + 3, y - 6, 1, 6, SILBER.light); b.set(x + 5, y - 4, BLITZ);
      return [x + 4, y - 4];
    };
    // The camera hanging on its strap at the chest, small: a body with the lens to the front
    const kameraHaengt = (b: Pixels, x: number, y: number, vorn: boolean) => {
      if (vorn) {
        b.part(x, y, 5, 3, KAMERA); b.rect(x + 1, y + 1, 3, 2, AUGE); b.set(x + 2, y + 1, SILBER.light);
        if (presse) { b.rect(x + 4, y - 2, 3, 3, SILBER.base); b.set(x + 5, y - 1, SILBER.light); }
      } else {
        b.part(x, y, 3, 3, KAMERA); b.rect(x + 3, y + 1, 1, 2, KAMERA.dark); b.set(x + 3, y + 1, SILBER.light);
        if (presse) b.rect(x + 1, y - 2, 2, 2, SILBER.base);
      }
    };
    const armHaengend = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 6, hemd); b.part(x, y + 6, 2, 2, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const bob = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 23, 3, 6, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + bob, 6 + 2 * k, 8, hemd);
      if (mitWeste) { b.part(9 - k, 16 + bob, 5 + 2 * k, 8, weste); b.rect(12 + k, 20 + bob, 2, 2, weste.dark); }
      if (p.hair === "long") b.part(8, 9 + bob, 3, 7, haar);
      b.part(9, 7 + bob, 9, 9, haut, true);
      b.set(17, 12 + bob, haut.base);
      b.set(15, 11 + bob, AUGE);
      b.part(9, 7 + bob, 9, 2, haar); b.rect(9, 9 + bob, 2, 2, haar.base);
      if (muetze) { b.part(8, 5 + bob, 10, 3, weste); b.rect(16, 7 + bob, 3, 1, weste.dark); }
      if (!arbeit) {
        // The strap runs from the neck to the camera before the belly
        b.set(14, 17 + bob, KAMERA.base); b.set(15, 18 + bob, KAMERA.base);
        kameraHaengt(b, 14, 19 + bob, false);
        armHaengend(b, 11 + schwung, 16 + bob);
        return b;
      }
      // Working: the camera before the eye; flash on the second frame, glow on the third, the finger winds on the fourth
      const tief = f === 3 ? 1 : 0;
      b.part(14, 12 + tief, 2, 2, haut);
      const [fx, fy] = kameraSeite(b, 15, 9 + tief);
      linie(b, 11, 17, 18, 14 + tief, hemd.base);
      b.part(19, 13 + tief, 2, 2, haut);
      if (f === 1) blitz(b, fx, fy, 2); else if (f === 2) blitz(b, fx, fy, 1);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const bob = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 23 + links, 4, 6, hose); b.part(12, 23 + rechts, 4, 6, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + bob, 10 + 2 * k, 8, hemd);
      if (mitWeste) {
        if (hinten) b.part(7 - k, 16 + bob, 10 + 2 * k, 8, weste);
        else {
          b.part(7 - k, 16 + bob, 4 + k, 8, weste); b.part(13, 16 + bob, 4 + k, 8, weste);
          b.rect(8 - k, 19 + bob, 2, 2, weste.dark); b.rect(14 + k, 19 + bob, 2, 2, weste.dark);
        }
      }
      if (p.hair === "long") b.part(6, 8 + bob, 12, hinten ? 9 : 8, haar);
      b.part(7, 7 + bob, 10, 9, haut, true);
      if (!hinten) {
        b.set(9, 11 + bob, AUGE); b.set(14, 11 + bob, AUGE);
        b.rect(11, 13 + bob, 2, 1, haut.dark);
        b.part(7, 7 + bob, 10, 2, haar);
      } else b.part(7, 7 + bob, 10, 6, haar, true);
      if (muetze) { b.part(6, 5 + bob, 12, 3, weste); if (!hinten) b.rect(8, 8 + bob, 8, 1, weste.dark); }
      if (!arbeit) {
        if (!hinten) {
          // The strap from both shoulders down to the camera at the chest
          b.set(9, 17 + bob, KAMERA.base); b.set(9, 18 + bob, KAMERA.base);
          b.set(14, 17 + bob, KAMERA.base); b.set(14, 18 + bob, KAMERA.base);
          kameraHaengt(b, 9, 19 + bob, true);
        }
        const vorL = gehen && f === 0 ? 1 : 0, vorR = gehen && f === 2 ? 1 : 0;
        armHaengend(b, 5 - k, 16 + bob + vorL); armHaengend(b, 17 + k, 16 + bob + vorR);
        return b;
      }
      const tief = f === 3 ? 1 : 0;
      if (hinten) {
        // From behind: both elbows out, the hands up before the face; the flash lights up above the head
        b.part(5 - k, 13, 2, 5, hemd); b.part(17 + k, 13, 2, 5, hemd);
        b.part(6 - k, 12 + tief, 2, 2, haut); b.part(16 + k, 12 + tief, 2, 2, haut);
        if (f === 1) blitz(b, presse ? 15 : 12, 4, 2); else if (f === 2) blitz(b, presse ? 15 : 12, 4, 1);
        return b;
      }
      // From the front: both hands hold the camera before the eyes
      b.part(5 - k, 13, 2, 5, hemd); b.part(17 + k, 13, 2, 5, hemd);
      const [fx, fy] = kameraVorn(b, 8, 9 + tief);
      b.part(6, 10 + tief, 2, 3, haut); b.part(15, 10 + tief, 2, 3, haut);
      if (f === 1) blitz(b, fx, fy, 2); else if (f === 2) blitz(b, fx, fy, 1);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
