import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const ROT = hex("#e0482c"), ROT_DUNKEL = hex("#a83020"), WEISS = hex("#f0eee6");

export const lifeguard = defineSprite({
  id: "lifeguard", category: "characters",
  title: { de: "Rettungsschwimmer", en: "Lifeguard" },
  description: {
    de: "Eine Rettungsschwimmerin oder ein Rettungsschwimmer am Strand oder im Freibad, barfuß in Badehose oder Badeanzug, mit Trägerhemd, Sonnenhut oder Schirmmütze und einer Trillerpfeife an der Schnur, dazu eine rote Rettungsboje oder ein Rettungsring in der Hand; bei der Arbeit pfeift die Figur und winkt mit erhobenem Arm: Statur, Oberteil, Kopfbedeckung, Gerät, dazu Haut-, Haar-, Bade-, Hemd- und Hutfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A lifeguard on a beach or at a pool, barefoot in swim shorts or a swimsuit, with a vest, a sun hat or a peaked cap and a whistle on a cord, holding a red rescue tube or a life ring; at work they blow the whistle and wave a raised arm: build, top, headwear, gear, plus skin, hair, swimwear, vest and hat colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    top: { type: "choice", options: ["vest", "swimsuit", "none"], default: "vest", label: { de: "Oberteil", en: "Top" },
      labels: { vest: { de: "Trägerhemd", en: "vest" }, swimsuit: { de: "Badeanzug", en: "swimsuit" }, none: { de: "keines", en: "none" } },
      describe: { de: "Ein ärmelloses Trägerhemd über der Badehose, ein Badeanzug mit Trägern in der Badefarbe, oder nur eine Badehose mit nacktem Oberkörper.", en: "A sleeveless vest over swim shorts, a swimsuit with straps in the swimwear colour, or swim shorts only with a bare chest." } },
    hat: { type: "choice", options: ["sunhat", "cap", "none"], default: "sunhat", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { sunhat: { de: "Sonnenhut", en: "sun hat" }, cap: { de: "Schirmmütze", en: "peaked cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Sonnenhut mit breiter, flacher Krempe und einem Band in der Badefarbe, eine Schirmmütze mit Schirm nach vorn, oder keine Kopfbedeckung mit kurzem Haar.", en: "A sun hat with a wide flat brim and a band in the swimwear colour, a peaked cap with its peak to the front, or no headwear with short hair." } },
    gear: { type: "choice", options: ["tube", "ring", "none"], default: "tube", label: { de: "Gerät", en: "Gear" },
      labels: { tube: { de: "Rettungsboje", en: "rescue tube" }, ring: { de: "Rettungsring", en: "life ring" }, none: { de: "keines", en: "none" } },
      describe: { de: "Eine lange rote Rettungsboje, die senkrecht aus der Hand hängt, ein rot-weißer Rettungsring an der Seite, oder leere Hände.", en: "A long red rescue tube hanging upright from the hand, a red and white life ring at the side, or empty hands." } },
    skin: { type: "color", default: "#c88a62", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen und Beinen, von hell bis dunkel; am Strand oft gebräunt.", en: "Skin colour of face, arms and legs, from light to dark; often tanned on the beach." } },
    hairColour: { type: "color", default: "#d8b060", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: blond, braun, schwarz oder rot.", en: "Colour of the hair: blond, brown, black or red." } },
    swimwear: { type: "color", default: "#c8302a", label: { de: "Badefarbe", en: "Swimwear colour" },
      describe: { de: "Farbe von Badehose oder Badeanzug: bei der Wasserwacht meist Rot, sonst Blau, Schwarz oder bunt.", en: "Colour of the swim shorts or swimsuit: mostly red for lifeguards, otherwise blue, black or bright." } },
    vestColour: { type: "color", default: "#e8c838", label: { de: "Hemdfarbe", en: "Vest colour" },
      describe: { de: "Farbe des Trägerhemds: Gelb, Rot oder Weiß.", en: "Colour of the vest: yellow, red or white." } },
    hatColour: { type: "color", default: "#d8c088", label: { de: "Hutfarbe", en: "Hat colour" },
      describe: { de: "Farbe von Sonnenhut oder Schirmmütze: Stroh, Weiß, Rot oder Gelb.", en: "Colour of the sun hat or peaked cap: straw, white, red or yellow." } },
  },
  presets: {
    lifeguard: { label: { de: "Rettungsschwimmer", en: "Lifeguard" }, values: { gear: "tube" } },
    "pool-attendant": { label: { de: "Bademeister", en: "Pool attendant" }, values: { build: "stout", hat: "cap", gear: "ring", hairColour: "#4a3424", skin: "#e0b08c", vestColour: "#ecebe4", hatColour: "#c8302a", swimwear: "#2a3450" } },
    bather: { label: { de: "Badegast", en: "Bather" }, values: { top: "swimsuit", hat: "none", gear: "ring", hairColour: "#3a2a22", skin: "#8a5a3c", swimwear: "#2a78b8" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), bade = ramp(p.swimwear), hemd = ramp(p.vestColour), hut = ramp(p.hatColour);
    const AUGE = haar.deep, k = p.build === "stout" ? 1 : 0;
    const hinterHaut: Ramp = { ...haut, light: haut.base, base: haut.dark, dark: haut.deep };
    // A line two pixels wide from x0, y0 to x1, y1 (an arm)
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) {
        const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
        b.set(x, y, haut.base); b.set(x + 1, y, haut.dark);
      }
    };
    // The gear held in a hand whose left column is hx and whose lowest row is hy
    const geraet = (b: Pixels, hx: number, hy: number) => {
      if (p.gear === "tube") {
        // A foam tube hanging straight down, a dark clip at the top
        b.rect(hx, hy - 1, 2, 8, ROT); b.rect(hx + 1, hy - 1, 1, 8, ROT_DUNKEL); b.rect(hx, hy - 1, 2, 1, AUGE);
      } else if (p.gear === "ring") {
        // A ring six wide, held at its top: white with red bands at the four corners, the hole filled in the dark red
        const zeilen = [".wwww.", "rr..rr", "w....w", "w....w", "rr..rr", ".wwww."];
        zeilen.forEach((z, j) => { for (let i = 0; i < 6; i++) {
          const c = z[i] === "w" ? WEISS : z[i] === "r" ? ROT : z[i] === "." && j > 0 && j < 5 ? ROT_DUNKEL : null;
          if (c) b.set(hx - 2 + i, hy + j, c);
        } });
      }
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9)
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean) => {
      if (p.hat === "sunhat") {
        b.part(x + 2, 3 + y, w - (seite ? 3 : 4), 4, hut, true);
        b.rect(x + 2, 6 + y, w - (seite ? 3 : 4), 1, bade.base);
        if (seite) b.rect(x - 1, 7 + y, w + 3, 1, hut.dark); else b.rect(x - 2, 7 + y, w + 4, 1, hut.dark);
      } else if (p.hat === "cap") {
        b.part(x, 3 + y, w, 4, hut, true);
        if (seite) b.rect(x + w - 1, 6 + y, 4, 1, hut.dark); else b.rect(x + 1, 7 + y, w - 2, 1, hut.dark);
      } else b.part(x, 5 + y, w, 3, haar, true);
    };
    // Torso and swimwear between columns x and x + w - 1; vorn: the front, with the whistle on its cord
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, pfeife: boolean) => {
      if (p.top === "vest") {
        b.part(x, 16 + y, w, 6, hemd);
        if (vorn) b.rect(x + w / 2 - 1, 16 + y, 2, 1, haut.base);
      } else {
        b.part(x, 16 + y, w, 6, haut);
        if (p.top === "swimsuit") {
          b.part(x, 18 + y, w, 4, bade);
          b.rect(x + 1, 16 + y, 1, 2, bade.dark); b.rect(x + w - 2, 16 + y, 1, 2, bade.dark);
        } else if (vorn) { b.rect(x + 2, 18 + y, 2, 1, haut.dark); b.rect(x + w - 4, 18 + y, 2, 1, haut.dark); b.set(x + w / 2, 20 + y, haut.dark); }
      }
      // Swim shorts, or the swimsuit's bottom narrowing to the legs
      if (p.top === "swimsuit") { b.part(x, 21 + y, w, 2, bade); b.part(x + 1, 23 + y, w - 2, 1, bade); }
      else { b.part(x, 21 + y, w, 4, bade); if (vorn) b.rect(x + w / 2, 23 + y, 1, 2, bade.dark); }
      if (vorn && pfeife) { b.set(x + w / 2 - 2, 17 + y, AUGE); b.set(x + w / 2 - 1, 18 + y, AUGE); b.set(x + w / 2, 18 + y, AUGE); b.rect(x + w / 2 - 1, 19 + y, 2, 1, WEISS); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // At work the gear hangs from the far hand behind the back
      if (arbeit) geraet(b, 7 - k, 22);
      const bein = (x: number, r: Ramp) => { b.part(x + 1, 24, 2, 5, r); b.part(x + 1, 29, 4, 2, r); };
      bein(10 - schritt, hinterHaut);
      bein(11 + schritt, haut);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 6, p.top === "vest" ? hemd : haut);
      if (p.top === "swimsuit") { b.part(9 - k, 18 + hub, 6 + 2 * k, 4, bade); b.rect(12, 16 + hub, 1, 2, bade.dark); }
      if (p.top === "swimsuit") { b.part(9 - k, 21 + hub, 6 + 2 * k, 2, bade); b.part(10 - k, 23 + hub, 4 + 2 * k, 1, bade); }
      else b.part(9 - k, 21 + hub, 6 + 2 * k, 4, bade);
      // Waving, the near arm reaches up past the face; the head is drawn over it
      const [hx, hy] = ([[19, 5], [17, 2], [19, 5], [20, 8]] as const)[f % 4];
      if (arbeit) arm(b, 12, 16, hx, hy + 2);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub, true);
      if (!arbeit) {
        // The whistle on its cord before the chest, the near arm hanging with the gear
        b.set(14 + k, 17 + hub, AUGE); b.set(15 + k, 18 + hub, WEISS);
        b.part(12, 16 + hub, 2, 5, haut); b.part(12, 21 + hub, 2, 2, haut);
        geraet(b, 12, 23 + hub);
        return b;
      }
      // Blowing the whistle, the hand waving up and forward
      b.rect(16, 13, 2, 1, WEISS); b.set(15, 14, AUGE);
      b.part(hx, hy, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The gear hand is on the right as seen from the front, on the left from behind; the waving arm on the other side
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k, aussen = hinten ? 1 : -1;
      b.part(9, 24 + links, 3, 5, haut); b.part(12, 24 + rechts, 3, 5, haut);
      b.part(8, 29 + links, 4, 2, haut); b.part(12, 29 + rechts, 4, 2, haut);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !hinten, !arbeit);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (arbeit) { b.rect(11, 13, 2, 1, WEISS); b.set(10, 14, AUGE); b.set(13, 14, AUGE); }
        else b.rect(11, 13 + hub, 2, 1, haut.dark);
      } else b.rect(7, 7 + hub, 10, 7, haar.base);
      kopf(b, 7, 10, hub, false);
      b.part(tx, 16 + hub, 2, 5, haut); b.part(tx, 21 + hub, 2, 2, haut);
      geraet(b, tx, 23 + hub);
      if (!arbeit) { b.part(fx, 16 + hub, 2, 5, haut); b.part(fx, 21 + hub, 2, 2, haut); return b; }
      // Waving: the arm raised beside the head, the hand swinging out and in
      const [ax, ay] = ([[fx + 2 * aussen, 3], [fx, 2], [fx + 2 * aussen, 3], [fx - aussen, 4]] as const)[f % 4];
      arm(b, fx, 16, ax, ay + 2);
      b.part(ax, ay, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
