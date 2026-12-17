import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#a8743c"), SCHAUM = hex("#f4ecd8");

export const brewer = defineSprite({
  id: "brewer", category: "characters",
  title: { de: "Brauer", en: "Brewer" },
  description: {
    de: "Eine Brauerin oder ein Brauer mit hochgekrempelten Ärmeln, einer Latzschürze, einer Hüftschürze oder ohne Schürze, mit Schiebermütze, Kopftuch oder ohne Kopfbedeckung und mit oder ohne Bart. Bei der Arbeit steht die Figur neben einem Holzbottich und rührt mit einem langen Paddel die Maische um, dann stellt sie das Paddel ab und probiert das Bier aus einem Glas. Statur, Schürze, Kopfbedeckung, Bart, dazu Haut-, Haar-, Hemd-, Schürzen-, Hosen-, Mützen- und Bierfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A brewer with rolled-up sleeves, a bib apron, a waist apron or none, a flat cap, a bandana or bare head, with or without a beard. At work they stand beside a wooden tub and stir the mash with a long paddle, then stand the paddle in the tub and taste the beer from a glass. Build, apron, headwear, beard, plus skin, hair, shirt, apron, trouser, cap and beer colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    apron: { type: "choice", options: ["bib", "waist", "none"], default: "bib", label: { de: "Schürze", en: "Apron" },
      labels: { bib: { de: "Latzschürze", en: "bib apron" }, waist: { de: "Hüftschürze", en: "waist apron" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Latzschürze von der Brust bis zu den Knien, eine Hüftschürze vom Gürtel bis zu den Knien oder keine Schürze; von hinten nur die Bänder.", en: "A bib apron from the chest to the knees, a waist apron from the belt to the knees, or no apron; from behind only its ties." } },
    hat: { type: "choice", options: ["cap", "bandana", "none"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { cap: { de: "Schiebermütze", en: "flat cap" }, bandana: { de: "Kopftuch", en: "bandana" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine flache Schiebermütze mit Schirm nach vorn, ein Kopftuch mit Knoten am Hinterkopf oder bloßes Haar.", en: "A flat cap with its peak to the front, a bandana knotted at the back of the head, or bare hair." } },
    beard: { type: "choice", options: ["none", "short", "full"], default: "full", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, short: { de: "kurz", en: "short" }, full: { de: "Vollbart", en: "full beard" } },
      describe: { de: "Ein glattes Kinn, ein kurzer Bart ums Kinn oder ein dichter Vollbart bis über den Kragen, in der Haarfarbe.", en: "A smooth chin, a short beard round the chin or a bushy full beard down over the collar, in the hair colour." } },
    skin: { type: "color", default: "#e0a888", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Unterarmen, von hell bis dunkel.", en: "Skin colour of face and forearms, from light to dark." } },
    hairColour: { type: "color", default: "#8a4a24", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haar und Bart: #8a4a24 Rotbraun, #2a2224 Schwarz, #c8a060 Blond, #a8a49c Grau.", en: "Colour of hair and beard: #8a4a24 auburn, #2a2224 black, #c8a060 blond, #a8a49c grey." } },
    shirt: { type: "color", default: "#e0dcd0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds mit hochgekrempelten Ärmeln: #e0dcd0 Leinenweiß, #4a6a8a Blau, #6a4a3a Braun.", en: "Colour of the shirt with rolled-up sleeves: #e0dcd0 linen white, #4a6a8a blue, #6a4a3a brown." } },
    apronColour: { type: "color", default: "#6a4a30", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der Schürze: #6a4a30 Leder, #3a4a6a blaues Leinen, #2e2e34 Schwarz.", en: "Colour of the apron: #6a4a30 leather, #3a4a6a blue linen, #2e2e34 black." } },
    trousers: { type: "color", default: "#4a4a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Stiefel sind dunkler: #4a4a40 Grau, #3a4458 Jeansblau, #5a4a3a Braun.", en: "Colour of the trousers, the boots are darker: #4a4a40 grey, #3a4458 denim blue, #5a4a3a brown." } },
    capColour: { type: "color", default: "#5a5a50", label: { de: "Mützenfarbe", en: "Cap colour" },
      describe: { de: "Farbe der Schiebermütze oder des Kopftuchs: #5a5a50 Tweedgrau, #8a2a2a Rot, #2a3a5a Dunkelblau.", en: "Colour of the flat cap or the bandana: #5a5a50 tweed grey, #8a2a2a red, #2a3a5a dark blue." } },
    beer: { type: "color", default: "#d89a2a", label: { de: "Bier", en: "Beer" },
      describe: { de: "Farbe des Biers im Glas: #d89a2a helles Lager, #a85a24 Rotbier, #3a2218 Stout.", en: "Colour of the beer in the glass: #d89a2a pale lager, #a85a24 red ale, #3a2218 stout." } },
  },
  presets: {
    "craft-brewer": { label: { de: "Kleinbrauerin", en: "Craft brewer" }, values: { build: "slim", apron: "waist", hat: "bandana", beard: "none", shirt: "#4a6a8a", apronColour: "#2e2e34", capColour: "#8a2a2a", hairColour: "#2a2224", beer: "#a85a24" } },
    "monk-brewer": { label: { de: "Klosterbrauer", en: "Monk brewer" }, values: { hat: "none", beard: "short", shirt: "#6a4a3a", apronColour: "#e0dcd0", hairColour: "#a8a49c", beer: "#3a2218" } },
    "brewmaster": { label: { de: "Braumeister", en: "Brewmaster" }, values: { hat: "none", beard: "full", hairColour: "#2a2224", skin: "#8a5a3e", apronColour: "#3a4a6a", trousers: "#3a4458" } },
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
    const schuerze = ramp(p.apronColour), muetze = ramp(p.capColour), bier = hex(p.beer);
    const hose = { ...h0, light: h0.base }, stiefel: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0;
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm: the rolled-up sleeve, the bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 4, hemd); b.rect(x, y + 3, 2, 1, hemd.dark); b.part(x, y + 4, 2, 5, haut); };
    // The paddle: a shaft from the grip at x0, y0 to the blade at x1, y1, the blade 2 wide and 3 tall
    const paddel = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => {
      linie(b, x0, y0, x1, y1, HOLZ.base);
      b.rect(x1, y1, 2, 3, HOLZ.dark);
    };
    // The glass of beer with its foam, x, y the top left
    const glas = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 3, 1, SCHAUM);
      b.rect(x, y + 1, 3, 3, bier);
      b.set(x, y + 1, SCHAUM);
    };
    // The tub, 6 wide from x, its rim at row 23: mash inside, staves with two iron hoops
    const bottich = (b: Pixels, x: number) => {
      b.rect(x, 23, 6, 8, HOLZ.base); b.rect(x + 1, 24, 1, 7, HOLZ.dark); b.rect(x + 4, 24, 1, 7, HOLZ.dark);
      b.rect(x + 1, 23, 4, 1, SCHAUM);
      b.rect(x, 25, 6, 1, AUGE); b.rect(x, 29, 6, 1, AUGE);
    };
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.beard !== "none" && !hinten) {
        const voll = p.beard === "full";
        if (seite) { b.rect(12, 12 + y, 6, voll ? 4 : 3, haar.base); b.rect(12, 10 + y, 1, 2, haar.base); b.rect(15, 12 + y, 2, 1, haut.dark); if (voll) b.rect(14, 16 + y, 3, 1, haar.dark); }
        else {
          b.rect(x + 1, 13 + y, w - 2, voll ? 3 : 2, haar.base); b.rect(x + 4, 13 + y, 2, 1, haut.dark);
          b.rect(x, 10 + y, 1, 4, haar.base); b.rect(x + w - 1, 10 + y, 1, 4, haar.base);
          if (voll) b.rect(x + 2, 16 + y, w - 4, 1, haar.dark);
        }
      }
      if (hinten) b.rect(x, 7 + y, w, 6, haar.base);
      else if (seite) b.part(x, 8 + y, 2, 3, haar);
      if (p.hat === "cap") {
        // A flat cap: a low crown and the peak to the front
        b.part(x, 4 + y, w, 3, { ...muetze, light: muetze.base }, true);
        if (seite) b.rect(x + w - 2, 7 + y, 3, 1, muetze.dark);
        else if (!hinten) b.rect(x + 1, 7 + y, w - 2, 1, muetze.dark);
        return;
      }
      if (p.hat === "bandana") {
        b.part(x, 4 + y, w, 3, { ...muetze, light: muetze.base }, true);
        b.rect(x, 7 + y, w, 1, muetze.dark);
        // The knot at the back of the head with its two ends
        if (seite) { b.rect(x - 1, 6 + y, 2, 2, muetze.base); b.set(x - 2, 8 + y, muetze.dark); }
        if (hinten) { b.rect(x + Math.floor(w / 2) - 1, 7 + y, 2, 2, muetze.base); b.set(x + Math.floor(w / 2) - 1, 9 + y, muetze.dark); b.set(x + Math.floor(w / 2), 10 + y, muetze.dark); }
        return;
      }
      b.part(x, 4 + y, w, 3, haar, true); b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
    };
    // The torso and the apron; from behind only the ties of the apron
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.apron === "none") return;
      if (hinten) { b.rect(x, 21 + y, w, 1, schuerze.dark); b.rect(x + Math.floor(w / 2) - 1, 22 + y, 1, 2, schuerze.dark); return; }
      const oben = p.apron === "bib" ? 17 : 21;
      if (vorn) {
        b.part(x + 1, oben + y, w - 2, 28 - oben, schuerze);
        if (p.apron === "bib") { b.set(x + 2, 16 + y, schuerze.dark); b.set(x + w - 3, 16 + y, schuerze.dark); }
        b.rect(x, 21 + y, w, 1, schuerze.dark);
      } else {
        b.part(x + w - 2, oben + y, 3, 28 - oben, schuerze);
        b.rect(x, 21 + y, w, 1, schuerze.dark);
      }
    };

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 3, r); b.part(x, 28, 4, 3, stiefel); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 6 + 2 * k, hub, false, false);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (!arbeit) { kopf(b, 9, 9, hub, true, false); arm(b, 11, 16 + hub); return b; }
      kopf(b, 9, 9, 0, true, false);
      if (f < 2) {
        // Stirring: both hands on the shaft, the blade sweeps forward and back in the tub
        paddel(b, 21 - f, 11, 18 + 2 * f, 24);
        bottich(b, 17);
        b.part(11, 16, 2, 4, hemd); linie(b, 12, 20, 19, 18, haut.base); linie(b, 12, 21, 19, 21, haut.base);
        return b;
      }
      // Tasting: the paddle stands in the tub, the glass comes up to the mouth
      paddel(b, 20, 12, 20, 24);
      bottich(b, 17);
      b.part(11, 16, 2, 4, hemd);
      if (f === 2) { linie(b, 12, 20, 16, 20, haut.base); glas(b, 16, 17); }
      else { linie(b, 12, 19, 16, 16, haut.base); glas(b, 17, 12); }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 2, hose); b.part(x, 28 + y, 4, 3, stiefel); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !hinten, hinten);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      kopf(b, 7, 10, hub, false, hinten);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      // Sleeves at the sides, the forearms bend in to the paddle or the glass
      b.part(5 - k, 16, 2, 4, hemd); b.part(17 + k, 16, 2, 4, hemd);
      // The tub stands beside the feet: on the right from the front, on the left from behind
      if (hinten) {
        if (f < 2) { paddel(b, 2 + 2 * f, 11, 4 - 2 * f, 24); linie(b, 6 - k, 20, 4 - f, 19, haut.base); linie(b, 17 + k, 20, 15, 22, haut.base); }
        else { paddel(b, 3, 12, 3, 24); linie(b, 6 - k, 20, 8, 22, haut.base); linie(b, 17 + k, 20, 15, f === 2 ? 19 : 15, haut.base); }
        bottich(b, 1);
        return b;
      }
      if (f < 2) {
        paddel(b, 18 + 2 * f, 10, 20 - 2 * f, 24);
        bottich(b, 17);
        linie(b, 17 + k, 20, 19, 21, haut.base); linie(b, 6 - k, 20, 18 + f, 17, haut.base);
        return b;
      }
      paddel(b, 19, 12, 19, 24);
      bottich(b, 17);
      linie(b, 17 + k, 20, 18 + k, 23, haut.base);
      if (f === 2) { linie(b, 6 - k, 20, 9, 21, haut.base); glas(b, 9, 18); }
      else { linie(b, 6 - k, 20, 9, 16, haut.base); glas(b, 10, 12); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
