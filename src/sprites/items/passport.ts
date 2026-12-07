import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const passport = defineSprite({
  id: "passport", category: "items",
  title: { de: "Reisepass", en: "Passport" },
  description: {
    de: "Ein Reisepass als Pixel-Symbol für Flughäfen, Grenzen, Reisen und Inventare: geschlossen mit farbigem Einband, goldenem Wappen und zwei Schriftzeilen, auf Wunsch mit einer herausschauenden Bordkarte, oder aufgeschlagen mit Passbild, Datenzeilen und einem Einreisestempel. 16 × 16 Pixel.",
    en: "A passport as a pixel icon for airports, borders, travel and inventories: closed with a coloured cover, a gold emblem and two lines of lettering, optionally with a boarding pass sticking out, or open with a photo, data lines and an entry stamp. 16 × 16 pixels.",
  },
  params: {
    view: { type: "choice", options: ["closed", "open"], default: "closed", label: { de: "Ansicht", en: "View" },
      labels: { closed: { de: "geschlossen", en: "closed" }, open: { de: "aufgeschlagen", en: "open" } },
      describe: { de: "Geschlossen zeigt den Einband von vorn, aufgeschlagen die Seite mit Passbild und Daten links und einen Stempel rechts.", en: "Closed shows the cover from the front, open shows the page with photo and data on the left and a stamp on the right." } },
    width: { type: "integer", min: 9, max: 12, default: 11, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite des geschlossenen Passes in Pixeln: 9 schmal, 11 üblich, 12 breit. Aufgeschlagen ist jede Seite halb so breit wie das Bild.", en: "Width of the closed passport in pixels: 9 narrow, 11 usual, 12 wide. Open, each page is half as wide as the picture." } },
    height: { type: "integer", min: 11, max: 14, default: 14, label: { de: "Höhe", en: "Height" },
      describe: { de: "Höhe des geschlossenen Passes in Pixeln: 11 gedrungen, 14 füllt das Bild. Aufgeschlagen ist er 3 Pixel niedriger, weil er quer liegt.", en: "Height of the closed passport in pixels: 11 stocky, 14 fills the picture. Open it is 3 pixels lower, because it lies crosswise." } },
    emblem: { type: "choice", options: ["crest", "globe", "star"], default: "crest", label: { de: "Wappen", en: "Emblem" },
      labels: { crest: { de: "Wappenschild", en: "crest" }, globe: { de: "Erdkugel", en: "globe" }, star: { de: "Stern", en: "star" } },
      describe: { de: "Das goldene Zeichen auf dem Einband: ein Wappenschild, eine Erdkugel mit Längen- und Breitenkreis oder ein Stern.", en: "The gold sign on the cover: a shield, a globe with a meridian and the equator, or a star." } },
    ticket: { type: "boolean", default: false, label: { de: "Bordkarte", en: "Boarding pass" },
      describe: { de: "Eine Bordkarte steckt im geschlossenen Pass und schaut oben zwei Pixel heraus; der Einband wird dafür um zwei Pixel niedriger.", en: "A boarding pass is tucked into the closed passport and sticks out two pixels at the top; the cover gets two pixels lower for it." } },
    cover: { type: "color", default: "#7a2232", label: { de: "Einband", en: "Cover" },
      describe: { de: "Farbe des Einbands: #7a2232 weinrot, #22325e dunkelblau, #2c5236 dunkelgrün, #2a2a30 schwarz.", en: "Colour of the cover: #7a2232 burgundy, #22325e navy, #2c5236 dark green, #2a2a30 black." } },
    gold: { type: "color", default: "#d8b048", label: { de: "Prägung", en: "Lettering" },
      describe: { de: "Farbe der Prägung auf dem Einband: #d8b048 gold, #c8c8c8 silber.", en: "Colour of the lettering and emblem on the cover: #d8b048 gold, #c8c8c8 silver." } },
    stamp: { type: "color", default: "#3a5ab0", label: { de: "Stempel", en: "Stamp" },
      describe: { de: "Farbe des Einreisestempels auf der aufgeschlagenen Seite: #3a5ab0 blau, #b03a3a rot, #3a8a4a grün.", en: "Colour of the entry stamp on the open page: #3a5ab0 blue, #b03a3a red, #3a8a4a green." } },
  },
  presets: {
    navy: { label: { de: "Dunkelblau", en: "Navy" }, values: { cover: "#22325e", emblem: "globe" } },
    green: { label: { de: "Grün mit Stern", en: "Green with star" }, values: { cover: "#2c5236", emblem: "star", width: 10, height: 13 } },
    stamped: { label: { de: "Aufgeschlagen", en: "Stamped" }, values: { view: "open", stamp: "#b03a3a" } },
    boarding: { label: { de: "Mit Bordkarte", en: "With boarding pass" }, values: { ticket: true, cover: "#2a2a30", gold: "#c8c8c8" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const c = ramp(p.cover), g = ramp(p.gold), s = ramp(p.stamp), papier = ramp("#ece4cc"), haut = hex("#d89c74");
    const w = p.width as number, h = p.height as number;
    // the emblems as masks, five rows on a tall cover and three on a short one
    const zeichen: Record<string, string[][]> = {
      crest: [["#####", "#####", "#####", ".###.", "..#.."], ["###", "###", ".#."]],
      globe: [[".###.", "#.#.#", "#####", "#.#.#", ".###."], ["###", "#.#", "###"]],
      star: [["#.#.#", ".###.", "#####", ".###.", "#.#.#"], [".#.", "###", ".#."]],
    };
    return () => {
      const b = new Pixels(W, H);
      if (p.view === "open") {
        // two pages side by side with the cover showing as a rim at the sides and the bottom, the fold in the middle
        const oh = h - 3, y0 = Math.round((16 - oh) / 2), y1 = y0 + oh - 1;
        b.rect(1, y0, 14, oh, c.dark);
        b.rect(2, y0, 12, oh - 1, papier.base);
        b.rect(7, y0, 2, oh - 1, papier.dark);
        // left page: the photo (hair, face, shoulders) on a light ground and two data lines beside it
        const py = y0 + 1;
        b.rect(2, py, 3, 4, papier.light);
        b.rect(2, py, 3, 1, c.deep);
        b.set(2, py + 1, c.deep); b.set(4, py + 1, c.deep);
        b.rect(3, py + 1, 1, 2, haut);
        b.rect(2, py + 3, 3, 1, c.base);
        b.rect(5, py + 1, 2, 1, papier.deep);
        b.set(5, py + 3, papier.deep);
        // the machine-readable zone: rows of dashes at the bottom of the left page, two when the page is tall enough
        for (let x = 2; x <= 6; x++) {
          if (x !== 4) b.set(x, oh < 9 ? y1 - 1 : y1 - 2, papier.deep);
          if (x !== 5 && oh >= 11) b.set(x, y1 - 4, papier.deep);
        }
        // right page: a round entry stamp, a ring with a dot in the middle
        const sx = 9, sy = y0 + Math.max(1, Math.floor((oh - 6) / 2));
        const ring = [".###.", "#...#", "#.#.#", "#...#", ".###."];
        ring.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === "#") b.set(sx + i, sy + j, s.base); }));
        return b;
      }
      const ch = p.ticket ? h - 2 : h;
      const x0 = Math.round((16 - w) / 2), y0 = Math.round((16 - h) / 2) + h - ch, x1 = x0 + w - 1, y1 = y0 + ch - 1;
      if (p.ticket) {
        // the boarding pass sticks out at the top, white with a coloured band, a little right of the middle
        const tx = x0 + 2, tw = w - 4;
        b.rect(tx, y0 - 2, tw, 2, papier.light);
        b.rect(tx, y0 - 2, tw, 1, s.base);
      }
      // the cover with its spine on the left and the page block showing on the right
      b.part(x0, y0, w - 1, ch, c);
      b.rect(x0, y0, 1, ch, c.dark);
      b.rect(x1, y0 + 1, 1, ch - 1, papier.dark);
      // the country name on top, the emblem and the word "passport" under it, all in gold
      const mid = x0 + (w - 1) / 2, lw = w - 5, lx = Math.round(mid - lw / 2);
      b.rect(lx, y0 + 2, lw, 1, g.base);
      const maske = zeichen[p.emblem as string][ch >= 12 ? 0 : 1], n = maske.length;
      const ex = Math.round(mid - n / 2), ey = y0 + 4;
      maske.forEach((row, j) => [...row].forEach((z, i) => { if (z === "#") b.set(ex + i, ey + j, i === 0 && n > 3 ? g.light : g.base); }));
      const ly = ey + n + 1;
      if (ly <= y1 - 2) b.rect(lx + 1, ly, Math.max(1, lw - 2), 1, g.base);
      return b;
    };
  },
});
