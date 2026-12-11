import { BoxGeometry, CatmullRomCurve3, CylinderGeometry, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const fuelPump = defineAsset({
  id: "fuel-pump", category: "props",
  title: { de: "Zapfsäule", en: "Fuel pump" },
  description: {
    de: "Eine Zapfsäule für Tankstellen, Werkstätten, Häfen und Landstraßen: ein lackiertes Gehäuse auf einem Sockel, oben die leuchtende Anzeige für Betrag, Liter und Preis, an der Seite die Zapfpistole im Halter und der Schlauch, der in einem Bogen bis fast zum Boden hängt. Modern als kantige Säule oder alt als schlanke Säule mit runder Zähluhr und leuchtender Glaskugel obendrauf.",
    en: "A fuel dispenser for petrol stations, garages, harbours and country roads: a painted cabinet on a plinth, the glowing display for amount, litres and price at the top, the nozzle in its holster at the side and the hose hanging in a loop almost to the ground. Modern as a square cabinet, or old-fashioned as a slim column with a round dial and a glowing glass globe on top.",
  },
  params: {
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["modern", "vintage"],
      labels: { modern: { de: "Modern", en: "Modern" }, vintage: { de: "Alt", en: "Vintage" } }, default: "modern",
      describe: { de: "Modern: ein kantiges Gehäuse mit einem Band in der Markenfarbe oben und eckiger Anzeige vorn und hinten. Alt: eine schlanke Säule wie in den 1950er-Jahren mit runder Zähluhr und einer leuchtenden Kugel obendrauf.", en: "Modern: a square cabinet with a band in the brand colour at the top and a square display front and back. Vintage: a slim column as in the 1950s with a round dial and a glowing globe on top." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.6, max: 2.4, step: 0.01, default: 1.9, unit: "m",
      describe: { de: "Höhe bis zur Oberkante, bei der alten Säule mit Kugel: 1,6 m eine kleine Säule an einer Werkstatt, 1,9 m üblich, 2,4 m eine hohe Säule mit Kugel.", en: "Height to the top, the globe included on a vintage pump: 1.6 m a small pump at a garage, 1.9 m usual, 2.4 m a tall pump with a globe." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 1.2, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Breite des Gehäuses von Seite zu Seite: 0,5 m schmal, 0,8 m üblich, 1,2 m eine breite Säule für mehrere Sorten. Die alte Säule ist 0,6-mal so breit.", en: "Width of the cabinet from side to side: 0.5 m narrow, 0.8 m usual, 1.2 m a wide pump for several grades. The vintage column is 0.6 times as wide." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.3, max: 0.6, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Tiefe des Gehäuses von vorn nach hinten: 0,3 m schlank, 0,45 m üblich, 0,6 m eine schwere Säule.", en: "Depth of the cabinet from front to back: 0.3 m slim, 0.45 m usual, 0.6 m a heavy pump." } },
    sides: { type: "choice", label: { de: "Zapfpistolen", en: "Nozzles" }, options: ["right", "both"],
      labels: { right: { de: "Rechts", en: "Right" }, both: { de: "Beide Seiten", en: "Both sides" } }, default: "both",
      describe: { de: "Eine Zapfpistole mit Schlauch an der rechten Seite, oder je eine an beiden Seiten, damit von zwei Spuren aus getankt werden kann.", en: "One nozzle with its hose on the right side, or one on each side so cars can fill up from two lanes." } },
    loop: { type: "number", label: { de: "Schlauchbogen", en: "Hose loop" }, min: 0.2, max: 0.9, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Wie tief der Schlauch unter den Halter der Zapfpistole durchhängt: 0,2 m ein kurzer straffer Schlauch, 0,6 m üblich, 0,9 m ein langer Schlauch bis knapp über den Boden.", en: "How far the hose hangs below the nozzle holster: 0.2 m a short taut hose, 0.6 m usual, 0.9 m a long hose to just above the ground." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Cabinet colour" }, default: "#e8e8e4",
      describe: { de: "Farbe des lackierten Gehäuses: Weiß #e8e8e4, Rot #b8202a bei alten Säulen, Grün #2e6b3e, Gelb #e0b020.", en: "Colour of the painted cabinet: white #e8e8e4, red #b8202a on old pumps, green #2e6b3e, yellow #e0b020." } },
    accent: { type: "color", label: { de: "Markenfarbe", en: "Brand colour" }, default: "#1f5fa8",
      describe: { de: "Farbe von Kopfband, Zierstreifen, Haltern der Zapfpistolen und Band um die Kugel, meist die Farbe der Marke: Blau #1f5fa8, Rot #c8102e, Grün #2e8b57, Gelb #f0c020.", en: "Colour of the head band, the trim stripe, the nozzle holsters and the band round the globe, usually the brand's colour: blue #1f5fa8, red #c8102e, green #2e8b57, yellow #f0c020." } },
    display: { type: "color", label: { de: "Anzeigefarbe", en: "Display colour" }, default: "#9fe8ff",
      describe: { de: "Leuchtfarbe der Anzeige, der Zähluhr und der Kugel: Hellblau #9fe8ff, Warmweiß #fff2d0, Grün #9aff9a.", en: "Glow colour of the display, the dial and the globe: light blue #9fe8ff, warm white #fff2d0, green #9aff9a." } },
  },
  presets: {
    "forecourt-pump": { label: { de: "Tankstelle", en: "Forecourt pump" }, values: { style: "modern" } },
    "diesel-pump": { label: { de: "Dieselsäule", en: "Diesel pump" }, values: { style: "modern", height: 2.05, width: 1.1, depth: 0.55, loop: 0.8, colour: "#2e6b3e", accent: "#f0c020", display: "#9aff9a" } },
    "vintage-pump": { label: { de: "Alte Zapfsäule", en: "Vintage pump" }, values: { style: "vintage", height: 2.2, width: 0.75, depth: 0.42, sides: "right", loop: 0.7, colour: "#b8202a", accent: "#e8e8e4", display: "#fff2d0" } },
    "harbour-pump": { label: { de: "Bootstankstelle", en: "Harbour pump" }, values: { style: "modern", height: 1.6, width: 0.55, depth: 0.32, sides: "right", loop: 0.85, colour: "#e0b020", accent: "#1f3a6a" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p) {
    // Five draw calls: painted cabinet, brand colour, brushed steel, dark rubber and plastic, the glow of the display
    // A steel shell around the pump and the meter: about 350 kg per cubic metre
    const lack = material("paint", p.colour, 1, 350), marke = material("paint", p.accent, 1, 350);
    const stahl = material("metal", "#b8bcc0"), dunkel = material("plastic", "#1d1f22", 1, 900), licht = material("glow", p.display);
    const t = new Parts();
    const blk = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    const vintage = p.style === "vintage", H = p.height, D = p.depth;
    // The vintage column is narrower than the cabinet; W is the body that carries the holsters
    const W = vintage ? p.width * 0.6 : p.width;

    if (!vintage) {
      // The plinth: a dark kerb block 4 cm wider all round, then the cabinet and the head with its brand band
      const yb = 0.1, yh = H - 0.42;
      t.add(dunkel, rounded(W + 0.08, yb, D + 0.08, 0.015, 0, yb / 2, 0));
      t.add(lack, rounded(W, yh - yb, D, 0.025, 0, (yb + yh) / 2, 0));
      t.add(lack, rounded(W + 0.04, H - yh - 0.1, D + 0.04, 0.03, 0, yh + (H - yh - 0.1) / 2, 0));
      t.add(marke, rounded(W + 0.05, 0.1, D + 0.05, 0.02, 0, H - 0.05, 0));
      // A brand stripe round the cabinet below the display
      const ys = yh - 0.62;
      t.add(marke, blk(W + 0.006, 0.07, D + 0.006, 0, ys, 0));
      // The display front and back: a dark bezel with three glowing rows (amount, litres, price per litre),
      // under it three grade buttons
      const bw = Math.min(W - 0.12, 0.6), yd = yh - 0.24;
      for (const s of [-1, 1]) {
        const z = s * (D / 2);
        t.add(dunkel, rounded(bw, 0.36, 0.016, 0.006, 0, yd, z));
        for (let r = 0; r < 3; r++) {
          const w = r === 0 ? bw - 0.08 : (bw - 0.08) * 0.62;
          t.add(licht, blk(w, r === 0 ? 0.075 : 0.055, 0.004, (bw - 0.08 - w) / 2, yd + 0.11 - r * 0.1, z + s * 0.009));
        }
        for (let i = -1; i <= 1; i++) t.add(stahl, rounded(0.07, 0.05, 0.012, 0.005, i * 0.1, yh - 0.5, z + s * 0.004));
      }
    } else {
      // The vintage column: a stepped base, the column with a brand band, a head with a round dial front and back,
      // a steel neck and a glowing globe with a band round it
      const rg = Math.min(0.15, W * 0.38), yg = H - rg, yn = H - 2 * rg - 0.04, yh = yn - 0.45;
      t.add(lack, rounded(W + 0.12, 0.08, D + 0.1, 0.02, 0, 0.04, 0));
      t.add(lack, rounded(W + 0.06, 0.08, D + 0.05, 0.02, 0, 0.12, 0));
      t.add(lack, rounded(W, yh - 0.16 + 0.01, D - 0.04, 0.05, 0, (0.16 + yh) / 2, 0));
      t.add(marke, blk(W + 0.006, 0.08, D - 0.034, 0, yh - 0.45, 0));
      t.add(lack, rounded(W + 0.06, yn - yh, D, 0.06, 0, (yh + yn) / 2, 0));
      const rd = Math.min(0.19, (yn - yh) / 2 - 0.03, (W + 0.06) / 2 - 0.02);
      for (const s of [-1, 1]) {
        const z = s * D / 2;
        t.add(stahl, new CylinderGeometry(rd, rd, 0.03, 32).rotateX(Math.PI / 2).translate(0, (yh + yn) / 2, z));
        t.add(licht, new CylinderGeometry(rd - 0.02, rd - 0.02, 0.034, 32).rotateX(Math.PI / 2).translate(0, (yh + yn) / 2, z));
        // The pointer across the dial
        t.add(dunkel, blk(0.012, rd * 1.3, 0.006, 0, (yh + yn) / 2 + rd * 0.2, z + s * 0.02));
      }
      t.add(stahl, new CylinderGeometry(rg * 0.5, rg * 0.6, 0.06, 20).translate(0, yn + 0.03, 0));
      t.add(licht, new SphereGeometry(rg, 24, 16).translate(0, yg, 0));
      t.add(marke, new CylinderGeometry(rg * 1.02, rg * 1.02, rg * 0.55, 32).translate(0, yg, 0));
    }

    // The nozzles: a holster on the side face, the nozzle in it (steel head, dark grip, spout down into the holster),
    // and a hose from a steel boot high on the side that hangs in a loop and rises to the back of the nozzle
    // On the vintage column the holster and the boot stay below the head
    const head = vintage ? H - 2 * Math.min(0.15, W * 0.38) - 0.49 : H - 0.42;
    const ky = Math.min(1.15, H * 0.55, vintage ? head - 0.22 : H), hr = 0.016;
    for (const s of p.sides === "both" ? [-1, 1] : [1]) {
      const xf = s * W / 2, zh = vintage ? 0 : D * 0.12, xs = s * (W / 2 + 0.04);
      t.add(marke, rounded(0.07, 0.15, 0.09, 0.01, s * (W / 2 + 0.03), ky - 0.02, zh + 0.04));
      t.add(stahl, rounded(0.05, 0.07, 0.17, 0.012, xs, ky + 0.1, zh));
      t.add(stahl, new CylinderGeometry(0.011, 0.011, 0.16, 10).translate(xs, ky + 0.03, zh + 0.06));
      t.add(dunkel, rounded(0.04, 0.04, 0.13, 0.01, xs, ky + 0.035, zh - 0.05));
      t.add(stahl, blk(0.008, 0.06, 0.012, xs, ky + 0.035, zh - 0.12));
      // The hose leaves a boot under the head and hangs `loop` below the holster, never lower than 6 cm
      const yA = vintage ? head - 0.1 : H - 0.62, zA = -D * 0.25;
      const low = Math.max(hr + 0.06, ky - p.loop), xo = s * (W / 2 + 0.16);
      t.add(stahl, new CylinderGeometry(0.03, 0.03, 0.06, 12).rotateZ(Math.PI / 2).translate(xf + s * 0.03, yA, zA));
      const pts = [
        new Vector3(xf + s * 0.05, yA, zA), new Vector3(xo, yA - 0.12, zA - 0.02),
        new Vector3(s * (W / 2 + 0.2), (yA + low) / 2, zA - 0.05), new Vector3(xo, low, (zA + zh) / 2 - 0.08),
        new Vector3(s * (W / 2 + 0.09), (low + ky) / 2, zh - 0.2), new Vector3(xs, ky + 0.09, zh - 0.1),
      ];
      t.add(dunkel, new TubeGeometry(new CatmullRomCurve3(pts, false, "centripetal"), 64, hr, 8, false));
    }
    return t.group();
  },
});
