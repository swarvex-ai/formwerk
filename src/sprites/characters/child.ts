import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2a30");

export const child = defineSprite({
  id: "child", category: "characters",
  title: { de: "Kind", en: "Child" },
  description: {
    de: "Ein Kind auf dem Spielplatz, kleiner als die Erwachsenen und mit größerem Kopf, im T-Shirt mit kurzer Hose oder in einer Latzhose, mit kurzen Haaren oder zwei Zöpfen und einer Schirmmütze, wenn man will. Es trägt einen Ball und prellt ihn bei der Arbeit auf den Boden, oder es hüpft mit hochgerissenen Armen vor Freude: Frisur, Kleidung, Mütze, Spiel, dazu Haut-, Haar-, Hemd-, Hosen-, Schuh- und Ballfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A child at the playground, shorter than the grown-ups and with a bigger head, in a T-shirt and shorts or in dungarees, with short hair or two bunches and a cap if you like. They carry a ball and bounce it on the ground at work, or they jump for joy with their arms thrown up: hair style, clothes, cap, game, plus skin, hair, shirt, trousers, shoe and ball colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    hair: { type: "choice", options: ["short", "bunches"], default: "short", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, bunches: { de: "zwei Zöpfe", en: "two bunches" } },
      describe: { de: "Kurze Haare oder zwei Zöpfe: links und rechts steht je ein Haarbüschel von 2 × 4 Pixeln vom Kopf ab.", en: "Short hair or two bunches: a tuft of hair of 2 × 4 pixels sticks out from each side of the head." } },
    outfit: { type: "choice", options: ["shorts", "dungarees"], default: "shorts", label: { de: "Kleidung", en: "Clothes" },
      labels: { shorts: { de: "T-Shirt und kurze Hose", en: "T-shirt and shorts" }, dungarees: { de: "Latzhose", en: "dungarees" } },
      describe: { de: "Ein T-Shirt mit kurzer Hose und nackten Beinen, oder eine lange Latzhose mit Latz und zwei Trägern über dem T-Shirt.", en: "A T-shirt with shorts and bare legs, or long dungarees with a bib and two straps over the T-shirt." } },
    cap: { type: "boolean", default: false, label: { de: "Schirmmütze", en: "Cap" },
      describe: { de: "Eine Schirmmütze in der Schuhfarbe, deren Schirm drei Pixel weit nach vorn ragt.", en: "A cap in the shoe colour whose peak sticks out three pixels to the front." } },
    play: { type: "choice", options: ["ball", "jump"], default: "ball", label: { de: "Spiel", en: "Game" },
      labels: { ball: { de: "Ball prellen", en: "bouncing a ball" }, jump: { de: "Hüpfen", en: "jumping" } },
      describe: { de: "Was das Kind bei der Arbeit tut: einen Ball mit einer Hand auf den Boden prellen (es trägt ihn auch beim Stehen und Gehen), oder mit hochgerissenen Armen bis zu zwei Pixel hoch hüpfen.", en: "What the child does at work: bounce a ball on the ground with one hand (it also carries it while standing and walking), or jump up to two pixels high with the arms thrown up." } },
    skin: { type: "color", default: "#e0aa84", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Armen und Beinen, von hell bis dunkel.", en: "Skin colour of face, arms and legs, from light to dark." } },
    hairColour: { type: "color", default: "#8a5a32", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder rot.", en: "Colour of the hair: brown, black, blond or red." } },
    shirt: { type: "color", default: "#e8c040", label: { de: "T-Shirt", en: "T-shirt" },
      describe: { de: "Farbe des T-Shirts mit kurzen Ärmeln: Gelb, Rot, Grün oder Hellblau.", en: "Colour of the short-sleeved T-shirt: yellow, red, green or light blue." } },
    trousers: { type: "color", default: "#4a6ab0", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der kurzen Hose oder der Latzhose, oft Jeansblau.", en: "Colour of the shorts or the dungarees, often denim blue." } },
    shoes: { type: "color", default: "#d84a4a", label: { de: "Schuhe", en: "Shoes" },
      describe: { de: "Farbe der Schuhe; die Schirmmütze hat dieselbe Farbe.", en: "Colour of the shoes; the cap has the same colour." } },
    ball: { type: "color", default: "#40a860", label: { de: "Ball", en: "Ball" },
      describe: { de: "Farbe des Balls, etwa 5 Pixel groß: Rot, Grün, Blau oder Gelb wie ein Gummiball.", en: "Colour of the ball, about 5 pixels across: red, green, blue or yellow like a rubber ball." } },
  },
  presets: {
    "sunny-day": { label: { de: "Sonniger Tag", en: "Sunny day" }, values: { hair: "bunches", play: "jump", hairColour: "#d8b060", shirt: "#e86a8a", trousers: "#f0e8d8", shoes: "#4a8ad8" } },
    "ball-game": { label: { de: "Ballspiel", en: "Ball game" }, values: { cap: true, play: "ball", skin: "#9a6a48", hairColour: "#221a16", shirt: "#3a9ad8", trousers: "#3a3a48", shoes: "#e0d040", ball: "#e05a2a" } },
    dungarees: { label: { de: "Latzhose", en: "Dungarees" }, values: { outfit: "dungarees", hair: "bunches", hairColour: "#b0502a", shirt: "#f0eee6", trousers: "#5a8a48", shoes: "#8a4a2a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), hose = ramp(p.trousers), schuh = ramp(p.shoes), ball = ramp(p.ball);
    const latz = p.outfit === "dungarees", zoepfe = p.hair === "bunches", huepfen = p.play === "jump";
    const hinterHaut: Ramp = { ...haut, light: haut.base, base: haut.dark, dark: haut.deep };
    const hinterHose: Ramp = { ...hose, light: hose.base, base: hose.dark, dark: hose.deep };
    // A line two pixels wide from x0, y0 to x1, y1 (a raised arm)
    const arm = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) {
        const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
        b.set(x, y, haut.base); b.set(x + 1, y, haut.dark);
      }
    };
    // The ball: round, light at the top left; squashed when it hits the ground
    const kugel = (b: Pixels, cx: number, cy: number, flach = false) => b.ellipse(cx, cy, flach ? 3 : 2.5, flach ? 2 : 2.5, ball);

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const sprung = arbeit && huepfen ? [0, -1, -2, -1][f] : 0;
      const hub = (gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0) + sprung;
      const schritt = gehen ? [1, 0, -1, 0][f] : 0, schwung = gehen ? [-1, 0, 1, 0][f] : 0;
      if (zoepfe) b.part(7, 15 + hub, 2, 4, haar);
      // Jumping: the raised arm goes up behind the head, the hand shows in front of the face
      if (arbeit && huepfen && f > 0) { const y = [0, 10, 7, 9][f] + hub; arm(b, 12, 21 + hub, 18, y); b.part(18, y - 1, 2, 2, haut); }
      const bein = (x: number, r: Ramp, h: Ramp) => {
        if (latz) b.part(x, 25 + sprung, 2, 4, h); else b.part(x, 27 + sprung, 2, 2, r);
        b.part(x, 29 + sprung, 3, 2, schuh);
      };
      bein(11 - schritt, hinterHaut, hinterHose);
      bein(12 + schritt, haut, hose);
      b.part(10, 21 + hub, 6, 4, hemd);
      b.part(10, 25 + hub, 6, 2, hose);
      if (latz) { b.rect(14, 22 + hub, 2, 3, hose.base); b.rect(13, 21 + hub, 1, 2, hose.dark); }
      b.part(9, 12 + hub, 9, 9, haut, true);
      b.rect(15, 16 + hub, 1, 2, AUGE);
      b.set(11, 17 + hub, haut.dark);
      b.rect(16, 19 + hub, 1, 1, haut.dark);
      if (p.cap) { b.part(9, 11 + hub, 9, 3, schuh, true); b.rect(15, 14 + hub, 5, 1, schuh.dark); b.part(9, 14 + hub, 2, 2, haar); }
      else { b.rect(9, 12 + hub, 9, 2, haar.base); b.rect(10, 11 + hub, 6, 1, haar.base); b.part(9, 14 + hub, 2, 3, haar); }
      if (arbeit && huepfen) {
        // Jumping: crouched with the arms back, then up with both arms thrown high and the mouth open
        if (f === 0) { b.part(11, 21 + hub, 2, 4, haut); b.part(11, 21 + hub, 2, 2, hemd); return b; }
        b.part(12, 21 + hub, 2, 2, hemd);
        b.rect(16, 19 + hub, 1, 1, AUGE);
        return b;
      }
      if (arbeit) {
        // Bouncing: the hand pushes the ball down, the ball hits the ground squashed, and comes back up into the hand
        const hand = [24, 23, 22, 23][f];
        if (f === 0) kugel(b, 17.5, 27);
        if (f === 1) kugel(b, 17.5, 28);
        if (f === 2) kugel(b, 17.5, 29, true);
        if (f === 3) kugel(b, 17.5, 26);
        b.part(12, 21 + hub, 2, 4, haut); b.part(12, 21 + hub, 2, 2, hemd);
        b.part(14, hand, 3, 2, haut);
        return b;
      }
      // The ball held against the tummy, the hand over its side
      if (!huepfen) kugel(b, 16.5, 24 + hub);
      b.part(12 + schwung, 21 + hub, 2, 4, haut);
      b.part(12 + schwung, 21 + hub, 2, 2, hemd);
      if (!huepfen) b.part(14, 24 + hub, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      const sprung = arbeit && huepfen ? [0, -1, -2, -1][f] : 0;
      const hub = (gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0) + sprung;
      const links = (gehen && f === 0 ? -1 : 0) + sprung, rechts = (gehen && f === 2 ? -1 : 0) + sprung;
      const lx = 6, rx = 16;
      if (latz) { b.part(9, 25 + links, 2, 4, hose); b.part(13, 25 + rechts, 2, 4, hose); }
      else { b.part(9, 27 + links, 2, 2, haut); b.part(13, 27 + rechts, 2, 2, haut); }
      b.part(8, 29 + links, 3, 2, schuh); b.part(13, 29 + rechts, 3, 2, schuh);
      b.part(8, 21 + hub, 8, 4, hemd);
      b.part(8, 25 + hub, 8, 2, hose);
      if (latz) {
        if (!hinten) b.part(10, 22 + hub, 4, 3, hose);
        b.rect(9, 21 + hub, 1, hinten ? 4 : 1, hose.dark); b.rect(14, 21 + hub, 1, hinten ? 4 : 1, hose.dark);
      }
      if (zoepfe) { b.part(5, 15 + hub, 2, 4, haar); b.part(17, 15 + hub, 2, 4, haar); }
      b.part(7, 12 + hub, 10, 9, haut, true);
      if (!hinten) {
        b.rect(9, 16 + hub, 1, 2, AUGE); b.rect(14, 16 + hub, 1, 2, AUGE);
        b.rect(11, 19 + hub, 2, 1, arbeit && huepfen && f > 0 ? AUGE : haut.dark);
        b.rect(7, 12 + hub, 10, 2, haar.base); b.rect(7, 14 + hub, 1, 2, haar.base); b.rect(16, 14 + hub, 1, 2, haar.base);
        b.rect(8, 11 + hub, 8, 1, haar.base);
      } else {
        b.rect(8, 11 + hub, 8, 1, haar.base); b.rect(7, 12 + hub, 10, 7, haar.base);
      }
      if (p.cap) { b.part(7, 11 + hub, 10, 3, schuh, true); if (!hinten) b.rect(6, 14 + hub, 12, 1, schuh.dark); else b.rect(7, 14 + hub, 10, 1, schuh.dark); }
      const aermel = (x: number, y: number) => b.part(x, y, 2, 2, hemd);
      if (arbeit && huepfen) {
        // Jumping: crouched with the arms down, then both arms thrown up and out
        if (f === 0) { for (const x of [lx, rx]) { b.part(x, 21 + hub, 2, 5, haut); aermel(x, 21 + hub); } return b; }
        const hoch = [0, 14, 12, 15][f] + hub, aus = [0, 2, 3, 2][f];
        arm(b, lx, 21 + hub, lx - aus, hoch); arm(b, rx, 21 + hub, rx + aus, hoch);
        aermel(lx, 21 + hub); aermel(rx, 21 + hub);
        return b;
      }
      // The hand that holds or bounces the ball: on the right of the image, from behind on the left
      const tx = hinten ? lx : rx, fx = hinten ? rx : lx;
      b.part(fx, 21 + hub + (gehen && f === 2 ? 1 : 0), 2, 5, haut); aermel(fx, 21 + hub + (gehen && f === 2 ? 1 : 0));
      if (arbeit) {
        const hand = [24, 23, 22, 23][f];
        if (f === 0) kugel(b, tx + 1, 27);
        if (f === 1) kugel(b, tx + 1, 28);
        if (f === 2) kugel(b, tx + 1, 29, true);
        if (f === 3) kugel(b, tx + 1, 26);
        b.part(tx, 21 + hub, 2, hand - 20 - hub, haut); aermel(tx, 21 + hub);
        return b;
      }
      const vor = gehen && f === 0 ? 1 : 0;
      if (!huepfen) kugel(b, tx + 1, 27 + hub + vor);
      b.part(tx, 21 + hub + vor, 2, 5, haut); aermel(tx, 21 + hub + vor);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
