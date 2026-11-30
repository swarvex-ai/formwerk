import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;

// Widths of the clay from the bottom row up (even, centred), and whether the top row shows the opening
const FORMEN: Record<string, { rows: number[]; offen: boolean }> = {
  pot: { rows: [4, 6, 6, 6, 4, 6], offen: true },
  bowl: { rows: [4, 6, 8, 8], offen: true },
  vase: { rows: [4, 4, 6, 6, 4, 2, 2, 4], offen: true },
  lump: { rows: [6, 6, 4], offen: false },
  cone: { rows: [4, 4, 4, 2, 2], offen: false },
  opened: { rows: [6, 6, 6], offen: true },
};

export const potter = defineSprite({
  id: "potter", category: "characters",
  title: { de: "Töpfer", en: "Potter" },
  description: {
    de: "Ein Töpfer mit hochgekrempelten Ärmeln und Schürze, der ein frisch gedrehtes Gefäß mit beiden Händen trägt oder einen Klumpen Ton zu Topf, Schale oder Vase formt: Statur, Kopfbedeckung, Schürze, Gefäß, dazu Haut-, Haar-, Hemd-, Schürzen-, Ton- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A potter with rolled-up sleeves and an apron who carries a freshly thrown vessel in both hands or shapes a lump of clay into a pot, bowl or vase: build, headwear, apron, vessel, plus skin, hair, shirt, apron, clay and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["none", "scarf", "cap"], default: "scarf", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { none: { de: "keine", en: "none" }, scarf: { de: "Kopftuch", en: "Headscarf" }, cap: { de: "Schiebermütze", en: "Flat cap" } },
      describe: { de: "Ohne Kopfbedeckung mit kurzem Haar, ein Kopftuch mit Knoten im Nacken oder eine Schiebermütze mit kurzem Schirm; Tuch und Mütze haben die Farbe der Schürze.", en: "Bare-headed with short hair, a headscarf knotted at the back of the neck, or a flat cap with a short peak; scarf and cap take the apron's colour." } },
    apron: { type: "boolean", default: true, label: { de: "Schürze", en: "Apron" },
      describe: { de: "Eine Latzschürze von der Brust bis zu den Knien mit Tonflecken, hinten mit einer Schleife gebunden; ohne sie sitzen die Flecken auf dem Hemd.", en: "A bib apron from the chest to the knees with clay stains, tied with a bow at the back; without it the stains sit on the shirt." } },
    ware: { type: "choice", options: ["pot", "bowl", "vase"], default: "pot", label: { de: "Gefäß", en: "Vessel" },
      labels: { pot: { de: "Topf", en: "Pot" }, bowl: { de: "Schale", en: "Bowl" }, vase: { de: "Vase", en: "Vase" } },
      describe: { de: "Das Gefäß in den Händen, das in der Formen-Animation aus dem Klumpen entsteht: ein bauchiger Topf (6 Pixel hoch), eine flache, breite Schale (4 Pixel) oder eine schlanke Vase mit engem Hals (8 Pixel).", en: "The vessel in the hands, which the shaping animation throws from the lump: a round-bellied pot (6 pixels tall), a wide shallow bowl (4 pixels) or a slender vase with a narrow neck (8 pixels)." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht, Unterarmen und Händen, von hell bis dunkel.", en: "Skin colour of face, forearms and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: braun, schwarz, blond oder grau.", en: "Colour of the hair: brown, black, blond or grey." } },
    shirt: { type: "color", default: "#d8ccb0", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemdes mit den hochgekrempelten Ärmeln, meist ungefärbtes Leinen.", en: "Colour of the shirt with its rolled-up sleeves, usually undyed linen." } },
    apronColour: { type: "color", default: "#5a6c80", label: { de: "Schürzenfarbe", en: "Apron colour" },
      describe: { de: "Farbe von Schürze, Kopftuch und Mütze, meist blaugraues oder braunes Segeltuch.", en: "Colour of the apron, headscarf and cap, usually blue-grey or brown canvas." } },
    clay: { type: "color", default: "#b0683e", label: { de: "Ton", en: "Clay" },
      describe: { de: "Farbe des Tons in Gefäß, Klumpen und Flecken: rotbrauner Ton, graubrauner Steinzeugton oder fast weißer Porzellanton.", en: "Colour of the clay in vessel, lump and stains: red-brown earthenware, grey-brown stoneware or near-white porcelain clay." } },
    trousers: { type: "color", default: "#4a4038", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Schuhe sind ein dunklerer Ton davon.", en: "Colour of the trousers; the shoes are a darker shade of it." } },
  },
  presets: {
    potter: { label: { de: "Töpfer", en: "Potter" }, values: { ware: "pot" } },
    bowls: { label: { de: "Schalendreherin", en: "Bowl thrower" }, values: { ware: "bowl", headwear: "none", hairColour: "#c8a060", apronColour: "#4a5a48", clay: "#a89880" } },
    porcelain: { label: { de: "Porzellanwerkstatt", en: "Porcelain workshop" }, values: { ware: "vase", headwear: "cap", build: "stout", apronColour: "#3a3c44", clay: "#e4e0d8", shirt: "#9ab0c0" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "shape", frames: 4, fps: 4, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), schurz = ramp(p.apronColour), ton = ramp(p.clay), hose = ramp(p.trousers);
    const SCHUH = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // The clay in the hands: in the shaping animation lump, cone, opened, then the finished vessel
    const form = (animation: string, f: number) => FORMEN[animation === "shape" ? ["lump", "cone", "opened", p.ware][f] : p.ware];
    // Draws the clay with its centre line at mx (between two pixels) and its bottom row at unten; the hands hold it at row 1
    const gefaess = (b: Pixels, mx: number, unten: number, g: { rows: number[]; offen: boolean }) => {
      g.rows.forEach((w, i) => {
        const x = mx - w / 2, y = unten - i, oben = i === g.rows.length - 1;
        b.rect(x, y, w, 1, i === 0 ? ton.dark : ton.base);
        if (i > 0) { b.set(x, y, ton.light); b.set(x + w - 1, y, ton.dark); }
        if (oben && g.offen && w >= 4) b.rect(x + 1, y, w - 2, 1, ton.deep);
      });
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9)
    const kopfbedeckung = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.headwear === "none") {
        b.part(x, 5 + y, w, 3, haar, true);
        if (seite) b.part(x, 8 + y, 2, 3, haar);
      } else if (p.headwear === "scarf") {
        b.part(x, 4 + y, w, 4, schurz, true); b.rect(x, 7 + y, w, 1, schurz.dark);
        if (seite) { b.part(x - 1, 8 + y, 2, 2, schurz); b.set(x - 2, 10 + y, schurz.dark); }
        else if (hinten) { b.part(x + w / 2 - 1, 8 + y, 2, 2, schurz); b.set(x + w / 2 - 2, 10 + y, schurz.dark); b.set(x + w / 2 + 1, 10 + y, schurz.dark); }
      } else {
        b.part(x, 4 + y, w, 3, schurz, true); b.rect(x, 6 + y, w, 1, schurz.dark);
        if (seite) b.rect(x + 6, 7 + y, 4, 1, schurz.deep);
        else if (!hinten) b.rect(x + 1, 7 + y, w - 2, 1, schurz.deep);
      }
    };
    // Clay stains on apron or shirt, three pixels
    const flecken = (b: Pixels, pts: [number, number][]) => { b.set(pts[0][0], pts[0][1], ton.base); b.set(pts[1][0], pts[1][1], ton.dark); b.set(pts[2][0], pts[2][1], ton.light); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUH); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, hemd);
      if (p.apron) {
        b.part(13 + k, 17 + hub, 3, 10, schurz); b.set(9 - k, 22 + hub, schurz.dark); b.set(8 - k, 23 + hub, schurz.dark);
        flecken(b, [[14 + k, 24 + hub], [13 + k, 20 + hub], [15 + k, 26 + hub]]);
      } else flecken(b, [[13 + k, 22 + hub], [12, 19 + hub], [14 + k, 24 + hub]]);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      kopfbedeckung(b, 9, 9, hub, true, false);
      // The near arm: rolled sleeve, forearm forward to the clay, the hand on its side
      const g = form(animation, f), x0 = 19 - g.rows[1] / 2;
      b.part(11, 16 + hub, 2, 3, hemd); b.rect(11, 19 + hub, 2, 1, hemd.light);
      b.part(11, 20 + hub, 2, 3, haut); b.part(13, 21 + hub, x0 - 12, 2, haut);
      gefaess(b, 19, 23 + hub, g); b.part(x0, 21 + hub, 1, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUH); b.part(12, 28 + rechts, 4, 3, SCHUH);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, hemd);
      if (!hinten) b.rect(10, 16 + hub, 4, 1, hemd.light);
      if (p.apron) {
        if (!hinten) {
          b.part(8, 17 + hub, 8, 11, schurz); b.set(9, 16 + hub, schurz.dark); b.set(14, 16 + hub, schurz.dark);
          flecken(b, [[10, 25 + hub], [13, 18 + hub], [14, 26 + hub]]);
        } else { b.rect(7 - k, 22 + hub, 10 + 2 * k, 1, schurz.dark); b.part(10, 22 + hub, 4, 2, schurz); b.rect(11, 24 + hub, 2, 2, schurz.dark); }
      } else if (!hinten) flecken(b, [[10, 23 + hub], [14, 18 + hub], [13, 24 + hub]]);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        b.rect(7, 8 + hub, 1, 3, haar.base); b.rect(16, 8 + hub, 1, 3, haar.base);
      } else b.rect(7, 7 + hub, 10, 6, haar.base);
      kopfbedeckung(b, 7, 10, hub, false, hinten);
      // Both arms: rolled sleeves, forearms bent in to the clay held before the apron; shaping, seen from behind the elbows work in and out
      const aus = hinten && animation === "shape" && f % 2 === 1 ? 1 : 0;
      for (const s of [-1, 1]) {
        const ax = s < 0 ? 5 - k : 17 + k;
        b.part(ax, 16 + hub, 2, 3, hemd); b.rect(ax, 19 + hub, 2, 1, hemd.light);
        b.part(ax + s * aus, 20 + hub, 2, 2, haut);
      }
      if (!hinten) {
        const g = form(animation, f), x0 = 12 - g.rows[1] / 2, x1 = 24 - x0;
        b.part(5 - k, 21 + hub, x0 - 4 + k, 2, haut); b.part(x1 - 1, 21 + hub, 19 + k - x1, 2, haut);
        gefaess(b, 12, 23 + hub, g); b.part(x0, 21 + hub, 1, 2, haut); b.part(x1 - 1, 21 + hub, 1, 2, haut);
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
