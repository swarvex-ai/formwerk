import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const SCHLEIER = hex("#32302e"), BLECH = hex("#b4b8b8"), BLECH_DUNKEL = hex("#767a78");
const RAUCH = hex("#d4d4ce"), HOLZ = hex("#c89a58"), WABE = hex("#eab42a"), WABE_DUNKEL = hex("#a86c14");

export const beekeeper = defineSprite({
  id: "beekeeper", category: "characters",
  title: { de: "Imker", en: "Beekeeper" },
  description: {
    de: "Eine Imkerin oder ein Imker im hellen Schutzanzug mit Handschuhen und Stiefeln, mit Hut und Schleier, einer Schleierhaube oder ohne Kopfschutz, einem Smoker oder einer Wabe im Rähmchen in der Hand, auf Wunsch mit Bienen in der Luft; bei der Arbeit pafft der Smoker Rauch oder die Wabe wird zum Ansehen hochgehoben: Statur, Kopfschutz, Gerät, Bienen, dazu Haut-, Haar-, Anzug- und Handschuhfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A beekeeper in a light protective suit with gloves and boots, with a hat and veil, a veiled hood or no head cover, a smoker or a comb in its frame in hand, with bees in the air if wanted; at work the smoker puffs smoke or the comb is lifted up for a look: build, head cover, gear, bees, plus skin, hair, suit and glove colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    head: { type: "choice", options: ["hat", "hood", "none"], default: "hat", label: { de: "Kopfschutz", en: "Head cover" },
      labels: { hat: { de: "Hut mit Schleier", en: "hat and veil" }, hood: { de: "Schleierhaube", en: "veiled hood" }, none: { de: "keiner", en: "none" } },
      describe: { de: "Ein Hut mit breiter Krempe, von der ein dunkles Netz bis auf die Schultern hängt, eine runde Haube aus Anzugstoff mit einem Netzfenster vor dem Gesicht, oder kein Kopfschutz mit kurzem Haar.", en: "A hat with a wide brim from which a dark net hangs down to the shoulders, a round hood of suit cloth with a net window in front of the face, or no head cover with short hair." } },
    gear: { type: "choice", options: ["smoker", "frame"], default: "smoker", label: { de: "Gerät", en: "Gear" },
      labels: { smoker: { de: "Smoker", en: "smoker" }, frame: { de: "Wabe", en: "comb frame" } },
      describe: { de: "Ein Smoker aus Blech mit Blasebalg, der an der Seite getragen wird, oder eine Honigwabe in einem Holzrähmchen, die mit beiden Händen vor der Brust gehalten wird.", en: "A tin smoker with bellows carried at the side, or a honeycomb in a wooden frame held before the chest with both hands." } },
    bees: { type: "boolean", default: true, label: { de: "Bienen", en: "Bees" },
      describe: { de: "Drei Bienen, die um den Kopf fliegen und in jedem Bild an einer anderen Stelle sind.", en: "Three bees flying around the head, in a different place in every frame." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe des Gesichts, von hell bis dunkel; hinter dem Netz wirkt sie gestreift.", en: "Skin colour of the face, from light to dark; behind the net it looks striped." } },
    hairColour: { type: "color", default: "#6a4a32", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder grau; zu sehen ohne Kopfschutz und von hinten unter dem Hut.", en: "Colour of the hair: brown, black, blond or grey; seen without a head cover and from behind under the hat." } },
    suit: { type: "color", default: "#ecebe2", label: { de: "Anzug", en: "Suit" },
      describe: { de: "Farbe von Schutzanzug, Hut und Haube: meist Weiß, auch Beige oder Hellgrün.", en: "Colour of the protective suit, hat and hood: mostly white, also beige or pale green." } },
    gloves: { type: "color", default: "#d8b85c", label: { de: "Handschuhe und Stiefel", en: "Gloves and boots" },
      describe: { de: "Farbe der langen Stulpenhandschuhe aus Leder, die Stiefel sind etwas dunkler: meist Gelb oder Braun, auch Weiß.", en: "Colour of the long leather gauntlet gloves; the boots are a little darker: mostly yellow or brown, also white." } },
  },
  presets: {
    beekeeper: { label: { de: "Imker", en: "Beekeeper" }, values: { head: "hat", gear: "smoker" } },
    hooded: { label: { de: "Mit Haube", en: "Hooded" }, values: { head: "hood", gear: "frame", build: "stout", suit: "#e4dcc0", gloves: "#f0eee6" } },
    "old-hand": { label: { de: "Alter Hase", en: "Old hand" }, values: { head: "none", gear: "frame", bees: false, hairColour: "#a8a49c", suit: "#c8d4b4", gloves: "#8a5a34" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), anzug = ramp(p.suit), hand = ramp(p.gloves);
    const stiefel: Ramp = { deep: hand.deep, dark: hand.deep, base: hand.dark, light: hand.base };
    const AUGE = SCHLEIER, k = p.build === "stout" ? 1 : 0, wabe = p.gear === "frame";
    // The net over rows y0..y1 from x0 to x1: every second row dark from y0 on, the rows between show what is behind (or grey net)
    const netz = (b: Pixels, x0: number, x1: number, y0: number, y1: number) => {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        if ((y - y0) % 2 === 0) b.set(x, y, SCHLEIER);
        else if (b.alpha(x, y) === 0) b.set(x, y, BLECH_DUNKEL);
      }
    };
    // The smoker hanging from the hand at hx, hy (handle on top): a tin can three wide, a dark spout, bellows on the outer side
    // (two wide, one where the frame's outer ring would cut them)
    const smoker = (b: Pixels, hx: number, hy: number, seite: number) => {
      b.rect(hx, hy + 1, 3, 5, BLECH); b.rect(hx + 2, hy + 1, 1, 5, BLECH_DUNKEL); b.rect(hx, hy + 3, 3, 1, BLECH_DUNKEL);
      b.rect(hx + 1, hy, 1, 1, BLECH_DUNKEL);
      const bx = seite > 0 ? hx + 3 : Math.max(1, hx - 2), bw = seite > 0 ? Math.min(2, W - 1 - bx) : hx - bx;
      b.rect(bx, hy + 2, bw, 3, hand.deep);
    };
    // Smoke from the spout at x, y: stage 0 none, 1 a small puff, 2 a cloud, 3 the cloud drifting up and away
    const rauch = (b: Pixels, x: number, y: number, stufe: number, seite: number) => {
      if (stufe === 1) { b.rect(x, y - 2, 2, 2, BLECH_DUNKEL); b.set(x, y - 2, RAUCH); }
      if (stufe === 2) { b.rect(x - 1, y - 6, 4, 3, RAUCH); b.rect(x, y - 7, 2, 1, RAUCH); b.rect(x, y - 3, 2, 2, BLECH_DUNKEL); }
      if (stufe === 3) { b.rect(x - 1 + seite, y - 10, 3, 4, BLECH_DUNKEL); b.rect(x - 1 + seite, y - 10, 2, 3, RAUCH); b.set(x, y - 4, RAUCH); }
    };
    // The comb frame with its top left at x, y: a wooden frame seven wide and five tall whose top bar sticks out a pixel on each side,
    // the comb inside it golden with darker cells
    const rahmen = (b: Pixels, x: number, y: number, w = 7) => {
      b.rect(x - 1, y, w + 2, 1, HOLZ); b.rect(x, y + 1, 1, 4, HOLZ); b.rect(x + w - 1, y + 1, 1, 4, HOLZ); b.rect(x, y + 4, w, 1, HOLZ);
      for (let j = 1; j < 4; j++) for (let i = 1; i < w - 1; i++) b.set(x + i, y + j, (i + j) % 2 === 0 ? WABE_DUNKEL : WABE);
    };
    // Bees around the head, a honey-yellow body and a dark stripe each, in other places every frame
    const bienen = (b: Pixels, n: number) => {
      if (!p.bees) return;
      const orte = [[3, 4], [19, 2], [20, 13], [2, 11], [5, 1], [17, 6]] as const;
      for (let i = 0; i < 3; i++) { const [x, y] = orte[(n + i * 2) % orte.length]; b.set(x, y + (n % 2), WABE); b.set(x + 1, y + (n % 2), AUGE); }
    };
    // The head cover over a head whose left column is x and width w; seite: seen from the side facing right
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.head === "hat") {
        netz(b, x - 1, x + w, 8 + y, 15 + y);
        b.part(x + 1, 3 + y, w - 2, 4, anzug, true);
        b.rect(x - 3, 7 + y, w + 6, 1, anzug.dark); b.rect(x - 1, 6 + y, w + 2, 1, anzug.base);
      } else if (p.head === "hood") {
        b.part(x - 1, 4 + y, w + 2, 12, anzug, true);
        if (!hinten) {
          const fx = seite ? x + 4 : x + 1, fw = seite ? w - 4 : w - 2;
          b.part(fx, 7 + y, fw, 6, haut);
          netz(b, fx, fx + fw - 1, 8 + y, 12 + y);
          b.rect(fx, 6 + y, fw, 1, anzug.dark); b.rect(fx, 13 + y, fw, 1, anzug.dark);
          if (seite) b.set(x + 6, 11 + y, AUGE); else { b.set(x + 2, 11 + y, AUGE); b.set(x + 7, 11 + y, AUGE); }
        }
      } else b.part(x, 5 + y, w, 3, haar, true);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, stiefel); b.rect(x, 28, 4, 1, stiefel.light); };
      bein(10 - schritt, { ...anzug, base: anzug.dark, light: anzug.base });
      bein(11 + schritt, anzug);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, anzug);
      b.rect(9 - k, 24 + hub, 6 + 2 * k, 1, anzug.dark);
      b.rect(13 + k, 17 + hub, 1, 7, anzug.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub, true, false);
      bienen(b, arbeit ? f + 2 : gehen ? f : f * 3);
      // The arm: a sleeve from the shoulder and a gauntlet glove to the hand at hx, hy
      const arm = (hx: number, hy: number) => {
        if (hy < 18) b.part(hx, hy + 1, 2, 18 - hy, anzug); else b.part(12, hy - 2, Math.max(2, hx - 11), 2, anzug);
        b.part(hx, hy, 2, 2, hand);
      };
      if (!arbeit) {
        if (wabe) { rahmen(b, 15, 17 + hub, 6); b.part(13, 17 + hub, 3, 2, anzug); b.part(15, 18 + hub, 2, 2, hand); return b; }
        smoker(b, 14, 21 + hub, -1);
        b.part(12, 16 + hub, 2, 4, anzug); b.part(12, 20 + hub, 3, 2, hand);
        return b;
      }
      if (wabe) {
        // Lifted from the chest up to the eyes and lowered again
        const fy = [17, 14, 11, 14][f];
        rahmen(b, 16, fy, 6);
        arm(16, fy + 2);
        return b;
      }
      // Held out before the body; the bellows are squeezed and the spout puffs
      smoker(b, 17, 17, -1);
      rauch(b, 18, 17, f, 1);
      if (f === 1 || f === 2) b.set(15, 20, hand.deep);
      arm(16, 17);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The smoker hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k;
      b.part(8, 25 + links, 4, 3, anzug); b.part(12, 25 + rechts, 4, 3, anzug);
      b.part(8, 28 + links, 4, 3, stiefel); b.part(12, 28 + rechts, 4, 3, stiefel);
      b.rect(8, 28 + links, 4, 1, stiefel.light); b.rect(12, 28 + rechts, 4, 1, stiefel.light);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, anzug);
      b.rect(7 - k, 25 + hub, 10 + 2 * k, 1, anzug.dark);
      if (!hinten) { b.rect(12, 16 + hub, 1, 9, anzug.dark); b.rect(8, 21 + hub, 3, 2, anzug.dark); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      } else b.rect(7, 7 + hub, 10, 7, haar.base);
      kopf(b, 7, 10, hub, false, hinten);
      bienen(b, arbeit ? f + 2 : gehen ? f : f * 3);
      if (wabe) {
        // The comb before the chest, a hand on each side of it; at work it is lifted to the eyes and lowered again
        const fy = arbeit ? [18, 15, 12, 15][f] : 18 + hub;
        b.part(5 - k, 16 + hub, 2, 4, anzug); b.part(17 + k, 16 + hub, 2, 4, anzug);
        if (!hinten) rahmen(b, 8, fy);
        b.part(5 - k, Math.min(fy + 1, 19 + hub), 2, 2, hand); b.part(17 + k, Math.min(fy + 1, 19 + hub), 2, 2, hand);
        if (fy + 1 < 19 + hub) { b.part(6 - k, fy + 3, 2, 17 + hub - fy, anzug); b.part(16 + k, fy + 3, 2, 17 + hub - fy, anzug); }
        return b;
      }
      // The free arm hangs at the side
      const fx = hinten ? 17 + k : 5 - k;
      b.part(fx, 16 + hub, 2, 5, anzug); b.part(fx, 21 + hub, 2, 2, hand);
      if (!arbeit) {
        smoker(b, hinten ? tx - 1 : tx, 22 + hub, hinten ? -1 : 1);
        b.part(tx, 16 + hub, 2, 5, anzug); b.part(tx, 21 + hub, 2, 2, hand);
        return b;
      }
      // Held up beside the chest; the bellows are squeezed and the spout puffs
      const sx = hinten ? tx - 2 : tx + 1;
      smoker(b, sx, 16, hinten ? -1 : 1);
      rauch(b, sx + 1, 16, f, hinten ? -1 : 1);
      b.part(tx, 16, 2, 3, anzug); b.part(tx, 18, 2, 2, hand);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
