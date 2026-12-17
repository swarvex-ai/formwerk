import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const EISEN = ramp(hex("#6a6a72"));

export const chandler = defineSprite({
  id: "chandler", category: "characters",
  title: { de: "Kerzenzieher", en: "Chandler" },
  description: {
    de: "Eine Kerzenzieherin oder ein Kerzenzieher mit hochgekrempelten Ärmeln, einer Latzschürze, einer kurzen Schürze oder nur im Hemd, mit kurzem Haar, einem Dutt oder einer Glatze und mit Schnurrbart, kurzem Bart oder glatt rasiert. Bei der Arbeit steht die Figur neben einem eisernen Topf mit flüssigem Wachs, taucht einen Stab mit drei hängenden Kerzen hinein und hebt ihn wieder heraus, dann gießt sie Wachs aus einem Krug nach. Statur, Schürze, Frisur, Bart, dazu Haut-, Haar-, Hemd-, Schürzen-, Hosen- und Wachsfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A chandler with rolled-up sleeves, a bib apron, a short apron or the shirt alone, with short hair, a bun or a bald head, and a moustache, a short beard or clean-shaven. At work they stand beside an iron pot of melted wax, dip a rod with three hanging candles into it and lift it out again, then top the pot up with wax from a jug. Build, apron, hair, beard, plus skin, hair, shirt, apron, trouser and wax colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    apron: { type: "choice", options: ["bib", "waist", "none"], default: "bib", label: { de: "Schürze", en: "Apron" },
      labels: { bib: { de: "Latzschürze", en: "bib apron" }, waist: { de: "kurze Schürze", en: "short apron" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Latzschürze von der Brust bis zu den Knien mit einem Band um den Hals, eine kurze Schürze vom Gürtel bis zu den Knien oder nur das Hemd.", en: "A bib apron from the chest to the knees with a strap round the neck, a short apron from the belt to the knees, or the shirt alone." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, hochgestecktes Haar mit einem Dutt am Hinterkopf oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, hair put up in a bun at the back of the head, or a bald head with a fringe of hair above the ears." } },
    beard: { type: "choice", options: ["none", "moustache", "short"], default: "moustache", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Glatt rasiert, ein Schnurrbart über dem Mund oder ein kurzer Bart ums Kinn, in der Haarfarbe.", en: "Clean-shaven, a moustache over the mouth or a short beard round the chin, in the hair colour." } },
    skin: { type: "color", default: "#e0a888", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Unterarmen, von hell bis dunkel.", en: "Skin colour of face and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#2a2224", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: #6a4a30 Braun, #2a2224 Schwarz, #c8a060 Blond, #a8a49c Grau.", en: "Colour of hair and beard: #6a4a30 brown, #2a2224 black, #c8a060 blond, #a8a49c grey." } },
    shirt: { type: "color", default: "#e0dcd0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #e0dcd0 Weiß, #8aa0b8 Hellblau, #6a8a5a Salbeigrün.", en: "Colour of the shirt with rolled-up sleeves: #e0dcd0 white, #8aa0b8 light blue, #6a8a5a sage green." } },
    apronColour: { type: "color", default: "#6a4a30", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze aus Leder oder Leinen: #6a4a30 Leder, #4a5a6a Blaugrau, #8a7a5a Leinen.", en: "Colour of the leather or linen apron: #6a4a30 leather, #4a5a6a blue grey, #8a7a5a linen." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe und der Stab sind dunkler: #3a3a40 Anthrazit, #5a4a3a Braun, #3a4458 Dunkelblau.", en: "Colour of the trousers; the shoes and the rod are darker: #3a3a40 charcoal, #5a4a3a brown, #3a4458 dark blue." } },
    wax: { type: "color", default: "#e8c060", label: { de: "Wachs", en: "Wax" },
      describe: { de: "Farbe des Wachses im Topf, im Krug und der Kerzen: #e8c060 Bienenwachs, #efe6c8 Talg, #c03838 Rot.", en: "Colour of the wax in the pot and the jug and of the candles: #e8c060 beeswax, #efe6c8 tallow, #c03838 red." } },
  },
  presets: {
    "master-chandler": { label: { de: "Kerzenmeister", en: "Master chandler" }, values: { build: "stout", hair: "bald", beard: "short", hairColour: "#a8a49c", trousers: "#5a4a3a" } },
    "tallow-chandler": { label: { de: "Talgzieherin", en: "Tallow chandler" }, values: { apron: "waist", hair: "bun", beard: "none", skin: "#8a5a3e", shirt: "#8aa0b8", apronColour: "#8a7a5a", wax: "#efe6c8" } },
    "apprentice": { label: { de: "Lehrling", en: "Apprentice" }, values: { apron: "none", beard: "none", hairColour: "#c8a060", shirt: "#6a8a5a", trousers: "#3a4458", wax: "#c03838" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), h0 = ramp(p.trousers);
    const schurz = ramp(p.apronColour), wachs = ramp(p.wax);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm: the rolled-up sleeve, the bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 4, hemd); b.rect(x, y + 3, 2, 1, hemd.dark); b.part(x, y + 4, 2, 5, haut); };
    // The iron pot, 6 wide from x: the open top at rows 22 and 23 shows the melted wax inside the dark rim,
    // a band below the rim and two short feet
    const topf = (b: Pixels, x: number) => {
      b.rect(x, 22, 6, 2, AUGE); b.rect(x + 1, 23, 4, 1, wachs.light);
      b.rect(x, 24, 6, 1, EISEN.dark); b.rect(x, 25, 6, 5, EISEN.base);
      b.set(x + 1, 30, AUGE); b.set(x + 4, 30, AUGE);
    };
    // The rod with three candles hanging from it, rod from x to x + 6 at row y, candles 1 wide and 4 long
    const stab = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 7, 1, AUGE);
      for (const i of [1, 3, 5]) { b.rect(x + i, y + 1, 1, 4, wachs.base); }
    };
    // The jug of wax at x, y: an iron body 3 wide with a handle on the left; tipped, the spout leans right and pours
    const krug = (b: Pixels, x: number, y: number, giessen: boolean) => {
      if (!giessen) { b.rect(x, y, 3, 3, EISEN.base); b.rect(x, y, 3, 1, wachs.light); b.set(x - 1, y + 1, AUGE); return; }
      b.rect(x, y + 1, 3, 2, EISEN.base); b.set(x + 1, y, EISEN.base); b.set(x + 2, y, wachs.light); b.set(x + 3, y + 1, wachs.light);
      b.set(x - 1, y + 1, AUGE);
      b.rect(x + 3, y + 2, 1, 23 - y - 2, wachs.base);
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
      if (p.hair === "bald") {
        // A fringe of hair above the ears and round the back; the crown stays bare
        if (hinten) { b.rect(x, 9 + y, w, 4, haar.base); return; }
        if (seite) { b.rect(x, 8 + y, 3, 4, haar.base); return; }
        b.rect(x, 8 + y, 1, 3, haar.base); b.rect(x + w - 1, 8 + y, 1, 3, haar.base);
        return;
      }
      if (hinten) b.rect(x, 7 + y, w, p.hair === "bun" ? 6 : 5, haar.base);
      else if (seite) b.part(x, 8 + y, 2, 3, haar);
      b.part(x, 4 + y, w, 3, haar, true); b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair === "bun") {
        // The bun at the back of the head: behind it from the side, on top from the front and from behind
        if (seite) { b.rect(x - 2, 5 + y, 3, 3, haar.base); b.set(x - 2, 7 + y, haar.dark); }
        else b.rect(x + Math.floor(w / 2) - 2, 2 + y, 4, 2, haar.base);
      }
    };
    // The torso with the bib apron or the short apron
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.apron === "none") return;
      if (hinten) {
        // From behind only the ties: crossed straps for the bib, a belt and a bow for both
        if (p.apron === "bib") { linie(b, x + 1, 16 + y, x + w - 2, 20 + y, schurz.dark); linie(b, x + w - 2, 16 + y, x + 1, 20 + y, schurz.dark); }
        b.rect(x, 21 + y, w, 1, schurz.dark); b.rect(x + Math.floor(w / 2) - 1, 22 + y, 1, 2, schurz.dark);
        return;
      }
      if (p.apron === "bib") {
        if (vorn) {
          // The bib over the chest on a strap round the neck, the skirt down to the knees
          const m = x + Math.floor(w / 2);
          b.part(m - 3, 18 + y, 6, 3, schurz); b.part(x + 1, 21 + y, w - 2, 7, schurz);
          b.set(m - 3, 17 + y, schurz.dark); b.set(m + 2, 17 + y, schurz.dark); b.set(m - 3, 16 + y, schurz.dark); b.set(m + 2, 16 + y, schurz.dark);
          b.rect(m - 2, 19 + y, 4, 1, schurz.dark);
        } else { b.part(x + w - 2, 17 + y, 3, 4, schurz); b.part(x + w - 2, 21 + y, 3, 7, schurz); }
        b.rect(x, 21 + y, w, 1, schurz.dark);
        return;
      }
      // A short apron from the belt to the knees
      if (vorn) b.part(x + 1, 21 + y, w - 2, 7, schurz);
      else b.part(x + w - 2, 21 + y, 3, 7, schurz);
      b.rect(x, 21 + y, w, 1, schurz.dark);
    };

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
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
      b.part(11, 16, 2, 4, hemd);
      if (f < 2) {
        // Dipping: both hands on the rod over the pot, the candles go down into the wax in frame 2
        const y = 16 + 2 * f;
        stab(b, 16, y); topf(b, 16);
        linie(b, 12, 19, 16, y, haut.base); linie(b, 12, 20, 15, y + 1, haut.base);
        return b;
      }
      // Pouring: the jug comes up over the pot in frame 3 and tips in frame 4, a thin stream of wax runs into the pot
      topf(b, 16);
      if (f === 2) { linie(b, 12, 20, 15, 19, haut.base); krug(b, 16, 17, false); }
      else { linie(b, 12, 20, 16, 18, haut.base); krug(b, 17, 17, true); }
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
      // Sleeves at the sides, the forearms reach out to the rod or the jug over the pot
      b.part(5 - k, 16, 2, 4, hemd); b.part(17 + k, 16, 2, 4, hemd);
      // The pot stands beside the feet: on the right from the front, on the left from behind
      if (hinten) {
        topf(b, 1);
        linie(b, 17 + k, 20, 15, 22, haut.base);
        if (f < 2) { stab(b, 1, 16 + 2 * f); linie(b, 6 - k, 20, 7, 16 + 2 * f, haut.base); }
        else linie(b, 6 - k, 20, 5, f === 2 ? 19 : 17, haut.base);
        return b;
      }
      if (f < 2) {
        const y = 16 + 2 * f;
        stab(b, 16, y); topf(b, 17);
        linie(b, 17 + k, 20, 19, y, haut.base); linie(b, 6 - k, 20, 15, y, haut.base);
        return b;
      }
      topf(b, 17);
      linie(b, 6 - k, 20, 9, 22, haut.base);
      if (f === 2) { linie(b, 17 + k, 20, 18, 19, haut.base); krug(b, 18, 16, false); }
      else { linie(b, 17 + k, 20, 18, 18, haut.base); krug(b, 18, 17, true); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
