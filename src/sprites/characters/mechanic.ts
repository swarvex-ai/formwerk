import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = hex("#c8ccd0"), STAHL_D = hex("#7c848c"), OEL = hex("#2a2622"), LAPPEN = hex("#b8302a");

export const mechanic = defineSprite({
  id: "mechanic", category: "characters",
  title: { de: "Mechaniker", en: "Mechanic" },
  description: {
    de: "Eine Mechanikerin oder ein Mechaniker im Overall oder in einer Latzhose über dem Hemd, mit Schirmmütze, Wollmütze oder ohne, einem Schraubenschlüssel in der Hand und einem Ölfleck auf der Wange; bei der Arbeit zieht der Schlüssel eine Schraube fest: Statur, Arbeitskleidung, Kopfbedeckung, Bart, Ölfleck, Putzlappen, dazu Haut-, Haar-, Overall-, Hemd- und Mützenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A mechanic in a boiler suit or in dungarees over a shirt, with a peaked cap, a beanie or bare-headed, a wrench in hand and an oil smudge on the cheek; at work the wrench tightens a bolt: build, workwear, headwear, beard, oil smudge, rag, plus skin, hair, overall, shirt and cap colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    wear: { type: "choice", options: ["suit", "dungarees"], default: "suit", label: { de: "Arbeitskleidung", en: "Workwear" },
      labels: { suit: { de: "Overall", en: "boiler suit" }, dungarees: { de: "Latzhose", en: "dungarees" } },
      describe: { de: "Ein Overall aus einem Stück mit Reißverschluss, Kragen und Brusttasche, oder eine Latzhose mit Trägern über einem Hemd, dessen Ärmel man sieht.", en: "A one-piece boiler suit with a zip, a collar and a breast pocket, or dungarees with straps over a shirt whose sleeves show." } },
    headwear: { type: "choice", options: ["cap", "beanie", "none"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { cap: { de: "Schirmmütze", en: "peaked cap" }, beanie: { de: "Wollmütze", en: "beanie" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Schirmmütze mit dem Schirm nach vorn, eine Wollmütze mit Umschlag oder keine, dann sieht man die Haare.", en: "A peaked cap with the peak to the front, a beanie with a turned-up rim, or none, then the hair shows." } },
    beard: { type: "choice", options: ["none", "moustache", "full"], default: "none", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, full: { de: "Vollbart", en: "full beard" } },
      describe: { de: "Glatt rasiert, ein breiter Schnurrbart über dem Mund oder ein kurzer Vollbart um Kinn und Wangen, in der Haarfarbe.", en: "Clean-shaven, a wide moustache above the mouth, or a short full beard round chin and cheeks, in the hair colour." } },
    smudge: { type: "boolean", default: true, label: { de: "Ölfleck", en: "Oil smudge" },
      describe: { de: "Ein dunkler Ölfleck auf der Wange und einer auf dem Knie.", en: "A dark oil smudge on the cheek and one on the knee." } },
    rag: { type: "boolean", default: true, label: { de: "Putzlappen", en: "Rag" },
      describe: { de: "Ein roter Putzlappen, der aus der Gesäßtasche hängt; von der Seite und von hinten zu sehen.", en: "A red rag hanging from the back pocket; seen from the side and from behind." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#2e2420", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart: braun, schwarz, blond oder grau.", en: "Colour of hair and beard: brown, black, blond or grey." } },
    overall: { type: "color", default: "#3a5a8a", label: { de: "Overall", en: "Overall" },
      describe: { de: "Farbe von Overall oder Latzhose: #3a5a8a blau, #5a5e62 grau, #b84a2a rostrot, #4a5a3a oliv; die Stiefel sind ein dunkler Ton davon.", en: "Colour of the boiler suit or dungarees: #3a5a8a blue, #5a5e62 grey, #b84a2a rust red, #4a5a3a olive; the boots are a dark shade of it." } },
    shirt: { type: "color", default: "#c8c0a8", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds unter der Latzhose: #c8c0a8 hell, #8a3a32 rot wie ein Flanellhemd, #3a3a3e dunkel; beim Overall nicht zu sehen.", en: "Colour of the shirt under the dungarees: #c8c0a8 light, #8a3a32 red like flannel, #3a3a3e dark; hidden under a boiler suit." } },
    capColour: { type: "color", default: "#a83a2a", label: { de: "Mützenfarbe", en: "Cap colour" },
      describe: { de: "Farbe der Schirm- oder Wollmütze: Rot, Blau, Schwarz oder die Farbe der Werkstatt.", en: "Colour of the cap or beanie: red, blue, black or the garage's colour." } },
  },
  presets: {
    "garage-hand": { label: { de: "Werkstatthelfer", en: "Garage hand" }, values: { wear: "suit" } },
    "old-hand": { label: { de: "Altgeselle", en: "Old hand" }, values: { build: "stout", wear: "dungarees", headwear: "none", beard: "full", hairColour: "#a8a49c", overall: "#5a5e62", shirt: "#8a3a32" } },
    "pit-crew": { label: { de: "Boxencrew", en: "Pit crew" }, values: { headwear: "beanie", rag: false, smudge: false, overall: "#b84a2a", capColour: "#2a2a30", hairColour: "#c89a50" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 8, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), anzug = ramp(p.overall), hemd = ramp(p.shirt), muetze = ramp(p.capColour);
    const STIEFEL = { ...anzug, dark: anzug.deep, base: anzug.deep, light: anzug.dark };
    const k = p.build === "stout" ? 1 : 0, latz = p.wear === "dungarees", aermel = latz ? hemd : anzug;
    // The wrench: handle from the hand at hx, hy towards the angle (degrees, y down), an open jaw at its end
    const schluessel = (b: Pixels, hx: number, hy: number, grad: number, lang: number) => {
      const dx = Math.cos(grad * Math.PI / 180), dy = Math.sin(grad * Math.PI / 180);
      for (let i = 1; i <= lang; i++) b.set(Math.round(hx + dx * i), Math.round(hy + dy * i), STAHL_D);
      for (let j = -1; j <= 1; j++) b.set(Math.round(hx + dx * (lang + 1) - dy * j), Math.round(hy + dy * (lang + 1) + dx * j), STAHL);
      for (const j of [-1, 1]) b.set(Math.round(hx + dx * (lang + 2) - dy * j), Math.round(hy + dy * (lang + 2) + dx * j), STAHL);
    };
    // Headwear on a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.headwear === "cap") {
        b.part(x, 3 + y, w - (seite ? 1 : 0), 4, muetze, true);
        if (seite) b.rect(x + w - 1, 6 + y, 3, 1, muetze.dark);
        else if (!hinten) { b.rect(x, 7 + y, w, 1, muetze.dark); b.rect(x + w / 2 - 1, 3 + y, 2, 1, muetze.light); }
        else b.rect(x + w / 2 - 1, 6 + y, 2, 1, muetze.light);
      } else if (p.headwear === "beanie") {
        b.part(x, 2 + y, w, 5, muetze, true);
        b.rect(x, 6 + y, w, 1, muetze.light);
      } else {
        b.part(x, 4 + y, w, 3, haar, true);
        b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      }
    };
    const bart = (b: Pixels, pts: [number, number, number, number][]) => { for (const [x, y, w, h] of pts) b.rect(x, y, w, h, haar.base); };
    // The torso from x, y, w wide down to the hips: a boiler suit with a zip, collar and breast pocket, or dungarees with straps over a shirt
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      if (!latz) {
        b.part(x, y, w, 10, anzug);
        if (vorn) { b.rect(mitte - 1, y, 2, 1, anzug.light); b.rect(mitte - 1, y + 1, 1, 8, anzug.dark); b.rect(mitte + 1, y + 2, 2, 2, anzug.dark); }
        b.rect(x, y + 7, w, 1, anzug.dark);
        return;
      }
      b.part(x, y, w, 10, hemd);
      b.part(x, y + (vorn ? 7 : 5), w, vorn ? 3 : 5, anzug);
      if (vorn) { b.part(mitte - 3, y + 2, 6, 7, anzug); b.rect(mitte - 1, y + 3, 2, 2, anzug.dark); }
      if (vorn || hinten) for (const sx of [x + 1, x + w - 2]) b.rect(sx, y, 1, vorn ? 3 : 5, anzug.base);
      else b.rect(x + Math.floor(w / 2), y, 1, 5, anzug.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, STIEFEL); };
      bein(10 - schritt, { ...anzug, base: anzug.dark, light: anzug.base });
      bein(11 + schritt, anzug);
      if (p.smudge) b.rect(12 + schritt, 26, 2, 1, OEL);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      if (p.rag) { b.rect(8 - k, 23 + hub, 2, 4, LAPPEN); b.set(8 - k, 27 + hub, LAPPEN); }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, OEL);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      if (p.smudge) b.rect(13, 13 + hub, 2, 1, OEL);
      if (p.beard === "moustache") bart(b, [[15, 13 + hub, 3, 1]]);
      if (p.beard === "full") { bart(b, [[13, 13 + hub, 2, 3], [15, 14 + hub, 3, 2]]); b.set(16, 14 + hub, haut.dark); }
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) {
        // The near arm hangs, the wrench hangs jaw down from the hand
        b.part(11, 16 + hub, 2, 6, aermel);
        schluessel(b, 12, 22 + hub, 90, 3);
        b.part(11, 22 + hub, 2, 2, haut);
        return b;
      }
      // Tightening a bolt before the belly: both arms forward, the wrench swings down from level and back
      const grad = [-20, 10, 40, 10][f];
      b.part(11, 16, 2, 3, aermel); b.part(13, 18, 3, 2, aermel);
      schluessel(b, 16, 19, grad, 2);
      b.part(15, 18, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k;
      b.part(8, 25 + links, 4, 3, anzug); b.part(12, 25 + rechts, 4, 3, anzug);
      b.part(8, 28 + links, 4, 3, STIEFEL); b.part(12, 28 + rechts, 4, 3, STIEFEL);
      if (p.smudge && !hinten) b.rect(9, 26 + links, 2, 1, OEL);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      if (p.rag && hinten) { b.rect(13, 23 + hub, 2, 4, LAPPEN); b.set(14, 27 + hub, LAPPEN); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, OEL); b.set(14, 11 + hub, OEL);
        if (p.smudge) b.rect(8, 13 + hub, 2, 1, OEL);
        if (p.beard === "moustache") bart(b, [[9, 13 + hub, 6, 1]]);
        if (p.beard === "full") { bart(b, [[7, 12 + hub, 1, 3], [16, 12 + hub, 1, 3], [8, 13 + hub, 8, 3]]); b.rect(10, 14 + hub, 4, 1, haut.dark); }
        if (p.headwear !== "none") for (const x of [7, 16]) b.rect(x, 8 + hub, 1, 3, haar.base);
      } else b.rect(7, 7 + hub, 10, p.headwear === "none" ? 6 : 3, haar.base);
      kopf(b, 7, 10, hub, false, hinten);
      // The free arm hangs at the side
      const fx = hinten ? 17 + k : 5 - k;
      b.part(fx, 16 + hub, 2, 5, aermel); b.part(fx, 21 + hub, 2, 2, haut);
      if (!arbeit) {
        b.part(tx, 16 + hub, 2, 5, aermel);
        schluessel(b, tx + (hinten ? 0 : 1), 22 + hub, 90, 3);
        b.part(tx, 21 + hub, 2, 2, haut);
        return b;
      }
      // Tightening a bolt before the belly: the hand pulls the wrench from pointing up-left over to the left and back
      if (!hinten) {
        const grad = [250, 225, 200, 225][f];
        b.part(tx - 1, 16, 2, 3, aermel); b.part(14, 18, tx - 14, 2, aermel);
        schluessel(b, 13, 20, grad, 2);
        b.part(12, 19, 2, 2, haut);
      } else {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 3, aermel); b.part(tx - e + 1, 19, 2, 2, aermel);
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
