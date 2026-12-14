import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const NEOPREN = ramp("#3a3e46"), WASSER = hex("#3a7ab8"), GISCHT = hex("#d8ecf4"), HOLZ = hex("#8a5a30");

export const kayaker = defineSprite({
  id: "kayaker", category: "characters",
  title: { de: "Kajakfahrerin", en: "Kayaker" },
  description: {
    de: "Eine Kajakfahrerin oder ein Kajakfahrer im langärmeligen Paddelshirt mit Schwimmweste darüber, in Neoprenhose und Wasserschuhen. Auf dem Kopf ein Paddelhelm, eine Schirmmütze oder nichts. Bei der Arbeit sitzt die Person im Kajak mit Spritzdecke und zieht das Doppelpaddel abwechselnd links und rechts durchs Wasser, oder sie kniet im Kanadier und zieht ein Stechpaddel mit Knauf an einer Seite durch: Statur, Kopfbedeckung, Boot, dazu Haut-, Haar-, Shirt-, Westen- und Bootsfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A kayaker in a long-sleeved paddling top with a buoyancy vest over it, neoprene trousers and water shoes. On the head a paddling helmet, a cap or nothing. At work the person sits in a kayak with a spray deck and pulls the double paddle through the water left and right in turn, or kneels in a canoe and pulls a single paddle with a T-grip on one side: build, headwear, boat, plus skin, hair, top, vest and boat colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["helmet", "cap", "none"], default: "helmet", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { helmet: { de: "Helm", en: "helmet" }, cap: { de: "Schirmmütze", en: "cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein runder Paddelhelm in der Bootsfarbe mit dunklem Rand, wie im Wildwasser, eine Schirmmütze in der Shirtfarbe gegen die Sonne, wie auf dem See, oder nichts.", en: "A round paddling helmet in the boat colour with a dark rim, as on white water, a cap in the top colour against the sun, as on a lake, or nothing." } },
    boat: { type: "choice", options: ["kayak", "canoe"], default: "kayak", label: { de: "Boot", en: "Boat" },
      labels: { kayak: { de: "Kajak", en: "kayak" }, canoe: { de: "Kanadier", en: "canoe" } },
      describe: { de: "Kajak: die Person sitzt mit Spritzdecke im geschlossenen Boot und paddelt mit dem Doppelpaddel abwechselnd links und rechts. Kanadier: sie kniet im offenen Boot und zieht ein Stechpaddel aus Holz mit Knauf an einer Seite durch.", en: "Kayak: the person sits in the closed boat with a spray deck and paddles with the double paddle left and right in turn. Canoe: they kneel in the open boat and pull a wooden single paddle with a T-grip on one side." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of the face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#5a3a24", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau.", en: "Colour of the hair: black, brown, blond, red or grey." } },
    top: { type: "color", default: "#3a5a8a", label: { de: "Shirt", en: "Top" },
      describe: { de: "Farbe des langärmeligen Paddelshirts: #3a5a8a Blau, #3a3a3e Schwarz, #6a8a4a Grün.", en: "Colour of the long-sleeved paddling top: #3a5a8a blue, #3a3a3e black, #6a8a4a green." } },
    vest: { type: "color", default: "#e05a2a", label: { de: "Weste", en: "Vest" },
      describe: { de: "Farbe der Schwimmweste und der Blätter des Doppelpaddels: #e05a2a Orange, #e0c020 Gelb, #c02a3a Rot.", en: "Colour of the buoyancy vest and the blades of the double paddle: #e05a2a orange, #e0c020 yellow, #c02a3a red." } },
    hull: { type: "color", default: "#e0c020", label: { de: "Boot", en: "Boat colour" },
      describe: { de: "Farbe des Bootsrumpfs und des Helms: #e0c020 Gelb, #3a9a5a Grün, #c04a2a Rot.", en: "Colour of the hull and the helmet: #e0c020 yellow, #3a9a5a green, #c04a2a red." } },
  },
  presets: {
    "white-water": { label: { de: "Wildwasser", en: "White water" }, values: { headwear: "helmet", boat: "kayak", top: "#3a3a3e", vest: "#c02a3a", hull: "#3a9a5a" } },
    "lake-tour": { label: { de: "Seetour", en: "Lake tour" }, values: { headwear: "cap", boat: "kayak", top: "#6a8a4a", vest: "#e0c020", hull: "#c04a2a", hairColour: "#c89a50" } },
    canoeist: { label: { de: "Kanadierfahrer", en: "Canoeist" }, values: { build: "stout", headwear: "none", boat: "canoe", skin: "#8a5a3a", hairColour: "#1e1a18", top: "#8a3a3a", vest: "#e0c020", hull: "#2a6a8a" } },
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
    const haut = ramp(p.skin), h1 = ramp(p.hairColour), t0 = ramp(p.top), w0 = ramp(p.vest), rumpf = ramp(p.hull);
    // Sleeves, vest, hair and trousers have no light tone: fewer colours keep the sheet within its palette
    const aermel = { ...t0, light: t0.base }, weste = { ...w0, light: w0.base }, haar = { ...h1, light: h1.base }, hose = { ...NEOPREN, light: NEOPREN.base }, schuh = { ...NEOPREN, base: NEOPREN.deep, light: NEOPREN.dark };
    const AUGE = NEOPREN.deep, k = p.build === "stout" ? 1 : 0, kajak = p.boat === "kayak";
    // A line of w × w blocks from x0, y0 to x1, y1 in colour c (an arm or the paddle shaft)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, w = 1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), w, w, c);
    };
    // Hair and headwear on a head whose left column is x and width w; the side view's cap brim points right
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten = false) => {
      if (p.headwear === "helmet") {
        b.rect(x + 1, 2 + y, w - (seite ? 3 : 2), 1, rumpf.base); b.part(x - 1, 3 + y, w + (seite ? 1 : 2), 5, rumpf, true); b.rect(x - 1, 7 + y, w + (seite ? 1 : 2), 1, rumpf.deep);
        return;
      }
      b.part(x, 4 + y, w, 3, haar, true);
      if (p.headwear === "cap") {
        b.part(x, 3 + y, w, 4, aermel, true);
        if (seite) b.rect(x + w - 1, 6 + y, 3, 1, t0.dark);
        else if (!hinten) b.rect(x, 7 + y, w, 1, t0.dark);
      }
    };
    // The torso from x, y, w wide: the top with the vest over it, a dark zip in the middle when seen from the front
    const koerper = (b: Pixels, x: number, y: number, w: number, mitte: number | null, n = 9) => {
      b.part(x, y, w, n, aermel);
      b.part(x + (mitte === null ? 0 : 1), y + 1, w - (mitte === null ? 0 : 2), Math.min(7, n - 1), weste);
      if (mitte !== null) { b.rect(mitte, y + 1, 1, Math.min(7, n - 1), weste.deep); b.rect(x, y, 2, 1, weste.dark); b.rect(x + w - 2, y, 2, 1, weste.dark); }
    };
    // A long sleeve from the shoulder at x, y and the hand below it
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 7, aermel); b.part(x, y + 7, 2, 2, haut); };
    // An arm from the shoulder at sx, sy to the hand at hx, hy
    const griff = (b: Pixels, sx: number, sy: number, hx: number, hy: number) => {
      linie(b, sx, sy, hx, hy, aermel.dark, 2); b.rect(hx, hy, 2, 2, haut.base);
    };
    // The water from row 28 down with light ripples, a splash where a blade dips at x
    const wasser = (b: Pixels, platsch: number[]) => {
      b.rect(1, 28, 22, 3, WASSER);
      for (let x = 2; x < 22; x += 5) b.rect(x, 29, 2, 1, GISCHT);
      for (const x of platsch) { b.rect(x - 1, 27, 4, 1, GISCHT); b.set(x, 26, GISCHT); }
    };
    // A paddle blade 2 × 4 at x, y: in the vest colour on the kayak paddle, of one dark wood on the canoe paddle
    const blattAn = (b: Pixels, x: number, y: number) => { if (kajak) b.part(x, y, 2, 4, weste); else b.rect(x, y, 2, 4, HOLZ); };

    // Standing: idle and walk, facing right; left is its mirror image
    const seitlichStehen = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp, s: Ramp) => { b.part(x, 25, 3, 3, r); b.part(x, 28, 4, 3, s); b.set(x + 4, 30, s.base); };
      bein(10 - schritt, { ...hose, base: hose.dark }, { ...schuh, base: schuh.deep });
      bein(11 + schritt, hose, schuh);
      koerper(b, 9 - k, 16 + hub, 6 + 2 * k, null);
      b.part(14 + k, 17 + hub, 2, 6, weste);
      kopfSeite(b, hub);
      arm(b, 11, 16 + hub);
      return b;
    };
    const kopfSeite = (b: Pixels, y: number) => {
      b.part(9, 6 + y, 9, 10, haut, true);
      b.part(9, 8 + y, 2, 3, haar);
      haare(b, 9, 9, y, true);
      b.set(17, 12 + y, haut.base);
      b.set(15, 11 + y, AUGE);
      b.rect(15, 14 + y, 2, 1, haut.dark);
    };

    // In the boat, facing right: the hull from bow (right) to stern, the person seated or kneeling in it
    const seitlichBoot = (f: number) => {
      const b = new Pixels(W, H), hinter = new Pixels(W, H), vorn = new Pixels(W, H);
      // The paddle from its lower end to its upper end; nah: the lower blade dips on the near side.
      // Above the chin the shaft passes behind the head, so it never hides the face
      const [ux, uy, ox, oy, nah] = (kajak
        ? [[19, 27, 6, 7, 1], [12, 27, 20, 8, 1], [19, 25, 6, 8, 0], [12, 25, 20, 9, 0]]
        : [[20, 27, 19, 11, 1], [13, 27, 19, 12, 1], [6, 24, 18, 13, 1], [20, 22, 18, 11, 1]])[f];
      const schaft = kajak ? NEOPREN.base : HOLZ, gesicht = (x: number, y: number) => x >= 9 && x <= 17 && y <= 15;
      const n = Math.max(Math.abs(ox - ux), Math.abs(oy - uy));
      for (let i = 0; i <= n; i++) {
        const x = Math.round(ux + (ox - ux) * i / n), y = Math.round(uy + (oy - uy) * i / n);
        (nah && !gesicht(x, y) ? vorn : hinter).set(x, y, schaft);
      }
      blattAn(nah ? vorn : hinter, ux - 1, uy - 2);
      if (kajak) blattAn(nah ? hinter : vorn, ox - (ox < 12 ? 1 : 0), oy - 3);
      else vorn.rect(ox - 1, oy - 1, 3, 1, HOLZ);
      b.blit(hinter, 0, 0);
      // Seated in a kayak the hips sit at row 24; kneeling in a canoe the person sits a row higher
      const y = kajak ? 0 : -1;
      koerper(b, 9 - k, 16 + y, 6 + 2 * k, null, 8);
      b.part(14 + k, 17 + y, 2, 6, weste);
      kopfSeite(b, y);
      if (kajak) {
        // The spray deck around the waist, the deck, the hull with the bow up at the right
        b.rect(8 - k, 23, 9 + 2 * k, 1, NEOPREN.dark);
        b.rect(3, 24, 18, 1, rumpf.light); b.rect(2, 25, 20, 2, rumpf.base); b.set(21, 24, rumpf.base);
        b.rect(4, 27, 16, 1, rumpf.dark);
      } else {
        // The open canoe: the gunwale at row 22 rising to the stems, the hull below
        b.rect(2, 21, 2, 1, rumpf.base); b.rect(20, 21, 2, 1, rumpf.base);
        b.rect(2, 22, 20, 1, rumpf.light); b.part(2, 23, 20, 4, rumpf); b.rect(4, 27, 16, 1, rumpf.dark);
      }
      wasser(b, nah && uy >= 26 ? [ux] : []);
      b.blit(vorn, 0, 0);
      // The near hand holds the shaft at chest height: the lower hand on a near stroke, the upper one on a far stroke
      const hy = nah ? 20 : 18, hx = Math.round(ux + (ox - ux) * (uy - hy) / (uy - oy));
      griff(b, 12, 17 + y, hx - 1, hy - 1);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => { b.part(x, 25 + y, 4, 3, hose); b.part(x, 28 + y, 4, 3, schuh); };
      bein(8, links); bein(12, rechts);
      koerper(b, 7 - k, 16 + hub, 10 + 2 * k, hinten ? null : 11);
      kopfFront(b, hub, hinten);
      arm(b, 5 - k, 16 + hub);
      arm(b, 17 + k, 16 + hub);
      return b;
    };
    const kopfFront = (b: Pixels, y: number, hinten: boolean) => {
      b.part(7, 6 + y, 10, 10, haut, true);
      if (hinten) b.rect(7, 7 + y, 10, 6, haar.base);
      else for (const x of [7, 16]) b.rect(x, 7 + y, 1, 2, haar.base);
      haare(b, 7, 10, y, false, hinten);
      if (!hinten) {
        b.rect(11, 14 + y, 2, 1, haut.dark);
        b.set(9, 11 + y, AUGE); b.set(14, 11 + y, AUGE);
      }
    };

    // In the boat, seen from the bow: drawn for the front view and mirrored for the back
    const frontalBoot = (d: Direction, f: number) => {
      const b = new Pixels(W, H), hinten = d === "up", vorn = new Pixels(W, H);
      const y = kajak ? 0 : -1;
      koerper(b, 7 - k, 16 + y, 10 + 2 * k, hinten ? null : 11, 8);
      kopfFront(b, y, hinten);
      // The paddle as seen from the bow: its lower end, its upper end
      let unten: number[], oben: number[], platsch: number[];
      if (kajak) {
        [unten, oben] = [[[3, 26], [20, 13]], [[2, 19], [21, 19]], [[20, 26], [3, 13]], [[2, 19], [21, 19]]][f];
        platsch = f === 0 ? [3] : f === 2 ? [20] : [];
      } else {
        [unten, oben] = [[[3, 27], [5, 12]], [[4, 27], [4, 12]], [[2, 23], [5, 13]], [[3, 24], [4, 11]]][f];
        platsch = f <= 1 ? [unten[0]] : [];
      }
      linie(vorn, unten[0], unten[1], oben[0], oben[1], kajak ? NEOPREN.base : HOLZ);
      if (kajak) {
        blattAn(vorn, unten[0] - (unten[0] < 12 ? 1 : 0), unten[1] - 2);
        blattAn(vorn, oben[0] - (oben[0] < 12 ? 1 : 0), oben[1] - 2);
      } else { blattAn(vorn, unten[0] - 1, unten[1] - 2); vorn.rect(oben[0] - 1, oben[1] - 1, 3, 1, HOLZ); }
      if (kajak) {
        b.rect(7 - k, 23, 10 + 2 * k, 1, NEOPREN.dark);
        b.rect(7, 24, 10, 1, rumpf.light); b.part(6, 25, 12, 2, rumpf); b.rect(8, 27, 8, 1, rumpf.dark);
      } else {
        b.rect(4, 22, 16, 1, rumpf.light); b.part(4, 23, 16, 3, rumpf); b.rect(6, 26, 12, 2, rumpf.dark);
      }
      const w = new Pixels(W, H);
      wasser(w, platsch);
      b.blit(w, 0, 0, hinten);
      b.blit(vorn, 0, 0, hinten);
      // The hands on the shaft (kayak: at 30 % and 70 % of its length; canoe: halfway and at the grip), the arms from the shoulders
      const an = (t: number) => [Math.round(unten[0] + (oben[0] - unten[0]) * t), Math.round(unten[1] + (oben[1] - unten[1]) * t)];
      const [ha, hb] = kajak ? [an(0.3), an(0.7)] : [an(0.55), an(0.95)];
      const arme = new Pixels(W, H);
      const [l, r] = ha[0] < hb[0] ? [ha, hb] : [hb, ha];
      griff(arme, 6 - k, 17 + y, l[0] - 1, l[1] - 1);
      griff(arme, 16 + k, 17 + y, r[0] - 1, r[1] - 1);
      b.blit(arme, 0, 0, hinten);
      return b;
    };

    return (animation, d, f) => {
      const boot = animation === "work";
      if (d === "right") return boot ? seitlichBoot(f) : seitlichStehen(animation, f);
      if (d === "left") return (boot ? seitlichBoot(f) : seitlichStehen(animation, f)).mirrored();
      return boot ? frontalBoot(d, f) : frontal(animation, d, f);
    };
  },
});
