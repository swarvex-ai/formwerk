import { hex, Pixels, type Ramp, ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), STAHL = hex("#b8c0cc");

export const figureSkater = defineSprite({
  id: "figure-skater", category: "characters",
  title: { de: "Eiskunstläuferin", en: "Figure skater" },
  description: {
    de: "Eine Eiskunstläuferin oder ein Eiskunstläufer auf Schlittschuhen. Beim Laufen stößt die Figur sich abwechselnd mit einem Fuß ab und gleitet auf dem anderen; bei der Kür dreht sie von vorn und hinten eine Pirouette auf einem Bein, die Arme ausgebreitet und das freie Bein angewinkelt, und gleitet von der Seite in einer Standwaage, das freie Bein nach hinten gestreckt: Statur, Frisur, Kleid oder Anzug, dazu Haut-, Haar-, Kostüm- und Stiefelfarbe. 24 × 32 Pixel pro Bild, die Kufen auf der untersten Zeile.",
    en: "A figure skater on ice skates. Skating, they push off with one foot and glide on the other; in the programme they spin on one leg seen from the front and back, arms spread and the free leg bent, and glide in a spiral seen from the side, the free leg stretched out behind: build, hair style, dress or suit, plus skin, hair, costume and boot colours. 24 × 32 pixels per frame, the blades on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter.", en: "Slim or stout: a stout body is two pixels wider." } },
    hair: { type: "choice", options: ["bun", "ponytail", "short"], default: "bun", label: { de: "Frisur", en: "Hair style" },
      labels: { bun: { de: "Dutt", en: "bun" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Ein Dutt oben am Hinterkopf, ein Pferdeschwanz, der bis zwischen die Schultern fällt, oder kurze Haare.", en: "A bun high at the back of the head, a ponytail that falls to between the shoulders, or short hair." } },
    outfit: { type: "choice", options: ["dress", "suit"], default: "dress", label: { de: "Kostüm", en: "Costume" },
      labels: { dress: { de: "Kleid", en: "dress" }, suit: { de: "Anzug", en: "suit" } },
      describe: { de: "Ein Kleid mit kurzen Ärmeln und kurzem, ausgestelltem Rock über hautfarbener Strumpfhose oder ein Anzug mit langen Ärmeln und langer Hose eine Stufe dunkler.", en: "A dress with short sleeves and a short flared skirt over skin-coloured tights, or a suit with long sleeves and trousers one shade darker." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Armen und Beinen, von hell bis dunkel.", en: "Skin colour of face, neck, arms and legs, from light to dark." } },
    hairColour: { type: "color", default: "#3a2820", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #3a2820 dunkelbraun, #1e1a18 schwarz, #d0a860 blond, #a04a2a rot.", en: "Colour of the hair: #3a2820 dark brown, #1e1a18 black, #d0a860 blond, #a04a2a red." } },
    costume: { type: "color", default: "#7a3aa0", label: { de: "Kostüm", en: "Costume" },
      describe: { de: "Farbe von Kleid oder Anzug: #7a3aa0 violett, #c83a5a rot, #2a7ab0 eisblau, #2a2a30 schwarz.", en: "Colour of the dress or suit: #7a3aa0 violet, #c83a5a red, #2a7ab0 ice blue, #2a2a30 black." } },
    boots: { type: "color", default: "#f0ece4", label: { de: "Stiefel", en: "Boots" },
      describe: { de: "Farbe der Schlittschuhstiefel über den Stahlkufen: #f0ece4 weiß, #2a2a30 schwarz, #d8b890 hautfarben.", en: "Colour of the skate boots above the steel blades: #f0ece4 white, #2a2a30 black, #d8b890 tan." } },
  },
  presets: {
    "gala": { label: { de: "Schaulaufen", en: "Gala" }, values: { hair: "bun", outfit: "dress", costume: "#c83a5a", hairColour: "#d0a860" } },
    "free-skate": { label: { de: "Kür im Anzug", en: "Free skate in a suit" }, values: { hair: "short", outfit: "suit", skin: "#8a5a3a", hairColour: "#1e1a18", costume: "#2a2a30", boots: "#2a2a30" } },
    "training": { label: { de: "Training", en: "Practice" }, values: { build: "stout", hair: "ponytail", outfit: "suit", hairColour: "#a04a2a", costume: "#2a7ab0" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), kost = ramp(p.costume), stiefel = ramp(p.boots);
    // Trousers one shade darker than the jacket, from the same ramp
    const hose: Ramp = { ...kost, base: kost.dark, light: kost.base, dark: kost.deep };
    // The ponytail in one tone, so it costs no extra colours
    const schopf: Ramp = { ...haar, dark: haar.base, light: haar.base };
    const k = p.build === "stout" ? 1 : 0, kleid = p.outfit === "dress";
    // A limb two pixels thick through the given points; `stoff` pixels from its start in cloth, the rest in `rest`
    const glied = (b: Pixels, pts: [number, number][], stoff: number, tuch: RGBA, rest: RGBA) => {
      let i = 0;
      for (let s = 0; s < pts.length - 1; s++) {
        const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
        for (let j = 0; j <= n; j++, i++) b.rect(Math.round(x0 + (x1 - x0) * j / n), Math.round(y0 + (y1 - y0) * j / n), 2, 2, i < stoff ? tuch : rest);
      }
    };
    // A leg from the hip to the ankle: tights in skin under the dress, trousers with the suit
    const bein = (b: Pixels, pts: [number, number][], dunkel = false) => {
      const c = kleid ? (dunkel ? haut.dark : haut.base) : (dunkel ? hose.dark : hose.base);
      glied(b, pts, 99, c, c);
    };
    // An arm from the shoulder to the hand: a short sleeve on the dress, the whole arm on the suit, then the hand
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number) => { glied(b, [[sx, sy], [hx, hy]], kleid ? 2 : 99, kost.base, haut.base); b.rect(hx, hy, 2, 2, haut.base); };
    // A skate from the side, toe to the right (or the left with `zurueck`): shaft, foot, sole edge, the steel blade one row below with the toe pick, in a darker shade on the far leg; (x, y) is the top left of the shaft
    const kufe = (b: Pixels, x: number, y: number, zurueck = false, fern = false) => {
      const st = fern ? stiefel.dark : stiefel.base, sohle = fern ? stiefel.deep : stiefel.dark;
      const X = (u: number, w = 1) => (zurueck ? x + 5 - u - w + 1 : x + u);
      b.rect(X(0, 3), y, 3, 2, st);
      b.rect(X(0, 5), y + 2, 5, 1, st);
      b.rect(X(0, 5), y + 3, 5, 1, sohle);
      b.rect(X(0, 6), y + 4, 6, 1, STAHL);
      b.set(X(5), y + 3, STAHL);
    };
    // A skate seen toe-on: the boot three pixels wide, the sole edge, the blade one pixel under its middle
    const kufeVorn = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 3, 3, stiefel.base);
      b.rect(x, y + 3, 3, 1, stiefel.dark);
      b.set(x + 1, y + 4, STAHL);
    };

    // The head from the side, facing right; `kx` leans it forward, `y0` is the top of the head
    const kopfSeite = (b: Pixels, kx: number, y0: number) => {
      if (p.hair === "ponytail") b.part(7 + kx, y0 + 2, 2, 7, schopf);
      b.part(9 + kx, y0, 9, 8, haut, true);
      b.set(17 + kx, y0 + 4, haut.base);
      b.set(15 + kx, y0 + 3, AUGE);
      b.set(11 + kx, y0 + 4, haut.dark);
      b.set(16 + kx, y0 + 5, haut.dark);
      b.part(9 + kx, y0 + 1, 1, 3, haar);
      b.rect(10 + kx, y0 - 2, 7, 1, haar.base); b.rect(9 + kx, y0 - 1, 9, 2, haar.base);
      if (p.hair === "bun") b.part(8 + kx, y0 - 3, 4, 3, haar, true);
    };
    // The body from the side: torso, skirt or trouser seat
    const rumpfSeite = (b: Pixels, rx: number, hub: number) => {
      b.part(9 - k + rx, 13 + hub, 6 + 2 * k, 6, kost);
      if (kleid) b.part(8 - k + rx, 19 + hub, 8 + 2 * k, 2, kost);
      else b.part(9 - k + rx, 19 + hub, 6 + 2 * k, 2, hose);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = arbeit ? [2, 1, 0, 0][f] : gehen ? [1, 0, 0, 1][f] : animation === "spin" ? 0 : f, huefte = 20 + hub;
      const lehne = arbeit && f >= 2 ? 2 : gehen ? 1 : 0;
      if (animation === "spin") {
        // The spin from the side: on the near leg, the free knee forward with its skate against the shin
        bein(b, [[10, huefte], [15, 22], [12, 23]], true); kufe(b, 11, 20, true, true);
        bein(b, [[12, huefte], [12, 24]]); kufe(b, 10, 26);
      } else if (arbeit && f >= 1) {
        // The spiral: the gliding leg straight under the body, the free leg rising behind until it is level with the hip
        const fuss = ([[0, 0], [5, 23], [4, 21], [3, 20]] as const)[f];
        bein(b, [[10, huefte], [fuss[0] + 1, fuss[1]]], true); kufe(b, fuss[0] - 2, fuss[1] - 3, true, true);
        bein(b, [[12, huefte], [13, 24]]); kufe(b, 12, 26);
      } else if (arbeit) {
        // Gathering speed: knees bent, both blades on the ice
        bein(b, [[10, huefte], [8, 24]], true); kufe(b, 7, 26, false, true);
        bein(b, [[12, huefte], [14, 23], [13, 24]]); kufe(b, 12, 26);
      } else if (gehen) {
        // Stroking: the front skate glides, the back one pushes off, lifts behind and comes forward again
        const fuss = ([[4, 26], [3, 22], [7, 24], [8, 26]] as const)[f];
        bein(b, [[10, huefte], [fuss[0] + 2, fuss[1] - 2]], true); kufe(b, fuss[0], fuss[1], false, true);
        bein(b, [[12, huefte], [13, 24]]); kufe(b, 12, 26);
      } else {
        // Standing, heels together and toes apart
        bein(b, [[10, huefte], [9, 24]], true); kufe(b, 7, 26, false, true);
        bein(b, [[12, huefte], [12, 24]]); kufe(b, 11, 26);
      }
      rumpfSeite(b, lehne, hub);
      kopfSeite(b, lehne, 5 + hub);
      const sx = 11 + lehne, sy = 14 + hub;
      // Arms: low while standing, swinging while stroking, one forward and one back in the spiral
      if (animation === "spin") arm(b, sx, sy, 14, 14);
      else if (arbeit && f >= 2) { arm(b, sx, sy, 20, [15, 16][f - 2]); arm(b, sx - 2, sy, [4, 3][f - 2], [10, 9][f - 2]); }
      else if (arbeit) arm(b, sx, sy, [16, 18][f], [17, 14][f] + hub);
      else if (gehen) arm(b, sx, sy, [16, 15, 12, 9][f], [16, 17, 19, 17][f] + hub);
      else arm(b, sx, sy, 12, 19 + hub);
      return b;
    };

    // The figure from the front or the back; in the spin `pirouette` adds the side frames from `seitlich`
    const frontal = (animation: string, hinten: boolean, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      // From behind everything sits mirrored: the pushing foot is on the viewer's right
      const X = (x: number, w = 1) => (hinten ? W - x - w : x);
      const R = (x: number, y: number, w: number, h: number, c: RGBA) => b.rect(X(x, w), y, w, h, c);
      const P = (x: number, y: number, w: number, h: number, r: Ramp, rund = false) => b.part(X(x, w), y, w, h, r, rund);
      const Bein = (pts: [number, number][], dunkel = false) => bein(b, pts.map(([x, y]) => [X(x, 2), y] as [number, number]), dunkel);
      const Kufe = (x: number, y: number) => kufeVorn(b, X(x, 3), y);
      const A = (sx: number, sy: number, hx: number, hy: number) => arm(b, X(sx, 2), sy, X(hx, 2), hy);
      const hub = arbeit ? 0 : gehen ? [1, 0, 0, 0][f] : f, huefte = 20 + hub;
      if (arbeit) {
        // The spin: on the right leg, the free leg bent with its skate at the knee
        Bein([[13, huefte], [13, 25]]); Kufe(12, 26);
        Bein([[9, huefte], [7, 22], [10, 23]], true); Kufe(10, 21);
      } else if (gehen && f !== 2) {
        // The pushing skate out to the side, on the ice or lifted; the gliding skate under the body
        const fy = f === 0 ? 26 : 24;
        Bein([[9, huefte], [5, fy - 1]], true); Kufe(4, fy);
        Bein([[13, huefte], [12, 25]]); Kufe(11, 26);
      } else {
        Bein([[9, huefte], [9, 25]], true); Kufe(8, 26);
        Bein([[13, huefte], [13, 25]]); Kufe(12, 26);
      }
      P(7 - k, 13 + hub, 10 + 2 * k, 6, kost);
      if (kleid) { P(6 - k, 19 + hub, 12 + 2 * k, 2, kost); if (!hinten) R(11, 13 + hub, 2, 1, haut.base); }
      else { P(7 - k, 19 + hub, 10 + 2 * k, 2, hose); if (!hinten) R(11, 13 + hub, 2, 2, kost.light); }
      P(7, 5 + hub, 10, 8, haut, true);
      if (!hinten) {
        R(9, 8 + hub, 1, 1, AUGE); R(14, 8 + hub, 1, 1, AUGE);
        R(11, 10 + hub, 2, 1, haut.dark);
        R(8, 3 + hub, 8, 1, haar.base); R(7, 4 + hub, 10, 2, haar.base); R(7, 6 + hub, 1, 2, haar.base); R(16, 6 + hub, 1, 2, haar.base);
      } else {
        // The back of the head is hair down to the neck, the ponytail down the back
        R(8, 3 + hub, 8, 1, haar.base); R(7, 4 + hub, 10, 8, haar.base);
        if (p.hair === "ponytail") P(11, 11 + hub, 2, 6, schopf);
      }
      if (p.hair === "bun") P(10, 1 + hub, 4, 3, haar, true);
      // Arms: spread wide in the spin, swinging while stroking, low while standing
      const ly = 14 + hub;
      if (arbeit) { A(5 - k, ly, 1, ly - 1); A(17 + k, ly, 21, ly - 1); }
      else if (gehen) { A(5 - k, ly, [2, 3, 4, 3][f], 17 + hub); A(17 + k, ly, [20, 19, 19, 20][f], [16, 17, 18, 17][f] + hub); }
      else { A(5 - k, ly, 4 - k, 19 + hub); A(17 + k, ly, 18 + k, 19 + hub); }
      return b;
    };

    // The spin seen from the front turns through the side and the back; seen from behind it starts at the back
    const pirouette = (d: Direction, f: number) => {
      const schritt = (f + (d === "up" ? 2 : 0)) % 4;
      if (schritt === 0) return frontal("work", false, f);
      if (schritt === 2) return frontal("work", true, f);
      const b = seitlich("spin", f);
      return schritt === 1 ? b : b.mirrored();
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      if (animation === "work") return pirouette(d, f);
      return frontal(animation, d === "up", f);
    };
  },
});
