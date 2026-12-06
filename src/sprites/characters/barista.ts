import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const AUGE = hex("#2a2622"), TASSE = hex("#ecece4"), STAHL = hex("#a8acb4");

export const barista = defineSprite({
  id: "barista", category: "characters",
  title: { de: "Barista", en: "Barista" },
  description: {
    de: "Eine Barista oder ein Barista im Hemd mit hochgekrempelten Ärmeln und einer Latz- oder Hüftschürze, mit kurzen Haaren, Pferdeschwanz oder Dutt, ohne Kopfbedeckung, mit Schirmmütze oder Strickmütze; in der Hand eine Tasse auf der Untertasse oder ein Milchkännchen aus Stahl. Bei der Arbeit reicht die Hand die Tasse über die Theke, oder das Kännchen gießt Milch in die Tasse in der anderen Hand: Statur, Schürze, Frisur, Mütze, Gerät, dazu Haut-, Haar-, Hemd-, Schürzen- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A barista in a shirt with rolled-up sleeves and a bib or waist apron, with short hair, a ponytail or a bun, bare-headed, in a cap or a beanie; in the hand a cup on its saucer or a steel milk jug. At work the hand passes the cup across the counter, or the jug pours milk into the cup in the other hand: build, apron, hair, hat, tool, plus skin, hair, shirt, apron and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    apron: { type: "choice", options: ["bib", "waist"], default: "bib", label: { de: "Schürze", en: "Apron" },
      labels: { bib: { de: "Latzschürze", en: "bib apron" }, waist: { de: "Hüftschürze", en: "waist apron" } },
      describe: { de: "Eine Latzschürze mit Trägern und Tasche bis zu den Knien, oder eine kurze Hüftschürze, die hinten gebunden ist.", en: "A bib apron with straps and a pocket down to the knees, or a short waist apron tied at the back." } },
    hair: { type: "choice", options: ["short", "ponytail", "bun"], default: "bun", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, ponytail: { de: "Pferdeschwanz", en: "ponytail" }, bun: { de: "Dutt", en: "bun" } },
      describe: { de: "Kurze Haare, ein Pferdeschwanz, der hinten bis in den Nacken hängt, oder ein Dutt oben am Hinterkopf (unter einer Mütze nicht zu sehen).", en: "Short hair, a ponytail hanging down to the nape at the back, or a bun high on the back of the head (hidden under a hat)." } },
    hat: { type: "choice", options: ["none", "cap", "beanie"], default: "none", label: { de: "Mütze", en: "Hat" },
      labels: { none: { de: "keine", en: "none" }, cap: { de: "Schirmmütze", en: "cap" }, beanie: { de: "Strickmütze", en: "beanie" } },
      describe: { de: "Ohne Kopfbedeckung, eine Schirmmütze mit Schirm nach vorn oder eine Strickmütze mit Umschlag, beide in der Schürzenfarbe.", en: "Bare-headed, a cap with its peak to the front or a beanie with a folded band, both in the apron colour." } },
    tool: { type: "choice", options: ["cup", "jug"], default: "cup", label: { de: "Gerät", en: "Tool" },
      labels: { cup: { de: "Tasse", en: "cup" }, jug: { de: "Milchkännchen", en: "milk jug" } },
      describe: { de: "Eine weiße Tasse auf der Untertasse, die bei der Arbeit über die Theke gereicht wird, oder ein Milchkännchen aus Stahl, das bei der Arbeit Milch in die Tasse in der anderen Hand gießt.", en: "A white cup on its saucer that is passed across the counter at work, or a steel milk jug that pours milk into the cup in the other hand at work." } },
    skin: { type: "color", default: "#c8906a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#2e2420", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau.", en: "Colour of the hair: black, brown, blond, red or grey." } },
    shirt: { type: "color", default: "#e4e0d6", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #e4e0d6 weiß, #3a3a3e schwarz, #7a8ca8 Jeansblau, #8a3a34 Weinrot.", en: "Colour of the shirt: #e4e0d6 white, #3a3a3e black, #7a8ca8 denim blue, #8a3a34 wine red." } },
    apronColour: { type: "color", default: "#6a4a32", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe von Schürze und Mütze: #6a4a32 Leder, #2a2a2c schwarz, #2a5a46 grün, #3a4a6a Jeansblau.", en: "Colour of apron and hat: #6a4a32 leather, #2a2a2c black, #2a5a46 green, #3a4a6a denim." } },
    trousers: { type: "color", default: "#2a2a2c", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe von Hose und Schuhen: meist dunkel, #2a2a2c schwarz, #2e3440 dunkelblau, #5a5048 braungrau.", en: "Colour of trousers and shoes: usually dark, #2a2a2c black, #2e3440 navy, #5a5048 taupe." } },
  },
  presets: {
    cafe: { label: { de: "Café", en: "Café" }, values: { apron: "bib", hair: "bun", tool: "cup" } },
    "latte-art": { label: { de: "Milchschaum", en: "Latte art" }, values: { build: "stout", apron: "waist", hair: "short", hat: "beanie", tool: "jug", shirt: "#3a3a3e", apronColour: "#2a5a46", hairColour: "#8a5a34" } },
    "coffee-bar": { label: { de: "Kaffeebar", en: "Coffee bar" }, values: { apron: "waist", hair: "ponytail", hat: "cap", shirt: "#7a8ca8", apronColour: "#8a5a3a", hairColour: "#c89a50", skin: "#e8b896" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schurz = ramp(p.apronColour), hose = ramp(p.trousers);
    const SCHUHE = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark };
    const k = p.build === "stout" ? 1 : 0, latz = p.apron === "bib", kanne = p.tool === "jug";
    // An arm from the shoulder at x, y down: a shirt sleeve rolled up to a light cuff, a bare forearm and the hand
    const arm = (b: Pixels, x: number, y: number) => {
      b.part(x, y, 2, 4, hemd); b.rect(x, y + 4, 2, 1, hemd.light); b.part(x, y + 5, 2, 2, haut);
    };
    // A cup on its saucer whose cup starts at x, y
    const tasse = (b: Pixels, x: number, y: number) => {
      b.rect(x, y, 3, 2, TASSE); b.set(x + 1, y, AUGE); b.rect(x - 1, y + 2, 5, 1, TASSE);
    };
    // What the hand holds below x, y: the cup on its saucer, or the jug with its spout up
    const halten = (b: Pixels, x: number, y: number) => {
      if (kanne) { b.rect(x, y, 2, 3, STAHL); b.set(x + 2, y, STAHL); }
      else tasse(b, x, y);
    };
    // The hair and hat on a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      b.part(x, 4 + y, w, 3, haar, true);
      b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      if (p.hair === "bun" && p.hat === "none") {
        if (seite) b.part(x - 1, 2 + y, 4, 4, haar, true);
        else b.part(x + w / 2 - 2, 2 + y, 4, 3, haar, true);
      }
      if (p.hair === "ponytail") {
        if (seite) { b.rect(x - 1, 6 + y, 2, 6, haar.base); b.rect(x - 2, 9 + y, 1, 4, haar.dark); }
        else if (hinten) { b.rect(x + w / 2 - 1, 7 + y, 2, 7, haar.dark); b.rect(x + w / 2 - 2, 6 + y, 4, 1, schurz.light); }
      }
      if (p.hat === "cap") {
        b.part(x, 3 + y, w, 3, schurz, true);
        if (seite) b.rect(x + w - 2, 5 + y, 4, 1, schurz.dark);
        else if (!hinten) b.rect(x, 5 + y, w, 1, schurz.dark);
        else b.rect(x + w / 2 - 1, 5 + y, 2, 1, haar.base);
      } else if (p.hat === "beanie") {
        b.part(x, 2 + y, w, 5, schurz, true);
        b.rect(x, 5 + y, w, 2, schurz.light);
      }
    };
    // The torso from x, y, w wide down to the hips: the shirt with a placket, and the bib or waist apron
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, hinten: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      b.part(x, y, w, 7, hemd);
      if (vorn) { b.rect(mitte - 2, y, 4, 1, hemd.light); if (latz) b.rect(mitte, y, 1, 2, hemd.dark); else b.rect(mitte, y + 1, 1, 5, hemd.dark); }
      if (latz) {
        b.part(vorn ? mitte - 3 : x + w - 3, y + 2, vorn ? 6 : 3, 5, schurz);
        if (vorn) { b.part(x, y + 6, w, 6, schurz); b.rect(mitte - 2, y + 8, 4, 2, schurz.dark); }
        else if (!hinten) b.part(x + w - 3, y + 6, 3, 6, schurz);
        if (vorn || hinten) for (const sx of [x + 1, x + w - 2]) b.rect(sx, y, 1, vorn ? 2 : 6, schurz.base);
        if (hinten) b.rect(x, y + 6, w, 1, schurz.base);
        return;
      }
      // Waist apron: a short skirt from the waist, tied in a bow at the back
      if (vorn) { b.part(x, y + 6, w, 5, schurz); b.rect(x, y + 6, w, 1, schurz.dark); }
      else if (!hinten) { b.part(x + w - 3, y + 6, 3, 5, schurz); b.rect(x, y + 6, w, 1, schurz.dark); }
      else { b.rect(x, y + 6, w, 1, schurz.dark); b.rect(mitte - 2, y + 6, 4, 1, schurz.base); b.rect(mitte - 1, y + 7, 1, 2, schurz.base); b.rect(mitte, y + 7, 1, 2, schurz.dark); }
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
        // The near arm hangs, the tool hangs from the hand
        arm(b, 11, 16 + hub);
        halten(b, 11, 23 + hub);
        return b;
      }
      if (kanne) {
        // Pouring: the far hand holds the cup ahead, the jug above it tips and a thin stream of milk runs down
        const kipp = f % 2 === 1;
        tasse(b, 18, 21); b.set(17, 22, haut.dark);
        b.part(11, 16, 2, 4, hemd); b.part(13, 18, 2, 2, haut);
        b.rect(15, 17, 3, 3, STAHL);
        if (kipp) { b.set(18, 18, STAHL); b.rect(19, 19, 1, 2, TASSE); }
        else b.set(18, 17, STAHL);
        return b;
      }
      // Serving: the hand slides the cup forward across the counter and back
      const vor = [0, 1, 2, 1][f];
      b.part(11, 16, 2, 3, hemd); b.part(13, 18, 2 + vor, 2, haut);
      tasse(b, 16 + vor, 16);
      b.part(15 + vor, 18, 2, 2, haut);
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
        for (const x of [7, 16]) b.rect(x, 7 + hub, 1, p.hair === "short" ? 2 : 4, haar.base);
      } else b.rect(7, 7 + hub, 10, p.hair === "short" ? 5 : 6, haar.base);
      haare(b, 7, 10, hub, false, hinten);
      // The free arm hangs at the side
      arm(b, fx, 16 + hub);
      if (!arbeit) {
        arm(b, tx, 16 + hub);
        halten(b, tx, 23 + hub);
        return b;
      }
      if (!hinten) {
        if (kanne) {
          // Pouring before the belly: the free hand holds the cup, the jug above it tips and milk runs into it
          const kipp = f % 2 === 1, hx = 11;
          tasse(b, 7 - k, 21);
          b.part(tx, 16, 2, 3, hemd); b.part(hx + 2, 18, tx - hx - 1, 2, haut);
          b.rect(hx - 2, 16 + (kipp ? 1 : 0), 3, 3, STAHL);
          if (kipp) { b.set(hx - 3, 18, STAHL); b.rect(hx - 3, 19, 1, 2, TASSE); }
          else b.set(hx - 3, 16, STAHL);
          b.part(hx, 18, 2, 2, haut);
        } else {
          // Serving: the hand lifts the cup towards the guest and lowers it again
          const hy = 21 - [0, 1, 2, 1][f];
          b.part(tx, 16, 2, 3, hemd); b.part(14, hy, tx - 13, 2, haut);
          tasse(b, 11, hy - 1);
          b.part(13, hy, 2, 2, haut);
        }
      } else {
        // From behind only the elbow shows, moving out and in
        const e = [0, 1, 2, 1][f];
        b.part(tx - e, 16, 2, 3, hemd); b.part(tx - e + 1, 19, 2, 2, haut);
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
