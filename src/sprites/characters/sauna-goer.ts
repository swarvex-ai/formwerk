import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#b08458"), LAUB = ramp("#5a8a3a"), BAND = hex("#4a3424");

export const saunaGoer = defineSprite({
  id: "sauna-goer", category: "characters",
  title: { de: "Saunagast", en: "Sauna-goer" },
  description: {
    de: "Ein Saunagast, barfuß, mit einem Handtuch um die Hüfte oder einem Saunatuch von der Brust bis zu den Knien, dazu ein Filzhut, ein Handtuch als Turban oder nichts auf dem Kopf; in der Hand ein Birkenquast oder ein Holzeimer mit Kelle. Bei der Arbeit schlägt die Figur sich mit dem Birkenquast über die Schulter auf den Rücken. Statur, Tuch, Kopfbedeckung, Gerät, dazu Haut-, Haar-, Tuch- und Hutfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A sauna-goer, barefoot, with a towel round the hips or a sauna towel from the chest to the knees, a felt hat, a towel turban or nothing on the head; in the hand a birch whisk or a wooden bucket with a ladle. At work they beat their back over the shoulder with the birch whisk. Build, towel, headwear, gear, plus skin, hair, towel and hat colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    towel: { type: "choice", options: ["hips", "wrap"], default: "hips", label: { de: "Tuch", en: "Towel" },
      labels: { hips: { de: "um die Hüfte", en: "round the hips" }, wrap: { de: "Saunatuch", en: "sauna wrap" } },
      describe: { de: "Ein Handtuch um die Hüfte bis über die Knie mit nacktem Oberkörper, oder ein Saunatuch, das unter den Armen von der Brust bis zu den Knien gewickelt ist.", en: "A towel round the hips down to above the knees with a bare chest, or a sauna wrap from the chest, under the arms, to the knees." } },
    hat: { type: "choice", options: ["felt", "turban", "none"], default: "felt", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { felt: { de: "Filzhut", en: "felt hat" }, turban: { de: "Handtuch-Turban", en: "towel turban" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Saunahut aus Filz mit runder Krone und schmaler Krempe, wie in finnischen Saunen, der den Kopf vor der Hitze schützt; ein hoch um das Haar gewickeltes Handtuch in der Tuchfarbe; oder nur kurzes Haar.", en: "A felt sauna hat with a round crown and a narrow brim, as in Finnish saunas, that keeps the heat off the head; a towel wound high round the hair in the towel colour; or short hair only." } },
    gear: { type: "choice", options: ["whisk", "bucket", "none"], default: "whisk", label: { de: "Gerät", en: "Gear" },
      labels: { whisk: { de: "Birkenquast", en: "birch whisk" }, bucket: { de: "Eimer", en: "bucket" }, none: { de: "keines", en: "none" } },
      describe: { de: "Ein Bündel Birkenzweige mit grünem Laub, das am Griff aus der Hand hängt; ein Holzeimer mit zwei dunklen Reifen und dem Stiel einer Kelle; oder leere Hände. Bei der Arbeit hält die Figur immer den Birkenquast, der Eimer hängt dann in der anderen Hand.", en: "A bundle of birch twigs with green leaves hanging by its grip from the hand; a wooden bucket with two dark hoops and the handle of a ladle; or empty hands. At work they always hold the birch whisk, and the bucket hangs from the other hand." } },
    skin: { type: "color", default: "#e8b494", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen und Beinen, von hell bis dunkel; in der Hitze leicht gerötet.", en: "Skin colour of face, arms and legs, from light to dark; slightly flushed in the heat." } },
    hairColour: { type: "color", default: "#6a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, blond, schwarz, rot oder grau.", en: "Colour of the hair: brown, blond, black, red or grey." } },
    towelColour: { type: "color", default: "#ecebe4", label: { de: "Tuchfarbe", en: "Towel colour" },
      describe: { de: "Farbe von Handtuch, Saunatuch und Turban: #ecebe4 Weiß, #7aa8c8 Hellblau, #c8a0a8 Altrosa.", en: "Colour of the towel, the wrap and the turban: #ecebe4 white, #7aa8c8 light blue, #c8a0a8 old rose." } },
    hatColour: { type: "color", default: "#c8b89a", label: { de: "Hutfarbe", en: "Hat colour" },
      describe: { de: "Farbe des Filzhuts: #c8b89a Naturfilz, #8a8a90 Grau, #a83a30 Rot.", en: "Colour of the felt hat: #c8b89a natural felt, #8a8a90 grey, #a83a30 red." } },
  },
  presets: {
    "finnish-sauna": { label: { de: "Finnische Sauna", en: "Finnish sauna" }, values: { hat: "felt", gear: "whisk" } },
    spa: { label: { de: "Wellness", en: "Spa" }, values: { towel: "wrap", hat: "turban", gear: "none", towelColour: "#c8a0a8", hairColour: "#2a2420", skin: "#c08a64" } },
    "bath-house": { label: { de: "Badehaus", en: "Bath house" }, values: { build: "stout", hat: "none", gear: "bucket", towelColour: "#7aa8c8", hairColour: "#8a8a8a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), tuch = ramp(p.towelColour), hut = ramp(p.hatColour);
    const AUGE = haar.deep, k = p.build === "stout" ? 1 : 0;
    const hinterHaut: Ramp = { ...haut, light: haut.base, base: haut.dark, dark: haut.deep };
    // A line two pixels wide from x0, y0 to x1, y1 (an arm)
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) {
        const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
        b.set(x, y, haut.base); b.set(x + 1, y, haut.dark);
      }
    };
    // The birch whisk: a wooden grip two pixels long from the hand at hx, hy and a leafy bundle beyond it, in direction dx, dy (-1, 0 or 1)
    const quast = (b: Pixels, hx: number, hy: number, dx: number, dy: number) => {
      b.set(hx + dx, hy + dy, HOLZ.dark); b.set(hx + 2 * dx, hy + 2 * dy, HOLZ.dark);
      const cx = hx + 4 * dx, cy = hy + 4 * dy;
      const blatt = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-1, 1], [1, -1], [-1, -1], [1, 1], [dx * 2, dy * 2], [dx * 2 - dy, dy * 2 + dx], [dx * 2 + dy, dy * 2 - dx]];
      for (const [i, j] of blatt) b.set(cx + i, cy + j, (i * dy - j * dx) > 0 || i + j > 1 ? LAUB.dark : LAUB.base);
      b.set(cx - dx, cy - dy, LAUB.light);
    };
    // The gear held in a hand whose left column is hx and whose lowest row is hy
    const geraet = (b: Pixels, hx: number, hy: number, quastErlaubt = true) => {
      if (p.gear === "whisk" && quastErlaubt) quast(b, hx, hy, 0, 1);
      else if (p.gear === "bucket") {
        // A bucket six wide on a handle from the hand, two dark hoops, the ladle's handle standing up out of it
        b.set(hx - 1, hy, BAND); b.set(hx + 2, hy, BAND);
        b.part(hx - 2, hy + 1, 6, 4, HOLZ); b.rect(hx - 2, hy + 2, 6, 1, BAND); b.rect(hx - 1, hy + 4, 4, 1, BAND);
        b.set(hx + 3, hy - 1, HOLZ.dark); b.set(hx + 3, hy, HOLZ.dark);
      }
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9)
    const kopf = (b: Pixels, x: number, w: number, y: number) => {
      if (p.hat === "felt") {
        b.part(x + 1, 2 + y, w - 2, 6, hut, true);
        b.rect(x - 1, 7 + y, w + 2, 1, hut.dark);
      } else if (p.hat === "turban") {
        b.part(x, 3 + y, w, 5, tuch, true);
        b.part(x + 2, 2 + y, w - 4, 2, tuch);
        b.rect(x + 1, 5 + y, w - 2, 1, tuch.dark);
      } else b.part(x, 5 + y, w, 3, haar, true);
    };
    // Torso and towel between columns x and x + w - 1; vorn: the front
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean) => {
      b.part(x, 16 + y, w, 6, haut);
      if (p.towel === "wrap") {
        b.part(x, 18 + y, w, 9, tuch);
        if (vorn) { b.set(x + w - 3, 18 + y, tuch.dark); b.set(x + w - 3, 19 + y, tuch.dark); }
      } else {
        if (vorn) { b.rect(x + 2, 18 + y, 2, 1, haut.dark); b.rect(x + w - 4, 18 + y, 2, 1, haut.dark); b.set(x + w / 2, 20 + y, haut.dark); }
        b.part(x, 21 + y, w, 6, tuch);
        if (vorn) { b.rect(x + w - 3, 21 + y, 1, 6, tuch.dark); b.set(x + w - 4, 21 + y, tuch.dark); }
      }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // At work the bucket hangs from the far hand behind the back
      if (arbeit) geraet(b, 7 - k, 22, false);
      const bein = (x: number, r: Ramp) => { b.part(x + 1, 24, 2, 5, r); b.part(x + 1, 29, 4, 2, r); };
      bein(10 - schritt, hinterHaut);
      bein(11 + schritt, haut);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 6, haut);
      if (p.towel === "wrap") b.part(9 - k, 18 + hub, 6 + 2 * k, 9, tuch);
      else b.part(9 - k, 21 + hub, 6 + 2 * k, 6, tuch);
      // Whisking: the near hand swings up before the face, back over the head and down behind the neck, the bundle beats the back
      const [hx, hy, dx, dy] = ([[18, 9, 0, -1], [12, 4, -1, 0], [10, 11, -1, 1], [11, 7, -1, 1]] as const)[f % 4];
      if (arbeit) arm(b, 12, 16, hx, hy + 2);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub);
      if (!arbeit) {
        b.part(12, 16 + hub, 2, 5, haut); b.part(12, 21 + hub, 2, 2, haut);
        geraet(b, 12, 23 + hub);
        return b;
      }
      quast(b, hx, hy, dx, dy);
      b.part(hx, hy, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The gear hand is on the right as seen from the front, on the left from behind; the whisking arm on the other side
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k, aussen = hinten ? 1 : -1;
      b.part(9, 24 + links, 3, 5, haut); b.part(12, 24 + rechts, 3, 5, haut);
      b.part(8, 29 + links, 4, 2, haut); b.part(12, 29 + rechts, 4, 2, haut);
      // Whisking: the bundle swings up beside the head, over it, and down onto the shoulder
      const [ax, ay, wx, wy] = ([[fx + aussen, 7, 0, -1], [fx, 4, -aussen, 0], [fx, 7, 0, 1], [fx, 4, -aussen, 0]] as const)[f % 4];
      rumpf(b, 7 - k, 10 + 2 * k, hub, !hinten);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(11, 13 + hub, 2, 1, haut.dark);
      } else if (p.hat === "turban") b.rect(7, 8 + hub, 10, 3, haar.base);
      else b.rect(7, 7 + hub, 10, 7, haar.base);
      kopf(b, 7, 10, hub);
      b.part(tx, 16 + hub, 2, 5, haut); b.part(tx, 21 + hub, 2, 2, haut);
      geraet(b, tx, 23 + hub, !arbeit);
      if (!arbeit) { b.part(fx, 16 + hub, 2, 5, haut); b.part(fx, 21 + hub, 2, 2, haut); return b; }
      arm(b, fx, 16, ax, ay + 2);
      quast(b, ax, ay, wx, wy);
      b.part(ax, ay, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
