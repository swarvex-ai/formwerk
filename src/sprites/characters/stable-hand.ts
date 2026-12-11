import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#9a7448"), EISEN = ramp("#8a9098"), STROH = { ...ramp("#c8a850"), light: hex("#c8a850") };

export const stableHand = defineSprite({
  id: "stable-hand", category: "characters",
  title: { de: "Stallbursche", en: "Stable hand" },
  description: {
    de: "Ein Stallbursche oder eine Stallmagd in hohen Stiefeln, mit Weste oder Hosenträgern über dem Hemd, barhäuptig oder mit Schiebermütze; in der Hand eine Mistgabel oder eine Pferdebürste. Bei der Arbeit sticht die Gabel ins Stroh, hebt es an und wirft es nach vorn, oder die Bürste fährt in langen Strichen über das Fell: Statur, Oberteil, Mütze, Gerät, dazu Haut-, Haar-, Hemd-, Westen-, Hosen- und Stiefelfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A stable hand in tall boots, with a waistcoat or braces over the shirt, bare-headed or in a flat cap; in the hand a pitchfork or a horse brush. At work the fork stabs into the straw, lifts it and tosses it forward, or the brush runs over the coat in long strokes: build, top, cap, tool, plus skin, hair, shirt, waistcoat, trouser and boot colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    top: { type: "choice", options: ["waistcoat", "braces"], default: "waistcoat", label: { de: "Oberteil", en: "Top" },
      labels: { waistcoat: { de: "Weste", en: "waistcoat" }, braces: { de: "Hosenträger", en: "braces" } },
      describe: { de: "Eine geknöpfte Weste über dem Hemd, vorn mit einem Ausschnitt, oder nur Hosenträger über dem Hemd, die sich hinten kreuzen.", en: "A buttoned waistcoat over the shirt with an opening at the neck, or only braces over the shirt that cross at the back." } },
    cap: { type: "choice", options: ["none", "flat"], default: "flat", label: { de: "Mütze", en: "Cap" },
      labels: { none: { de: "keine", en: "none" }, flat: { de: "Schiebermütze", en: "flat cap" } },
      describe: { de: "Barhäuptig oder eine flache Schiebermütze mit kurzem Schirm in der Westenfarbe.", en: "Bare-headed or a flat cap with a short peak in the waistcoat colour." } },
    tool: { type: "choice", options: ["fork", "brush"], default: "fork", label: { de: "Gerät", en: "Tool" },
      labels: { fork: { de: "Mistgabel", en: "pitchfork" }, brush: { de: "Pferdebürste", en: "horse brush" } },
      describe: { de: "Eine Mistgabel mit drei Zinken an einem langen Stiel, mit der bei der Arbeit Stroh aufgeladen und nach vorn geworfen wird, oder eine Pferdebürste, die bei der Arbeit in langen Strichen vor und zurück fährt.", en: "A pitchfork with three tines on a long handle that loads straw and tosses it forward at work, or a horse brush that runs back and forth in long strokes at work." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#8a5a30", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau.", en: "Colour of the hair: black, brown, blond, red or grey." } },
    shirt: { type: "color", default: "#d8d0bc", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #d8d0bc Leinen, #8a9ab0 Hellblau, #8a3a34 kariertes Rot von Weitem.", en: "Colour of the shirt with rolled-up sleeves: #d8d0bc linen, #8a9ab0 light blue, #8a3a34 red check from afar." } },
    waistcoat: { type: "color", default: "#5a5a3a", label: { de: "Weste", en: "Waistcoat" },
      describe: { de: "Farbe von Weste oder Hosenträgern und Mütze: #5a5a3a Tweed-Oliv, #6a4a34 Braun, #3a3a44 Anthrazit.", en: "Colour of waistcoat or braces and cap: #5a5a3a olive tweed, #6a4a34 brown, #3a3a44 charcoal." } },
    trousers: { type: "color", default: "#6a5a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die in den Stiefeln steckt: #6a5a44 Cord-Braun, #b0a080 Reithosen-Beige, #3a4050 dunkelblau.", en: "Colour of the trousers tucked into the boots: #6a5a44 corduroy brown, #b0a080 riding beige, #3a4050 navy." } },
    boots: { type: "color", default: "#3a2a20", label: { de: "Stiefel", en: "Boots" },
      describe: { de: "Farbe der hohen Stiefel bis unters Knie: #3a2a20 dunkles Leder, #2a3a2a grüne Gummistiefel, #1e1e22 schwarz.", en: "Colour of the tall boots up to below the knee: #3a2a20 dark leather, #2a3a2a green rubber boots, #1e1e22 black." } },
  },
  presets: {
    "mucking-out": { label: { de: "Ausmisten", en: "Mucking out" }, values: { top: "braces", cap: "flat", tool: "fork", boots: "#2a3a2a" } },
    grooming: { label: { de: "Striegeln", en: "Grooming" }, values: { top: "waistcoat", cap: "none", tool: "brush", hairColour: "#c8a060" } },
    "head-groom": { label: { de: "Pferdewirt", en: "Head groom" }, values: { build: "stout", top: "waistcoat", cap: "flat", tool: "brush", waistcoat: "#3a3a44", trousers: "#b0a080", boots: "#1e1e22", hairColour: "#9a9690", skin: "#8a5a3a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), weste = ramp(p.waistcoat), h0 = ramp(p.trousers), s0 = ramp(p.boots);
    // Trousers and boots have no light tone: fewer edge colours keep the sheet within its palette
    const hose = { ...h0, light: h0.base }, stiefel = { ...s0, light: s0.base };
    const AUGE = stiefel.dark, k = p.build === "stout" ? 1 : 0, gabel = p.tool === "fork", mitWeste = p.top === "waistcoat";
    // An arm from the shoulder at x, y down: a shirt sleeve rolled up to a light cuff, a bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 4, hemd); b.rect(x, y + 4, 2, 1, hemd.light); b.part(x, y + 5, 2, 2, haut);
    };
    // A pitchfork upright or upside down: the handle in column x from y0 to y1, the head at the top (up) or bottom end
    const forke = (b: Pixels, x: number, y0: number, y1: number, oben: boolean) => {
      b.rect(x, y0, 1, y1 - y0 + 1, HOLZ.base);
      const q = oben ? y0 - 1 : y1 + 1, s = oben ? -1 : 1;
      b.rect(x - 2, q, 5, 1, EISEN.base);
      for (const t of [x - 2, x, x + 2]) for (let i = 1; i <= 3; i++) b.set(t, q + s * i, EISEN.base);
    };
    // The pitchfork lying level, tines to the right: the handle in row y from x0 to x1, the head after x1
    const forkeQuer = (b: Pixels, x0: number, x1: number, y: number) => {
      b.rect(x0, y, x1 - x0 + 1, 1, HOLZ.base);
      b.rect(x1 + 1, y - 2, 1, 5, EISEN.base);
      for (const t of [y - 2, y, y + 2]) for (let i = 1; i <= 3; i++) b.set(x1 + 1 + i, t, EISEN.base);
    };
    // A heap of straw whose middle is x on the floor, or a forkful whose bottom row is y
    const stroh = (b: Pixels, x: number, y: number, w: number) => {
      b.rect(x - (w >> 1), y - 1, w, 2, STROH.base); b.rect(x - (w >> 1) + 1, y - 2, w - 2, 1, STROH.light);
    };
    // A horse brush whose wooden back starts at x, y: lying, the back on top of light bristles; stehend: the back as a column, the bristles to its right
    const buerste = (b: Pixels, x: number, y: number, stehend = false) => {
      if (stehend) { b.rect(x, y, 1, 3, HOLZ.base); b.rect(x + 1, y, 1, 3, STROH.base); }
      else { b.rect(x, y, 4, 1, HOLZ.base); b.rect(x, y + 1, 4, 1, STROH.base); }
    };
    // The hair and cap on a head whose left column is x and width w; seite: seen from the side (facing right)
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean) => {
      const mitMuetze = p.cap === "flat";
      b.part(x, 4 + y, w, 3, mitMuetze ? { ...haar, light: haar.base } : haar, true);
      if (!mitMuetze) { b.rect(x + 2, 4 + y, w - 4, 1, haar.light); return; }
      if (seite) { b.part(x - 1, 3 + y, w, 3, weste, true); b.rect(x + w - 1, 5 + y, 2, 1, weste.deep); }
      else { b.part(x - 1, 3 + y, w + 2, 3, weste, true); b.rect(x + 1, 5 + y, w - 2, 1, weste.deep); }
    };
    // The torso from x, y, w wide down to the hips: the shirt, and the waistcoat or braces
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      b.part(x, y, w, 7, hemd);
      if (mitWeste) {
        if (vorn) {
          b.part(x, y + 1, w, 6, weste);
          b.rect(mitte - 1, y + 1, 2, 2, hemd.base); b.set(mitte - 1, y + 3, hemd.dark);
          for (const by of [y + 4, y + 6]) b.set(mitte, by, weste.deep);
        } else if (hinten) { b.part(x, y + 1, w, 6, { ...weste, base: weste.dark, light: weste.base }); b.rect(mitte - 2, y + 5, 4, 1, weste.deep); }
        else b.part(x, y + 1, w - 1, 6, weste);
        return;
      }
      // Braces: two straps over the shoulders down to the waistband, crossed at the back
      if (vorn) for (const sx of [x + 2, x + w - 3]) b.rect(sx, y, 1, 7, weste.dark);
      else if (hinten) for (let i = 0; i < 7; i++) { b.set(mitte - 3 + Math.round(i * 5 / 6), y + i, weste.dark); b.set(mitte + 2 - Math.round(i * 5 / 6), y + i, weste.dark); }
      else b.rect(x + w - 3, y, 1, 7, weste.dark);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp, s: Ramp) => { b.part(x, 24, 3, 3, r); b.part(x, 27, 3, 1, s); b.part(x, 28, 4, 3, s); };
      bein(10 - schritt, { ...hose, base: hose.dark }, { ...stiefel, base: stiefel.dark });
      bein(11 + schritt, hose, stiefel);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      haare(b, 9, 9, hub, true);
      if (!arbeit) {
        if (gabel) {
          // The fork stands upright before the body, the hand grips it at the hip
          const fy = gehen ? 29 : 30;
          forke(b, 19, 7 + hub, fy, true);
          b.part(11, 16 + hub, 2, 3, hemd); b.part(13, 19 + hub, 5, 2, haut); b.part(18, 18 + hub, 2, 3, haut);
          return b;
        }
        arm(b, 11, 16 + hub);
        buerste(b, 10, 23 + hub);
        return b;
      }
      if (gabel) {
        // Mucking out: stab into the straw, lift a forkful, toss it forward, swing back
        b.part(11, 16, 2, 3, hemd);
        if (f === 2) {
          // The toss: the fork lies level before the chest, the straw flies off its tines
          stroh(b, 19, 30, 6);
          forkeQuer(b, 9, 18, 19);
          b.part(13, 18, 2, 3, haut); b.part(17, 18, 2, 3, haut);
          stroh(b, 21, 14, 3); b.set(19, 12, STROH.light); b.set(22, 11, STROH.base);
          return b;
        }
        const hoch = [0, 5, 0, 2][f];
        forke(b, 19, 11 - hoch, 26 - hoch, false);
        stroh(b, 19, 30, 6);
        if (f === 1) stroh(b, 19, 29 - hoch, 5);
        b.part(13, 19, 5, 2, haut); b.part(18, 18 - hoch, 2, 3, haut); b.part(18, 22 - hoch, 2, 2, haut);
        return b;
      }
      // Grooming: the hand runs the brush forward along the coat and back at chest height
      const hx = [15, 17, 19, 17][f];
      b.part(11, 16, 2, 3, hemd);
      b.part(13, 18, hx - 13, 2, haut);
      b.part(hx, 18, 2, 2, haut);
      buerste(b, hx + 2, 17, true);
      if (f === 2) { b.set(21, 16, STROH.base); b.set(22, 21, STROH.base); }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      const bein = (x: number, y: number) => { b.part(x, 25 + y, 4, 2, hose); b.part(x, 27 + y, 4, 4, stiefel); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, 5, haar.base);
      haare(b, 7, 10, hub, false);
      // The fork stands beside the tool hand, one column further out
      const gx = hinten ? 4 : 19;
      if (!arbeit) {
        arm(b, fx, 16 + hub);
        if (gabel) forke(b, gx, 7 + hub, gehen ? 29 : 30, true);
        arm(b, tx, 16 + hub);
        if (gabel) b.part(hinten ? tx - 1 : tx + 1, 21 + hub, 2, 2, haut);
        else buerste(b, tx - (hinten ? 1 : 0), 23 + hub);
        return b;
      }
      arm(b, fx, 16);
      if (gabel) {
        // Mucking out: the fork, tines down, stabs into the heap beside the feet, lifts a forkful, raises it high and comes down
        const hoch = [0, 4, 8, 2][f];
        forke(b, gx, 13 - hoch, 26 - hoch, false);
        stroh(b, gx, 30, 5);
        if (f === 1 || f === 2) stroh(b, gx, 30 - hoch, 5);
        if (f === 2) { b.set(gx - 2, 19, STROH.light); b.set(gx + 1, 18, STROH.base); }
        b.part(tx, 16, 2, 3, hemd); b.part(hinten ? tx - 1 : tx + 1, 19 - Math.min(hoch, 3), 2, 2, haut);
        return b;
      }
      arm(b, fx, 16);
      if (!hinten) {
        // Grooming: the brush runs across before the chest and back
        const hx = [16, 14, 12, 14][f];
        b.part(tx, 16, 2, 3, hemd); b.part(hx + 2, 18, tx - hx - 2, 2, haut);
        buerste(b, hx, 17); b.part(hx + 1, 19, 2, 1, haut);
      } else {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 3, hemd); b.part(tx - e + 1, 19, 2, 2, haut);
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
