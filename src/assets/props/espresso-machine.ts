import { CylinderGeometry, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const espressoMachine = defineAsset({
  id: "espresso-machine", category: "props",
  title: { de: "Espressomaschine", en: "Espresso machine" },
  description: {
    de: "Eine Siebträgermaschine für Cafés und Bars: ein lackiertes Gehäuse mit verchromter Abstellfläche für Tassen, ein bis drei Brühgruppen mit eingesetztem Siebträger, als Hebelmaschine mit hohen Kolbenhebeln oder als Pumpenmaschine mit Tasten, eine schwenkbare Dampflanze, ein Heißwasserhahn, Manometer und eine Tropfschale.",
    en: "A portafilter machine for cafés and bars: a painted body with a chrome tray on top for cups, one to three group heads with a portafilter locked in, as a lever machine with tall piston levers or as a pump machine with buttons, a steam wand that swings out, a hot water tap, pressure gauges and a drip tray.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 1, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Breite des Gehäuses: 0,4 m eine kleine Maschine mit einer Gruppe, 0,7 m mit zwei Gruppen, 1 m mit drei. Auf einer schmalen Maschine haben weniger Gruppen Platz.", en: "Width of the body: 0.4 m a small machine with one group, 0.7 m with two groups, 1 m with three. Fewer groups fit on a narrow machine." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.4, max: 0.55, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Höhe bis zur Tassenablage: 0,4 m flach, 0,45 m üblich, 0,55 m hoch wie eine alte Hebelmaschine.", en: "Height to the cup tray: 0.4 m low, 0.45 m usual, 0.55 m tall like an old lever machine." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.45, max: 0.62, step: 0.01, default: 0.52, unit: "m",
      describe: { de: "Tiefe von der Tropfschale bis zur Rückwand: 0,45 m knapp, 0,52 m üblich, 0,62 m tief.", en: "Depth from the drip tray to the back: 0.45 m compact, 0.52 m usual, 0.62 m deep." } },
    groups: { type: "integer", label: { de: "Brühgruppen", en: "Groups" }, min: 1, max: 3, default: 2,
      describe: { de: "Brühgruppen nebeneinander, an denen gleichzeitig Kaffee läuft: 1 zu Hause oder im Kiosk, 2 im Café, 3 in einer vollen Bar.", en: "Group heads side by side that brew at the same time: 1 at home or in a kiosk, 2 in a café, 3 in a busy bar." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["pump", "lever"], default: "pump",
      labels: { pump: { de: "Pumpe", en: "Pump" }, lever: { de: "Hebel", en: "Lever" } },
      describe: { de: "Pumpe: kurze Brühgruppen mit einer Taste darüber; Hebel: hohe Kolbengruppen mit einem langen Hebel, den man zum Brühen herunterzieht.", en: "Pump: short group heads with a button above; lever: tall piston groups with a long lever that is pulled down to brew." } },
    gauges: { type: "integer", label: { de: "Manometer", en: "Gauges" }, min: 0, max: 2, default: 2,
      describe: { de: "Runde Druckanzeigen vorn auf der Abstellfläche: 0 keine, 1 für den Kessel, 2 für Kessel und Pumpe.", en: "Round pressure gauges at the front of the top: 0 none, 1 for the boiler, 2 for boiler and pump." } },
    rail: { type: "boolean", label: { de: "Tassengeländer", en: "Cup rail" }, default: true,
      describe: { de: "An: ein Chromgeländer an den Seiten und hinten auf der Abstellfläche, damit die Tassen nicht herunterfallen. Aus: eine glatte Ablage.", en: "On: a chrome rail along the sides and back of the top so the cups do not fall off. Off: a plain tray." } },
    hotWater: { type: "boolean", label: { de: "Heißwasserhahn", en: "Hot water tap" }, default: true,
      describe: { de: "An: links ein kurzer Hahn mit Drehknopf für heißes Wasser. Aus: nur die Dampflanze rechts.", en: "On: a short tap with a knob for hot water on the left. Off: only the steam wand on the right." } },
    colour: { type: "color", label: { de: "Gehäusefarbe", en: "Body colour" }, default: "#a3302a",
      describe: { de: "Lack des Gehäuses: Rot #a3302a, Schwarz #222325, Creme #e3d9c2, Pastellblau #9cc3c9.", en: "Paint of the body: red #a3302a, black #222325, cream #e3d9c2, pastel blue #9cc3c9." } },
    trim: { type: "color", label: { de: "Griffe", en: "Handles" }, default: "#1c1c1e",
      describe: { de: "Farbe der Griffe, Knöpfe, Tasten, Zifferblätter und des Tropfgitters: Schwarz #1c1c1e, Dunkelbraun #4a2e1f.", en: "Colour of the handles, knobs, buttons, dials and the drip grate: black #1c1c1e, dark brown #4a2e1f." } },
  },
  presets: {
    cafe: { label: { de: "Café", en: "Café" }, values: { groups: 2, style: "pump", colour: "#a3302a" } },
    lever: { label: { de: "Hebelmaschine", en: "Lever machine" }, values: { style: "lever", height: 0.52, gauges: 1, colour: "#e3d9c2", trim: "#4a2e1f" } },
    home: { label: { de: "Für zu Hause", en: "Home" }, values: { width: 0.4, height: 0.42, depth: 0.46, groups: 1, gauges: 1, rail: false, colour: "#222325" } },
    bar: { label: { de: "Bar", en: "Bar" }, values: { width: 1, depth: 0.58, groups: 3, colour: "#9cc3c9" } },
  },
  rig: { wand: { label: { de: "Dampflanze", en: "Steam wand" }, type: "rotate", axis: [0, 0, 1], min: 0, max: 45 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: painted body, chrome, the trim (handles, knobs, dials, grate) and the chrome steam wand that
    // swings. The body is a hollow sheet case around a boiler: about 35 kg for the usual size.
    const lack = material("paint", p.colour, 1, 250), chrom = material("metal", "#d4d7da"), griff = material("plastic", p.trim);
    const t = new Parts();
    const W = p.width, H = p.height, D = p.depth;
    const foot = 0.03, plate = 0.008, front = 0.12;
    // The body's front face, the top of the drip tray and the underside of the group heads
    const zb = D / 2 - front, yt = foot + 0.05, yg = foot + 0.23;
    const zc = (zb - D / 2) / 2, db = zb + D / 2;

    // Four chrome feet, the body and the chrome cup tray on top
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.post(chrom, 0.018, foot, sx * (W / 2 - 0.05), 0, zc + sz * (db / 2 - 0.05), 12);
    t.add(lack, rounded(W, H - foot - plate, db, 0.012, 0, foot + (H - foot - plate) / 2, zc));
    t.add(chrom, rounded(W + 0.004, plate, db + 0.004, 0.003, 0, H - plate / 2, zc));

    // The drip tray: a chrome pan in front of the body with a dark grate on top
    const tw = W - 0.04, td = front + 0.01;
    t.add(chrom, rounded(tw, yt - foot, td, 0.006, 0, (foot + yt) / 2, zb + td / 2 - 0.01));
    t.add(griff, rounded(tw - 0.02, 0.006, td - 0.02, 0.002, 0, yt + 0.001, zb + td / 2 - 0.005));

    // Group heads: as many as fit, each with a mount, a head and a portafilter locked in from the front
    const n = Math.max(1, Math.min(p.groups, Math.floor((W - 0.16) / 0.17)));
    const pitch = Math.min(0.26, (W - 0.16) / n), zg = zb + 0.065;
    const lever = p.style === "lever";
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * pitch;
      // The mount: a round boss from the front face into the head
      t.add(chrom, new CylinderGeometry(0.03, 0.034, 0.07, 16).rotateX(Math.PI / 2).translate(x, yg + 0.045, zb + 0.03));
      if (lever) {
        // A tall piston housing with a domed cap, and the lever rising from a pivot at its front, leaning forward
        t.add(chrom, turned([[0, 0], [0.044, 0], [0.046, 0.012], [0.04, 0.03], [0.038, 0.17], [0.03, 0.2], [0.012, 0.21], [0, 0.21]], 20, x, yg, zg));
        const a = (18 * Math.PI) / 180, L = 0.3, py = yg + 0.18, pz = zg + 0.03;
        t.add(chrom, new CylinderGeometry(0.008, 0.008, 0.05, 10).rotateZ(Math.PI / 2).translate(x, py, pz));
        t.add(chrom, new CylinderGeometry(0.008, 0.01, L, 10).translate(0, L / 2, 0).rotateX(a).translate(x, py, pz));
        t.add(griff, turned([[0, 0], [0.012, 0.005], [0.02, 0.04], [0.022, 0.07], [0.016, 0.09], [0, 0.095]], 14).translate(0, L - 0.005, 0).rotateX(a).translate(x, py, pz));
      } else {
        // A short head with a flared rim, and a round button on the front face above it
        t.add(chrom, turned([[0, 0], [0.045, 0], [0.047, 0.01], [0.042, 0.02], [0.04, 0.07], [0.03, 0.085], [0, 0.085]], 20, x, yg, zg));
        t.add(griff, new CylinderGeometry(0.014, 0.014, 0.012, 16).rotateX(Math.PI / 2).translate(x, yg + 0.12, zb + 0.005));
      }
      // The portafilter: a basket under the head, two spouts below it and a handle out to the front, tipped down 8°
      t.add(chrom, turned([[0, 0], [0.032, 0], [0.038, 0.01], [0.04, 0.028], [0.044, 0.032], [0, 0.032]], 20, x, yg - 0.032, zg));
      for (const s of [-1, 1]) t.add(chrom, new CylinderGeometry(0.005, 0.007, 0.022, 8).translate(x + s * 0.01, yg - 0.042, zg));
      t.add(chrom, new CylinderGeometry(0.01, 0.01, 0.03, 10).translate(0, 0.015, 0).rotateX((98 * Math.PI) / 180).translate(x, yg - 0.016, zg + 0.035));
      t.add(griff, turned([[0.011, 0], [0.014, 0.02], [0.016, 0.1], [0.014, 0.13], [0, 0.135]], 12).rotateX((98 * Math.PI) / 180).translate(x, yg - 0.02, zg + 0.062));
    }

    // Valves on the front face near the top corners: a chrome stem with a knob at its end and a short pipe down to
    // the joint of the wand or the tap
    const xs = W / 2 - 0.045, yv = H - 0.13, jy = yv - 0.045, jz = zb + 0.035;
    const ventil = (x: number) => {
      t.add(chrom, new CylinderGeometry(0.012, 0.012, 0.05, 12).rotateX(Math.PI / 2).translate(x, yv, zb + 0.025));
      t.add(griff, turned([[0, 0], [0.016, 0], [0.02, 0.008], [0.02, 0.022], [0.012, 0.03], [0, 0.03]], 14).rotateX(Math.PI / 2).translate(x, yv, zb + 0.05));
      t.add(chrom, new CylinderGeometry(0.008, 0.008, yv - jy, 10).translate(x, (yv + jy) / 2, jz));
    };
    ventil(xs);
    if (p.hotWater) {
      // The hot water tap on the left: the valve and a short spout down from a ball
      ventil(-xs);
      t.add(chrom, new SphereGeometry(0.012, 12, 8).translate(-xs, jy, jz));
      t.add(chrom, new CylinderGeometry(0.007, 0.008, 0.07, 10).translate(-xs, jy - 0.035, jz));
    }

    // Gauges in a chrome pod at the front of the top, tipped back so the barista reads them
    if (p.gauges > 0) {
      const pw = p.gauges * 0.08 + 0.01, b = (20 * Math.PI) / 180, gy = H + 0.04, gz = zb - 0.035;
      t.add(chrom, rounded(pw, 0.05, 0.05, 0.01, 0, H + 0.025 - 0.002, gz - 0.008));
      for (let k = 0; k < p.gauges; k++) {
        const gx = (k - (p.gauges - 1) / 2) * 0.08;
        t.add(chrom, new CylinderGeometry(0.035, 0.035, 0.016, 24).rotateX(Math.PI / 2 - b).translate(gx, gy, gz + 0.012));
        t.add(griff, new CylinderGeometry(0.029, 0.029, 0.004, 24).rotateX(Math.PI / 2 - b).translate(gx, gy + 0.008 * Math.sin(b), gz + 0.012 + 0.008 * Math.cos(b)));
        t.add(chrom, rounded(0.003, 0.024, 0.002, 0.0005).translate(0, 0.008, 0).rotateZ(-0.6 + k * 1.1).rotateX(-b).translate(gx, gy + 0.011 * Math.sin(b), gz + 0.012 + 0.011 * Math.cos(b)));
      }
    }

    // The cup rail: a chrome tube on short posts along the sides and the back of the top
    if (p.rail) {
      const rh = 0.045, rx = W / 2 - 0.02, z0 = zb - 0.08, z1 = -D / 2 + 0.02;
      const posts: [number, number][] = [[-rx, z0], [rx, z0], [-rx, z1], [rx, z1], [0, z1]];
      for (const [x, z] of posts) t.post(chrom, 0.005, rh, x, H, z, 8);
      for (const s of [-1, 1]) t.add(chrom, new CylinderGeometry(0.006, 0.006, z0 - z1 + 0.012, 10).rotateX(Math.PI / 2).translate(s * rx, H + rh, (z0 + z1) / 2));
      t.add(chrom, new CylinderGeometry(0.006, 0.006, 2 * rx + 0.012, 10).rotateZ(Math.PI / 2).translate(0, H + rh, z1));
    }

    // The steam wand on the right: a ball joint under the valve and a tube down to just above the cups. It swings out
    // to the side about the joint.
    const Lw = jy - yt - 0.05;
    const w = t.moving("wand", xs, jy, jz);
    w.add(chrom, new SphereGeometry(0.013, 12, 8).translate(xs, jy, jz));
    w.add(chrom, new CylinderGeometry(0.006, 0.006, Lw, 10).translate(xs, jy - Lw / 2, jz));
    w.add(chrom, turned([[0, 0], [0.006, 0.004], [0.009, 0.012], [0.007, 0.028], [0.006, 0.03]], 12, xs, jy - Lw - 0.028, jz));
    return t.group();
  },
});
