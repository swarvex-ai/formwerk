import { BoxGeometry, CylinderGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

// Segments of a seven-segment digit: a top, b top right, c bottom right, d bottom, e bottom left, f top left, g middle
const SEGMENTE = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"];

// The boxes of one digit of height h centred at x, y, standing out from the face at z
const ziffer = (n: number, h: number, x: number, y: number, z: number, tiefe = 0.004): BoxGeometry[] => {
  const w = 0.56 * h, s = 0.14 * h, l = w - 1.3 * s, v = h / 2 - 1.3 * s, out: BoxGeometry[] = [];
  const quer = (yy: number) => out.push(new BoxGeometry(l, s, tiefe).translate(x, y + yy, z));
  const hoch = (xx: number, yy: number) => out.push(new BoxGeometry(s, v, tiefe).translate(x + xx, y + yy, z));
  for (const c of SEGMENTE[n]) {
    if (c === "a") quer(h / 2 - s / 2);
    if (c === "g") quer(0);
    if (c === "d") quer(-h / 2 + s / 2);
    if (c === "b") hoch(w / 2 - s / 2, h / 4);
    if (c === "c") hoch(w / 2 - s / 2, -h / 4);
    if (c === "e") hoch(-w / 2 + s / 2, -h / 4);
    if (c === "f") hoch(-w / 2 + s / 2, h / 4);
  }
  return out;
};

export const scoreboard = defineAsset({
  id: "scoreboard", category: "props",
  title: { de: "Anzeigetafel", en: "Scoreboard" },
  description: {
    de: "Eine fahrbare Anzeigetafel für Sporthallen, Schulhöfe und Turniere: ein dunkles Gehäuse mit leuchtenden Ziffern für die Punkte von Heim und Gast, die Spielzeit und das Viertel, oder eine Klapptafel mit weißen Zahlenkarten an einer Stange, auf zwei Ständern mit Füßen.",
    en: "A portable scoreboard for sports halls, school yards and tournaments: a dark case with glowing digits for the home and guest scores, the game clock and the period, or a flip board with white number cards on a rod, on two uprights with feet.",
  },
  params: {
    style: { type: "choice", label: { de: "Art", en: "Style" }, options: ["digital", "flip"], default: "digital",
      labels: { digital: { de: "Leuchtziffern", en: "glowing digits" }, flip: { de: "Klapptafel", en: "flip cards" } },
      describe: { de: "Ein Gehäuse mit leuchtenden Ziffern und Spielzeit auf Rollen wie in der Halle, oder eine Klapptafel mit Zahlenkarten zum Umblättern auf festen Füßen wie am Rand eines Freiplatzes (ohne Uhr).", en: "A case with glowing digits and a game clock on wheels as in a sports hall, or a flip board with number cards to turn over on fixed feet as beside an outdoor court (no clock)." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.8, max: 2.4, step: 0.01, default: 1.6, unit: "m",
      describe: { de: "Breite der Tafel; ihre Höhe ist das 0,42-Fache der Breite: 0,8 m eine kleine Tafel für den Kampfrichtertisch, 1,6 m üblich am Spielfeldrand, 2,4 m eine große Tafel für eine Halle mit Tribüne.", en: "Width of the board; its height is 0.42 times the width: 0.8 m a small board for the scorer's table, 1.6 m usual beside the court, 2.4 m a large board for a hall with stands." } },
    lift: { type: "number", label: { de: "Bodenabstand", en: "Lift" }, min: 0.5, max: 1.8, step: 0.01, default: 1.0, unit: "m",
      describe: { de: "Höhe der Unterkante der Tafel über dem Boden: 0,5 m niedrig auf dem Boden neben der Bank, 1 m üblich, 1,8 m über den Köpfen der Zuschauer.", en: "Height of the bottom edge of the board above the floor: 0.5 m low on the floor beside the bench, 1 m usual, 1.8 m above the heads of the crowd." } },
    home: { type: "integer", label: { de: "Heim", en: "Home" }, min: 0, max: 199, default: 78,
      describe: { de: "Punkte der Heimmannschaft links: 0 vor dem Anpfiff, 78 ein Basketballspiel im letzten Viertel, ab 100 erscheint die dritte Stelle.", en: "Score of the home team on the left: 0 before the start, 78 a basketball game in the last period, from 100 the third digit appears." } },
    guest: { type: "integer", label: { de: "Gast", en: "Guest" }, min: 0, max: 199, default: 74,
      describe: { de: "Punkte der Gastmannschaft rechts: 0 vor dem Anpfiff, 74 ein knappes Spiel, ab 100 erscheint die dritte Stelle.", en: "Score of the guest team on the right: 0 before the start, 74 a close game, from 100 the third digit appears." } },
    period: { type: "integer", label: { de: "Viertel", en: "Period" }, min: 1, max: 4, default: 4,
      describe: { de: "Das laufende Viertel oder die Halbzeit in der Mitte: 1 bis 4 im Basketball, 1 oder 2 für Halbzeiten.", en: "The current period or half in the middle: 1 to 4 in basketball, 1 or 2 for halves." } },
    clock: { type: "integer", label: { de: "Spielzeit", en: "Clock" }, min: 0, max: 1199, default: 125, unit: "s",
      describe: { de: "Restzeit oben in der Mitte in Sekunden, angezeigt als Minuten und Sekunden: 600 sind 10:00 zu Beginn eines Viertels, 125 sind 2:05, 0 ist abgelaufen. Nur auf der Tafel mit Leuchtziffern.", en: "Time left at the top in the middle in seconds, shown as minutes and seconds: 600 is 10:00 at the start of a period, 125 is 2:05, 0 is over. Only on the board with glowing digits." } },
    colour: { type: "color", label: { de: "Gehäuse", en: "Case" }, default: "#1d1f22",
      describe: { de: "Farbe von Gehäuse oder Klapptafel und Ständern: Schwarz #1d1f22, Dunkelblau #1e2a44, Dunkelgrün #1f3a2c.", en: "Colour of the case or the flip board and the uprights: black #1d1f22, dark blue #1e2a44, dark green #1f3a2c." } },
    digits: { type: "color", label: { de: "Leuchtfarbe", en: "Digit colour" }, default: "#ff3b1f",
      describe: { de: "Farbe der Leuchtziffern: Rot #ff3b1f, Bernstein #ffaa1e, Grün #3cff5a.", en: "Colour of the glowing digits: red #ff3b1f, amber #ffaa1e, green #3cff5a." } },
    homeColour: { type: "color", label: { de: "Heimfarbe", en: "Home colour" }, default: "#c8282a",
      describe: { de: "Farbe des Heimfelds über den Heimpunkten (und der Zahlen auf den Karten der Klapptafel): Rot #c8282a, Gelb #e8b51c.", en: "Colour of the home bar above the home score (and of the numbers on the flip board's cards): red #c8282a, yellow #e8b51c." } },
    guestColour: { type: "color", label: { de: "Gastfarbe", en: "Guest colour" }, default: "#2a5bb0",
      describe: { de: "Farbe des Gastfelds über den Gastpunkten (und der Zahlen auf den Karten der Klapptafel): Blau #2a5bb0, Grün #2e8a44.", en: "Colour of the guest bar above the guest score (and of the numbers on the flip board's cards): blue #2a5bb0, green #2e8a44." } },
  },
  presets: {
    "sports-hall": { label: { de: "Sporthalle", en: "Sports hall" }, values: { width: 2.2, lift: 1.6, home: 102, guest: 97, colour: "#1e2a44" } },
    "scorer-table": { label: { de: "Kampfgericht", en: "Scorer's table" }, values: { width: 0.9, lift: 0.75, home: 12, guest: 15, period: 1, clock: 540, digits: "#ffaa1e" } },
    "school-yard": { label: { de: "Schulhof", en: "School yard" }, values: { style: "flip", width: 1.3, lift: 0.7, home: 21, guest: 18, period: 2, colour: "#1f3a2c", guestColour: "#2e8a44" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 4000, drawCalls: 5 },
  build(p) {
    const t = new Parts();
    // Case and uprights are thin sheet steel around air: an effective density of a hollow box
    const gehaeuse = material("paint", p.colour, 1, 300);
    const heim = material("paint", p.homeColour, 1, 1200), gast = material("paint", p.guestColour, 1, 1200);
    const W = p.width, H = 0.42 * W, y0 = p.lift, ym = y0 + H / 2;
    const flip = p.style === "flip", D = flip ? 0.03 : 0.12, zf = D / 2;
    const stellen = (n: number) => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];

    t.add(gehaeuse, rounded(W, H, D, Math.min(0.012, D / 3), 0, ym, 0));

    // Two uprights behind the board, each on a foot along z
    const xs = W / 2 - Math.min(0.2, W * 0.15), u = 0.05, zu = -zf - u / 2, fuss = flip ? 0 : 0.08, fl = 0.7;
    for (const s of [-1, 1]) {
      const top = y0 + H * 0.75;
      t.add(gehaeuse, new BoxGeometry(u, top - fuss - u, u).translate(s * xs, fuss + u + (top - fuss - u) / 2, zu));
      t.add(gehaeuse, new BoxGeometry(u, u, fl).translate(s * xs, fuss + u / 2, zu + 0.05));
    }

    if (!flip) {
      // Castors under both ends of each foot
      const rollen = material("plastic", "#141414", 1, 1100);
      for (const s of [-1, 1]) for (const e of [-1, 1]) {
        t.add(rollen, new CylinderGeometry(0.04, 0.04, 0.025, 16).rotateZ(Math.PI / 2).translate(s * xs, 0.04, zu + 0.05 + e * (fl / 2 - 0.06)));
      }
      const glow = material("glow", p.digits);
      const z = zf + 0.002;
      // The scores with their team bars above them, the third digit only from 100
      const hs = 0.14 * W, ws = 0.56 * hs, gap = 0.15 * hs, xt = 0.32 * W, ys = ym - 0.05 * W;
      for (const [s, n, farbe] of [[-1, p.home, heim], [1, p.guest, gast]] as const) {
        t.add(farbe, new BoxGeometry(0.27 * W, 0.04 * W, 0.004).translate(s * xt, ym + H / 2 - 0.055 * W, z));
        const [a, b, c] = stellen(n);
        const xa = s * xt - (ws + gap);
        if (a > 0) for (const g of ziffer(a, hs, xa, ys, z)) t.add(glow, g);
        if (a > 0 || b > 0) for (const g of ziffer(b, hs, xa + ws + gap, ys, z)) t.add(glow, g);
        for (const g of ziffer(c, hs, xa + 2 * (ws + gap), ys, z)) t.add(glow, g);
      }
      // The clock: minutes and seconds with a colon, the tens of minutes only from 10:00
      const hc = 0.1 * W, wc = 0.56 * hc, gc = 0.18 * hc, yc = ym + H / 2 - 0.085 * W;
      const min = Math.floor(p.clock / 60), sek = p.clock % 60;
      const zif = [Math.floor(min / 10), min % 10, Math.floor(sek / 10), sek % 10];
      const xc = [-(1.5 * wc + gc + 0.2 * hc), -(0.5 * wc + 0.2 * hc), 0.5 * wc + 0.2 * hc, 1.5 * wc + gc + 0.2 * hc];
      for (let i = 0; i < 4; i++) if (i > 0 || zif[0] > 0) for (const g of ziffer(zif[i], hc, xc[i], yc, z)) t.add(glow, g);
      for (const e of [-1, 1]) t.add(glow, new BoxGeometry(0.13 * hc, 0.13 * hc, 0.004).translate(0, yc + e * 0.2 * hc, z));
      // The period below the clock
      for (const g of ziffer(p.period, 0.08 * W, 0, ym - 0.1 * W, z)) t.add(glow, g);
    } else {
      // White cards hanging from rings on a rod across the board: hundreds (narrow), tens and units for each team,
      // the period card in the middle. Each shown card hangs in front of a stack of the others
      const karte = material("plastic", "#f1efe8", 1, 900);
      const yr = ym + H / 2 - 0.11 * W, rr = 0.008, zr = zf + 0.03;
      t.add(gehaeuse, new CylinderGeometry(rr, rr, W - 0.04, 10).rotateZ(Math.PI / 2).translate(0, yr, zr));
      for (const s of [-1, 1]) t.add(gehaeuse, new BoxGeometry(0.02, 0.02, zr - zf + rr).translate(s * (W / 2 - 0.03), yr, zf + (zr - zf + rr) / 2));
      const ch = 0.22 * W, cw = 0.6 * ch, xt = 0.29 * W, zk = zr + rr + 0.004;
      const kartenpaar = (x: number, w: number, h: number, n: number, farbe: typeof heim, mitte = false) => {
        const yy = yr - rr - 0.006 - h / 2;
        t.add(karte, new BoxGeometry(w, h, 0.016).translate(x, yy, zk - 0.01));
        t.add(karte, new BoxGeometry(w, h, 0.004).translate(x, yy, zk));
        for (const e of [-1, 1]) t.add(gehaeuse, new TorusGeometry(0.012, 0.0025, 6, 12).rotateY(Math.PI / 2).translate(x + e * w * 0.3, yr, zr));
        // A one on the narrow hundreds card is drawn centred on it
        const hd = h * 0.72, dx = mitte ? -(0.56 - 0.14) * hd / 2 : 0;
        if (n >= 0) for (const g of ziffer(n, hd, x + dx, yy, zk + 0.004)) t.add(farbe, g);
      };
      for (const [s, n, farbe] of [[-1, p.home, heim], [1, p.guest, gast]] as const) {
        t.add(farbe, new BoxGeometry(0.34 * W, 0.04 * W, 0.004).translate(s * xt, ym + H / 2 - 0.045 * W, zf + 0.002));
        const [a, b, c] = stellen(n), wn = 0.55 * cw, g = 0.012;
        const x0 = s * xt - (wn + 2 * cw + 2 * g) / 2 + wn / 2;
        kartenpaar(x0, wn, ch, a > 0 ? a : -1, farbe, true);
        kartenpaar(x0 + wn / 2 + g + cw / 2, cw, ch, a > 0 || b > 0 ? b : -1, farbe);
        kartenpaar(x0 + wn / 2 + 2 * g + 1.5 * cw, cw, ch, c, farbe);
      }
      kartenpaar(0, 0.6 * cw, 0.6 * ch, p.period, gehaeuse);
    }
    return t.group();
  },
});
