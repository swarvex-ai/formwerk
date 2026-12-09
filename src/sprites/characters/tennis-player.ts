import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), WEISS = hex("#f4f2ea"), GRAU = hex("#c4c2ba"), FILZ = hex("#d8e848");

export const tennisPlayer = defineSprite({
  id: "tennis-player", category: "characters",
  title: { de: "Tennisspielerin", en: "Tennis player" },
  description: {
    de: "Eine Tennisspielerin oder ein Tennisspieler mit Schläger, in weißen Tennisschuhen. Beim Schlag steht die Figur leicht in den Knien, holt den Schläger weit nach hinten, trifft den gelben Ball vor dem Körper und schwingt über die Schulter durch: Statur, Frisur, Kopfbedeckung, Oberteil, kurze Hose oder Rock, dazu Haut-, Haar-, Hemd-, Besatz-, Hosen- und Schlägerfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A tennis player with a racket, in white tennis shoes. Playing a forehand, they stand with bent knees, take the racket far back, hit the yellow ball in front of the body and follow through over the shoulder: build, hair style, headwear, top, shorts or skirt, plus skin, hair, shirt, trim, shorts and racket colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Schultern sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the shoulders sit further out." } },
    hair: { type: "choice", options: ["short", "ponytail"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" } },
      describe: { de: "Kurze Haare oder ein Pferdeschwanz hinten am Kopf, auch unter Mütze oder Stirnband.", en: "Short hair or a ponytail at the back of the head, also under a cap or headband." } },
    hat: { type: "choice", options: ["none", "cap", "headband"], default: "cap", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { none: { de: "keine", en: "none" }, cap: { de: "Schirmmütze", en: "cap" }, headband: { de: "Stirnband", en: "headband" } },
      describe: { de: "Keine, eine Schirmmütze oder ein Stirnband über der Stirn, über dem die Haare frei bleiben; beide in der Besatzfarbe.", en: "None, a peaked cap or a headband across the forehead with the hair free above it; both in the trim colour." } },
    top: { type: "choice", options: ["polo", "stripe", "tank"], default: "polo", label: { de: "Oberteil", en: "Top" },
      labels: { polo: { de: "Polohemd", en: "polo shirt" }, stripe: { de: "Streifen", en: "stripes" }, tank: { de: "ärmellos", en: "tank top" } },
      describe: { de: "Ein Polohemd mit Kragen in der Besatzfarbe, ein Polohemd mit zwei schmalen Streifen in der Besatzfarbe über der Brust, oder ein ärmelloses Hemd, bei dem die Arme bis zur Schulter frei sind.", en: "A polo shirt with a collar in the trim colour, a polo shirt with two narrow stripes in the trim colour across the chest, or a sleeveless top with the arms bare up to the shoulder." } },
    legs: { type: "choice", options: ["shorts", "skirt"], default: "shorts", label: { de: "Hose oder Rock", en: "Shorts or skirt" },
      labels: { shorts: { de: "kurze Hose", en: "shorts" }, skirt: { de: "Tennisrock", en: "skirt" } },
      describe: { de: "Eine kurze Hose bis über die Knie oder ein kurzer, unten weiter Tennisrock; darunter sind die Beine zu sehen.", en: "Shorts down to above the knees or a short skirt that flares at the hem; the legs show below." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Armen und Beinen, von hell bis dunkel.", en: "Skin colour of face, neck, arms and legs, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #4a3428 braun, #1e1a18 schwarz, #c8a060 blond, #a04a2a rot.", en: "Colour of the hair: #4a3428 brown, #1e1a18 black, #c8a060 blond, #a04a2a red." } },
    shirtColour: { type: "color", default: "#3a7ac0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Oberteils: #3a7ac0 blau, #f0ece4 weiß, #e07a3a orange, #2a2a30 schwarz.", en: "Colour of the top: #3a7ac0 blue, #f0ece4 white, #e07a3a orange, #2a2a30 black." } },
    trim: { type: "color", default: "#f0ece4", label: { de: "Besatz", en: "Trim" },
      describe: { de: "Farbe von Kragen oder Streifen, Mütze oder Stirnband und der Streifen an den Schuhen: #f0ece4 weiß, #2a6a4a grün, #c83a3a rot.", en: "Colour of the collar or stripes, the cap or headband and the stripe on the shoes: #f0ece4 white, #2a6a4a green, #c83a3a red." } },
    shorts: { type: "color", default: "#f0ece4", label: { de: "Hose oder Rock", en: "Shorts or skirt" },
      describe: { de: "Farbe der kurzen Hose oder des Rocks: #f0ece4 weiß, #2a3a5a marineblau, #2a2a30 schwarz.", en: "Colour of the shorts or skirt: #f0ece4 white, #2a3a5a navy, #2a2a30 black." } },
    racket: { type: "color", default: "#c83a3a", label: { de: "Schläger", en: "Racket" },
      describe: { de: "Farbe des Schlägerrahmens; der Griff ist schwarz umwickelt: #c83a3a rot, #2a2a30 schwarz, #8a5a30 Holz wie bei alten Schlägern.", en: "Colour of the racket frame; the grip is wrapped in black: #c83a3a red, #2a2a30 black, #8a5a30 wood as on old rackets." } },
  },
  presets: {
    "grass-court": { label: { de: "Rasenplatz", en: "Grass court" }, values: { hat: "cap", top: "polo", shirtColour: "#f0ece4", trim: "#2a6a4a", shorts: "#f0ece4", racket: "#2a2a30" } },
    "clay-court": { label: { de: "Sandplatz", en: "Clay court" }, values: { hair: "ponytail", hat: "headband", top: "tank", legs: "skirt", skin: "#8a5a3a", hairColour: "#1e1a18", shirtColour: "#e07a3a", trim: "#f0ece4", shorts: "#f0ece4" } },
    "retro": { label: { de: "Siebziger", en: "Seventies" }, values: { build: "stout", hat: "headband", top: "stripe", hairColour: "#a04a2a", shirtColour: "#f0ece4", trim: "#c83a3a", shorts: "#f0ece4", racket: "#8a5a30" } },
    "night-match": { label: { de: "Flutlicht", en: "Night match" }, values: { hat: "none", top: "tank", hairColour: "#c8a060", shirtColour: "#2a2a30", trim: "#d8e848", shorts: "#2a2a30", racket: "#f0ece4" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirtColour), besatz = ramp(p.trim), hose = ramp(p.shorts), rahmen = ramp(p.racket);
    // The ponytail in one tone, so the hair costs no extra colours
    const schopf: Ramp = { ...haar, dark: haar.base, light: haar.base };
    const SCHUHE: Ramp = { deep: AUGE, dark: GRAU, base: WEISS, light: WEISS };
    const k = p.build === "stout" ? 1 : 0, rock = p.legs === "skirt", zopf = p.hair === "ponytail", ohne = p.top === "tank";
    // A white shoe with a stripe in the trim colour
    const schuh = (b: Pixels, x: number, y: number) => { b.part(x, y, 4, 2, SCHUHE); b.rect(x + 1, y, 2, 1, besatz.base); };
    // A bare leg from the hip to the shoe; shorts cover its top three pixels
    const bein = (b: Pixels, x: number, y: number, w: number, h: number, r: Ramp) => { b.part(x, y, w, h, haut); if (!rock) b.part(x, y, w, 3, r); };
    // A line one pixel wide from (x0, y0) to (x1, y1)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c);
    };
    // An arm two pixels thick from the shoulder to the hand: a short sleeve (none on a tank top), then skin
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number) => {
      const n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1);
      for (let i = 0; i < n; i++) b.rect(Math.round(sx + (hx - sx) * i / n), Math.round(sy + (hy - sy) * i / n), 2, 2, i < 2 && !ohne ? hemd.base : haut.base);
    };
    // The racket: a dark grip from the hand, then the frame to an oval head around (cx, cy) with grey and white strings
    const schlaeger = (b: Pixels, gx: number, gy: number, cx: number, cy: number) => {
      const steil = Math.abs(cy - gy) >= Math.abs(cx - gx), rx = steil ? 2.2 : 3.2, ry = steil ? 3.2 : 2.2;
      linie(b, gx, gy, cx, cy, rahmen.base);
      linie(b, gx, gy, gx + Math.sign(cx - gx), gy + Math.sign(cy - gy), AUGE);
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = dx * dx + dy * dy;
        if (d > 1) continue;
        b.set(x, y, d > 0.42 ? rahmen.base : (x + y) % 2 ? GRAU : WEISS);
      }
    };
    const ball = (b: Pixels, x: number, y: number) => b.rect(x, y, 2, 2, FILZ);
    const hand = (b: Pixels, x: number, y: number) => b.part(x, y, 2, 2, haut);

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const gebeugt = arbeit && f < 3;
      const hub = gebeugt ? 1 : gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : arbeit && f < 3 ? 2 : 0;
      const hinten = { ...hose, base: hose.dark, light: hose.base };
      bein(b, 10 - schritt, 23, 3, 6, hinten); schuh(b, 10 - schritt, 29);
      bein(b, 11 + schritt, 23, 3, 6, hose); schuh(b, 11 + schritt, 29);
      // Backswing: the racket far behind the body; follow-through: up behind the head
      if (arbeit && f === 1) { arm(b, 11, 16 + hub, 6, 19 + hub); schlaeger(b, 5, 19 + hub, 3, 14 + hub); }
      if (arbeit && f === 3) { arm(b, 12, 16, 13, 10); schlaeger(b, 12, 9, 6, 5); }
      b.part(9 - k, 16 + hub, 6 + 2 * k, 7, hemd);
      if (p.top === "stripe") { b.rect(9 - k, 18 + hub, 6 + 2 * k, 1, besatz.base); b.rect(9 - k, 20 + hub, 6 + 2 * k, 1, besatz.base); }
      if (!ohne) b.rect(13, 16 + hub, 2, 1, besatz.base);
      if (rock) b.part(8 - k, 22 + hub, 8 + 2 * k, 3, hose);
      else b.part(9 - k, 22 + hub, 6 + 2 * k, 2, hose);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 1, 3, haar);
      if (zopf) b.part(6, 8 + hub, 3, 5, schopf, true);
      if (p.hat === "cap") { b.part(9, 5 + hub, 9, 3, besatz, true); b.rect(16, 7 + hub, 4, 1, besatz.dark); b.rect(10, 8 + hub, 1, 2, haar.base); }
      else if (p.hat === "headband") { b.rect(10, 5 + hub, 7, 1, haar.base); b.rect(9, 6 + hub, 9, 1, haar.base); b.rect(9, 7 + hub, 9, 2, besatz.base); }
      else { b.rect(10, 5 + hub, 7, 1, haar.base); b.rect(9, 6 + hub, 9, 2, haar.base); }
      if (arbeit && f === 1) { hand(b, 5, 18 + hub); ball(b, 19, 20); return b; }
      if (arbeit && f === 3) { hand(b, 12, 9); ball(b, 20, 6); return b; }
      if (gehen) {
        // Walking, the racket is carried low with its head forward
        arm(b, 11, 16 + hub, 13, 21 + hub); schlaeger(b, 14, 22 + hub, 19, 24 + hub); hand(b, 13, 21 + hub);
        return b;
      }
      if (arbeit && f === 2) {
        // The hit: the arm reaches forward, the ball leaves the strings
        arm(b, 11, 16 + hub, 15, 19 + hub); schlaeger(b, 16, 19 + hub, 19, 17 + hub); hand(b, 15, 19 + hub); ball(b, 21, 12);
        return b;
      }
      // Ready: the racket held before the body, its head up and forward
      arm(b, 11, 16 + hub, 14, 20 + hub); schlaeger(b, 15, 20 + hub, 19, 15 + hub); hand(b, 14, 20 + hub);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      // From behind everything sits mirrored: the racket is on the viewer's right
      const X = (x: number, w = 1) => (hinten ? W - x - w : x);
      const R = (x: number, y: number, w: number, h: number, c: RGBA) => b.rect(X(x, w), y, w, h, c);
      const P = (x: number, y: number, w: number, h: number, r: Ramp, rund = false) => b.part(X(x, w), y, w, h, r, rund);
      const A = (sx: number, sy: number, hx: number, hy: number) => arm(b, X(sx, 2), sy, X(hx, 2), hy);
      const S = (gx: number, gy: number, cx: number, cy: number) => schlaeger(b, X(gx), gy, X(cx), cy);
      const Hd = (x: number, y: number) => hand(b, X(x, 2), y);
      const Ball = (x: number, y: number) => ball(b, X(x, 2), y);
      const gebeugt = arbeit && f < 3;
      const hub = gebeugt ? 1 : gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      if (gehen) {
        const links = f === 0 ? -1 : 0, rechts = f === 2 ? -1 : 0;
        bein(b, X(8, 4), 23 + links, 4, 6, hose); schuh(b, X(8, 4), 29 + links);
        bein(b, X(12, 4), 23 + rechts, 4, 6, hose); schuh(b, X(12, 4), 29 + rechts);
      } else {
        // A wide stance with bent knees while playing
        const a = arbeit && f < 3 ? 6 : 7, c = arbeit && f < 3 ? 14 : 13;
        bein(b, X(a, 4), 23, 4, 6, hose); schuh(b, X(a, 4), 29);
        bein(b, X(c, 4), 23, 4, 6, hose); schuh(b, X(c, 4), 29);
      }
      // The racket hand is on the viewer's left; raised rackets pass behind the head
      if (arbeit && f === 1) { A(5 - k, 16 + hub, 3, 15 + hub); S(4, 14 + hub, 4, 9 + hub); }
      if (arbeit && f === 3) { A(17 + k, 16, 17, 10); S(18, 9, 19, 4); }
      if (arbeit && f === 0 && hinten) S(10, 21 + hub, 4, 20 + hub);
      P(7 - k, 16 + hub, 10 + 2 * k, 7, hemd);
      if (p.top === "stripe") { R(7 - k, 18 + hub, 10 + 2 * k, 1, besatz.base); R(7 - k, 20 + hub, 10 + 2 * k, 1, besatz.base); }
      if (!hinten && !ohne) { R(9, 16 + hub, 6, 1, besatz.base); R(11, 16 + hub, 2, 1, haut.dark); R(12, 18 + hub, 1, 1, hemd.dark); }
      else if (!hinten) R(10, 16 + hub, 4, 1, haut.dark);
      else if (!ohne) R(9, 16 + hub, 6, 1, besatz.base);
      if (rock) P(6 - k, 22 + hub, 12 + 2 * k, 3, hose);
      else P(7 - k, 22 + hub, 10 + 2 * k, 2, hose);
      P(7, 7 + hub, 10, 9, haut, true);
      if (!hinten) {
        R(9, 11 + hub, 1, 1, AUGE); R(14, 11 + hub, 1, 1, AUGE);
        R(11, 13 + hub, 2, 1, haut.dark);
        if (p.hat === "cap") { P(7, 4 + hub, 10, 4, besatz, true); R(7, 8 + hub, 10, 1, besatz.dark); R(7, 9 + hub, 1, 1, haar.base); R(16, 9 + hub, 1, 1, haar.base); }
        else if (p.hat === "headband") { R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 1, haar.base); R(7, 7 + hub, 10, 2, besatz.base); R(7, 9 + hub, 1, 1, haar.base); R(16, 9 + hub, 1, 1, haar.base); }
        else { R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 2, haar.base); R(7, 8 + hub, 1, 2, haar.base); R(16, 8 + hub, 1, 2, haar.base); }
      } else {
        if (p.hat === "cap") { P(7, 4 + hub, 10, 5, besatz, true); R(8, 9 + hub, 8, 3, haar.base); }
        else if (p.hat === "headband") { R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 1, haar.base); R(7, 7 + hub, 10, 2, besatz.base); R(7, 9 + hub, 10, 4, haar.base); }
        else { R(8, 5 + hub, 8, 1, haar.base); R(7, 6 + hub, 10, 8, haar.base); }
        if (zopf) P(10, 12 + hub, 4, 5, schopf, true);
      }
      if (arbeit && f === 1) {
        // Backswing: the racket raised beside the head, the ball coming in low on the other side
        Hd(3, 15 + hub); A(17 + k, 16 + hub, 18 + k, 20 + hub); Ball(19, 22);
        return b;
      }
      if (arbeit && f === 3) {
        // Follow-through: the racket over the other shoulder
        Hd(17, 9); A(5 - k, 16, 6 - k, 21);
        return b;
      }
      if (arbeit && f === 2) {
        // The hit: the racket swung across before the body to the ball
        A(5 - k, 16 + hub, 9, 20 + hub); S(11, 20 + hub, 17, 19 + hub); Hd(9, 20 + hub); A(17 + k, 16 + hub, 18 + k, 21 + hub); Ball(20, 15);
        return b;
      }
      if (arbeit) {
        // Ready: both hands on the grip before the waist, the head pointing to the racket side
        A(5 - k, 16 + hub, 9, 20 + hub); A(17 + k, 16 + hub, 12, 20 + hub);
        if (!hinten) S(10, 21 + hub, 4, 20 + hub);
        Hd(10, 20 + hub);
        return b;
      }
      // Idle and walking: the racket hangs from the hand beside the leg, the other arm hangs or swings
      const swing = gehen ? (f === 0 ? 1 : f === 2 ? -1 : 0) : 0, hx = 4 - k;
      A(5 - k, 16 + hub, hx, 21 + hub); S(hx + 1, 23 + hub, hx, 27 + hub); Hd(hx, 21 + hub);
      A(17 + k, 16 + hub, 18 + k, 21 + hub + swing);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
