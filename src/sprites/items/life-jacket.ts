import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const lifeJacket = defineSprite({
  id: "life-jacket", category: "items",
  title: { de: "Schwimmweste", en: "Life jacket" },
  description: {
    de: "Eine Schwimmweste als Pixel-Symbol für Inventare, Boote, Paddelvereine und Strände: zwei gepolsterte Vorderteile mit Reißverschluss, Schultergurte, Armlöcher und ein bis drei Gurte mit Schnalle, auf Wunsch mit einem Kragen hinter dem Hals und Leuchtstreifen auf den Schultern. 16 × 16 Pixel.",
    en: "A life jacket as a pixel icon for inventories, boats, paddling clubs and beaches: two padded front panels with a zip, shoulder straps, armholes and one to three straps with a buckle, with a collar behind the neck and reflective strips on the shoulders if you like. 16 × 16 pixels.",
  },
  params: {
    chest: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Breite", en: "Width" },
      describe: { de: "Breite jedes Vorderteils in Pixeln, die Weste ist gut doppelt so breit: 4 eine schmale Kinderweste, 5 üblich, 6 füllt das Bild.", en: "Width of each front panel in pixels; the jacket is a little over twice as wide: 4 a slim child's jacket, 5 usual, 6 fills the picture." } },
    length: { type: "integer", min: 9, max: 12, default: 11, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der Weste von der Schulter bis zum Saum in Pixeln: 9 eine kurze Paddelweste, 11 üblich, 12 eine lange Rettungsweste.", en: "Length of the jacket from the shoulder to the hem in pixels: 9 a short paddling vest, 11 usual, 12 a long life jacket." } },
    neck: { type: "choice", options: ["round", "v"], default: "round", label: { de: "Ausschnitt", en: "Neck" },
      labels: { round: { de: "rund", en: "round" }, v: { de: "V-Ausschnitt", en: "V-neck" } },
      describe: { de: "Form des Halsausschnitts: rund und kurz, oder ein V, das bis zur Mitte der Brust reicht.", en: "Shape of the neck opening: round and short, or a V that reaches down to the middle of the chest." } },
    straps: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Gurte", en: "Straps" },
      describe: { de: "Wie viele Gurte mit Schnalle quer über den Bauch laufen: 1 eine leichte Paddelweste, 2 üblich, 3 eine Rettungsweste für Boote. Eine kurze Weste (Länge 9) hat Platz für höchstens 2.", en: "How many straps with a buckle run across the front: 1 a light paddling vest, 2 usual, 3 a life jacket for boats. A short jacket (length 9) has room for 2 at most." } },
    collar: { type: "boolean", default: false, label: { de: "Kragen", en: "Collar" },
      describe: { de: "An: ein dickes Kissen hinter dem Hals, das den Kopf über Wasser hält, wie bei einer Rettungsweste. Aus: eine Weste ohne Kragen zum Paddeln.", en: "On: a thick pad behind the neck that keeps the head above water, as on a life jacket. Off: a vest without a collar for paddling." } },
    tape: { type: "boolean", default: true, label: { de: "Leuchtstreifen", en: "Reflective strips" },
      describe: { de: "An: helle Leuchtstreifen auf beiden Schultergurten. Aus: Schultern in der Westenfarbe.", en: "On: light reflective strips on both shoulder straps. Off: shoulders in the jacket colour." } },
    colour: { type: "color", default: "#f07a1e", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe der Weste: #f07a1e orange, #e8d030 gelb, #d83a2e rot, #2a6ab0 blau.", en: "Colour of the jacket: #f07a1e orange, #e8d030 yellow, #d83a2e red, #2a6ab0 blue." } },
    strapColour: { type: "color", default: "#2a2c34", label: { de: "Gurtfarbe", en: "Strap colour" },
      describe: { de: "Farbe der Gurte: #2a2c34 fast schwarz, #3a4a6a dunkelblau, #4a5a3a oliv.", en: "Colour of the straps: #2a2c34 nearly black, #3a4a6a dark blue, #4a5a3a olive." } },
  },
  presets: {
    "boat-jacket": { label: { de: "Rettungsweste", en: "Boat life jacket" }, values: { collar: true, straps: 3, length: 12, chest: 6 } },
    "paddling-vest": { label: { de: "Paddelweste", en: "Paddling vest" }, values: { neck: "v", straps: 1, length: 9, colour: "#d83a2e", tape: false } },
    "child-vest": { label: { de: "Kinderweste", en: "Child's vest" }, values: { chest: 4, length: 10, colour: "#e8d030", strapColour: "#3a4a6a" } },
    "kayak-vest": { label: { de: "Kajakweste", en: "Kayak vest" }, values: { neck: "v", colour: "#2a6ab0", strapColour: "#3a4a6a" } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }],
  grounded: false,
  build(p) {
    const weste = ramp(p.colour), gurt = ramp(p.strapColour), metall = ramp("#b8bcc4"), streifen = ramp("#e8ecf0");
    const P = p.chest, L = p.length, kragen = p.collar ? 2 : 0;
    // The shoulder strap is two pixels wide, S from the zip; the side reaches its full width below the armhole
    const S = Math.max(2, P - 3), arm = L >= 11 ? 5 : 4, vEnde = Math.round(L * 0.5);
    const naehte = Math.ceil(P / 2), top = Math.floor((H - L - kragen) / 2) + kragen;
    // Innermost filled column of a half at body row j (0 is the zip): the neck opening above it
    const hals = (j: number) => {
      if (j < 2) return S;
      if (p.neck === "v") return j >= vEnde ? 0 : Math.round(S * (1 - (j - 1) / (vEnde - 1)));
      return j === 2 ? Math.max(0, S - 1) : j === 3 ? Math.max(0, S - 3) : 0;
    };
    // Outermost filled column: the shoulder strap, the armhole cut in below it, then the full side
    const aussen = (j: number) => j < arm - 2 ? S + 1 : j < arm ? Math.min(P - 1, S + 2 + j - (arm - 2)) : j === L - 1 ? P - 1 : P;
    // Straps: spread over the belly below the armholes, never on the hem, at least one row apart (a short vest has room for two)
    const reihen = L - 1 - arm, n = Math.min(p.straps, Math.ceil(reihen / 2));
    const gurte = Array.from({ length: n }, (_, k) => arm + (n === 1 ? Math.floor((reihen - 1) / 2) : Math.round((k * (reihen - 1)) / (n - 1))));
    return () => {
      const b = new Pixels(W, H);
      const setze = (i: number, y: number, links: Ramp[keyof Ramp], rechts: Ramp[keyof Ramp]) => {
        b.set(7 - i, y, links); b.set(8 + i, y, rechts);
      };
      // The collar behind the neck: a rounded pad rising above the shoulders, its inside seen in the neck opening
      if (kragen) for (let j = -2; j < 4; j++) {
        const bis = j === -2 ? S - 1 : S;
        for (let i = 0; i <= bis && i < (j < 0 ? S + 1 : hals(j)); i++) {
          const t = j < 0 ? (j === -2 || i === bis ? "light" : "base") : j < 1 ? "dark" : "deep";
          setze(i, top + j, weste[t], j < 0 && i === bis ? weste.dark : weste[t === "light" ? "base" : t]);
        }
      }
      for (let j = 0; j < L; j++) {
        const y = top + j, a = aussen(j), g = gurte.includes(j);
        for (let i = hals(j); i <= a; i++) {
          if (i === 0) {
            // The zip: a dark seam down the middle, a metal pull below the neck
            const zug = j === Math.max(2, hals(j - 1) === 0 ? 2 : j) && hals(j - 1) > 0;
            setze(0, y, zug ? metall.light : weste.deep, weste.deep);
            continue;
          }
          const oben = j === 0 || i < hals(j - 1) || i > aussen(j - 1), unten = j === L - 1;
          if (g) { setze(i, y, gurt.base, i === a ? gurt.deep : gurt.dark); continue; }
          const band = p.tape && j < 2 && i === S;
          // Light from the upper left: the left side and top edges light, the right side dark; a seam between the foam blocks
          const naht = i === naehte && j >= arm;
          setze(i, y, band ? streifen.light : unten || naht ? weste.dark : i === a || oben ? weste.light : weste.base,
            band ? streifen.base : unten ? weste.deep : i === a || naht ? weste.dark : weste.base);
        }
        // The buckle over the zip: a metal clip two pixels each side
        if (g) { setze(0, y, metall.light, metall.base); setze(1, y, metall.base, metall.dark); }
      }
      return b;
    };
  },
});
