import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHUHE = ramp("#4a3428"), AUGE = hex("#2a2a30"), MESSING = ramp("#c89a3a"), ZIFFER = hex("#e8e0d0");
const RING = AUGE, GLAS = hex("#e8f0f4"), PINZETTE = hex("#b8bcc4");

export const clockmaker = defineSprite({
  id: "clockmaker", category: "characters",
  title: { de: "Uhrmacher", en: "Clockmaker" },
  description: {
    de: "Ein Uhrmacher in Hemd und Hose mit Lupe im Auge, Lederschürze und auf Wunsch einer Weste, der vor der Brust mit einer Pinzette an einer Taschenuhr arbeitet: Statur, Lupe, Schürze, Weste, dazu Haut-, Haar-, Hemd-, Westen-, Schürzen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A clockmaker in shirt and trousers with a loupe in one eye, a leather apron and an optional waistcoat, who works on a pocket watch in front of the chest with tweezers: build, loupe, apron, waistcoat, plus skin, hair, shirt, waistcoat, apron and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    loupe: { type: "boolean", default: true, label: { de: "Lupe", en: "Loupe" },
      describe: { de: "Eine Uhrmacherlupe als dunkler Ring von 2 × 2 Pixeln mit hellem Glas über einem Auge; von hinten nicht zu sehen.", en: "A watchmaker's loupe, a dark 2 × 2 pixel ring with light glass over one eye; not seen from behind." } },
    apron: { type: "boolean", default: true, label: { de: "Schürze", en: "Apron" },
      describe: { de: "Eine Schürze von der Taille bis drei Pixel über den Füßen, vorn und an den Seiten; von hinten nur die Schürzenbinde.", en: "An apron from the waist to three pixels above the feet, front and sides; from behind only its tie." } },
    waistcoat: { type: "boolean", default: false, label: { de: "Weste", en: "Waistcoat" },
      describe: { de: "Eine Weste über dem Hemd von den Schultern bis zur Taille mit zwei Messingknöpfen vorn; die Hemdärmel bleiben zu sehen.", en: "A waistcoat over the shirt from the shoulders to the waist with two brass buttons at the front; the shirt sleeves stay visible." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#8a8a88", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare, grau bei einem alten Meister, braun oder schwarz bei einem jüngeren.", en: "Colour of the hair, grey for an old master, brown or black for a younger one." } },
    shirt: { type: "color", default: "#e2dccb", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe von Hemd und Ärmeln, meist helles Leinen.", en: "Colour of the shirt and sleeves, usually light linen." } },
    waistcoatColour: { type: "color", default: "#5a3a3a", label: { de: "Westenfarbe", en: "Waistcoat colour" },
      describe: { de: "Farbe der Weste, etwa Weinrot, Dunkelblau oder Braun.", en: "Colour of the waistcoat, such as wine red, dark blue or brown." } },
    apronColour: { type: "color", default: "#6a5040", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze, braun wie Leder oder heller wie Segeltuch.", en: "Colour of the apron, brown like leather or lighter like canvas." } },
    trousers: { type: "color", default: "#3a3a44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose.", en: "Colour of the trousers." } },
  },
  presets: {
    clockmaker: { label: { de: "Uhrmacher", en: "Clockmaker" }, values: { loupe: true } },
    watchmaker: { label: { de: "Feinuhrmacher", en: "Watchmaker" }, values: { waistcoat: true, apron: false, waistcoatColour: "#2a3a5a", hairColour: "#3a2a1a" } },
    apprentice: { label: { de: "Lehrling", en: "Apprentice" }, values: { loupe: false, build: "stout", shirt: "#b0a080", hairColour: "#6a4a2a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "tinker", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), weste = ramp(p.waistcoatColour), schuerze = ramp(p.apronColour), hose = ramp(p.trousers);
    const k = p.build === "stout" ? 1 : 0;
    const mitLupe = p.loupe, tragenSchuerze = p.apron, mitWeste = p.waistcoat;
    // The watch: a round brass case of 4 × 4 with a light 2 × 2 face and the crown on top
    const uhr = (b: Pixels, x: number, y: number, krone: number) => {
      b.part(x, y, 4, 4, MESSING, true); b.rect(x + 1, y + 1, 2, 2, ZIFFER); b.set(krone, y - 1, MESSING.base);
    };
    // The leather apron: flat with a darker hem, from the waist (row 20) to three pixels above the feet
    const leder = (b: Pixels, x: number, w: number, y: number) => { b.rect(x, y, w, 5, schuerze.base); b.rect(x, y + 5, w, 1, schuerze.dark); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", werkeln = animation === "tinker";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : werkeln ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, hemd);
      if (mitWeste) b.rect(9 - k, 16 + hub, 6 + 2 * k, 4, weste.base);
      if (tragenSchuerze) leder(b, 10 - k, 4 + 2 * k, 20 + hub);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      b.rect(9, 6 + hub, 9, 2, haar.base);
      if (mitLupe) { b.rect(15, 10 + hub, 2, 2, RING); b.set(15, 10 + hub, GLAS); }
      if (werkeln) {
        // Near hand holds the watch, the far hand reaches over it with the tweezers; only the tip moves
        b.part(11, 16, 2, 4, hemd); b.rect(11, 20, 3, 2, hemd.dark); b.part(14, 20, 1, 2, haut);
        uhr(b, 15, 20, 16);
        b.part(15, 16, 1, 2, haut);
        b.set(16, 16, PINZETTE); b.set(17, 16 + (f % 2), PINZETTE);
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, hemd); b.part(11 + schwung, 21 + hub, 2, 2, haut);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", werkeln = animation === "tinker", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : werkeln ? 0 : f === 1 ? 1 : 0;
      const nicken = werkeln && hinten ? f % 2 : 0, kh = hub + nicken;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, hemd); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, hemd);
      if (mitWeste) {
        b.rect(8 - k, 16 + hub, 8 + 2 * k, 4, weste.base);
        if (!hinten) { b.set(11, 17 + hub, MESSING.base); b.set(11, 19 + hub, MESSING.base); }
      }
      if (tragenSchuerze && !hinten) leder(b, 8 - k, 8 + 2 * k, 20 + hub);
      if (hinten && tragenSchuerze) { b.rect(8 - k, 20 + hub, 8 + 2 * k, 1, schuerze.dark); b.part(11, 20 + hub, 2, 2, schuerze); }
      b.part(7, 6 + kh, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + kh, 2, 1, haut.base);
        b.set(9, 11 + kh, AUGE); b.set(14, 11 + kh, AUGE);
        if (mitLupe) { b.rect(9, 10 + kh, 2, 2, RING); b.set(9, 10 + kh, GLAS); }
        b.rect(7, 6 + kh, 10, 2, haar.base);
      } else { b.rect(8, 6 + kh, 8, 1, haar.base); b.rect(7, 7 + kh, 10, 3, haar.base); }
      if (werkeln && !hinten) {
        // Watch in the hand on the right of the image; the other hand steps the tweezer tip over the face
        const spitze = [12, 13, 14, 13][f], hand = spitze - 2;
        b.part(5 - k, 16, 2, 3, hemd); b.rect(7 - k, 17, hand - 7 + k, 2, hemd.dark); b.part(hand, 16, 1, 2, haut);
        b.set(hand + 1, 16, PINZETTE); b.set(spitze, 16, PINZETTE);
        b.part(17 + k, 16, 2, 3, hemd); b.rect(17, 19, 2 + k, 2, hemd.dark); b.part(16, 20, 1, 2, haut);
        uhr(b, 12, 19, 13);
      } else if (werkeln) {
        // From behind: the watch is hidden, both elbows stay out
        b.part(5 - k, 16, 2, 3, hemd); b.part(6 - k, 19, 2, 2, hemd);
        b.part(17 + k, 16, 2, 3, hemd); b.part(16 + k, 19, 2, 2, hemd);
      } else {
        arm(5 - k, gehen && f === 2 ? 1 : 0); arm(17 + k, gehen && f === 0 ? 1 : 0);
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
