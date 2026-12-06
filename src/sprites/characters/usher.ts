import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622"), LAMPE = hex("#3a3a40"), LICHT = hex("#fff2b0");
const BECHER = hex("#f0a8b8");

export const usher = defineSprite({
  id: "usher", category: "characters",
  title: { de: "Platzanweiser", en: "Usher" },
  description: {
    de: "Eine Platzanweiserin oder ein Platzanweiser im Kino, in einer kurzen Uniformjacke mit zwei Knopfreihen, in Weste mit Fliege oder im Poloshirt mit Umhängeband, mit Pillbox-Hut, Schirmmütze oder ohne; bei der Arbeit leuchtet die Taschenlampe den Weg zum Platz, oder die Hand nimmt einen Becher Eis aus dem Bauchladen: Statur, Kleidung, Kopfbedeckung, Frisur, Gerät, dazu Haut-, Haar-, Uniform-, Besatz- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A cinema usher in a short uniform jacket with two rows of buttons, a waistcoat with a bow tie or a polo shirt with a lanyard, with a pillbox hat, a peaked cap or bare-headed; at work the torch lights the way to the seat, or the hand takes a cup of ice cream from the tray: build, clothes, headwear, hair, tool, plus skin, hair, uniform, trim and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    wear: { type: "choice", options: ["jacket", "waistcoat", "polo"], default: "jacket", label: { de: "Kleidung", en: "Clothes" },
      labels: { jacket: { de: "Uniformjacke", en: "uniform jacket" }, waistcoat: { de: "Weste", en: "waistcoat" }, polo: { de: "Poloshirt", en: "polo shirt" } },
      describe: { de: "Eine kurze Jacke in der Uniformfarbe mit hellem Kragen, zwei Knopfreihen und Ärmelaufschlägen in der Besatzfarbe, wie im alten Filmpalast; eine Weste in der Uniformfarbe über einem weißen Hemd mit Fliege; oder ein Poloshirt mit kurzen Ärmeln und einem Umhängeband mit Ausweis, wie im Multiplex.", en: "A short jacket in the uniform colour with a light collar, two rows of buttons and cuffs in the trim colour, as in an old picture palace; a waistcoat in the uniform colour over a white shirt with a bow tie; or a polo shirt with short sleeves and a lanyard with a pass, as in a multiplex." } },
    headwear: { type: "choice", options: ["pillbox", "peaked", "none"], default: "pillbox", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { pillbox: { de: "Pillbox-Hut", en: "pillbox hat" }, peaked: { de: "Schirmmütze", en: "peaked cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein kleiner runder Hut ohne Krempe oben auf dem Kopf, eine Schirmmütze mit dunklem Schirm nach vorn, beide in der Uniformfarbe mit einem Band in der Besatzfarbe, oder keine.", en: "A small round hat without a brim on top of the head, a peaked cap with a dark peak to the front, both in the uniform colour with a band in the trim colour, or none." } },
    hair: { type: "choice", options: ["short", "bun"], default: "bun", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare oder ein Dutt am Hinterkopf, unter einer Mütze tief im Nacken.", en: "Short hair or a bun at the back of the head, low on the nape under a cap." } },
    tool: { type: "choice", options: ["torch", "tray"], default: "torch", label: { de: "Gerät", en: "Tool" },
      labels: { torch: { de: "Taschenlampe", en: "torch" }, tray: { de: "Bauchladen", en: "tray" } },
      describe: { de: "Eine Taschenlampe, deren Lichtkegel bei der Arbeit auf und ab über den Boden wandert, oder ein heller Bauchladen an einem Gurt um den Hals mit Bechern Eis, von denen die Hand bei der Arbeit einen hochhebt.", en: "A torch whose beam sweeps up and down over the floor at work, or a light tray on a strap round the neck with cups of ice cream, one of which the hand lifts at work." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, beim Poloshirt auch der Unterarme, von hell bis dunkel.", en: "Skin colour of face and hands, with the polo shirt also the forearms, from light to dark." } },
    hairColour: { type: "color", default: "#4a3020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond, rot oder grau.", en: "Colour of the hair: brown, black, blond, red or grey." } },
    uniform: { type: "color", default: "#8a2430", label: { de: "Uniform", en: "Uniform" },
      describe: { de: "Farbe von Jacke, Weste oder Poloshirt und der Mütze: #8a2430 weinrot wie der Kinovorhang, #2a3448 dunkelblau, #1e1e22 schwarz.", en: "Colour of the jacket, waistcoat or polo shirt and of the hat: #8a2430 burgundy like the cinema curtain, #2a3448 navy, #1e1e22 black." } },
    trim: { type: "color", default: "#d8a83a", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Knöpfen, Ärmelaufschlägen, Mützenband, Fliege und Umhängeband, etwa Messing #d8a83a oder Silber #c8ccd0.", en: "Colour of the buttons, cuffs, hat band, bow tie and lanyard, such as brass #d8a83a or silver #c8ccd0." } },
    trousers: { type: "color", default: "#22242c", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: meist dunkel, #22242c schwarzblau, #2a2a2c schwarz.", en: "Colour of the trousers and shoes: usually dark, #22242c blue-black, #2a2a2c black." } },
  },
  presets: {
    "picture-palace": { label: { de: "Filmpalast", en: "Picture palace" }, values: { wear: "jacket", headwear: "pillbox" } },
    usherette: { label: { de: "Eisverkäuferin", en: "Usherette" }, values: { wear: "waistcoat", headwear: "none", tool: "tray", uniform: "#2a3448", trim: "#c8ccd0", hairColour: "#c89a50" } },
    multiplex: { label: { de: "Multiplex", en: "Multiplex" }, values: { build: "stout", wear: "polo", headwear: "none", hair: "short", uniform: "#1e1e22", trim: "#e83a3a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), uni = ramp(p.uniform), hose = ramp(p.trousers), HEMD = ramp("#ecebe4");
    const BESATZ = hex(p.trim);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, polo = p.wear === "polo", jacke = p.wear === "jacket";
    const lampe = p.tool === "torch", muetze = p.headwear !== "none";
    // The sleeve colour: the jacket's own, the polo's short sleeve, or the white shirt under the waistcoat
    const aermel = jacke || polo ? uni : HEMD;
    // An arm from the shoulder at x, y down: a jacket sleeve with a trim cuff, a short polo sleeve over a bare forearm, or a shirt sleeve
    const arm = (b: Pixels, x: number, y: number) => {
      if (polo) { b.part(x, y, 2, 3, uni); b.part(x, y + 3, 2, 4, haut); return; }
      b.part(x, y, 2, 5, aermel);
      if (jacke) b.rect(x, y + 4, 2, 1, BESATZ);
      b.part(x, y + 5, 2, 2, haut);
    };
    // The torch hanging from the hand below x, y, lens down
    const haengen = (b: Pixels, x: number, y: number) => { b.rect(x, y, 2, 3, LAMPE); b.rect(x, y + 3, 2, 1, LICHT); };
    // The hair on top of a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair !== "bun") return;
      // The bun sits high on the back of the head, or low on the nape under a cap
      if (seite) b.part(x - 1, (muetze ? 10 : 3) + y, 3, muetze ? 3 : 4, haar, true);
      else if (hinten) b.part(x + w / 2 - 2, (muetze ? 10 : 3) + y, 4, 3, haar, true);
      else if (!muetze) b.part(x + w / 2 - 2, 2 + y, 4, 3, haar, true);
    };
    // The hat on a head whose left column is x and width w: a pillbox on top, or a peaked cap with its peak to the front (vorn) or to the right (seite)
    const hut = (b: Pixels, x: number, w: number, y: number, seite: boolean, vorn: boolean) => {
      if (p.headwear === "pillbox") {
        b.part(x + 2, 2 + y, w - 4, 3, uni, true);
        b.rect(x + 2, 4 + y, w - 4, 1, BESATZ);
        return;
      }
      b.part(x, 3 + y, w, 4, uni, true);
      b.rect(x, 6 + y, w, 1, BESATZ);
      if (seite) b.rect(x + w - 2, 7 + y, 4, 1, AUGE);
      else if (vorn) b.rect(x + 1, 7 + y, w - 2, 1, AUGE);
    };
    // The torso from x, y, w wide down to the hips: a jacket with a collar and two rows of buttons, a waistcoat over the shirt with a bow tie, or a polo with a lanyard
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      if (jacke) {
        b.part(x, y, w, 8, uni);
        if (vorn) {
          b.rect(mitte - 2, y, 4, 1, HEMD.base);
          for (const yy of [y + 2, y + 4, y + 6]) { b.set(mitte - 2, yy, BESATZ); b.set(mitte + 1, yy, BESATZ); }
        } else if (hinten) b.rect(x + 1, y, w - 2, 1, uni.light);
        else { b.rect(x + w - 2, y, 2, 1, HEMD.base); for (const yy of [y + 2, y + 4, y + 6]) b.set(x + w - 1, yy, BESATZ); }
        return;
      }
      if (polo) {
        b.part(x, y, w, 7, uni);
        if (vorn) { b.rect(mitte - 2, y, 4, 1, uni.light); b.rect(mitte - 2, y + 1, 1, 3, BESATZ); b.rect(mitte + 1, y + 1, 1, 3, BESATZ); b.rect(mitte - 2, y + 4, 4, 2, HEMD.light); }
        else if (hinten) { b.rect(x + 1, y, w - 2, 1, uni.light); b.rect(mitte - 1, y, 2, 1, BESATZ); }
        else { b.rect(x + w - 3, y, 1, 3, BESATZ); b.rect(x + w - 2, y + 3, 1, 2, HEMD.light); }
        return;
      }
      // Waistcoat: the white shirt at the neck and the sleeves, the bow tie at the collar
      b.part(x, y, w, 7, HEMD);
      if (vorn) {
        b.part(x + 1, y + 1, mitte - x - 1, 7, uni); b.part(mitte + 1, y + 1, x + w - mitte - 2, 7, uni);
        b.rect(mitte - 2, y, 2, 1, BESATZ); b.rect(mitte + 1, y, 2, 1, BESATZ); b.set(mitte, y, BESATZ);
        for (const yy of [y + 3, y + 5]) b.set(mitte + 1, yy, BESATZ);
      } else if (hinten) b.part(x + 1, y + 1, w - 2, 7, uni);
      else { b.part(x + 1, y + 1, w - 2, 7, uni); b.rect(x + w - 1, y, 1, 1, BESATZ); }
    };
    // The tray before the belly: a light board with cups along its back edge; it sticks out ahead in the side view
    const brett = (b: Pixels, x: number, y: number, w: number) => {
      b.part(x, y, w, 3, HEMD);
      for (let i = 1; i + 1 < w; i += 3) b.rect(x + i, y - 1, 2, 1, BECHER);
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
      if (!lampe) { b.rect(12, 16 + hub, 1, 5, BESATZ); brett(b, 14 + k, 21 + hub, 6); }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      haare(b, 9, 9, hub, true, false);
      if (muetze) hut(b, 9, 9, hub, true, false);
      if (!arbeit) {
        // The near arm hangs, the torch hangs from the hand; with the tray the hand rests on its edge
        if (lampe) { arm(b, 11, 16 + hub); haengen(b, 11, 23 + hub); }
        else { b.part(11, 16 + hub, 2, 3, aermel); b.part(13, 19 + hub, 2, 2, aermel); b.part(15, 20 + hub, 2, 1, haut); }
        return b;
      }
      if (lampe) {
        // The torch held forward at the chest; its beam sweeps down to the floor and back
        const s = [0, 2, 4, 2][f];
        b.part(11, 16, 2, 3, aermel); b.part(13, 18, 2, 2, polo ? haut : aermel); b.part(15, 18, 2, 2, haut);
        b.rect(16, 17, 3, 2, LAMPE); b.set(19, 17 + (s > 2 ? 1 : 0), LICHT);
        for (let x = 20; x <= 22; x++) {
          const top = 17 + Math.round((x - 19) * s / 2), h = x - 18;
          b.rect(x, top, 1, Math.min(h, 30 - top + 1), LICHT);
        }
        return b;
      }
      // The hand lifts a cup from the tray and puts it back
      const h = [0, 2, 4, 2][f];
      b.part(11, 16, 2, 3, aermel); b.part(13, 18 - h / 2, 2, 2, polo ? haut : aermel);
      b.part(15, 19 - h, 2, 2, haut); b.rect(15, 17 - h, 2, 2, BECHER);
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
      // The tray's strap runs over both shoulders; from behind it crosses the back
      if (!lampe) {
        for (const x of [9, 14]) b.rect(x, 16 + hub, 1, hinten ? 6 : 5, BESATZ);
        if (!hinten) brett(b, 6 - k, 21 + hub, 12 + 2 * k);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, p.hair === "short" ? 5 : 3, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      if (muetze) hut(b, 7, 10, hub, false, !hinten);
      // The free arm hangs at the side
      arm(b, hinten ? 17 + k : 5 - k, 16 + hub);
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        if (lampe) haengen(b, tx, 23 + hub);
        return b;
      }
      if (hinten) {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 3, aermel); b.part(tx - e + 1, 19, 2, 2, polo ? haut : aermel);
        return b;
      }
      if (lampe) {
        // The torch held before the chest, its lit lens towards the viewer, swinging from side to side
        const hx = [15, 13, 11, 13][f];
        b.part(tx, 16, 2, 3, aermel); b.part(hx + 2, 19, tx - hx - 1, 2, polo ? haut : aermel);
        b.part(hx, 19, 2, 2, haut);
        b.rect(hx - 1, 17, 3, 2, LAMPE); b.set(hx, 17, LICHT);
        return b;
      }
      // The hand lifts a cup from the tray to the chest and puts it back
      const h = [0, 2, 4, 2][f];
      b.part(tx, 16, 2, 3, aermel); b.part(tx - 1, 19 - h / 2, 2, 2, polo ? haut : aermel);
      b.part(tx - 3, 20 - h, 2, 2, haut); b.rect(tx - 3, 18 - h, 2, 2, BECHER);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
