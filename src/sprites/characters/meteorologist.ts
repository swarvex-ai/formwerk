import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const METALL = ramp("#9aa0a8"), BRETT = hex("#8a6a42"), PAPIER = hex("#ece8dc");

export const meteorologist = defineSprite({
  id: "meteorologist", category: "characters",
  title: { de: "Meteorologin", en: "Meteorologist" },
  description: {
    de: "Eine Meteorologin oder ein Meteorologe draußen an der Wetterstation, im Anorak mit Reißverschluss bis zur Hüfte, in langer Hose und Stiefeln, mit Strickmütze, aufgesetzter Kapuze oder barhäuptig. In der Hand ein Handwindmesser mit drei Schalen oder ein Klemmbrett. Bei der Arbeit hebt die Hand den Windmesser hoch über den Kopf und die Schalen drehen sich, oder der Stift schreibt die Werte auf das Klemmbrett: Statur, Kopfbedeckung, Gerät, dazu Haut-, Haar-, Anorak-, Hosen- und Stiefelfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A meteorologist outdoors at the weather station, in an anorak zipped to the hips, long trousers and boots, with a knitted hat, the hood up or bare-headed. In the hand a handheld anemometer with three cups or a clipboard. At work the hand lifts the anemometer high over the head and the cups spin, or the pencil writes the readings on the clipboard: build, headwear, tool, plus skin, hair, anorak, trouser and boot colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["beanie", "hood", "none"], default: "beanie", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { beanie: { de: "Strickmütze", en: "knitted hat" }, hood: { de: "Kapuze", en: "hood" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine Strickmütze mit Umschlag und Bommel in einem dunkleren Ton des Anoraks, die Kapuze des Anoraks über dem Kopf, die das Gesicht rundum einrahmt, oder barhäuptig.", en: "A knitted hat with a turn-up and a bobble in a darker shade of the anorak, the anorak's hood up, framing the face all round, or bare-headed." } },
    tool: { type: "choice", options: ["anemometer", "clipboard"], default: "anemometer", label: { de: "Gerät", en: "Tool" },
      labels: { anemometer: { de: "Handwindmesser", en: "anemometer" }, clipboard: { de: "Klemmbrett", en: "clipboard" } },
      describe: { de: "Ein Handwindmesser, ein Griff mit drei Schalen oben, die sich bei der Arbeit hoch über dem Kopf im Wind drehen, oder ein Klemmbrett mit Papier, auf das bei der Arbeit ein Stift die Messwerte schreibt.", en: "A handheld anemometer, a grip with three cups on top that spin in the wind high over the head at work, or a clipboard with paper on which a pencil writes the readings at work." } },
    skin: { type: "color", default: "#e0b090", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of the face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a20", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe der Haare: schwarz, braun, blond, rot oder grau.", en: "Colour of the hair: black, brown, blond, red or grey." } },
    anorak: { type: "color", default: "#d0603a", label: { de: "Anorak", en: "Anorak" },
      describe: { de: "Farbe von Anorak, Kapuze und Strickmütze: #d0603a Orangerot, gut zu sehen im Gelände, #3a5a8a Blau, #5a7a4a Grün.", en: "Colour of the anorak, the hood and the knitted hat: #d0603a orange-red, easy to see in the field, #3a5a8a blue, #5a7a4a green." } },
    trousers: { type: "color", default: "#3a4050", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose: #3a4050 Dunkelblau, #5a5448 Graubraun, #2a2a2e Schwarz.", en: "Colour of the trousers: #3a4050 navy, #5a5448 grey-brown, #2a2a2e black." } },
    boots: { type: "color", default: "#4a3a2a", label: { de: "Stiefel", en: "Boots" },
      describe: { de: "Farbe der Stiefel: #4a3a2a braunes Leder, #2a3a2a grüne Gummistiefel, #1e1e22 schwarz.", en: "Colour of the boots: #4a3a2a brown leather, #2a3a2a green rubber boots, #1e1e22 black." } },
  },
  presets: {
    "storm-watch": { label: { de: "Sturmbeobachtung", en: "Storm watch" }, values: { headwear: "hood", tool: "anemometer", anorak: "#e0a030", boots: "#2a3a2a" } },
    observer: { label: { de: "Wetterbeobachter", en: "Weather observer" }, values: { build: "stout", headwear: "none", tool: "clipboard", anorak: "#3a5a8a", trousers: "#5a5448", hairColour: "#9a9690", skin: "#a06a48" } },
    "field-student": { label: { de: "Studentin im Gelände", en: "Field student" }, values: { headwear: "beanie", tool: "clipboard", anorak: "#5a7a4a", hairColour: "#c8a060" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.anorak), h0 = ramp(p.trousers), s0 = ramp(p.boots);
    // Trousers and boots have no light tone, the hat and the sleeves are the anorak one shade darker: fewer colours keep the sheet within its palette
    const hose = { ...h0, light: h0.base }, stiefel = { ...s0, light: s0.base }, dunkel = { ...jacke, base: jacke.dark, light: jacke.base };
    const AUGE = stiefel.deep, k = p.build === "stout" ? 1 : 0, messer = p.tool === "anemometer";
    // The handheld anemometer with its grip top at x, y: a grip, a thin shaft and three cups on arms; f turns the cups
    const windmesser = (b: Pixels, x: number, y: number, f: number) => {
      b.rect(x, y, 1, 3, METALL.deep); b.rect(x, y - 3, 1, 3, METALL.base);
      b.rect(x - 2, y - 4, 5, 1, METALL.dark);
      const t = f % 4;
      // The cup facing the viewer is light and 2 px, the ones at the sides are dark
      if (t === 0) { b.rect(x - 3, y - 5, 2, 2, METALL.light); b.set(x + 3, y - 5, METALL.dark); }
      if (t === 1) { b.rect(x, y - 6, 2, 2, METALL.light); b.set(x - 3, y - 5, METALL.dark); b.set(x + 3, y - 5, METALL.dark); }
      if (t === 2) { b.rect(x + 2, y - 5, 2, 2, METALL.light); b.set(x - 3, y - 5, METALL.dark); }
      if (t === 3) { b.set(x - 3, y - 5, METALL.dark); b.set(x + 3, y - 5, METALL.dark); b.set(x, y - 6, METALL.dark); }
    };
    // The clipboard from x, y, w wide and h high: a brown board, the paper with written lines, the clip at the top
    const brett = (b: Pixels, x: number, y: number, w: number, h: number, zeilen: number) => {
      b.rect(x, y, w, h, BRETT); b.rect(x + 1, y + 1, w - 2, h - 2, PAPIER);
      for (let i = 0; i < zeilen && 3 + 2 * i < h - 1; i++) b.rect(x + 1, y + 3 + 2 * i, w - 3, 1, hose.base);
      b.rect(x + Math.floor(w / 2) - 1, y, 2, 1, METALL.dark);
    };
    // Hair and headwear on a head whose left column is x and width w; seite: seen from the side (facing right)
    const haare = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.headwear === "hood") {
        // The hood frames the face: drawn over the whole head in the darker shade, so it stands apart from the
        // shoulders; the face opening is drawn into it afterwards
        b.part(seite ? x - 1 : x, 3 + y, w, 13, dunkel, true);
        return;
      }
      b.part(x, 4 + y, w, 3, { ...haar, light: haar.base }, true);
      if (p.headwear === "none") { b.rect(x + 2, 4 + y, w - 4, 1, haar.light); return; }
      // The knitted hat: a rounded crown, a turned-up rim and a bobble on top
      b.part(x, 3 + y, w, 4, dunkel, true); b.rect(x, 6 + y, w, 1, jacke.deep);
      b.rect(x + Math.floor(w / 2) - 1, 2 + y, 2, 1, jacke.light);
    };
    // The face opening inside the hood, from column x, w wide
    const gesicht = (b: Pixels, x: number, w: number, y: number) => { b.part(x, 6 + y, w, 9, haut, true); b.rect(x, 6 + y, w, 1, haar.base); };
    // The anorak from x, y, w wide down to the hips: zip and pocket flaps in front, a dark hem
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, mitte: number) => {
      b.part(x, y, w, 9, jacke);
      b.rect(x, y + 8, w, 1, jacke.dark);
      if (vorn) {
        b.rect(mitte - 2, y, 4, 1, jacke.dark); b.rect(mitte, y + 1, 1, 7, jacke.deep);
        b.rect(x + 1, y + 5, 3, 1, jacke.dark); b.rect(x + w - 4, y + 5, 3, 1, jacke.dark);
      }
    };
    // A line of w × w blocks from x0, y0 to x1, y1 (a forearm)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, w = 2) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), w, w, jacke.dark);
    };
    // A long sleeve hanging from the shoulder at x, y, the hand below it
    const arm = (b: Pixels, x: number, y: number) => { b.part(x, y, 2, 7, dunkel); b.part(x, y + 7, 2, 2, haut); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp, s: Ramp) => { b.part(x, 25, 3, 3, r); b.part(x, 28, 4, 3, s); };
      bein(10 - schritt, { ...hose, base: hose.dark }, { ...stiefel, base: stiefel.dark });
      bein(11 + schritt, hose, stiefel);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, 0);
      if (p.headwear === "hood") {
        haare(b, 9, 9, hub, true, false);
        b.part(13, 7 + hub, 5, 8, haut, true); b.rect(13, 7 + hub, 5, 1, haar.base);
      } else {
        b.part(9, 6 + hub, 9, 10, haut, true);
        b.part(9, 8 + hub, 2, 3, haar);
        haare(b, 9, 9, hub, true, false);
      }
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.rect(15, 14 + hub, 2, 1, haut.dark);
      if (!arbeit) {
        if (messer) {
          // The anemometer carried before the chest, the forearm bent forward, cups up
          b.part(11, 16 + hub, 2, 4, dunkel); linie(b, 12, 19 + hub, 15, 20 + hub);
          windmesser(b, 16, 21 + hub, 0); b.part(15, 20 + hub, 2, 2, haut);
          return b;
        }
        // The clipboard carried before the chest, the forearm bent forward under it
        b.part(11, 16 + hub, 2, 4, dunkel); linie(b, 12, 19 + hub, 15, 21 + hub);
        brett(b, 16, 16 + hub, 4, 7, 2); b.part(15, 21 + hub, 2, 2, haut);
        return b;
      }
      if (messer) {
        // The arm stretched up and forward, the anemometer high over the head, the cups turning
        b.part(11, 16, 2, 2, dunkel); linie(b, 12, 16, 18, 10);
        windmesser(b, 19, 9, f); b.part(18, 9, 2, 2, haut);
        b.part(11, 16, 2, 7, dunkel); b.part(11, 23, 2, 2, haut);
        return b;
      }
      // Writing: the board held before the chest, the pencil hand moving along a line
      brett(b, 16, 17, 4, 7, f >= 2 ? 2 : 1);
      b.part(11, 16, 2, 3, dunkel); b.rect(13, 19, 3, 2, jacke.dark); b.part(16, 21, 2, 2, haut);
      const px = 17 + (f % 2);
      b.rect(px, 18, 1, 2, METALL.deep); b.part(px - 1, 19, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, fx = hinten ? 17 + k : 5 - k;
      const bein = (x: number, y: number) => { b.part(x, 25 + y, 4, 3, hose); b.part(x, 28 + y, 4, 3, stiefel); };
      bein(8, links); bein(12, rechts);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, 12);
      if (p.headwear === "hood") {
        haare(b, 7, 10, hub, false, hinten);
        if (!hinten) gesicht(b, 8, 8, 1 + hub);
      } else {
        b.part(7, 6 + hub, 10, 10, haut, true);
        if (hinten) b.rect(7, 7 + hub, 10, 5, haar.base);
        else for (const x of [7, 16]) b.rect(x, 7 + hub, 1, 2, haar.base);
        haare(b, 7, 10, hub, false, hinten);
      }
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
      }
      if (!arbeit) {
        arm(b, fx, 16 + hub);
        arm(b, tx, 16 + hub);
        if (messer) windmesser(b, hinten ? tx : tx + 1, 23 + hub, 0);
        // From behind only the brown back of the board shows
        if (!messer) { if (hinten) b.rect(tx - 3, 21 + hub, 5, 6, BRETT); else brett(b, tx, 21 + hub, 5, 6, 2); }
        if (!messer) b.part(tx, 23 + hub, 2, 2, haut);
        return b;
      }
      // The work arm and its tool, drawn for the front view and mirrored for the back
      const l = new Pixels(W, H), ax = 17 + k;
      if (messer) {
        arm(b, fx, 16);
        l.part(ax, 9, 2, 9, dunkel); l.part(ax, 7, 2, 2, haut);
        windmesser(l, ax + 1, 7, f);
      } else {
        // Writing: the board before the belly in the far hand, the near hand moves the pencil along a line
        // From behind the board and the hands are hidden by the body, only the bent elbows show
        l.part(5 - k, 16, 2, 5, dunkel); l.part(ax, 16, 2, 4, dunkel);
        if (!hinten) {
          brett(l, 8, 19, 8, 6, f >= 2 ? 3 : 2);
          l.part(7 - k, 21, 2, 2, haut); l.rect(ax - 2, 20, 3, 2, jacke.dark);
          const px = 11 + 2 * (f % 2);
          l.rect(px + 1, 20, 1, 2, METALL.deep); l.part(px, 22, 2, 2, haut);
        }
      }
      b.blit(l, 0, 0, hinten);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
