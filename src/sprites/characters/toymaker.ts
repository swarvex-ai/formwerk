import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#c89a5a"), GLAS = hex("#d8e8f0");

export const toymaker = defineSprite({
  id: "toymaker", category: "characters",
  title: { de: "Spielzeugmacher", en: "Toymaker" },
  description: {
    de: "Ein Spielzeugmacher in Hemd und Schürze, der die Hände hängen lässt oder vor der Brust ein kleines Holzspielzeug hält und es mit einem Pinsel bemalt: Statur, Mütze, Schnurrbart, Brille, Spielzeug (Soldat oder Pferdchen), dazu Haut-, Haar-, Hemd-, Schürzen-, Hosen- und Spielzeugfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A toymaker in shirt and apron who stands with hands hanging or holds a small wooden toy before the chest and paints it with a brush: build, cap, moustache, spectacles, toy (soldier or little horse), plus skin, hair, shirt, apron, trouser and toy colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    cap: { type: "boolean", default: true, label: { de: "Mütze", en: "Cap" },
      describe: { de: "Eine flache Schirmmütze in der Schürzenfarbe, deren Schirm vorn einen Pixel über die Stirn ragt.", en: "A flat cap in the apron colour whose peak sticks out one pixel over the forehead." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "Ein breiter Schnurrbart über dem Mund, in der Haarfarbe.", en: "A wide moustache above the mouth, in the hair colour." } },
    spectacles: { type: "boolean", default: true, label: { de: "Brille", en: "Spectacles" },
      describe: { de: "Eine kleine Brille: ein helles Glas neben jedem Auge und ein Steg über der Nase; von hinten nicht zu sehen.", en: "Small spectacles: a light lens beside each eye and a bridge over the nose; not seen from behind." } },
    toy: { type: "choice", options: ["soldier", "horse"], default: "soldier", label: { de: "Spielzeug", en: "Toy" },
      labels: { soldier: { de: "Soldat", en: "soldier" }, horse: { de: "Pferdchen", en: "little horse" } },
      describe: { de: "Was beim Bemalen in der Hand liegt: einen Holzsoldaten von 2 × 5 Pixeln mit Hut, oder ein Holzpferdchen von 5 × 4 Pixeln.", en: "What is in the hand while painting: a wooden soldier of 2 × 5 pixels with a hat, or a little wooden horse of 5 × 4 pixels." } },
    skin: { type: "color", default: "#e0aa86", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#d8d4cc", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Schnurrbart: weiß bei einem alten Meister, braun oder schwarz bei einem jüngeren.", en: "Colour of hair and moustache: white for an old master, brown or black for a younger one." } },
    shirt: { type: "color", default: "#c86a4a", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe von Hemd und Ärmeln, etwa Ziegelrot, Blau oder helles Leinen.", en: "Colour of the shirt and sleeves, such as brick red, blue or light linen." } },
    apronColour: { type: "color", default: "#4a6a52", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze und der Mütze, etwa Grün, Braun oder Blau.", en: "Colour of the apron and the cap, such as green, brown or blue." } },
    trousers: { type: "color", default: "#4a3a30", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe und die Augen sind ein dunklerer Ton davon.", en: "Colour of the trousers; the shoes and the eyes are a darker shade of it." } },
    toyColour: { type: "color", default: "#c02a2a", label: { de: "Spielzeugfarbe", en: "Toy colour" },
      describe: { de: "Die Malfarbe: Rock des Soldaten oder Sattel des Pferdchens, dazu die Pinselspitze.", en: "The paint colour: the soldier's coat or the horse's saddle, and the tip of the brush." } },
  },
  presets: {
    toymaker: { label: { de: "Spielzeugmacher", en: "Toymaker" }, values: { toy: "soldier" } },
    "horse-carver": { label: { de: "Pferdchenschnitzer", en: "Horse carver" }, values: { toy: "horse", cap: false, hairColour: "#5a3a26", shirt: "#d8d0b8", apronColour: "#7a5a3a", toyColour: "#2a5ab0" } },
    apprentice: { label: { de: "Lehrling", en: "Apprentice" }, values: { build: "slim", moustache: false, spectacles: false, hairColour: "#8a4a22", shirt: "#5a7ab0" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "paint", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schuerze = ramp(p.apronColour), hose = ramp(p.trousers), farbe = ramp(p.toyColour);
    const SCHUH = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // The toy, its lower left corner at (x, y): a soldier with a dark hat, painted coat and wooden legs, or a horse
    const spielzeug = (b: Pixels, x: number, y: number) => {
      if (p.toy === "soldier") {
        b.rect(x, y - 5, 2, 1, AUGE); b.rect(x, y - 4, 2, 1, HOLZ.base); b.rect(x, y - 3, 2, 2, farbe.base); b.rect(x, y - 1, 2, 1, HOLZ.dark);
        return;
      }
      b.rect(x + 3, y - 4, 2, 2, HOLZ.base); b.rect(x, y - 2, 4, 1, HOLZ.base); b.rect(x + 1, y - 2, 2, 1, farbe.base);
      b.set(x, y - 1, HOLZ.dark); b.set(x + 3, y - 1, HOLZ.dark);
    };
    // The brush held upright: a wooden handle with the paint at its tip, above (front view) or below (side view)
    const pinsel = (b: Pixels, x: number, y: number) => { b.rect(x, y, 1, 2, HOLZ.dark); b.set(x, y - 1, farbe.base); };
    const pinselAb = (b: Pixels, x: number, y: number) => { b.rect(x, y, 1, 2, HOLZ.dark); b.set(x, y + 2, farbe.base); };
    // The apron from the chest to three pixels above the feet, the bib between the arms
    const latz = (b: Pixels, x: number, w: number, y: number) => { b.rect(x + 1, y, w - 2, 4, schuerze.base); b.rect(x, y + 4, w, 6, schuerze.base); b.rect(x, y + 10, w, 1, schuerze.dark); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", malen = animation === "paint";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 3, r); b.part(x, 28, 4, 3, SCHUH); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, hemd);
      latz(b, 12 - k, 3 + 2 * k, 17 + hub);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (p.moustache) b.rect(15, 13 + hub, 3, 1, haar.base);
      if (p.spectacles) { b.set(16, 11 + hub, GLAS); b.set(17, 11 + hub, AUGE); }
      b.part(9, 8 + hub, 2, 3, haar);
      if (p.cap) { b.part(9, 4 + hub, 9, 3, schuerze, true); b.rect(16, 6 + hub, 3, 1, schuerze.dark); }
      else b.part(9, 5 + hub, 9, 3, haar, true);
      if (!malen) { b.part(11 + schwung, 16 + hub, 2, 6, hemd); b.rect(11 + schwung, 22 + hub, 2, 1, haut.base); return b; }
      // Painting: the near hand holds the toy before the chest, the far hand dabs the brush at it from above
      b.part(11, 16, 2, 3, hemd); b.rect(13, 19, 3, 2, hemd.base); b.rect(16, 20, 2, 2, haut.base);
      spielzeug(b, 17, 21);
      const tupf = f % 2;
      b.rect(19, 13 + tupf, 1, 2, haut.base);
      pinselAb(b, 19, 15 + tupf);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", malen = animation === "paint";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 6, hemd); b.rect(x, 22 + hub + vor, 2, 1, haut.base); };
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUH); b.part(12, 28 + rechts, 4, 3, SCHUH);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, hemd);
      if (!hinten) latz(b, 8 - k, 8 + 2 * k, 17 + hub);
      else { b.rect(8 - k, 20 + hub, 8 + 2 * k, 1, schuerze.dark); b.rect(11, 20 + hub, 2, 2, schuerze.base); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.moustache) b.rect(9, 13 + hub, 6, 1, haar.base);
        if (p.spectacles) { b.set(10, 11 + hub, GLAS); b.set(13, 11 + hub, GLAS); b.rect(11, 11 + hub, 2, 1, haut.dark); }
        b.rect(7, 8 + hub, 1, 3, haar.base); b.rect(16, 8 + hub, 1, 3, haar.base);
      } else b.rect(7, 8 + hub, 10, 5, haar.base);
      if (p.cap) { b.part(7, 4 + hub, 10, 4, schuerze, true); if (!hinten) b.rect(7, 7 + hub, 10, 1, schuerze.dark); }
      else b.part(7, 5 + hub, 10, 3, haar, true);
      if (!malen) { arm(5 - k, gehen && f === 2 ? 1 : 0); arm(17 + k, gehen && f === 0 ? 1 : 0); return b; }
      if (hinten) {
        // From behind: the toy is hidden, both elbows stay out and the brush elbow bobs with each dab
        b.part(5 - k, 16, 2, 3, hemd); b.part(6 - k, 19 + (f % 2), 2, 2, hemd);
        b.part(17 + k, 16, 2, 3, hemd); b.part(16 + k, 19, 2, 2, hemd);
        return b;
      }
      // Painting: the toy in the hand on the right of the image, the brush steps over it from the left
      const tupf = [0, 1, 0, 1][f], bx = [11, 11, 12, 12][f];
      b.part(17 + k, 16, 2, 3, hemd); b.rect(16, 19, 2 + k, 2, hemd.dark); b.rect(15, 20, 2, 2, haut.base);
      spielzeug(b, p.toy === "soldier" ? 14 : 12, 21);
      b.part(5 - k, 16, 2, 3, hemd); b.rect(7 - k, 18, bx - 7 + k, 2, hemd.dark); b.rect(bx, 17 + tupf, 1, 2, haut.base);
      pinsel(b, bx, 15 + tupf);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
