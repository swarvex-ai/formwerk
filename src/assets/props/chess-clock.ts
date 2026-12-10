import { BoxGeometry, BufferGeometry, CylinderGeometry, Shape, ShapeGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

/** A wedge from the floor to height h: x half width w, back at z0, front at z1 at the bottom and z2 at the top */
const keil = (w: number, h: number, z0: number, z1: number, z2: number): BufferGeometry => {
  const g = new BoxGeometry(1, 1, 1), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const oben = pos.getY(i) > 0, front = pos.getZ(i) > 0;
    pos.setXYZ(i, pos.getX(i) * 2 * w, oben ? h : 0, front ? (oben ? z2 : z1) : z0);
  }
  g.computeVertexNormals();
  return g;
};

// The seven segments of a digit (a to g) as [x, y, upright] in parts of the digit's width and height
const SEGMENT: [number, number, boolean][] = [[0, 0.5, false], [0.5, 0.25, true], [0.5, -0.25, true], [0, -0.5, false], [-0.5, -0.25, true], [-0.5, 0.25, true], [0, 0, false]];
const ZIFFER = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];

export const chessClock = defineAsset({
  id: "chess-clock", category: "props",
  title: { de: "Schachuhr", en: "Chess clock" },
  description: {
    de: "Eine Schachuhr für Turnier, Verein und Blitzpartie: ein Gehäuse mit schräger Vorderseite und zwei Uhren, eine für jede Seite, oben zwei Knöpfe auf einer Wippe. Wer gezogen hat, drückt seinen Knopf, dann läuft die Uhr der anderen Seite. Mechanisch aus Holz mit Zifferblättern und roten Fallblättchen, oder digital aus Kunststoff mit einer Anzeige. Die Wippe kippt als bewegliches Teil „press“.",
    en: "A chess clock for a tournament, a club or a blitz game: a case with a sloping front and two clocks, one for each side, and two buttons on a rocker on top. Whoever has moved presses their button, and the other side's clock runs. Mechanical in wood with dials and red flags, or digital in plastic with a display. The rocker tilts as the movable part \"press\".",
  },
  params: {
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["analog", "digital"], default: "analog",
      labels: { analog: { de: "Mechanisch", en: "Mechanical" }, digital: { de: "Digital", en: "Digital" } },
      describe: { de: "Mechanisch: ein Holzgehäuse mit zwei Zifferblättern, Zeigern und einem roten Fallblättchen auf jeder Uhr, oben zwei Druckknöpfe. Digital: ein flaches Kunststoffgehäuse mit einer Anzeige der Minuten und Sekunden und einer breiten Wippe.", en: "Mechanical: a wooden case with two dials, hands and a red flag on each clock, with two push buttons on top. Digital: a flat plastic case with a display of minutes and seconds and a wide rocker." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.14, max: 0.26, step: 0.01, default: 0.19, unit: "m",
      describe: { de: "Breite von links nach rechts: 0,14 m eine kleine Reiseuhr, 0,19 m üblich, 0,26 m eine große Vereinsuhr. Die Zifferblätter wachsen mit.", en: "Width from left to right: 0.14 m a small travel clock, 0.19 m usual, 0.26 m a large club clock. The dials grow with it." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.05, max: 0.14, step: 0.005, default: 0.11, unit: "m",
      describe: { de: "Höhe des Gehäuses ohne die Knöpfe: 0,05 m flach wie eine digitale Uhr, 0,11 m üblich für eine mechanische, 0,14 m hoch.", en: "Height of the case without the buttons: 0.05 m flat like a digital clock, 0.11 m usual for a mechanical one, 0.14 m tall." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.05, max: 0.12, step: 0.005, default: 0.08, unit: "m",
      describe: { de: "Tiefe unten von vorn nach hinten: 0,05 m schmal, 0,08 m üblich, 0,12 m ein breiter, standfester Fuß.", en: "Depth at the bottom from front to back: 0.05 m slim, 0.08 m usual, 0.12 m a wide, steady base." } },
    lean: { type: "number", label: { de: "Neigung", en: "Lean" }, min: 0, max: 30, step: 1, default: 12, unit: "°",
      describe: { de: "Wie weit die Vorderseite nach hinten geneigt ist: 0° senkrecht, 12° üblich, 30° flach zum Ablesen im Sitzen. Bei einem hohen, schmalen Gehäuse kippt sie weniger, damit oben Platz für die Knöpfe bleibt.", en: "How far the front leans back: 0° upright, 12° usual, 30° flat for reading while seated. On a tall, slim case it leans less, so the top keeps room for the buttons." } },
    leftMinutes: { type: "number", label: { de: "Minuten links", en: "Minutes left side" }, min: 0, max: 60, step: 0.5, default: 7,
      describe: { de: "Restzeit der linken Uhr in Minuten: 60 eine volle Stunde, 7 mitten in einer Partie, 0 abgelaufen. Mechanisch stehen die Zeiger dann zwischen fünf und sechs Uhr, um sechs fällt das Blättchen; in den letzten drei Minuten hebt der Minutenzeiger das rote Blättchen.", en: "Time left on the left clock in minutes: 60 a full hour, 7 in the middle of a game, 0 run out. On a mechanical clock the hands then stand between five and six o'clock, and the flag falls at six; in the last three minutes the minute hand lifts the red flag." } },
    rightMinutes: { type: "number", label: { de: "Minuten rechts", en: "Minutes right side" }, min: 0, max: 60, step: 0.5, default: 2,
      describe: { de: "Restzeit der rechten Uhr in Minuten, wie links: 2 kurz vor dem Ablaufen, mit gehobenem Blättchen.", en: "Time left on the right clock in minutes, as on the left: 2 just before it runs out, with the flag lifted." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Case colour" }, default: "#6b4226",
      describe: { de: "Farbe des Gehäuses: Nussbaum #6b4226, helle Buche #b48a5a, schwarzer Kunststoff #222326 bei einer digitalen Uhr.", en: "Colour of the case: walnut #6b4226, light beech #b48a5a, black plastic #222326 on a digital clock." } },
    faceColour: { type: "color", label: { de: "Zifferblattfarbe", en: "Dial colour" }, default: "#f1ebdc",
      describe: { de: "Farbe der Zifferblätter oder des Anzeigefelds: Elfenbein #f1ebdc, Weiß #f8f8f4, Graugrün #a9b59a wie eine Flüssigkristallanzeige.", en: "Colour of the dials or of the display: ivory #f1ebdc, white #f8f8f4, grey green #a9b59a like a liquid crystal display." } },
    buttonColour: { type: "color", label: { de: "Knopffarbe", en: "Button colour" }, default: "#b8923e",
      describe: { de: "Farbe der Knöpfe oder der Wippe: Messing #b8923e, Chrom #c4c8cc, Rot #b8322a oder Schwarz #2a2b2e.", en: "Colour of the buttons or the rocker: brass #b8923e, chrome #c4c8cc, red #b8322a or black #2a2b2e." } },
  },
  presets: {
    tournament: { label: { de: "Turnier digital", en: "Digital tournament" }, values: { style: "digital", width: 0.18, height: 0.055, depth: 0.1, lean: 25, leftMinutes: 54.5, rightMinutes: 52, colour: "#222326", faceColour: "#a9b59a", buttonColour: "#2a2b2e" } },
    blitz: { label: { de: "Blitzpartie", en: "Blitz" }, values: { leftMinutes: 1.5, rightMinutes: 0.5, colour: "#b48a5a", buttonColour: "#b8322a" } },
    "club-classic": { label: { de: "Vereinsuhr", en: "Club classic" }, values: { width: 0.24, height: 0.13, depth: 0.09, lean: 0, leftMinutes: 45, rightMinutes: 30, colour: "#3e2418", buttonColour: "#c4c8cc" } },
  },
  rig: { press: { label: { de: "Wippe", en: "Rocker" }, type: "rotate", axis: [0, 0, 1], min: -7, max: 7 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p) {
    const digital = p.style === "digital";
    // Mostly hollow: about 0.7 kg for a wooden clock of the usual size, 0.35 kg for a digital one
    const gehaeuse = digital ? material("plastic", p.colour, 1, 280) : material("wood", p.colour, 2, 480);
    const blatt = material("paint", p.faceColour), dunkel = material("paint", "#1c1d20"), rot = material("paint", "#c42a22");
    const knopf = digital ? material("plastic", p.buttonColour) : material("metal", p.buttonColour);
    const t = new Parts();
    const W = p.width, H = p.height, D = p.depth;
    // The front leans back, but the top stays at least 4 cm deep for the buttons
    const a = Math.min((p.lean * Math.PI) / 180, Math.atan(Math.max(0, D - 0.04) / H));
    const zTop = D / 2 - H * Math.tan(a), zMid = (zTop - D / 2) / 2;
    t.add(gehaeuse, keil(W / 2, H, -D / 2, D / 2, zTop));

    // A point on the front at height y, lifted d off its face; parts built facing +z turn with rotateX(-a) to face it
    const vorn = (g: BufferGeometry, x: number, y: number, d: number) =>
      g.rotateX(-a).translate(x, y + d * Math.sin(a), D / 2 - y * Math.tan(a) + d * Math.cos(a));
    const lang = H / Math.cos(a);

    if (!digital) {
      // Two dials side by side, each with a bezel, twelve marks, two hands and a red flag at twelve
      const R = Math.min(W / 4 - 0.01, lang / 2 - 0.012), yc = H / 2;
      for (const [s, min] of [[-1, p.leftMinutes], [1, p.rightMinutes]] as const) {
        const x = (s * W) / 4;
        t.add(blatt, vorn(new CylinderGeometry(R, R, 0.003, 32).rotateX(Math.PI / 2), x, yc, 0.0015));
        t.add(dunkel, vorn(new TorusGeometry(R, 0.0025, 6, 32), x, yc, 0.003));
        for (let i = 0; i < 12; i++) {
          const len = i % 3 ? 0.12 * R : 0.2 * R;
          t.add(dunkel, vorn(new BoxGeometry(0.06 * R, len, 0.001).translate(0, R * 0.86 - len / 2, 0).rotateZ((-i * Math.PI) / 6), x, yc, 0.0035));
        }
        // The hands show six o'clock minus the time left: 7 minutes left is 5:53
        const zeit = 6 - min / 60;
        t.add(dunkel, vorn(new BoxGeometry(0.07 * R, 0.55 * R, 0.0012).translate(0, 0.22 * R, 0).rotateZ((-(zeit % 12) / 12) * 2 * Math.PI), x, yc, 0.0042));
        t.add(dunkel, vorn(new BoxGeometry(0.045 * R, 0.85 * R, 0.0012).translate(0, 0.36 * R, 0).rotateZ(-(zeit % 1) * 2 * Math.PI), x, yc, 0.0055));
        t.add(dunkel, vorn(new CylinderGeometry(0.06 * R, 0.06 * R, 0.004, 10).rotateX(Math.PI / 2), x, yc, 0.005));
        // The flag hangs from a pin right of twelve; the minute hand lifts it in the last three minutes, at 0 it falls
        const hub = min > 0 && min < 3 ? ((3 - min) / 3) * 75 : 0;
        const fahne = new Shape();
        fahne.moveTo(-0.025 * R, 0); fahne.lineTo(0.025 * R, 0); fahne.lineTo(0.06 * R, -0.3 * R); fahne.lineTo(-0.06 * R, -0.3 * R); fahne.lineTo(-0.025 * R, 0);
        t.add(rot, vorn(new ShapeGeometry(fahne).rotateZ((hub * Math.PI) / 180).translate(0.14 * R, 0.74 * R, 0), x, yc, 0.0036));
        t.add(dunkel, vorn(new CylinderGeometry(0.03 * R, 0.03 * R, 0.003, 8).rotateX(Math.PI / 2).translate(0.14 * R, 0.74 * R, 0), x, yc, 0.004));
      }
    } else {
      // One display across the front with the minutes and seconds of both sides as seven-segment digits
      const dh = Math.min(lang * 0.62, 0.04), dw = W - 0.03, yc = H / 2;
      t.add(blatt, vorn(new BoxGeometry(dw, dh, 0.002), 0, yc, 0.001));
      // Five places per side (minutes, colon, seconds) fit into half the display, with a line between the sides
      const zh = dh * 0.5, zw = Math.min(zh * 0.55, (dw / 2 - 0.016) / 6.8), st = Math.min(zh, zw * 1.8) * 0.12;
      t.add(dunkel, vorn(new BoxGeometry(st, dh * 0.8, 0.001), 0, yc, 0.0025));
      for (const [s, min] of [[-1, p.leftMinutes], [1, p.rightMinutes]] as const) {
        const m = Math.floor(min), sec = Math.round((min - m) * 60);
        const ziffern = [Math.floor(m / 10) % 10, m % 10, -1, Math.floor(sec / 10), sec % 10];
        ziffern.forEach((n, i) => {
          const x = (s * dw) / 4 + (i - 2) * zw * 1.45;
          if (n < 0) { for (const k of [-1, 1]) t.add(dunkel, vorn(new BoxGeometry(st, st, 0.001).translate(x, k * zh * 0.22, 0), 0, yc, 0.0025)); return; }
          for (const c of ZIFFER[n]) {
            const [sx, sy, hoch] = SEGMENT[c.charCodeAt(0) - 97];
            t.add(dunkel, vorn(new BoxGeometry(hoch ? st : zw - st, hoch ? zh / 2 - st : st, 0.001).translate(x + sx * zw, sy * zh, 0), 0, yc, 0.0025));
          }
        });
      }
    }

    // The rocker turns about a pivot inside the case; positive lowers the left button (the left
    // player has moved) and the right clock runs
    const yp = H - 0.012;
    const r = t.moving("press", 0, yp, zMid);
    if (!digital) {
      // Two push buttons through the top: a stem and a domed cap each
      const bx = W / 4, rk = Math.min(0.011, W * 0.06);
      for (const s of [-1, 1]) {
        r.add(knopf, new CylinderGeometry(0.004, 0.004, 0.026, 10).translate(s * bx, H + 0.001, zMid));
        r.add(knopf, turned([[0, 0], [rk, 0], [rk, 0.004], [rk * 0.8, 0.008], [0, 0.01]], 16, s * bx, H + 0.012, zMid));
      }
    } else {
      // A wide flat lever lying on a ridge, with a raised grip at each end
      const L = W / 2 - 0.012, ty = H + 0.006 + L * Math.sin((7 * Math.PI) / 180);
      r.add(knopf, new BoxGeometry(0.012, ty - yp, 0.024).translate(0, (yp + ty) / 2, zMid));
      r.add(knopf, rounded(2 * L, 0.006, 0.032, 0.002, 0, ty, zMid));
      for (const s of [-1, 1]) r.add(knopf, rounded(0.028, 0.006, 0.03, 0.002, s * (L - 0.016), ty + 0.005, zMid));
    }
    return t.group();
  },
});
