import { hex, Pixels, type Ramp, ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20");

export const martialArtist = defineSprite({
  id: "martial-artist", category: "characters",
  title: { de: "Kampfsportlerin", en: "Martial artist" },
  description: {
    de: "Eine Kampfsportlerin oder ein Kampfsportler barfuß im Anzug aus Jacke und Hose, die Jacke links über rechts geschlagen und mit dem Gürtel zugebunden, Knoten und Enden vorn. Bei der Übung steht die Figur im langen Stand und stößt abwechselnd mit der rechten und der linken Faust nach vorn, die andere Faust an der Hüfte, und wehrt dann nach unten ab: Statur, Frisur, Ärmellänge, dazu Haut-, Haar-, Anzug- und Gürtelfarbe. 24 × 32 Pixel pro Bild, die Füße auf der untersten Zeile.",
    en: "A martial artist barefoot in a jacket and trousers, the jacket wrapped left over right and tied with the belt, knot and ends at the front. In practice the figure stands in a long front stance and punches forward with the right and then the left fist, the other fist at the hip, then blocks downwards: build, hair style, sleeve length, plus skin, hair, suit and belt colours. 24 × 32 pixels per frame, the feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter.", en: "Slim or stout: a stout body is two pixels wider." } },
    hair: { type: "choice", options: ["short", "ponytail", "shaved"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" }, shaved: { de: "kahl geschoren", en: "shaved" } },
      describe: { de: "Kurze Haare, ein Pferdeschwanz bis zwischen die Schultern oder ein kahl geschorener Kopf ohne Haare.", en: "Short hair, a ponytail falling to between the shoulders, or a shaved head without hair." } },
    sleeves: { type: "choice", options: ["long", "short"], default: "long", label: { de: "Ärmel", en: "Sleeves" },
      labels: { long: { de: "lang", en: "long" }, short: { de: "kurz", en: "short" } },
      describe: { de: "Lange Ärmel bis ans Handgelenk wie beim Judo oder kürzere bis zur Mitte des Unterarms wie beim Karate.", en: "Long sleeves down to the wrist as in judo, or shorter ones to the middle of the forearm as in karate." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Händen und Füßen, von hell bis dunkel.", en: "Skin colour of face, neck, hands and feet, from light to dark." } },
    hairColour: { type: "color", default: "#2a1e18", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #2a1e18 schwarz, #5a3a24 braun, #d0a860 blond, #a04a2a rot.", en: "Colour of the hair: #2a1e18 black, #5a3a24 brown, #d0a860 blond, #a04a2a red." } },
    suit: { type: "color", default: "#f0ece4", label: { de: "Anzug", en: "Suit" },
      describe: { de: "Farbe von Jacke und Hose: #f0ece4 weiß, #2a5aa8 blau wie im Judo-Wettkampf, #2a2a30 schwarz.", en: "Colour of jacket and trousers: #f0ece4 white, #2a5aa8 blue as in judo contests, #2a2a30 black." } },
    belt: { type: "color", default: "#2a2a30", label: { de: "Gürtel", en: "Belt" },
      describe: { de: "Farbe des Gürtels, die den Grad zeigt: #e8c838 gelb, #e07a2a orange, #3a8a3a grün, #2a5aa8 blau, #6a4024 braun, #2a2a30 schwarz.", en: "Colour of the belt, which shows the grade: #e8c838 yellow, #e07a2a orange, #3a8a3a green, #2a5aa8 blue, #6a4024 brown, #2a2a30 black." } },
  },
  presets: {
    "black-belt": { label: { de: "Schwarzgurt", en: "Black belt" }, values: { hair: "shaved", sleeves: "short", skin: "#c89070", belt: "#2a2a30" } },
    "judo-blue": { label: { de: "Blauer Judoanzug", en: "Blue judogi" }, values: { build: "stout", suit: "#2a5aa8", belt: "#6a4024", hairColour: "#5a3a24" } },
    "beginner": { label: { de: "Anfängerin", en: "Beginner" }, values: { hair: "ponytail", sleeves: "short", hairColour: "#d0a860", belt: "#e8c838" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), anzug = ramp(p.suit), guertel = ramp(p.belt);
    // Sleeves one shade darker than the jacket, so arms before the body stay apart from it
    const aermel: Ramp = { ...anzug, base: anzug.dark, light: anzug.base, dark: anzug.deep };
    // The ponytail in one tone, so it costs no extra colours
    const schopf: Ramp = { ...haar, dark: haar.base, light: haar.base };
    const k = p.build === "stout" ? 1 : 0, kurz = p.sleeves === "short";
    // A limb through the given points, `d` pixels thick; `stoff` pixels from its start in cloth, the rest in `rest`
    const glied = (b: Pixels, pts: [number, number][], d: number, stoff: number, tuch: RGBA, rest: RGBA) => {
      let i = 0;
      for (let s = 0; s < pts.length - 1; s++) {
        const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
        for (let j = 0; j <= n; j++, i++) b.rect(Math.round(x0 + (x1 - x0) * j / n), Math.round(y0 + (y1 - y0) * j / n), d, 2, i < stoff ? tuch : rest);
      }
    };
    // A trouser leg three pixels wide from the hip to the ankle; the far leg one shade darker
    const bein = (b: Pixels, pts: [number, number][], fern = false) => glied(b, pts, 3, 99, fern ? anzug.dark : anzug.base, anzug.base);
    // An arm from the shoulder to the fist: the sleeve to the wrist, or to mid-forearm with short sleeves, then the fist
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number, fern = false) => {
      const n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1);
      glied(b, [[sx, sy], [hx, hy]], 2, kurz ? Math.ceil(n * 0.6) : n, aermel.base, fern ? haut.dark : haut.base);
      b.part(hx, hy, 2, 2, haut);
    };
    // A bare foot from the side, toes to the right; (x, y) is the top left of the heel
    const fussSeite = (b: Pixels, x: number, y: number, fern = false) => { b.rect(x, y, 3, 1, fern ? haut.dark : haut.base); b.rect(x, y + 1, 5, 1, fern ? haut.dark : haut.base); };
    // A bare foot from the front, three pixels wide
    const fussVorn = (b: Pixels, x: number, y: number) => { b.rect(x, y, 3, 1, haut.base); b.rect(x, y + 1, 3, 1, haut.dark); };

    // The head from the side, facing right; `y0` is the top of the face
    const kopfSeite = (b: Pixels, y0: number, schrei = false) => {
      if (p.hair === "ponytail") b.part(7, y0 + 2, 2, 7, schopf);
      b.part(9, y0, 9, 8, haut, true);
      b.set(17, y0 + 4, haut.base);
      b.set(15, y0 + 3, AUGE);
      b.set(11, y0 + 4, haut.dark);
      b.set(16, y0 + 6, schrei ? AUGE : haut.dark);
      if (p.hair === "shaved") { b.rect(11, y0 - 1, 5, 1, haut.base); return; }
      b.part(9, y0 + 1, 1, 3, haar);
      b.rect(10, y0 - 2, 7, 1, haar.base); b.rect(9, y0 - 1, 9, 2, haar.base);
    };
    // The body from the side: jacket, belt with the knot and its ends at the front, the jacket skirt below it
    const rumpfSeite = (b: Pixels, hub: number) => {
      b.part(9 - k, 13 + hub, 6 + 2 * k, 9, anzug);
      b.rect(13 + k, 13 + hub, 1, 4, anzug.dark);
      b.rect(9 - k, 19 + hub, 6 + 2 * k, 1, guertel.base);
      b.set(15 + k, 19 + hub, guertel.dark); b.rect(15 + k, 20 + hub, 1, 2, guertel.base);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = arbeit ? 1 : animation === "idle" ? f : gehen ? [0, 1, 0, 1][f] : 0, huefte = 21 + hub;
      if (arbeit) {
        // The long front stance: the near knee bent forward, the far leg straight behind
        bein(b, [[9, huefte], [5, 28]], true); fussSeite(b, 4, 29, true);
        bein(b, [[11, huefte], [15, 25], [15, 28]]); fussSeite(b, 14, 29);
      } else if (gehen) {
        const s = [3, 0, -3, 0][f];
        bein(b, [[10, huefte], [10 - s, 28]], true); fussSeite(b, 9 - s, 29, true);
        bein(b, [[11, huefte], [11 + s, 28]]); fussSeite(b, 10 + s, 29);
      } else {
        bein(b, [[10, huefte], [9, 28]], true); fussSeite(b, 8, 29, true);
        bein(b, [[11, huefte], [12, 28]]); fussSeite(b, 11, 29);
      }
      const sx = 11, sy = 14 + hub;
      // The far arm: punching past the body in frame 2, otherwise chambered behind it
      if (arbeit && f === 2) arm(b, sx - 1, sy, 20, sy, true);
      rumpfSeite(b, hub);
      kopfSeite(b, 5 + hub, arbeit && f === 2);
      if (arbeit) {
        // Chambered at the hip, a straight punch at shoulder height, back to the hip, a low block over the front knee
        if (f === 1) arm(b, sx, sy, 20, sy);
        else if (f === 3) arm(b, sx, sy, 18, sy + 7);
        else { glied(b, [[sx, sy], [8, sy + 3]], 2, 99, aermel.base, aermel.base); arm(b, 8, sy + 3, 10, sy + 5); }
      } else if (gehen) arm(b, sx, sy, [14, 12, 9, 12][f], [19, 20, 19, 20][f] + hub);
      else arm(b, sx, sy, 12, 19 + hub);
      return b;
    };

    // The figure from the front or the back
    const frontal = (animation: string, hinten: boolean, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      // From behind everything sits mirrored
      const X = (x: number, w = 1) => (hinten ? W - x - w : x);
      const R = (x: number, y: number, w: number, h: number, c: RGBA) => b.rect(X(x, w), y, w, h, c);
      const P = (x: number, y: number, w: number, h: number, r: Ramp, rund = false) => b.part(X(x, w), y, w, h, r, rund);
      const Bein = (pts: [number, number][]) => bein(b, pts.map(([x, y]) => [X(x, 3), y] as [number, number]));
      const Fuss = (x: number, y: number) => fussVorn(b, X(x, 3), y);
      const A = (sx: number, sy: number, hx: number, hy: number) => arm(b, X(sx, 2), sy, X(hx, 2), hy);
      const hub = arbeit ? 1 : animation === "idle" ? f : gehen ? [0, 1, 0, 1][f] : 0, huefte = 21 + hub;
      if (arbeit) {
        // The front stance seen head-on: feet a shoulder width apart, knees bent
        Bein([[8 - k, huefte], [6 - k, 28]]); Fuss(6 - k, 29);
        Bein([[13 + k, huefte], [15 + k, 28]]); Fuss(15 + k, 29);
      } else {
        const l = gehen && f === 1 ? 1 : 0, r = gehen && f === 3 ? 1 : 0;
        Bein([[8, huefte], [8, 28 - l]]); Fuss(8, 29 - l);
        Bein([[13, huefte], [13, 28 - r]]); Fuss(13, 29 - r);
      }
      // A punch from behind passes in front of the body, so it is drawn first and hidden
      const ly = 14 + hub;
      if (hinten && arbeit && f === 1) A(5 - k, ly, 10, ly + 1);
      if (hinten && arbeit && f === 2) A(17 + k, ly, 12, ly + 1);
      P(7 - k, 13 + hub, 10 + 2 * k, 9, anzug);
      R(7 - k, 19 + hub, 10 + 2 * k, 1, guertel.base);
      if (!hinten) {
        // The jacket wrapped left over right: skin in the V, the overlapping edge down to the belt, the knot and its ends
        R(11, 13 + hub, 2, 1, haut.base);
        R(10, 13 + hub, 1, 1, anzug.dark); R(11, 14 + hub, 1, 1, anzug.dark); R(12, 15 + hub, 1, 1, anzug.dark); R(13, 16 + hub, 1, 3, anzug.dark);
        R(13, 13 + hub, 1, 1, anzug.dark);
        R(11, 19 + hub, 2, 1, guertel.dark);
        R(10, 20 + hub, 1, 2, guertel.base); R(13, 20 + hub, 1, 2, guertel.base);
      } else R(9, 13 + hub, 6, 1, anzug.dark);
      P(7, 5 + hub, 10, 8, haut, true);
      if (!hinten) {
        R(9, 8 + hub, 1, 1, AUGE); R(14, 8 + hub, 1, 1, AUGE);
        R(11, 10 + hub, 2, 1, arbeit && f === 2 ? AUGE : haut.dark);
        if (p.hair === "shaved") R(9, 4 + hub, 6, 1, haut.base);
        else { R(8, 3 + hub, 8, 1, haar.base); R(7, 4 + hub, 10, 2, haar.base); R(7, 6 + hub, 1, 2, haar.base); R(16, 6 + hub, 1, 2, haar.base); }
      } else if (p.hair === "shaved") R(9, 4 + hub, 6, 1, haut.base);
      else {
        // The back of the head is hair down to the neck, the ponytail down the back
        R(8, 3 + hub, 8, 1, haar.base); R(7, 4 + hub, 10, 8, haar.base);
        if (p.hair === "ponytail") P(11, 11 + hub, 2, 6, schopf);
      }
      if (arbeit) {
        // Both fists at the hips, a straight punch toward the viewer with the right and then the left, a low block
        const huefteL = () => A(5 - k, ly, 5 - k, ly + 5), huefteR = () => A(17 + k, ly, 17 + k, ly + 5);
        if (f === 1) { if (!hinten) A(5 - k, ly, 10, ly + 1); huefteR(); }
        else if (f === 2) { huefteL(); if (!hinten) A(17 + k, ly, 12, ly + 1); }
        else if (f === 3) { A(5 - k, ly, 3 - k, ly + 8); huefteR(); }
        else { huefteL(); huefteR(); }
      } else if (gehen) { A(5 - k, ly, [4, 5, 6, 5][f] - k, 19 + hub); A(17 + k, ly, [18, 17, 16, 17][f] + k, 19 + hub); }
      else if (hinten) { A(5 - k, ly, 4 - k, 19 + hub); A(17 + k, ly, 18 + k, 19 + hub); }
      else { A(5 - k, ly, 8, 19 + hub); A(17 + k, ly, 14, 19 + hub); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d === "up", f);
    };
  },
});
