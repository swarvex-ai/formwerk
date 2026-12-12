import { hex, Pixels, ramp, type Ramp, type RGBA } from "../../core/pixels";
import { defineSprite, type Direction } from "../define";

const W = 24, H = 32;
const GOLD = ramp("#d0a030"), GRAU = ramp("#8a8e96"), AUGE = hex("#1e1820");

export const astronaut = defineSprite({
  id: "astronaut", category: "characters",
  title: { de: "Astronaut", en: "Astronaut" },
  description: {
    de: "Ein Astronaut oder eine Astronautin im weißen Raumanzug, mit rundem Helm und goldenem oder klarem Visier, einem Lebenserhaltungs-Tornister auf dem Rücken, einem Steuerkasten auf der Brust, Streifen an Armen und Knien, grauen Handschuhen und Stiefeln. Bei der Arbeit winkt eine Hand, oder eine Fahne wird in den Boden gerammt, entrollt sich und wird gegrüßt: Statur, Visier, Tornister, Tätigkeit, dazu Anzug-, Streifen-, Fahnen- und Hautfarbe. 24 × 32 Pixel pro Bild, Füße auf der untersten Zeile.",
    en: "An astronaut in a white space suit, with a round helmet and a gold or clear visor, a life-support pack on the back, a control box on the chest, stripes on the arms and knees, grey gloves and boots. At work a hand waves, or a flag is driven into the ground, unfurls and is saluted: build, visor, pack, action, plus suit, stripe, flag and skin colours. 24 × 32 pixels per frame, feet on the bottom row.",
  },
  params: {
    build: { type: "choice", options: ["slim", "stout"], default: "slim", label: { de: "Statur", en: "Build" },
      labels: { slim: { de: "schlank", en: "slim" }, stout: { de: "kräftig", en: "stout" } },
      describe: { de: "Schlank oder kräftig: ein kräftiger Anzug ist zwei Pixel breiter, die Arme sitzen weiter außen.", en: "Slim or stout: a stout suit is two pixels wider, the arms sit further out." } },
    visor: { type: "choice", options: ["gold", "clear"], default: "gold", label: { de: "Visier", en: "Visor" },
      labels: { gold: { de: "golden", en: "gold" }, clear: { de: "klar", en: "clear" } },
      describe: { de: "Ein goldenes Sonnenvisier, hinter dem das Gesicht verborgen ist, wie bei Mondspaziergängen, oder ein klares Visier, durch das man das Gesicht sieht.", en: "A gold sun visor that hides the face, as on moonwalks, or a clear visor that shows the face." } },
    pack: { type: "choice", options: ["large", "slim"], default: "large", label: { de: "Tornister", en: "Pack" },
      labels: { large: { de: "groß", en: "large" }, slim: { de: "flach", en: "slim" } },
      describe: { de: "Ein großer Lebenserhaltungs-Tornister, der hinter den Schultern hervorragt, wie für Mondspaziergänge, oder ein flacher, der hinter dem Rücken verschwindet.", en: "A large life-support pack that shows behind the shoulders, as for moonwalks, or a slim one hidden behind the back." } },
    action: { type: "choice", options: ["wave", "flag"], default: "wave", label: { de: "Tätigkeit", en: "Action" },
      labels: { wave: { de: "winken", en: "wave" }, flag: { de: "Fahne setzen", en: "plant a flag" } },
      describe: { de: "Bei der Arbeit winkt eine erhobene Hand hin und her, oder die Hände rammen eine Fahnenstange in den Boden, die Fahne entrollt sich an ihrer Querstange und wird gegrüßt; im Stehen und Gehen wird die Stange getragen.", en: "At work a raised hand waves to and fro, or the hands drive a flag pole into the ground, the flag unfurls on its crossbar and is saluted; standing and walking, the pole is carried." } },
    suit: { type: "color", default: "#e4e4de", label: { de: "Anzug", en: "Suit" },
      describe: { de: "Farbe von Anzug, Helm und Tornister: #e4e4de Weiß, #d87030 Orange wie bei Starts, #b8bcc0 Hellgrau.", en: "Colour of the suit, helmet and pack: #e4e4de white, #d87030 launch orange, #b8bcc0 light grey." } },
    stripes: { type: "color", default: "#3a5aa0", label: { de: "Streifen", en: "Stripes" },
      describe: { de: "Farbe der Streifen an Armen und Knien und des Steuerkastens auf der Brust: #3a5aa0 Blau, #b03030 Rot.", en: "Colour of the stripes on the arms and knees and of the control box on the chest: #3a5aa0 blue, #b03030 red." } },
    flagColour: { type: "color", default: "#c03030", label: { de: "Fahne", en: "Flag" },
      describe: { de: "Farbe der Fahne, mit einem Streifen in der Anzugfarbe: #c03030 Rot, #2a50a0 Blau, #e0b030 Gelb.", en: "Colour of the flag, with a stripe in the suit colour: #c03030 red, #2a50a0 blue, #e0b030 yellow." } },
    skin: { type: "color", default: "#d8a07a", label: { de: "Haut", en: "Skin" },
      describe: { de: "Hautfarbe des Gesichts, nur hinter dem klaren Visier zu sehen, von hell bis dunkel.", en: "Skin colour of the face, seen only behind the clear visor, from light to dark." } },
  },
  presets: {
    moonwalker: { label: { de: "Mondspaziergang", en: "Moonwalker" }, values: { visor: "gold", pack: "large", action: "flag" } },
    "launch-crew": { label: { de: "Startmannschaft", en: "Launch crew" }, values: { visor: "clear", pack: "slim", action: "wave", suit: "#d87030", stripes: "#3a5aa0", skin: "#8a5a3a" } },
    cosmonaut: { label: { de: "Kosmonaut", en: "Cosmonaut" }, values: { build: "stout", visor: "clear", pack: "large", action: "flag", stripes: "#b03030", flagColour: "#2a50a0" } },
  },
  frame: { w: W, h: H },
  directions: ["down", "left", "right", "up"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 6, loop: true },
    { name: "work", frames: 4, fps: 5, loop: true },
  ],
  grounded: true,
  build(p) {
    const anzug = ramp(p.suit), streifen = ramp(p.stripes), f0 = ramp(p.flagColour), haut = ramp(p.skin);
    // The pack is the suit one shade darker, the flag has no light tone: fewer colours keep the sheet within its palette
    const pack = { ...anzug, light: anzug.base, base: anzug.dark }, fahne = { ...f0, light: f0.base };
    const k = p.build === "stout" ? 1 : 0, gold = p.visor === "gold", gross = p.pack === "large", flagge = p.action === "flag";
    // A line of w × w blocks from x0, y0 to x1, y1 (an arm or a pole)
    const linie = (b: Pixels, x0: number, y0: number, x1: number, y1: number, c: RGBA, w = 1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) b.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), w, w, c);
    };
    // The flag pole at x from y0 down to y1; furled: the flag hangs along the pole, else it flies on its crossbar towards dir
    const stange = (b: Pixels, x: number, y0: number, y1: number, offen: boolean, dir: number, welle: number, w = 7) => {
      linie(b, x, y0, x, y1, GRAU.light);
      if (!offen) { b.rect(x + dir, y0 + 1, 1, 6, fahne.base); b.rect(x + dir, y0 + 2, 1, 1, anzug.light); return; }
      const x0 = dir > 0 ? x + 1 : x - w;
      b.rect(x0, y0, w, 1, GRAU.light);
      b.part(x0, y0 + 1, w, 4, fahne);
      b.rect(x0, y0 + 2, w, 1, anzug.light);
      // The free end flutters: its last column steps down a pixel on every other frame
      if (welle) { const xe = dir > 0 ? x0 + w - 1 : x0; b.set(xe, y0 + 1, [0, 0, 0, 0]); b.set(xe, y0 + 5, fahne.dark); }
    };
    // A grey glove
    const hand = (b: Pixels, x: number, y: number) => b.part(x, y, 3, 2, GRAU);

    // The helmet around the head at cx, cy; seite: seen from the side (facing right), hinten: from behind
    const helm = (b: Pixels, cx: number, cy: number, seite: boolean, hinten: boolean) => {
      b.ellipse(cx, cy, seite ? 5.5 : 6, 5.5, anzug);
      if (hinten) return;
      const vx = seite ? cx + 2.2 : cx, rx = seite ? 3 : 4.2;
      if (gold) { b.ellipse(vx, cy + 0.4, rx, 3.4, GOLD); b.set(Math.round(vx - rx + 1.4), Math.round(cy - 1.6), GOLD.light); return; }
      b.ellipse(vx, cy + 0.4, rx, 3.4, haut);
      if (seite) b.set(Math.round(vx + 0.6), Math.round(cy), AUGE);
      else { b.set(Math.round(cx - 2), Math.round(cy), AUGE); b.set(Math.round(cx + 1), Math.round(cy), AUGE); }
      b.set(Math.round(vx - rx + 1), Math.round(cy - 2), anzug.light);
    };

    // One frame facing right; left is its mirror image
    const seitlich = (animation: string, f: number) => {
      const arbeitFahne = animation === "work" && flagge, aussen = new Pixels(W, H);
      const b = arbeitFahne ? new Pixels(W, H) : aussen, gehen = animation === "walk", arbeit = animation === "work";
      // A low bound in low gravity: the body rises a pixel between the steps
      const hub = gehen ? [0, -1, 0, -1][f] : animation === "idle" && f === 1 ? 1 : 0;
      const schritt = gehen ? [2, 0, -2, 0][f] : 0;
      const bein = (x: number, r: Ramp, s: Ramp) => {
        b.part(x, 23, 4, 5, r); b.rect(x, 25, 4, 1, streifen.base); b.part(x, 28, 5, 3, s);
      };
      bein(9 - schritt, { ...anzug, base: anzug.dark }, { ...GRAU, base: GRAU.dark });
      // The pack on the back, the torso, the helmet
      if (gross) b.part(4, 12 + hub, 5, 11, pack); else b.part(6, 14 + hub, 3, 8, pack);
      b.part(8 - k, 15 + hub, 8 + k, 8, anzug);
      bein(11 + schritt, anzug, GRAU);
      b.rect(9, 14 + hub, 7, 1, streifen.dark);
      helm(b, 13, 9 + hub, true, false);
      b.part(14 + k, 17 + hub, 2, 3, streifen);
      if (!arbeit) {
        // The near arm hangs at the side; with the flag the hand carries the furled pole upright
        b.part(10, 15 + hub, 3, 6, anzug); b.rect(10, 17 + hub, 3, 1, streifen.base); hand(b, 10, 21 + hub);
        if (flagge) { stange(b, 13, 12 + hub, 27 + hub, false, 1, 0); hand(b, 11, 20 + hub); }
        return b;
      }
      if (!flagge) {
        // Waving: the upper arm reaches forward, the forearm up before the visor, the glove sways to and fro
        const hx = [17, 18, 19, 18][f];
        b.part(17, 10, 3, 8, anzug); b.part(10, 15, 9, 3, anzug); b.rect(13, 15, 1, 3, streifen.base);
        if (hx > 17) b.set(hx + 1, 10, anzug.base);
        hand(b, hx, 8);
        return b;
      }
      // Planting the flag: the figure stands three columns back so that the flag flies forward in full.
      // Lift the pole, drive it down, let go as the flag unfurls, salute
      if (f === 0) { linie(b, 11, 16, 17, 13, anzug.base, 3); hand(b, 17, 11); hand(b, 17, 15); }
      if (f === 1) { linie(b, 11, 16, 17, 17, anzug.base, 3); hand(b, 17, 16); hand(b, 17, 19); }
      if (f === 2) { b.part(10, 15, 3, 6, anzug); hand(b, 10, 21); }
      if (f === 3) { linie(b, 11, 16, 15, 10, anzug.base, 3); hand(b, 15, 8); }
      const px = 16;
      if (f === 0) stange(aussen, px, 3, 26, false, 1, 0);
      if (f === 1) stange(aussen, px, 7, 30, false, 1, 0);
      if (f >= 2) stange(aussen, px, 2, 30, true, 1, f - 2, 6);
      aussen.blit(b, -3, 0);
      return aussen;
    };

    const frontal = (animation: string, d: Direction, f: number) => {
      const b = new Pixels(W, H), gehen = animation === "walk", hinten = d === "up", arbeit = animation === "work";
      const hub = gehen ? [0, -1, 0, -1][f] : animation === "idle" && f === 1 ? 1 : 0;
      const links = gehen && f === 0 ? -1 : 0, rechts = gehen && f === 2 ? -1 : 0;
      const bein = (x: number, y: number) => {
        b.part(x, 23 + y, 4, 5, anzug); if (!hinten) b.rect(x, 25 + y, 4, 1, streifen.base); b.part(x, 28 + y, 4, 3, GRAU);
      };
      // Seen from the front the large pack shows behind the shoulders; from behind it covers the back
      if (!hinten && gross) b.part(5 - k, 13 + hub, 14 + 2 * k, 6, pack);
      bein(7, links); bein(13, rechts);
      b.part(6 - k, 15 + hub, 12 + 2 * k, 8, anzug);
      if (!hinten) {
        b.part(10, 17 + hub, 4, 3, streifen); b.set(11, 18 + hub, anzug.light);
        b.rect(6 - k, 22 + hub, 12 + 2 * k, 1, anzug.dark);
      } else {
        const [px, pw, py, ph] = gross ? [5 - k, 14 + 2 * k, 12, 11] : [7, 10, 15, 7];
        b.part(px, py + hub, pw, ph, pack); b.set(px + 2, py + 2 + hub, streifen.base); b.set(px + pw - 3, py + 2 + hub, streifen.base);
        b.rect(px + 2, py + ph - 3 + hub, pw - 4, 1, anzug.dark);
      }
      b.rect(8, 14 + hub, 8, 1, streifen.dark);
      helm(b, 12, 9 + hub, false, hinten);
      // The free arm on the left as seen from the front; the working arm on the right, drawn once and mirrored for the back
      const ax = 3 - k, wx = 18 + k;
      const armHaengt = (b2: Pixels, x: number, y: number) => {
        b2.part(x, y, 3, 6, anzug); b2.rect(x, y + 2, 3, 1, streifen.base); hand(b2, x, y + 6);
      };
      armHaengt(b, hinten ? wx : ax, 15 + hub);
      const l = new Pixels(W, H), fl = new Pixels(W, H);
      if (!arbeit) {
        armHaengt(l, wx, 15 + hub);
        if (flagge) stange(l, wx + 3, 12 + hub, 27 + hub, false, -1, 0);
        b.blit(l, 0, 0, hinten);
        return b;
      }
      if (!flagge) {
        const hx = wx - k + [0, 1, 2, 1][f];
        l.part(wx, 10, 3, 6, anzug); l.rect(wx, 12, 3, 1, streifen.base); hand(l, hx, 8);
        if (hx > wx) l.set(wx + 2, 10, anzug.base);
      } else {
        const px = 21;
        if (f === 0) { stange(l, px, 4, 26, false, -1, 0); l.part(wx, 10, 3, 6, anzug); hand(l, wx, 9); }
        if (f === 1) { stange(l, px, 8, 30, false, -1, 0); l.part(wx, 13, 3, 6, anzug); hand(l, wx, 13); }
        if (f >= 2) stange(fl, px, 1, 30, true, -1, f - 2);
        if (f === 2) armHaengt(l, wx, 15);
        if (f === 3) { l.part(wx, 10, 3, 6, anzug); hand(l, wx - 2, 9); }
      }
      b.blit(l, 0, 0, hinten);
      // The unfurled flag flies behind the helmet
      if (flagge && f >= 2) { const v = new Pixels(W, H); v.blit(fl, 0, 0, hinten); v.blit(b, 0, 0); return v; }
      return b;
    };

    return (animation, d, f) => {
      if (d === "right") return seitlich(animation, f);
      if (d === "left") return seitlich(animation, f).mirrored();
      return frontal(animation, d, f);
    };
  },
});
