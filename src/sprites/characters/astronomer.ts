import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const MESSING = ramp("#c8a040");

export const astronomer = defineSprite({
  id: "astronomer", category: "characters",
  title: { de: "Astronomin", en: "Astronomer" },
  description: {
    de: "Eine Sternkundige im langen Mantel, die ein Messingfernrohr unter dem Arm trägt oder es ans Auge hebt und den Himmel absucht: Statur, Kopfbedeckung, Brille, Bart, Sterne auf dem Mantel, dazu Haut-, Haar-, Mantel-, Hut- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A stargazer in a long coat who carries a brass spyglass under the arm or raises it to the eye and searches the sky: build, headwear, spectacles, beard, stars on the coat, plus skin, hair, coat, hat and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["hat", "cap", "none"], default: "hat", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { hat: { de: "Krempenhut", en: "Brimmed hat" }, cap: { de: "Gelehrtenkappe", en: "Scholar's cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Hut mit breiter Krempe gegen den Nachttau, eine weiche Gelehrtenkappe, oder keine Kopfbedeckung; Hut und Kappe haben die Hutfarbe.", en: "A hat with a wide brim against the night dew, a soft scholar's cap, or no headwear; hat and cap take the hat colour." } },
    spectacles: { type: "boolean", default: true, label: { de: "Brille", en: "Spectacles" },
      describe: { de: "Eine runde Brille mit Messingrand vor den Augen.", en: "Round spectacles with brass rims before the eyes." } },
    beard: { type: "choice", options: ["none", "short", "long"], default: "none", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, short: { de: "kurz", en: "short" }, long: { de: "lang", en: "long" } },
      describe: { de: "Kein Bart, ein kurzer Bart am Kinn oder ein langer Bart bis auf die Brust, in der Haarfarbe.", en: "No beard, a short beard on the chin, or a long beard down to the chest, in the hair colour." } },
    stars: { type: "boolean", default: false, label: { de: "Sterne", en: "Stars" },
      describe: { de: "Kleine gestickte Sterne in Messinggelb auf dem Mantel, wie bei einer Hofastronomin.", en: "Small embroidered stars in brass yellow on the coat, as worn by a court astronomer." } },
    skin: { type: "color", default: "#e0b08a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a34", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart: braun, schwarz, blond oder grau.", en: "Colour of hair and beard: brown, black, blond or grey." } },
    coat: { type: "color", default: "#34406e", label: { de: "Mantel", en: "Coat" },
      describe: { de: "Farbe des langen Mantels, oft Nachtblau, Violett oder Braun; Gürtel und Knopfleiste sind dunklere Töne davon.", en: "Colour of the long coat, often night blue, violet or brown; belt and button strip are darker shades of it." } },
    hatColour: { type: "color", default: "#4a3a52", label: { de: "Hutfarbe", en: "Hat colour" },
      describe: { de: "Farbe von Hut oder Kappe: Filz in Schwarz, Braun oder Violett.", en: "Colour of the hat or cap: felt in black, brown or violet." } },
    trousers: { type: "color", default: "#4a4038", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose unter dem Mantel; die Stiefel sind ein dunklerer Ton davon.", en: "Colour of the trousers under the coat; the boots are a darker shade of it." } },
  },
  presets: {
    astronomer: { label: { de: "Astronomin", en: "Astronomer" }, values: { headwear: "hat" } },
    "court-astronomer": { label: { de: "Hofastronom", en: "Court astronomer" }, values: { headwear: "cap", beard: "long", stars: true, build: "stout", hairColour: "#d8d4cc", coat: "#3a2a5a", hatColour: "#2a2030" } },
    student: { label: { de: "Student", en: "Student" }, values: { headwear: "none", spectacles: false, beard: "short", hairColour: "#2a2220", coat: "#6a4a30", trousers: "#3a3a44" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "observe", frames: 4, fps: 3, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), mantel = ramp(p.coat), hut = ramp(p.hatColour), hose = ramp(p.trousers);
    const STIEFEL = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // The spyglass: eyepiece at x, y, tube towards the angle (degrees, y down), two pixels thick, the objective widened
    const fernrohr = (b: Pixels, x: number, y: number, grad: number, lang: number) => {
      const dx = Math.cos(grad * Math.PI / 180), dy = Math.sin(grad * Math.PI / 180), flach = Math.abs(dx) >= Math.abs(dy);
      for (let i = 0; i <= lang; i++) {
        const px = Math.round(x + dx * i), py = Math.round(y + dy * i);
        const c = i === 0 || i === lang - 2 ? MESSING.dark : MESSING.base;
        b.set(px, py, c);
        b.set(px + (flach ? 0 : 1), py + (flach ? 1 : 0), MESSING.dark);
        if (i >= lang - 1) b.set(px - (flach ? 0 : 1), py - (flach ? 1 : 0), MESSING.light);
      }
    };
    // A sleeve from the shoulder to the hand, two pixels wide
    const aermel = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 2, 2, mantel.base);
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9)
    const kopf = (b: Pixels, x: number, w: number, y: number) => {
      if (p.headwear === "hat") {
        b.part(x + 1, 3 + y, w - 2, 4, hut, true); b.rect(x + 1, 6 + y, w - 2, 1, hut.dark); b.rect(x - 2, 7 + y, w + 4, 1, hut.dark);
      } else if (p.headwear === "cap") {
        b.part(x, 3 + y, w, 4, hut, true); b.rect(x, 7 + y, w, 1, hut.dark);
      } else b.part(x, 5 + y, w, 3, haar, true);
    };
    const bart = (b: Pixels, pts: [number, number, number, number][]) => { for (const [x, y, w, h] of pts) b.rect(x, y, w, h, haar.base); };
    const brille = (b: Pixels, x: number, y: number) => { b.rect(x - 1, y - 1, 3, 3, MESSING.dark); b.set(x, y, AUGE); };
    const sterne = (b: Pixels, pts: [number, number][]) => { if (p.stars) for (const [x, y] of pts) b.set(x, y, MESSING.light); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", schauen = animation === "observe";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 3, r); b.part(x, 28, 4, 3, STIEFEL); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      // The long coat with its belt
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, mantel);
      b.rect(9 - k, 21 + hub, 6 + 2 * k, 1, mantel.dark);
      sterne(b, [[10, 24 + hub], [13 + k, 18 + hub], [12, 23 + hub]]);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.rect(9, 8 + hub, 2, 5, haar.base);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      if (p.spectacles) { b.set(16, 11 + hub, MESSING.light); b.set(14, 11 + hub, MESSING.dark); b.rect(11, 11 + hub, 3, 1, MESSING.dark); }
      if (p.beard !== "none") bart(b, p.beard === "long" ? [[13, 13 + hub, 4, 3], [14, 16 + hub, 3, 3], [15, 19 + hub, 1, 1]] : [[14, 13 + hub, 3, 2]]);
      kopf(b, 9, 9, hub);
      if (!schauen) {
        // Carried under the near arm, the objective forward
        fernrohr(b, 7, 19 + hub, 0, 9);
        b.part(11, 16 + hub, 2, 4, mantel); b.part(12, 19 + hub, 2, 2, haut);
        return b;
      }
      // Raised to the eye, searching the sky from low to high and back
      const grad = [-20, -30, -40, -30][f];
      fernrohr(b, 16, 11, grad, 6);
      const hx = Math.round(16 + Math.cos(grad * Math.PI / 180) * 3), hy = Math.round(11 + Math.sin(grad * Math.PI / 180) * 3) + 2;
      aermel(b, 11, 16, hx - 1, hy + 1);
      b.part(hx - 1, hy, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", schauen = animation === "observe";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 26 + links, 4, 2, hose); b.part(12, 26 + rechts, 4, 2, hose);
      b.part(8, 28 + links, 4, 3, STIEFEL); b.part(12, 28 + rechts, 4, 3, STIEFEL);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, mantel);
      b.rect(7 - k, 21 + hub, 10 + 2 * k, 1, mantel.dark);
      if (!hinten) { b.rect(12, 17 + hub, 1, 9, mantel.dark); sterne(b, [[9, 24 + hub], [15, 18 + hub], [14, 23 + hub], [8, 18 + hub]]); }
      else sterne(b, [[10, 19 + hub], [14, 24 + hub]]);
      b.part(7, 6 + hub, 10, 10, haut, true);
      b.rect(7, 8 + hub, 1, 5, haar.base); b.rect(16, 8 + hub, 1, 5, haar.base);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.spectacles) { brille(b, 9, 11 + hub); brille(b, 14, 11 + hub); b.rect(11, 11 + hub, 2, 1, MESSING.dark); }
        if (p.beard !== "none") bart(b, p.beard === "long" ? [[9, 14 + hub, 6, 3], [10, 17 + hub, 4, 3], [11, 20 + hub, 2, 1]] : [[9, 14 + hub, 6, 2]]);
      } else b.rect(7, 7 + hub, 10, 8, haar.base);
      kopf(b, 7, 10, hub);
      // The arm without the spyglass hangs on the left as seen from the front
      const ax = hinten ? 17 + k : 5 - k, fx = hinten ? 5 - k : 17 + k;
      b.part(ax, 16 + hub, 2, 5, mantel); b.part(ax, 21 + hub, 2, 2, haut);
      if (!schauen) {
        b.part(fx, 16 + hub, 2, 5, mantel); b.part(fx, 21 + hub, 2, 2, haut);
        fernrohr(b, fx, 23 + hub, 90, 4);
        return b;
      }
      // Raised to the eye and pointed at the sky; from behind it shows beside the head
      const grad = (hinten ? [-95, -100, -105, -100] : [-85, -80, -75, -80])[f];
      const ex = hinten ? 6 : 14, ey = hinten ? 11 : 12;
      fernrohr(b, ex, ey, grad, 6);
      aermel(b, fx, 16, hinten ? 5 : 16, 13);
      b.part(hinten ? 5 : 16, 12, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
