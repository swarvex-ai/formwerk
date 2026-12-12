import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2a30"), HEMD = ramp("#eeeae0"), STROH = ramp("#d8bc6c");

export const showman = defineSprite({
  id: "showman", category: "characters",
  title: { de: "Schausteller", en: "Showman" },
  description: {
    de: "Ein Schausteller auf dem Jahrmarkt in gestreifter Weste über dem Hemd mit Ärmelhaltern, mit Fliege und Strohhut, der die Leute an seine Bude ruft: Er hebt das Megafon an den Mund oder zeigt mit dem Spazierstock auf den Eingang. Statur, Strohhut, Schnurrbart, Streifen, Requisit, dazu Haut-, Haar-, Westen-, Streifen-, Hosen- und Schmuckfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A fairground showman in a striped waistcoat over a shirt with sleeve garters, with a bow tie and a straw boater, who calls people to his stall: he raises a megaphone to his mouth or points to the entrance with his cane. Build, boater, moustache, stripes, prop, plus skin, hair, waistcoat, stripe, trouser and accent colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    boater: { type: "boolean", default: true, label: { de: "Strohhut", en: "Boater" },
      describe: { de: "Ein flacher Strohhut mit breiter Krempe und einem Band in der Schmuckfarbe; ohne ihn sind die Haare zu sehen.", en: "A flat straw boater with a wide brim and a band in the accent colour; without it the hair shows." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "Ein Schnurrbart in der Haarfarbe über dem Mund.", en: "A moustache in the hair colour above the mouth." } },
    stripes: { type: "boolean", default: true, label: { de: "Streifen", en: "Stripes" },
      describe: { de: "Senkrechte Streifen in der Streifenfarbe auf der Weste, wie an einer Jahrmarktsbude; ohne sie ist die Weste einfarbig.", en: "Upright stripes in the stripe colour on the waistcoat, like a fairground booth; without them the waistcoat is plain." } },
    prop: { type: "choice", options: ["megaphone", "cane"], default: "megaphone", label: { de: "Requisit", en: "Prop" },
      labels: { megaphone: { de: "Megafon", en: "Megaphone" }, cane: { de: "Spazierstock", en: "Cane" } },
      describe: { de: "Womit er ruft: ein Megafon in der Schmuckfarbe, das er an den Mund hebt, oder ein dunkler Spazierstock, mit dem er auf den Eingang zeigt.", en: "What he calls with: a megaphone in the accent colour that he raises to his mouth, or a dark cane he points at the entrance with." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Schnurrbart: schwarz, braun, rot oder grau.", en: "Colour of the hair and moustache: black, brown, red or grey." } },
    waistcoat: { type: "color", default: "#b82c2c", label: { de: "Weste", en: "Waistcoat" },
      describe: { de: "Grundfarbe der Weste: #b82c2c rot, #2a4a8a blau, #2a5a3a grün.", en: "Base colour of the waistcoat: #b82c2c red, #2a4a8a blue, #2a5a3a green." } },
    stripe: { type: "color", default: "#efe4c8", label: { de: "Streifenfarbe", en: "Stripe colour" },
      describe: { de: "Farbe der Westenstreifen, meist Cremeweiß oder Gold.", en: "Colour of the waistcoat stripes, usually cream white or gold." } },
    trousers: { type: "color", default: "#2e3242", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose: #2e3242 dunkelblau, #5a5048 braungrau, #e8e2d2 hell im Sommer.", en: "Colour of the trousers: #2e3242 dark blue, #5a5048 brown grey, #e8e2d2 light in summer." } },
    accent: { type: "color", default: "#2a4a9a", label: { de: "Schmuckfarbe", en: "Accent colour" },
      describe: { de: "Farbe von Fliege, Hutband, Ärmelhaltern und Megafon: #2a4a9a blau, #c8282a rot, #d0a030 gold.", en: "Colour of the bow tie, hat band, sleeve garters and megaphone: #2a4a9a blue, #c8282a red, #d0a030 gold." } },
  },
  presets: {
    barker: { label: { de: "Ausrufer", en: "Barker" }, values: { prop: "megaphone" } },
    "sideshow-host": { label: { de: "Budenbesitzer", en: "Sideshow host" }, values: { prop: "cane", build: "stout", stripes: false, waistcoat: "#2a5a3a", accent: "#d0a030", hairColour: "#a8a49c" } },
    seaside: { label: { de: "Strandrufer", en: "Seaside caller" }, values: { moustache: false, waistcoat: "#2a4a8a", stripe: "#f0ece4", accent: "#c8282a", trousers: "#e8e2d2", hairColour: "#c08a48" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "call", frames: 4, fps: 4, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), weste = ramp(p.waistcoat), hose = ramp(p.trousers), farbe = ramp(p.accent);
    const STREIFEN = hex(p.stripe);
    const k = p.build === "stout" ? 1 : 0;
    // The boater: a low flat crown (rows 4 to 6) with the band on its lowest row, a wide brim on row 7
    const hut = (b: Pixels, x: number, w: number, brim: number, y: number) => {
      b.part(x, 4 + y, w, 3, STROH); b.rect(x, 6 + y, w, 1, farbe.base); b.rect(x - brim, 7 + y, w + 2 * brim, 1, STROH.dark);
    };
    // Upright stripes on every other column of a waistcoat panel, inside its outline
    const streifen = (b: Pixels, x: number, w: number, y: number, h: number) => {
      if (p.stripes) for (let i = x + 1; i < x + w - 1; i++) if (i % 2 === 0) b.rect(i, y + 1, 1, h - 2, STREIFEN);
    };
    // A shirt sleeve rolled up to the elbow with a garter band, the bare forearm and hand below it
    const aermel = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 4, HEMD); b.rect(x, y + 2, 2, 1, farbe.dark); b.part(x, y + 4, 2, 3, haut); };
    // The megaphone lying on its side: the mouthpiece at (x, y), widening in direction s to a wide rim
    const tuete = (b: Pixels, x: number, y: number, s: number) => {
      [0, 0, 1, 1].forEach((h, i) => { b.rect(x + i * s, y - h, 1, 2 * h + 1, farbe.base); b.set(x + i * s, y + h, farbe.dark); });
      b.rect(x + 4 * s, y - 2, 1, 5, farbe.base); b.set(x + 4 * s, y + 2, farbe.dark);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", rufen = animation === "call";
      const stufe = rufen ? [0, 1, 2, 1][f] : 0;
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : rufen ? (stufe === 2 ? -1 : 0) : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 22, 3, 7, r); b.rect(x, 29, 4, 2, AUGE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 6, weste);
      streifen(b, 9 - k, 6 + 2 * k, 16 + hub, 6);
      b.rect(14 + k, 16 + hub, 1, 1, HEMD.base);
      b.set(15 + k, 16 + hub, farbe.base);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (p.moustache) b.rect(15, 13 + hub, 2, 1, haar.base);
      if (stufe === 2 && p.prop === "cane") b.set(17, 14 + hub, AUGE);
      b.part(9, 8 + hub, 1, 3, haar);
      if (p.boater) hut(b, 11, 6, 2, hub);
      else b.rect(9, 6 + hub, 9, 2, haar.base);
      if (!rufen) { aermel(b, 11 + schwung, 16 + hub); return b; }
      if (p.prop === "megaphone") {
        if (stufe === 0) {
          // Held low in front of the belly, pointing forward
          b.part(11, 16, 2, 4, HEMD); b.part(12, 20, 4, 2, haut); b.part(16, 20, 2, 2, haut); tuete(b, 18, 20, 1);
        } else {
          // Raised to the mouth; while calling, two short lines fly from the rim
          b.part(11, 16 + hub, 2, 3, HEMD); b.part(13, 17 + hub, 2, 2, haut); b.part(15, 15 + hub, 2, 2, haut);
          b.part(17, 14 + hub, 2, 2, haut); tuete(b, 18, 13 + hub, 1);
          if (stufe === 2) { b.set(22, 10 + hub, HEMD.base); b.set(22, 16 + hub, HEMD.base); }
        }
      } else if (stufe === 0) {
        // The cane planted on the floor beside the front foot
        b.part(11, 16, 2, 4, HEMD); b.part(12, 19, 3, 2, haut); b.part(15, 19, 2, 2, haut); b.rect(16, 21, 1, 9, AUGE); b.set(16, 18, STREIFEN);
      } else {
        // The arm stretched forward, the cane pointing up and out at the entrance
        b.part(11, 16 + hub, 2, 2, HEMD); b.part(13, 17 + hub, 4, 2, haut); b.part(17, 17 + hub, 2, 2, haut);
        const n = stufe === 2 ? 3 : 5, dx = (i: number) => stufe === 2 ? i : i >> 1;
        for (let i = 0; i < n; i++) b.set(19 + dx(i), 16 + hub - i, AUGE);
        b.set(19 + dx(n), 16 + hub - n, STREIFEN);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", rufen = animation === "call", hinten = d === "up";
      const stufe = rufen ? [0, 1, 2, 1][f] : 0;
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : rufen ? (stufe === 2 ? -1 : 0) : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 22, 4, 7 + links, hose); b.part(12, 22, 4, 7 + rechts, hose);
      b.rect(8, 29 + links, 4, 2, AUGE); b.rect(12, 29 + rechts, 4, 2, AUGE);
      if (!hinten) {
        // Two waistcoat panels over the shirt; the shirt shows in a V at the collar under the bow tie
        b.part(7 - k, 16 + hub, 10 + 2 * k, 6, HEMD);
        b.part(7 - k, 16 + hub, 4 + k, 6, weste); b.part(13, 16 + hub, 4 + k, 6, weste);
        b.rect(11, 19 + hub, 2, 3, weste.base); b.rect(11, 21 + hub, 2, 1, weste.dark);
        streifen(b, 7 - k, 4 + k, 16 + hub, 6); streifen(b, 13, 4 + k, 16 + hub, 6);
        b.rect(10, 16 + hub, 4, 1, farbe.base); b.rect(11, 16 + hub, 2, 1, farbe.dark);
      } else {
        // From behind the waistcoat back is plain cloth in the waistcoat's dark shade
        b.part(7 - k, 16 + hub, 10 + 2 * k, 6, { ...weste, base: weste.dark, light: weste.base });
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        if (p.moustache) b.rect(9, 13 + hub, 6, 1, haar.dark);
        else b.rect(11, 13 + hub, 2, 1, haut.dark);
        if (stufe === 2 && p.prop === "cane") b.rect(11, 14 + hub, 2, 1, AUGE);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.boater) { b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base); hut(b, 8, 8, 2, hub); }
        else b.rect(7, 6 + hub, 10, 2, haar.base);
      } else {
        b.rect(7, 8 + hub, 10, 6, haar.base); b.rect(8, 14 + hub, 8, 1, haar.dark);
        if (p.boater) hut(b, 8, 8, 2, hub); else b.rect(8, 6 + hub, 8, 2, haar.base);
      }
      // The arm on the right of the image (on the left from behind) holds the prop; the other one hangs still
      const ax = hinten ? 5 - k : 17 + k, s = hinten ? -1 : 1;
      aermel(b, hinten ? 17 + k : 5 - k, 16 + hub + (gehen && f === 2 ? 1 : 0));
      if (!rufen) { aermel(b, ax, 16 + hub + (gehen && f === 0 ? 1 : 0)); return b; }
      if (p.prop === "megaphone") {
        if (stufe === 0) {
          // Hanging at the side, bell down beside the leg
          aermel(b, ax, 16);
          for (let i = 0; i < 4; i++) b.rect(ax - (i < 2 ? 0 : 1), 23 + i, i < 2 ? 2 : 4, 1, farbe.base);
          b.rect(ax - 1, 27, 4, 1, farbe.dark);
        } else if (!hinten) {
          // Held at the mouth, the round bell facing us over the chin
          b.part(ax, 16 + hub, 2, 2, HEMD); b.part(ax - 1, 17 + hub, 2, 2, haut); b.part(13, 15 + hub, 2, 2, haut);
          b.ellipse(12, 14 + hub, 3, 2.6, { ...farbe, light: farbe.base }); b.rect(11, 13 + hub, 2, 2, AUGE);
          if (stufe === 2) { b.set(7, 11 + hub, HEMD.base); b.set(16, 11 + hub, HEMD.base); }
        } else {
          // From behind only the raised hand and the end of the bell show beside the head
          b.part(ax, 14 + hub, 2, 4, HEMD); b.part(ax, 12 + hub, 2, 2, haut); b.rect(ax - 1, 10 + hub, 2, 3, farbe.base); b.set(ax - 1, 9 + hub, farbe.base);
        }
      } else {
        // The cane: planted on the floor, or held out and up towards the entrance
        if (stufe === 0) { aermel(b, ax, 16); b.rect(ax + (s > 0 ? 1 : 0), 23, 1, 7, AUGE); }
        else {
          const x1 = hinten ? ax - 1 : ax + 1;
          b.part(ax, 15 + hub, 2, 3, HEMD); b.part(x1, 10 + hub, 2, 5, haut);
          const n = stufe === 2 ? 4 : 3;
          for (let i = 1; i <= n; i++) b.set(x1 + (s > 0 ? 1 : 0) + (i >> 1) * s, 10 + hub - i, AUGE);
          b.set(x1 + (s > 0 ? 1 : 0) + ((n + 1) >> 1) * s, 10 + hub - n - 1, STREIFEN);
        }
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
