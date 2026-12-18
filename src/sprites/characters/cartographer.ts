import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const HOLZ = ramp("#9a6a40"), PAPIER = hex("#ece0bc");

export const cartographer = defineSprite({
  id: "cartographer", category: "characters",
  title: { de: "Kartograf", en: "Cartographer" },
  description: {
    de: "Eine Kartografin oder ein Kartograf in einem langen Rock, einer Weste oder nur im Hemd, mit kurzem Haar, einem Zopf im Nacken oder einer Glatze und auf Wunsch mit runder Brille. Bei der Arbeit steht die Figur an einem schrägen Zeichenbrett mit einer Karte und zeichnet mit einer Feder oder greift mit einem Stechzirkel Strecken ab. Statur, Kleidung, Frisur, Brille, Werkzeug, dazu Haut-, Haar-, Hemd-, Rock- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A cartographer in a long coat, a waistcoat or the shirt alone, with short hair, a queue tied at the neck or a bald head, and round spectacles if wanted. At work they stand at a sloping drawing board with a map and draw with a quill or step off distances with a pair of dividers. Build, clothes, hair, spectacles, tool, plus skin, hair, shirt, coat and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    clothes: { type: "choice", options: ["coat", "waistcoat", "none"], default: "coat", label: { de: "Kleidung", en: "Clothes" },
      labels: { coat: { de: "langer Rock", en: "long coat" }, waistcoat: { de: "Weste", en: "waistcoat" }, none: { de: "nur Hemd", en: "shirt only" } },
      describe: { de: "Ein langer Rock bis zu den Knien, vorn offen über dem Hemd, eine Weste über dem Hemd bis zur Hüfte oder nur das Hemd.", en: "A long coat down to the knees, open at the front over the shirt, a waistcoat over the shirt down to the hips, or the shirt alone." } },
    hair: { type: "choice", options: ["short", "queue", "bald"], default: "queue", label: { de: "Frisur", en: "Hair" },
      labels: { short: { de: "kurz", en: "short" }, queue: { de: "Zopf", en: "queue" }, bald: { de: "Glatze", en: "bald" } },
      describe: { de: "Kurzes Haar, zurückgekämmtes Haar mit einem kurzen Zopf im Nacken, mit einer dunklen Schleife gebunden, oder eine Glatze mit einem Haarkranz über den Ohren.", en: "Short hair, hair combed back into a short queue at the neck tied with a dark ribbon, or a bald head with a fringe of hair above the ears." } },
    spectacles: { type: "boolean", default: true, label: { de: "Brille", en: "Spectacles" },
      describe: { de: "Eine runde Brille mit hellen Gläsern auf der Nase.", en: "Round spectacles with light lenses on the nose." } },
    tool: { type: "choice", options: ["quill", "dividers"], default: "quill", label: { de: "Werkzeug", en: "Tool" },
      labels: { quill: { de: "Feder", en: "quill" }, dividers: { de: "Stechzirkel", en: "dividers" } },
      describe: { de: "Womit die Figur auf der Karte arbeitet: eine helle Schreibfeder, die über das Brett zeichnet, oder ein Stechzirkel, der Schritt für Schritt über die Karte wandert.", en: "What the figure works with on the map: a light quill pen drawing across the board, or a pair of dividers walking step by step across the map." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a28", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: #5a3a28 Braun, #2a2224 Schwarz, #c8a060 Blond, #b8b4ac Grau.", en: "Colour of the hair: #5a3a28 brown, #2a2224 black, #c8a060 blond, #b8b4ac grey." } },
    shirt: { type: "color", default: "#e2dccc", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Hemds: #e2dccc Naturweiß, #9ab0c8 Hellblau, #c8b890 Sand.", en: "Colour of the shirt: #e2dccc natural white, #9ab0c8 light blue, #c8b890 sand." } },
    coat: { type: "color", default: "#2e4a6a", label: { de: "Rock", en: "Coat" },
      describe: { de: "Farbe von Rock oder Weste: #2e4a6a Marineblau, #5a3a2a Braun, #3a5a40 Flaschengrün.", en: "Colour of the coat or waistcoat: #2e4a6a navy, #5a3a2a brown, #3a5a40 bottle green." } },
    trousers: { type: "color", default: "#4a4038", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind dunkler: #4a4038 Braungrau, #3a3a40 Anthrazit, #6a5a40 Hellbraun.", en: "Colour of the trousers; the shoes are darker: #4a4038 brown grey, #3a3a40 charcoal, #6a5a40 light brown." } },
  },
  presets: {
    "royal-cartographer": { label: { de: "Hofkartograf", en: "Royal cartographer" }, values: { build: "stout", hair: "bald", hairColour: "#b8b4ac", coat: "#5a2a3a" } },
    "surveyor": { label: { de: "Landvermesserin", en: "Surveyor" }, values: { clothes: "waistcoat", hair: "short", spectacles: false, tool: "dividers", skin: "#a06a48", hairColour: "#2a2224", shirt: "#c8b890", coat: "#3a5a40", trousers: "#3a3a40" } },
    "apprentice": { label: { de: "Lehrling", en: "Apprentice" }, values: { clothes: "none", hair: "short", spectacles: false, hairColour: "#c8a060", shirt: "#9ab0c8", trousers: "#6a5a40" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "work", frames: 4, fps: 4, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), h0 = ramp(p.trousers), rock = ramp(p.coat);
    const hose = { ...h0, light: h0.base }, schuh: Ramp = { deep: h0.deep, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = h0.deep, k = p.build === "stout" ? 1 : 0, zirkel = p.tool === "dividers";
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i < n + 1; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // A hanging arm: the sleeve in the coat colour (shirt sleeve without a coat) and the hand
    const aermel = p.clothes === "coat" ? { ...rock, base: rock.dark, light: rock.base } : hemd;
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 7, aermel); b.part(x, y + 7, 2, 2, haut); };
    // The tool at the hand x, y, touching the map at the row t: a quill with its light feather slanting up
    // and a dark nib, or dividers whose two dark legs stand on the map at a and c (the swinging leg one column beside the other and two rows up)
    const feder = (b: Pixels, x: number, y: number, vor: number) => {
      linie(b, x + vor, y - 1, x + 2 * vor, y - 3, PAPIER); linie(b, x + 2 * vor, y - 1, x + 3 * vor, y - 2, PAPIER);
      b.set(x, y + 1, AUGE);
    };
    // The working arm: a sleeve two pixels thick from the shoulder at x, y to the hand
    const unterarm = (b: Pixels, x: number, y: number, hx: number, hy: number) => {
      linie(b, x, y, hx, hy, aermel.base); linie(b, x, y + 1, hx, hy + 1, aermel.dark);
      b.rect(hx, hy, 1, 2, haut.base); b.set(hx, hy, haut.dark);
    };
    const stechzirkel = (b: Pixels, x: number, y: number, a: number, c: number, t: number) => {
      b.set(x, y - 1, AUGE);
      linie(b, x, y, a, t, AUGE); linie(b, x, y, c, t - (c === a + 1 || c === a - 1 ? 2 : 0), AUGE);
    };
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.hair === "bald") {
        // A fringe of hair above the ears and round the back; the crown stays bare
        if (hinten) { b.rect(x, 9 + y, w, 4, haar.base); return; }
        if (seite) { b.rect(x, 8 + y, 3, 4, haar.base); return; }
        b.rect(x, 8 + y, 1, 3, haar.base); b.rect(x + w - 1, 8 + y, 1, 3, haar.base);
        return;
      }
      // Hair combed back over the crown, a lock falling over the brow on one side
      b.rect(x + 1, 3 + y, w - 2, 1, haar.base); b.rect(x, 4 + y, w, 3, haar.base); b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      b.rect(seite ? x + w - 4 : x + 1, 7 + y, 3, 1, haar.base);
      if (hinten) b.rect(x, 7 + y, w, 5, haar.base);
      else if (seite) b.part(x, 7 + y, 3, 4, haar);
      else { b.rect(x, 7 + y, 1, 3, haar.base); b.rect(x + w - 1, 7 + y, 1, 3, haar.base); }
      if (p.hair !== "queue") return;
      // The queue: a short tail at the nape tied with a dark ribbon
      if (seite) { b.rect(x - 1, 11 + y, 2, 4, haar.base); b.rect(x - 1, 11 + y, 2, 1, AUGE); }
      else if (hinten) { b.rect(x + Math.floor(w / 2) - 1, 12 + y, 2, 4, haar.dark); b.rect(x + Math.floor(w / 2) - 1, 12 + y, 2, 1, AUGE); }
    };
    // The torso with the long coat or the waistcoat
    const rumpf = (b: Pixels, x: number, w: number, y: number, vorn: boolean, hinten: boolean) => {
      b.part(x, 16 + y, w, 10, hemd);
      if (p.clothes === "none") return;
      const lang = p.clothes === "coat", n = lang ? 12 : 8;
      if (hinten) { b.part(x, 16 + y, w, n, rock); if (lang) b.rect(x + Math.floor(w / 2), 22 + y, 1, 6, rock.dark); return; }
      if (vorn) {
        // Two front panels open over the shirt in the middle, buttons down the left edge
        const m = x + Math.floor(w / 2);
        b.part(x, 16 + y, m - x - 1, n, rock); b.part(m + 1, 16 + y, x + w - m - 1, n, rock);
        for (const r of [18, 20, 22]) b.set(m - 2, r + y, rock.light);
        return;
      }
      b.part(x, 16 + y, w - 1, n, rock);
      if (!lang) b.set(x + w - 1, 24 + y, rock.dark);
    };
    // The drawing board from the side: its top slopes up away from the figure from x 16 (row 22) to x 22 (row 18),
    // a map on it, a ledge at the low edge, one post down to a flat foot
    const brettY = (x: number) => 22 - Math.round(((x - 16) * 2) / 3);
    const brettSeite = (b: Pixels) => {
      b.rect(19, 21, 2, 9, HOLZ.dark); b.rect(17, 30, 6, 1, HOLZ.dark);
      for (let x = 16; x <= 22; x++) { b.set(x, brettY(x), PAPIER); b.set(x, brettY(x) + 1, HOLZ.base); }
      b.set(15, 21, HOLZ.base); b.set(15, 22, HOLZ.base);
    };
    // The board seen from the front: the map in a wooden frame, a ledge at the bottom, a post and a foot
    const brettVorn = (b: Pixels, hinten: boolean) => {
      b.part(17, 16, 6, 7, HOLZ);
      if (!hinten) {
        b.rect(18, 17, 4, 5, PAPIER);
        // A coastline and a dotted route on the map
        b.set(18, 18, rock.base); b.set(19, 19, rock.base); b.set(19, 20, rock.base); b.set(18, 21, rock.base);
        b.set(20, 18, AUGE); b.set(21, 20, AUGE);
      }
      b.rect(16, 23, 7, 1, HOLZ.dark);
      b.rect(19, 24, 2, 6, HOLZ.dark); b.rect(17, 30, 6, 1, HOLZ.dark);
    };
    // Where the tool touches the map in each work frame: the quill draws up the slope and back,
    // the dividers stand, swing one leg over, stand one step on and swing back
    const zug = [0, 1, 0, -1];
    const schritt = [[17, 19], [19, -18], [19, 21], [19, -20]];

    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const tritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 25, 3, 4, r); b.part(x, 29, 4, 2, schuh); };
      if (arbeit) brettSeite(b);
      bein(10 - tritt, { ...hose, base: hose.dark });
      bein(11 + tritt, hose);
      rumpf(b, 9 - k, 6 + 2 * k, hub, false, false);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      kopf(b, 9, 9, hub, true, false);
      if (p.spectacles) {
        // The temple back to the ear, the glass in front of the eye
        linie(b, 12, 10 + hub, 16, 10 + hub, AUGE);
        b.rect(16, 11 + hub, 1, 2, PAPIER);
      }
      if (!arbeit) { arm(b, 11, 16 + hub); return b; }
      // The near arm reaches forward to the board; the tool touches the map
      b.part(11, 16, 2, 4, aermel);
      if (zirkel) {
        const [a, c] = schritt[f], x = Math.round((a + Math.abs(c)) / 2), t = brettY(a) - 1;
        unterarm(b, 12, 18, x, t - 4);
        stechzirkel(b, x, t - 2, a, Math.abs(c), c < 0 ? t - 1 : brettY(c) - 1);
      } else {
        const x = 17 + zug[f], y = brettY(x) - 2;
        unterarm(b, 12, 18, x, y - 1);
        feder(b, x, y, -1);
      }
      return b;
    };

    const figurVorn = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 26 + y, 4, 3, hose); b.part(x, 29 + y, 4, 2, schuh); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 10 + 2 * k, hub, !hinten, hinten);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.spectacles) for (const x of [9, 14]) {
          b.rect(x - 1, 11 + hub, 3, 2, PAPIER); b.set(x, 11 + hub, AUGE);
          b.rect(x - 1, 10 + hub, 3, 1, AUGE); b.rect(x - 1, 13 + hub, 3, 1, AUGE);
          b.set(x - 2, 11 + hub, AUGE); b.set(x + 2, 11 + hub, AUGE);
        }
      }
      kopf(b, 7, 10, hub, false, hinten);
      if (!arbeit) { arm(b, 5 - k, 16 + hub); arm(b, 17 + k, 16 + hub); return b; }
      arm(b, 5 - k, 16);
      b.part(17 + k, 16, 2, 4, aermel);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      if (animation !== "work") return figurVorn(animation, d, f);
      // At work the figure stands two columns aside, the board beside it (right from the front, left from behind)
      const hinten = d === "up", b = new Pixels(W, H), brett = new Pixels(W, H);
      brettVorn(brett, hinten);
      const hand = new Pixels(W, H);
      if (zirkel) {
        const [a, c] = schritt[f], x = Math.round((a + Math.abs(c)) / 2);
        unterarm(hand, 15 + k, 18, x, 15);
        stechzirkel(hand, x, 17, a, Math.abs(c), c < 0 ? 19 : 21);
      } else {
        const x = 19 + zug[f], y = 19 - zug[f];
        unterarm(hand, 15 + k, 18, x, y - 1);
        feder(hand, x, y, -1);
      }
      b.blit(brett, 0, 0, hinten);
      b.blit(figurVorn("work", d, f), hinten ? 2 : -2, 0);
      b.blit(hand, 0, 0, hinten);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
