import { CylinderGeometry, DoubleSide, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

// At 15 knots (7.7 m/s) a windsock stands out straight; every stripe stands for about 3 knots
const VOLL = 7.7;

export const windsock = defineAsset({
  id: "windsock", category: "props",
  title: { de: "Windsack", en: "Windsock" },
  description: {
    de: "Ein Windsack wie am Flugplatz, Hubschrauberlandeplatz oder an einer Autobahnbrücke: ein gestreifter Stoffkegel an einem Ring, der sich oben auf einem Stahlmast in den Wind dreht. Bei Flaute hängt er schlaff herab, ab etwa 28 km/h steht er waagerecht. Der Sack dreht sich als bewegliches Teil \"sock\" um den Mast.",
    en: "A windsock as at an airfield, a helipad or on a motorway bridge: a striped cloth cone on a ring that turns into the wind on top of a steel mast. In calm air it hangs limp; from about 28 km/h it stands out level. The sock turns about the mast as the movable part \"sock\".",
  },
  params: {
    height: { type: "number", label: { de: "Masthöhe", en: "Mast height" }, min: 3, max: 10, step: 0.1, default: 6, unit: "m",
      describe: { de: "Höhe des Mastes bis zum Drehlager: 3 m auf einem Dach oder an einem Landeplatz, 6 m üblich am Flugplatz, 10 m über hohem Bewuchs.", en: "Height of the mast up to the swivel: 3 m on a roof or at a helipad, 6 m usual at an airfield, 10 m above tall growth." } },
    length: { type: "number", label: { de: "Sacklänge", en: "Sock length" }, min: 1, max: 3.6, step: 0.05, default: 2.4, unit: "m",
      describe: { de: "Länge des Stoffsacks: 1 m an einer Brücke, 2,4 m an einem kleinen Flugplatz, 3,6 m nach der Norm für Verkehrsflughäfen.", en: "Length of the cloth sock: 1 m on a bridge, 2.4 m at a small airfield, 3.6 m by the standard for airports." } },
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.3, max: 0.9, step: 0.05, default: 0.6, unit: "m",
      describe: { de: "Durchmesser der Öffnung am Ring; das Ende ist halb so weit: 0,3 m klein, 0,6 m üblich, 0,9 m an Verkehrsflughäfen.", en: "Diameter of the opening at the ring; the tail is half as wide: 0.3 m small, 0.6 m usual, 0.9 m at airports." } },
    wind: { type: "number", label: { de: "Wind", en: "Wind" }, min: 0, max: 15, step: 0.5, default: 4, unit: "m/s",
      describe: { de: "Windgeschwindigkeit: 0 m/s Flaute, der Sack hängt herab; 4 m/s eine leichte Brise, er hängt halb; ab 7,7 m/s (15 Knoten) steht er waagerecht.", en: "Wind speed: 0 m/s calm, the sock hangs down; 4 m/s a light breeze, it hangs half way; from 7.7 m/s (15 knots) it stands out level." } },
    stripes: { type: "integer", label: { de: "Streifen", en: "Stripes" }, min: 3, max: 7, default: 5,
      describe: { de: "Zahl der Streifen, abwechselnd in den beiden Farben, der erste und der letzte in der Hauptfarbe: 5 nach der Norm, 3 oder 7 an kleinen Plätzen.", en: "Number of stripes, alternating in the two colours, the first and the last in the main colour: 5 by the standard, 3 or 7 at small fields." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["plate", "concrete"],
      labels: { plate: { de: "Fußplatte", en: "Base plate" }, concrete: { de: "Betonsockel", en: "Concrete block" } }, default: "plate",
      describe: { de: "Fuß des Mastes: eine verschraubte Stahlplatte auf einem Fundament oder ein runder Betonsockel, in dem der Mast steckt.", en: "Foot of the mast: a bolted steel plate on a foundation, or a round concrete block the mast is set into." } },
    colour: { type: "color", label: { de: "Hauptfarbe", en: "Main colour" }, default: "#e8622a",
      describe: { de: "Farbe des ersten und letzten Streifens: Orange #e8622a am Flugplatz, Rot #c8302a, Gelb #e8c02a.", en: "Colour of the first and the last stripe: orange #e8622a at airfields, red #c8302a, yellow #e8c02a." } },
    second: { type: "color", label: { de: "Zweite Farbe", en: "Second colour" }, default: "#f2f0ea",
      describe: { de: "Farbe der Streifen dazwischen: Weiß #f2f0ea, Schwarz #222222 vor hellem Himmel.", en: "Colour of the stripes between: white #f2f0ea, black #222222 against a bright sky." } },
    mast: { type: "color", label: { de: "Mast", en: "Mast" }, default: "#c9ccc8",
      describe: { de: "Farbe von Mast und Rahmen: verzinkt #c9ccc8, weiß lackiert #e8e8e4, dunkelgrau #4a4e52.", en: "Colour of the mast and the frame: galvanised #c9ccc8, painted white #e8e8e4, dark grey #4a4e52." } },
  },
  presets: {
    airport: { label: { de: "Verkehrsflughafen", en: "Airport" }, values: { height: 6, length: 3.6, diameter: 0.9, wind: 5 } },
    helipad: { label: { de: "Hubschrauberlandeplatz", en: "Helipad" }, values: { height: 3.5, length: 1.8, diameter: 0.45, wind: 9, colour: "#c8302a", base: "concrete" } },
    calm: { label: { de: "Flaute", en: "Calm" }, values: { wind: 0 } },
    bridge: { label: { de: "Brücke", en: "Bridge" }, values: { height: 4, length: 1.2, diameter: 0.35, stripes: 3, wind: 12, colour: "#e8c02a", second: "#222222" } },
  },
  rig: { sock: { label: { de: "Windsack", en: "Sock" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 6000, drawCalls: 5 },
  build(p) {
    // The mast is a steel pipe drawn solid; the cloth is thin
    const stahl = material("metal", p.mast, 1, 700), t = new Parts();
    const H = p.height, rm = 0.045, R = p.diameter / 2, f = Math.min(1, p.wind / VOLL);
    // Mast with a welded collar under the bearing housing
    t.add(stahl, turned([[0.001, 0], [rm, 0], [rm, H - 0.12], [rm + 0.012, H - 0.11], [rm + 0.012, H - 0.06], [rm + 0.02, H - 0.05], [rm + 0.02, H], [0.001, H]], 16));
    if (p.base === "plate") {
      t.add(stahl, rounded(0.36, 0.02, 0.36, 0.004, 0, 0.01, 0));
      // Four nuts on the plate and four gussets welded between plate and pipe
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(stahl, new CylinderGeometry(0.016, 0.016, 0.02, 6).translate(sx * 0.14, 0.03, sz * 0.14));
      for (let k = 0; k < 4; k++) t.add(stahl, rounded(0.1, 0.12, 0.008, 0.002, rm + 0.045, 0.08, 0).rotateY((k * Math.PI) / 2));
    } else {
      t.add(material("stone", "#a6a49c", 2), turned([[0.001, 0], [0.26, 0], [0.26, 0.24], [0.24, 0.26], [0.001, 0.26]], 24));
    }
    // The sock turns on a spindle above the bearing: the ring stands beside it on +x, held by an upper and a lower arm
    const yr = H + 0.04 + R, xr = 0.14, rs = 0.022;
    const dreh = t.moving("sock", 0, H, 0);
    dreh.add(stahl, turned([[0.001, H], [rs, H], [rs, yr + R], [rs + 0.006, yr + R + 0.01], [0.012, yr + R + 0.035], [0.001, yr + R + 0.04]], 12));
    for (const s of [-1, 1]) dreh.add(stahl, new CylinderGeometry(0.012, 0.012, xr, 8).rotateZ(Math.PI / 2).translate(xr / 2, yr + s * R, 0));
    dreh.add(stahl, new TorusGeometry(R, 0.012, 8, 32).rotateY(Math.PI / 2).translate(xr, yr, 0));
    // Radius tapers to half at the tail; a slack sock also falls in on itself towards the end
    const radius = (s: number) => R * (1 - 0.5 * s) * (1 - 0.45 * (1 - f) * s * s);
    // The cloth leaves the ring level and bends down towards its end angle; the weaker the wind, the steeper and
    // the sooner. The tail stays at least 0.4 m above the floor, and a slack sock hangs no steeper than it can
    // while its cloth stays 3 cm clear of the mast.
    const L = Math.min(p.length, yr - 0.4), biegung = L * (0.4 + 0.6 * f), N = 48;
    let ende = ((3 + 82 * (1 - f)) * Math.PI) / 180, mitte: Vector3[] = [], richtung: number[] = [];
    for (;;) {
      const winkel = (s: number) => { const k = Math.min(1, s / biegung); return ende * (1 - (1 - k) * (1 - k)); };
      mitte = [new Vector3(xr, yr, 0)];
      richtung = [0];
      for (let i = 1; i <= N; i++) {
        const a = winkel((L * (i - 0.5)) / N);
        mitte.push(mitte[i - 1].clone().add(new Vector3(Math.cos(a), -Math.sin(a), 0).multiplyScalar(L / N)));
        richtung.push(winkel((L * i) / N));
      }
      if (ende <= 0 || mitte.every((c, i) => c.x - Math.sin(richtung[i]) * radius(i / N) >= rm + 0.03)) break;
      ende -= Math.PI / 90;
    }
    const punkt = (s: number, u: number) => {
      const x = s * N, i = Math.min(N - 1, Math.floor(x)), k = x - i;
      const c = mitte[i].clone().lerp(mitte[i + 1], k), a = richtung[i] + (richtung[i + 1] - richtung[i]) * k, w = 2 * Math.PI * u;
      // The cross section stands across the centre line: its normal (cos a, −sin a, 0)
      const r = radius(s), quer = Math.cos(w) * r;
      return new Vector3(c.x + Math.sin(a) * quer, c.y + Math.cos(a) * quer, c.z + Math.sin(w) * r);
    };
    const farben = [material("paint", p.colour, 1, 40), material("paint", p.second, 1, 40)];
    for (const m of farben) m.side = DoubleSide;
    for (let n = 0; n < p.stripes; n++) {
      const s0 = n / p.stripes, s1 = (n + 1) / p.stripes, sm = (s0 + s1) / 2;
      const zentrum = punkt(sm, 0).add(punkt(sm, 0.5)).multiplyScalar(0.5);
      dreh.add(farben[n % 2], grid(24, 6, (u, v) => punkt(s0 + (s1 - s0) * v, u), (q) => q.clone().sub(zentrum)));
    }
    return t.cylinder(p.base === "plate" ? 0.18 : 0.26, H).group();
  },
});
