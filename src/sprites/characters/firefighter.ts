import { hex, Pixels, ramp, type RGBA, type Ramp } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const STAHL = ramp("#a8aeb8"), STIEL = hex("#8a6440"), ROT = hex("#b8302a"), MESSING = hex("#e0b850");
const BAND = hex("#e4e840"), SCHILD = hex("#26262c"), SCHLAUCH = hex("#d8ccaa"), WASSER = hex("#a8dcf4"), GISCHT = hex("#e8f6fc");

export const firefighter = defineSprite({
  id: "firefighter", category: "characters",
  title: { de: "Feuerwehrmann", en: "Firefighter" },
  description: {
    de: "Eine Feuerwehrfrau oder ein Feuerwehrmann in Schutzjacke mit Leuchtstreifen und Helm, mit dem Strahlrohr eines Schlauchs in der Hand oder einer Feueraxt über der Schulter; bei der Arbeit spritzt der Wasserstrahl nach oben oder die Axt schlägt zu: Statur, Helm, Werkzeug, Leuchtstreifen, Bart, dazu Haut-, Haar-, Jacken- und Helmfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "A firefighter in a turnout coat with reflective bands and a helmet, holding the nozzle of a hose or carrying a fire axe over the shoulder; at work the water jet sprays upwards or the axe strikes: build, helmet, tool, reflective bands, beard, plus skin, hair, coat and helmet colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "stout", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Körper ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout body is two pixels wider, the arms sit further out." } },
    helmet: { type: "choice", options: ["modern", "traditional"], default: "modern", label: { de: "Helm", en: "Helmet" },
      labels: { modern: { de: "modern", en: "modern" }, traditional: { de: "klassisch", en: "traditional" } },
      describe: { de: "Ein runder Helm mit schmaler Krempe und kleinem Schild vorn, oder ein klassischer Helm mit Kamm obendrauf, hohem Schild vorn und langem Nackenschutz hinten.", en: "A round helmet with a narrow brim and a small badge at the front, or a traditional helmet with a comb on top, a tall badge at the front and a long neck flap at the back." } },
    tool: { type: "choice", options: ["hose", "axe"], default: "hose", label: { de: "Werkzeug", en: "Tool" },
      labels: { hose: { de: "Schlauch", en: "hose" }, axe: { de: "Axt", en: "axe" } },
      describe: { de: "Ein Schlauch mit Strahlrohr in der Hand, der hinten am Boden liegt, oder eine Feueraxt mit rotem Kopf über der Schulter.", en: "A hose with its nozzle in the hand, trailing on the ground behind, or a fire axe with a red head over the shoulder." } },
    bands: { type: "boolean", default: true, label: { de: "Leuchtstreifen", en: "Reflective bands" },
      describe: { de: "Gelbe Leuchtstreifen um Brust, Saum, Ärmel und Hosenbeine; aus für eine alte Uniform ohne Streifen.", en: "Yellow reflective bands round the chest, hem, sleeves and trouser legs; off for an old uniform without them." } },
    beard: { type: "choice", options: ["none", "moustache", "full"], default: "none", label: { de: "Bart", en: "Beard" },
      labels: { none: { de: "keiner", en: "none" }, moustache: { de: "Schnurrbart", en: "moustache" }, full: { de: "Vollbart", en: "full beard" } },
      describe: { de: "Glatt rasiert, ein breiter Schnurrbart über dem Mund oder ein kurzer Vollbart um Kinn und Wangen, in der Haarfarbe.", en: "Clean-shaven, a wide moustache above the mouth, or a short full beard round chin and cheeks, in the hair colour." } },
    skin: { type: "color", default: "#d8a47c", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe von Gesicht und Händen, von hell bis dunkel.", en: "Skin colour of face and hands, from light to dark." } },
    hairColour: { type: "color", default: "#4a3226", label: { de: "Haarfarbe", en: "Hair colour" },
      describe: { de: "Farbe von Haaren und Bart: braun, schwarz, blond oder grau.", en: "Colour of hair and beard: brown, black, blond or grey." } },
    coat: { type: "color", default: "#b89c62", label: { de: "Jacke", en: "Coat" },
      describe: { de: "Farbe von Schutzjacke und Hose: heute meist Sandbraun oder Dunkelblau, früher Schwarz; die Stiefel sind ein dunkler Ton davon.", en: "Colour of the turnout coat and trousers: today mostly tan or navy, once black; the boots are a dark shade of it." } },
    helmetColour: { type: "color", default: "#c8302a", label: { de: "Helmfarbe", en: "Helmet colour" },
      describe: { de: "Farbe des Helms: Rot, Gelb oder Weiß für Einsatzleiter, Messing bei alten Helmen.", en: "Colour of the helmet: red, yellow, or white for a chief, brass on old helmets." } },
  },
  presets: {
    firefighter: { label: { de: "Feuerwehrmann", en: "Firefighter" }, values: { tool: "hose" } },
    "fire-chief": { label: { de: "Einsatzleiter", en: "Fire chief" }, values: { tool: "axe", beard: "moustache", coat: "#2a3450", helmetColour: "#ecece6" } },
    "old-fireman": { label: { de: "Alter Feuerwehrmann", en: "Old fireman" }, values: { helmet: "traditional", tool: "axe", bands: false, beard: "full", build: "slim", hairColour: "#a8a49c", coat: "#26262e", helmetColour: "#d0a040" } },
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
    const haut = ramp(p.skin), haar = ramp(p.hairColour), jacke = ramp(p.coat), helm = ramp(p.helmetColour);
    const STIEFEL = { ...jacke, dark: jacke.deep, base: jacke.deep, light: jacke.dark }, AUGE = jacke.deep;
    const k = p.build === "stout" ? 1 : 0, axt = p.tool === "axe", alt = p.helmet === "traditional";
    // A line of single pixels from x0, y0 to x1, y1
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let i = 0; i <= n; i++) b.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    };
    // The axe: handle from the hands at hx, hy towards the angle (degrees, y down), a red blade two pixels deep on one side of its end, a steel pick on the other
    const axe = (b: Pixels, hx: number, hy: number, grad: number, lang: number) => {
      const dx = Math.cos(grad * Math.PI / 180), dy = Math.sin(grad * Math.PI / 180);
      for (let i = 1; i <= lang; i++) b.set(Math.round(hx + dx * i), Math.round(hy + dy * i), STIEL);
      const kx = hx + dx * (lang + 1), ky = hy + dy * (lang + 1);
      for (let j = -3; j <= 3; j++) {
        const c = j === -3 ? STAHL.light : j < 0 ? ROT : j === 0 ? STAHL.dark : STAHL.base;
        b.set(Math.round(kx - dy * j), Math.round(ky + dx * j), c);
        if (j < 0) b.set(Math.round(kx - dy * j - dx), Math.round(ky + dx * j - dy), j === -3 ? STAHL.light : ROT);
      }
    };
    // The water jet rising from x, y to the top row, leaning by schief pixels; the light drops run up with the frame f
    const strahl = (b: Pixels, x: number, y: number, schief: number, f: number) => {
      for (let yy = y; yy >= 2; yy--) {
        const xx = Math.round(x + (schief * (y - yy)) / (y - 2));
        b.rect(xx, yy, 2, 1, (yy + f) % 3 === 0 ? GISCHT : WASSER);
      }
      const top = Math.round(x + schief);
      // Drops fan out round the top of the jet, inside the free outer ring
      const tropfen = (dx: number, dy: number, c: RGBA) => { if (top + dx >= 1 && top + dx <= W - 2) b.set(top + dx, 1 + dy, c); };
      for (const [dx, dy] of [[-2, 1], [3, 1], [-1, 3], [2, 4]] as const) if ((dy + f) % 2 === 0) tropfen(dx, dy, GISCHT);
      for (const [dx, dy] of [[-2, 2], [3, 3], [-1, 1], [2, 1]] as const) if ((dy + f) % 2 === 1) tropfen(dx, dy, WASSER);
    };
    // The helmet on a head whose left column is x and width w (front w = 10, side w = 9); the badge is centred on vorn
    const kopf = (b: Pixels, x: number, w: number, y: number, vorn: number, seite: boolean, hinten: boolean) => {
      b.part(x, 3 + y, w, 4, helm, true);
      if (alt) {
        // The comb along the crown, the brim narrow at the front and a long neck flap at the back
        if (seite) { b.rect(x + 1, 2 + y, w - 3, 1, helm.light); b.rect(x, 7 + y, w + 1, 1, helm.dark); b.rect(x - 2, 7 + y, 3, 1, helm.dark); b.rect(x - 3, 8 + y, 3, 1, helm.dark); }
        else { b.rect(vorn, 2 + y, 2, 1, helm.light); b.rect(x - 1, 7 + y, w + 2, 1, helm.dark); if (hinten) b.rect(x - 1, 8 + y, w + 2, 1, helm.dark); }
      } else b.rect(x - 1, 7 + y, w + 2, 1, helm.dark);
      if (hinten) return;
      const oben = alt ? 2 : 4;
      if (seite) b.rect(x + w, oben + y, 1, 7 - oben, SCHILD);
      else { b.rect(vorn - 1, oben + y, 4, 7 - oben, SCHILD); b.rect(vorn, oben + 1 + y, 2, 1, MESSING); }
    };
    const bart = (b: Pixels, pts: [number, number, number, number][]) => { for (const [x, y, w, h] of pts) b.rect(x, y, w, h, haar.base); };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      // Carried over the shoulder, the head behind the back; swung like a pick when working
      if (axt && !arbeit) axe(b, 13, 19 + hub, -135, 8);
      const [hx, hy, grad, lang] = ([[11, 17, -125, 8], [19, 16, -90, 7], [15, 21, 45, 6], [15, 19, 0, 6]] as const)[f % 4];
      if (axt && arbeit && f === 0) axe(b, hx, hy, grad, lang);
      // The hose trails from the hand down behind the legs to the ground
      if (!axt) { const hand = arbeit ? 17 : 22 + hub; linie(b, 10, hand + 1, 3, 30, SCHLAUCH); b.rect(1, 30, 3, 1, SCHLAUCH); }
      const bein = (x: number, r: Ramp) => { b.part(x, 24, 3, 4, r); b.part(x, 28, 4, 3, STIEFEL); if (p.bands) b.rect(x, 27, 3, 1, BAND); };
      bein(10 - schritt, { ...jacke, base: jacke.dark, light: jacke.base });
      bein(11 + schritt, jacke);
      b.part(9 - k, 16 + hub, 6 + 2 * k, 10, jacke);
      b.rect(13 + k, 17 + hub, 1, 8, jacke.dark);
      if (p.bands) { b.rect(9 - k, 21 + hub, 6 + 2 * k, 1, BAND); b.rect(9 - k, 24 + hub, 6 + 2 * k, 1, BAND); }
      b.part(9, 6 + hub, 9, 10, haut, true);
      b.set(17, 12 + hub, haut.base);
      b.set(15, 11 + hub, AUGE);
      b.set(11, 11 + hub, haut.dark);
      b.part(9, 8 + hub, 2, 3, haar);
      if (p.beard === "moustache") bart(b, [[15, 13 + hub, 3, 1]]);
      if (p.beard === "full") { bart(b, [[13, 13 + hub, 2, 3], [15, 14 + hub, 3, 2]]); b.set(16, 14 + hub, haut.dark); }
      kopf(b, 9, 9, hub, 18, true, false);
      if (!arbeit) {
        // The near arm: sleeve with its band and the hand; with the hose the nozzle points down before the feet
        b.part(11, 16 + hub, 2, 6, jacke); if (p.bands) b.rect(11, 21 + hub, 2, 1, BAND);
        b.rect(11, 22 + hub, 2, 1, haut.base);
        if (!axt) { b.set(13, 23 + hub, MESSING); b.set(14, 24 + hub, MESSING); }
        return b;
      }
      if (axt) {
        b.part(11, 16, 2, 3, jacke);
        if (f === 1) b.part(13, 16, 5, 2, jacke); else if (f > 1) b.part(12, hy - 2, 3, 2, jacke);
        if (f > 0) axe(b, hx, hy, grad, lang);
        b.part(hx - 1, hy - 1, 2, 2, haut);
        return b;
      }
      // Spraying: both hands before the chest hold the nozzle raised forward, the jet rises steeply to the top
      b.part(11, 16, 2, 3, jacke); b.part(13, 16, 5, 2, jacke); if (p.bands) b.rect(15, 16, 1, 2, BAND);
      b.part(17, 15, 2, 2, haut);
      b.rect(18, 13, 2, 2, MESSING);
      strahl(b, 19, 12, 2, f);
      return b;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? (f % 2 === 1 ? -1 : 0) : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      // The tool hand is on the right as seen from the front, on the left from behind
      const tx = hinten ? 5 - k : 17 + k, aussen = hinten ? -1 : 1;
      if (axt && !arbeit && !hinten) axe(b, 18, 20 + hub, -88, 9);
      if (!axt) {
        const hand = arbeit ? 15 : 23 + hub, sx = tx + (hinten ? 0 : 1);
        linie(b, sx + aussen, hand + 1, hinten ? 2 : 21, 30, SCHLAUCH);
      }
      b.part(8, 25 + links, 4, 3, jacke); b.part(12, 25 + rechts, 4, 3, jacke);
      b.part(8, 28 + links, 4, 3, STIEFEL); b.part(12, 28 + rechts, 4, 3, STIEFEL);
      if (p.bands) { b.rect(8, 27 + links, 4, 1, BAND); b.rect(12, 27 + rechts, 4, 1, BAND); }
      b.part(7 - k, 16 + hub, 10 + 2 * k, 10, jacke);
      if (!hinten) { b.rect(9, 16 + hub, 6, 1, jacke.dark); b.rect(12, 17 + hub, 1, 8, jacke.dark); for (const y of [18, 20, 23]) b.set(11, y + hub, AUGE); }
      if (p.bands) { b.rect(7 - k, 21 + hub, 10 + 2 * k, 1, BAND); b.rect(7 - k, 24 + hub, 10 + 2 * k, 1, BAND); }
      b.part(7, 6 + hub, 10, 10, haut, true);
      if (!hinten) {
        b.rect(11, 14 + hub, 2, 1, haut.dark);
        b.set(9, 11 + hub, AUGE); b.set(14, 11 + hub, AUGE);
        if (p.beard === "moustache") bart(b, [[9, 13 + hub, 6, 1]]);
        if (p.beard === "full") { bart(b, [[7, 12 + hub, 1, 3], [16, 12 + hub, 1, 3], [8, 13 + hub, 8, 3]]); b.rect(10, 14 + hub, 4, 1, haut.dark); }
      } else b.rect(7, 8 + hub, 10, 5, haar.base);
      kopf(b, 7, 10, hub, 11, false, hinten);
      // The free arm hangs at the side
      const fx = hinten ? 17 + k : 5 - k;
      b.part(fx, 16 + hub, 2, 5, jacke); if (p.bands) b.rect(fx, 20 + hub, 2, 1, BAND); b.part(fx, 21 + hub, 2, 2, haut);
      if (!arbeit) {
        b.part(tx, 16 + hub, 2, 5, jacke); if (p.bands) b.rect(tx, 20 + hub, 2, 1, BAND);
        if (axt && hinten) { axe(b, 6 - k, 19 + hub, -95, 9); b.part(tx, 18 + hub, 2, 2, haut); }
        else b.part(tx, 21 + hub, 2, 2, haut);
        if (!axt) b.rect(tx + (hinten ? 0 : 1), 23 + hub, 1, 2, MESSING);
        return b;
      }
      if (axt) {
        // Raised over the shoulder in frames 1 and 2, struck down before the feet in frames 0 and 3
        if (f === 1 || f === 2) {
          b.part(tx + (hinten ? 1 : -1), 15, 2, 2, jacke);
          axe(b, tx + (hinten ? 0 : 1), 15, -90, f === 1 ? 4 : 7); b.part(tx, 14, 2, 2, haut);
        } else if (!hinten) {
          b.part(11, 16, 2, 4, jacke);
          axe(b, 12, 20, 90, f === 0 ? 4 : 5); b.part(11, 20, 2, 2, haut);
        } else b.part(tx, 16, 2, 5, jacke);
        return b;
      }
      // Spraying: the nozzle raised over the shoulder, the jet rises to the top
      b.part(tx + (hinten ? 1 : -1), 15, 2, 2, jacke);
      b.part(tx, 14, 2, 2, haut);
      b.rect(tx, 12, 2, 2, MESSING);
      strahl(b, tx, 11, hinten ? -1 : 1, f);
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
