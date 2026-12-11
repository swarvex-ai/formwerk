import { hex, Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = hex("#b8bcc2"), REIFEN = hex("#222226"), GLAS = hex("#9cc0d4");

export const pumpAttendant = defineSprite({
  id: "pump-attendant", category: "characters",
  title: { de: "Tankwart", en: "Pump attendant" },
  description: {
    de: "Eine Tankwartin oder ein Tankwart in Dienstjacke mit Gürtel oder im Polohemd, mit Schirmmütze, Basecap oder ohne; bei der Arbeit steckt der Zapfhahn im Tankstutzen eines Autos, der Schlauch läuft zur Säule, und am Ende tropft es: Statur, Kleidung, Kopfbedeckung, Fliege, dazu Haut-, Haar-, Uniform-, Marken-, Hosen- und Autofarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A pump attendant in a belted service jacket or a polo shirt, with a peaked cap, a baseball cap or bare-headed; at work the nozzle sits in a car's filler neck, the hose runs back to the pump, and it drips at the end: build, clothing, headwear, bow tie, plus skin, hair, uniform, brand, trouser and car colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    clothing: { type: "choice", options: ["jacket", "polo"], default: "jacket", label: { de: "Kleidung", en: "Clothing" },
      labels: { jacket: { de: "Dienstjacke", en: "service jacket" }, polo: { de: "Polohemd", en: "polo shirt" } },
      describe: { de: "Eine Dienstjacke wie an alten Tankstellen, mit Knopfleiste, Gürtel und Kragen in der Markenfarbe, oder ein Polohemd mit einem Streifen in der Markenfarbe über der Brust.", en: "A service jacket as at old filling stations, with a button placket, a belt and a collar in the brand colour, or a polo shirt with a stripe in the brand colour across the chest." } },
    headwear: { type: "choice", options: ["peaked", "baseball", "none"], default: "peaked", label: { de: "Kopfbedeckung", en: "Headwear" },
      labels: { peaked: { de: "Schirmmütze", en: "peaked cap" }, baseball: { de: "Basecap", en: "baseball cap" }, none: { de: "keine", en: "none" } },
      describe: { de: "Eine flache Schirmmütze in der Uniformfarbe mit Band und Abzeichen in der Markenfarbe, eine runde Basecap in der Markenfarbe oder keine, dann sieht man die Haare.", en: "A flat peaked cap in the uniform colour with a band and a badge in the brand colour, a round baseball cap in the brand colour, or none, then the hair shows." } },
    bowTie: { type: "boolean", default: true, label: { de: "Fliege", en: "Bow tie" },
      describe: { de: "Eine Fliege in der Markenfarbe am Kragen; von vorn zu sehen.", en: "A bow tie in the brand colour at the collar; seen from the front." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#3a2a20", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Haarfarbe: schwarz, braun, rot, blond oder grau.", en: "Hair colour: black, brown, red, blond or grey." } },
    uniform: { type: "color", default: "#dcd8cc", label: { de: "Uniform", en: "Uniform" },
      describe: { de: "Farbe von Jacke oder Polohemd und der Schirmmütze: #dcd8cc cremeweiß, #3a5a8a blau, #4a5a3a oliv.", en: "Colour of the jacket or polo shirt and of the peaked cap: #dcd8cc cream white, #3a5a8a blue, #4a5a3a olive." } },
    brand: { type: "color", default: "#c83a2a", label: { de: "Markenfarbe", en: "Brand colour" },
      describe: { de: "Farbe der Tankstellenmarke an Kragen, Streifen, Mützenband, Fliege und Zapfhahn: #c83a2a rot, #e8b830 gelb, #2a8a4a grün.", en: "Colour of the station's brand on collar, stripe, cap band, bow tie and nozzle: #c83a2a red, #e8b830 yellow, #2a8a4a green." } },
    trousers: { type: "color", default: "#3a4458", label: { de: "Hose", en: "Trousers" },
      describe: { de: "Farbe der Hose, die Schuhe sind ein dunkler Ton davon: #3a4458 marineblau, #5a5e62 grau, #2a2a2e schwarz.", en: "Colour of the trousers, the shoes are a dark shade of it: #3a4458 navy, #5a5e62 grey, #2a2a2e black." } },
    car: { type: "color", default: "#4a7ab0", label: { de: "Auto", en: "Car" },
      describe: { de: "Lackfarbe des Autos, das bei der Arbeit getankt wird: #4a7ab0 blau, #b03a30 rot, #d8d4c8 weiß.", en: "Paint colour of the car being filled at work: #4a7ab0 blue, #b03a30 red, #d8d4c8 white." } },
  },
  presets: {
    "service-station": { label: { de: "Tankwart von früher", en: "Service-station man" }, values: { clothing: "jacket", headwear: "peaked", bowTie: true } },
    "forecourt-polo": { label: { de: "Tankstellenhilfe", en: "Forecourt hand" }, values: { clothing: "polo", headwear: "baseball", bowTie: false, uniform: "#3a5a8a", brand: "#e8b830", hairColour: "#c8904a", trousers: "#2a2a2e", car: "#b03a30" } },
    "green-station": { label: { de: "Grüne Tankstelle", en: "Green station" }, values: { build: "stout", headwear: "none", bowTie: false, uniform: "#4a5a3a", brand: "#2a8a4a", hairColour: "#a8a49c", car: "#d8d4c8" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), uni = ramp(p.uniform), marke = ramp(p.brand), h0 = ramp(p.trousers), lack = ramp(p.car);
    // Trousers have no light tone and the shoes are their deep tone: fewer edge colours keep the sheet within its palette
    const hose = { ...h0, light: h0.base }, SCHUH = { ...h0, dark: h0.deep, base: h0.deep, light: h0.dark };
    const AUGE = REIFEN, k = p.build === "stout" ? 1 : 0, jacke = p.clothing === "jacket";
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: typeof AUGE) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // The rear quarter of a car from x0 to the frame's right edge, its tail towards the attendant: boot lid, cabin with
    // the rear window, the body with the fuel flap three columns in, a bumper and the rear wheel standing on the floor
    const auto = (b: Pixels, x0: number) => {
      const w = 23 - x0;
      b.part(x0 + 3, 11, w - 3, 5, lack); b.rect(x0 + 4, 12, w - 5, 3, GLAS);
      b.part(x0, 16, w, 9, lack); b.rect(x0, 16, w, 1, lack.light);
      b.rect(x0, 21, 1, 3, REIFEN);
      b.rect(x0 + 3, 19, 2, 2, lack.deep);
      b.part(x0 + 3, 25, 5, 6, { ...lack, base: REIFEN, light: REIFEN, dark: REIFEN }, true);
      b.set(x0 + 5, 27, STAHL);
    };
    // The hose from the nozzle grip at hx, hy back and down to the floor and out to the left edge
    const schlauch = (b: Pixels, hx: number, hy: number) => { linie(b, hx, hy + 1, hx - 3, 26, REIFEN); linie(b, hx - 3, 26, 1, 29, REIFEN); };
    // The hand at hx, hy holding the nozzle: the grip in the brand colour, the steel spout pointing right, in the flap
    // when rein; aus: a drop falls from the spout
    const zapfhahn = (b: Pixels, hx: number, hy: number, rein: boolean, aus: boolean) => {
      b.rect(hx, hy, 2, 1, marke.base);
      b.set(hx + 2, hy, STAHL); if (rein) b.set(hx + 3, hy, STAHL);
      b.part(hx - 1, hy - 1, 2, 2, haut);
      if (aus) b.set(hx + 2, hy + 2, GLAS);
    };
    // Headwear on a head whose left column is x and width w; seite: seen from the side (facing right), hinten: from behind
    const kopf = (b: Pixels, x: number, w: number, y: number, seite: boolean, hinten: boolean) => {
      if (p.headwear === "peaked") {
        // A flat crown, a band in the brand colour and a dark peak; a badge in front
        b.part(x - (seite ? 1 : 0), 3 + y, w, 3, { ...uni, light: uni.base }, true);
        b.rect(x, 6 + y, w - (seite ? 1 : 0), 1, marke.base);
        if (seite) b.rect(x + w - 1, 7 + y, 3, 1, REIFEN);
        else if (!hinten) { b.rect(x, 7 + y, w, 1, REIFEN); b.rect(x + w / 2 - 1, 4 + y, 2, 1, marke.light); }
      } else if (p.headwear === "baseball") {
        b.part(x, 3 + y, w - (seite ? 1 : 0), 4, marke, true);
        if (seite) b.rect(x + w - 1, 6 + y, 3, 1, marke.dark);
        else if (!hinten) { b.rect(x, 7 + y, w, 1, marke.dark); b.rect(x + w / 2 - 1, 4 + y, 2, 1, uni.light); }
        else b.rect(x + w / 2 - 1, 6 + y, 2, 1, uni.light);
      } else {
        b.part(x, 4 + y, w, 3, haar, true);
        b.rect(x + 2, 4 + y, w - 4, 1, haar.light);
      }
    };
    // The torso from x, y, w wide down to the hips: a jacket with collar, placket, belt and pockets, or a polo shirt
    // with a brand stripe; trousers below
    const rumpf = (b: Pixels, x: number, y: number, w: number, vorn: boolean, mitte: number) => {
      b.part(x, y + 7, w, 3, hose);
      b.part(x, y, w, 7, uni);
      if (jacke) {
        b.rect(x, y + 6, w, 1, uni.deep);
        if (vorn) {
          b.rect(mitte - 2, y, 4, 1, marke.base);
          b.rect(mitte, y + 1, 1, 5, uni.dark); b.set(mitte - 1, y + 2, uni.dark); b.set(mitte - 1, y + 4, uni.dark);
          b.rect(x + 1, y + 2, 2, 1, uni.dark); b.rect(x + w - 3, y + 2, 2, 1, uni.dark);
        } else b.rect(x, y, w, 1, marke.base);
      } else {
        b.rect(x, y + 2, w, 1, marke.base);
        if (vorn) { b.rect(mitte - 2, y, 4, 1, uni.light); b.rect(mitte - 1, y + 1, 1, 1, uni.dark); }
      }
      if (vorn && p.bowTie) { b.rect(mitte - 2, y, 1, 2, marke.dark); b.rect(mitte + 1, y, 1, 2, marke.dark); b.rect(mitte - 1, y, 2, 1, marke.base); }
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, SCHUH); };
      bein(10 - schritt, { ...hose, base: hose.dark });
      bein(11 + schritt, hose);
      rumpf(b, 9 - k, 16 + hub, 6 + 2 * k, false, 0);
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      kopf(b, 9, 9, hub, true, false);
      if (!arbeit) { b.part(11, 16 + hub, 2, 6, uni); b.part(11, 22 + hub, 2, 2, haut); }
      return b;
    };
    // Work facing right: the attendant steps back four columns beside the car; the nozzle comes up to the flap, goes in,
    // is held while the attendant looks at the car, and comes out with a drop falling from the spout
    const tankenSeitlich = (f: number) => {
      const b = new Pixels(W, H), [hx, hy] = [[13, 22], [14, 20], [14, 20], [13, 21]][f];
      auto(b, 14); schlauch(b, hx, hy);
      const fig = seitlich("work", f);
      if (f === 2) { fig.set(15, 11, haut.base); fig.set(16, 11, AUGE); }
      b.blit(fig, -4, 0);
      linie(b, 7, 17, hx - 1, hy, uni.base); linie(b, 8, 17, hx, hy, uni.base);
      zapfhahn(b, hx, hy, f === 1 || f === 2, f === 3);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The nozzle hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k;
      b.part(8, 25 + links, 4, 3, hose); b.part(12, 25 + rechts, 4, 3, hose);
      b.part(8, 28 + links, 4, 3, SCHUH); b.part(12, 28 + rechts, 4, 3, SCHUH);
      rumpf(b, 7 - k, 16 + hub, 10 + 2 * k, !hinten, 12);
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.headwear !== "none") for (const x of [7, 16]) b.rect(x, 8 + hub, 1, 3, haar.base);
      } else b.rect(7, 7 + hub, 10, p.headwear === "none" ? 6 : 3, haar.base);
      kopf(b, 7, 10, hub, false, hinten);
      // The free arm hangs at the side
      const ax = hinten ? 17 + k : 5 - k;
      b.part(ax, 16 + hub, 2, 5, uni); b.part(ax, 21 + hub, 2, 2, haut);
      if (!arbeit) { b.part(tx, 16 + hub, 2, 5, uni); b.part(tx, 21 + hub, 2, 2, haut); }
      return b;
    };
    // Work from the front or behind: the attendant steps three columns away from the car, which stands on the nozzle
    // side (right from the front, left from behind); the car, hose, arm and nozzle are drawn for the front and mirrored
    const tankenFrontal = (d: Direction, f: number) => {
      const hinten = d === "up", [hx, hy] = [[14, 22], [15, 20], [15, 20], [14, 21]][f];
      const hintenLage = new Pixels(W, H), vorn = new Pixels(W, H), b = new Pixels(W, H);
      auto(hintenLage, 15); schlauch(hintenLage, hx, hy);
      const sx = 14 + k;
      vorn.part(sx, 16, 2, 3, uni); linie(vorn, sx, 18, hx - 1, hy, uni.base);
      zapfhahn(vorn, hx, hy, f === 1 || f === 2, f === 3);
      b.blit(hintenLage, 0, 0, hinten); b.blit(frontal("work", d, f), hinten ? 3 : -3, 0); b.blit(vorn, 0, 0, hinten);
      return b;
    };

    return (animation, d, f) => {
      if (animation === "work") return d === "right" ? tankenSeitlich(f) : d === "left" ? tankenSeitlich(f).mirrored() : tankenFrontal(d, f);
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
