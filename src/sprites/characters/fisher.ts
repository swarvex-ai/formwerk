import { hex, Pixels, ramp, type RGBA, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const ROHR = hex("#c89a58"), SCHNUR = hex("#ecece4"), POSE = hex("#d83828"), NETZ = hex("#c8b88c"), FISCH = hex("#a8bcc8");

export const fisher = defineSprite({
  id: "fisher", category: "characters",
  title: { de: "Fischer", en: "Fisher" },
  description: {
    de: "Eine Fischerin oder ein Fischer in Ölzeug und Gummistiefeln, mit Südwester oder Strickmütze, einer Angel mit Schwimmer in der Hand oder einem Kescher über der Schulter; bei der Arbeit wird die Angel ausgeworfen oder der Kescher holt einen Fisch aus dem Wasser: Statur, Kopfbedeckung, Gerät, Bart, dazu Haut-, Haar-, Ölzeug-, Mützen- und Stiefelfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A fisher in oilskins and rubber boots, with a sou'wester or a knitted cap, holding a rod with a float or carrying a landing net over the shoulder; at work the rod is cast or the net scoops a fish out of the water: build, headwear, gear, beard, plus skin, hair, oilskin, hat and boot colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "choice", options: ["souwester", "cap", "none"], default: "souwester", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { souwester: { de: "Südwester", en: "sou'wester" }, cap: { de: "Strickmütze", en: "knitted cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein Südwester aus Ölzeug mit runder Krempe, die hinten lang über den Nacken reicht, eine eng anliegende Strickmütze mit umgeschlagenem Rand, oder keine Kopfbedeckung mit kurzem Haar.", en: "An oilskin sou'wester with a round brim that reaches far down the neck at the back, a close knitted cap with a turned-up edge, or no headwear with short hair." } },
    gear: { type: "choice", options: ["rod", "net"], default: "rod", label: { de: "Gerät", en: "Gear" },
      labels: { rod: { de: "Angel", en: "rod" }, net: { de: "Kescher", en: "landing net" } },
      describe: { de: "Eine Angel mit rot-weißem Schwimmer an der Schnur, die vorn hochgehalten wird, oder ein Kescher mit Netzbeutel an einem langen Stiel über der Schulter.", en: "A rod with a red and white float on its line, held up in front, or a landing net with a mesh bag on a long pole over the shoulder." } },
    beard: { type: "choice", options: ["none", "stubble", "full"], default: "none", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, stubble: { de: "Stoppeln", en: "stubble" }, full: { de: "Vollbart", en: "full beard" } },
      describe: { de: "Kein Bart, Bartstoppeln am Kinn oder ein voller Bart an Wangen und Kinn, in der Haarfarbe.", en: "No beard, stubble on the chin, or a full beard on cheeks and chin, in the hair colour." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#6a4a32", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart: braun, schwarz, blond oder grau.", en: "Colour of hair and beard: brown, black, blond or grey." } },
    oilskin: { type: "color", default: "#e2b830", label: { de: "Ölzeug", en: "Oilskin" },
      describe: { de: "Farbe der Ölzeugjacke: meist Gelb, auch Orange, Grün oder Schwarz.", en: "Colour of the oilskin coat: mostly yellow, also orange, green or black." } },
    hatColour: { type: "color", default: "#e2b830", label: { de: "Mützenfarbe", en: "Hat colour" },
      describe: { de: "Farbe von Südwester oder Strickmütze: der Südwester meist wie das Ölzeug, die Mütze oft Dunkelblau, Rot oder Grau.", en: "Colour of the sou'wester or knitted cap: the sou'wester usually like the oilskin, the cap often navy, red or grey." } },
    boots: { type: "color", default: "#34483a", label: { de: "Stiefel", en: "Boots" },
      describe: { de: "Farbe der hohen Gummistiefel: Dunkelgrün, Schwarz oder Weiß wie auf Fischkuttern.", en: "Colour of the tall rubber boots: dark green, black, or white as on fishing boats." } },
  },
  presets: {
    fisher: { label: { de: "Fischer", en: "Fisher" }, values: { gear: "rod" } },
    trawlerman: { label: { de: "Kutterfischer", en: "Trawlerman" }, values: { gear: "net", hat: "cap", beard: "full", hairColour: "#a8a49c", oilskin: "#e06a2a", hatColour: "#2a3450", boots: "#e4e4dc" } },
    angler: { label: { de: "Angler", en: "Angler" }, values: { gear: "rod", hat: "cap", build: "slim", beard: "stubble", oilskin: "#5a6a3a", hatColour: "#8a3a30", boots: "#2a2a2c" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.oilskin), muetze = ramp(p.hatColour), stiefel = ramp(p.boots);
    const AUGE = stiefel.deep, k = p.build === "stout" ? 1 : 0, netz = p.gear === "net";
    // A line of single pixels from x0, y0 to x1, y1
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // The rod from the hand at hx, hy to its tip; the line hangs from the tip lang rows down to the float (red over white)
    const angel = (b: Pixels, hx: number, hy: number, tx: number, ty: number, lang: number) => {
      linie(b, hx, hy, tx, ty, ROHR);
      if (lang > 0) { linie(b, tx, ty + 1, tx, ty + lang, SCHNUR); b.set(tx, ty + lang + 1, POSE); b.set(tx, ty + lang + 2, SCHNUR); }
    };
    // The landing net: the pole from the hand to the near end of the hoop, the hoop five wide on row y centred on cx, the mesh bag
    // hanging below it (dark knots on the net tone, never empty inside); with fisch a fish lies in the bag
    const kescher = (b: Pixels, hx: number, hy: number, cx: number, cy: number, seite: number, fisch: boolean) => {
      linie(b, hx, hy, cx - 3 * seite, cy, ROHR);
      const reihen = [[-2, 5], [-2, 5], [-1, 3], [0, 1]] as const;
      reihen.forEach(([dx, w], i) => {
        const y = cy + 1 + i;
        if (y > H - 2) return;
        for (let x = 0; x < w; x++) b.set(cx + dx + x, y, (x + y) % 2 === 0 ? AUGE : NETZ);
      });
      b.rect(cx - 2, cy, 5, 1, ROHR);
      if (fisch) { b.rect(cx - 1, cy - 1, 3, 1, FISCH); b.set(cx + 2 * seite, cy - 2, FISCH); b.set(cx - seite, cy - 1, AUGE); }
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9); seite: seen from the side facing right
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.hat === "souwester") {
        b.part(x + 1, 3 + y, w - 2, 4, muetze, true);
        if (seite) { b.rect(x, 7 + y, w + 1, 1, muetze.dark); b.rect(x - 2, 8 + y, 4, 1, muetze.dark); b.rect(x - 3, 9 + y, 3, 1, muetze.dark); }
        else {
          b.rect(x - 1, 7 + y, w + 2, 1, muetze.dark); b.rect(x - 2, 8 + y, 2, 2, muetze.dark); b.rect(x + w, 8 + y, 2, 2, muetze.dark);
          if (hinten) b.rect(x - 1, 8 + y, w + 2, 3, muetze.dark);
        }
      } else if (p.hat === "cap") {
        b.part(x, 3 + y, w, 4, muetze, true); b.rect(x, 7 + y, w, 1, muetze.dark);
        for (let i = 1; i < w; i += 2) b.set(x + i, 7 + y, muetze.deep);
      } else b.part(x, 5 + y, w, 3, haar, true);
    };
    const bart = (b: Pixels, pts: [number, number, number, number][]) => { for (const [x, y, w, h] of pts) b.rect(x, y, w, h, p.beard === "full" ? haar.base : haar.dark); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // Carried over the shoulder, the net behind the back
      if (netz && !arbeit) kescher(b, 13, 19 + hub, 4, 6 + hub, -1, false);
      // Casting: wound back over the shoulder, upright, thrown forward, the float on the water before the feet.
      // Scooping: the net held out, dipped, in the water, lifted with a fish
      const [hx, hy] = (netz ? [[15, 15], [17, 17], [17, 19], [16, 15]] : [[11, 13], [14, 14], [17, 16], [17, 18]] as const)[f % 4];
      const [tx, ty] = ([[3, 2], [15, 1], [22, 5], [22, 11]] as const)[f % 4];
      // Wound back and upright, the rod stays behind the head
      if (arbeit && !netz && f < 2) angel(b, hx + 1, hy, tx, ty, 0);
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, stiefel); b.rect(x, 24, 3, 1, r.light); };
      bein(10 - schritt, { ...stiefel, base: stiefel.dark, light: stiefel.base });
      bein(11 + schritt, stiefel);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, jacke);
      b.rect(9 - k, 25 + hub, 6 + 2 * k, 1, jacke.dark);
      b.rect(13 + k, 17 + hub, 1, 8, jacke.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      if (p.beard !== "none") bart(b, p.beard === "full" ? [[14, 13 + hub, 3, 3], [12, 12 + hub, 2, 2]] : [[15, 14 + hub, 2, 1]]);
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) {
        if (netz) { b.part(11, 16 + hub, 2, 4, jacke); b.part(12, 19 + hub, 2, 2, haut); return b; }
        // The rod held up before the face, the butt under the forearm, the float dangling from the tip
        angel(b, 17, 18 + hub, 22, 3 + hub, 4); linie(b, 16, 19 + hub, 14, 21 + hub, ROHR);
        b.part(11, 16 + hub, 2, 3, jacke); b.part(13, 17 + hub, 3, 2, jacke); b.part(16, 17 + hub, 2, 2, haut);
        return b;
      }
      if (netz) {
        const [cx, cy] = ([[20, 9], [20, 15], [19, 26], [20, 6]] as const)[f % 4];
        kescher(b, hx + 1, hy + 1, cx, cy, 1, f === 3);
      } else {
        if (f >= 2) angel(b, hx + 1, hy, tx, ty, f === 3 ? 26 - ty : 0);
        linie(b, hx, hy + 1, hx - (tx - hx > 0 ? 2 : -1), hy + 3, ROHR);
      }
      b.part(11, 16, 2, 3, jacke);
      if (hy < 16) b.part(hx, hy + 1, 2, 16 - hy, jacke); else b.part(12, hy - 1, hx - 11, 2, jacke);
      b.part(hx, hy, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The gear hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, aussen = hinten ? -1 : 1;
      // Over the shoulder the net head peeks out beside the head; seen from behind it lies on the back
      if (netz && !arbeit && !hinten) kescher(b, tx + 1, 20 + hub, 19, 3 + hub, -1, false);
      b.part(8, 25 + links, 4, 3, stiefel); b.part(12, 25 + rechts, 4, 3, stiefel);
      b.part(8, 28 + links, 4, 3, stiefel); b.part(12, 28 + rechts, 4, 3, stiefel);
      b.rect(8, 25 + links, 4, 1, stiefel.light); b.rect(12, 25 + rechts, 4, 1, stiefel.light);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, jacke);
      b.rect(7 - k, 25 + hub, 10 + 2 * k, 1, jacke.dark);
      if (!hinten) { b.rect(9, 16 + hub, 6, 1, jacke.dark); b.rect(12, 17 + hub, 1, 8, jacke.dark); for (const y of [18, 20, 23]) b.set(11, y + hub, AUGE); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.beard !== "none") bart(b, p.beard === "full" ? [[8, 12 + hub, 1, 3], [15, 12 + hub, 1, 3], [9, 14 + hub, 6, 2]] : [[10, 14 + hub, 4, 1]]);
      } else b.rect(7, 7 + hub, 10, 7, haar.base);
      kopf(b, 7, 10, hub, false, hinten);
      // The free arm hangs at the side
      const fx = hinten ? 17 + k : 5 - k;
      b.part(fx, 16 + hub, 2, 5, jacke); b.part(fx, 21 + hub, 2, 2, haut);
      if (!arbeit) {
        if (netz && hinten) kescher(b, tx + 1, 20 + hub, 4, 7 + hub, 1, false);
        if (!netz) angel(b, tx + (hinten ? 0 : 1), 21 + hub, hinten ? 2 : 21, 3 + hub, 4);
        b.part(tx, 16 + hub, 2, 5, jacke); b.part(tx, 21 + hub, 2, 2, haut);
        return b;
      }
      if (f === 0 || (netz ? f === 3 : f === 1)) {
        // Raised over the shoulder: the rod points up past the head, the net is held up high (with the fish in frame 3)
        b.part(tx - aussen, 15, 2, 2, jacke);
        if (netz) kescher(b, tx + (hinten ? 0 : 1), 14, hinten ? 3 : 20, 4, aussen, f === 3);
        else angel(b, tx + (hinten ? 0 : 1), 14, tx + aussen * (f === 0 ? 3 : 1), 1, 0);
        b.part(tx, 14, 2, 2, haut);
        return b;
      }
      if (hinten) {
        // Thrown or dipped out in front, hidden by the body: only the rod's tip shows above the head
        if (!netz) angel(b, 12, 12, f === 2 ? 15 : 17, f === 2 ? 1 : 3, 0);
        b.part(tx, 16, 2, 5, jacke);
        return b;
      }
      // Held out before the body with both hands: the rod's line runs down to the float before the feet, the net dips to the ground
      b.part(11, 16, 2, 4, jacke);
      if (netz) kescher(b, 12, 21, 12, f === 1 ? 24 : 27, 0, false);
      else angel(b, 12, 21, 15, f === 2 ? 23 : 24, f === 2 ? 0 : 3);
      b.part(11, 20, 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
