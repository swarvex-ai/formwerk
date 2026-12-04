import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Path, Shape, SphereGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const railwaySignal = defineAsset({
  id: "railway-signal", category: "architecture",
  title: { de: "Formsignal", en: "Railway signal" },
  description: {
    de: "Ein Formsignal an der Strecke: ein Mast aus Gitterwerk, Holz oder Stahlrohr, oben ein roter Flügel, der sich zur Freigabe um 45° hebt, dahinter eine Laterne, deren Licht durch die Blende scheint; auf Wunsch ein gelber Vorsignalflügel darunter und eine Leiter.",
    en: "A semaphore signal by the line: a lattice, timber or steel tube post with a red arm at the top that rises 45° to clear, a lamp behind it shining through the spectacle; optionally a yellow distant arm below and a ladder.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 3, max: 8, step: 0.1, default: 5.5, unit: "m",
      describe: { de: "Höhe des Masts: 3,5 m an einer kleinen Haltestelle, 5 bis 6 m an der Strecke, 8 m, wo der Flügel über eine Brücke hinweg zu sehen sein muss.", en: "Height of the post: 3.5 m at a small halt, 5 to 6 m along the line, 8 m where the arm must be seen over a bridge." } },
    arms: { type: "integer", label: { de: "Flügel", en: "Arms" }, min: 1, max: 2, default: 1,
      describe: { de: "Ein Hauptsignalflügel, oder dazu ein gelber Vorsignalflügel mit Fischschwanz etwa 1,5 m darunter (auf kurzen Masten näher).", en: "One home arm, or also a yellow distant arm with a fishtail about 1.5 m below it (closer on short posts)." } },
    armLength: { type: "number", label: { de: "Flügellänge", en: "Arm length" }, min: 0.8, max: 1.6, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Länge des Flügels vom Drehpunkt bis zur Spitze: 0,9 m an Nebenbahnen, 1,2 m üblich, 1,5 m an Hauptstrecken.", en: "Length of the arm from its pivot to the tip: 0.9 m on branch lines, 1.2 m usual, 1.5 m on main lines." } },
    post: { type: "choice", label: { de: "Mast", en: "Post" }, options: ["lattice", "timber", "tube"], default: "lattice",
      labels: { lattice: { de: "Gitterwerk", en: "Lattice" }, timber: { de: "Holz", en: "Timber" }, tube: { de: "Stahlrohr", en: "Steel tube" } },
      describe: { de: "Ein Gittermast aus Winkeleisen mit Streben, ein nach oben schmaler werdender Holzmast mit spitzer Kappe, oder ein Stahlrohr mit Kugel oben.", en: "A lattice post of angle irons with braces, a timber post tapering upwards with a pointed cap, or a steel tube with a ball on top." } },
    ladder: { type: "boolean", default: true, label: { de: "Leiter", en: "Ladder" },
      describe: { de: "Eine Leiter an der Rückseite bis unter den oberen Flügel, damit die Laterne gewartet werden kann.", en: "A ladder at the back up to just below the top arm, for looking after the lamp." } },
    color: { type: "color", label: { de: "Flügelfarbe", en: "Arm colour" }, default: "#b8282a",
      describe: { de: "Farbe des Hauptsignalflügels: Rot mit weißem Streifen ist üblich.", en: "Colour of the home arm: red with a white stripe is usual." } },
    distantColour: { type: "color", label: { de: "Vorsignalfarbe", en: "Distant arm colour" }, default: "#d8a820",
      describe: { de: "Farbe des Vorsignalflügels: Gelb mit schwarzem Winkel ist üblich.", en: "Colour of the distant arm: yellow with a black chevron is usual." } },
    postColour: { type: "color", label: { de: "Mastfarbe", en: "Post colour" }, default: "#d8d4cc",
      describe: { de: "Anstrich von Mast, Leiter und Laterne: Weißgrau, Dunkelgrau an Gittermasten in der Stadt.", en: "Paint of the post, ladder and lamp: off-white, dark grey on lattice posts in towns." } },
    light: { type: "color", label: { de: "Licht", en: "Light" }, default: "#ff4a30",
      describe: { de: "Farbe der Laterne durch die Blende: Rot für Halt, Grün #40d070 für Fahrt.", en: "Colour of the lamp through the spectacle: red for danger, green #40d070 for clear." } },
  },
  presets: {
    "branch-line": { label: { de: "Nebenbahn", en: "Branch line" }, values: { height: 4.5, armLength: 0.95, post: "timber", postColour: "#ece8de" } },
    "home-and-distant": { label: { de: "Haupt- und Vorsignal", en: "Home and distant" }, values: { height: 7, arms: 2, armLength: 1.4 } },
    halt: { label: { de: "Haltestelle", en: "Halt" }, values: { height: 3.5, armLength: 0.9, post: "tube", ladder: false, postColour: "#3a3e42" } },
  },
  rig: {
    arm: { label: { de: "Flügel", en: "Arm" }, type: "rotate", axis: [0, 0, -1], min: 0, max: 45 },
    distant: { label: { de: "Vorsignal", en: "Distant arm" }, type: "rotate", axis: [0, 0, -1], min: 0, max: 45 },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 6000, drawCalls: 6 },
  build(p) {
    const holz = p.post === "timber";
    const mast = holz ? material("wood", p.postColour) : material("metal", p.postColour);
    const licht = material("glow", p.light), t = new Parts(), H = p.height;
    // Half the width of the post at height y: the timber post tapers from 0.12 to 0.09 m
    const halb = (y: number) => (p.post === "lattice" ? 0.16 : holz ? 0.12 - (0.03 * y) / H : 0.09);

    if (p.post === "lattice") {
      // Four corner angles, each two flat legs, and zigzag braces on every face; a cap plate and a finial on top
      const w = 0.32, k = w / 2, b = 0.06, d = 0.006;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        t.box(mast, b, H, d, sx * (k - b / 2), H / 2, sz * (k - d / 2));
        t.box(mast, d, H, b, sx * (k - d / 2), H / 2, sz * (k - b / 2));
      }
      const n = Math.max(2, Math.round((H - 0.2) / 0.32)), ph = (H - 0.2) / n, lang = Math.hypot(w - b, ph);
      for (let i = 0; i < n; i++) {
        const y = 0.1 + (i + 0.5) * ph, a = Math.atan2(ph, w - b) * (i % 2 ? 1 : -1);
        for (const s of [-1, 1]) {
          t.add(mast, new BoxGeometry(lang, 0.035, d).rotateZ(a).translate(0, y, s * (k - d * 1.5)));
          t.add(mast, new BoxGeometry(d, 0.035, lang).rotateX(-a).translate(s * (k - d * 1.5), y, 0));
        }
      }
      t.box(mast, w + 0.04, 0.02, w + 0.04, 0, H + 0.01, 0);
      t.box(mast, w + 0.16, 0.03, w + 0.16, 0, 0.015, 0);
      t.add(mast, turned([[0.05, 0], [0.04, 0.04], [0.02, 0.08], [0.045, 0.14], [0.03, 0.19], [0.001, 0.22]], 12, 0, H + 0.02, 0));
    } else if (holz) {
      // A tapered square timber with a pointed cap (four flat faces), set on a chamfered plinth
      const post = turned([[0.001, 0], [0.12 * Math.SQRT2, 0], [0.09 * Math.SQRT2, H], [0.001, H + 0.1]], 4).rotateY(Math.PI / 4).toNonIndexed();
      post.computeVertexNormals();
      t.add(mast, post);
      const sockel = turned([[0.001, 0], [0.2 * Math.SQRT2, 0], [0.2 * Math.SQRT2, 0.2], [0.15 * Math.SQRT2, 0.28], [0.001, 0.28]], 4).rotateY(Math.PI / 4).toNonIndexed();
      sockel.computeVertexNormals();
      t.add(mast, sockel);
    } else {
      // A steel tube flaring into a foot, a ball on top
      t.add(mast, turned([[0.001, 0], [0.22, 0], [0.22, 0.03], [0.14, 0.08], [0.1, 0.2], [0.09, 0.32], [0.09, H], [0.001, H]], 20));
      t.add(mast, new SphereGeometry(0.1, 16, 8).translate(0, H + 0.06, 0));
    }

    // Arms: the home arm under the top, the distant arm below it, far enough apart that their spectacles never touch
    const ya = H - 0.7, yd = ya - Math.max(0.9, Math.min(1.5, ya - 1.2)), R = 0.36;
    const arm = (name: "arm" | "distant", y: number) => {
      const zs = halb(y) + 0.06, zA = zs + 0.03, x0 = -0.08, x1 = x0 - p.armLength;
      // Spindle out of the post (fixed), the lamp beside the post behind the danger lens, on a bracket
      t.add(mast, new CylinderGeometry(0.025, 0.025, zA, 10).rotateX(Math.PI / 2).translate(0, y, zA / 2));
      const zl = zA - 0.03 - 0.09;
      t.box(mast, 0.18, 0.26, 0.18, R, y, zl);
      const dach = turned([[0.001, 0], [0.15, 0], [0.15, 0.015], [0.04, 0.08], [0.04, 0.14], [0.06, 0.15], [0.001, 0.17]], 4).rotateY(Math.PI / 4).toNonIndexed();
      dach.computeVertexNormals();
      t.add(mast, dach.translate(R, y + 0.13, zl));
      t.box(mast, R - halb(y) + 0.02, 0.05, 0.04, (R + halb(y)) / 2 - 0.01, y - 0.15, zl);
      t.box(mast, 0.04, 0.2, 0.04, R, y - 0.08, zl);
      t.add(licht, new CylinderGeometry(0.065, 0.065, 0.01, 20).rotateX(Math.PI / 2).translate(R, y, zl + 0.09 + 0.004));

      const m = t.moving(name, 0, y, zA), farbe = material("metal", name === "arm" ? p.color : p.distantColour);
      const streifen = material("metal", name === "arm" ? "#f0eee8" : "#1c1c1c");
      const platte = (s: Shape) => new ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }).translate(0, y, zA - 0.006);
      // The blade, wider at the tip, on a neck that runs into the hub; the distant arm has a fishtail notch
      const blatt = new Shape().moveTo(-0.03, -0.04).lineTo(x0, -0.1).lineTo(x1, -0.15);
      if (name === "distant") blatt.lineTo(x1 + 0.2, 0);
      blatt.lineTo(x1, 0.15).lineTo(x0, 0.1).lineTo(-0.03, 0.04).closePath();
      m.add(farbe, platte(blatt));
      // A hub on the spindle and the spectacle: two rings, danger at the lamp, clear 45° above it, on two spokes
      m.add(farbe, new CylinderGeometry(0.06, 0.06, 0.04, 16).rotateX(Math.PI / 2).translate(0, y, zA));
      for (const a of [0, Math.PI / 4]) {
        const cx = R * Math.cos(a), cy = R * Math.sin(a);
        const ring = new Shape().absarc(cx, cy, 0.1, 0, Math.PI * 2, false);
        ring.holes.push(new Path().absarc(cx, cy, 0.07, 0, Math.PI * 2, true));
        m.add(farbe, platte(ring));
        m.add(farbe, new BoxGeometry(R - 0.14, 0.04, 0.012).translate((R - 0.14) / 2 + 0.05, 0, 0).rotateZ(a).translate(0, y, zA));
      }
      // The home arm's white stripe, the distant arm's black chevron along its notch, on the front face
      const zf = zA + 0.006 + 0.0015;
      if (name === "arm") {
        const xs = x1 + 0.25, hs = 0.15 - (0.05 * 0.25) / p.armLength;
        m.add(streifen, new BoxGeometry(0.1, 2 * hs, 0.003).translate(xs, y, zf));
      } else {
        // Each leg from just inside the tip corner to 0.15 m behind the notch's vertex
        const l = Math.hypot(0.18, 0.13), a = Math.atan2(0.13, 0.18);
        for (const s of [-1, 1]) m.add(streifen, new BoxGeometry(l, 0.05, 0.003).rotateZ(-s * a).translate(x1 + 0.26, y + s * 0.065, zf));
      }
    };
    arm("arm", ya);
    if (p.arms === 2) arm("distant", yd);

    if (p.ladder) {
      // Stiles and rungs behind the post from the ground to below the top arm, held off the post by brackets
      const top = ya - 0.3, zb = -(halb(0) + 0.15);
      for (const s of [-1, 1]) t.box(mast, 0.05, top, 0.012, s * 0.2, top / 2, zb);
      for (let y = 0.3; y < top - 0.05; y += 0.3) t.add(mast, new CylinderGeometry(0.012, 0.012, 0.4, 6).rotateZ(Math.PI / 2).translate(0, y, zb));
      for (let y = 1.2; y < top; y += 1.5) for (const s of [-1, 1]) {
        const z0 = -halb(y) + 0.01;
        t.box(mast, 0.03, 0.03, z0 - zb, s * 0.2, y, (z0 + zb) / 2);
      }
    }
    return t.group();
  },
});
