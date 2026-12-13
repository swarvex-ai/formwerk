import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHWARZ = ramp("#34363c"), VISIER = ramp("#28303e"), AUGE = hex("#1e1820"), WEISS = hex("#eeece6");

export const racingDriver = defineSprite({
  id: "racing-driver", category: "characters",
  title: { de: "Rennfahrer", en: "Racing driver" },
  description: {
    de: "Ein Rennfahrer oder eine Rennfahrerin im einteiligen Rennanzug mit Streifen an Armen, Beinen und Schultern, mit Integralhelm und dunklem oder hochgeklapptem Visier, Helmstreifen, Halskragen, schwarzen Handschuhen und Stiefeln, auf Wunsch mit Startnummer auf der Brust. Bei der Arbeit winkt eine Hand, oder beide Fäuste werden jubelnd hochgerissen: Statur, Visier, Startnummer, Tätigkeit, dazu Anzug-, Streifen-, Helm- und Hautfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A racing driver in a one-piece race suit with stripes on the arms, legs and shoulders, with a full-face helmet and a dark or raised visor, a helmet stripe, a neck collar, black gloves and boots, and if wanted a race number on the chest. At work a hand waves, or both fists punch the air in a cheer: build, visor, number, action, plus suit, stripe, helmet and skin colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Anzug ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout suit is two pixels wider, the arms sit further out." } },
    visor: { type: "choice", options: ["dark", "open"], default: "dark", label: { de: "Visier", en: "Visor" },
      labels: { dark: { de: "dunkel", en: "dark" }, open: { de: "hochgeklappt", en: "raised" } },
      describe: { de: "Ein geschlossenes, dunkel getöntes Visier, wie im Rennen, oder ein hochgeklapptes Visier, unter dem man die Augen sieht, wie in der Boxengasse.", en: "A closed, dark tinted visor, as in a race, or a raised visor that shows the eyes, as in the pit lane." } },
    number: { type: "choice", options: ["on", "off"], default: "on", label: { de: "Startnummer", en: "Race number" },
      labels: { on: { de: "mit", en: "on" }, off: { de: "ohne", en: "off" } },
      describe: { de: "Ein weißes Feld mit einer Startnummer auf der Brust, oder ein glatter Anzug ohne Nummer.", en: "A white panel with a race number on the chest, or a plain suit without a number." } },
    action: { type: "choice", options: ["wave", "cheer"], default: "wave", label: { de: "Tätigkeit", en: "Action" },
      labels: { wave: { de: "winken", en: "wave" }, cheer: { de: "jubeln", en: "cheer" } },
      describe: { de: "Bei der Arbeit winkt eine erhobene Hand hin und her, wie bei der Fahrervorstellung, oder beide Fäuste werden im Wechsel hochgerissen, wie nach einem Sieg.", en: "At work a raised hand waves to and fro, as at the drivers' parade, or both fists punch the air in turn, as after a win." } },
    suit: { type: "color", default: "#c83030", label: { de: "Anzug", en: "Suit" },
      describe: { de: "Farbe des Rennanzugs: #c83030 Rot, #2a50a0 Blau, #e0b030 Gelb, #3a8a4a Grün.", en: "Colour of the race suit: #c83030 red, #2a50a0 blue, #e0b030 yellow, #3a8a4a green." } },
    stripes: { type: "color", default: "#e8e6e0", label: { de: "Streifen", en: "Stripes" },
      describe: { de: "Farbe der Streifen an Armen, Beinen und Schultern: #e8e6e0 Weiß, #20242c Schwarz, #e0b030 Gelb.", en: "Colour of the stripes on the arms, legs and shoulders: #e8e6e0 white, #20242c black, #e0b030 yellow." } },
    helmet: { type: "color", default: "#e8e6e0", label: { de: "Helm", en: "Helmet" },
      describe: { de: "Farbe des Helms, über den ein Streifen in der Anzugfarbe läuft: #e8e6e0 Weiß, #e0b030 Gelb, #34363c Schwarz.", en: "Colour of the helmet, with a stripe in the suit colour over it: #e8e6e0 white, #e0b030 yellow, #34363c black." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe um die Augen, nur bei hochgeklapptem Visier zu sehen, von hell bis dunkel.", en: "Skin colour around the eyes, seen only with the visor raised, from light to dark." } },
  },
  presets: {
    champion: { label: { de: "Sieger", en: "Champion" }, values: { visor: "open", number: "on", action: "cheer" } },
    "kart-kid": { label: { de: "Kartkind", en: "Kart kid" }, values: { visor: "open", number: "off", action: "wave", suit: "#2a50a0", stripes: "#e0b030", helmet: "#e8e6e0", skin: "#8a5a3a" } },
    "night-racer": { label: { de: "Nachtrennen", en: "Night racer" }, values: { build: "stout", visor: "dark", number: "on", action: "wave", suit: "#34363c", stripes: "#e0b030", helmet: "#e0b030" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 6, loop: true },
    { name: "work", frames: 4, fps: 5, loop: true },
  ],
  grounded: true,
  build(p) {
    const anzug = ramp(p.suit), streifen = ramp(p.stripes), helmFarbe = ramp(p.helmet), haut = ramp(p.skin);
    const k = p.build === "stout" ? 1 : 0, offen = p.visor === "open", nummer = p.number === "on", jubel = p.action === "cheer";
    // A line of w × w blocks from x0, y0 to x1, y1 (an arm)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, w = 1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), w, w, c);
    };
    // A black glove
    const hand = (b: Pixels, x: number, y: number) => b.part(x, y, 3, 2, SCHWARZ);
    // The white number panel: a square with two dark digits
    const feld = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 4, 3, WEISS);
      b.set(x + 1, y + 1, AUGE); b.set(x + 2, y + 1, AUGE);
    };

    // The full-face helmet around the head at cx, cy; seite: seen from the side (facing right), hinten: from behind
    const helm = (b: Pixels, cx: number, cy: number, seite: boolean, hinten: boolean) => {
      b.ellipse(cx, cy, 5, 5, helmFarbe);
      // The helmet stripe in the suit colour, over the crown from front to back
      if (seite) b.rect(cx - 4, cy - 3, 7, 1, anzug.base); else b.rect(cx - 1, cy - 5, 2, hinten ? 9 : 4, anzug.base);
      if (hinten) return;
      // The visor opening: a band across the face; raised, it shows skin and eyes with the dark visor above
      const vx = seite ? cx + 1 : cx - 3, vw = seite ? 4 : 7;
      if (!offen) {
        b.part(vx, cy, vw, 2, VISIER); b.set(vx + vw - 2, cy, VISIER.light);
        return;
      }
      b.rect(vx, cy, vw, 2, haut.base); b.rect(vx, cy + 1, vw, 1, haut.dark);
      if (seite) b.set(cx + 3, cy, AUGE); else { b.set(cx - 2, cy, AUGE); b.set(cx + 1, cy, AUGE); }
      b.rect(vx, cy - 1, vw, 1, VISIER.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? [0, -1, 0, -1][f] : animation === "idle" && f === 1 ? 1 : arbeit && jubel ? [0, -1, 0, -1][f] : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => {
        b.part(x, 23, 4, 5, r); b.rect(x + 1, 23, 1, 5, streifen.base); b.part(x, 28, 5, 3, SCHWARZ);
      };
      bein(9 - schritt, { ...anzug, base: anzug.dark });
      b.part(8 - k, 15 + hub, 8 + k, 8, anzug);
      bein(11 + schritt, anzug);
      // Collar and shoulder stripe; the number shows only from the front
      b.rect(10, 14 + hub, 6, 1, SCHWARZ.base);
      b.rect(9 - k, 15 + hub, 6 + k, 1, streifen.base);
      helm(b, 13, 9 + hub, true, false);
      const armHaengt = () => {
        b.part(10, 15 + hub, 3, 6, anzug); b.rect(11, 15 + hub, 1, 6, streifen.base); hand(b, 10, 21 + hub);
      };
      if (!arbeit) { armHaengt(); return b; }
      if (!jubel) {
        // Waving: the upper arm reaches forward, the forearm up before the helmet, the glove sways to and fro
        const hx = [17, 18, 19, 18][f];
        b.part(17, 10, 3, 8, anzug); b.rect(18, 10, 1, 8, streifen.base); b.part(10, 15, 9, 3, anzug); b.rect(10, 16, 8, 1, streifen.base);
        if (hx > 17) b.set(hx + 1, 10, anzug.base);
        hand(b, hx, 8);
        return b;
      }
      // Cheering: the fist shoots up above the helmet on the first and third frame, and drops to the shoulder between
      if (f % 2 === 0) { linie(b, 11, 16 + hub, 15, 4 + hub, anzug.base, 3); b.part(15, 2 + hub, 3, 3, SCHWARZ); }
      else { linie(b, 11, 16 + hub, 16, 10 + hub, anzug.base, 3); b.part(16, 8 + hub, 3, 3, SCHWARZ); }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? [0, -1, 0, -1][f] : animation === "idle" && f === 1 ? 1 : arbeit && jubel ? [0, -1, 0, -1][f] : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // Each leg carries its stripe on the outer side
      const bein = (x: number, y: number, sx: number) => {
        b.part(x, 23 + y, 4, 5, anzug); b.rect(sx, 23 + y, 1, 5, streifen.base); b.part(x, 28 + y, 4, 3, SCHWARZ);
      };
      bein(7, links, 7); bein(13, rechts, 16);
      b.part(6 - k, 15 + hub, 12 + 2 * k, 8, anzug);
      // Shoulder stripes from the collar out to the arms, the collar, a belt line
      b.rect(6 - k, 15 + hub, 12 + 2 * k, 1, streifen.base);
      b.rect(9, 14 + hub, 6, 1, SCHWARZ.base);
      b.rect(6 - k, 22 + hub, 12 + 2 * k, 1, anzug.dark);
      if (!hinten && nummer) feld(b, 10, 17 + hub);
      helm(b, 12, 9 + hub, false, hinten);
      // The free arm on the left as seen from the front; the working arm on the right, drawn once and mirrored for the back
      const ax = 3 - k, wx = 18 + k;
      const armHaengt = (b2: Pixels, x: number, y: number, sx: number) => {
        b2.part(x, y, 3, 6, anzug); b2.rect(sx, y, 1, 6, streifen.base); hand(b2, x, y + 6);
      };
      const l = new Pixels(W, H);
      if (!arbeit || !jubel) armHaengt(b, hinten ? wx : ax, 15 + hub, hinten ? wx + 2 : ax);
      if (!arbeit) {
        armHaengt(l, wx, 15 + hub, wx + 2);
        b.blit(l, 0, 0, hinten);
        return b;
      }
      if (!jubel) {
        const hx = wx - k + [0, 1, 2, 1][f];
        l.part(wx, 10, 3, 6, anzug); l.rect(wx + 2, 10, 1, 6, streifen.base); hand(l, hx, 8);
        if (hx > wx) l.set(wx + 2, 10, anzug.base);
        b.blit(l, 0, 0, hinten);
        return b;
      }
      // Cheering: the two fists go up in turn; the raised one above the helmet edge, the other at the shoulder
      const faust = (x: number, oben: boolean, aussen: number) => {
        if (oben) { b.part(x, 8 + hub, 3, 7, anzug); b.rect(aussen, 8 + hub, 1, 7, streifen.base); b.part(x, 5 + hub, 3, 3, SCHWARZ); }
        else { b.part(x, 12 + hub, 3, 4, anzug); b.rect(aussen, 12 + hub, 1, 4, streifen.base); b.part(x, 10 + hub, 3, 2, SCHWARZ); }
      };
      faust(ax, f % 2 === 0, ax); faust(wx, f % 2 === 1, wx + 2);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
