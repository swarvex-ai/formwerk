import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#221a20"), AHORN = hex("#e0c08a"), HOLZ = hex("#6a3a22"), KUGEL = hex("#f0ece0");

export const billiardPlayer = defineSprite({
  id: "billiard-player", category: "characters",
  title: { de: "Billardspieler", en: "Billiard player" },
  description: {
    de: "Eine Billardspielerin oder ein Billardspieler in Hemdsärmeln, mit Weste und Fliege oder mit Hosenträgern, und mit einem Queue. Beim Stoß beugt sich die Figur tief über die Bande eines Tischs mit grünem Tuch, legt die Hand als Brücke auf das Tuch, holt mit dem Queue aus und stößt die weiße Kugel: Statur, Frisur oder Schiebermütze, Kleidung, dazu Haut-, Haar-, Hemd-, Westen- und Tuchfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A billiard player in shirt sleeves, with a waistcoat and bow tie or with braces, and a cue. Playing a shot, they bend low over the cushion of a table with green cloth, rest one hand on the cloth as a bridge, draw the cue back and strike the white ball: build, hair style or flat cap, dress, plus skin, hair, shirt, waistcoat and cloth colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    hair: { type: "choice", options: ["short", "slicked", "cap"], default: "slicked", label: { de: "Frisur", en: "Hair style" },
      labels: { short: { de: "kurz", en: "short" }, slicked: { de: "zurückgekämmt", en: "slicked back" }, cap: { de: "Schiebermütze", en: "flat cap" } },
      describe: { de: "Kurze Haare, glatt zurückgekämmte Haare mit Glanz oder eine flache Schiebermütze in der Westenfarbe.", en: "Short hair, hair slicked back with a shine, or a flat cap in the waistcoat colour." } },
    dress: { type: "choice", options: ["waistcoat", "braces"], default: "waistcoat", label: { de: "Kleidung", en: "Dress" },
      labels: { waistcoat: { de: "Weste", en: "waistcoat" }, braces: { de: "Hosenträger", en: "braces" } },
      describe: { de: "Eine Weste mit Knöpfen über dem Hemd und eine Fliege wie bei Turnieren, oder nur Hemd mit Hosenträgern wie in der Kneipe.", en: "A buttoned waistcoat over the shirt and a bow tie as at tournaments, or just the shirt with braces as in a pub." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Hals und Händen, von hell bis dunkel.", en: "Skin colour of face, neck and hands, from light to dark." } },
    hairColour: { type: "color", default: "#2a2020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #2a2020 schwarz, #6a4a30 braun, #c8a060 blond, #b0b0ae grau.", en: "Colour of the hair: #2a2020 black, #6a4a30 brown, #c8a060 blond, #b0b0ae grey." } },
    shirt: { type: "color", default: "#e8e4dc", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #e8e4dc weiß, #a8c0d8 hellblau, #d8c8a8 beige.", en: "Colour of the shirt: #e8e4dc white, #a8c0d8 light blue, #d8c8a8 beige." } },
    waistcoat: { type: "color", default: "#2a2a34", label: { de: "Weste", en: "Waistcoat" },
      describe: { de: "Farbe von Weste oder Hosenträgern, Fliege, Mütze und Hose (die Hose eine Stufe dunkler): #2a2a34 schwarz, #6a2a2a weinrot, #4a4a52 grau.", en: "Colour of the waistcoat or braces, bow tie, cap and trousers (the trousers a shade darker): #2a2a34 black, #6a2a2a burgundy, #4a4a52 grey." } },
    cloth: { type: "color", default: "#2a7a4a", label: { de: "Tuch", en: "Cloth" },
      describe: { de: "Farbe des Billardtuchs: #2a7a4a grün, #2a5a9a blau, #8a2a3a rot.", en: "Colour of the billiard cloth: #2a7a4a green, #2a5a9a blue, #8a2a3a red." } },
  },
  presets: {
    "tournament": { label: { de: "Turnier", en: "Tournament" }, values: { hair: "slicked", dress: "waistcoat", waistcoat: "#1e1e26" } },
    "pub-night": { label: { de: "Kneipenabend", en: "Pub night" }, values: { build: "stout", hair: "cap", dress: "braces", hairColour: "#6a4a30", shirt: "#a8c0d8", waistcoat: "#4a3a30", cloth: "#2a5a9a" } },
    "hustler": { label: { de: "Zocker", en: "Hustler" }, values: { hair: "short", dress: "waistcoat", skin: "#8a5a3a", shirt: "#d8c8a8", waistcoat: "#6a2a2a", cloth: "#1e6a5a" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), weste = ramp(p.waistcoat), tuch = ramp(p.cloth);
    const hose: Ramp = { ...weste, base: weste.dark, light: weste.base };
    const k = p.build === "stout" ? 1 : 0, kappe = p.hair === "cap", gegelt = p.hair === "slicked", gilet = p.dress === "waistcoat";
    // A straight line of single pixels from one end to the other
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: (i: number, n: number) => RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + (x1 - x0) * i / Math.max(n, 1)), Math.round(y0 + (y1 - y0) * i / Math.max(n, 1)), c(i, n));
    };
    // The cue: dark butt, light maple shaft; the first third from the butt end is dark
    const queue = (b: Pixels, x0: number, y0: number, x1: number, y1: number) => linie(b, x0, y0, x1, y1, (i, n) => (i < n / 3 ? AUGE : AHORN));
    const schuh = (b: Pixels, x: number, y: number) => b.part(x, y, 4, 2, { ...hose, base: AUGE, light: hose.dark });

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      if (arbeit) {
        // The table: cloth on top, a wooden cushion rail, a leg under it
        b.rect(15, 19, 8, 1, tuch.base); b.rect(15, 20, 8, 2, HOLZ); b.rect(15, 22, 8, 1, AUGE); b.rect(19, 23, 2, 8, HOLZ);
        // Legs: the front one straight down, the back one braced behind
        b.part(8, 21, 3, 8, hose); schuh(b, 8, 29);
        for (let j = 0; j < 7; j++) b.rect(6 - Math.floor(j * 0.6), 22 + j, 3, 1, hose.dark);
        schuh(b, 1, 29);
        // The back bent low over the table: each column of the body a little lower towards the hips
        const rumpf = gilet ? weste : hemd;
        for (let x = 5; x <= 15; x++) {
          const top = 13 + Math.round((15 - x) * 0.7), lang = x <= 7 ? 22 - top : 4;
          b.rect(x, top, 1, lang, rumpf.base); b.set(x, top, rumpf.light);
          if (x <= 8) b.rect(x, Math.max(top + 1, 20), 1, 22 - Math.max(top + 1, 20) + 1, hose.base);
        }
        if (!gilet) linie(b, 13, 14, 6, 19, () => weste.dark);
        b.part(14, 8, 6, 7, haut, true);
        b.set(18, 11, AUGE); b.rect(18, 13, 1, 1, haut.dark);
        if (kappe) { b.part(14, 7, 5, 3, weste, true); b.rect(18, 9, 3, 1, weste.dark); }
        else { b.rect(14, 8, 4, 2, haar.base); b.rect(14, 10, 2, 2, haar.base); if (gegelt) b.set(15, 8, haar.light); }
        // The stroke: back, aim, strike, follow-through; the ball rolls away on the strike
        const zug = [-1, -3, 1, 2][f];
        queue(b, 4 + zug, 21, 18 + zug, 18);
        linie(b, 14, 15, 16, 17, () => hemd.base); linie(b, 14, 16, 16, 18, () => hemd.dark);
        b.part(16, 17, 2, 2, haut);
        // The back forearm hangs straight down to the butt and swings with the stroke
        const hx = 4 + zug; b.rect(hx, 16, 2, 4, hemd.base); b.part(hx, 20, 2, 2, haut);
        const kx = f >= 2 ? 21 + (f - 2) * 2 : 20;
        if (kx <= 22) b.set(kx, 18, KUGEL);
        return b;
      }
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 23, 3, 6, r); schuh(b, x, 29); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 8, hemd);
      if (gilet) { b.part(9 - k, 16 + hub, 6 + 2 * k, 7, weste); b.rect(13 + k, 18 + hub, 1, 4, weste.light); }
      else b.rect(12, 16 + hub, 1, 7, weste.base);
      b.part(9, 7 + hub, 9, 9, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (kappe) { b.part(9, 5 + hub, 9, 3, weste, true); b.rect(16, 7 + hub, 3, 1, weste.dark); b.rect(9, 8 + hub, 2, 2, haar.base); }
      else { b.rect(9, 6 + hub, 8, 2, haar.base); b.rect(9, 8 + hub, 3, 3, haar.base); if (gegelt) b.rect(11, 6 + hub, 3, 1, haar.light); }
      if (gilet) b.set(16, 16 + hub, weste.dark);
      // The cue held upright in front, its butt near the floor
      const cx = 19 + (gehen ? [0, 0, 1, 0][f] : 0);
      queue(b, cx, 28 + hub, cx, 4 + hub);
      b.part(11, 16 + hub, 2, 3, hemd); b.part(12, 19 + hub, 6, 2, hemd); b.part(cx - 1, 19 + hub, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work", hinten = d === "up";
      if (arbeit && !hinten) {
        // Seen across the table: the cloth before the player, the cushion rail and legs in front
        b.part(7 - k, 14, 10 + 2 * k, 6, gilet ? weste : hemd);
        if (!gilet) { b.rect(8, 14, 1, 6, weste.base); b.rect(15, 14, 1, 6, weste.base); }
        b.part(7, 8, 10, 8, haut, true);
        b.set(9, 12, AUGE); b.set(14, 12, AUGE);
        if (kappe) { b.part(7, 6, 10, 3, weste, true); b.rect(7, 9, 10, 1, weste.dark); }
        else { b.rect(7, 7, 10, 2, haar.base); b.rect(7, 9, 1, 2, haar.base); b.rect(16, 9, 1, 2, haar.base); if (gegelt) b.rect(10, 7, 3, 1, haar.light); }
        if (gilet) { b.set(11, 16, weste.dark); b.set(12, 16, weste.dark); }
        b.rect(2, 19, 20, 5, tuch.base); b.rect(2, 19, 20, 1, tuch.dark);
        b.rect(2, 24, 20, 2, HOLZ); b.rect(2, 26, 20, 1, AUGE); b.rect(3, 27, 2, 4, HOLZ); b.rect(19, 27, 2, 4, HOLZ);
        // Both forearms on the cloth, the bridge hand before the chin, the cue pointing at the viewer
        b.part(5 - k, 17, 3, 3, hemd); b.part(16 + k, 17, 3, 3, hemd);
        const zug = [0, -1, 1, 1][f];
        queue(b, 12, 15 + zug, 12, 20 + zug);
        b.part(10, 19, 4, 2, haut); b.set(12, 20 + zug, AHORN);
        const ky = f >= 2 ? 22 + (f - 2) : 22;
        if (f < 3) b.ellipse(12, ky, 1, 1, { deep: KUGEL, dark: KUGEL, base: KUGEL, light: KUGEL });
        else b.set(6, 23, KUGEL);
        return b;
      }
      if (arbeit) {
        // From behind: the far cushion and cloth beyond the player, the back bent over it
        b.rect(2, 12, 20, 2, HOLZ); b.rect(2, 14, 20, 5, tuch.base);
        b.part(8, 23, 4, 6, hose); b.part(12, 23, 4, 6, hose); schuh(b, 8, 29); schuh(b, 12, 29);
        b.part(7 - k, 15, 10 + 2 * k, 8, gilet ? weste : hemd);
        if (gilet) b.rect(8, 16, 8, 1, weste.dark); else { b.rect(9, 15, 1, 8, weste.base); b.rect(14, 15, 1, 8, weste.base); }
        if (kappe) b.part(8, 11, 8, 4, weste, true); else b.part(8, 11, 8, 4, haar, true);
        b.part(5 - k, 15, 2, 3, hemd);
        const zug = [0, 1, -1, -1][f];
        queue(b, 17 + k, 22 + zug, 13, 14 + zug);
        b.part(17 + k, 15, 2, 3, hemd); b.part(17 + k, 18, 2, 3 + zug, hemd); b.part(17 + k, 21 + zug, 2, 2, haut);
        return b;
      }
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 23 + links, 4, 6, hose); b.part(12, 23 + rechts, 4, 6, hose);
      schuh(b, 8, 29 + links); schuh(b, 12, 29 + rechts);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 8, hemd);
      if (gilet) {
        b.part(7 - k, 16 + hub, 10 + 2 * k, 7, weste);
        if (!hinten) { b.rect(10, 16 + hub, 4, 3, hemd.base); b.set(11, 16 + hub, weste.dark); b.set(12, 16 + hub, weste.dark); b.set(12, 20 + hub, weste.light); }
      } else for (const x of [9, 14]) b.rect(x, 16 + hub, 1, 7, weste.base);
      b.part(7, 7 + hub, 10, 9, haut, true);
      if (!hinten) {
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        if (kappe) { b.part(7, 5 + hub, 10, 3, weste, true); b.rect(7, 8 + hub, 10, 1, weste.dark); }
        else { b.rect(7, 6 + hub, 10, 2, haar.base); b.rect(7, 8 + hub, 1, 2, haar.base); b.rect(16, 8 + hub, 1, 2, haar.base); if (gegelt) b.rect(10, 6 + hub, 3, 1, haar.light); }
      } else if (kappe) { b.part(7, 5 + hub, 10, 4, weste, true); b.rect(8, 9 + hub, 8, 3, haar.base); }
      else { b.rect(8, 6 + hub, 8, 1, haar.base); b.rect(7, 7 + hub, 10, 7, haar.base); if (gegelt) b.rect(10, 7 + hub, 3, 1, haar.light); }
      // The cue held upright at the side: on the figure's right hand (the viewer's left from the front)
      const hand = hinten ? 17 + k : 5 - k, frei = hinten ? 5 - k : 17 + k, cx = hinten ? hand + 2 : hand - 1;
      queue(b, cx, 28 + hub, cx, 4 + hub);
      b.part(hand, 16 + hub, 2, 3, hemd); b.part(hand, 19 + hub, 2, 2, haut);
      b.part(frei, 16 + hub + (gehen && f === 0 ? 1 : 0), 2, 5, hemd); b.part(frei, 21 + hub + (gehen && f === 0 ? 1 : 0), 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
