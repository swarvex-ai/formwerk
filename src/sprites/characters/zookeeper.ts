import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const EIMER = ramp("#8a9098"), HOLZ = ramp("#9a7448"), BORSTE = ramp("#c0a060"), ABZEICHEN = hex("#4a8a3a");

export const zookeeper = defineSprite({
  id: "zookeeper", category: "characters",
  title: { de: "Tierpfleger", en: "Zookeeper" },
  description: {
    de: "Ein Tierpfleger oder eine Tierpflegerin im Zoo, im khakifarbenen Hemd mit kurzen Ärmeln, Brusttasche und grünem Abzeichen, in kurzer oder langer Hose und festen Stiefeln, mit Buschhut, Schirmmütze oder barhäuptig. In der Hand ein Futtereimer voller Fische oder ein Stallbesen. Bei der Arbeit greift die Hand in den Eimer und wirft einen Fisch hoch in die Luft, oder der Besen kehrt in kurzen Stößen: Statur, Kopfbedeckung, Hose, Gerät, dazu Haut-, Haar-, Hemd-, Hosen- und Stiefelfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A zookeeper in a khaki short-sleeved shirt with a breast pocket and a green badge, in shorts or long trousers and sturdy boots, with a bush hat, a peaked cap or bare-headed. In the hand a feed bucket full of fish or a yard broom. At work the hand reaches into the bucket and throws a fish high into the air, or the broom sweeps in short strokes: build, headwear, legs, tool, plus skin, hair, shirt, trouser and boot colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["bushHat", "cap", "none"], default: "bushHat", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { bushHat: { de: "Buschhut", en: "bush hat" }, cap: { de: "Schirmmütze", en: "peaked cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Buschhut mit breiter Krempe und dunklem Hutband, eine Schirmmütze oder barhäuptig; der Hut ist eine Spur dunkler als das Hemd, die Mütze hat die Hosenfarbe.", en: "A bush hat with a wide brim and a dark hat band, a peaked cap or bare-headed; the hat is a shade darker than the shirt, the cap is in the trouser colour." } },
    legs: { type: "choice", options: ["shorts", "trousers"], default: "shorts", label: { de: "Hose", en: "Legs" },
      labels: { shorts: { de: "kurze Hose", en: "shorts" }, trousers: { de: "lange Hose", en: "trousers" } },
      describe: { de: "Eine kurze Hose bis über das Knie mit nackten Knien über halbhohen Stiefeln, oder eine lange Hose, die in den Stiefeln steckt.", en: "Shorts to above the knee with bare knees over ankle boots, or long trousers tucked into the boots." } },
    tool: { type: "choice", options: ["bucket", "broom"], default: "bucket", label: { de: "Gerät", en: "Tool" },
      labels: { bucket: { de: "Futtereimer", en: "feed bucket" }, broom: { de: "Besen", en: "broom" } },
      describe: { de: "Ein Blecheimer, aus dem Fischschwänze ragen und aus dem bei der Arbeit ein Fisch hoch in die Luft geworfen wird, zum Beispiel für Pinguine oder Seelöwen, oder ein Stallbesen mit breitem Kopf, der bei der Arbeit kehrt.", en: "A tin bucket with fish tails sticking out, from which a fish is thrown high into the air at work, for penguins or sea lions, or a yard broom with a wide head that sweeps at work." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen, Händen und Knien, von hell bis dunkel.", en: "Skin colour of face, arms, hands and knees, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau.", en: "Colour of the hair: black, brown, blond, red or grey." } },
    shirt: { type: "color", default: "#c0b080", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe von Hemd und Buschhut: #c0b080 Khaki, #7a8a5a Olivgrün, #b0703a Safaribraun.", en: "Colour of the shirt and the bush hat: #c0b080 khaki, #7a8a5a olive green, #b0703a safari brown." } },
    trousers: { type: "color", default: "#6a6448", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose, Gürtel und Schirmmütze: #6a6448 Oliv, #8a7a58 Sandbraun, #3a4050 Dunkelblau.", en: "Colour of the trousers, the belt and the peaked cap: #6a6448 olive, #8a7a58 sand brown, #3a4050 navy." } },
    boots: { type: "color", default: "#4a3a2a", label: { de: "Stiefel", en: "Boots" },
      describe: { de: "Farbe der Stiefel: #4a3a2a braunes Leder, #2a3a2a grüne Gummistiefel, #1e1e22 schwarz.", en: "Colour of the boots: #4a3a2a brown leather, #2a3a2a green rubber boots, #1e1e22 black." } },
  },
  presets: {
    "penguin-feeding": { label: { de: "Pinguinfütterung", en: "Penguin feeding" }, values: { headwear: "cap", legs: "trousers", tool: "bucket", boots: "#2a3a2a" } },
    safari: { label: { de: "Safari", en: "Safari" }, values: { headwear: "bushHat", legs: "shorts", tool: "bucket", shirt: "#b0703a", hairColour: "#c8a060" } },
    "head-keeper": { label: { de: "Revierleiter", en: "Head keeper" }, values: { build: "stout", headwear: "none", legs: "trousers", tool: "broom", shirt: "#7a8a5a", trousers: "#3a4050", boots: "#1e1e22", hairColour: "#9a9690", skin: "#8a5a3a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), h0 = ramp(p.trousers), s0 = ramp(p.boots);
    // Trousers and boots have no light tone, the hat is the shirt one shade darker: fewer colours keep the sheet within its palette
    const hose = { ...h0, light: h0.base }, stiefel = { ...s0, light: s0.base }, hut = { ...hemd, base: hemd.dark, light: hemd.base };
    const AUGE = stiefel.deep, k = p.build === "stout" ? 1 : 0, eimer = p.tool === "bucket", kurz = p.legs === "shorts";
    // A line of w × w blocks from x0, y0 to x1, y1 (a forearm or a broom handle)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, w = 1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), w, w, c);
    };
    // An arm hanging from the shoulder at x, y: a short sleeve, the bare arm and the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 3, hemd); b.part(x, y + 3, 2, 4, haut); };
    // A forearm from the end of the sleeve at x, y to the hand at hx, hy
    const unterarm = (b: Pixels, x: number, y: number, hx: number, hy: number) => {
      linie(b, x, y, hx, hy, haut.base, 2); b.part(hx, hy, 2, 2, haut);
    };
    // A silver fish with its head at x, y, the tail forking to the left
    const fisch = (b: Pixels, x: number, y: number) => {
      b.rect(x - 2, y, 3, 1, EIMER.light); b.set(x - 3, y - 1, EIMER.dark); b.set(x - 3, y + 1, EIMER.dark);
    };
    // The bucket, its rim from x to x + 3 in row y; voll: two fish tails above the rim; bail: the handle up to the hand
    const kuebel = (b: Pixels, x: number, y: number, voll: boolean, bail: boolean) => {
      if (voll) { b.set(x + 1, y - 1, EIMER.dark); b.set(x + 3, y - 1, EIMER.dark); }
      if (bail) { b.set(x, y - 1, EIMER.dark); b.set(x + 3, y - 1, EIMER.dark); }
      b.rect(x, y, 4, 1, EIMER.light); b.rect(x, y + 1, 4, 3, EIMER.base); b.rect(x + 1, y + 2, 2, 1, EIMER.dark);
    };
    // A broom standing on its head: the handle in column x from y0 down, the head 5 wide on the floor (rows 28 to 30)
    const besen = (b: Pixels, x: number, y0: number) => {
      b.rect(x, y0, 1, 28 - y0, HOLZ.base); b.rect(x - 2, 28, 5, 1, HOLZ.base); b.rect(x - 2, 29, 5, 2, BORSTE.base);
    };
    // The broom head on the floor from x, sloping handle up to the hands at hx, hy
    const kehren = (b: Pixels, x: number, hx: number, hy: number) => {
      linie(b, hx, hy, x + 2, 27, HOLZ.base); b.rect(x, 28, 5, 1, HOLZ.base); b.rect(x, 29, 5, 2, BORSTE.base);
    };
    // Hair and headwear on a head whose left column is x and width w; seite: seen from the side (facing right)
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, p.headwear === "none" ? haar : { ...haar, light: haar.base }, true);
      if (p.headwear === "none") { b.rect(x + 2, 4 + y, w - 4, 1, haar.light); return; }
      if (p.headwear === "cap") {
        // The peaked cap is in the trouser colour, the peak points forward
        if (seite) { b.part(x - 1, 3 + y, w, 3, hose, true); b.rect(x + w - 1, 5 + y, 3, 1, hose.deep); }
        else { b.part(x - 1, 3 + y, w + 2, 3, hose, true); if (!hinten) b.rect(x + 1, 5 + y, w - 2, 1, hose.deep); }
        return;
      }
      // The bush hat: a rounded crown with a dark band and a wide brim whose ends droop on both sides
      const l = seite ? x - 2 : x - 3, r = seite ? x + w + 1 : x + w + 2;
      b.part(x + 1, 2 + y, w - 2, 3, hut, true); b.rect(x + 1, 4 + y, w - 2, 1, hose.deep);
      b.rect(l + 1, 5 + y, r - l - 1, 1, hut.dark); b.set(l, 6 + y, hut.dark); b.set(r, 6 + y, hut.dark);
    };
    // The torso from x, y, w wide down to the hips: the shirt with pocket and badge in front, the belt
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      b.part(x, y, w, 7, hemd);
      b.rect(x, y + 7, w, 1, hose.deep);
      if (vorn) {
        b.rect(mitte - 1, y, 2, 1, haut.base); b.set(mitte, y + 2, hemd.dark); b.set(mitte, y + 4, hemd.dark);
        b.rect(mitte + 2, y + 2, 2, 2, hemd.dark); b.set(mitte - 3, y + 2, ABZEICHEN);
      }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp, s: Ramp) => {
        if (kurz) { b.part(x, 24, 3, 2, r); b.part(x, 26, 3, 2, haut); b.part(x, 28, 4, 3, s); }
        else { b.part(x, 24, 3, 3, r); b.part(x, 27, 3, 1, s); b.part(x, 28, 4, 3, s); }
      };
      bein(10 - schritt, { ...hose, base: hose.dark }, { ...stiefel, base: stiefel.dark });
      bein(11 + schritt, hose, stiefel);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, 0);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      haare(b, 9, 9, hub, true, false);
      if (!arbeit) {
        if (!eimer) {
          // The broom stands upright before the body, the hand grips it at the hip
          besen(b, 19, 7 + hub);
          b.part(11, 16 + hub, 2, 3, hemd); b.part(13, 19 + hub, 5, 2, haut); b.part(18, 18 + hub, 2, 3, haut);
          return b;
        }
        arm(b, 11, 16 + hub);
        kuebel(b, 10, 24 + hub, true, true);
        return b;
      }
      b.part(11, 16, 2, 3, hemd);
      if (eimer) {
        // Feeding: reach into the bucket before the feet, take a fish, throw it up and forward, the arm follows through
        kuebel(b, 17, 27, f !== 0, false);
        const [hx, hy] = [[18, 24], [14, 21], [19, 16], [19, 15]][f];
        unterarm(b, 11, 19, hx, hy);
        if (f === 1) fisch(b, 18, 21);
        if (f === 2) fisch(b, 22, 14);
        if (f === 3) fisch(b, 22, 3);
        return b;
      }
      // Sweeping: the broom head pushes forward over the floor and back, dust flies off at the far end
      const bx = [16, 17, 18, 17][f];
      kehren(b, bx, 13, 18);
      unterarm(b, 11, 19, 13, 19);
      b.part(bx - 1, 22, 2, 2, haut);
      if (f === 2) { b.set(22, 27, BORSTE.base); b.set(21, 25, BORSTE.base); }
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      const bein = (x: number, y: number) => {
        if (kurz) { b.rect(x, 25 + y, 4, 1, hose.base); b.part(x, 26 + y, 4, 2, haut); b.part(x, 28 + y, 4, 3, stiefel); }
        else { b.part(x, 25 + y, 4, 2, hose); b.part(x, 27 + y, 4, 4, stiefel); }
      };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, 5, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      const gx = hinten ? 4 : 19;
      if (!arbeit) {
        arm(b, fx, 16 + hub);
        if (!eimer) besen(b, gx, 7 + hub);
        arm(b, tx, 16 + hub);
        if (eimer) kuebel(b, tx - 1, 24 + hub, true, true);
        else b.part(hinten ? tx - 1 : tx + 1, 21 + hub, 2, 2, haut);
        return b;
      }
      arm(b, fx, 16);
      // The work arm and its tool, drawn for the front view and mirrored for the back
      const l = new Pixels(W, H), ax = 17 + k;
      if (eimer) {
        kuebel(l, 17, 27, f !== 0, false);
        l.part(ax, 16, 2, 3, hemd);
        if (f === 0) unterarm(l, ax, 19, 18, 25);
        if (f === 1) { unterarm(l, ax, 19, ax + 1, 18); fisch(l, ax + 4, 18); }
        if (f === 2) { l.part(ax, 12, 2, 4, hemd); unterarm(l, ax, 11, ax + 1, 8); fisch(l, ax + 3, 7); }
        if (f === 3) { unterarm(l, ax, 19, ax, 17); fisch(l, ax + 3, 3); }
      } else {
        // Sweeping: the broom head moves across before the feet, the hands on the handle at the chest
        const bx = [13, 15, 17, 15][f];
        kehren(l, bx, 15, 18);
        l.part(ax, 16, 2, 3, hemd); unterarm(l, ax, 19, 15, 19); l.part(bx + 1, 23, 2, 2, haut);
        if (f === 2) { l.set(20, 27, BORSTE.base); l.set(21, 25, BORSTE.base); }
      }
      b.blit(l, 0, 0, hinten);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
