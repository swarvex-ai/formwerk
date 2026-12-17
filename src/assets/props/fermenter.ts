import { CylinderGeometry, SphereGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const fermenter = defineAsset({
  id: "fermenter", category: "props",
  title: { de: "Gärtank", en: "Fermenter" },
  description: {
    de: "Ein konischer Gärtank aus Edelstahl für Brauerei und Hausbrauer: ein runder Tank mit spitz zulaufendem Boden auf drei oder vier Beinen, unten an der Spitze ein Ablassventil, vorn am Konus ein Abfüllhahn und ein Thermometer am Mantel. Oben eine Kuppel mit Mannloch oder ein flacher Deckel, die nach hinten aufklappen (bewegliches Teil „lid“); dazu wahlweise ein Kühlmantel und ein Gärröhrchen.",
    en: "A conical stainless-steel fermenter for breweries and home brewers: a round tank with a pointed bottom on three or four legs, a drain valve at the tip of the cone, a racking tap at the front of the cone and a thermometer on the wall. On top a dome with a manway or a flat lid, both swinging open towards the back (movable part \"lid\"); optionally a cooling jacket and an airlock.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.3, max: 1.6, step: 0.02, default: 0.7, unit: "m",
      describe: { de: "Durchmesser des Tanks: 0,3 m ein Gärtank für 25 Liter zum Hausbrauen, 0,7 m für etwa 300 Liter, 1,6 m ein Tank einer kleinen Brauerei.", en: "Diameter of the tank: 0.3 m a 25-litre home-brew fermenter, 0.7 m about 300 litres, 1.6 m a tank of a small brewery." } },
    height: { type: "number", label: { de: "Mantelhöhe", en: "Wall height" }, min: 0.3, max: 2.2, step: 0.02, default: 0.9, unit: "m",
      describe: { de: "Höhe des geraden Mantels über dem Konus: 0,3 m ein kleiner Tank, 0,9 m üblich, 2,2 m ein hoher Brauereitank.", en: "Height of the straight wall above the cone: 0.3 m a small tank, 0.9 m usual, 2.2 m a tall brewery tank." } },
    cone: { type: "number", label: { de: "Konuswinkel", en: "Cone angle" }, min: 50, max: 90, step: 1, default: 60, unit: "°",
      describe: { de: "Öffnungswinkel des Konus unten: 60° üblich, damit sich die Hefe in der Spitze sammelt; 90° ein flacher Konus.", en: "Included angle of the cone at the bottom: 60° usual, so the yeast settles in the tip; 90° a flat cone." } },
    clearance: { type: "number", label: { de: "Bodenfreiheit", en: "Clearance" }, min: 0.2, max: 0.7, step: 0.01, default: 0.35, unit: "m",
      describe: { de: "Wie hoch die Spitze des Konus über dem Fußboden steht: 0,2 m knapp über dem Boden, 0,35 m üblich, 0,7 m mit Platz für einen Eimer darunter.", en: "How high the tip of the cone stands above the floor: 0.2 m just above the floor, 0.35 m usual, 0.7 m with room for a bucket below." } },
    legs: { type: "integer", label: { de: "Beine", en: "Legs" }, min: 3, max: 4, default: 4,
      describe: { de: "Zahl der Beine: 3 bei kleinen Tanks, 4 bei großen.", en: "Number of legs: 3 on small tanks, 4 on large ones." } },
    top: { type: "choice", label: { de: "Oben", en: "Top" }, options: ["dome", "flat"],
      labels: { dome: { de: "Kuppel mit Mannloch", en: "Dome with manway" }, flat: { de: "Flacher Deckel", en: "Flat lid" } }, default: "dome",
      describe: { de: "Eine flache Kuppel mit einem runden Mannloch, dessen Deckel aufklappt, oder ein flacher Deckel über den ganzen Tank wie bei Hausbrauern.", en: "A shallow dome with a round manway whose lid swings open, or a flat lid over the whole tank as home brewers use." } },
    jacket: { type: "boolean", label: { de: "Kühlmantel", en: "Cooling jacket" }, default: true,
      describe: { de: "Zwei Kühlmantel-Bänder um den Tank mit je einem Anschluss für das Kühlwasser.", en: "Two cooling-jacket bands round the tank, each with a connection for the cooling water." } },
    airlock: { type: "boolean", label: { de: "Gärröhrchen", en: "Airlock" }, default: true,
      describe: { de: "Ein Gärröhrchen oben, durch das das Gas beim Gären entweicht.", en: "An airlock on top through which the gas escapes during fermentation." } },
    steel: { type: "color", label: { de: "Tank", en: "Tank" }, default: "#b8bcc0",
      describe: { de: "Farbe von Tank und Beinen: Edelstahl #b8bcc0, gebürstet dunkler #8e9296, Kupferverkleidung #b8693c.", en: "Colour of the tank and the legs: stainless steel #b8bcc0, darker brushed #8e9296, copper cladding #b8693c." } },
    fittings: { type: "color", label: { de: "Armaturen", en: "Fittings" }, default: "#3a3a3c",
      describe: { de: "Farbe von Ventilen, Hebeln, Thermometer und Griffen: schwarz #3a3a3c, Messing #a8843c, rot #9a2a22.", en: "Colour of the valves, levers, thermometer and handles: black #3a3a3c, brass #a8843c, red #9a2a22." } },
  },
  presets: {
    "brewery-tank": { label: { de: "Brauereitank", en: "Brewery tank" }, values: { diameter: 1.4, height: 1.9, clearance: 0.5 } },
    homebrew: { label: { de: "Hausbrauer", en: "Home brewer" }, values: { diameter: 0.34, height: 0.36, legs: 3, top: "flat", jacket: false, clearance: 0.25 } },
    "copper-clad": { label: { de: "Kupferverkleidet", en: "Copper clad" }, values: { steel: "#b8693c", fittings: "#a8843c", jacket: false } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 110 } },
  physics: { body: "static", collider: "cylinder" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // The tank is drawn solid but is a thin steel shell, so it gets an effective density
    const stahl = material("metal", p.steel, 1, 120), arm = material("metal", p.fittings, 2, 3000);
    const t = new Parts(), seg = 48;
    const R = p.diameter / 2, H = p.height, yt = p.clearance, ro = 0.025;
    const hc = (R - ro) / Math.tan(((p.cone / 2) * Math.PI) / 180), yc = yt + hc, ym = yc + H;
    const rad = (y: number) => (y <= yc ? ro + (R - ro) * ((y - yt) / hc) : R);

    // The shell: the cone from the outlet at the tip up to the straight wall, then a dome or a lip for the flat lid
    const prof: [number, number][] = [[0, yt], [ro, yt], [R, yc], [R, ym]];
    const rm = Math.max(0.09, 0.28 * R), hd = 0.2 * R;
    let yTop: number;
    if (p.top === "dome") {
      for (let i = 1; i <= 8; i++) { const a = (i / 8) * (Math.PI / 2); prof.push([rm + (R - rm) * Math.cos(a), ym + hd * Math.sin(a)]); }
      // The manway collar round the opening, closed below its rim
      yTop = ym + hd + 0.04;
      prof.push([rm, yTop], [rm - 0.008, yTop], [rm - 0.008, yTop - 0.01], [0, yTop - 0.01]);
    } else {
      yTop = ym + 0.02;
      prof.push([R + 0.006, ym], [R + 0.006, yTop], [R - 0.01, yTop], [0, yTop - 0.004]);
    }
    t.add(stahl, turned(prof, seg));

    // A collar where the cone meets the wall
    t.add(stahl, new TorusGeometry(R, 0.006, 6, seg).rotateX(Math.PI / 2).translate(0, yc, 0));

    // The legs: square tubes from the floor to a little above the wall's foot, welded on with a pad; at 3 legs one
    // stands at the back, at 4 they stand at 45°, so the front stays free for the tap
    const b = Math.max(0.03, 0.05 * R), rl = R + b / 2, hl = yc + Math.min(0.2, 0.3 * H);
    const winkel: number[] = [];
    for (let i = 0; i < p.legs; i++) winkel.push(-Math.PI / 2 + Math.PI / p.legs * (p.legs === 3 ? 0 : 1) + (i * 2 * Math.PI) / p.legs);
    for (const a of winkel) {
      const x = Math.cos(a) * rl, z = Math.sin(a) * rl;
      t.add(stahl, rounded(b, hl, b, 0.004, x, hl / 2, z));
      t.add(stahl, rounded(b * 1.8, 0.008, b * 1.8, 0.003, x, 0.004, z));
    }
    // Braces between neighbouring legs, low enough to clear the cone
    const yb = Math.min(0.12, 0.5 * yt);
    for (let i = 0; i < winkel.length; i++) {
      const a0 = winkel[i], a1 = winkel[(i + 1) % winkel.length];
      const x0 = Math.cos(a0) * rl, z0 = Math.sin(a0) * rl, x1 = Math.cos(a1) * rl, z1 = Math.sin(a1) * rl;
      const l = Math.hypot(x1 - x0, z1 - z0);
      t.add(stahl, rounded(l, 0.022, 0.022, 0.003).rotateY(-Math.atan2(z1 - z0, x1 - x0)).translate((x0 + x1) / 2, yb, (z0 + z1) / 2));
    }

    // The drain valve at the tip: a short pipe down, a butterfly valve body and a lever
    t.add(stahl, new CylinderGeometry(0.018, 0.018, 0.05, 12).translate(0, yt - 0.02, 0));
    t.add(arm, new CylinderGeometry(0.03, 0.03, 0.03, 16).translate(0, yt - 0.055, 0));
    t.add(arm, rounded(0.11, 0.012, 0.016, 0.004, 0.06, yt - 0.055, 0));
    t.add(stahl, new CylinderGeometry(0.016, 0.016, 0.04, 12).translate(0, yt - 0.09, 0));

    // The racking tap at the front of the cone: a pipe out level, a ball valve with a lever across
    const yr = yt + 0.6 * hc, rr = rad(yr), lp = 0.07;
    t.add(stahl, new CylinderGeometry(0.013, 0.013, lp + 0.02, 12).rotateX(Math.PI / 2).translate(0, yr, rr + lp / 2 - 0.01));
    t.add(arm, new SphereGeometry(0.024, 12, 8).translate(0, yr, rr + lp));
    t.add(arm, rounded(0.1, 0.012, 0.012, 0.004, 0.035, yr + 0.028, rr + lp));
    t.add(arm, new CylinderGeometry(0.004, 0.004, 0.025, 6).translate(0, yr + 0.016, rr + lp));
    t.add(stahl, new CylinderGeometry(0.011, 0.011, 0.04, 12).rotateX(Math.PI / 2).translate(0, yr, rr + lp + 0.035));

    // The thermometer on the front of the wall: a round dial on a short stem
    const yd = yc + 0.5 * H, dr = Math.min(0.045, 0.2 * H, 0.12 * R + 0.01);
    t.add(stahl, new CylinderGeometry(0.008, 0.008, 0.03, 8).rotateX(Math.PI / 2).translate(0, yd, R + 0.012));
    t.add(arm, new CylinderGeometry(dr, dr, 0.02, 20).rotateX(Math.PI / 2).translate(0, yd, R + 0.035));
    t.add(stahl, new CylinderGeometry(0.8 * dr, 0.8 * dr, 0.004, 20).rotateX(Math.PI / 2).translate(0, yd, R + 0.046));

    if (p.jacket) {
      // Two jacket bands, a little proud of the wall, each with a pipe stub at the side
      for (const [u0, u1] of [[0.12, 0.4], [0.6, 0.88]]) {
        const y0 = yc + u0 * H, y1 = yc + u1 * H, d = 0.008;
        t.add(stahl, turned([[R - 0.002, y0], [R + d, y0 + d], [R + d, y1 - d], [R - 0.002, y1]], seg));
        t.add(stahl, new CylinderGeometry(0.011, 0.011, 0.06, 10).rotateZ(Math.PI / 2).translate(R + 0.03, (y0 + y1) / 2, 0));
      }
    }

    // The lid: on the dome the manway cover, hinged at its back; on the flat top the whole lid, hinged at the back rim
    const blech = material("metal", p.steel, 1, 900);
    if (p.top === "dome") {
      const deckel = t.moving("lid", 0, yTop + 0.006, -rm - 0.012);
      deckel.add(blech, turned([[0, 0], [rm + 0.01, 0], [rm + 0.01, 0.012], [rm * 0.9, 0.02], [0, 0.022]], seg, 0, yTop, 0));
      deckel.add(arm, rounded(0.12, 0.022, 0.022, 0.006, 0, yTop + 0.03, rm * 0.4));
      deckel.add(arm, rounded(0.04, 0.012, 0.03, 0.004, 0, yTop + 0.006, -rm - 0.012));
      if (p.airlock) {
        // The airlock sits on the dome beside the manway
        const xa = (rm + R) / 2, ya = ym + hd * Math.sin(Math.acos((xa - rm) / (R - rm)));
        t.add(stahl, new CylinderGeometry(0.009, 0.009, 0.08, 10).translate(xa, ya + 0.03, 0));
        t.add(arm, turned([[0.008, 0], [0.022, 0.01], [0.022, 0.05], [0.012, 0.06], [0.006, 0.075], [0, 0.075]], 16, xa, ya + 0.065, 0));
      }
    } else {
      const deckel = t.moving("lid", 0, yTop + 0.004, -R - 0.012);
      deckel.add(blech, turned([[0, 0], [R + 0.012, 0], [R + 0.012, 0.012], [R * 0.95, 0.016], [0, 0.018]], seg, 0, yTop, 0));
      deckel.add(arm, turned([[0.02, 0], [0.025, 0.02], [0.03, 0.03], [0, 0.034]], 16, 0, yTop + 0.016, R * 0.5));
      deckel.add(arm, rounded(0.05, 0.012, 0.03, 0.004, 0, yTop + 0.004, -R - 0.012));
      if (p.airlock) {
        const xa = 0.45 * R;
        deckel.add(arm, new CylinderGeometry(0.008, 0.008, 0.05, 10).translate(-xa, yTop + 0.04, 0));
        deckel.add(arm, turned([[0.008, 0], [0.02, 0.01], [0.02, 0.045], [0.011, 0.055], [0.005, 0.068], [0, 0.068]], 16, -xa, yTop + 0.06, 0));
      }
    }
    return t.cylinder(rl + b / 2, yTop + 0.03).group();
  },
});
