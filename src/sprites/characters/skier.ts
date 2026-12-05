import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = hex("#c8ccd0"), LINSE = hex("#e8a030");

export const skier = defineSprite({
  id: "skier", category: "characters",
  title: { de: "Skifahrer", en: "Skier" },
  description: {
    de: "Eine Skifahrerin oder ein Skifahrer in Skijacke und Skihose, mit Bommelmütze, Helm oder Stirnband, auf Wunsch mit Skibrille, auf zwei Skiern mit zwei Stöcken; beim Gehen gleiten die Skier im Wechsel nach vorn, bei der Arbeit stößt die Figur sich mit beiden Stöcken ab: Statur, Kopfbedeckung, Skibrille, Stöcke, dazu Haut-, Haar-, Jacken-, Hosen-, Mützen- und Skifarbe. 24 × 32 Pixel pro Bild, Skier auf der untersten Zeile.",
    en: "A skier in a ski jacket and ski trousers, with a bobble hat, a helmet or a headband, with goggles if you like, on two skis with two poles; walking, the skis glide forward in turn, at work the figure pushes off with both poles: build, headwear, goggles, poles, plus skin, hair, jacket, trouser, hat and ski colours. 24 × 32 pixels per frame, skis on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "choice", options: ["bobble", "helmet", "headband"], default: "bobble", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { bobble: { de: "Bommelmütze", en: "bobble hat" }, helmet: { de: "Helm", en: "helmet" }, headband: { de: "Stirnband", en: "headband" } },
      describe: { de: "Eine Strickmütze mit Umschlag und Bommel, ein runder Skihelm, der auch den Hinterkopf deckt, oder ein Stirnband über den Ohren, über dem die Haare zu sehen sind.", en: "A knitted hat with a turned-up cuff and a bobble, a round ski helmet that also covers the back of the head, or a headband over the ears with the hair showing above it." } },
    goggles: { type: "choice", options: ["hat", "eyes", "none"], default: "hat", label: { de: "Skibrille", en: "Goggles" },
      labels: { hat: { de: "hochgeschoben", en: "pushed up" }, eyes: { de: "vor den Augen", en: "over the eyes" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Skibrille mit orange getöntem Glas und dunklem Band: hochgeschoben auf Mütze oder Helm, vor den Augen oder gar keine.", en: "Ski goggles with an orange-tinted lens and a dark strap: pushed up on the hat or helmet, over the eyes or none at all." } },
    poles: { type: "boolean", default: true, label: { de: "Stöcke", en: "Poles" },
      describe: { de: "Zwei Skistöcke mit dunklem Griff und einem Teller kurz über der Spitze; ohne Stöcke hängen die Hände frei.", en: "Two ski poles with a dark grip and a basket just above the tip; without poles the hands hang free." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe des Gesichts, von hell bis dunkel; die Hände stecken in Handschuhen.", en: "Skin colour of the face, from light to dark; the hands are in gloves." } },
    hairColour: { type: "color", default: "#6a4a2a", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare unter der Mütze: braun, schwarz, blond oder grau.", en: "Colour of the hair under the hat: brown, black, blond or grey." } },
    jacket: { type: "color", default: "#c83a3a", label: { de: "Jacke", en: "Jacket" },
      describe: { de: "Farbe der Skijacke und der Ärmel: #c83a3a rot, #2a6ab0 blau, #e8c020 gelb; kräftige Farben sieht man im Schnee gut.", en: "Colour of the ski jacket and its sleeves: #c83a3a red, #2a6ab0 blue, #e8c020 yellow; strong colours show well against snow." } },
    trousers: { type: "color", default: "#34384c", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Skihose: #34384c dunkelblau, #2a2a30 schwarz, #6a4a8a violett; die Skischuhe sind ein dunkler Ton davon.", en: "Colour of the ski trousers: #34384c dark blue, #2a2a30 black, #6a4a8a purple; the ski boots are a dark shade of it." } },
    hatColour: { type: "color", default: "#2a8ac0", label: { de: "Mützenfarbe", en: "Hat colour" },
      describe: { de: "Farbe von Mütze, Helm oder Stirnband und der Handschuhe; der Bommel ist ein heller Ton davon.", en: "Colour of the hat, helmet or headband and of the gloves; the bobble is a light shade of it." } },
    skiColour: { type: "color", default: "#e8c020", label: { de: "Skifarbe", en: "Ski colour" },
      describe: { de: "Farbe der Skier: #e8c020 gelb, #e8e8e0 weiß, #2a2a30 schwarz.", en: "Colour of the skis: #e8c020 yellow, #e8e8e0 white, #2a2a30 black." } },
  },
  presets: {
    holiday: { label: { de: "Urlauber", en: "Holiday skier" }, values: { build: "stout", jacket: "#d0608a", hatColour: "#f0ece4", skiColour: "#2a6ab0" } },
    racer: { label: { de: "Rennläuferin", en: "Racer" }, values: { hat: "helmet", goggles: "eyes", jacket: "#e8c020", trousers: "#2a2a30", hatColour: "#d0d4d8", skiColour: "#c83a3a" } },
    "cross-country": { label: { de: "Langläufer", en: "Cross-country skier" }, values: { hat: "headband", goggles: "none", jacket: "#3a7a4a", trousers: "#2a2a30", hairColour: "#c89a50", hatColour: "#e8e0d0", skiColour: "#e8e8e0" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.jacket), hose = ramp(p.trousers), muetze = ramp(p.hatColour), ski = ramp(p.skiColour);
    const STIEFEL = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // A pole from the hand at gx, gy to the tip at tx, ty: a dark grip above the hand, a steel shaft, a dark basket two pixels above the tip
    const stock = (b: Pixels, gx: number, gy: number, tx: number, ty: number) => {
      if (!p.poles) return;
      const n = Math.max(Math.abs(tx - gx), Math.abs(ty - gy));
      for (let i = 0; i <= n; i++) b.set(gx + (tx - gx) * i / n, gy + (ty - gy) * i / n, STAHL);
      b.set(gx - (tx - gx) / n, gy - (ty - gy) / n, AUGE);
      const bx = Math.round(gx + (tx - gx) * (n - 2) / n), by = Math.round(gy + (ty - gy) * (n - 2) / n);
      b.rect(bx - 1, by, 3, 1, AUGE);
    };
    // A sleeve two pixels thick from the shoulder at sx, sy to the hand at hx, hy, with a glove in the hat colour
    const arm = (b: Pixels, sx: number, sy: number, hx: number, hy: number, ton: Ramp[keyof Ramp]) => {
      const n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1);
      for (let i = 0; i < n; i++) b.rect(Math.round(sx + (hx - sx) * i / n), Math.round(sy + (hy - sy) * i / n), 2, 2, ton);
      b.part(hx, hy, 2, 2, muetze);
    };
    // A ski seen from the side: a flat board from x0 to x1 on the bottom row, its tip curled up at the front
    const brett = (b: Pixels, x0: number, x1: number, ton: Ramp[keyof Ramp]) => {
      b.rect(x0, 30, x1 - x0 + 1, 1, ton);
      b.set(x1 + 1, 29, ton); b.set(x1 + 2, 28, ski.light);
    };
    // The headwear on a head whose left column is x and width w; seite: seen from the side, hinten: from behind
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      const m = x + Math.floor(w / 2);
      if (p.hat === "bobble") {
        b.part(x, 4 + y, w, 4, muetze, true);
        b.rect(x, 7 + y, w, 2, muetze.dark);
        b.part(m - 1 - (seite ? 1 : 0), 2 + y, 3, 2, { ...muetze, base: muetze.light, dark: muetze.base });
      } else if (p.hat === "helmet") {
        b.part(x - (seite ? 1 : 0), 3 + y, w, 6, muetze, true);
        if (seite) b.part(x - 1, 8 + y, 3, 4, muetze);
        b.rect(m - 1, 3 + y, 2, 1, muetze.light);
      } else {
        b.part(x, 5 + y, w, 3, haar, true);
        b.rect(x, 8 + y, w, 2, muetze.base);
      }
      if (p.goggles === "none") return;
      const gy = p.goggles === "eyes" ? 10 + y : p.hat === "headband" ? 8 + y : 6 + y;
      b.rect(x, gy, w, 1, AUGE);
      if (hinten) return;
      if (seite) b.rect(x + w - 3, gy, 3, 2, LINSE);
      else { b.rect(x + 1, gy, w - 2, 2, LINSE); b.set(m, gy + 1, AUGE); b.set(m - 1, gy + 1, AUGE); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? [0, 1, 1, 0][f] : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // Far ski and leg in darker tones, then the near ones; the skis slide with the feet
      brett(b, 3 - schritt, 16 - schritt, ski.dark);
      b.part(10 - schritt, 24, 3, 3, { ...hose, base: hose.dark, light: hose.base }); b.part(10 - schritt, 27, 4, 3, STIEFEL);
      brett(b, 3 + schritt, 16 + schritt, ski.base);
      b.part(11 + schritt, 24, 3, 3, hose); b.part(11 + schritt, 27, 4, 3, STIEFEL);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, jacke);
      b.rect(9 - k, 16 + hub, 6 + 2 * k, 1, jacke.light);
      b.part(9 - k, 24 + hub, 6 + 2 * k, 1, hose);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 4, haar);
      kopf(b, 9, 9, hub, true, false);
      // The near hand with its pole: planted beside the feet at rest, in stride and in the double push
      const [hx, hy, tx, ty] = (arbeit ? [[16, 17, 15, 30], [14, 20, 9, 30], [8, 22, 2, 27], [13, 19, 9, 28]]
        : gehen ? [[15, 19, 13, 30], [13, 21, 10, 30], [9, 21, 4, 28], [12, 21, 9, 29]]
        : [[12, 22, 14, 30], [12, 23, 14, 30]])[f];
      stock(b, hx, hy + 1, tx, ty);
      arm(b, 11, 16 + hub, hx - 1, hy, jacke.dark);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : arbeit ? [0, 1, 1, 0][f] : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // Two skis under the boots, seen end on: a board and, at the front, the curled tip
      for (const [x, l] of [[8, links], [12, rechts]] as const) {
        b.rect(x, 30, 4, 1, ski.base); b.rect(x, 29, 4, 1, hinten ? ski.dark : ski.light);
        b.part(x, 23 + l, 4, 3, hose); b.part(x, 26 + l, 4, 3, STIEFEL);
      }
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, jacke);
      b.rect(7 - k, 16 + hub, 10 + 2 * k, 1, jacke.light);
      if (!hinten) b.rect(12, 17 + hub, 1, 7, jacke.dark);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      } else b.rect(7, 8 + hub, 10, 5, haar.base);
      kopf(b, 7, 10, hub, false, hinten);
      // Both hands with their poles: hanging beside the body, moving in turn while walking, raised together and pushed down at work
      const hand = arbeit ? [17, 20, 22, 19][f] : 21 + hub;
      const spitze = arbeit ? [28, 30, 27, 28][f] : 30;
      for (const s of [-1, 1]) {
        const x = s < 0 ? 5 - k : 17 + k, hy = gehen ? 21 + (f === 0 ? -s : f === 2 ? s : 0) : hand;
        stock(b, x + (s < 0 ? 0 : 1), hy + 2, x + (s < 0 ? 0 : 1), spitze);
        arm(b, x, 16 + hub, x, hy, jacke.base);
      }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
