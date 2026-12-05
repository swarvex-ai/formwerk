import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = hex("#c8ccd0"), STIEL = hex("#9a7048"), ERDE = hex("#5a3e28");
const WESTEN: Record<string, Ramp> = { orange: ramp("#ee7020"), yellow: ramp("#d4e436") };

export const builder = defineSprite({
  id: "builder", category: "characters",
  title: { de: "Bauarbeiter", en: "Builder" },
  description: {
    de: "Eine Bauarbeiterin oder ein Bauarbeiter mit Schutzhelm, Arbeitshemd und Warnweste mit Leuchtstreifen, auf Wunsch mit Werkzeuggürtel, mit einer Schaufel oder einem Hammer in der Hand; bei der Arbeit sticht die Schaufel in den Boden und wirft Erde, oder der Hammer schlägt zu: Statur, Werkzeug, Warnweste, Werkzeuggürtel, Bart, dazu Haut-, Haar-, Hemd-, Hosen- und Helmfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A builder in a hard hat, a work shirt and a high-visibility vest with reflective stripes, with a tool belt if you like, holding a shovel or a hammer; at work the shovel digs into the ground and throws earth, or the hammer strikes: build, tool, vest, tool belt, beard, plus skin, hair, shirt, trouser and helmet colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    tool: { type: "choice", options: ["shovel", "hammer"], default: "shovel", label: { de: "Werkzeug", en: "Tool" },
      labels: { shovel: { de: "Schaufel", en: "shovel" }, hammer: { de: "Hammer", en: "hammer" } },
      describe: { de: "Eine Schaufel mit Holzstiel und Griff, die in Ruhe neben der Figur auf dem Boden steht, oder ein Hammer, der aus der Hand hängt.", en: "A shovel with a wooden shaft and grip that stands on the ground beside the figure at rest, or a hammer that hangs from the hand." } },
    vest: { type: "choice", options: ["orange", "yellow", "none"], default: "orange", label: { de: "Warnweste", en: "Vest" },
      labels: { orange: { de: "orange", en: "orange" }, yellow: { de: "gelb", en: "yellow" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine orange oder leuchtgelbe Warnweste mit zwei hellen Leuchtstreifen um den Bauch, oder keine, dann sieht man das Hemd mit Brusttasche.", en: "An orange or fluorescent yellow safety vest with two light reflective stripes round the middle, or none, then the shirt with its breast pocket shows." } },
    belt: { type: "boolean", default: true, label: { de: "Werkzeuggürtel", en: "Tool belt" },
      describe: { de: "Ein brauner Ledergürtel mit einer Werkzeugtasche an jeder Hüfte.", en: "A brown leather belt with a tool pouch on each hip." } },
    beard: { type: "choice", options: ["none", "moustache", "full"], default: "none", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, full: { de: "Vollbart", en: "full beard" } },
      describe: { de: "Glatt rasiert, ein breiter Schnurrbart über dem Mund oder ein kurzer Vollbart um Kinn und Wangen, in der Haarfarbe.", en: "Clean-shaven, a wide moustache above the mouth, or a short full beard round chin and cheeks, in the hair colour." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a22", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart: braun, schwarz, blond oder grau.", en: "Colour of hair and beard: brown, black, blond or grey." } },
    shirt: { type: "color", default: "#4a6a9a", label: { de: "Hemd", en: "Shirt" },
      describe: { de: "Farbe des Arbeitshemds und der Ärmel: #4a6a9a blau, #8a3a32 rot wie ein Flanellhemd, #c8c0a8 hell.", en: "Colour of the work shirt and its sleeves: #4a6a9a blue, #8a3a32 red like flannel, #c8c0a8 light." } },
    trousers: { type: "color", default: "#6a5c44", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Arbeitshose: #6a5c44 khaki, #3a4a6a Jeansblau, #3a3a3e grau; die Stiefel sind ein dunkler Ton davon.", en: "Colour of the work trousers: #6a5c44 khaki, #3a4a6a denim, #3a3a3e grey; the boots are a dark shade of it." } },
    helmetColour: { type: "color", default: "#e8c020", label: { de: "Helmfarbe", en: "Helmet colour" },
      describe: { de: "Farbe des Schutzhelms: Gelb für Arbeiter, Weiß für die Bauleitung, Orange oder Blau für andere Gewerke.", en: "Colour of the hard hat: yellow for workers, white for the site manager, orange or blue for other trades." } },
  },
  presets: {
    labourer: { label: { de: "Bauarbeiter", en: "Labourer" }, values: { tool: "shovel" } },
    foreman: { label: { de: "Polier", en: "Foreman" }, values: { tool: "hammer", vest: "yellow", belt: false, beard: "moustache", shirt: "#c8c0a8", trousers: "#3a4a6a", helmetColour: "#ecece6" } },
    "site-carpenter": { label: { de: "Zimmerin", en: "Site carpenter" }, values: { build: "slim", tool: "hammer", vest: "none", shirt: "#8a3a32", trousers: "#3a3a3e", hairColour: "#c89a50", helmetColour: "#2a5aa8" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), hemd = ramp(p.shirt), hose = ramp(p.trousers), helm = ramp(p.helmetColour);
    const STIEFEL = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep;
    const k = p.build === "stout" ? 1 : 0, hammer = p.tool === "hammer", weste = WESTEN[p.vest];
    // The hammer: handle from the hand at hx, hy towards the angle (degrees, y down), a steel head across its end
    const hammerAt = (b: Pixels, hx: number, hy: number, grad: number, lang: number) => {
      const dx = Math.cos(grad * Math.PI / 180), dy = Math.sin(grad * Math.PI / 180);
      for (let i = 1; i <= lang; i++) b.set(Math.round(hx + dx * i), Math.round(hy + dy * i), STIEL);
      const kx = hx + dx * (lang + 1), ky = hy + dy * (lang + 1);
      for (let j = -2; j <= 2; j++) for (const t of [0, 1]) b.set(Math.round(kx + dx * t - dy * j), Math.round(ky + dy * t + dx * j), j === 2 ? AUGE : STAHL);
    };
    // The shovel: from the grip at gx, gy along the angle, a wooden shaft of lang pixels, a steel blade three wide and four long at its end; dirt on the blade if voll
    const shovelAt = (b: Pixels, gx: number, gy: number, grad: number, lang: number, voll: boolean) => {
      const dx = Math.cos(grad * Math.PI / 180), dy = Math.sin(grad * Math.PI / 180);
      for (const j of [-1, 1]) b.set(Math.round(gx - dy * j), Math.round(gy + dx * j), STIEL);
      for (let i = 0; i <= lang; i++) b.set(Math.round(gx + dx * i), Math.round(gy + dy * i), STIEL);
      for (let i = lang + 1; i <= lang + 4; i++) for (let j = -1; j <= 1; j++)
        b.set(Math.round(gx + dx * i - dy * j), Math.round(gy + dy * i + dx * j), i === lang + 4 ? AUGE : STAHL);
      // Earth heaped on the upper face of the blade
      if (voll) for (let i = lang + 1; i <= lang + 3; i++) for (let j = -1; j <= 1; j++) b.set(Math.round(gx + dx * i - dy * j), Math.round(gy + dy * i + dx * j) - 1, ERDE);
    };
    // The hard hat on a head whose left column is x and width w: a dome, a ridge along the crown and a brim all round, the peak longer at the front
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean) => {
      b.part(x, 3 + y, w, 4, helm, true);
      if (seite) { b.rect(x + 1, 2 + y, w - 3, 1, helm.light); b.rect(x - 1, 7 + y, w + 3, 1, helm.dark); }
      else { b.rect(x + w / 2 - 1, 2 + y, 2, 1, helm.light); b.rect(x + w / 2 - 1, 3 + y, 2, 3, helm.light); b.rect(x - 1, 7 + y, w + 2, 1, helm.dark); }
    };
    const bart = (b: Pixels, pts: [number, number, number, number][]) => { for (const [x, y, w, h] of pts) b.rect(x, y, w, h, haar.base); };
    // The torso from x, y, w wide: shirt, then the vest with its two stripes (front shows the shirt in a V at the neck), or a breast pocket
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, mitte: number) => {
      b.part(x, y, w, 8, hemd);
      if (weste) {
        b.part(x, y, w, 8, weste);
        if (vorn) { b.rect(mitte - 1, y, 2, 2, hemd.base); b.set(mitte - 1, y + 2, hemd.dark); b.rect(mitte - 1, y + 3, 1, 5, weste.dark); }
        b.rect(x, y + 4, w, 1, STAHL); b.rect(x, y + 6, w, 1, STAHL);
      } else if (vorn) { b.rect(mitte - 1, y + 1, 1, 6, hemd.dark); b.rect(mitte + 1, y + 2, 2, 2, hemd.dark); }
      b.part(x, y + 8, w, 2, hose);
      if (p.belt) b.rect(x, y + 8, w, 1, STIEL);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, STIEFEL); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, 0);
      if (p.belt) b.rect(9 - k, 24 + hub, 2, 2, ERDE);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      if (p.beard === "moustache") bart(b, [[15, 13 + hub, 3, 1]]);
      if (p.beard === "full") { bart(b, [[13, 13 + hub, 2, 3], [15, 14 + hub, 3, 2]]); b.set(16, 14 + hub, haut.dark); }
      kopf(b, 9, 9, hub, true);
      if (!arbeit) {
        // The near arm hangs; the hammer hangs head down from the hand, the shovel stands on its blade before the feet
        if (!hammer) shovelAt(b, 17, 11 + hub, 90, 14 - hub, false);
        b.part(11, 16 + hub, 2, 6, hemd);
        if (hammer) hammerAt(b, 12, 22 + hub, 90, 3);
        b.part(11, 22 + hub, 2, 2, haut);
        if (!hammer) { b.part(13, 18 + hub, 4, 2, hemd); b.part(16, 18 + hub, 2, 2, haut); }
        return b;
      }
      if (hammer) {
        // Raised behind the head, swung over and struck down before the body
        const [hx, hy, grad, lang] = ([[11, 15, -120, 4], [18, 16, -70, 3], [17, 18, 20, 3], [17, 21, 60, 4]] as const)[f];
        b.part(11, 16, 2, 3, hemd);
        if (f === 0) b.part(10, 14, 2, 3, hemd); else b.part(12, Math.min(hy, 17), Math.max(2, hx - 12), 2, hemd);
        hammerAt(b, hx, hy, grad, lang);
        b.part(hx - 1, hy - 1, 2, 2, haut);
        return b;
      }
      // Digging: the blade cuts into the ground before the feet, then lifts a load of earth and throws it forward
      const [gx, gy, grad, lang, voll] = ([[12, 17, 65, 8, false], [12, 18, 70, 8, false], [10, 19, 15, 8, true], [10, 18, -25, 8, false]] as const)[f];
      shovelAt(b, gx, gy, grad, lang, voll);
      if (f === 3) for (const [x, y] of [[21, 11], [20, 9], [22, 13], [19, 12]] as const) b.set(x, y, ERDE);
      b.part(11, 16, 2, 3, hemd); b.part(13, 17, 3, 2, hemd);
      const rad = grad * Math.PI / 180;
      for (const i of [1, 5]) b.part(Math.round(gx + Math.cos(rad) * i) - 1, Math.round(gy + Math.sin(rad) * i) - 1, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k;
      if (!hammer && !arbeit) shovelAt(b, tx + (hinten ? -1 : 2), 13 + hub, 90, 13 - hub, false);
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, STIEFEL); b.part(12, 28 + rechts, 4, 3, STIEFEL);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, 12);
      if (p.belt) for (const x of [7 - k, 15 + k]) b.rect(x, 24 + hub, 2, 2, ERDE);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.beard === "moustache") bart(b, [[9, 13 + hub, 6, 1]]);
        if (p.beard === "full") { bart(b, [[7, 12 + hub, 1, 3], [16, 12 + hub, 1, 3], [8, 13 + hub, 8, 3]]); b.rect(10, 14 + hub, 4, 1, haut.dark); }
      } else b.rect(7, 8 + hub, 10, 5, haar.base);
      kopf(b, 7, 10, hub, false);
      // The free arm hangs at the side
      const fx = hinten ? 17 + k : 5 - k;
      b.part(fx, 16 + hub, 2, 5, hemd); b.part(fx, 21 + hub, 2, 2, haut);
      if (!arbeit) {
        b.part(tx, 16 + hub, 2, 5, hemd);
        if (hammer) hammerAt(b, tx + (hinten ? 0 : 1), 22 + hub, 90, 3);
        b.part(tx, 21 + hub, 2, 2, haut);
        return b;
      }
      if (hammer) {
        // Raised over the shoulder in frames 1 and 2, struck down before the belly in frames 0 and 3
        if (f === 1 || f === 2) {
          b.part(tx + (hinten ? 1 : -1), 15, 2, 2, hemd);
          hammerAt(b, tx + (hinten ? 0 : 1), 15, -90, f === 1 ? 3 : 5); b.part(tx, 14, 2, 2, haut);
        } else if (!hinten) {
          b.part(11, 16, 2, 4, hemd);
          hammerAt(b, 12, 20, 90, f === 0 ? 2 : 3); b.part(11, 20, 2, 2, haut);
        } else b.part(tx, 16, 2, 5, hemd);
        return b;
      }
      // Digging: the shovel at the tool side, where it stands at rest, is pushed into the ground, then raised with a load of earth and thrown up
      const [gy, voll] = ([[13, false], [14, false], [9, true], [7, false]] as const)[f];
      shovelAt(b, tx + (hinten ? -1 : 2), gy, 90, 12, voll);
      if (f === 3) for (const [dx, y] of [[0, 3], [2, 4], [-1, 5], [1, 2]] as const) b.set(tx + (hinten ? -1 - dx : 2 + dx), y, ERDE);
      b.part(tx, 16, 2, 4, hemd);
      b.part(tx + (hinten ? -1 : 1), Math.min(gy + 6, 20), 2, 2, haut);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
