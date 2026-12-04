import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2a30"), STAHL = hex("#98a4b0"), WEISS = hex("#f0eee6");

export const athlete = defineSprite({
  id: "athlete", category: "characters",
  title: { de: "Sportlerin", en: "Athlete" },
  description: {
    de: "Eine Sportlerin oder ein Sportler im Trägerhemd oder T-Shirt und kurzer Sporthose, mit Turnschuhen, einem Schweißband um die Stirn, wenn man will, und einer Kurzhantel oder einem Springseil in der Hand. Bei der Arbeit stemmt die Figur zwei Kurzhanteln über den Kopf oder springt Seil: Statur, Frisur, Oberteil, Schweißband, Übung, dazu Haut-, Haar-, Hemd-, Hosen- und Schuhfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An athlete in a tank top or T-shirt and sports shorts, with trainers, a sweatband round the forehead if you like, and a dumbbell or a skipping rope in the hand. At work they press two dumbbells overhead or skip with the rope: build, hair style, top, sweatband, exercise, plus skin, hair, top, shorts and shoe colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "ponytail"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" } },
      describe: { de: "Kurze Haare oder ein Pferdeschwanz: ein Haarbüschel von etwa 2 × 5 Pixeln, das hinten vom Kopf herabhängt.", en: "Short hair or a ponytail: a tuft of hair of about 2 × 5 pixels hanging down from the back of the head." } },
    top: { type: "choice", options: ["tank", "tee"], default: "tank", label: { de: "Oberteil", en: "Top" },
      labels: { tank: { de: "Trägerhemd", en: "tank top" }, tee: { de: "T-Shirt", en: "T-shirt" } },
      describe: { de: "Ein ärmelloses Trägerhemd mit nackten Armen, oder ein T-Shirt, dessen kurze Ärmel die Oberarme zwei Pixel weit bedecken.", en: "A sleeveless tank top with bare arms, or a T-shirt whose short sleeves cover the upper arms for two pixels." } },
    sweatband: { type: "boolean", default: true, label: { de: "Schweißband", en: "Sweatband" },
      describe: { de: "Ein weißes Schweißband, eine Zeile breit, quer über die Stirn und um den Kopf.", en: "A white sweatband, one row wide, across the forehead and round the head." } },
    exercise: { type: "choice", options: ["lift", "skip"], default: "lift", label: { de: "Übung", en: "Exercise" },
      labels: { lift: { de: "Hanteln", en: "dumbbells" }, skip: { de: "Seilspringen", en: "skipping" } },
      describe: { de: "Was die Figur übt: Kurzhanteln (sie trägt eine in der Hand und stemmt bei der Arbeit zwei über den Kopf) oder Seilspringen (sie trägt das zusammengelegte Seil und springt bei der Arbeit, das Seil schwingt über den Kopf und unter den Füßen durch).", en: "What the figure trains: dumbbells (they carry one in the hand and at work press two overhead) or skipping (they carry the folded rope and at work jump while the rope swings over the head and under the feet)." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen und Beinen, von hell bis dunkel.", en: "Skin colour of face, arms and legs, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder rot.", en: "Colour of the hair: brown, black, blond or red." } },
    topColour: { type: "color", default: "#d84a3a", label: { de: "Hemdfarbe", en: "Top colour" },
      describe: { de: "Farbe von Trägerhemd oder T-Shirt: Rot, Blau, Grau oder Weiß wie im Verein.", en: "Colour of the tank top or T-shirt: red, blue, grey or white as in a club." } },
    shorts: { type: "color", default: "#2a3a68", label: { de: "Sporthose", en: "Shorts" },
      describe: { de: "Farbe der kurzen Sporthose; der Saum ist ein dunkler Ton davon.", en: "Colour of the sports shorts; the hem is a dark shade of it." } },
    shoes: { type: "color", default: "#3a8ad8", label: { de: "Schuhe", en: "Shoes" },
      describe: { de: "Farbe der Turnschuhe über der weißen Sohle; das Springseil hat dieselbe Farbe, seine Griffe sind dunkel.", en: "Colour of the trainers above the white sole; the skipping rope has the same colour, its handles are dark." } },
  },
  presets: {
    weightlifter: { label: { de: "Gewichtheber", en: "Weightlifter" }, values: { build: "stout", exercise: "lift", sweatband: false, topColour: "#4a5868", shorts: "#22242a", shoes: "#c83a2a" } },
    boxer: { label: { de: "Boxer", en: "Boxer" }, values: { exercise: "skip", skin: "#8a5a3a", hairColour: "#1e1a18", topColour: "#ecebe4", shorts: "#c8302a", shoes: "#c8302a" } },
    "fitness-trainer": { label: { de: "Fitnesstrainerin", en: "Fitness trainer" }, values: { hair: "ponytail", top: "tee", exercise: "skip", hairColour: "#c89a50", topColour: "#3aa8a0", shorts: "#3a3a48", shoes: "#e0e0d8" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.topColour), hose = ramp(p.shorts), schuh = ramp(p.shoes);
    const k = p.build === "stout" ? 1 : 0, zopf = p.hair === "ponytail", tee = p.top === "tee", seil = p.exercise === "skip";
    const SEIL = schuh.base;
    const hinterHaut: Ramp = { ...haut, light: haut.base, base: haut.dark, dark: haut.deep };
    // A line one pixel wide through the points (the rope)
    const linie = (b: Pixels, pts: number[][], c: typeof AUGE) => {
      for (let j = 1; j < pts.length; j++) {
        const [x0, y0] = pts[j - 1], [x1, y1] = pts[j], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
        for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
      }
    };
    // A line two pixels wide from x0, y0 to x1, y1 (a raised arm)
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) {
        const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
        b.set(x, y, haut.base); b.set(x + 1, y, haut.dark);
      }
    };
    // A dumbbell seen along its bar: two dark plates, the grey bar between them, centred on column x, row y
    const hantel = (b: Pixels, x: number, y: number) => {
      b.rect(x - 2, y - 1, 1, 3, AUGE); b.rect(x + 2, y - 1, 1, 3, AUGE); b.rect(x - 1, y, 3, 1, STAHL);
    };
    // A dumbbell seen end on: a round dark plate with the bar end in the middle
    const scheibe = (b: Pixels, x: number, y: number) => { b.rect(x - 1, y - 1, 3, 3, AUGE); b.set(x, y, STAHL); };
    // The folded rope hanging from a hand: two handles side by side, the rope a loop below
    const seilBund = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 2, 2, AUGE); b.rect(x, y + 2, 2, 4, SEIL);
    };
    // The trainers: a shoe in the shoe colour on a white sole
    const fuss = (b: Pixels, x: number, y: number, w: number) => { b.part(x, y, w, 2, schuh); b.rect(x, y + 1, w, 1, WEISS); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const sprung = arbeit && seil ? [0, -1, -2, -1][f] : 0;
      const hub = (gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0) + sprung;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      // Skipping, the rope behind the back in the last frame
      if (arbeit && seil && f === 3) linie(b, [[13, 20 + hub], [7, 16], [6, 9], [8, 5]], SEIL);
      if (zopf) b.part(7, 8 + hub, 2, 5, haar);
      const bein = (x: number, r: Ramp) => { b.part(x + 1, 25 + sprung, 2, 4, r); fuss(b, x + 1, 29 + sprung, 4); };
      bein(10 - schritt, hinterHaut);
      bein(11 + schritt, haut);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 5, hemd);
      b.part(9 - k, 21 + hub, 6 + 2 * k, 4, hose);
      b.rect(9 - k, 24 + hub, 6 + 2 * k, 1, hose.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      b.rect(9, 6 + hub, 9, 2, haar.base);
      if (p.sweatband) b.rect(9, 8 + hub, 9, 1, WEISS);
      if (arbeit && !seil) {
        // Pressing: the dumbbell at the shoulder, halfway up, overhead, halfway down
        const [hx, hy] = ([[15, 14], [15, 8], [14, 3], [15, 8]] as const)[f];
        arm(b, 12, 16, hx - 1, hy + 1);
        scheibe(b, hx, hy);
        b.part(hx - 1, hy + 1, 2, 2, haut);
        if (tee) b.rect(12, 16, 2, 2, hemd.base);
        return b;
      }
      if (arbeit) {
        // Skipping: the hands at the hips turn the rope over the head, in front, under the feet and behind the back
        const g = 20 + hub;
        if (f === 0) linie(b, [[14, g], [19, 12], [17, 4], [12, 2], [7, 4], [6, 10], [9, 16]], SEIL);
        if (f === 1) linie(b, [[14, g], [18, 23], [19, 27], [17, 29]], SEIL);
        if (f === 2) linie(b, [[14, g], [17, 26], [17, 30], [7, 30], [7, 27]], SEIL);
        b.part(12, 16 + hub, 2, 3, tee ? hemd : haut); b.part(13, 19 + hub, 2, 2, haut);
        b.rect(15, 19 + hub, 1, 2, AUGE);
        return b;
      }
      b.part(12 + schwung, 16 + hub, 2, 5, haut);
      if (tee) b.part(12 + schwung, 16 + hub, 2, 2, hemd);
      if (seil) seilBund(b, 12 + schwung, 22 + hub);
      else { b.rect(10 + schwung, 22 + hub, 1, 3, AUGE); b.rect(15 + schwung, 22 + hub, 1, 3, AUGE); b.rect(11 + schwung, 23 + hub, 4, 1, STAHL); }
      b.part(12 + schwung, 21 + hub, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const sprung = arbeit && seil ? [0, -1, -2, -1][f] : 0;
      const hub = (gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0) + sprung;
      const links = (gehen && f === 0 ? -1 : 0) + sprung, rechts = (gehen && f === 2 ? -1 : 0) + sprung;
      const lx = 5 - k, rx = 17 + k;
      // Skipping, the rope behind the figure in the last frame
      if (arbeit && seil && f === 3) linie(b, [[lx, 20 + hub], [3, 13], [3, 9], [20, 9], [20, 13], [rx + 1, 20 + hub]], SEIL);
      b.part(8, 25 + links, 3, 4, haut); b.part(13, 25 + rechts, 3, 4, haut);
      fuss(b, 7, 29 + links, 4); fuss(b, 13, 29 + rechts, 4);
      // Top and shorts; a tank top shows the shoulders, the shorts a seam between the legs
      b.part(7 - k, 16 + hub, 10 + 2 * k, 5, hemd);
      if (!tee) { b.rect(7 - k, 16 + hub, 1, 1, haut.base); b.rect(16 + k, 16 + hub, 1, 1, haut.base); }
      if (!hinten) b.rect(11, 16 + hub, 2, 1, haut.base);
      b.part(7 - k, 21 + hub, 10 + 2 * k, 4, hose);
      b.rect(12, 23 + hub, 1, 2, hose.dark);
      if (zopf && hinten) b.part(11, 13 + hub, 2, 5, haar);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base);
      } else {
        b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base);
        if (zopf) b.part(11, 12 + hub, 2, 5, haar);
      }
      if (p.sweatband) b.rect(7, 8 + hub, 10, 1, WEISS);
      const aermel = (x: number, y: number) => { if (tee) b.part(x, y, 2, 2, hemd); };
      if (arbeit && !seil) {
        // Pressing two dumbbells: at the shoulders, halfway up, overhead, halfway down
        const y = [13, 8, 3, 8][f], aus = [1, 1, 0, 1][f];
        arm(b, lx, 16, lx - aus, y + 1); arm(b, rx, 16, rx + aus, y + 1);
        aermel(lx, 16); aermel(rx, 16);
        hantel(b, lx - aus + 1, y); hantel(b, rx + aus, y);
        b.part(lx - aus, y + 1, 2, 2, haut); b.part(rx + aus, y + 1, 2, 2, haut);
        return b;
      }
      if (arbeit) {
        // Skipping: the hands at the hips, the rope overhead, in front of the shins, under the feet, then behind
        const g = 20 + hub;
        if (f === 0) linie(b, [[lx, g], [3, 13], [3, 4], [5, 2], [18, 2], [20, 4], [20, 13], [rx + 1, g]], SEIL);
        if (f === 1) linie(b, [[lx, g], [6, 26], [17, 26], [rx + 1, g]], SEIL);
        if (f === 2) linie(b, [[lx, g], [5, 29], [6, 30], [17, 30], [18, 29], [rx + 1, g]], SEIL);
        for (const x of [lx, rx]) { b.part(x, 16 + hub, 2, 4, haut); aermel(x, 16 + hub); b.part(x, 20 + hub, 2, 2, haut); }
        b.rect(lx, 22 + hub, 2, 1, AUGE); b.rect(rx, 22 + hub, 2, 1, AUGE);
        return b;
      }
      // The dumbbell or the folded rope in the hand on the right of the image (from behind on the left)
      const tx = hinten ? lx : rx, fx = hinten ? rx : lx, vor = gehen && f === 0 ? 1 : 0;
      b.part(tx, 16 + hub + vor, 2, 5, haut); aermel(tx, 16 + hub + vor);
      if (seil) seilBund(b, tx, 22 + hub + vor); else scheibe(b, tx + 1, 24 + hub + vor);
      b.part(tx, 21 + hub + vor, 2, 2, haut);
      const vf = gehen && f === 2 ? 1 : 0;
      b.part(fx, 16 + hub + vf, 2, 5, haut); aermel(fx, 16 + hub + vf); b.part(fx, 21 + hub + vf, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
