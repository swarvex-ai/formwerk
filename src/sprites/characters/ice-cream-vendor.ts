import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622"), WEISS = ramp("#ece8e0"), WAFFEL = hex("#d09a58"), RILLE = hex("#9a6430");

export const iceCreamVendor = defineSprite({
  id: "ice-cream-vendor", category: "characters",
  title: { de: "Eisverkäufer", en: "Ice cream vendor" },
  description: {
    de: "Eine Eisverkäuferin oder ein Eisverkäufer im gestreiften Hemd mit weißer Schürze oder in einer weißen Jacke mit Fliege, mit Papiermütze, Strohhut oder ohne Kopfbedeckung; in der Hand eine Waffel mit einer Kugel Eis oder ein Portionierer aus Stahl. Bei der Arbeit wird die Waffel dem Gast gereicht, oder der Portionierer sticht eine Kugel aus der Wanne: Statur, Kleidung, Kopfbedeckung, Gerät, dazu Haut-, Haar-, Streifen-, Hosen- und Eisfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An ice cream vendor in a striped shirt with a white apron or in a white jacket with a bow tie, in a paper hat, a straw boater or bare-headed; in the hand a waffle cone with a scoop of ice cream or a steel scoop. At work the cone is handed to the guest, or the scoop digs a ball out of the tub: build, outfit, headwear, tool, plus skin, hair, stripe, trouser and ice cream colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    outfit: { type: "choice", options: ["stripes", "jacket"], default: "stripes", label: { de: "Kleidung", en: "Outfit" },
      labels: { stripes: { de: "Streifenhemd", en: "striped shirt" }, jacket: { de: "weiße Jacke", en: "white jacket" } },
      describe: { de: "Ein weißes Hemd mit Querstreifen und kurzen Ärmeln über einer weißen Schürze bis zu den Knien, oder eine weiße Jacke mit langen Ärmeln, zwei Knopfreihen und einer Fliege.", en: "A white shirt with crosswise stripes and short sleeves over a white apron down to the knees, or a white jacket with long sleeves, two rows of buttons and a bow tie." } },
    hat: { type: "choice", options: ["paper", "boater", "none"], default: "paper", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { paper: { de: "Papiermütze", en: "paper hat" }, boater: { de: "Strohhut", en: "boater" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein weißes Schiffchen aus Papier mit einem Streifen, ein flacher Strohhut mit breiter Krempe und Band in der Streifenfarbe, oder keine Kopfbedeckung.", en: "A white paper hat folded like a boat with a stripe, a flat straw boater with a wide brim and a band in the stripe colour, or bare-headed." } },
    tool: { type: "choice", options: ["cone", "scoop"], default: "cone", label: { de: "Gerät", en: "Tool" },
      labels: { cone: { de: "Waffel", en: "cone" }, scoop: { de: "Portionierer", en: "scoop" } },
      describe: { de: "Eine Waffel mit einer Kugel Eis, die bei der Arbeit dem Gast gereicht wird, oder ein Portionierer aus Stahl, der bei der Arbeit eine Kugel aus der Wanne sticht.", en: "A waffle cone with a scoop of ice cream that is handed to the guest at work, or a steel scoop that digs a ball out of the tub at work." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a20", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau.", en: "Colour of the hair: black, brown, blond, red or grey." } },
    stripes: { type: "color", default: "#d84a6a", label: { de: "Streifen", en: "Stripes" },
      describe: { de: "Farbe der Hemdstreifen, des Bands an Mütze oder Hut und der Fliege: #d84a6a himbeerrot, #3a6ab0 blau, #3a9a7a mintgrün.", en: "Colour of the shirt stripes, the band on the hat and the bow tie: #d84a6a raspberry, #3a6ab0 blue, #3a9a7a mint." } },
    trousers: { type: "color", default: "#2e3440", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: meist dunkel, #2e3440 dunkelblau, #2a2a2c schwarz, #6a5a48 braun.", en: "Colour of trousers and shoes: usually dark, #2e3440 navy, #2a2a2c black, #6a5a48 brown." } },
    flavour: { type: "color", default: "#f0b4c0", label: { de: "Eissorte", en: "Flavour" },
      describe: { de: "Farbe der Kugel Eis: Erdbeere #f0b4c0, Vanille #f4e6b8, Schokolade #6a4430, Pistazie #b8d098.", en: "Colour of the scoop of ice cream: strawberry #f0b4c0, vanilla #f4e6b8, chocolate #6a4430, pistachio #b8d098." } },
  },
  presets: {
    parlour: { label: { de: "Eisdiele", en: "Parlour" }, values: { outfit: "stripes", hat: "paper", tool: "cone" } },
    promenade: { label: { de: "Promenade", en: "Promenade" }, values: { build: "stout", outfit: "jacket", hat: "boater", tool: "scoop", stripes: "#3a6ab0", hairColour: "#8a8a88", flavour: "#f4e6b8" } },
    "ice-cart": { label: { de: "Eiswagen", en: "Ice cream cart" }, values: { outfit: "stripes", hat: "none", tool: "scoop", stripes: "#3a9a7a", hairColour: "#b86a3a", skin: "#f0c8a8", flavour: "#6a4430" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), streif = ramp(p.stripes), hose = ramp(p.trousers), eis = ramp(p.flavour);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, jacke = p.outfit === "jacket", waffel = p.tool === "cone";
    // An arm from the shoulder at x, y down: a short striped sleeve and a bare forearm, or a long white sleeve; the hand
    const arm = (b: Pixels, x: number, y: number) => {
      if (jacke) { b.part(x, y, 2, 5, WEISS); b.part(x, y + 5, 2, 2, haut); return; }
      b.part(x, y, 2, 3, WEISS); b.rect(x, y + 1, 2, 1, streif.base); b.part(x, y + 3, 2, 4, haut);
    };
    // A ball of ice cream whose left column is x and top row y, 3 wide and 2 high
    const kugel = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 3, 2, eis.base); b.set(x, y, eis.light);
    };
    // A cone held upright: the ball on top at x, y, the waffle below it narrowing to its tip
    const tuete = (b: Pixels, x: number, y: number) => {
      b.rect(x, y + 2, 3, 1, WAFFEL); b.set(x + 1, y + 2, RILLE); b.rect(x, y + 3, 2, 1, WAFFEL); b.set(x + 1, y + 3, RILLE); b.set(x + 1, y + 4, WAFFEL);
      kugel(b, x, y);
    };
    // A steel scoop held by its handle at x, y, with its bowl at the bottom (full: a ball of ice cream in it)
    const portionierer = (b: Pixels, x: number, y: number, voll: boolean) => {
      b.rect(x, y, 1, 3, WEISS.deep); b.rect(x - 1, y + 3, 3, 1, WEISS.deep);
      if (voll) { b.rect(x - 1, y + 4, 3, 1, eis.base); b.set(x, y + 4, eis.light); }
    };
    // What the hand at x, y holds: the cone upright in the fist, or the scoop hanging
    const halten = (b: Pixels, x: number, y: number) => {
      if (waffel) tuete(b, x - 1 + (x > 12 ? 1 : 0), y - 2);
      else portionierer(b, x + (x > 12 ? 1 : 0), y + 1, false);
    };
    // The hair and headwear on a head whose left column is x and width w; seite: seen from the side (facing right)
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hat === "paper") {
        // A folded paper boat: a white band round the head and a ridge over it, a stripe along the band
        b.part(x, 4 + y, w, 2, WEISS, true);
        b.part(x + (seite ? 1 : 2), 2 + y, w - (seite ? 2 : 4), 3, WEISS, true);
        b.rect(x, 5 + y, w, 1, streif.base);
      } else if (p.hat === "boater") {
        // A flat straw crown with a band in the stripe colour over a wide brim
        b.part(x + 1, 2 + y, w - 2, 3, { deep: RILLE, dark: RILLE, base: WAFFEL, light: WAFFEL }, true);
        b.rect(x + 1, 4 + y, w - 2, 1, streif.base);
        if (seite) b.rect(x - 1, 5 + y, w + 2, 1, RILLE);
        else if (!hinten) b.rect(x - 1, 5 + y, w + 2, 1, RILLE);
        else b.rect(x - 1, 5 + y, w + 2, 1, WAFFEL);
      }
    };
    // The torso from x, y, w wide down to the hips: the striped shirt with the white apron, or the white jacket
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      if (jacke) {
        b.part(x, y, w, 9, WEISS);
        if (vorn) {
          b.rect(mitte - 2, y, 4, 1, streif.base);
          for (const yy of [y + 3, y + 5, y + 7]) { b.set(mitte - 2, yy, WEISS.deep); b.set(mitte + 1, yy, WEISS.deep); }
        } else if (!hinten) b.rect(x + w - 2, y, 2, 1, streif.base);
        else b.rect(mitte, y + 4, 1, 5, WEISS.dark);
        return;
      }
      b.part(x, y, w, 7, WEISS);
      for (const yy of [y + 1, y + 3, y + 5]) b.rect(x + 1, yy, w - 2, 1, streif.base);
      // The white apron from the waist to the knees, tied at the back
      if (vorn) { b.part(x, y + 6, w, 6, WEISS); b.rect(x, y + 6, w, 1, WEISS.dark); }
      else if (!hinten) { b.part(x + w - 3, y + 6, 3, 6, WEISS); b.rect(x, y + 6, w, 1, WEISS.dark); }
      else { b.rect(x, y + 6, w, 1, WEISS.dark); b.rect(mitte - 2, y + 6, 4, 1, WEISS.base); b.rect(mitte - 1, y + 7, 1, 2, WEISS.base); b.rect(mitte, y + 7, 1, 2, WEISS.dark); }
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
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      haare(b, 9, 9, hub, true, false);
      if (!arbeit) {
        // The near arm hangs, the tool in its hand
        arm(b, 11, 16 + hub);
        halten(b, 11, 21 + hub);
        return b;
      }
      if (waffel) {
        // Handing over: the hand reaches forward with the cone and draws back
        const vor = [0, 1, 2, 1][f];
        b.part(11, 16, 2, 3, jacke ? WEISS : haut); if (!jacke) { b.part(11, 16, 2, 2, WEISS); b.rect(11, 16, 2, 1, streif.base); }
        b.part(13, 18, 2 + vor, 2, jacke ? WEISS : haut);
        b.part(14 + vor, 18, 2, 2, haut);
        tuete(b, 15 + vor, 15);
        return b;
      }
      // Scooping: the arm reaches into the tub ahead, the scoop dips and comes up with a ball
      const tief = [0, 2, 3, 1][f];
      b.part(11, 16, 2, 3, jacke ? WEISS : haut); if (!jacke) { b.part(11, 16, 2, 2, WEISS); b.rect(11, 16, 2, 1, streif.base); }
      b.part(13, 18, 3, 2, jacke ? WEISS : haut);
      b.part(15, 18 + (tief > 1 ? 1 : 0), 2, 2, haut);
      portionierer(b, 17, 18 + tief, f >= 2);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUHE); b.part(12, 28 + rechts, 4, 3, SCHUHE);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
      } else b.rect(7, 7 + hub, 10, 5, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      // The free arm hangs at the side
      arm(b, fx, 16 + hub);
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        halten(b, tx, 21 + hub);
        return b;
      }
      if (!hinten) {
        const hy = 21 - [0, 1, 2, 1][f];
        b.part(tx, 16, 2, 3, jacke ? WEISS : haut); if (!jacke) { b.part(tx, 16, 2, 2, WEISS); b.rect(tx, 16, 2, 1, streif.base); }
        b.part(14, hy, tx - 13, 2, jacke ? WEISS : haut);
        if (waffel) {
          // Handing over: the hand lifts the cone towards the guest and lowers it again
          tuete(b, 11, hy - 3);
          b.part(13, hy, 2, 2, haut);
        } else {
          // Scooping before the belly: the scoop dips into the tub below and comes up full
          const tief = [0, 2, 3, 1][f];
          portionierer(b, 12, 19 + tief, f >= 2);
          b.part(12, hy - 1, 2, 2, haut);
        }
      } else {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 3, jacke ? WEISS : haut); b.part(tx - e + 1, 19, 2, 2, haut);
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
