import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622"), STRAHL = hex("#e8342a"), KARTON = hex("#d0a060"), SCHILD = hex("#ecece4");

export const cashier = defineSprite({
  id: "cashier", category: "characters",
  title: { de: "Kassiererin", en: "Cashier" },
  description: {
    de: "Eine Kassiererin oder ein Kassierer im Poloshirt, im Kittel über dem Hemd oder mit Latzschürze, mit kurzen Haaren, Pferdeschwanz oder Dutt und einem Namensschild; bei der Arbeit zieht die Hand eine Packung über den Scanner oder hält einen Handscanner, dessen rotes Licht blinkt: Statur, Kleidung, Frisur, Namensschild, Gerät, dazu Haut-, Haar-, Dienstkleidungs-, Hemd- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A cashier in a polo shirt, a tabard over a shirt or a bib apron, with short hair, a ponytail or a bun and a name badge; at work the hand pulls a carton across the scanner or holds a handheld scanner whose red light blinks: build, clothes, hair, badge, tool, plus skin, hair, uniform, shirt and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    wear: { type: "choice", options: ["polo", "tabard", "apron"], default: "polo", label: { de: "Kleidung", en: "Clothes" },
      labels: { polo: { de: "Poloshirt", en: "polo shirt" }, tabard: { de: "Kittel", en: "tabard" }, apron: { de: "Latzschürze", en: "bib apron" } },
      describe: { de: "Ein Poloshirt in der Dienstfarbe mit Kragen und kurzen Ärmeln, ein ärmelloser Kittel in der Dienstfarbe über einem langärmeligen Hemd, oder eine Latzschürze bis zu den Knien über dem Hemd.", en: "A polo shirt in the uniform colour with a collar and short sleeves, a sleeveless tabard in the uniform colour over a long-sleeved shirt, or a bib apron down to the knees over the shirt." } },
    hair: { type: "choice", options: ["short", "ponytail", "bun"], default: "ponytail", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare, ein Pferdeschwanz, der hinten bis in den Nacken hängt, oder ein Dutt oben am Hinterkopf.", en: "Short hair, a ponytail hanging down to the nape at the back, or a bun high on the back of the head." } },
    badge: { type: "boolean", default: true, label: { de: "Namensschild", en: "Name badge" },
      describe: { de: "Ein helles Namensschild auf der Brust, von vorn und von der Seite zu sehen.", en: "A light name badge on the chest, seen from the front and from the side." } },
    tool: { type: "choice", options: ["carton", "scanner"], default: "carton", label: { de: "Gerät", en: "Tool" },
      labels: { carton: { de: "Packung", en: "carton" }, scanner: { de: "Handscanner", en: "handheld scanner" } },
      describe: { de: "Eine Packung, die bei der Arbeit vor dem Bauch über den Scanner gezogen wird, oder ein dunkler Handscanner, dessen rotes Licht bei der Arbeit blinkt.", en: "A carton that is pulled across the scanner before the belly at work, or a dark handheld scanner whose red light blinks at work." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Händen und, beim Poloshirt, Unterarmen, von hell bis dunkel.", en: "Skin colour of face, hands and, with the polo shirt, forearms, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a24", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond, rot oder grau.", en: "Colour of the hair: brown, black, blond, red or grey." } },
    uniform: { type: "color", default: "#2a7a5a", label: { de: "Dienstfarbe", en: "Uniform colour" },
      describe: { de: "Farbe von Poloshirt, Kittel oder Schürze, meist die Farbe des Markts: #2a7a5a grün, #b8302a rot, #2a4a8a blau, #d88a20 orange.", en: "Colour of the polo shirt, tabard or apron, usually the shop's colour: #2a7a5a green, #b8302a red, #2a4a8a blue, #d88a20 orange." } },
    shirt: { type: "color", default: "#d8d4c8", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds unter Kittel oder Schürze: #d8d4c8 hell, #8aa0c0 hellblau, #3a3a3e dunkel; beim Poloshirt nicht zu sehen.", en: "Colour of the shirt under the tabard or apron: #d8d4c8 light, #8aa0c0 light blue, #3a3a3e dark; hidden under a polo shirt." } },
    trousers: { type: "color", default: "#2e3440", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: meist dunkel, #2e3440 dunkelblau, #2a2a2c schwarz, #5a5048 braungrau.", en: "Colour of trousers and shoes: usually dark, #2e3440 navy, #2a2a2c black, #5a5048 taupe." } },
  },
  presets: {
    supermarket: { label: { de: "Supermarkt", en: "Supermarket" }, values: { wear: "polo", hair: "ponytail" } },
    "corner-shop": { label: { de: "Tante-Emma-Laden", en: "Corner shop" }, values: { build: "stout", wear: "apron", hair: "short", badge: false, uniform: "#8a5a3a", shirt: "#8aa0c0", hairColour: "#a8a49c" } },
    "self-checkout": { label: { de: "Kassenaufsicht", en: "Self-checkout" }, values: { wear: "tabard", hair: "bun", tool: "scanner", uniform: "#2a4a8a", hairColour: "#c89a50" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), dienst = ramp(p.uniform), hemd = ramp(p.shirt), hose = ramp(p.trousers);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, polo = p.wear === "polo", schuerze = p.wear === "apron";
    const scanner = p.tool === "scanner";
    // An arm from the shoulder at x, y down: a short polo sleeve over a bare forearm, or a long shirt sleeve
    const arm = (b: Pixels, x: number, y: number) => {
      if (polo) { b.part(x, y, 2, 3, dienst); b.part(x, y + 3, 2, 4, haut); }
      else { b.part(x, y, 2, 5, hemd); b.part(x, y + 5, 2, 2, haut); }
    };
    // What the hand holds below x, y: a carton, or the scanner with its nose down
    const halten = (b: Pixels, x: number, y: number) => {
      if (scanner) { b.rect(x, y, 2, 3, AUGE); b.set(x, y + 3, AUGE); }
      else { b.rect(x - 1, y, 4, 3, KARTON); b.rect(x - 1, y, 4, 1, SCHILD); }
    };
    // The hair on top of a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair === "bun") {
        if (seite) b.part(x - 1, 2 + y, 4, 4, haar, true);
        else b.part(x + w / 2 - 2, 2 + y, 4, 3, haar, true);
      }
      if (p.hair === "ponytail") {
        if (seite) { b.rect(x - 1, 6 + y, 2, 6, haar.base); b.rect(x - 2, 9 + y, 1, 4, haar.dark); }
        else if (hinten) { b.rect(x + w / 2 - 1, 7 + y, 2, 7, haar.dark); b.rect(x + w / 2 - 2, 6 + y, 4, 1, dienst.light); }
      }
    };
    // The torso from x, y, w wide down to the hips: a polo with a collar and a button placket, a tabard over the shirt, or a bib apron over the shirt
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      if (polo) {
        b.part(x, y, w, 7, dienst);
        if (vorn) { b.rect(mitte - 2, y, 4, 1, dienst.light); b.rect(mitte, y + 1, 1, 2, dienst.dark); }
        else if (hinten) b.rect(x + 1, y, w - 2, 1, dienst.light);
        return;
      }
      b.part(x, y, w, 7, hemd);
      if (schuerze) {
        b.part(vorn ? mitte - 3 : x + w - 3, y + 2, vorn ? 6 : 3, 5, dienst);
        if (vorn) { b.part(x, y + 6, w, 6, dienst); b.rect(mitte - 2, y + 8, 4, 2, dienst.dark); }
        else if (!hinten) b.part(x + w - 3, y + 6, 3, 6, dienst);
        if (vorn || hinten) for (const sx of [x + 1, x + w - 2]) b.rect(sx, y, 1, vorn ? 2 : 6, dienst.base);
        if (hinten) b.rect(x, y + 6, w, 1, dienst.base);
        return;
      }
      // Tabard: a front and a back panel, the shirt shows at the sides
      if (vorn || hinten) { b.part(x + 1, y, w - 2, 9, dienst); if (vorn) b.rect(mitte - 1, y, 2, 1, hemd.base); }
      else { b.part(x + w - 3, y, 3, 9, dienst); b.part(x, y, 2, 9, dienst); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      if (p.badge) b.rect(14 + k, 18 + hub, 1, 2, SCHILD);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      haare(b, 9, 9, hub, true, false);
      if (!arbeit) {
        // The near arm hangs, the tool hangs from the hand
        arm(b, 11, 16 + hub);
        halten(b, 11, 23 + hub);
        return b;
      }
      // Scanning: the hand reaches forward and back over the counter; the scanner's light blinks
      const vor = [0, 1, 2, 1][f];
      b.part(11, 16, 2, 3, polo ? dienst : hemd); b.part(13, 18, 2 + vor, 2, polo ? haut : hemd);
      b.part(15 + vor, 18, 2, 2, haut);
      if (scanner) { b.rect(16 + vor, 17, 3, 2, AUGE); if (f % 2 === 0) b.set(19 + vor, 18, STRAHL); }
      else { b.rect(16 + vor, 16, 3, 3, KARTON); b.rect(16 + vor, 16, 3, 1, SCHILD); }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUHE); b.part(12, 28 + rechts, 4, 3, SCHUHE);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      if (p.badge && !hinten) b.rect(14, 18 + hub, 2, 1, SCHILD);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, p.hair === "short" ? 2 : 4, haar.base);
      } else b.rect(7, 7 + hub, 10, p.hair === "short" ? 5 : 3, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      // The free arm hangs at the side
      arm(b, hinten ? 17 + k : 5 - k, 16 + hub);
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        halten(b, tx, 23 + hub);
        return b;
      }
      if (!hinten) {
        // Scanning before the belly: the hand pulls the carton from right to left, or holds the scanner while it blinks
        const hx = scanner ? 12 : [14, 12, 10, 12][f];
        b.part(tx, 16, 2, 3, polo ? dienst : hemd); b.part(hx + 2, 19, tx - hx - 1, 2, polo ? haut : hemd);
        if (scanner) { b.rect(hx - 2, 18, 3, 2, AUGE); b.set(hx - 2, 20, AUGE); if (f % 2 === 0) b.set(hx - 3, 18, STRAHL); }
        else { b.rect(hx - 2, 18, 3, 3, KARTON); b.rect(hx - 2, 18, 3, 1, SCHILD); }
        b.part(hx, 19, 2, 2, haut);
      } else {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 3, polo ? dienst : hemd); b.part(tx - e + 1, 19, 2, 2, polo ? haut : hemd);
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
