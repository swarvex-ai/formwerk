import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a18"), TEIG = hex("#f0dcae"), KRUSTE = hex("#c08a48"), ROT = hex("#c23a2a");

export const pizzaiolo = defineSprite({
  id: "pizzaiolo", category: "characters",
  title: { de: "Pizzabäcker", en: "Pizzaiolo" },
  description: {
    de: "Eine Pizzabäckerin oder ein Pizzabäcker in Hemd und Schürze: bei der Arbeit wirft die Figur einen Teigfladen in die Luft und fängt ihn wieder, oder schiebt eine Pizza auf dem Holzschieber vor und zurück; Statur, Kopfbedeckung (Papiermütze, Kochmütze, Kopftuch oder keine), Halstuch, Schnurrbart, Arbeit, dazu Haut-, Haar-, Hemd-, Schürzen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A pizzaiolo in a shirt and an apron: at work they toss a disc of dough into the air and catch it again, or push a pizza on a wooden peel forward and back; build, headwear (paper cap, toque, bandana or none), neckerchief, moustache, task, plus skin, hair, shirt, apron and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hat: { type: "choice", options: ["paper", "toque", "bandana", "none"], default: "paper", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { paper: { de: "Papiermütze", en: "paper cap" }, toque: { de: "Kochmütze", en: "toque" }, bandana: { de: "Kopftuch", en: "bandana" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein niedriges gefaltetes Schiffchen aus Papier in der Hemdfarbe, eine hohe Kochmütze in der Hemdfarbe, ein rotes Kopftuch mit Knoten im Nacken oder nur die Haare.", en: "A low folded paper cap in the shirt colour, a tall toque in the shirt colour, a red bandana knotted at the nape, or bare hair." } },
    neckerchief: { type: "boolean", default: true, label: { de: "Halstuch", en: "Neckerchief" },
      describe: { de: "An: ein rotes Halstuch, vorn zu einem kleinen Dreieck geknotet. Aus: offener Kragen.", en: "On: a red neckerchief knotted into a small triangle at the front. Off: an open collar." } },
    moustache: { type: "boolean", default: true, label: { de: "Schnurrbart", en: "Moustache" },
      describe: { de: "An: ein breiter Schnurrbart in der Haarfarbe über dem Mund. Aus: glatt rasiert.", en: "On: a broad moustache in the hair colour above the mouth. Off: clean-shaven." } },
    task: { type: "choice", options: ["toss", "peel"], default: "toss", label: { de: "Arbeit", en: "Task" },
      labels: { toss: { de: "Teig werfen", en: "toss dough" }, peel: { de: "Pizza einschießen", en: "work the peel" } },
      describe: { de: "Was die Figur bei der Arbeit tut: einen hellen Teigfladen mit beiden Händen bis vor die Stirn werfen und wieder fangen, oder eine Pizza auf dem Holzschieber vorschieben und zurückziehen, wie am Ofen.", en: "What the figure does at work: toss a pale disc of dough up to the brow with both hands and catch it again, or push a pizza forward on the wooden peel and pull it back, as at the oven." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen und Händen, von hell bis dunkel.", en: "Skin colour of face, arms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#2a2020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Schnurrbart: #2a2020 schwarz, #5a4232 braun, #b0b0ac grau.", en: "Colour of the hair and moustache: #2a2020 black, #5a4232 brown, #b0b0ac grey." } },
    shirt: { type: "color", default: "#eeeae2", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des kurzärmeligen Hemdes, der Papiermütze und der Kochmütze: #eeeae2 weiß, #2a2a2e schwarz.", en: "Colour of the short-sleeved shirt, the paper cap and the toque: #eeeae2 white, #2a2a2e black." } },
    apronColour: { type: "color", default: "#d4ccbc", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe der langen Schürze: #d4ccbc ungebleicht, #eeeae2 weiß, #2e6a3a grün, #8a2a24 rot.", en: "Colour of the long apron: #d4ccbc unbleached, #eeeae2 white, #2e6a3a green, #8a2a24 red." } },
    trousers: { type: "color", default: "#3a3a40", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe sind ein dunkler Ton davon.", en: "Colour of the trousers; the shoes are a dark shade of it." } },
  },
  presets: {
    napoletano: { label: { de: "Neapolitaner", en: "Napoletano" }, values: { hat: "paper", neckerchief: true, moustache: true, task: "toss" } },
    "oven-master": { label: { de: "Meister am Ofen", en: "Oven master" }, values: { build: "slim", hat: "toque", neckerchief: false, task: "peel", hairColour: "#b0b0ac" } },
    "street-pizza": { label: { de: "Pizza auf die Hand", en: "Street pizza" }, values: { build: "slim", hat: "bandana", neckerchief: false, moustache: false, skin: "#8a5a3a", shirt: "#2a2a2e", apronColour: "#2e6a3a", trousers: "#4a4038" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schuerze = ramp(p.apronColour), hose = ramp(p.trousers);
    const SCHUHE: Ramp = { deep: AUGE, dark: AUGE, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, werfen = p.task === "toss", hut = p.hat;
    // The dough disc, w wide: pale on top, the crust tone along its lower edge
    const fladen = (b: Pixels, x: number, y: number, w: number) => { b.rect(x, y, w, 1, TEIG); b.rect(x, y + 1, w, 1, KRUSTE); };
    // The peel's blade with a pizza on it: wood below, the red sauce with a pale rim on top
    const pizza = (b: Pixels, x: number, y: number, w: number) => {
      b.rect(x, y + 2, w, 1, KRUSTE); b.rect(x, y + 1, w, 1, TEIG); b.rect(x + 1, y, w - 2, 1, ROT); b.set(x + 2, y + 1, ROT);
    };
    // Headwear on a head whose left column is x and width w; seite: seen from the side (facing right)
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 7 + y, w, 2, haar);
      if (hinten) b.part(x, 7 + y, w, 5, haar, true);
      if (hut === "toque") { b.part(x - 1, 2 + y, w + 2, 5, hemd, true); b.rect(x, 7 + y, w, 1, hemd.dark); return; }
      if (hut === "paper") {
        // A folded boat cap: low, with a point in the middle (front view) or long with a point at each end (side view)
        if (seite) { b.part(x, 5 + y, w, 2, hemd); b.set(x - 1, 6 + y, hemd.dark); b.set(x + w, 6 + y, hemd.base); b.rect(x + 2, 4 + y, w - 4, 1, hemd.light); }
        else { b.part(x, 5 + y, w, 2, hemd); b.rect(x + 2, 4 + y, w - 4, 1, hemd.light); b.rect(x, 6 + y, w, 1, hemd.dark); }
      } else if (hut === "bandana") {
        b.rect(x, 5 + y, w, 3, ROT); b.rect(x + 1, 4 + y, w - 2, 1, ROT); b.rect(x, 7 + y, w, 1, haar.dark);
        if (seite) { b.rect(x - 1, 8 + y, 1, 2, ROT); b.set(x - 2, 9 + y, ROT); }
        else if (hinten) { b.rect(x + w / 2 - 1, 8 + y, 2, 1, ROT); b.rect(x + w / 2 - 1, 9 + y, 1, 2, ROT); }
      } else b.part(x, 5 + y, w, 3, haar, true);
    };
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 2, hemd); b.part(x, y + 2, 2, 5, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 5, r); b.part(x, 29, 4, 2, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, hemd);
      b.part(10 - k, 17 + hub, 4 + 2 * k, 11, schuerze);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (p.moustache) { b.rect(15, 13 + hub, 3, 1, haar.dark); b.set(15, 14 + hub, haar.dark); }
      else b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (p.neckerchief) { b.rect(13 + k, 16 + hub, 2, 1, ROT); b.set(14 + k, 17 + hub, ROT); }
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) { arm(b, 11 + schwung, 16 + hub); return b; }
      if (werfen) {
        // The forearm reaches forward: the disc on the hand at the chest, before the face, high above the head, caught again
        const hand = [19, 13, 12, 15][f], teig = [17, 11, 2, 13][f];
        b.part(11, 16, 2, 2, hemd); b.part(13, 17, 2, 2, haut);
        b.part(15, Math.min(hand, 17), 2, Math.abs(hand - 17) + 2, haut);
        b.part(17, hand, 2, 2, haut);
        fladen(b, f === 2 ? 18 : 17, teig, f === 2 ? 3 : 5);
        return b;
      }
      // Both hands on the long handle; the peel goes forward and back with the pizza on its blade
      const v = [0, 1, 2, 1][f];
      b.part(11, 16, 2, 2, hemd); b.part(12, 18, 3, 2, haut);
      b.rect(13, 20, 3 + v, 1, KRUSTE);
      pizza(b, 16 + v, 18, 5);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 24 + links, 4, 5, hose); b.part(12, 24 + rechts, 4, 5, hose);
      b.part(8, 29 + links, 4, 2, SCHUHE); b.part(12, 29 + rechts, 4, 2, SCHUHE);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, hemd);
      if (!hinten) {
        b.part(8 - k, 17 + hub, 8 + 2 * k, 11, schuerze);
        b.rect(8 - k, 17 + hub, 1, 1, schuerze.dark); b.rect(15 + k, 17 + hub, 1, 1, schuerze.dark);
      } else b.rect(7 - k, 21 + hub, 10 + 2 * k, 1, schuerze.base);
      b.part(7, 7 + hub, 10, 9, haut, true);
      if (!hinten) {
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(11, 12 + hub, 2, 1, haut.dark);
        if (p.moustache) { b.rect(9, 13 + hub, 6, 1, haar.dark); b.set(9, 14 + hub, haar.dark); b.set(14, 14 + hub, haar.dark); }
        else b.rect(11, 14 + hub, 2, 1, haut.dark);
        if (p.neckerchief) { b.rect(9, 16 + hub, 6, 1, ROT); b.rect(11, 17 + hub, 2, 1, ROT); }
      } else if (p.neckerchief) b.rect(8, 16 + hub, 8, 1, ROT);
      kopf(b, 7, 10, hub, false, hinten);
      if (!arbeit) {
        arm(b, 5 - k, 16 + hub + (gehen && f === 2 ? 1 : 0)); arm(b, 17 + k, 16 + hub + (gehen && f === 0 ? 1 : 0));
        return b;
      }
      if (hinten) {
        // From behind the elbows go out and in (toss: up beside the head)
        const e = [0, 1, 0, 1][f], hoch = werfen ? [0, 4, 6, 2][f] : 0;
        for (const [x, s] of [[5 - k, -1], [17 + k, 1]] as const) {
          b.part(x, 16 - hoch, 2, 2, hemd); b.part(x + s * e, 18 - hoch, 2, 3, haut);
        }
        if (werfen && f === 2) fladen(b, 9, 1, 6);
        return b;
      }
      if (werfen) {
        // Both forearms come up: at the chest, before the face, the disc above the head, catching it again
        const hand = [19, 12, 11, 15][f], teig = [18, 9, 2, 13][f];
        for (const x of [5 - k, 17 + k]) { b.part(x, 16, 2, 2, hemd); if (hand > 16) b.part(x, 18, 2, hand - 16, haut); else b.part(x, hand, 2, 16 - hand, haut); }
        b.part(7 - k, hand, 2, 2, haut); b.part(15 + k, hand, 2, 2, haut);
        fladen(b, 8, teig, 8);
        return b;
      }
      // The peel held out in front: the blade with the pizza below the hands, rising a little as it goes in
      const v = [0, 1, 2, 1][f];
      for (const x of [5 - k, 17 + k]) { b.part(x, 16, 2, 2, hemd); b.part(x, 18, 2, 2, haut); }
      b.part(9, 19, 2, 2, haut); b.part(13, 19, 2, 2, haut);
      b.rect(11, 20, 2, 3 - v, KRUSTE);
      pizza(b, 8, 23 - v, 8);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
