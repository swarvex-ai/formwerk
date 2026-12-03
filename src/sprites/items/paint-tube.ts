import { CLEAR, hex, Pixels, ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;
const BLECH = ramp("#c4cad4"), GLANZ = hex("#ffffff");

export const paintTube = defineSprite({
  id: "paint-tube", category: "items",
  title: { de: "Farbtube", en: "Paint tube" },
  description: {
    de: "Eine Tube Farbe als Pixel-Symbol für Inventar, Malerei, Werkstätten und Zeichen-Apps: eine liegende Blechtube mit gefalztem Ende, mit Farbband, ganz bedruckt oder blank, die Kappe zu oder offen mit einem Strang Farbe, der aus der Tülle quillt, auf Wunsch vom Ende her ausgedrückt. Im Lauf \"squeeze\" drückt ein Daumen auf die Tube und die Farbe kommt heraus. 16 × 16 Pixel.",
    en: "A tube of paint as a pixel icon for inventories, painting, workshops and drawing apps: a tin tube lying on its side with a crimped end, with a colour band, printed all over or bare, the cap on or open with a ribbon of paint welling out of the nozzle, squeezed from the end if you like. In the \"squeeze\" loop a thumb presses the tube and the paint comes out. 16 × 16 pixels.",
  },
  params: {
    length: { type: "integer", min: 9, max: 12, default: 11, label: { de: "Länge", en: "Length" },
      describe: { de: "Länge der geschlossenen Tube mit Kappe in Pixeln: 9 eine kleine Probetube, 11 üblich, 12 eine große Tube Weiß.", en: "Length of the closed tube with its cap in pixels: 9 a small sample tube, 11 usual, 12 a big tube of white." } },
    girth: { type: "integer", min: 4, max: 6, default: 5, label: { de: "Dicke", en: "Girth" },
      describe: { de: "Höhe des Tubenkörpers in Pixeln: 4 eine schlanke Aquarelltube, 5 üblich, 6 eine dicke Tube Acryl.", en: "Height of the tube's body in pixels: 4 a slim watercolour tube, 5 usual, 6 a fat tube of acrylic." } },
    squeeze: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Ausgedrückt", en: "Squeezed" },
      describe: { de: "Wie weit die Tube vom gefalzten Ende her flach gedrückt ist: 0 neu und prall, 0,3 angebraucht, ab 0,75 fast leer und am Ende aufgerollt.", en: "How far the tube is pressed flat from its crimped end: 0 new and full, 0.3 in use, from 0.75 nearly empty and rolled up at the end." } },
    print: { type: "choice", options: ["band", "full", "tin"], default: "band", label: { de: "Aufdruck", en: "Print" },
      labels: { band: { de: "Farbband", en: "colour band" }, full: { de: "ganz bedruckt", en: "printed all over" }, tin: { de: "blankes Blech", en: "bare tin" } },
      describe: { de: "Wie die Tube ihre Farbe zeigt: ein breites Farbband zur Kappe hin wie bei Künstlerfarben, ganz in der Farbe bedruckt wie bei Schulfarben, oder blankes Blech mit nur einem Farbpunkt.", en: "How the tube shows its colour: a wide band of the colour towards the cap like artists' paint, printed all over in the colour like school paint, or bare tin with only a dot of colour." } },
    open: { type: "boolean", default: true, label: { de: "Offen", en: "Open" },
      describe: { de: "An: die Kappe ist ab und ein Strang Farbe quillt aus der Tülle. Aus: die Kappe ist zugeschraubt.", en: "On: the cap is off and a ribbon of paint wells out of the nozzle. Off: the cap is screwed on." } },
    amount: { type: "integer", min: 0, max: 4, default: 3, label: { de: "Farbstrang", en: "Paint ribbon" },
      describe: { de: "Wie lang der Strang Farbe aus der offenen Tube ist: 0 nichts, 2 ein kurzer Tupfer, 3 üblich, 4 ein langer Strang, der sich unten als Klecks hinlegt.", en: "How long the ribbon of paint out of the open tube is: 0 none, 2 a short dab, 3 usual, 4 a long ribbon that settles into a blob below." } },
    colour: { type: "color", default: "#2f6fc0", label: { de: "Farbe", en: "Colour" },
      describe: { de: "Farbe in der Tube: #2f6fc0 Ultramarinblau, #c8302c Zinnoberrot, #f0c020 Kadmiumgelb, #f4f2ec Titanweiß, #a0522d gebrannte Siena.", en: "Colour in the tube: #2f6fc0 ultramarine blue, #c8302c vermilion, #f0c020 cadmium yellow, #f4f2ec titanium white, #a0522d burnt sienna." } },
    cap: { type: "color", default: "#2c2c32", label: { de: "Kappenfarbe", en: "Cap colour" },
      describe: { de: "Farbe der Schraubkappe: #2c2c32 schwarz, #f0eee8 weiß, #c8302c rot.", en: "Colour of the screw cap: #2c2c32 black, #f0eee8 white, #c8302c red." } },
  },
  presets: {
    artist: { label: { de: "Künstlerfarbe", en: "Artist's paint" }, values: { print: "band", colour: "#2f6fc0" } },
    school: { label: { de: "Schulfarbe", en: "School paint" }, values: { print: "full", colour: "#f0c020", length: 9, girth: 4, squeeze: 0.5, amount: 2 } },
    new: { label: { de: "Neue Tube", en: "New tube" }, values: { open: false, squeeze: 0, colour: "#c8302c" } },
    "last-bit": { label: { de: "Letzter Rest", en: "Last bit" }, values: { print: "tin", colour: "#a0522d", squeeze: 0.9, length: 12, girth: 6, amount: 1 } },
  },
  frame: { w: W, h: H },
  directions: ["down"],
  animations: [{ name: "idle", frames: 1, fps: 1, loop: true }, { name: "squeeze", frames: 4, fps: 5, loop: true }],
  grounded: false,
  build(p) {
    const farbe = ramp(p.colour), kappe = ramp(p.cap);
    const L = p.length, G = p.girth;
    // offen: ohne Kappe eine Spalte kürzer, rechts drei Spalten für den Farbstrang, eine Zeile höher für den Klecks
    const x0 = Math.floor((W - L - (p.open ? 2 : 0)) / 2), oben = 8 - Math.floor(G / 2) - (p.open ? 1 : 0);
    const unten = oben + G - 1, mitte = oben + Math.floor(G / 2);
    // Spalten von links: Falz 2, Körper, Schulter 1, Tülle 1; die Kappe sitzt 2 Spalten breit über der Tülle
    const falz = x0, koerper = x0 + 2, schulter = x0 + L - 3, tuelle = schulter + 1;
    const n = schulter - koerper;
    // flach gedrückte Spalten vom Falz her; ab 0,75 ist das Ende aufgerollt
    const flach = Math.round(p.squeeze * (n - 1));
    const gerollt = p.squeeze >= 0.75;
    return (animation, _d, f) => {
      const b = new Pixels(W, H);
      const druck = animation === "squeeze" && (f === 1 || f === 2);
      // Körper: oben hell, unten dunkel; das Farbband vom ersten Drittel bis zur Schulter; flache Spalten nur 2 Zeilen um die Mitte mit einer Knickfalte, dazwischen ein Übergang
      for (let i = 0; i < n; i++) {
        const x = koerper + i;
        const platt = i < flach, uebergang = i === flach && flach > 0;
        const o = platt ? mitte - 1 : uebergang ? oben + 1 : oben, u = platt ? mitte : uebergang ? unten - 1 : unten;
        const band = p.print === "full" || (p.print === "band" && i >= Math.floor(n / 3) && !platt);
        const r = band ? farbe : BLECH;
        for (let y = o; y <= u; y++) b.set(x, y, y === o ? r.light : y === u ? r.dark : r.base);
        if (platt) b.set(x, mitte, r.dark);
      }
      // Daumendruck im Lauf: eine Delle oben in der Mitte des vollen Teils
      if (druck) {
        const dx = koerper + flach + Math.max(1, Math.floor((n - flach) / 2)) - 1;
        b.set(dx, oben, CLEAR); b.set(dx + 1, oben, CLEAR);
        b.set(dx, oben + 1, BLECH.dark); b.set(dx + 1, oben + 1, BLECH.dark);
      }
      // blankes Blech: ein Farbpunkt vorn auf dem Körper
      if (p.print === "tin") b.rect(schulter - 2, mitte - 1, 2, 2, farbe.base);
      // Glanz oben links am vollen Teil
      if (flach < n - 2) b.set(koerper + flach + 1, oben + 1, GLANZ);
      // Falz: eine Zeile über und unter dem Körper, mit Rillen; aufgerollt ein Wulst mit dunkler Windung
      if (gerollt) {
        b.rect(falz, mitte - 2, 2, 4, BLECH.base);
        b.set(falz, mitte - 2, BLECH.light);
        b.set(falz, mitte - 1, BLECH.dark); b.set(falz + 1, mitte, BLECH.dark);
      } else {
        const fo = flach > 0 ? mitte - 2 : oben - 1, fu = flach > 0 ? mitte + 1 : unten + 1;
        b.rect(falz, fo, 2, fu - fo + 1, BLECH.light);
        for (let y = fo; y <= fu; y += 2) b.set(falz + 1, y, BLECH.dark);
      }
      // Schulter: oben und unten eine Zeile schmaler
      for (let y = oben + 1; y <= unten - 1; y++) b.set(schulter, y, y === oben + 1 ? BLECH.light : y === unten - 1 ? BLECH.dark : BLECH.base);
      // Tülle: zwei Zeilen um die Mitte
      b.set(tuelle, mitte - 1, BLECH.base); b.set(tuelle, mitte, BLECH.dark);
      if (!p.open) {
        // Kappe zu: zwei Spalten über der Tülle, oben hell, mit einer Rille
        const kh = Math.max(3, G - 1), ko = mitte - Math.floor(kh / 2);
        for (let k = 0; k < kh; k++) {
          b.set(tuelle, ko + k, k === 0 ? kappe.light : kappe.base);
          b.set(tuelle + 1, ko + k, k === 0 ? kappe.base : kappe.dark);
        }
        b.set(tuelle, ko + Math.floor(kh / 2), kappe.dark);
      } else {
        // Farbstrang aus der Tülle, 2 Zeilen dick: erst waagrecht heraus, dann hängt er nach unten und legt sich als Klecks;
        // im Lauf "squeeze" wächst er Bild für Bild bis zu seiner Länge
        const lang = animation === "squeeze" ? Math.min(p.amount, f + 1) : p.amount;
        const weg: [number, number][] = [[tuelle + 1, mitte - 1], [tuelle + 2, mitte - 1], [tuelle + 3, mitte], [tuelle + 3, mitte + 2]];
        for (let i = 0; i < lang; i++) {
          const [x, y] = weg[i];
          b.set(x, y, farbe.light);
          b.set(x, y + 1, i === 3 ? farbe.dark : farbe.base);
        }
        if (lang === 4) { b.set(tuelle + 2, mitte + 2, farbe.base); b.set(tuelle + 2, mitte + 3, farbe.dark); }
      }
      return b;
    };
  },
});
