import { hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const SAITE = hex("#f4ecd8");

export const lute = defineSprite({
  id: "lute", category: "items",
  title: { de: "Laute", en: "Lute" },
  description: {
    de: "Eine Laute als Pixel-Symbol für Inventar, Barden und Musik: ein birnenförmiger Korpus mit heller Decke und Schallloch, ein Hals mit Bünden und ein Wirbelkasten, nach hinten geknickt oder gerade. Im Lauf \"strum\" schwingen die Saiten. 16 × 16 Pixel.",
    en: "A lute as a pixel icon for inventories, bards and music: a pear-shaped body with a light soundboard and a sound hole, a neck with frets and a pegbox, bent back or straight. In the \"strum\" loop the strings vibrate. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 6, max: 9, default: 8, label: { de: "Korpuslänge", en: "Body length" },
      describe: { de: "Länge des Korpus in Pixelzeilen: 6 eine kleine Mandoline, 8 eine Laute, 9 eine große Oud.", en: "Length of the body in pixel rows: 6 a small mandolin, 8 a lute, 9 a big oud." } },
    width: { type: "integer", min: 6, max: 10, default: 8, label: { de: "Korpusbreite", en: "Body width" },
      describe: { de: "Breite des Korpus an der breitesten Stelle in Pixeln: 6 schlank, 8 üblich, 10 bauchig wie eine Oud.", en: "Width of the body at its widest in pixels: 6 slender, 8 usual, 10 round-bellied like an oud." } },
    neck: { type: "integer", min: 2, max: 5, default: 4, label: { de: "Halslänge", en: "Neck length" },
      describe: { de: "Länge des Halses in Pixelzeilen: 2 kurz wie bei einer Oud, 4 üblich, 5 lang wie bei einer Cister; bei langem Korpus wird er kürzer, damit alles ins Bild passt.", en: "Length of the neck in pixel rows: 2 short as on an oud, 4 usual, 5 long as on a cittern; with a long body it gets shorter so that everything fits." } },
    head: { type: "choice", options: ["bent", "straight"], default: "bent", label: { de: "Wirbelkasten", en: "Pegbox" },
      labels: { bent: { de: "geknickt", en: "bent back" }, straight: { de: "gerade", en: "straight" } },
      describe: { de: "Form des Wirbelkastens: nach hinten geknickt wie bei Laute und Oud (schräg zur Seite), oder gerade wie bei Mandoline und Cister.", en: "Shape of the pegbox: bent back as on a lute or an oud (slanting to the side), or straight as on a mandolin or a cittern." } },
    rose: { type: "boolean", default: true, label: { de: "Rosette", en: "Rose" },
      describe: { de: "An: ein geschnitzter Ring um das Schallloch (ab Korpuslänge und -breite 8). Aus: ein einfaches, dunkles Loch.", en: "On: a carved ring around the sound hole (from body length and width 8). Off: a plain dark hole." } },
    frets: { type: "boolean", default: true, label: { de: "Bünde", en: "Frets" },
      describe: { de: "An: helle Bünde quer über dem Hals in jeder zweiten Zeile. Aus: ein glattes Griffbrett wie bei einer Oud.", en: "On: light frets across the neck on every other row. Off: a smooth fingerboard as on an oud." } },
    top: { type: "color", default: "#e8c080", label: { de: "Decke", en: "Soundboard" },
      describe: { de: "Farbe der Decke vorn: #e8c080 helle Fichte, #c89860 gealtert, #f0dca8 fast weiß.", en: "Colour of the soundboard at the front: #e8c080 light spruce, #c89860 aged, #f0dca8 almost white." } },
    wood: { type: "color", default: "#8a4a28", label: { de: "Holz", en: "Wood" },
      describe: { de: "Farbe von Rand, Hals und Wirbelkasten: #8a4a28 Ahorn rotbraun, #5a3420 dunkles Nussholz, #a83c30 rot lackiert.", en: "Colour of the rim, neck and pegbox: #8a4a28 reddish-brown maple, #5a3420 dark walnut, #a83c30 red lacquer." } },
  },
  presets: {
    lute: { label: { de: "Laute", en: "Lute" }, values: { head: "bent", rose: true, frets: true } },
    oud: { label: { de: "Oud", en: "Oud" }, values: { length: 9, width: 10, neck: 2, frets: false, wood: "#5a3420" } },
    mandolin: { label: { de: "Mandoline", en: "Mandolin" }, values: { length: 6, width: 8, neck: 4, head: "straight", rose: false, top: "#f0dca8" } },
    bard: { label: { de: "Bardenlaute", en: "Bard's lute" }, values: { width: 7, neck: 5, wood: "#a83c30", top: "#c89860" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "strum", frames: 4, fps: 8, loop: true }],
  grounded: false,
  build(p) {
    const decke = ramp(p.top), holz = ramp(p.wood);
    const kopf = 3;
    // Korpus unten auf Zeile 14, darüber Hals und Wirbelkasten; der Hals wird kürzer, wenn sonst Zeile 1 überschritten würde
    const unten = 14, oben = unten - p.length + 1;
    const hals = Math.min(p.neck, oben - 1 - kopf);
    const sattel = oben - hals;
    const cx = 8, rx = p.width / 2;
    // Halbe Breite je Zeile: oben schmal am Hals, am breitesten bei 62 % der Länge, unten wieder etwas schmaler
    const breite = (i: number) => Math.max(1, rx * Math.pow(Math.sin(Math.PI * 0.81 * ((i + 0.5) / p.length)), 0.55));
    const zeilen = Array.from({ length: p.length }, (_, i) => {
      const hw = breite(i);
      const l = Math.round(cx - hw);
      return { y: oben + i, l, r: 2 * cx - 1 - l };
    });
    // Schallloch bei 40 % der Länge, der Rosettenring braucht Länge und Breite 8; der Steg sitzt zwei Zeilen über dem Boden,
    // bei großem Loch eine, damit darunter immer eine Saitenzeile schwingt
    const ring = p.rose && p.width >= 8 && p.length >= 8;
    const loch = oben + Math.round(p.length * 0.4) - 1, lochEnde = loch + (ring ? 2 : 1);
    const steg = Math.min(unten - 1, Math.max(unten - 2, lochEnde + 2));
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      // Korpus: Decke hell mit Licht links, Rand rechts und unten im Holzton
      for (const [i, z] of zeilen.entries()) {
        for (let x = z.l; x <= z.r; x++) {
          const rand = x === z.r || i === p.length - 1;
          b.set(x, z.y, rand ? holz.base : x === z.l ? decke.light : decke.base);
        }
        if (i === p.length - 1) b.set(z.l, z.y, holz.dark);
        b.set(z.r, z.y, holz.dark);
      }
      // Schallloch: 2 × 2 dunkel gefüllt; die Rosette als Ring im dunklen Deckenton darum (ab Länge und Breite 8)
      if (ring) {
        b.rect(cx - 2, loch, 4, 2, decke.dark); b.rect(cx - 1, loch - 1, 2, 4, decke.dark);
      }
      b.rect(cx - 1, loch, 2, 2, holz.deep);
      // Steg: ein dunkler Querbalken
      b.rect(cx - 2, steg, 4, 1, holz.dark);
      // Hals: zwei Spalten Griffbrett, Bünde als helle Querstriche
      for (let y = sattel; y < oben; y++) {
        b.set(cx - 1, y, holz.base); b.set(cx, y, holz.dark);
        if (p.frets && (oben - y) % 2 === 0) { b.set(cx - 1, y, holz.light); b.set(cx, y, holz.light); }
      }
      // Wirbelkasten: geknickt schräg nach links oben, gerade als breiteres Brett; Wirbel als helle Punkte zur Seite
      if (p.head === "bent") {
        for (let k = 1; k <= kopf; k++) {
          const x = cx - 1 - k, y = sattel - k;
          b.set(x, y, holz.base); b.set(x + 1, y, holz.dark);
          b.set(x + 2, y, SAITE);
        }
      } else {
        b.part(cx - 2, sattel - kopf, 4, kopf, holz);
        for (let k = 0; k < kopf; k += 2) { b.set(cx - 3, sattel - kopf + k, SAITE); b.set(cx + 2, sattel - kopf + k, SAITE); }
      }
      // Saiten über der Decke, vom Halsansatz zum Steg, nicht über dem Schallloch; im Lauf "strum" schwingen sie unter dem Loch um eine Spalte
      const aus = animation === "strum" ? [0, 1, 0, -1][f] : 0;
      for (let y = oben; y < steg; y++) {
        if (y >= loch - (ring ? 1 : 0) && y <= lochEnde) continue;
        b.set(cx - 1 + (y > lochEnde ? aus : 0), y, SAITE);
      }
      return b;
    };
  },
});
