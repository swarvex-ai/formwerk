import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;

export const shepherd = defineSprite({
  id: "shepherd", category: "characters",
  title: { de: "Schäfer", en: "Shepherd" },
  description: {
    de: "Eine Schäferin oder ein Schäfer in einem langen Kittel bis zu den Knien, einem Umhang über den Schultern oder im Hemd, mit einem breitkrempigen Filzhut, einer Strickmütze oder kurzem Haar und mit Schnurrbart, kurzem Bart oder glatt rasiert. Bei der Arbeit steht die Figur mit dem Hirtenstab in einer Hand, den Haken über dem Kopf, und winkt der Herde mit der anderen Hand hoch über dem Kopf zu. Statur, Kleidung, Kopfbedeckung, Bart, dazu Haut-, Haar-, Hemd-, Kittel-, Hut-, Hosen- und Holzfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A shepherd in a long smock down to the knees, a cape over the shoulders or the shirt alone, with a broad-brimmed felt hat, a knitted cap or short hair, and a moustache, a short beard or clean-shaven. At work they stand with the crook in one hand, its hook above the head, and wave to the flock with the other hand high above the head. Build, clothes, headwear, beard, plus skin, hair, shirt, smock, hat, trouser and wood colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    clothes: { type: "choice", options: ["smock", "cape", "none"], default: "smock", label: { de: "Kleidung", en: "Clothes" },
      labels: { smock: { de: "Kittel", en: "smock" }, cape: { de: "Umhang", en: "cape" }, none: { de: "nur Hemd", en: "shirt only" } },
      describe: { de: "Ein langer Kittel mit gerafften Falten auf der Brust bis zu den Knien, ein kurzer Umhang über Schultern und Oberarmen oder nur das Hemd.", en: "A long smock with gathered folds on the chest down to the knees, a short cape over the shoulders and upper arms, or the shirt alone." } },
    hat: { type: "choice", options: ["broad", "cap", "none"], default: "broad", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { broad: { de: "breiter Hut", en: "broad hat" }, cap: { de: "Strickmütze", en: "knitted cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Filzhut mit breiter Krempe und dunklem Band, eine runde Strickmütze mit Rippenrand oder nur kurzes Haar.", en: "A felt hat with a broad brim and a dark band, a round knitted cap with a ribbed edge, or short hair alone." } },
    beard: { type: "choice", options: ["none", "moustache", "short"], default: "short", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Glatt rasiert, ein Schnurrbart über dem Mund oder ein kurzer Bart ums Kinn, in der Haarfarbe.", en: "Clean-shaven, a moustache over the mouth or a short beard round the chin, in the hair colour." } },
    skin: { type: "color", default: "#c89070", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a4232", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: #5a4232 Braun, #2a2224 Schwarz, #c8a060 Blond, #a8a49c Grau.", en: "Colour of hair and beard: #5a4232 brown, #2a2224 black, #c8a060 blond, #a8a49c grey." } },
    shirt: { type: "color", default: "#d8d0bc", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit langen Ärmeln: #d8d0bc Leinen, #8aa0b8 Hellblau, #9a6a5a Rostrot.", en: "Colour of the shirt with long sleeves: #d8d0bc linen, #8aa0b8 light blue, #9a6a5a rust red." } },
    smock: { type: "color", default: "#8a9470", label: { de: "Kittel", en: "Smock" },
      describe: { de: "Farbe von Kittel und Umhang: #8a9470 Graugrün, #6a5a4a Lodenbraun, #5a6a80 Blaugrau.", en: "Colour of the smock and the cape: #8a9470 grey green, #6a5a4a loden brown, #5a6a80 blue grey." } },
    hatColour: { type: "color", default: "#4a3a2c", label: { de: "Hutfarbe", en: "Hat colour" },
      describe: { de: "Farbe von Filzhut und Mütze: #4a3a2c Dunkelbraun, #2e2e34 Schwarz, #8a2e2a Rot für eine Strickmütze.", en: "Colour of the felt hat and the cap: #4a3a2c dark brown, #2e2e34 black, #8a2e2a red for a knitted cap." } },
    trousers: { type: "color", default: "#5a4a3a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #5a4a3a Braun, #4a4a52 Grau, #3a4458 Dunkelblau.", en: "Colour of the trousers; the shoes are darker: #5a4a3a brown, #4a4a52 grey, #3a4458 dark blue." } },
    wood: { type: "color", default: "#a8743e", label: { de: "Holz", en: "Wood" },
      describe: { de: "Holzfarbe des Hirtenstabs: #a8743e Hasel, #c89a62 Esche, #6a4a2e Schwarzdorn.", en: "Wood colour of the crook: #a8743e hazel, #c89a62 ash, #6a4a2e blackthorn." } },
  },
  presets: {
    "old-shepherd": { label: { de: "Alter Schäfer", en: "Old shepherd" }, values: { beard: "short", hairColour: "#a8a49c", smock: "#6a5a4a", wood: "#6a4a2e" } },
    "hill-shepherd": { label: { de: "Bergschäferin", en: "Hill shepherd" }, values: { clothes: "cape", hat: "cap", beard: "none", hairColour: "#2a2224", smock: "#5a6a80", hatColour: "#8a2e2a", trousers: "#4a4a52" } },
    "shepherd-boy": { label: { de: "Hirtenjunge", en: "Shepherd boy" }, values: { clothes: "none", hat: "none", beard: "none", skin: "#8a5a3e", hairColour: "#2a2224", shirt: "#9a6a5a", trousers: "#3a4458", wood: "#c89a62" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), h0 = ramp(p.trousers);
    const kittel = ramp(p.smock), hut = ramp(p.hatColour), holz = ramp(p.wood);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    // The sleeves: the smock's own, otherwise the shirt's
    const aermel = p.clothes === "smock" ? kittel : hemd;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm: the long sleeve and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 7, aermel); b.part(x, y + 7, 2, 2, haut); };
    // The crook: a straight staff standing on the ground at x, from the bottom row up to row 4, and at its top a
    // round hook 4 wide bending over to the side s (1: right, -1: left) and down again
    const stab = (b: Pixels, x: number, s: number) => {
      b.rect(x, 4, 1, 27, holz.base);
      b.set(x, 3, holz.base); b.set(x + s, 2, holz.base); b.set(x + 2 * s, 2, holz.base);
      b.set(x + 3 * s, 3, holz.base); b.set(x + 3 * s, 4, holz.base); b.set(x + 3 * s, 5, holz.dark);
    };
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.beard !== "none" && !hinten) {
        if (p.beard === "moustache") {
          if (seite) b.rect(14, 13 + y, 3, 1, haar.base);
          else b.rect(x + 3, 13 + y, w - 6, 1, haar.base);
        } else if (seite) { b.rect(12, 12 + y, 6, 3, haar.base); b.rect(12, 10 + y, 1, 2, haar.base); b.rect(15, 13 + y, 2, 1, haut.dark); }
        else {
          b.rect(x + 1, 13 + y, w - 2, 2, haar.base); b.rect(x + 4, 14 + y, 2, 1, haut.dark);
          b.rect(x, 10 + y, 1, 4, haar.base); b.rect(x + w - 1, 10 + y, 1, 4, haar.base);
        }
      }
      if (hinten) b.rect(x, 7 + y, w, 5, haar.base);
      else if (seite) b.part(x, 8 + y, 2, 3, haar);
      if (p.hat === "none") { b.part(x, 4 + y, w, 3, haar, true); b.rect(x + 2, 4 + y, w - 4, 1, haar.light); return; }
      if (p.hat === "cap") {
        // The knitted cap: a round crown down to the brow and a ribbed edge
        b.part(x, 2 + y, w, 5, hut, true); b.rect(x + 2, 2 + y, w - 4, 1, hut.light);
        for (let i = x; i < x + w; i += 2) b.set(i, 6 + y, hut.dark);
        return;
      }
      // The broad felt hat: a low crown with a dark band, and a brim two columns wider than the head on each side
      b.part(x + 1, 2 + y, w - 2, 3, hut, true); b.rect(x + 2, 2 + y, w - 4, 1, hut.light);
      b.rect(x + 1, 4 + y, w - 2, 1, hut.deep);
      b.rect(x - 2, 5 + y, w + 4, 1, hut.base); b.rect(x - 1, 6 + y, w + 2, 1, hut.dark);
    };
    // The torso with the smock or the cape
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.clothes === "none") return;
      if (p.clothes === "smock") {
        // The smock hangs loose from the shoulders to the knees, flaring a column at the hem, with two rows of
        // gathered folds across the chest in front
        b.part(x, 16 + y, w, 9, kittel); b.part(x - 1, 25 + y, w + 2, 3, kittel);
        if (vorn) for (const r of [18, 20]) for (let i = x + 2; i < x + w - 2; i += 2) b.set(i, r + y, kittel.light);
        if (!hinten && !vorn) b.rect(x + w - 2, 18 + y, 1, 2, kittel.light);
        return;
      }
      // The cape: over the shoulders and the upper arms down to the elbows, open in front over the shirt
      b.part(x - 2, 16 + y, w + 4, 5, kittel, true);
      if (vorn) { const m = x + Math.floor(w / 2); b.rect(m - 1, 17 + y, 2, 4, hemd.base); }
      b.rect(x - 2, 20 + y, w + 4, 1, kittel.dark);
    };
    // The waving hand in each work frame: up at the side, high over the head, up at the side, lower again
    const winken = [[2, 9], [3, 6], [2, 9], [3, 12]];

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // At work the crook stands behind the figure, held by the far hand
      if (arbeit) { stab(b, 5, -1); b.set(6, 19, haut.base); b.set(7, 19, haut.base); }
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 6 + 2 * k, hub, false, false);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      // The near arm reaches forward to the elbow in front of the chest, and the forearm rises from there,
      // waving to the flock ahead without crossing the face
      const [gx, gy] = [[19, 11], [20, 9], [19, 11], [21, 13]][f];
      b.part(11, 16, 2, 3, aermel);
      linie(b, 12, 18, 17, 18, aermel.base); linie(b, 12, 19, 17, 19, aermel.dark);
      linie(b, 17, 18, gx, gy + 2, aermel.base); linie(b, 18, 19, gx + 1, gy + 2, aermel.dark);
      b.part(gx, gy, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !hinten, hinten);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      kopf(b, 7, 10, hub, false, hinten);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // The crook stands beside the figure in the hand of the hanging arm; the other arm waves high over the
      // head. From behind the work is drawn once and mirrored, so the crook stands on the other side
      const l = new Pixels(W, H);
      stab(l, 19, 1);
      arm(l, 17 + k, 16); l.part(18 + k, 22, 3 - k, 2, haut);
      const [hx, hy] = winken[f];
      l.part(5 - k, 16, 2, 3, aermel);
      linie(l, 5 - k, 18, hx, hy + 2, aermel.base); linie(l, 6 - k, 18, hx + 1, hy + 2, aermel.dark);
      l.part(hx, hy, 2, 2, haut);
      const w = new Pixels(W, H);
      w.blit(b, 0, 0);
      w.blit(l, 0, 0, hinten);
      return w;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
