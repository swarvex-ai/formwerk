import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), GRIP = hex("#34343a"), GRAU = hex("#a8a8b0"), SOHLE = hex("#ece8de");

export const skater = defineSprite({
  id: "skater", category: "characters",
  title: { de: "Skaterin", en: "Skater" },
  description: {
    de: "Eine Skaterin oder ein Skater auf dem Skateboard. Beim Fahren stößt die Figur sich mit einem Fuß vom Boden ab, beim Ollie geht sie in die Knie, tritt das Brett hinten herunter, zieht in der Luft die Knie an und landet wieder auf dem Brett: Statur, Frisur, Kopfbedeckung, Oberteil, kurze oder lange Hose, dazu Haut-, Haar-, Hemd-, Hosen-, Brett- und Rollenfarbe. 24 × 32 Pixel pro Bild, die Rollen auf der untersten Zeile.",
    en: "A skater on a skateboard. Riding, they push off the ground with one foot; for an ollie they crouch, snap the tail down, tuck their knees in the air and land back on the board: build, hair style, headwear, top, shorts or trousers, plus skin, hair, shirt, trouser, deck and wheel colours. 24 × 32 pixels per frame, the wheels on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter.", en: "Slim or stout: a stout body is two pixels wider." } },
    hair: { type: "choice", options: ["short", "long"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, long: { de: "lang", en: "long" } },
      describe: { de: "Kurze Haare oder lange Haare, die hinten bis auf die Schultern fallen, auch unter Mütze oder Helm.", en: "Short hair or long hair that falls to the shoulders at the back, also under a beanie or helmet." } },
    hat: { type: "choice", options: ["none", "beanie", "helmet"], default: "beanie", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { none: { de: "keine", en: "none" }, beanie: { de: "Mütze", en: "beanie" }, helmet: { de: "Helm", en: "helmet" } },
      describe: { de: "Keine, eine Strickmütze mit Umschlag oder ein runder Skatehelm; beide in der Farbe des Bretts.", en: "None, a knitted beanie with a turned-up cuff or a round skate helmet; both in the deck colour." } },
    top: { type: "choice", options: ["tee", "hoodie"], default: "tee", label: { de: "Oberteil", en: "Top" },
      labels: { tee: { de: "T-Shirt", en: "T-shirt" }, hoodie: { de: "Kapuzenpulli", en: "hoodie" } },
      describe: { de: "Ein T-Shirt mit kurzen Ärmeln oder ein Kapuzenpulli mit langen Ärmeln, der Kapuze im Nacken und einer Bauchtasche.", en: "A T-shirt with short sleeves or a hoodie with long sleeves, the hood at the neck and a front pocket." } },
    legs: { type: "choice", options: ["jeans", "shorts"], default: "jeans", label: { de: "Hose", en: "Trousers" },
      labels: { jeans: { de: "lange Hose", en: "trousers" }, shorts: { de: "kurze Hose", en: "shorts" } },
      describe: { de: "Eine weite lange Hose bis auf die Schuhe oder eine kurze Hose bis über die Knie, darunter nackte Beine.", en: "Loose trousers down to the shoes or shorts down to above the knees, with bare legs below." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals, Händen und Beinen, von hell bis dunkel.", en: "Skin colour of face, neck, hands and legs, from light to dark." } },
    hairColour: { type: "color", default: "#4a3428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #4a3428 braun, #1e1a18 schwarz, #c8a060 blond, #a04a2a rot.", en: "Colour of the hair: #4a3428 brown, #1e1a18 black, #c8a060 blond, #a04a2a red." } },
    shirtColour: { type: "color", default: "#c8463a", label: { de: "Oberteil", en: "Top" },
      describe: { de: "Farbe von T-Shirt oder Kapuzenpulli: #c8463a rot, #3a6aa8 blau, #6a7a4a oliv, #2a2a30 schwarz.", en: "Colour of the T-shirt or hoodie: #c8463a red, #3a6aa8 blue, #6a7a4a olive, #2a2a30 black." } },
    trousers: { type: "color", default: "#3a4a6a", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose: #3a4a6a Jeansblau, #8a7a5a beige, #2a2a30 schwarz.", en: "Colour of the trousers: #3a4a6a denim blue, #8a7a5a khaki, #2a2a30 black." } },
    deck: { type: "color", default: "#e0a030", label: { de: "Brett", en: "Deck" },
      describe: { de: "Farbe des Bretts unter dem schwarzen Griptape, auch von Mütze oder Helm: #e0a030 gelb, #3aa0a0 türkis, #a05ac0 lila.", en: "Colour of the deck under the black grip tape, also of the beanie or helmet: #e0a030 yellow, #3aa0a0 teal, #a05ac0 purple." } },
    wheels: { type: "color", default: "#f0ece0", label: { de: "Rollen", en: "Wheels" },
      describe: { de: "Farbe der vier Rollen: #f0ece0 weiß, #e05a5a rot, #5ac0e0 hellblau.", en: "Colour of the four wheels: #f0ece0 white, #e05a5a red, #5ac0e0 light blue." } },
  },
  presets: {
    "street": { label: { de: "Straße", en: "Street" }, values: { hat: "none", top: "hoodie", legs: "jeans", shirtColour: "#2a2a30", trousers: "#8a7a5a", deck: "#c8463a" } },
    "park": { label: { de: "Skatepark", en: "Skate park" }, values: { hat: "helmet", top: "tee", legs: "shorts", shirtColour: "#3a6aa8", trousers: "#2a2a30", deck: "#3aa0a0", wheels: "#e05a5a" } },
    "beach": { label: { de: "Strandpromenade", en: "Boardwalk" }, values: { hair: "long", hat: "none", top: "tee", legs: "shorts", skin: "#8a5a3a", hairColour: "#1e1a18", shirtColour: "#e8d8a8", trousers: "#3aa0a0", deck: "#a05ac0", wheels: "#5ac0e0" } },
    "winter": { label: { de: "Winter", en: "Winter" }, values: { build: "stout", hat: "beanie", top: "hoodie", hairColour: "#a04a2a", shirtColour: "#6a7a4a", trousers: "#3a4a6a", deck: "#e0a030" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirtColour), hose = ramp(p.trousers), brett = ramp(p.deck), rolle = ramp(p.wheels);
    // Long hair in one tone, so it costs no extra colours
    const schopf: Ramp = { ...haar, dark: haar.base, light: haar.base };
    const k = p.build === "stout" ? 1 : 0, kurz = p.legs === "shorts", pulli = p.top === "hoodie", lang = p.hair === "long";
    // A shoe four pixels long: grey upper, light sole
    const schuh = (b: Pixels, x: number, y: number) => { b.rect(x, y, 4, 1, GRAU); b.rect(x, y + 1, 4, 1, SOHLE); };
    // A limb two pixels thick through the given points; `stoff` pixels from its start in cloth, the rest in `rest`
    const glied = (b: Pixels, pts: [number, number][], stoff: number, tuch: RGBA, rest: RGBA) => {
      let i = 0;
      for (let s = 0; s < pts.length - 1; s++) {
        const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
        for (let j = 0; j <= n; j++, i++) b.rect(Math.round(x0 + (x1 - x0) * j / n), Math.round(y0 + (y1 - y0) * j / n), 2, 2, i < stoff ? tuch : rest);
      }
    };
    // A leg from the hip over the knee to the top of the shoe; shorts end above the knee
    const bein = (b: Pixels, pts: [number, number][], dunkel = false) => glied(b, pts, kurz ? 2 : 99, dunkel ? hose.dark : hose.base, haut.base);
    // An arm from the shoulder to the hand: a short sleeve on a T-shirt, the whole arm on a hoodie, then the hand
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number) => { glied(b, [[sx, sy], [hx, hy]], pulli ? 99 : 2, hemd.base, haut.base); b.rect(hx, hy, 2, 2, haut.base); };
    // The board from the side: grip tape on top, kicked-up tail and nose, two wheels; tail at (tx, ty), nose at (nx, ny)
    const seitenbrett = (b: Pixels, tx: number, ty: number, nx: number, ny: number) => {
      const y = (x: number) => Math.round(ty + (ny - ty) * (x - tx) / (nx - tx));
      for (const wx of [tx + 2, nx - 3]) {
        const oben = Math.min(y(wx + 1) + 1, 29);
        b.rect(wx, oben, 2, 2, rolle.base); b.set(wx + 1, oben + 1, rolle.dark);
        b.set(wx === tx + 2 ? wx + 2 : wx - 1, oben, GRAU);
      }
      for (let x = tx; x <= nx; x++) {
        const ende = x === tx || x === nx;
        b.set(x, y(x) - (ende ? 1 : 0), brett.base);
        if (!ende) b.set(x, y(x) - 1, GRIP);
      }
    };
    // The board seen nose-on: the grip tape row, the deck edge, the axle and a wheel on each side; `y` is the grip row
    const frontbrett = (b: Pixels, X: (x: number, w?: number) => number, y: number) => {
      b.rect(X(8, 8), y, 8, 1, GRIP);
      b.rect(X(7, 10), y + 1, 10, 1, brett.base);
      b.rect(X(8, 8), y + 2, 8, 1, GRAU);
      for (const wx of [6, 16]) { b.rect(X(wx, 2), y + 2, 2, 2, rolle.base); b.set(X(wx + (wx === 6 ? 0 : 1)), y + 3, rolle.dark); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      // Hips sink when the knees bend: crouching before the ollie and on landing, on the standing leg while pushing
      const hub = arbeit ? [2, 0, 0, 2][f] : gehen ? [2, 2, 1, 1][f] : f;
      const huefte = 19 + hub, knie = (hub > 0 ? 2 : 0);
      if (pulli) b.part(7, 9 + hub, 4, 5, hemd, true);
      if (lang) b.part(7, 4 + hub, 3, 9, schopf, true);
      if (arbeit && f === 1) {
        // The pop: the tail snaps down to the ground, the nose rises, the front foot slides up the board
        seitenbrett(b, 4, 30, 19, 24);
        bein(b, [[10, huefte], [8, 23], [6, 25]], true); schuh(b, 4, 27);
        bein(b, [[12, huefte], [15, 21], [13, 22]]); schuh(b, 12, 23);
      } else if (arbeit && f === 2) {
        // In the air: the board level under the feet, knees tucked up
        seitenbrett(b, 4, 24, 19, 24);
        bein(b, [[10, huefte], [12, 18], [7, 20]], true); schuh(b, 6, 21);
        bein(b, [[12, huefte], [16, 18], [15, 20]]); schuh(b, 14, 21);
      } else if (gehen) {
        // Pushing: the front foot stays on the board, the back foot pushes off the ground and swings forward again
        seitenbrett(b, 4, 28, 19, 28);
        const fuss = ([[9, 29], [1, 29], [2, 24], [8, 23]] as const)[f];
        bein(b, [[10, huefte], [fuss[0] + 1, Math.min(fuss[1] - 2, 26)]], true); schuh(b, fuss[0], fuss[1]);
        bein(b, [[12, huefte], [14 + knie, 22], [14, 23]]); schuh(b, 13, 25);
      } else {
        // Standing on the board, the feet over the trucks
        seitenbrett(b, 4, 28, 19, 28);
        bein(b, [[9, huefte], [7 + knie, 21], [6, 23]], true); schuh(b, 5, 25);
        bein(b, [[12, huefte], [14 + knie, 21], [16, 23]]); schuh(b, 15, 25);
      }
      const ruecken = arbeit && f !== 1 ? 1 : 0;
      b.part(9 - k + ruecken, 12 + hub, 6 + 2 * k, 6, hemd);
      if (pulli) b.rect(12 + ruecken, 15 + hub, 3 + k, 2, hemd.dark);
      b.part(9 - k + ruecken, 18 + hub, 6 + 2 * k, 2, hose);
      const kx = ruecken;
      b.part(9 + kx, 4 + hub, 9, 8, haut, true);
      b.set(17 + kx, 8 + hub, haut.base);
      b.set(15 + kx, 7 + hub, AUGE);
      b.set(11 + kx, 8 + hub, haut.dark);
      b.set(16 + kx, 9 + hub, haut.dark);
      b.part(9 + kx, 5 + hub, 1, 3, haar);
      if (p.hat === "beanie") { b.part(9 + kx, 1 + hub, 9, 3, brett, true); b.rect(9 + kx, 4 + hub, 9, 1, brett.dark); b.rect(10 + kx, 5 + hub, 1, 2, haar.base); }
      else if (p.hat === "helmet") { b.part(8 + kx, 1 + hub, 10, 4, brett, true); b.rect(8 + kx, 4 + hub, 3, 4, brett.base); b.rect(12 + kx, 5 + hub, 1, 4, AUGE); }
      else { b.rect(10 + kx, 2 + hub, 7, 1, haar.base); b.rect(9 + kx, 3 + hub, 9, 2, haar.base); }
      // Arms out for balance
      const sx = 11 + kx, sy = 13 + hub;
      if (arbeit && f === 0) { arm(b, sx, sy, 15, 17 + hub); }
      else if (arbeit && f === 1) { arm(b, sx, sy, 16, 8); }
      else if (arbeit && f === 2) { arm(b, sx, sy, 17, 11); }
      else if (arbeit) { arm(b, sx, sy, 16, 15 + hub); }
      else if (gehen) arm(b, sx, sy, [14, 8, 9, 13][f], 17 + hub);
      else arm(b, sx, sy, 12, 18 + hub);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      // From behind everything sits mirrored: the pushing foot is on the viewer's right
      const X = (x: number, w = 1) => (hinten ? W - x - w : x);
      const R = (x: number, y: number, w: number, h: number, c: RGBA) => b.rect(X(x, w), y, w, h, c);
      const P = (x: number, y: number, w: number, h: number, r: Ramp, rund = false) => b.part(X(x, w), y, w, h, r, rund);
      const Bein = (pts: [number, number][], dunkel = false) => bein(b, pts.map(([x, y]) => [X(x, 2), y] as [number, number]), dunkel);
      const Schuh = (x: number, y: number) => schuh(b, X(x, 4), y);
      const A = (sx: number, sy: number, hx: number, hy: number) => arm(b, X(sx, 2), sy, X(hx, 2), hy);
      const hub = arbeit ? [2, 0, 0, 2][f] : gehen ? [1, 1, 0, 1][f] : f, huefte = 19 + hub;
      // The board rises with the pop and in the air
      const g = arbeit && f === 1 ? 25 : arbeit && f === 2 ? 23 : 27;
      frontbrett(b, X, g);
      const breit = hub > 0 ? 1 : 0;
      if (arbeit && f === 2) {
        // Knees tucked up and out
        Bein([[8, huefte], [6, 19], [8, 20]]); Schuh(7, g - 2);
        Bein([[14, huefte], [16, 19], [14, 20]], true); Schuh(13, g - 2);
      } else if (gehen && f !== 2) {
        // The pushing foot beside the board, on the ground or lifted; the other foot in the middle of the board
        const fy = f === 0 ? 29 : 27;
        Bein([[8, huefte], [5, fy - 2]]); Schuh(2, fy);
        Bein([[13, huefte], [12, 24]], true); Schuh(10, g - 2);
      } else {
        Bein([[9, huefte], [8 - breit, 22], [9, g - 4]]); Schuh(8, g - 2);
        Bein([[13, huefte], [14 + breit, 22], [13, g - 4]], true); Schuh(12, g - 2);
      }
      P(7 - k, 12 + hub, 10 + 2 * k, 6, hemd);
      if (pulli && !hinten) { R(9, 15 + hub, 6, 2, hemd.dark); R(10, 12 + hub, 1, 2, hemd.light); R(13, 12 + hub, 1, 2, hemd.light); }
      if (pulli && hinten) P(8, 10 + hub, 8, 3, hemd, true);
      if (!pulli && !hinten) R(11, 12 + hub, 2, 1, haut.base);
      P(7 - k, 18 + hub, 10 + 2 * k, 2, hose);
      P(7, 4 + hub, 10, 8, haut, true);
      if (!hinten) {
        if (lang) { R(6, 6 + hub, 1, 7, haar.base); R(17, 6 + hub, 1, 7, haar.base); }
        R(9, 7 + hub, 1, 1, AUGE); R(14, 7 + hub, 1, 1, AUGE);
        R(11, 9 + hub, 2, 1, haut.dark);
        if (p.hat === "beanie") { P(7, 1 + hub, 10, 3, brett, true); R(7, 4 + hub, 10, 1, brett.dark); R(7, 5 + hub, 1, 2, haar.base); R(16, 5 + hub, 1, 2, haar.base); }
        else if (p.hat === "helmet") { P(6, 1 + hub, 12, 4, brett, true); R(6, 5 + hub, 1, 3, brett.base); R(17, 5 + hub, 1, 3, brett.base); R(7, 8 + hub, 1, 3, AUGE); R(16, 8 + hub, 1, 3, AUGE); }
        else { R(8, 2 + hub, 8, 1, haar.base); R(7, 3 + hub, 10, 2, haar.base); R(7, 5 + hub, 1, 2, haar.base); R(16, 5 + hub, 1, 2, haar.base); }
      } else {
        // The back of the head is hair down to the neck
        if (p.hat === "beanie") { P(7, 1 + hub, 10, 3, brett, true); R(7, 4 + hub, 10, 1, brett.dark); R(7, 5 + hub, 10, lang ? 8 : 6, haar.base); }
        else if (p.hat === "helmet") { P(6, 1 + hub, 12, 5, brett, true); R(6, 6 + hub, 12, 2, brett.base); R(7, 8 + hub, 10, lang ? 5 : 3, haar.base); }
        else { R(8, 2 + hub, 8, 1, haar.base); R(7, 3 + hub, 10, lang ? 10 : 8, haar.base); }
      }
      // Arms out for balance
      const ly = 13 + hub;
      if (arbeit && f === 1) { A(5 - k, ly, 2, 9); A(17 + k, ly, 20, 9); }
      else if (arbeit && f === 2) { A(5 - k, ly, 2, 12); A(17 + k, ly, 20, 12); }
      else if (arbeit) { A(5 - k, ly, 3, 17 + hub); A(17 + k, ly, 19, 17 + hub); }
      else if (gehen) { A(5 - k, ly, [3, 4, 4, 3][f], 17 + hub); A(17 + k, ly, [19, 20, 19, 19][f], [15, 16, 17, 16][f] + hub); }
      else { A(5 - k, ly, 4 - k, 18 + hub); A(17 + k, ly, 18 + k, 18 + hub); }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
