import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622"), HOLZ = hex("#8a6a42"), KARTE = hex("#e8e0c4");

export const hiker = defineSprite({
  id: "hiker", category: "characters",
  title: { de: "Wanderin", en: "Hiker" },
  description: {
    de: "Eine Wanderin oder ein Wanderer im Anorak, mit einem großen Trekkingrucksack, der hinter dem Kopf aufragt, oder einem kleinen Tagesrucksack, mit Bommelmütze, Sonnenhut oder ohne Hut, in langer Hose oder kurzer Hose mit Wandersocken und Wanderschuhen, auf Wunsch mit Wanderstock; bei der Arbeit faltet die Figur eine Wanderkarte vor dem Bauch auf und liest darin: Statur, Rucksack, Kopfbedeckung, Hose, Wanderstock, dazu Haut-, Haar-, Anorak-, Rucksack-, Mützen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A hiker in an anorak, with a big trekking pack that rises behind the head or a small daypack, with a bobble hat, a sun hat or no hat, in long trousers or shorts with hiking socks and boots, with a walking stick if you like; at work the figure unfolds a map before the belly and reads it: build, pack, headwear, legs, walking stick, plus skin, hair, anorak, pack, hat and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    pack: { type: "choice", options: ["trekking", "daypack"], default: "trekking", label: { de: "Rucksack", en: "Pack" },
      labels: { trekking: { de: "Trekkingrucksack", en: "trekking pack" }, daypack: { de: "Tagesrucksack", en: "daypack" } },
      describe: { de: "Ein großer Trekkingrucksack vom Hinterkopf bis zur Hüfte, mit Deckel und Außentasche, der von vorn neben dem Kopf zu sehen ist, oder ein kleiner Tagesrucksack zwischen den Schulterblättern; von vorn zeigen beide ihre Schultergurte.", en: "A big trekking pack from the back of the head to the hips, with a lid and an outer pocket, seen beside the head from the front, or a small daypack between the shoulder blades; from the front both show their shoulder straps." } },
    hat: { type: "choice", options: ["bobble", "sun", "none"], default: "bobble", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { bobble: { de: "Bommelmütze", en: "bobble hat" }, sun: { de: "Sonnenhut", en: "sun hat" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Strickmütze mit Umschlag und hellem Bommel, ein Sonnenhut mit breiter Krempe rundum, oder keine Kopfbedeckung, dann sind kurze Haare zu sehen.", en: "A knitted hat with a turned-up cuff and a light bobble, a sun hat with a wide brim all round, or no headwear, then short hair shows." } },
    legs: { type: "choice", options: ["trousers", "shorts"], default: "trousers", label: { de: "Hose", en: "Legs" },
      labels: { trousers: { de: "lange Hose", en: "trousers" }, shorts: { de: "kurze Hose", en: "shorts" } },
      describe: { de: "Eine lange Wanderhose bis zu den Schuhen, oder eine kurze Hose bis über die Knie mit nackten Knien und hellen Wandersocken über den Schuhen.", en: "Long hiking trousers down to the boots, or shorts to above the knees with bare knees and light hiking socks above the boots." } },
    stick: { type: "boolean", default: true, label: { de: "Wanderstock", en: "Walking stick" },
      describe: { de: "Ein hölzerner Wanderstock in einer Hand, länger als der halbe Körper; beim Gehen setzt die Spitze vor und zurück, beim Kartenlesen lehnt er an der Schulter.", en: "A wooden walking stick in one hand, longer than half the body; walking, its tip swings forward and back, while reading the map it leans on the shoulder." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Händen und, bei kurzer Hose, Knien, von hell bis dunkel.", en: "Skin colour of face, hands and, with shorts, knees, from light to dark." } },
    hairColour: { type: "color", default: "#6a4428", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond, rot oder grau.", en: "Colour of the hair: brown, black, blond, red or grey." } },
    jacket: { type: "color", default: "#c8402e", label: { de: "Anorak", en: "Anorak" },
      describe: { de: "Farbe von Anorak und Ärmeln, meist kräftig, damit man gesehen wird: #c8402e rot, #2a6a8a blau, #d8a020 gelb, #4a6a3a oliv.", en: "Colour of the anorak and sleeves, usually bright so the hiker is seen: #c8402e red, #2a6a8a blue, #d8a020 yellow, #4a6a3a olive." } },
    packColour: { type: "color", default: "#3a5a4a", label: { de: "Rucksackfarbe", en: "Pack colour" },
      describe: { de: "Farbe des Rucksacks und seiner Gurte: #3a5a4a dunkelgrün, #2a3a5a dunkelblau, #5a4a3a braun, #3a3a3e grau.", en: "Colour of the pack and its straps: #3a5a4a dark green, #2a3a5a navy, #5a4a3a brown, #3a3a3e grey." } },
    hatColour: { type: "color", default: "#2a6a8a", label: { de: "Mützenfarbe", en: "Hat colour" },
      describe: { de: "Farbe von Mütze oder Sonnenhut; der Bommel ist ein heller Ton davon. Ein Sonnenhut ist oft beige: #c8b48a.", en: "Colour of the bobble hat or the sun hat; the bobble is a light shade of it. A sun hat is often beige: #c8b48a." } },
    trousers: { type: "color", default: "#5a5a48", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der langen oder kurzen Hose: #5a5a48 khaki, #3a3a40 anthrazit, #6a5038 braun. Die Wanderschuhe sind ein dunkler Ton davon.", en: "Colour of the trousers or shorts: #5a5a48 khaki, #3a3a40 charcoal, #6a5038 brown. The boots are a dark shade of it." } },
  },
  presets: {
    "long-trail": { label: { de: "Weitwanderweg", en: "Long trail" }, values: { pack: "trekking", hat: "bobble", legs: "trousers", stick: true } },
    "day-walk": { label: { de: "Tagesausflug", en: "Day walk" }, values: { pack: "daypack", hat: "sun", legs: "shorts", stick: false, jacket: "#2a6a8a", hatColour: "#c8b48a", trousers: "#6a5038" } },
    "alpine-club": { label: { de: "Alpenverein", en: "Alpine club" }, values: { build: "stout", pack: "daypack", hat: "none", legs: "shorts", stick: true, jacket: "#4a6a3a", packColour: "#5a4a3a", hairColour: "#a8a49c" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.jacket), sack = ramp(p.packColour), muetze = ramp(p.hatColour), hose = ramp(p.trousers);
    const STIEFEL = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, WEG = jacke.base;
    const k = p.build === "stout" ? 1 : 0, gross = p.pack === "trekking", kurz = p.legs === "shorts";
    // A leg from the hip at x, y: trousers down to the boot, or shorts over a bare knee and a sock
    const bein = (b: Pixels, x: number, y: number, w: number, r: Ramp) => {
      if (kurz) { b.part(x, y, w, 2, r); b.part(x, y + 2, w, 1, haut); b.rect(x, y + 3, w, 1, KARTE); }
      else b.part(x, y, w, 4, r);
      b.part(x, y + 4, w + (w === 3 ? 1 : 0), 2, STIEFEL);
      b.rect(x, y + 6, w + (w === 3 ? 1 : 0), 1, STIEFEL.deep);
    };
    // The headwear on a head whose left column is x and width w; seite: seen from the side (facing right)
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean) => {
      const m = x + Math.floor(w / 2);
      if (p.hat === "bobble") {
        b.part(x, 4 + y, w, 4, muetze, true);
        b.rect(x, 7 + y, w, 2, muetze.dark);
        b.part(m - 1 - (seite ? 1 : 0), 2 + y, 3, 2, { ...muetze, base: muetze.light, dark: muetze.base });
      } else if (p.hat === "sun") {
        b.part(x + 1, 4 + y, w - 2, 3, muetze, true);
        b.rect(x + 1, 6 + y, w - 2, 1, muetze.dark);
        b.part(x - 2, 7 + y, w + 4, 1, muetze);
      } else {
        b.part(x, 4 + y, w, 3, haar, true);
        b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      }
    };
    // The trekking pack seen from behind: lid, body and an outer pocket, over the back from the head down
    const sackHinten = (b: Pixels, x: number, w: number, y: number) => {
      if (gross) {
        b.part(x, 11 + y, w, 15, sack);
        b.rect(x, 11 + y, w, 2, sack.light);
        b.part(x + 2, 19 + y, w - 4, 5, sack);
        b.rect(x + 2, 19 + y, w - 4, 1, sack.dark);
      } else {
        b.part(x + 1, 17 + y, w - 2, 7, sack, true);
        b.rect(x + 2, 20 + y, w - 4, 1, sack.dark);
      }
    };
    // An arm from the shoulder at x, y down in the anorak sleeve to the hand
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 6, jacke); b.part(x, y + 6, 2, 2, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      bein(b, 10 - schritt, 24, 3, { ...hose, base: hose.dark, light: hose.base });
      bein(b, 11 + schritt, 24, 3, hose);
      // The pack hangs behind the back; the trekking pack rises behind the head
      if (gross) { b.part(4 - k, 9 + hub, 6, 16, sack); b.rect(4 - k, 9 + hub, 6, 2, sack.light); b.part(3 - k, 16 + hub, 2, 6, sack); }
      else b.part(6 - k, 16 + hub, 4, 7, sack, true);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, jacke);
      b.rect(9 - k, 16 + hub, 6 + 2 * k, 1, jacke.light);
      b.rect(10 - k, 17 + hub, 1, 5, sack.dark);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub, true);
      if (arbeit) {
        // Reading the map: both forearms forward, the map ahead of the chest opens and closes
        const auf = [0, 1, 2, 1][f];
        if (p.stick) for (let i = 0; i < 13; i++) b.set(8 + Math.floor(i / 4), 17 + i, HOLZ);
        b.part(11, 16, 2, 4, jacke); b.part(13, 18, 2, 2, jacke);
        b.rect(15, 16 - auf, 3, 4 + auf, KARTE); b.rect(16, 17 - auf, 1, 2 + auf, WEG);
        b.part(15, 18, 2, 2, haut);
        return b;
      }
      // The near arm swings with the stride; the stick's tip goes forward and back
      const s = gehen ? [1, 0, -1, 0][f] : 0;
      arm(b, 11 + s, 16 + hub);
      if (p.stick) {
        const tx = 15 + 2 * s, hx = 12 + s, hy = 21 + hub;
        for (let i = 0; i <= 8; i++) b.set(Math.round(hx + (tx - hx) * i / 8), hy + i, HOLZ);
        b.set(hx, hy - 1, HOLZ);
      }
      b.part(11 + s, 22 + hub, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The stick hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, sx = hinten ? tx : tx + 1;
      bein(b, 8, 24 + links, 4, hose); bein(b, 12, 24 + rechts, 4, hose);
      // The trekking pack shows beside the head from the front
      if (gross && !hinten) b.part(5 - k, 9 + hub, 14 + 2 * k, 8, sack);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, jacke);
      b.rect(7 - k, 16 + hub, 10 + 2 * k, 1, jacke.light);
      if (!hinten) {
        b.rect(12, 17 + hub, 1, 7, jacke.dark);
        for (const x of [9 - k, 15 + k]) b.rect(x, 16 + hub, 1, 6, sack.dark);
      }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.hat !== "bobble") for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, 5, haar.base);
      kopf(b, 7, 10, hub, false);
      if (hinten) sackHinten(b, 6 - k, 12 + 2 * k, hub);
      if (!arbeit) {
        // Both arms hang at the sides
        arm(b, hinten ? 17 + k : 5 - k, 16 + hub);
        arm(b, tx, 16 + hub);
        if (p.stick) b.rect(sx, 19 + hub + (gehen ? [0, 1, 2, 1][f] : 0), 1, 11 - (gehen ? [0, 1, 2, 1][f] : 0), HOLZ);
        if (p.stick) b.rect(sx, 21 + hub, 1, 1, haut.base);
        return b;
      }
      if (p.stick) b.rect(sx + (hinten ? -1 : 1), 14, 1, 16, HOLZ);
      if (!hinten) {
        // Both hands hold the map before the belly; it unfolds and folds again
        const auf = [0, 1, 2, 1][f], mx = 9 - auf, mw = 6 + 2 * auf;
        b.part(tx, 16, 2, 5, jacke); b.part(5 - k, 16, 2, 5, jacke);
        b.rect(mx, 18, mw, 4, KARTE);
        b.rect(mx + 1, 19, mw - 2, 1, WEG); b.rect(mx + 2, 20, 2, 1, WEG);
        b.part(mx - 1, 19, 2, 2, haut); b.part(mx + mw - 1, 19, 2, 2, haut);
      } else {
        // From behind both elbows move out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 4, jacke); b.part(17 + k + e, 16, 2, 4, jacke);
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
