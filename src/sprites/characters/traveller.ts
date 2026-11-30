import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HEMD = hex("#e8e0d0");

export const traveller = defineSprite({
  id: "traveller", category: "characters",
  title: { de: "Reisender", en: "Traveller" },
  description: {
    de: "Ein Reisender im langen Mantel, der mit Koffer oder Reisetasche am Bahnsteig steht, geht und zum Abschied winkt: Statur, Hut, Gepäck, Schal, dazu Haut-, Haar-, Mantel-, Hut-, Gepäck-, Schal- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A traveller in a long coat who stands on the platform with a suitcase or a carpet bag, walks and waves goodbye: build, hat, luggage, scarf, plus skin, hair, coat, hat, luggage, scarf and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "choice", options: ["none", "bowler", "cloche"], default: "bowler", label: { de: "Hut", en: "Hat" },
      labels: { none: { de: "keiner", en: "none" }, bowler: { de: "Melone", en: "Bowler" }, cloche: { de: "Glockenhut", en: "Cloche" } },
      describe: { de: "Ohne Hut sind die Haare zu sehen; die Melone hat eine runde Krone und eine schmale Krempe rundum, der Glockenhut sitzt tief über dem Kopf und lässt kurze Haare an den Seiten frei.", en: "Without a hat the hair shows; the bowler has a round crown and a narrow brim all round, the cloche sits low over the head and leaves short hair free at the sides." } },
    luggage: { type: "choice", options: ["suitcase", "carpetbag", "none"], default: "suitcase", label: { de: "Gepäck", en: "Luggage" },
      labels: { suitcase: { de: "Koffer", en: "Suitcase" }, carpetbag: { de: "Reisetasche", en: "Carpet bag" }, none: { de: "keines", en: "none" } },
      describe: { de: "Was in einer Hand hängt: ein kantiger Koffer mit Griff und Riemen, eine runde Reisetasche mit Bügel und Streifen, oder nichts. Beim Winken von der Seite steht das Gepäck vor den Füßen.", en: "What hangs from one hand: a square suitcase with a handle and a strap, a round carpet bag with a frame and stripes, or nothing. When waving seen from the side, the luggage stands in front of the feet." } },
    scarf: { type: "boolean", default: false, label: { de: "Schal", en: "Scarf" },
      describe: { de: "Ein Schal um den Hals, dessen Ende über den Mantel hängt.", en: "A scarf round the neck whose end hangs down over the coat." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Haarfarbe, braun, schwarz, blond oder grau.", en: "Hair colour, brown, black, blond or grey." } },
    coat: { type: "color", default: "#6a5a48", label: { de: "Mantel", en: "Coat" },
      describe: { de: "Farbe von Mantel und Ärmeln, etwa Kamelbraun, Grau oder Dunkelblau.", en: "Colour of the coat and sleeves, such as camel, grey or navy." } },
    hatColour: { type: "color", default: "#2a2a2e", label: { de: "Hutfarbe", en: "Hat colour" },
      describe: { de: "Farbe des Huts: eine Melone meist schwarz oder braun, ein Glockenhut auch rot oder grün.", en: "Colour of the hat: a bowler usually black or brown, a cloche also red or green." } },
    luggageColour: { type: "color", default: "#8a5230", label: { de: "Gepäckfarbe", en: "Luggage colour" },
      describe: { de: "Farbe von Koffer oder Reisetasche, etwa braunes Leder oder ein gemusterter Teppichstoff.", en: "Colour of the suitcase or carpet bag, such as brown leather or a patterned carpet cloth." } },
    scarfColour: { type: "color", default: "#a83a32", label: { de: "Schalfarbe", en: "Scarf colour" },
      describe: { de: "Farbe des Schals.", en: "Colour of the scarf." } },
    trousers: { type: "color", default: "#2e2c30", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen; die Schuhe sind dunkler.", en: "Colour of the trousers and shoes; the shoes are darker." } },
  },
  presets: {
    commuter: { label: { de: "Pendler", en: "Commuter" }, values: { hat: "bowler", luggage: "suitcase", coat: "#4a4c52" } },
    holidaymaker: { label: { de: "Urlauberin", en: "Holidaymaker" }, values: { hat: "cloche", luggage: "carpetbag", scarf: true, hatColour: "#3a6a5a", hairColour: "#a8743a" } },
    "well-wisher": { label: { de: "Zum Abschied", en: "Well-wisher" }, values: { hat: "none", luggage: "none", scarf: true, build: "stout", coat: "#2e3a52", scarfColour: "#c8a03a" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "wave", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), mantel = ramp(p.coat), hose = ramp(p.trousers);
    const hut = ramp(p.hatColour), gep = ramp(p.luggageColour), schal = ramp(p.scarfColour);
    const AUGE = hose.deep;
    const SCHUHE: Ramp = { deep: hose.deep, dark: hose.deep, base: hose.dark, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, last = p.luggage !== "none";
    // The luggage with its top left corner at x, y: a suitcase 6 × 5 with a handle and a strap, or a round carpet bag 6 × 5 with a frame and stripes
    const gepaeck = (b: Pixels, x: number, y: number) => {
      if (p.luggage === "suitcase") { b.rect(x + 2, y, 2, 1, gep.deep); b.part(x, y + 1, 6, 5, gep); b.rect(x, y + 3, 6, 1, gep.dark); }
      else if (p.luggage === "carpetbag") {
        b.rect(x + 1, y, 4, 1, gep.deep); b.part(x, y + 1, 6, 5, gep, true);
        b.set(x + 2, y + 2, gep.dark); b.set(x + 2, y + 4, gep.dark); b.set(x + 4, y + 3, gep.dark);
      }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", winken = animation === "wave";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : winken ? 0 : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen && !last ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The long coat reaches over the knees
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, mantel);
      b.set(14 + k, 18 + hub, mantel.dark); b.set(14 + k, 21 + hub, mantel.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (p.hat === "bowler") {
        b.part(10, 3 + hub, 7, 5, hut, true); b.rect(8, 7 + hub, 11, 1, hut.dark);
        b.rect(9, 8 + hub, 2, 3, haar.base);
      } else if (p.hat === "cloche") {
        b.part(8, 5 + hub, 10, 4, hut, true); b.rect(8, 8 + hub, 10, 1, hut.dark);
        b.rect(9, 9 + hub, 2, 4, haar.base);
      } else {
        b.rect(9, 8 + hub, 2, 3, haar.base);
        b.rect(9, 6 + hub, 9, 2, haar.base);
      }
      if (p.scarf) { b.rect(10, 15 + hub, 6, 2, schal.base); b.rect(9, 16 + hub, 2, 5, schal.base); }
      const stufe = winken ? [1, 2, 3, 2][f] : 0;
      if (stufe) {
        // The luggage stands in front of the feet; the arm rises forward and the hand waves
        gepaeck(b, 16, 25);
        b.part(11, 16, 2, 2, mantel); b.rect(12, 15, 7, 2, mantel.dark);
        const hx = stufe === 3 ? 20 : 19;
        if (stufe === 1) { b.part(19, 12, 2, 4, mantel); b.part(19, 10, 2, 2, haut); }
        else { b.part(hx, 10, 2, 5, mantel); b.part(hx, 8, 2, 2, haut); }
      } else {
        b.part(11 + schwung, 16 + hub, 2, 5, mantel); b.part(11 + schwung, 21 + hub, 2, 2, haut);
        if (last) gepaeck(b, 9, 22 + hub);
      }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", winken = animation === "wave", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : winken ? 0 : f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const arm = (x: number, vor: number) => { b.part(x, 16 + hub + vor, 2, 5, mantel); b.part(x, 21 + hub + vor, 2, 2, haut); };
      b.part(8, 26 + links, 4, 3, hose); b.part(12, 26 + rechts, 4, 3, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, mantel);
      if (!hinten) {
        // A light shirt in the collar, one row of buttons, the coat parting below them
        if (!p.scarf) { b.rect(11, 16 + hub, 2, 1, HEMD); b.set(11, 17 + hub, HEMD); }
        for (const y of [19, 22]) b.set(12, y + hub, mantel.dark);
        b.rect(11, 24 + hub, 2, 2, mantel.dark);
      } else b.rect(11, 22 + hub, 2, 4, mantel.dark);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.hat === "bowler") {
          b.part(8, 3 + hub, 8, 5, hut, true); b.rect(6, 7 + hub, 12, 1, hut.dark);
          b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
        } else if (p.hat === "cloche") {
          b.part(7, 5 + hub, 10, 4, hut, true); b.rect(7, 8 + hub, 10, 1, hut.dark);
          b.rect(7, 9 + hub, 1, 4, haar.base); b.rect(16, 9 + hub, 1, 4, haar.base);
        } else b.rect(7, 6 + hub, 10, 2, haar.base);
        if (p.scarf) { b.rect(8, 15 + hub, 8, 2, schal.base); b.rect(13, 17 + hub, 2, 5, schal.base); }
      } else {
        if (p.hat === "bowler") { b.rect(7, 8 + hub, 10, 6, haar.base); b.part(8, 3 + hub, 8, 5, hut, true); b.rect(6, 7 + hub, 12, 1, hut.dark); }
        else if (p.hat === "cloche") { b.rect(7, 9 + hub, 10, 5, haar.base); b.part(7, 5 + hub, 10, 4, hut, true); b.rect(7, 8 + hub, 10, 1, hut.dark); }
        else { b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base); }
        if (p.scarf) b.rect(8, 15 + hub, 8, 2, schal.base);
      }
      // The hand on the left of the image (seen from the front) carries the luggage, the other one waves
      const tx = hinten ? 17 + k : 5 - k, ax = hinten ? 5 - k : 17 + k;
      arm(tx, last ? 0 : gehen && f === (hinten ? 0 : 2) ? 1 : 0);
      if (last) gepaeck(b, hinten ? 15 + 2 * k : 3 - 2 * k, 22 + hub);
      const stufe = winken ? [1, 2, 3, 2][f] : 0;
      if (stufe) {
        // Halfway the forearm points up and out, then the arm goes straight up beside the head and the hand waves out
        const aus = hinten ? -1 : 1, x1 = hinten ? ax - 1 : ax + 1;
        if (stufe === 1) { b.part(ax, 14, 2, 3, mantel); b.part(x1, 11, 2, 3, mantel); b.part(x1, 9, 2, 2, haut); }
        else { const hx = x1 + (stufe === 3 ? aus : 0); b.part(ax, 15, 2, 2, mantel); b.part(hx, 10, 2, 5, mantel); b.part(hx, 8, 2, 2, haut); }
      } else arm(ax, gehen && f === (hinten ? 2 : 0) ? 1 : 0);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
