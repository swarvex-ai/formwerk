import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const KISTE = ramp("#8a6440"), DUNKEL = hex("#2a2a30"), HELL = hex("#e8e4dc");
const HUELLE: RGBA[] = [hex("#c8443a"), hex("#3a7ab0"), hex("#e0b040")];

export const recordSeller = defineSprite({
  id: "record-seller", category: "characters",
  title: { de: "Plattenhändler", en: "Record seller" },
  description: {
    de: "Eine Plattenhändlerin oder ein Plattenhändler im T-Shirt mit Aufdruck oder in einer offenen Jacke über einem hellen Hemd, mit kurzen oder langen Haaren, mit Kopfhörern um den Hals, auf den Ohren oder ohne: steht und geht, oder steht an einer Holzkiste voller Plattenhüllen, blättert sie durch und zieht im letzten Bild eine Platte hoch. Statur, Oberteil, Haare, Kopfhörer, Kiste, dazu Haut-, Haar-, Oberteil- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A record seller in a printed T-shirt or in an open jacket over a light shirt, with short or long hair, with headphones around the neck, on the ears or none: stands and walks, or stands at a wooden crate full of record sleeves, flips through them and pulls one record up in the last frame. Build, top, hair, headphones, crate, plus skin, hair, top and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    top: { type: "choice", options: ["tee", "jacket"], default: "tee", label: { de: "Oberteil", en: "Top" },
      labels: { tee: { de: "T-Shirt", en: "T-shirt" }, jacket: { de: "Jacke", en: "jacket" } },
      describe: { de: "Ein T-Shirt mit kurzen Ärmeln, nackten Unterarmen und einem hellen Aufdruck auf der Brust; oder eine offene Jacke mit langen Ärmeln über einem hellen Hemd.", en: "A T-shirt with short sleeves, bare forearms and a light print on the chest; or an open jacket with long sleeves over a light shirt." } },
    hair: { type: "choice", options: ["short", "long"], default: "short", label: { de: "Haare", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, long: { de: "lang", en: "long" } },
      describe: { de: "Kurze Haare oben am Kopf, oder lange Haare, die seitlich bis auf die Schultern fallen.", en: "Short hair on top of the head, or long hair that falls down the sides onto the shoulders." } },
    phones: { type: "choice", options: ["neck", "ears", "none"], default: "neck", label: { de: "Kopfhörer", en: "Headphones" },
      labels: { neck: { de: "um den Hals", en: "around the neck" }, ears: { de: "auf den Ohren", en: "on the ears" }, none: { de: "keine", en: "none" } },
      describe: { de: "Dunkle Kopfhörer um den Hals mit den Muscheln auf dem Schlüsselbein, auf den Ohren mit dem Bügel über dem Kopf, oder keine.", en: "Dark headphones around the neck with the cups on the collarbone, on the ears with the band over the head, or none." } },
    crate: { type: "boolean", default: true, label: { de: "Plattenkiste", en: "Record crate" },
      describe: { de: "Beim Stöbern eine Holzkiste vor der Figur, aus der rote, blaue und gelbe Plattenhüllen ragen; ausgeschaltet blättert die Figur in der Luft, und das Spiel stellt eine eigene Kiste davor.", en: "While browsing, a wooden crate in front of the figure with red, blue and yellow record sleeves sticking out; switched off, the figure flips in the air and the game places its own crate in front." } },
    skin: { type: "color", default: "#d8a882", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Händen und Unterarmen, von hell bis dunkel.", en: "Skin colour of the face, hands and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a24", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, grau oder bunt gefärbt, etwa #c04a8a für Pink.", en: "Colour of the hair: black, brown, blond, grey or dyed, such as #c04a8a for pink." } },
    topColour: { type: "color", default: "#3a3a44", label: { de: "Oberteilfarbe", en: "Top colour" },
      describe: { de: "Farbe von T-Shirt oder Jacke: #3a3a44 Schwarzgrau für ein Bandshirt, #4a6a9a Jeansblau, #6a4a34 braunes Leder.", en: "Colour of the T-shirt or jacket: #3a3a44 charcoal for a band shirt, #4a6a9a denim, #6a4a34 brown leather." } },
    trousers: { type: "color", default: "#3a4a6a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, etwa Jeansblau, Schwarz oder Braun.", en: "Colour of the trousers, such as denim blue, black or brown." } },
  },
  presets: {
    "shop-owner": { label: { de: "Ladeninhaber", en: "Shop owner" }, values: { build: "stout", top: "jacket", topColour: "#6a4a34", hairColour: "#a8a8a4", phones: "none", trousers: "#4a4a52" } },
    "dj": { label: { de: "DJ", en: "DJ" }, values: { hair: "long", phones: "ears", topColour: "#4a6a9a", skin: "#8a5a3a", hairColour: "#1e1a18" } },
    "punk": { label: { de: "Punk", en: "Punk" }, values: { top: "jacket", topColour: "#2a2a30", hairColour: "#c04a8a", trousers: "#2e2e34" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), ober = ramp(p.topColour), hose = ramp(p.trousers);
    const AUGE = haar.deep, k = p.build === "stout" ? 1 : 0, tee = p.top === "tee", kiste = p.crate, lang = p.hair === "long";
    // A sleeve or arm two pixels thick from (x0, y0) to (x1, y1); a T-shirt sleeve ends after two steps, then bare skin
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, nackt: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), 2, 2, tee && i > 1 ? nackt : c);
    };
    // A hanging arm: sleeve from row y, the hand below it
    const armHaengend = (b: Pixels, x: number, y: number, r: Ramp) => {
      if (tee) { b.part(x, y, 2, 2, r); b.part(x, y + 2, 2, 5, haut); }
      else { b.part(x, y, 2, 5, r); b.part(x, y + 5, 2, 2, haut); }
    };
    // A record sleeve held up, w × w from (x, y), the black record peeking out of its top edge
    const huelle = (b: Pixels, x: number, y: number, w: number) => {
      b.rect(x + 1, y - 1, w - 2, 1, DUNKEL);
      b.rect(x, y, w, w, HUELLE[1]);
      b.rect(x + 1, y + 1, w - 2, 1, HELL);
    };

    // The head from the side, facing right, top at row y
    const kopfSeite = (b: Pixels, y: number) => {
      b.part(9, y, 9, 10, haut, true);
      b.set(17, y + 6, haut.base);
      b.set(15, y + 5, AUGE);
      b.set(11, y + 5, haut.dark);
      b.part(9, y + 2, 1, lang ? 9 : 4, haar);
      if (lang) b.part(10, y + 2, 1, 8, haar);
      b.rect(9, y, 9, 2, haar.base);
      if (p.phones === "ears") { b.rect(11, y, 2, 1, DUNKEL); b.rect(11, y + 3, 2, 4, DUNKEL); }
    };
    // The body from the side; headphones around the neck show as a cup on the collar
    const rumpfSeite = (b: Pixels, y: number) => {
      b.part(9 - k, y, 6 + 2 * k, 8, ober);
      if (tee) b.rect(13 + k, y + 2, 1, 2, ober.light);
      else b.rect(14 + k, y, 1, 4, HELL);
      if (p.phones === "neck") b.rect(13, y, 2, 2, DUNKEL);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.rect(x, 29, 4, 2, DUNKEL); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      const hinterArm: Ramp = { ...ober, light: ober.base, base: ober.dark, dark: ober.deep };
      if (!arbeit) {
        rumpfSeite(b, 16 + hub);
        kopfSeite(b, 6 + hub);
        armHaengend(b, 11 + schwung, 16 + hub, ober);
        return b;
      }
      // Browsing: the sleeves stand in the crate in front at hip height; the hand walks along their tops and tips the
      // ones it passed towards the figure; in the last frame it holds a record up
      if (kiste) {
        b.part(16, 24, 6, 7, KISTE);
        for (let i = 0; i < 4; i++) {
          if (f < 3 && i < f) { b.rect(17 + i, 22, 1, 2, HUELLE[i % 3]); b.set(16 + i, 21, HUELLE[i % 3]); }
          else b.rect(17 + i, 21, 1, 3, HUELLE[i % 3]);
        }
      }
      arm(b, 10, 17, 13, 20, hinterArm.base, haut.dark);
      b.part(14, 21, 2, 2, haut);
      rumpfSeite(b, 16);
      kopfSeite(b, 7);
      if (f === 3) {
        arm(b, 11, 17, 14, 17, ober.base, haut.base);
        huelle(b, 16, 15, 5);
        b.part(15, 17, 2, 2, haut);
      } else {
        arm(b, 11, 17, 14 + f, 19, ober.base, haut.base);
        b.part(16 + f, 19, 2, 2, haut);
      }
      return b;
    };

    // The head from the front or behind, top at row y
    const kopfVorn = (b: Pixels, y: number, hinten: boolean) => {
      b.part(7, y, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, y + 7, 2, 1, haut.dark);
        b.set(9, y + 5, AUGE); b.set(14, y + 5, AUGE);
        b.rect(7, y, 10, 2, haar.base); b.set(7, y + 2, haar.base); b.set(16, y + 2, haar.base);
        if (lang) { b.part(6, y + 2, 1, 9, haar); b.part(17, y + 2, 1, 9, haar); b.rect(7, y + 2, 1, 3, haar.base); b.rect(16, y + 2, 1, 3, haar.base); }
      } else {
        b.rect(8, y, 8, 1, haar.base); b.rect(7, y + 1, 10, lang ? 10 : 5, haar.base);
        if (lang) { b.part(6, y + 2, 1, 9, haar); b.part(17, y + 2, 1, 9, haar); }
      }
      if (p.phones === "ears") { b.rect(7, y, 10, 1, DUNKEL); b.rect(lang ? 5 : 6, y + 4, 1, 3, DUNKEL); b.rect(lang ? 18 : 17, y + 4, 1, 3, DUNKEL); }
    };
    const rumpfVorn = (b: Pixels, y: number, hinten: boolean) => {
      b.part(7 - k, y, 10 + 2 * k, 8, ober);
      if (hinten) return;
      if (tee) { b.rect(10, y + 2, 4, 3, ober.light); b.rect(11, y + 3, 2, 1, ober.dark); }
      else { b.rect(10, y, 4, 8, HELL); b.set(9, y, ober.light); b.set(14, y, ober.light); }
      if (p.phones === "neck") { b.rect(8, y, 2, 2, DUNKEL); b.rect(14, y, 2, 2, DUNKEL); b.rect(10, y, 4, 1, DUNKEL); }
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const beine = (l: number, r: number) => {
        b.part(8, 24 + l, 4, 5, hose); b.part(12, 24 + r, 4, 5, hose);
        b.rect(8, 29 + l, 4, 2, DUNKEL); b.rect(12, 29 + r, 4, 2, DUNKEL);
      };
      if (!arbeit) {
        beine(links, rechts);
        rumpfVorn(b, 16 + hub, hinten);
        kopfVorn(b, 6 + hub, hinten);
        armHaengend(b, 5 - k, 16 + hub + (gehen && f === 2 ? 1 : 0), ober); armHaengend(b, 17 + k, 16 + hub + (gehen && f === 0 ? 1 : 0), ober);
        return b;
      }
      // Browsing: from the front the crate hides the legs and the sleeves show as coloured rows above its rim; each
      // flip brings the next colour to the front; in the last frame both hands hold a record up before the chest
      const deck = () => { b.part(3, 23, 18, 8, KISTE); };
      if (hinten) {
        if (kiste) deck();
        beine(0, 0);
        rumpfVorn(b, 16, true);
        kopfVorn(b, 6, true);
        // From behind only the elbows show beside the back; the record comes up beside the right shoulder
        const e = f % 2;
        b.part(5 - k, 16 + e, 2, 4, tee ? haut : ober); b.part(17 + k, 17 - e, 2, 4, tee ? haut : ober);
        if (f === 3) huelle(b, 17, 12, 4);
        return b;
      }
      rumpfVorn(b, 16, false);
      kopfVorn(b, 6, false);
      if (kiste) {
        deck();
        for (let r = 0; r < 3; r++) b.rect(5, 20 + r, 14, 1, HUELLE[(f + 2 - r + 3) % 3]);
      }
      if (f === 3) {
        huelle(b, 9, 15, 6);
        arm(b, 5 - k, 16, 6, 18, ober.base, haut.base); b.part(7, 18, 2, 2, haut);
        arm(b, 17 + k, 16, 16, 18, ober.base, haut.base); b.part(15, 18, 2, 2, haut);
      } else {
        arm(b, 5 - k, 16, 6, 18, ober.base, haut.base); b.part(6 + f, 19, 2, 2, haut);
        arm(b, 17 + k, 16, 16, 18, ober.base, haut.base); b.part(15, 19, 2, 2, haut);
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
