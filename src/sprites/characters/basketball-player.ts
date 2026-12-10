import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), WEISS = hex("#f4f2ea"), NAHT = hex("#2a1c16");
const LEDER = ramp("#d8692a");
// Digits three pixels wide and five tall for the jersey number, row by row
const ZAHLEN = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001",
  "111100111001111", "111100111101111", "111001010010010", "111101111101111", "111101111001111"];

export const basketballPlayer = defineSprite({
  id: "basketball-player", category: "characters",
  title: { de: "Basketballspielerin", en: "Basketball player" },
  description: {
    de: "Eine Basketballspielerin oder ein Basketballspieler im ärmellosen Trikot mit Rückennummer, weiter kurzer Hose und Turnschuhen. Beim Gehen prellt die Figur den orangen Ball neben sich auf den Boden, beim Wurf geht sie in die Knie, springt mit dem Ball über dem Kopf ab, lässt ihn aus der gestreckten Hand los und landet mit erhobenem Wurfarm: Statur, Frisur, Stirnband, Socken, Nummer, dazu Haut-, Haar-, Trikot-, Besatz- und Schuhfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A basketball player in a sleeveless jersey with a number, baggy shorts and sneakers. Walking, they dribble the orange ball beside them on the floor; shooting, they bend the knees, jump with the ball above the head, release it from the stretched hand and land with the shooting arm still raised: build, hair style, headband, socks, number, plus skin, hair, jersey, trim and shoe colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Schultern sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the shoulders sit further out." } },
    hair: { type: "choice", options: ["short", "afro", "bun"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, afro: { de: "Afro", en: "afro" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare, ein runder Afro, der über den Kopf hinaus steht, oder ein Dutt oben auf dem Kopf.", en: "Short hair, a round afro that stands out around the head, or a bun on top of the head." } },
    headband: { type: "boolean", default: false, label: { de: "Stirnband", en: "Headband" },
      describe: { de: "Ein Stirnband in der Besatzfarbe quer über der Stirn.", en: "A headband in the trim colour across the forehead." } },
    socks: { type: "choice", options: ["low", "high"], default: "low", label: { de: "Socken", en: "Socks" },
      labels: { low: { de: "kurz", en: "low" }, high: { de: "hoch", en: "high" } },
      describe: { de: "Kurze weiße Socken über den Schuhen, unter der Hose sind die Knie frei, oder hohe weiße Socken bis unter die Hose.", en: "Low white socks above the shoes with the knees bare below the shorts, or high white socks up to the shorts." } },
    number: { type: "integer", min: 0, max: 9, default: 7, label: { de: "Nummer", en: "Number" },
      describe: { de: "Die Ziffer in der Besatzfarbe vorn auf der Brust und hinten auf dem Rücken: 0 bis 9.", en: "The digit in the trim colour on the chest and on the back: 0 to 9." } },
    skin: { type: "color", default: "#a8704a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen und Beinen, von hell bis dunkel: #e0b090 hell, #a8704a mittel, #6a442c dunkel.", en: "Skin colour of face, arms and legs, from light to dark: #e0b090 light, #a8704a medium, #6a442c dark." } },
    hairColour: { type: "color", default: "#1e1a18", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #1e1a18 schwarz, #4a3428 braun, #c8a060 blond, #a04a2a rot.", en: "Colour of the hair: #1e1a18 black, #4a3428 brown, #c8a060 blond, #a04a2a red." } },
    jersey: { type: "color", default: "#c8282a", label: { de: "Trikot", en: "Jersey" },
      describe: { de: "Farbe von Trikot und Hose in den Farben der Mannschaft: #c8282a rot, #2a5bb0 blau, #f0ece4 weiß, #6a2a8a lila.", en: "Colour of jersey and shorts in the team colour: #c8282a red, #2a5bb0 blue, #f0ece4 white, #6a2a8a purple." } },
    trim: { type: "color", default: "#f0ece4", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Nummer, Rändern an Hals und Armen, Hosenstreifen und Stirnband: #f0ece4 weiß, #e8b51c gelb, #1d1f22 schwarz.", en: "Colour of the number, the edges at neck and arms, the stripe on the shorts and the headband: #f0ece4 white, #e8b51c yellow, #1d1f22 black." } },
    shoes: { type: "color", default: "#2a2a30", label: { de: "Schuhe", en: "Shoes" },
      describe: { de: "Farbe der hohen Basketballschuhe mit weißer Sohle: #2a2a30 schwarz, #f0ece4 weiß, #d8402a rot.", en: "Colour of the high basketball sneakers with a white sole: #2a2a30 black, #f0ece4 white, #d8402a red." } },
  },
  presets: {
    "home-team": { label: { de: "Heimmannschaft", en: "Home team" }, values: { number: 3, jersey: "#f0ece4", trim: "#c8282a", shoes: "#f0ece4" } },
    "away-team": { label: { de: "Gastmannschaft", en: "Away team" }, values: { hair: "bun", skin: "#e0b090", hairColour: "#c8a060", jersey: "#2a5bb0", trim: "#f0ece4", number: 4 } },
    streetball: { label: { de: "Streetball", en: "Streetball" }, values: { build: "stout", hair: "afro", headband: true, socks: "high", skin: "#6a442c", jersey: "#1d1f22", trim: "#e8b51c", number: 1, shoes: "#d8402a" } },
    "school-team": { label: { de: "Schulmannschaft", en: "School team" }, values: { headband: true, skin: "#e0b090", hairColour: "#a04a2a", jersey: "#6a2a8a", trim: "#e8b51c", number: 9, shoes: "#f0ece4" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), trikot = ramp(p.jersey), besatz = ramp(p.trim), schuhe = ramp(p.shoes);
    const k = p.build === "stout" ? 1 : 0, hoch = p.socks === "high";
    // A high sneaker with a white sole
    const schuh = (b: Pixels, x: number, y: number) => { b.part(x, y, 4, 2, schuhe); b.rect(x, y + 1, 4, 1, WEISS); };
    // A leg from the hip to the shoe: baggy shorts over the top four pixels, then the knee and a white sock
    const bein = (b: Pixels, x: number, y: number, r: Ramp) => {
      b.part(x, y, 3, 6, haut);
      b.part(x, y, 3, 4, r);
      b.rect(x, y + (hoch ? 4 : 5), 3, hoch ? 2 : 1, WEISS);
    };
    // A bare arm two pixels thick from the shoulder to the hand
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number) => {
      const n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1);
      for (let i = 0; i < n; i++) b.rect(Math.round(sx + (hx - sx) * i / n), Math.round(sy + (hy - sy) * i / n), 2, 2, haut.base);
    };
    const hand = (b: Pixels, x: number, y: number) => b.part(x, y, 2, 2, haut);
    // The ball five pixels across with a seam cross; squashed on the floor it is six across and four tall
    const ball = (b: Pixels, x: number, y: number, platt = false) => {
      if (platt) { b.part(x, y + 1, 6, 4, LEDER, true); b.rect(x + 3, y + 1, 1, 4, NAHT); b.rect(x + 1, y + 3, 4, 1, NAHT); return; }
      b.part(x, y, 5, 5, LEDER, true); b.rect(x + 2, y + 1, 1, 3, NAHT); b.rect(x + 1, y + 2, 3, 1, NAHT);
    };
    const ziffer = (b: Pixels, x: number, y: number) => {
      const z = ZAHLEN[p.number];
      for (let i = 0; i < 15; i++) if (z[i] === "1") b.set(x + (i % 3), y + Math.floor(i / 3), besatz.base);
    };
    // The head facing right, with the hair, a bun or an afro and the headband
    const kopfSeite = (b: Pixels, hub: number) => {
      if (p.hair === "afro") b.part(7, 4 + hub, 11, 9, haar, true);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      if (p.hair === "afro") b.rect(9, 6 + hub, 8, 2, haar.base);
      else { b.rect(10, 5 + hub, 7, 1, haar.base); b.rect(9, 6 + hub, 9, 2, haar.base); }
      if (p.hair === "bun") b.part(10, Math.max(1, 2 + hub), 4, 3, haar, true);
      if (p.headband) b.rect(9, 8 + hub, 9, 1, besatz.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      // Shooting: knees bent, then two frames in the air, then landed
      const sprung = arbeit && (f === 1 || f === 2) ? -2 : 0;
      const hub = (arbeit && f === 0 ? 1 : gehen ? (f % 2 === 1 ? -1 : 1) : animation === "idle" && f === 1 ? 1 : 0) + sprung;
      const schritt = gehen ? [2, 0, -2, 0][f] : arbeit && f === 0 ? 2 : 0;
      const hinten = { ...trikot, base: trikot.dark, light: trikot.base };
      bein(b, 10 - schritt, 23 + sprung, hinten); schuh(b, 10 - schritt, 29 + sprung);
      bein(b, 11 + schritt, 23 + sprung, trikot); schuh(b, 11 + schritt, 29 + sprung);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 7, trikot);
      b.rect(13, 16 + hub, 2, 1, besatz.base);
      b.part(8 - k, 22 + hub, 8 + 2 * k, 3, trikot);
      b.rect(12, 22 + hub, 1, 3, besatz.base);
      kopfSeite(b, hub);
      if (gehen) {
        // Dribbling: the hand pats the ball down, it hits the floor and comes back up
        const yb = [23, 26, 26, 26][f], hy = [21, 22, 20, 22][f];
        arm(b, 11, 16 + hub, 14, hy); hand(b, 15, hy);
        if (f === 2) ball(b, 16, 26, true); else ball(b, 16, yb - (f === 3 ? 2 : 0));
        return b;
      }
      if (arbeit && f === 0) { arm(b, 11, 16 + hub, 14, 19 + hub); ball(b, 15, 15 + hub); hand(b, 14, 17 + hub); return b; }
      // In the air the shooting arm goes up before the face with the elbow forward: the ball above the forehead, then
      // pushed off the raised hand; landed, the arm still up with the wrist bent
      if (arbeit && f === 1) { arm(b, 12, 16 + hub, 18, 11 + hub); arm(b, 18, 11 + hub, 18, 7); hand(b, 18, 6); ball(b, 17, 2); return b; }
      if (arbeit && f === 2) { arm(b, 12, 16 + hub, 18, 10 + hub); arm(b, 18, 10 + hub, 19, 6); ball(b, 18, 1); hand(b, 19, 5); return b; }
      if (arbeit) { arm(b, 12, 16, 18, 13); arm(b, 18, 13, 19, 9); hand(b, 20, 8); return b; }
      // Standing: the ball held before the belly in both hands
      arm(b, 11, 16 + hub, 14, 20 + hub); ball(b, 15, 18 + hub); hand(b, 14, 20 + hub);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      // From behind everything sits mirrored: the dribbling hand is on the viewer's right
      const X = (x: number, w = 1) => (hinten ? W - x - w : x);
      const R = (x: number, y: number, w: number, h: number, c: RGBA) => b.rect(X(x, w), y, w, h, c);
      const P = (x: number, y: number, w: number, h: number, r: Ramp, rund = false) => b.part(X(x, w), y, w, h, r, rund);
      const A = (sx: number, sy: number, hx: number, hy: number) => arm(b, X(sx, 2), sy, X(hx, 2), hy);
      const Hd = (x: number, y: number) => hand(b, X(x, 2), y);
      const Ball = (x: number, y: number, platt = false) => ball(b, X(x, platt ? 6 : 5), y, platt);
      const sprung = arbeit && (f === 1 || f === 2) ? -2 : 0;
      const hub = (arbeit && f === 0 ? 1 : gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0) + sprung;
      if (gehen) {
        const links = f === 0 ? -1 : 0, rechts = f === 2 ? -1 : 0;
        bein(b, X(8, 3), 23 + links, trikot); schuh(b, X(8, 4), 29 + links);
        bein(b, X(13, 3), 23 + rechts, trikot); schuh(b, X(12, 4), 29 + rechts);
      } else {
        const a = arbeit && f === 0 ? 6 : 7, c = arbeit && f === 0 ? 15 : 14;
        bein(b, X(a, 3), 23 + sprung, trikot); schuh(b, X(a, 4), 29 + sprung);
        bein(b, X(c, 3), 23 + sprung, trikot); schuh(b, X(c - 1, 4), 29 + sprung);
      }
      P(7 - k, 16 + hub, 10 + 2 * k, 7, trikot);
      P(6 - k, 22 + hub, 12 + 2 * k, 3, trikot);
      R(6 - k, 22 + hub, 1, 3, besatz.base); R(17 + k, 22 + hub, 1, 3, besatz.base);
      if (!hinten) { R(9, 16 + hub, 6, 1, besatz.base); R(10, 16 + hub, 4, 1, haut.dark); }
      else R(9, 16 + hub, 6, 1, besatz.base);
      R(7 - k, 16 + hub, 1, 1, besatz.base); R(16 + k, 16 + hub, 1, 1, besatz.base);
      ziffer(b, X(11, 3), 18 + hub);
      if (p.hair === "afro") P(5, 4 + hub, 14, 9, haar, true);
      P(7, 7 + hub, 10, 9, haut, true);
      if (!hinten) {
        R(9, 11 + hub, 1, 1, AUGE); R(14, 11 + hub, 1, 1, AUGE);
        R(11, 13 + hub, 2, 1, haut.dark);
        R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 2, haar.base);
        if (p.hair !== "short") { R(7, 8 + hub, 1, 2, haar.base); R(16, 8 + hub, 1, 2, haar.base); }
      } else {
        R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, p.hair === "short" ? 6 : 8, haar.base);
      }
      if (p.hair === "bun") P(10, Math.max(1, 2 + hub), 4, 3, haar, true);
      if (p.headband) R(7, 8 + hub, 10, 1, besatz.base);
      if (gehen) {
        // Dribbling beside the body on the viewer's left, the other arm swinging
        const hy = [21, 22, 20, 22][f];
        A(5 - k, 16 + hub, 4 - k, hy); Hd(3 - k, hy);
        if (f === 2) Ball(1, 26, true); else Ball(2 - k, f === 0 ? 23 : f === 1 ? 26 : 24);
        A(17 + k, 16 + hub, 18 + k, 21 + hub + (f === 0 ? 1 : f === 2 ? -1 : 0));
        return b;
      }
      if (arbeit && f === 0) {
        // Knees bent, the ball before the chest in both hands; from behind the body hides it
        A(5 - k, 16 + hub, 9, 20 + hub); A(17 + k, 16 + hub, 13, 20 + hub);
        if (!hinten) { Ball(10, 16 + hub); Hd(9, 19 + hub); Hd(13, 19 + hub); }
        return b;
      }
      if (arbeit && f === 1) {
        // In the air, the ball above the forehead on the shooting side
        A(5 - k, 16 + hub, 6, 7 + hub); A(17 + k, 16 + hub, 10, 9 + hub); Ball(6, 2); Hd(6, 6 + hub);
        return b;
      }
      if (arbeit && f === 2) {
        // The release: the shooting arm stretched up, the ball just above the hand
        A(5 - k, 16 + hub, 5, 5 + hub); Hd(5, 4 + hub); Ball(4, 1); A(17 + k, 16 + hub, 18 + k, 20 + hub);
        return b;
      }
      if (arbeit) {
        // Landed, the shooting arm still up with the wrist bent
        A(5 - k, 16, 5, 8); Hd(5, 7); A(17 + k, 16, 18 + k, 21);
        return b;
      }
      // Standing: the ball held against the hip on the viewer's left
      A(5 - k, 16 + hub, 4 - k, 20 + hub); Ball(2 - k, 19 + hub); Hd(4 - k, 21 + hub);
      A(17 + k, 16 + hub, 18 + k, 21 + hub);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
