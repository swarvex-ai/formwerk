import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), STAHL = hex("#a8b4c0"), MASKE = hex("#9ccbe0");

export const dentist = defineSprite({
  id: "dentist", category: "characters",
  title: { de: "Zahnärztin", en: "Dentist" },
  description: {
    de: "Eine Zahnärztin oder ein Zahnarzt im kurzen Kasack mit Knopfleiste an der Schulter, mit Mundschutz und einer Lupenbrille, wenn man will. Bei der Arbeit hält die Figur einen Mundspiegel in der einen Hand und tastet mit der Sonde in der anderen: Statur, Frisur oder OP-Haube, Mundschutz, Lupenbrille, dazu Haut-, Haar-, Kasack- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A dentist in a short tunic buttoned at the shoulder, with a face mask and magnifying loupes if you like. At work they hold a mouth mirror in one hand and probe with the explorer in the other: build, hair style or scrub cap, mask, loupes, plus skin, hair, tunic and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "bun", "cap"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, cap: { de: "OP-Haube", en: "scrub cap" } },
      describe: { de: "Kurze Haare, ein Dutt (ein runder Haarknoten oben am Hinterkopf) oder eine hellblaue OP-Haube, unter der nur an den Schläfen Haare zu sehen sind.", en: "Short hair, a bun (a round knot of hair at the top of the back of the head) or a light blue scrub cap with hair showing only at the temples." } },
    mask: { type: "choice", options: ["none", "chin", "face"], default: "chin", label: { de: "Mundschutz", en: "Mask" },
      labels: { none: { de: "keiner", en: "none" }, chin: { de: "unter dem Kinn", en: "under the chin" }, face: { de: "vor dem Mund", en: "over the mouth" } },
      describe: { de: "Ein hellblauer Mundschutz: keiner, heruntergezogen unter das Kinn (der Mund ist frei) oder über Nase und Mund wie bei der Behandlung, mit Bändern bis zu den Ohren.", en: "A light blue face mask: none, pulled down under the chin (the mouth shows) or over nose and mouth as during treatment, with ties to the ears." } },
    loupes: { type: "boolean", default: false, label: { de: "Lupenbrille", en: "Loupes" },
      describe: { de: "An: eine Lupenbrille, zwei kleine stählerne Röhrchen vor den Augen an einem dunklen Steg. Aus: freie Augen.", en: "On: magnifying loupes, two small steel barrels in front of the eyes on a dark bridge. Off: bare eyes." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #4a3428 braun, #1e1a18 schwarz, #c8a060 blond, #b0b0ae grau.", en: "Colour of the hair: #4a3428 brown, #1e1a18 black, #c8a060 blond, #b0b0ae grey." } },
    tunic: { type: "color", default: "#eef0f2", label: { de: "Kasack", en: "Tunic" },
      describe: { de: "Farbe des kurzärmeligen Kasacks: #eef0f2 weiß wie in der Praxis, #8cc4c8 türkis, #5a8a78 grün wie im OP.", en: "Colour of the short-sleeved tunic: #eef0f2 white as in a surgery, #8cc4c8 teal, #5a8a78 green as in an operating room." } },
    trousers: { type: "color", default: "#4a5670", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe sind ein dunkler Ton davon.", en: "Colour of the trousers; the shoes are a dark shade of it." } },
  },
  presets: {
    "family-dentist": { label: { de: "Hauszahnärztin", en: "Family dentist" }, values: { hair: "bun", mask: "chin", loupes: false, hairColour: "#8a4a28" } },
    "oral-surgeon": { label: { de: "Kieferchirurg", en: "Oral surgeon" }, values: { hair: "cap", mask: "face", loupes: true, skin: "#8a5a3a", tunic: "#5a8a78", trousers: "#4a6a60" } },
    "school-dentist": { label: { de: "Schulzahnarzt", en: "School dentist" }, values: { build: "stout", hair: "short", mask: "none", hairColour: "#b0b0ae", tunic: "#8cc4c8", trousers: "#3a4048" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kasack = ramp(p.tunic), hose = ramp(p.trousers);
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: hose.deep, light: hose.dark };
    const HAUBE: Ramp = { deep: AUGE, dark: STAHL, base: MASKE, light: MASKE };
    const k = p.build === "stout" ? 1 : 0, haube = p.hair === "cap", dutt = p.hair === "bun";
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 2, kasack); b.part(x, y + 2, 2, 5, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 23, 3, 6, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The tunic reaches the hips; the buttons run down from the shoulder at the front
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, kasack);
      b.set(13 + k, 17 + hub, kasack.dark); b.set(13 + k, 19 + hub, kasack.dark);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (p.mask === "face") { b.rect(14, 12 + hub, 4, 3, MASKE); b.rect(11, 12 + hub, 3, 1, MASKE); }
      else {
        b.rect(15, 14 + hub, 2, 1, haut.dark);
        if (p.mask === "chin") { b.rect(14, 15 + hub, 3, 1, MASKE); b.rect(11, 14 + hub, 3, 1, MASKE); }
      }
      b.part(9, 8 + hub, 1, 3, haar);
      if (haube) { b.part(9, 4 + hub, 9, 4, HAUBE, true); b.rect(10, 8 + hub, 1, 2, haar.base); }
      else {
        b.rect(9, 6 + hub, 9, 2, haar.base);
        if (dutt) b.part(7, 5 + hub, 4, 3, haar, true);
      }
      if (p.loupes) { b.rect(12, 10 + hub, 4, 1, AUGE); b.rect(16, 10 + hub, 2, 2, STAHL); }
      if (!arbeit) { arm(b, 11 + schwung, 16 + hub); return b; }
      // Both forearms forward at the chest: the mirror held up in front, the probe going in and out below it
      const v = [0, 1, 0, -1][f];
      b.part(11, 16, 2, 2, kasack); b.part(13, 17, 3, 2, haut);
      b.part(16, 16, 2, 2, haut);
      b.rect(18, 15, 2, 1, AUGE); b.rect(20, 14 + (f % 2), 2, 2, STAHL);
      b.rect(18, 18, 2 + v, 1, AUGE); b.set(20 + v, 18, STAHL); b.set(20 + v, 17, STAHL);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 23 + links, 4, 6, hose); b.part(12, 23 + rechts, 4, 6, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, kasack);
      if (!hinten) {
        // A small round neck, the button strip running from the neck to the left shoulder, a breast pocket with a pen
        b.rect(10, 16 + hub, 4, 1, haut.dark);
        b.set(14, 17 + hub, kasack.dark); b.set(15, 18 + hub, kasack.dark);
        b.rect(8, 20 + hub, 3, 1, kasack.dark); b.set(9, 19 + hub, AUGE);
      } else b.rect(7 - k, 24 + hub, 10 + 2 * k, 1, kasack.dark);
      b.part(7, 7 + hub, 10, 9, haut, true);
      if (!hinten) {
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.mask === "face") { b.rect(8, 12 + hub, 8, 3, MASKE); b.set(7, 11 + hub, MASKE); b.set(16, 11 + hub, MASKE); }
        else {
          b.rect(11, 13 + hub, 2, 1, haut.dark);
          if (p.mask === "chin") { b.rect(8, 14 + hub, 8, 2, MASKE); b.set(7, 13 + hub, MASKE); b.set(16, 13 + hub, MASKE); }
        }
        if (haube) { b.part(7, 4 + hub, 10, 4, HAUBE, true); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base); }
        else {
          b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
          if (dutt) b.part(10, 3 + hub, 4, 3, haar, true);
        }
        if (p.loupes) { b.rect(8, 10 + hub, 8, 1, AUGE); b.set(8, 11 + hub, STAHL); b.set(15, 11 + hub, STAHL); }
      } else {
        if (haube) { b.part(7, 4 + hub, 10, 5, HAUBE, true); b.rect(8, 9 + hub, 8, 4, haar.base); }
        else {
          b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
          if (dutt) b.part(10, 4 + hub, 4, 4, haar, true);
        }
        if (p.mask !== "none") b.rect(7, p.mask === "face" ? 11 + hub : 13 + hub, 10, 1, MASKE);
        if (p.loupes) b.rect(7, 10 + hub, 10, 1, AUGE);
      }
      if (!arbeit) {
        arm(b, 5 - k, 16 + hub + (gehen && f === 2 ? 1 : 0)); arm(b, 17 + k, 16 + hub + (gehen && f === 0 ? 1 : 0));
        return b;
      }
      if (hinten) {
        // From behind the elbows go out and in as the hands work
        const e = [0, 1, 0, 1][f];
        for (const [x, s] of [[5 - k, -1], [17 + k, 1]] as const) { b.part(x, 16, 2, 2, kasack); b.part(x + s * e, 18, 2, 3, haut); }
        return b;
      }
      // Both forearms come up before the chest: the mirror on the left tilts, the probe on the right goes up and down
      const t = f % 2, v = [0, 1, 0, -1][f];
      for (const x of [5 - k, 17 + k]) { b.part(x, 16, 2, 2, kasack); b.part(x, 18, 2, 2, haut); }
      b.part(7, 19, 2, 2, haut); b.part(15, 19, 2, 2, haut);
      b.set(9, 19, AUGE); b.rect(10 - t, 17, 2, 2, STAHL); b.set(10 - t, 19, AUGE);
      b.set(14, 19 + v, AUGE); b.set(13, 18 + v, AUGE); b.set(12, 17 + v, STAHL);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
