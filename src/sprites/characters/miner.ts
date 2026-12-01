import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const EISEN = ramp("#9a9ca4"), STIEL = hex("#8a6440"), LICHT = hex("#fff2a8");

export const miner = defineSprite({
  id: "miner", category: "characters",
  title: { de: "Bergmann", en: "Miner" },
  description: {
    de: "Ein Bergmann in Arbeitsjacke mit Grubenlampe, der eine Spitzhacke über der Schulter trägt oder damit aufs Gestein schlägt: Statur, Kopfbedeckung, Lampe, Bart, Kohlenstaub, dazu Haut-, Haar-, Jacken-, Helm- und Hosenfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A miner in a work jacket with a mine lamp who carries a pickaxe over the shoulder or swings it at the rock: build, headwear, lamp, beard, coal dust, plus skin, hair, jacket, helmet and trouser colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    headwear: { type: "choice", options: ["helmet", "cap", "none"], default: "helmet", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { helmet: { de: "Grubenhelm", en: "Mining helmet" }, cap: { de: "Lederkappe", en: "Leather cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Ein runder Grubenhelm mit umlaufender Krempe, eine flache Lederkappe wie in alten Gruben, oder keine Kopfbedeckung mit kurzem Haar; Helm und Kappe haben die Helmfarbe.", en: "A round mining helmet with a brim all round, a flat leather cap as in old mines, or no headwear with short hair; helmet and cap take the helmet colour." } },
    lamp: { type: "boolean", default: true, label: { de: "Lampe", en: "Lamp" },
      describe: { de: "Eine brennende Grubenlampe: vorn an Helm oder Kappe, ohne Kopfbedeckung hängt sie am Gürtel.", en: "A lit mine lamp: on the front of the helmet or cap; without headwear it hangs from the belt." } },
    beard: { type: "choice", options: ["none", "stubble", "full"], default: "stubble", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, stubble: { de: "Stoppeln", en: "stubble" }, full: { de: "voll", en: "full" } },
      describe: { de: "Kein Bart, Bartstoppeln am Kinn oder ein voller Bart an Wangen und Kinn, in der Haarfarbe.", en: "No beard, stubble on the chin, or a full beard on cheeks and chin, in the hair colour." } },
    dust: { type: "boolean", default: true, label: { de: "Kohlenstaub", en: "Coal dust" },
      describe: { de: "Dunkle Flecken von Kohlenstaub auf Wangen, Jacke und Hose, wie nach einer Schicht unter Tage.", en: "Dark smudges of coal dust on the cheeks, jacket and trousers, as after a shift underground." } },
    skin: { type: "color", default: "#d0986e", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3e2c20", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart: braun, schwarz, blond oder grau.", en: "Colour of hair and beard: brown, black, blond or grey." } },
    jacket: { type: "color", default: "#4c5a6a", label: { de: "Jacke", en: "Jacket" },
      describe: { de: "Farbe der Arbeitsjacke, meist blaues oder graues Drillich; der Gürtel ist ein dunkler Ton davon.", en: "Colour of the work jacket, usually blue or grey drill; the belt is a dark shade of it." } },
    helmetColour: { type: "color", default: "#d8b03a", label: { de: "Helmfarbe", en: "Helmet colour" },
      describe: { de: "Farbe von Helm oder Kappe: gelber oder weißer Helm, braunes Leder.", en: "Colour of the helmet or cap: a yellow or white helmet, brown leather." } },
    trousers: { type: "color", default: "#3c3a38", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose; die Stiefel sind ein dunklerer Ton davon.", en: "Colour of the trousers; the boots are a darker shade of it." } },
  },
  presets: {
    miner: { label: { de: "Bergmann", en: "Miner" }, values: { headwear: "helmet" } },
    "old-miner": { label: { de: "Alter Hauer", en: "Old hewer" }, values: { headwear: "cap", beard: "full", build: "slim", hairColour: "#b0aaa2", helmetColour: "#5a4030", jacket: "#5a5048" } },
    prospector: { label: { de: "Goldsucher", en: "Prospector" }, values: { headwear: "none", beard: "full", dust: false, hairColour: "#a0683a", jacket: "#8a4a34", trousers: "#4a5a78" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "dig", frames: 4, fps: 6, loop: true },
  ],
  grounded: true,
  build(p) {
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.jacket), helm = ramp(p.helmetColour), hose = ramp(p.trousers);
    const STIEFEL = { ...hose, dark: hose.deep, base: hose.deep, light: hose.dark }, AUGE = hose.deep, STAUB = hose.deep;
    const k = p.build === "stout" ? 1 : 0;
    // The pickaxe: handle from the hands at hx, hy towards the angle (degrees, y down), its iron head across the handle's end, the tips bent back
    const hacke = (b: Pixels, hx: number, hy: number, grad: number, lang: number) => {
      const dx = Math.cos(grad * Math.PI / 180), dy = Math.sin(grad * Math.PI / 180);
      for (let i = 1; i <= lang; i++) b.set(Math.round(hx + dx * i), Math.round(hy + dy * i), STIEL);
      const kx = hx + dx * (lang + 1), ky = hy + dy * (lang + 1);
      for (let j = -3; j <= 3; j++) {
        const zur = Math.abs(j) === 3 ? 1 : 0;
        b.set(Math.round(kx - dy * j - dx * zur), Math.round(ky + dx * j - dy * zur), Math.abs(j) <= 1 ? EISEN.dark : EISEN.base);
      }
    };
    // The headwear on a head whose left column is x and width w (front w = 10, side w = 9); the lamp is centred on column vorn
    const kopf = (b: Pixels, x: number, w: number, y: number, vorn: number, hinten: boolean) => {
      if (p.headwear === "helmet") {
        b.part(x, 3 + y, w, 4, helm, true); b.rect(x - 1, 7 + y, w + 2, 1, helm.dark);
      } else if (p.headwear === "cap") {
        b.part(x, 4 + y, w, 3, helm, true); b.rect(x, 7 + y, w, 1, helm.deep);
      } else b.part(x, 5 + y, w, 3, haar, true);
      if (p.lamp && p.headwear !== "none" && !hinten) { b.rect(vorn - 1, 4 + y, 3, 3, EISEN.base); b.set(vorn, 5 + y, LICHT); }
    };
    // The lamp on the belt when there is no headwear
    const guertellampe = (b: Pixels, x: number, y: number) => {
      if (p.lamp && p.headwear === "none") { b.rect(x, y, 2, 3, EISEN.base); b.set(x, y + 1, LICHT); b.set(x + 1, y + 1, LICHT); }
    };
    const bart = (b: Pixels, pts: [number, number, number, number][]) => { for (const [x, y, w, h] of pts) b.rect(x, y, w, h, p.beard === "full" ? haar.base : haar.dark); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hacken = animation === "dig";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // Carried over the shoulder, the head behind the back
      if (!hacken) hacke(b, 13, 19 + hub, -135, 8);
      // Swinging: wound up behind the back, raised upright before the face, struck into the rock before the feet, pulled back
      const [hx, hy, grad, lang] = ([[11, 17, -125, 8], [19, 16, -90, 7], [15, 21, 45, 7], [15, 19, 0, 6]] as const)[f % 4];
      if (hacken && f === 0) hacke(b, hx, hy, grad, lang);
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, STIEFEL); };
      bein(10 - schritt, { ...hose, base: hose.dark, light: hose.base });
      bein(11 + schritt, hose);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 9, jacke);
      b.rect(9 - k, 23 + hub, 6 + 2 * k, 1, jacke.deep);
      guertellampe(b, 13 + k, 23 + hub);
      if (p.dust) { b.set(10, 19 + hub, STAUB); b.set(13 + k, 21 + hub, STAUB); b.set(12 - schritt, 26, STAUB); }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      if (p.beard !== "none") bart(b, p.beard === "full" ? [[14, 13 + hub, 3, 3], [12, 12 + hub, 2, 2]] : [[15, 14 + hub, 2, 1]]);
      if (p.dust) b.set(14, 12 + hub, STAUB);
      kopf(b, 9, 9, hub, 18, false);
      // The near arm: sleeve and hand at the handle
      if (!hacken) { b.part(11, 16 + hub, 2, 4, jacke); b.part(12, 19 + hub, 2, 2, haut); return b; }
      b.part(11, 16, 2, 3, jacke);
      if (f === 1) b.part(13, 16, 5, 2, jacke); else if (f > 1) b.part(12, hy - 2, 3, 2, jacke);
      if (f > 0) hacke(b, hx, hy, grad, lang);
      b.part(hx - 1, hy - 1, 2, 2, haut);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", hacken = animation === "dig";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // Over the shoulder (on the right as seen from the front, on the left from behind); behind the head from the front
      const ax = hinten ? 5 - k : 17 + k;
      if (!hacken && !hinten) hacke(b, 18, 20 + hub, -88, 9);
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, STIEFEL); b.part(12, 28 + rechts, 4, 3, STIEFEL);
      b.part(7 - k, 16 + hub, 10 + 2 * k, 9, jacke);
      b.rect(7 - k, 23 + hub, 10 + 2 * k, 1, jacke.deep);
      if (!hinten) { b.rect(11, 16 + hub, 2, 7, jacke.dark); guertellampe(b, 8, 23 + hub); }
      if (p.dust) { b.set(9, 19 + hub, STAUB); b.set(14, 21 + hub, STAUB); b.set(13, 26 + rechts, STAUB); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 13 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.beard !== "none") bart(b, p.beard === "full" ? [[8, 12 + hub, 1, 3], [15, 12 + hub, 1, 3], [9, 14 + hub, 6, 2]] : [[10, 14 + hub, 4, 1]]);
        if (p.dust) { b.set(8, 12 + hub, STAUB); b.set(15, 10 + hub, STAUB); }
      } else b.rect(7, 7 + hub, 10, 7, haar.base);
      kopf(b, 7, 10, hub, 11, hinten);
      if (!hacken) {
        b.part(5 - k, 16 + hub, 2, 5, jacke); b.part(5 - k, 21 + hub, 2, 2, haut);
        b.part(17 + k, 16 + hub, 2, 3, jacke); b.part(ax === 5 - k ? 5 - k : 17 + k, 19 + hub, 2, 2, haut);
        if (hinten) { b.part(17 + k, 19 + hub, 2, 2, jacke); b.part(17 + k, 21 + hub, 2, 2, haut); hacke(b, 6 - k, 19 + hub, -95, 9); b.part(5 - k, 18 + hub, 2, 2, haut); }
        return b;
      }
      // Swinging: raised over the right shoulder in frames 1 and 2, struck down before the feet in frames 0 and 3
      b.part(5 - k, 16, 2, 5, jacke); b.part(5 - k, 21, 2, 2, haut);
      if (f === 1 || f === 2) {
        b.part(16 + k, 15, 2, 2, jacke);
        hacke(b, 18 + k, 15, -90, f === 1 ? 4 : 7); b.part(17 + k, 14, 2, 2, haut);
      } else if (!hinten) {
        b.part(11, 16, 2, 4, jacke);
        hacke(b, 12, 20, 90, f === 0 ? 4 : 5); b.part(11, 20, 2, 2, haut);
      } else b.part(17 + k, 16, 2, 5, jacke);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
