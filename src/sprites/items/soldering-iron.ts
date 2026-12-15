import { hex, Pixels, ramp, type RGBA } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const STAHL = ramp("#b0b8c2"), GLUT = ramp("#ff8a24"), WEISS = hex("#fff2c0"), KABEL = hex("#6a6a76");
const RAUCH = hex("#f4f6f8"), DUNST = hex("#d0d6de");

export const solderingIron = defineSprite({
  id: "soldering-iron", category: "items",
  title: { de: "Lötkolben", en: "Soldering iron" },
  description: {
    de: "Ein Lötkolben als Pixel-Symbol für Werkstätten, Elektronik und Reparatur: ein schräger Griff oben links, davor ein dünner Stahlschaft mit einer glühenden Spitze unten rechts, aus der ein Rauchfaden aufsteigt, wahlweise mit Kabel und auf einem Ablageständer. Im Lauf \"solder\" glüht die Spitze auf und der Rauch kräuselt sich. 16 × 16 Pixel.",
    en: "A soldering iron as a pixel icon for workshops, electronics and repairs: a slanted handle at the top left, in front of it a thin steel shaft with a glowing tip at the bottom right from which a wisp of smoke rises, optionally with a cable and on a rest. In the \"solder\" loop the tip glows up and the smoke curls. 16 × 16 pixels.",
  },
  params: {
    handle: { type: "integer", min: 3, max: 5, default: 4, label: { de: "Grifflänge", en: "Handle length" },
      describe: { de: "Länge des Griffs in Pixeln entlang der Schräge: 3 ein kleiner Feinlötkolben, 4 üblich, 5 ein langer Griff wie bei großen Lötkolben.", en: "Length of the handle in pixels along the slant: 3 a small fine iron, 4 usual, 5 a long handle as on big irons." } },
    shaft: { type: "integer", min: 1, max: 3, default: 2, label: { de: "Schaftlänge", en: "Shaft length" },
      describe: { de: "Länge des Stahlschafts zwischen Griff und Spitze in Pixeln entlang der Schräge: 1 kurz wie bei großen Lötkolben, 2 üblich, 3 lang wie bei Feinlötkolben; beim längsten Griff wird er eins kürzer, damit alles ins Bild passt.", en: "Length of the steel shaft between handle and tip in pixels along the slant: 1 short as on big irons, 2 usual, 3 long as on fine irons; with the longest handle it gets one shorter so that everything fits." } },
    tip: { type: "choice", options: ["cone", "chisel"], default: "cone", label: { de: "Spitze", en: "Tip" },
      labels: { cone: { de: "Kegel", en: "cone" }, chisel: { de: "Meißel", en: "chisel" } },
      describe: { de: "Form der Spitze: ein spitzer Kegel für feine Lötstellen oder eine breite Meißelspitze für große Lötstellen und Kabel.", en: "Shape of the tip: a pointed cone for fine joints, or a broad chisel tip for big joints and wires." } },
    cable: { type: "boolean", default: true, label: { de: "Kabel", en: "Cable" },
      describe: { de: "An: ein Kabel kommt hinten aus dem Griff und hängt links nach unten. Aus: ein Akku-Lötkolben ohne Kabel.", en: "On: a cable leaves the back of the handle and hangs down on the left. Off: a cordless iron without a cable." } },
    stand: { type: "boolean", default: false, label: { de: "Ablage", en: "Rest" },
      describe: { de: "An: der Kolben liegt auf einem Ablageständer, einem schweren Fuß mit einer Drahtgabel unter dem vorderen Ende des Griffs. Aus: er liegt frei.", en: "On: the iron lies on a rest, a heavy base with a wire fork under the front end of the handle. Off: it lies free." } },
    smoke: { type: "boolean", default: true, label: { de: "Rauch", en: "Smoke" },
      describe: { de: "An: ein Rauchfaden steigt von der Spitze auf, wie wenn Lötzinn mit Flussmittel schmilzt. Aus: nur die Spitze glüht.", en: "On: a wisp of smoke rises from the tip, as when solder with flux melts. Off: only the tip glows." } },
    colour: { type: "color", default: "#c8342c", label: { de: "Griff", en: "Handle" },
      describe: { de: "Farbe des Griffs: #c8342c rot, #2a62b8 blau, #e0b020 gelb, #8a5a32 Holz bei alten Lötkolben.", en: "Colour of the handle: #c8342c red, #2a62b8 blue, #e0b020 yellow, #8a5a32 wood on old irons." } },
  },
  presets: {
    "fine-iron": { label: { de: "Feinlötkolben", en: "Fine iron" }, values: { handle: 3, shaft: 3, colour: "#2a62b8", stand: true } },
    "heavy-iron": { label: { de: "Hammerlötkolben", en: "Heavy iron" }, values: { handle: 5, shaft: 1, tip: "chisel", colour: "#8a5a32" } },
    cordless: { label: { de: "Akku-Lötkolben", en: "Cordless iron" }, values: { cable: false, colour: "#e0b020", smoke: false } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "solder", frames: 4, fps: 6, loop: true }],
  grounded: false,
  build(p) {
    const g = ramp(p.colour);
    // The longest handle with the longest shaft would leave the frame: the shaft then gets one pixel shorter
    // Drawn on the diagonals a = x + y and c = x − y: the iron runs along a from the back of the handle (a = 0) down to
    // the tip; across it c = −2..1 on the handle, −1..1 on the collar, −1..0 on the shaft, the upper side (large c) lit
    const A1 = 2 * p.handle + 2, A2 = A1 + 2, A3 = A2 + 2 * Math.min(p.shaft, 7 - p.handle), A4 = A3 + 3;
    const farbe = (a: number, c: number, gluehen: boolean): RGBA | null => {
      // A narrow cable sleeve at the back, then the handle, two diagonals of it lit, with a deep finger ring at its front
      if (a >= 0 && a < 2) return c >= -1 && c <= 0 ? (c === 0 ? KABEL : g.deep) : null;
      if (a >= 2 && a < A1) {
        if (c < -2 || c > 1) return null;
        if (a >= A1 - 2) return c >= 0 ? g.dark : g.deep;
        return c === 1 ? g.light : c === 0 ? g.base : c === -1 ? g.dark : g.deep;
      }
      if (a >= A1 && a < A2 && c >= -1 && c <= 1) return c === 1 ? STAHL.light : c === 0 ? STAHL.base : STAHL.deep;
      if (a >= A2 && a < A3 && c >= -1 && c <= 0) return c === 0 ? STAHL.light : STAHL.dark;
      if (a >= A3 && a < A4) {
        const breit = p.tip === "chisel" ? [-1, 0] : a === A4 - 1 ? [0, 0] : [-1, 0];
        if (c < breit[0] || c > breit[1]) return null;
        if (a === A4 - 1) return gluehen ? WEISS : GLUT.light;
        return a === A3 ? STAHL.deep : c === 0 ? GLUT.base : GLUT.dark;
      }
      return null;
    };
    const bild = (f: number, solder: boolean) => {
      const punkte = new Map<string, [number, number, RGBA]>();
      const setze = (x: number, y: number, k: RGBA) => punkte.set(`${x},${y}`, [x, y, k]);
      // The rest, drawn first so the iron lies over it: a wire fork on a post under the front of the handle, on a heavy base
      // two rows below the tip
      if (p.stand) {
        const mx = Math.round(A1 / 2) - 1, by = Math.floor((A4 - 1) / 2) + 2;
        setze(mx - 1, mx + 1, STAHL.dark); setze(mx + 1, mx + 1, STAHL.dark);
        for (let y = mx + 2; y < by; y++) setze(mx, y, STAHL.dark);
        for (let x = mx - 3; x <= mx + 2; x++) { setze(x, by, x === mx - 3 ? KABEL : STAHL.base); setze(x, by + 1, KABEL); }
      }
      for (let a = -4; a <= A4 + 4; a++) for (let c = -6; c <= 6; c++) {
        if ((a + c) & 1) continue;
        const k = farbe(a, c, solder && f % 2 === 1);
        if (k) setze((a + c) / 2, (a - c) / 2, k);
      }
      // The cable: out of the back of the handle to the left, then hanging down in a loose curve
      if (p.cable) {
        for (const [x, y] of [[-1, 1], [-1, 2], [-1, 3], [-1, 4], [0, 5], [1, 6], [2, 6]]) setze(x, y, KABEL);
      }
      // The smoke: a thin wisp rising from above the tip, swaying left and right, one pixel wider where it curls
      if (p.smoke) {
        const tx = (A4 - 1) / 2, ty = (A4 - 1) / 2;
        const schwanken = [0, 0, 1, 1];
        for (let k = 0; k < 4; k++) {
          const v = schwanken[(k + (solder ? f : 0)) % schwanken.length];
          const y = Math.floor(ty) - 3 - k, x = Math.floor(tx) + 1 + v;
          setze(x, y, k < 2 ? DUNST : RAUCH);
          if (k === 2) setze(x - 1, y, RAUCH);
        }
      }
      return [...punkte.values()];
    };
    // Centre the drawing with every frame of the smoke once, and reuse the offset for every frame
    const alle = [bild(0, false), ...[0, 1, 2, 3].map((f) => bild(f, true))].flat();
    const xs = alle.map((q) => q[0]), ys = alle.map((q) => q[1]);
    const dx = Math.floor((15 - Math.min(...xs) - Math.max(...xs)) / 2), dy = Math.floor((15 - Math.min(...ys) - Math.max(...ys)) / 2);
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      for (const [x, y, k] of bild(f, animation === "solder")) b.set(x + dx, y + dy, k);
      return b;
    };
  },
});
