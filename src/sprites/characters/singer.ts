import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), GITTER = hex("#9ca1a8"), SCHUH = hex("#3a3036");

export const singer = defineSprite({
  id: "singer", category: "characters",
  title: { de: "Sängerin", en: "Singer" },
  description: {
    de: "Eine Sängerin oder ein Sänger mit einem Handmikrofon. Beim Singen hält die Figur das Mikrofon vor den Mund, öffnet den Mund weit und breitet den freien Arm aus, hebt ihn hoch und legt die Hand aufs Herz: Statur, Frisur, Kleidung (T-Shirt, offenes Jackett oder langes Kleid), dazu Haut-, Haar-, Kleidungs-, Besatz- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A singer with a handheld microphone. Singing, they hold the microphone to the mouth, open the mouth wide and spread the free arm, raise it high and lay the hand on the heart: build, hair style, outfit (T-shirt, open jacket or long dress), plus skin, hair, outfit, trim and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Schultern sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the shoulders sit further out." } },
    hair: { type: "choice", options: ["short", "long"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, long: { de: "lang", en: "long" } },
      describe: { de: "Kurze Haare oder lange Haare, die seitlich am Gesicht vorbei bis auf die Schultern fallen.", en: "Short hair, or long hair that falls past the face down to the shoulders." } },
    outfit: { type: "choice", options: ["tee", "jacket", "dress"], default: "jacket", label: { de: "Kleidung", en: "Outfit" },
      labels: { tee: { de: "T-Shirt", en: "T-shirt" }, jacket: { de: "Jackett", en: "jacket" }, dress: { de: "Kleid", en: "dress" } },
      describe: { de: "Ein T-Shirt mit einem Aufdruck in der Besatzfarbe, ein offenes Jackett über einem Hemd in der Besatzfarbe, oder ein langes Kleid bis zu den Knöcheln mit einem Gürtel in der Besatzfarbe.", en: "A T-shirt with a print in the trim colour, an open jacket over a shirt in the trim colour, or a long dress down to the ankles with a belt in the trim colour." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Händen und Armen, von hell bis dunkel.", en: "Skin colour of face, neck, hands and arms, from light to dark." } },
    hairColour: { type: "color", default: "#2a2024", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #2a2024 schwarz, #4a3428 braun, #c8a060 blond, #a04a2a rot, #c85a9a pink gefärbt.", en: "Colour of the hair: #2a2024 black, #4a3428 brown, #c8a060 blond, #a04a2a red, #c85a9a dyed pink." } },
    outfitColour: { type: "color", default: "#8a2a3a", label: { de: "Kleidung", en: "Outfit" },
      describe: { de: "Farbe von T-Shirt, Jackett oder Kleid: #8a2a3a weinrot, #2a2a30 schwarz, #c8a040 gold, #3a5aa0 blau.", en: "Colour of the T-shirt, jacket or dress: #8a2a3a wine red, #2a2a30 black, #c8a040 gold, #3a5aa0 blue." } },
    trim: { type: "color", default: "#f0ece4", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Aufdruck, Hemd unter dem Jackett oder Gürtel am Kleid: #f0ece4 weiß, #2a2a30 schwarz, #d8b040 gold.", en: "Colour of the print, the shirt under the jacket or the belt on the dress: #f0ece4 white, #2a2a30 black, #d8b040 gold." } },
    trousers: { type: "color", default: "#2a2a30", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der langen Hose (beim Kleid nicht zu sehen): #2a2a30 schwarz, #3a4a6a Jeansblau, #e8e4dc weiß.", en: "Colour of the trousers (not seen with the dress): #2a2a30 black, #3a4a6a denim blue, #e8e4dc white." } },
  },
  presets: {
    "pop-star": { label: { de: "Popstar", en: "Pop star" }, values: { hair: "long", outfit: "tee", hairColour: "#c85a9a", outfitColour: "#2a2a30", trim: "#d8b040", trousers: "#3a4a6a" } },
    "jazz-club": { label: { de: "Jazzclub", en: "Jazz club" }, values: { hair: "long", outfit: "dress", skin: "#8a5a3a", hairColour: "#1e1a18", outfitColour: "#8a2a3a", trim: "#d8b040" } },
    crooner: { label: { de: "Schlagersänger", en: "Crooner" }, values: { build: "stout", hair: "short", outfit: "jacket", hairColour: "#4a3428", outfitColour: "#2a2a30", trim: "#f0ece4", trousers: "#2a2a30" } },
    karaoke: { label: { de: "Karaoke", en: "Karaoke" }, values: { hair: "short", outfit: "tee", skin: "#e8b898", hairColour: "#c8a060", outfitColour: "#3a5aa0", trim: "#f0ece4", trousers: "#3a4a6a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), stoff = ramp(p.outfitColour), besatz = ramp(p.trim), hose = ramp(p.trousers);
    // Long hair in one tone, so it costs no extra colours
    const schopf: Ramp = { ...haar, dark: haar.base, light: haar.base };
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: SCHUH, light: SCHUH };
    const k = p.build === "stout" ? 1 : 0, kleid = p.outfit === "dress", lang = p.hair === "long";
    // An arm two pixels thick from the shoulder to the hand: a sleeve in the outfit colour, then skin (the tee has short sleeves)
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number) => {
      const n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1), aermel = p.outfit === "tee" ? 2 : n - 1;
      for (let i = 0; i < n; i++) b.rect(Math.round(sx + (hx - sx) * i / n), Math.round(sy + (hy - sy) * i / n), 2, 2, i < aermel ? stoff.base : haut.base);
    };
    const hand = (b: Pixels, x: number, y: number) => b.part(x, y, 2, 2, haut);
    // The microphone: a silver ball grille of 2 × 2 pixels at (x, y) and a black handle going down or to the side
    const mikro = (b: Pixels, x: number, y: number, gx: number, gy: number) => { b.rect(gx, gy, 1, 1, AUGE); b.rect(x, y, 2, 2, GITTER); b.set(x, y, hex("#dfe2e6")); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", singen = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : singen && f === 2 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const hinten = { ...hose, base: hose.dark, light: hose.base };
      if (kleid) {
        b.part(10 - schritt, 29, 4, 2, SCHUHE); b.part(11 + schritt, 29, 4, 2, SCHUHE);
      } else {
        b.part(10 - schritt, 22, 3, 7, hinten); b.part(10 - schritt, 29, 4, 2, SCHUHE);
        b.part(11 + schritt, 22, 3, 7, hose); b.part(11 + schritt, 29, 4, 2, SCHUHE);
      }
      // Singing with the free arm stretched forward: it reaches out behind the body
      if (singen && f === 1) { arm(b, 10, 16, 17, 19); hand(b, 18, 19); }
      b.part(9 - k, 16 + hub, 6 + 2 * k, 7, stoff);
      if (kleid) { b.part(8 - k, 22 + hub, 8 + 2 * k, 7 - hub, stoff); b.rect(9 - k, 22 + hub, 6 + 2 * k, 1, besatz.base); }
      if (p.outfit === "jacket") b.rect(13 + k, 16 + hub, 2, 6, besatz.base);
      if (p.outfit === "tee") b.rect(12, 18 + hub, 2, 2, besatz.base);
      if (lang) b.part(7, 8 + hub, 4, 10, schopf, true);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(10, 5 + hub, 7, 1, haar.base); b.rect(9, 6 + hub, 9, 2, haar.base); b.part(9, 8 + hub, 1, 3, haar);
      if (singen && f !== 3) {
        // Singing: the mouth open, the microphone at the lips
        b.rect(15, 13 + hub, 2, 2, AUGE);
        arm(b, 11, 16 + hub, 16, 16 + hub); hand(b, 16, 15 + hub); mikro(b, 18, 12 + hub, 18, 14 + hub);
        return b;
      }
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (singen) {
        // A breath: the microphone lowered to the chin
        arm(b, 11, 16, 15, 18); hand(b, 15, 18); mikro(b, 17, 15, 17, 17);
        return b;
      }
      // Idle and walking: the microphone held upright before the chest
      arm(b, 11, 16 + hub, 14, 20 + hub); mikro(b, 15, 17 + hub, 15, 19 + hub); hand(b, 14, 20 + hub);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", singen = animation === "work", hinten = d === "up";
      // From behind everything sits mirrored: the microphone hand is on the viewer's right
      const X = (x: number, w = 1) => (hinten ? W - x - w : x);
      const R = (x: number, y: number, w: number, h: number, c: RGBA) => b.rect(X(x, w), y, w, h, c);
      const P = (x: number, y: number, w: number, h: number, r: Ramp, rund = false) => b.part(X(x, w), y, w, h, r, rund);
      const A = (sx: number, sy: number, hx: number, hy: number) => arm(b, X(sx, 2), sy, X(hx, 2), hy);
      const Hd = (x: number, y: number) => hand(b, X(x, 2), y);
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : singen && f === 2 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      if (kleid) {
        P(7, 29 + links, 4, 2, SCHUHE); P(13, 29 + rechts, 4, 2, SCHUHE);
      } else {
        P(7, 22, 4, 7 + links, hose); P(7, 29 + links, 4, 2, SCHUHE);
        P(13, 22, 4, 7 + rechts, hose); P(13, 29 + rechts, 4, 2, SCHUHE);
      }
      if (lang) P(6, 8 + hub, 12, 10, schopf, true);
      P(7 - k, 16 + hub, 10 + 2 * k, 7, stoff);
      if (kleid) { P(6 - k, 22 + hub, 12 + 2 * k, 7 - hub, stoff); R(7 - k, 22 + hub, 10 + 2 * k, 1, besatz.base); }
      if (!hinten) {
        if (p.outfit === "jacket") { R(10, 16 + hub, 4, 2, besatz.base); R(11, 18 + hub, 2, 4, besatz.base); }
        else if (p.outfit === "tee") { R(10, 16 + hub, 4, 1, haut.dark); R(10, 18 + hub, 4, 2, besatz.base); }
        else R(10, 16 + hub, 4, 1, haut.dark);
      }
      P(7, 7 + hub, 10, 9, haut, true);
      const offen = singen && f !== 3;
      if (!hinten) {
        R(9, 11 + hub, 1, 1, AUGE); R(14, 11 + hub, 1, 1, AUGE);
        if (offen) R(11, 13 + hub, 2, 2, AUGE); else R(11, 13 + hub, 2, 1, haut.dark);
        R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 2, haar.base); R(7, 8 + hub, 1, 2, haar.base); R(16, 8 + hub, 1, 2, haar.base);
        if (lang) { R(7, 8 + hub, 1, 6, haar.base); R(16, 8 + hub, 1, 6, haar.base); }
      } else {
        R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, lang ? 12 : 8, haar.base);
      }
      // The free arm (viewer's right from the front): spread out, raised high, or the hand on the heart
      if (singen && f === 1) { A(17 + k, 16 + hub, 20, 13); Hd(20, 12); }
      else if (singen && f === 2) { A(17 + k, 16 + hub, 19, 9); Hd(19, 8); }
      else if (singen && f === 3) { A(17 + k, 16, 14, 19); Hd(13, 18); }
      else { const swing = gehen ? (f === 0 ? 1 : f === 2 ? -1 : 0) : 0; A(17 + k, 16 + hub, 18 + k, 21 + hub + swing); }
      // The microphone hand (viewer's left from the front)
      if (offen) {
        // At the mouth: from behind only the raised elbow and the hand beside the head show
        if (hinten) { A(5 - k, 16 + hub, 6, 13 + hub); Hd(6, 12 + hub); return b; }
        A(5 - k, 16 + hub, 9, 18 + hub); mikro(b, 11, 15 + hub, 11, 17 + hub); Hd(10, 18 + hub);
        return b;
      }
      if (singen) {
        A(5 - k, 16, 8, 19);
        if (!hinten) { mikro(b, 9, 16, 9, 18); } Hd(8, 19);
        return b;
      }
      A(5 - k, 16 + hub, 8, 20 + hub);
      if (!hinten) mikro(b, 9, 17 + hub, 9, 19 + hub);
      Hd(8, 20 + hub);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
