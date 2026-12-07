import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622");

export const pilot = defineSprite({
  id: "pilot", category: "characters",
  title: { de: "Pilot", en: "Pilot" },
  description: {
    de: "Eine Pilotin oder ein Pilot in Uniform mit Schirmmütze: eine dunkle Jacke mit goldenen Ärmelstreifen, Knöpfen und Schwingen auf der Brust oder ein kurzärmeliges Hemd mit Schulterklappen und Krawatte; im Stehen und Gehen trägt die Figur einen schwarzen Pilotenkoffer, bei der Arbeit grüßt sie mit der Hand an der Mütze oder hakt eine Liste auf dem Klemmbrett ab: Statur, Kleidung, Rang, Frisur, Sonnenbrille, Geste, Koffer, dazu Haut-, Haar-, Uniform-, Hemd-, Krawatten-, Tressen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A pilot in uniform with a peaked cap: a dark jacket with gold cuff stripes, buttons and wings on the chest, or a short-sleeved shirt with epaulettes and a tie; standing and walking the pilot carries a black flight case, at work they salute with the hand at the cap or tick off a checklist on a clipboard: build, clothes, rank, hair, sunglasses, gesture, case, plus skin, hair, uniform, shirt, tie, braid and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    wear: { type: "choice", options: ["jacket", "shirt"], default: "jacket", label: { de: "Kleidung", en: "Clothes" },
      labels: { jacket: { de: "Jacke", en: "jacket" }, shirt: { de: "Hemd", en: "shirt" } },
      describe: { de: "Eine zweireihige Uniformjacke mit goldenen Knöpfen, Schwingen auf der Brust und Streifen an den Ärmeln über Hemd und Krawatte; oder ein kurzärmeliges Hemd mit Krawatte und Schulterklappen, wie im Sommer.", en: "A double-breasted uniform jacket with gold buttons, wings on the chest and stripes on the sleeves over a shirt and tie; or a short-sleeved shirt with a tie and epaulettes, as in summer." } },
    rank: { type: "choice", options: ["captain", "officer"], default: "captain", label: { de: "Rang", en: "Rank" },
      labels: { captain: { de: "Kapitän", en: "captain" }, officer: { de: "Erster Offizier", en: "first officer" } },
      describe: { de: "Kapitän: zwei Streifen an jedem Ärmel, goldene Schulterklappen und goldene Stickerei auf dem Mützenschirm. Erster Offizier: ein Streifen und ein schlichter schwarzer Schirm.", en: "Captain: two stripes on each sleeve, gold epaulettes and gold embroidery on the cap's peak. First officer: one stripe and a plain black peak." } },
    hair: { type: "choice", options: ["short", "bun", "bald"], default: "short", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, bun: { de: "Dutt", en: "bun" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurze Haare unter der Mütze, ein Dutt tief im Nacken oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair under the cap, a bun low on the nape, or bald with a fringe of hair above the ears." } },
    glasses: { type: "boolean", default: false, label: { de: "Sonnenbrille", en: "Sunglasses" },
      describe: { de: "An: eine dunkle Pilotenbrille über den Augen. Aus: ohne Brille.", en: "On: dark aviator sunglasses over the eyes. Off: no glasses." } },
    gesture: { type: "choice", options: ["salute", "clipboard"], default: "salute", label: { de: "Geste", en: "Gesture" },
      labels: { salute: { de: "Gruß", en: "salute" }, clipboard: { de: "Klemmbrett", en: "clipboard" } },
      describe: { de: "Was die Figur bei der Arbeit tut: die Hand zum Gruß an den Mützenschirm heben und wieder senken, oder ein Klemmbrett vor der Brust halten und mit dem Stift die Checkliste abhaken.", en: "What the pilot does at work: raise the hand to the cap's peak in a salute and lower it again, or hold a clipboard before the chest and tick off the checklist with a pen." } },
    bag: { type: "boolean", default: true, label: { de: "Koffer", en: "Flight case" },
      describe: { de: "An: ein schwarzer Pilotenkoffer mit goldenem Schloss in der Hand, im Stehen und Gehen. Aus: die Hand hängt frei.", en: "On: a black flight case with a gold clasp in the hand, standing and walking. Off: the hand hangs free." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, beim Hemd auch der Unterarme, von hell bis dunkel.", en: "Skin colour of face and hands, with the shirt also the forearms, from light to dark." } },
    hairColour: { type: "color", default: "#4a3020", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Haarfarbe: #4a3020 braun, #9a9a96 grau, #1e1a18 schwarz, #c89a50 blond.", en: "Hair colour: #4a3020 brown, #9a9a96 grey, #1e1a18 black, #c89a50 blond." } },
    uniform: { type: "color", default: "#1e2638", label: { de: "Uniform", en: "Uniform" },
      describe: { de: "Farbe von Jacke, Mütze und Schulterklappen: #1e2638 marineblau, #2a2a2e schwarz, #3a4048 grau.", en: "Colour of the jacket, cap and epaulettes: #1e2638 navy, #2a2a2e black, #3a4048 grey." } },
    shirt: { type: "color", default: "#e8ecf0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #e8ecf0 weiß, #b8cce0 hellblau. Das Klemmbrett hat dieselbe helle Farbe.", en: "Colour of the shirt: #e8ecf0 white, #b8cce0 light blue. The clipboard's paper takes the same light colour." } },
    tie: { type: "color", default: "#1e1e22", label: { de: "Krawatte", en: "Tie" },
      describe: { de: "Farbe der Krawatte: #1e1e22 schwarz, #1e2638 marineblau, #6a2030 weinrot.", en: "Colour of the tie: #1e1e22 black, #1e2638 navy, #6a2030 burgundy." } },
    braid: { type: "color", default: "#d8b048", label: { de: "Tressen", en: "Braid" },
      describe: { de: "Farbe von Ärmelstreifen, Knöpfen, Schwingen, Mützenabzeichen und Kofferschloss: #d8b048 gold, #c8ccd0 silber.", en: "Colour of the cuff stripes, buttons, wings, cap badge and case clasp: #d8b048 gold, #c8ccd0 silver." } },
    trousers: { type: "color", default: "#1e2638", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen, meist wie die Uniform: #1e2638 marineblau, #2a2a2e schwarz.", en: "Colour of the trousers and shoes, usually that of the uniform: #1e2638 navy, #2a2a2e black." } },
  },
  presets: {
    captain: { label: { de: "Flugkapitän", en: "Captain" }, values: { build: "stout", hair: "bald", hairColour: "#9a9a96" } },
    "first-officer": { label: { de: "Erste Offizierin", en: "First officer" }, values: { rank: "officer", hair: "bun", hairColour: "#c89a50", skin: "#f0c8a8", gesture: "clipboard" } },
    summer: { label: { de: "Sommeruniform", en: "Summer uniform" }, values: { wear: "shirt", glasses: true, bag: false, skin: "#8a5a3a", hairColour: "#1e1a18", shirt: "#b8cce0", uniform: "#2a2a2e", trousers: "#2a2a2e" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), uni = ramp(p.uniform), hose = ramp(p.trousers), hemd = ramp(p.shirt);
    const TRESSE = hex(p.braid), KRAWATTE = hex(p.tie);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, jacke = p.wear === "jacket", kapitaen = p.rank === "captain", gruss = p.gesture === "salute";
    const glatze = p.hair === "bald";
    // The sleeve colour: the jacket's own, or the shirt's short sleeve over a bare forearm
    const aermel = jacke ? uni : hemd;
    const unterarm = jacke ? uni : haut;
    // An arm hanging from the shoulder at x, y, with gold cuff stripes on a jacket sleeve and the hand at the end
    const arm = (b: Pixels, x: number, y: number) => {
      if (jacke) {
        b.part(x, y, 2, 5, uni);
        b.rect(x, y + 4, 2, 1, TRESSE);
        if (kapitaen) b.rect(x, y + 2, 2, 1, TRESSE);
      } else { b.part(x, y, 2, 3, hemd); b.part(x, y + 3, 2, 2, haut); }
      b.part(x, y + 5, 2, 2, haut);
    };
    // The flight case hanging from a hand whose left column is x and top row y: black with a gold clasp
    const koffer = (b: Pixels, x: number, y: number) => {
      b.rect(x - 1, y + 2, 4, 4, AUGE);
      b.set(x, y + 3, TRESSE);
    };
    // The bun of a head whose left column is x and width w, low on the nape under the cap; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (glatze || p.hair !== "bun") return;
      if (seite) b.part(x - 1, 10 + y, 3, 3, haar);
      else if (hinten) { b.rect(x + w / 2 - 2, 10 + y, 4, 2, haar.base); b.rect(x + w / 2 - 2, 12 + y, 4, 1, haar.dark); }
    };
    // The pilot's cap, a little wider than the head, with a dark band, a badge in the braid colour and the peak to the
    // front (vorn) or to the right (seite); a captain's peak carries gold embroidery
    const hut = (b: Pixels, x: number, w: number, y: number, seite: boolean, vorn: boolean) => {
      b.part(x - 1, 3 + y, w + 2, 3, uni, true);
      b.rect(x, 6 + y, w, 1, AUGE);
      if (seite) {
        b.rect(x + w - 2, 7 + y, 4, 1, AUGE);
        b.set(x + w - 2, 4 + y, TRESSE);
        if (kapitaen) b.rect(x + w, 7 + y, 2, 1, TRESSE);
      } else if (vorn) {
        b.rect(x + 1, 7 + y, w - 2, 1, AUGE);
        b.rect(x + w / 2 - 1, 4 + y, 2, 2, TRESSE);
        if (kapitaen) b.rect(x + 3, 7 + y, w - 6, 1, TRESSE);
      }
    };
    // The torso from x, y, w wide down to the hips: a double-breasted jacket over shirt and tie with wings and two rows
    // of buttons, or a shirt with tie and epaulettes and a dark belt with a buckle in the braid colour
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      const klappe = kapitaen ? TRESSE : uni.base;
      if (jacke) {
        b.part(x, y, w, 8, uni);
        if (vorn) {
          b.rect(mitte - 2, y, 4, 1, hemd.base); b.rect(mitte - 1, y + 1, 2, 1, hemd.base);
          b.rect(mitte - 1, y, 2, 1, KRAWATTE); b.rect(mitte - 1, y + 2, 1, 1, KRAWATTE);
          b.rect(mitte + 2, y + 1, 3, 1, TRESSE);
          for (const yy of [y + 3, y + 5]) { b.set(mitte - 2, yy, TRESSE); b.set(mitte + 1, yy, TRESSE); }
        } else if (hinten) b.rect(x + 1, y, w - 2, 1, uni.light);
        else { b.rect(x + w - 2, y, 2, 1, hemd.base); b.rect(x + w - 1, y + 1, 1, 2, KRAWATTE); b.set(x + w - 1, y + 4, TRESSE); }
        return;
      }
      b.part(x, y, w, 7, hemd);
      b.rect(x, y + 7, w, 1, hose.deep);
      if (vorn) {
        b.rect(mitte - 1, y, 2, 5, KRAWATTE);
        b.rect(x, y, 2, 1, klappe); b.rect(x + w - 2, y, 2, 1, klappe);
        b.rect(mitte + 2, y + 2, 2, 1, TRESSE);
        b.rect(mitte - 1, y + 7, 2, 1, TRESSE);
      } else if (hinten) { b.rect(x, y, 2, 1, klappe); b.rect(x + w - 2, y, 2, 1, klappe); }
      else { b.rect(x + 1, y, 3, 1, klappe); b.rect(x + w - 1, y, 1, 4, KRAWATTE); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUHE); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, false, 0);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      if (p.glasses) { b.rect(14, 11 + hub, 3, 2, AUGE); b.rect(12, 11 + hub, 2, 1, AUGE); }
      else b.set(15, 11 + hub, AUGE);
      b.set(11, 12 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, glatze ? 9 + hub : 7 + hub, 2, glatze ? 2 : 4, haar);
      haare(b, 9, 9, hub, true, false);
      hut(b, 9, 9, hub, true, false);
      if (!arbeit) {
        // The arm hangs at the side, swinging a little when walking; the case hangs from the hand
        const s = gehen ? [1, 0, -1, 0][f] : 0;
        arm(b, 11 + s, 16 + hub);
        if (p.bag) koffer(b, 11 + s, 21 + hub);
        return b;
      }
      if (gruss) {
        // The hand comes up from the chest along a slanted forearm to the peak of the cap, holds and goes down again
        b.part(11, 15, 2, 3, aermel);
        if (f === 0 || f === 3) { b.part(13, 18, 2, 2, unterarm); b.part(15, 18, 2, 2, haut); return b; }
        for (const [x, y] of [[12, 13], [13, 11], [14, 9]]) b.rect(x, y, 2, 2, unterarm.base);
        if (jacke) b.rect(14, 9, 2, 1, TRESSE);
        b.rect(15, 7, 2, 1, haut.light); b.rect(15, 8, 2, 1, haut.dark);
        return b;
      }
      // The clipboard held up before the chest, tilting towards the face and back as the pilot reads
      const t = [0, 1, 0, 1][f];
      b.part(11, 16, 2, 3, aermel); b.part(13, 18, 2, 2, unterarm); b.part(15, 18, 2, 2, haut);
      b.rect(16 + t, 14, 2, 4, hemd.light); b.rect(16 + t, 18, 2, 2, AUGE); b.set(16 + t, 13, TRESSE);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The working hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUHE); b.part(12, 28 + rechts, 4, 3, SCHUHE);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        if (p.glasses) { b.rect(8, 11 + hub, 3, 2, AUGE); b.rect(13, 11 + hub, 3, 2, AUGE); b.rect(11, 11 + hub, 2, 1, AUGE); }
        else { b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE); }
        for (const x of [7, 16]) b.rect(x, glatze ? 9 + hub : 7 + hub, 1, glatze ? 2 : 3, haar.base);
      } else if (glatze) b.rect(7, 10 + hub, 10, 2, haar.base);
      else b.rect(7, 7 + hub, 10, p.hair === "short" ? 4 : 3, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      hut(b, 7, 10, hub, false, !hinten);
      // The free arm hangs at the side
      arm(b, fx, 16 + hub);
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        if (p.bag) koffer(b, tx, 21 + hub);
        return b;
      }
      if (hinten) {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 0, 1][f];
        b.part(tx - e, 16, 2, 3, aermel); b.part(tx - e + 1, 19, 2, 2, unterarm);
        return b;
      }
      if (gruss) {
        // The elbow goes out and up, the hand rises to the peak of the cap beside the eye and comes down again
        const yh = [12, 8, 8, 12][f];
        b.part(tx, 14, 2, 4, aermel); b.part(tx - 2, yh + 1, 3, 2, unterarm);
        if (jacke) b.rect(tx - 1, yh + 1, 1, 2, TRESSE);
        b.part(tx - 3, yh, 2, 2, haut);
        return b;
      }
      // The clipboard before the chest, the pen ticking off one line after the other
      b.part(tx, 16, 2, 3, aermel); b.part(tx - 1, 19, 2, 2, unterarm);
      b.rect(tx - 7, 18, 5, 6, hemd.light); b.rect(tx - 6, 17, 3, 1, TRESSE);
      for (const yy of [19, 21]) b.rect(tx - 6, yy, 3, 1, hemd.dark);
      b.part(tx - 3, 20, 2, 2, haut);
      const z = [19, 19, 21, 21][f], s = f % 2;
      b.set(tx - 6 + s, z, AUGE); b.set(tx - 5 + s, z - 1, AUGE);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
