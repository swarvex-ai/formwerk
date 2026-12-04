import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const BLECH = ramp("#7a808c"), PAPIER = ramp("#efe6cf"), GLANZ = hex("#ffffff");

export const rubberStamp = defineSprite({
  id: "rubber-stamp", category: "items",
  title: { de: "Stempel", en: "Rubber stamp" },
  description: {
    de: "Ein Stempel aus dem Büro als Pixel-Symbol für Inventar, Amtsstuben, Post- und Bürospiele: ein Holzblock mit Gummiplatte in Stempelfarbe, oben ein Griff als Kugel oder Pilz, auf Wunsch mit Papierschild vorn und auf einem offenen Stempelkissen stehend. 16 × 16 Pixel.",
    en: "A rubber stamp from an office as a pixel icon for inventories, town halls, post offices and office games: a wooden block with a rubber plate in the ink colour, a ball or mushroom handle on top, optionally with a paper label on its front and standing on an open ink pad. 16 × 16 pixels.",
  },
  params: {
    handle: { type: "choice", options: ["ball", "mushroom"], default: "ball", label: { de: "Griff", en: "Handle" },
      labels: { ball: { de: "Kugel", en: "ball" }, mushroom: { de: "Pilz", en: "mushroom" } },
      describe: { de: "Eine runde Kugel, 4 Pixel hoch, wie bei einem alten Holzstempel, oder ein breiter flacher Pilz, 3 Pixel hoch, wie bei einem großen Behördenstempel.", en: "A round ball, 4 pixels tall, like on an old wooden stamp, or a wide flat mushroom, 3 pixels tall, like on a large office stamp." } },
    width: { type: "integer", min: 6, max: 12, default: 8, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des Holzblocks und der Gummiplatte in Pixeln: 6 ein kleiner Namensstempel, 8 üblich, 12 ein breiter Adressstempel.", en: "Width of the wooden block and the rubber plate in pixels: 6 a small name stamp, 8 usual, 12 a wide address stamp." } },
    block: { type: "integer", min: 2, max: 4, default: 3, label: { de: "Blockhöhe", en: "Block height" },
      describe: { de: "Höhe des Holzblocks in Reihen, ohne die Gummiplatte: 2 flach, 3 üblich, 4 ein hoher Block.", en: "Height of the wooden block in rows, without the rubber plate: 2 flat, 3 usual, 4 a tall block." } },
    neck: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Hals", en: "Neck" },
      describe: { de: "Reihen des schmalen Halses zwischen Griff und Block: 1 kurz, 2 üblich, 3 ein langer Hals.", en: "Rows of the narrow neck between the handle and the block: 1 short, 2 usual, 3 a long neck." } },
    label: { type: "boolean", default: true, label: { de: "Schild", en: "Label" },
      describe: { de: "An: ein helles Papierschild vorn auf dem Block, ab Blockhöhe 3 mit einer Zeile Schrift in Stempelfarbe. Aus: blankes Holz.", en: "On: a light paper label on the front of the block, from block height 3 with a line of text in the ink colour. Off: bare wood." } },
    pad: { type: "boolean", default: true, label: { de: "Stempelkissen", en: "Ink pad" },
      describe: { de: "An: der Stempel steht auf einem offenen Stempelkissen, einer flachen Blechdose 4 Pixel breiter als der Block mit getränktem Filz in Stempelfarbe. Aus: er steht allein.", en: "On: the stamp stands on an open ink pad, a flat tin 4 pixels wider than the block with felt soaked in the ink colour. Off: it stands alone." } },
    ink: { type: "color", default: "#c0392b", label: { de: "Stempelfarbe", en: "Ink" },
      describe: { de: "Farbe der Gummiplatte, des Filzes und der Schrift: #c0392b Rot, #2f4fa8 Blau, #2a2a30 Schwarz, #3a8a4a Grün.", en: "Colour of the rubber plate, the felt and the text: #c0392b red, #2f4fa8 blue, #2a2a30 black, #3a8a4a green." } },
    wood: { type: "color", default: "#a8703c", label: { de: "Holz", en: "Wood" },
      describe: { de: "Farbe von Griff und Block: #a8703c Buche, #5e3b22 Nussbaum, #2a2a30 schwarz lackiert.", en: "Colour of the handle and the block: #a8703c beech, #5e3b22 walnut, #2a2a30 black lacquer." } },
  },
  presets: {
    office: { label: { de: "Bürostempel", en: "Office stamp" }, values: { handle: "ball", width: 8, block: 3, pad: true } },
    "name-stamp": { label: { de: "Namensstempel", en: "Name stamp" }, values: { width: 6, block: 2, neck: 3, pad: false, ink: "#2f4fa8" } },
    official: { label: { de: "Amtsstempel", en: "Official stamp" }, values: { handle: "mushroom", width: 12, block: 4, neck: 1, wood: "#2a2a30", ink: "#2a2a30" } },
    "post-office": { label: { de: "Poststempel", en: "Post office stamp" }, values: { handle: "mushroom", width: 10, block: 3, label: false, wood: "#5e3b22" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const holz = ramp(p.wood), farbe = ramp(p.ink);
    const kugel = p.handle === "ball", kh = kugel ? 4 : 3, kissen = p.pad ? 2 : 0;
    // From top to bottom: handle, neck, block, rubber plate, ink pad; centred in rows 1 to 14
    const hoch = kh + p.neck + p.block + 1 + kissen, top = 1 + Math.floor((14 - hoch) / 2);
    const hals = top + kh, bt = hals + p.neck, gummi = bt + p.block;
    const L = 8 - Math.ceil(p.width / 2), R = L + p.width - 1, cx = L + p.width / 2;
    return () => {
      const b = new Pixels(W, H);
      // The ink pad: soaked felt on top with a lighter fleck, the tin's side below
      if (p.pad) {
        const pw = Math.min(p.width + 4, p.width % 2 ? 13 : 14), pl = L - (pw - p.width) / 2, y = gummi + 1;
        b.rect(pl, y, pw, 1, farbe.base);
        b.set(pl, y, BLECH.light); b.set(pl + pw - 1, y, BLECH.light);
        b.set(pl + 1, y, farbe.light);
        b.rect(pl, y + 1, pw, 1, BLECH.dark);
        b.set(pl, y + 1, BLECH.base);
      }
      // The rubber plate under the block, one row in the ink's dark tone
      b.rect(L, gummi, p.width, 1, farbe.dark);
      // The block with three-tone shading, optionally a paper label on its front
      b.part(L, bt, p.width, p.block, holz);
      if (p.label) {
        const ly = p.block >= 3 ? bt + 1 : bt, lh = p.block >= 4 ? 2 : 1;
        b.rect(L + 1, ly, p.width - 2, lh, PAPIER.base);
        if (p.block >= 3) for (let x = L + 2; x < R - 1; x += 2) b.set(x, ly + lh - 1, farbe.base);
      }
      // The neck: 2 pixels wide over an even block, 3 over an odd one
      for (let y = hals; y < bt; y++) for (let x = L; x <= R; x++) {
        const d = x + 0.5 - cx;
        if (Math.abs(d) < 1.01) b.set(x, y, d < 0 ? holz.light : d > 0.5 ? holz.dark : holz.base);
      }
      if (kugel) {
        // A round ball with a white highlight top left
        b.ellipse(cx, top + 2, p.width % 2 ? 2.5 : 2, 2, holz);
        b.set(Math.floor(cx - 1), top + 1, GLANZ);
      } else {
        // A flat mushroom: a narrower top row, a full row, a dark underside
        const mw = Math.min(p.width, p.width % 2 ? 7 : 8), ml = L + (p.width - mw) / 2;
        b.rect(ml + 1, top, mw - 2, 1, holz.light);
        b.rect(ml, top + 1, mw, 1, holz.base);
        b.set(ml, top + 1, holz.light);
        b.rect(ml, top + 2, mw, 1, holz.dark);
        b.set(ml + 1, top, GLANZ);
      }
      return b;
    };
  },
});
