import { BoxGeometry, CylinderGeometry, TorusGeometry } from "three";
import { material, grained } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const honeyExtractor = defineAsset({
  id: "honey-extractor", category: "props",
  title: { de: "Honigschleuder", en: "Honey extractor" },
  description: {
    de: "Eine Honigschleuder für Imkereien und Höfe: ein offener Blechkessel auf drei Beinen mit Quetschhahn unten vorn, darin ein Korb mit Waben in Holzrähmchen, den eine Kurbel auf der Traverse oben dreht; Korb und Kurbel drehen sich als bewegliches Teil „reel“.",
    en: "A honey extractor for apiaries and farms: an open metal drum on three legs with a honey gate low at the front, holding a reel of honeycomb in wooden frames that a crank on the crossbar turns; reel and crank turn as the movable part \"reel\".",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.4, max: 0.7, step: 0.02, default: 0.5, unit: "m",
      describe: { de: "Durchmesser des Kessels: 0,4 m eine kleine Schleuder für zwei, drei Waben, 0,5 m üblich, 0,7 m eine große Radialschleuder für viele Völker.", en: "Diameter of the drum: 0.4 m a small extractor for two or three frames, 0.5 m usual, 0.7 m a large radial extractor for many hives." } },
    height: { type: "number", label: { de: "Kesselhöhe", en: "Drum height" }, min: 0.5, max: 0.9, step: 0.02, default: 0.66, unit: "m",
      describe: { de: "Höhe des Kessels ohne Beine: 0,5 m niedrig, 0,66 m üblich, 0,9 m ein hoher Kessel mit viel Platz für Honig unter dem Korb.", en: "Height of the drum without the legs: 0.5 m low, 0.66 m usual, 0.9 m a tall drum with plenty of room for honey below the reel." } },
    legs: { type: "number", label: { de: "Beinhöhe", en: "Leg height" }, min: 0.15, max: 0.5, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Wie hoch der Kesselboden über dem Boden steht: 0,15 m für eine flache Schüssel unter dem Hahn, 0,3 m für einen Eimer, 0,5 m für einen hohen Abfüllkübel.", en: "How high the bottom of the drum stands above the floor: 0.15 m for a shallow bowl under the gate, 0.3 m for a bucket, 0.5 m for a tall settling tank." } },
    frames: { type: "number", label: { de: "Waben", en: "Frames" }, min: 2, max: 12, step: 1, default: 4,
      describe: { de: "Wie viele Wabenrähmchen im Korb stehen: 2 bis 4 in einer kleinen Tangentialschleuder, 8 bis 12 in einer Radialschleuder.", en: "How many honeycomb frames stand in the reel: 2 to 4 in a small tangential extractor, 8 to 12 in a radial one." } },
    layout: { type: "choice", label: { de: "Anordnung", en: "Layout" }, options: ["tangential", "radial"], labels: { tangential: { de: "Tangential", en: "Tangential" }, radial: { de: "Radial", en: "Radial" } }, default: "tangential",
      describe: { de: "Tangential: die Waben stehen flach im Kreis vor einem Drahtgitter und zeigen mit einer Seite nach außen; radial: sie stehen wie Speichen von der Achse nach außen.", en: "Tangential: the frames stand flat in a ring against a wire screen, one face turned outwards; radial: they stand like spokes from the shaft outwards." } },
    gate: { type: "boolean", label: { de: "Hahn", en: "Gate" }, default: true,
      describe: { de: "Ein Quetschhahn mit Hebel unten vorn am Kessel, aus dem der Honig in den Eimer läuft; aus für einen Kessel ohne Auslauf.", en: "A honey gate with a lever low at the front of the drum, from which the honey runs into the bucket; off for a drum without an outlet." } },
    colour: { type: "color", label: { de: "Blech", en: "Metal" }, default: "#c4c8cc",
      describe: { de: "Farbe von Kessel, Beinen, Traverse und Korb: Edelstahl #c4c8cc, verzinktes Blech #9ea4a8, weiß lackiert #e4e2dc.", en: "Colour of the drum, legs, crossbar and reel: stainless steel #c4c8cc, galvanised metal #9ea4a8, painted white #e4e2dc." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#c8a070",
      describe: { de: "Farbe der Holzrähmchen: helles Fichtenholz #c8a070, nachgedunkelt #9a7448.", en: "Colour of the wooden frames: light pine #c8a070, aged #9a7448." } },
    comb: { type: "color", label: { de: "Wabe", en: "Comb" }, default: "#d8a030",
      describe: { de: "Farbe der verdeckelten Waben: Frühjahrshonig #e0b848, Sommerhonig #d8a030, dunkler Waldhonig #9a5a1a.", en: "Colour of the capped comb: spring honey #e0b848, summer honey #d8a030, dark forest honey #9a5a1a." } },
  },
  presets: {
    tangential: { label: { de: "Tangentialschleuder", en: "Tangential extractor" }, values: { diameter: 0.5, frames: 4, layout: "tangential" } },
    small: { label: { de: "Kleine Schleuder", en: "Small extractor" }, values: { diameter: 0.4, height: 0.56, legs: 0.22, frames: 3, layout: "tangential", comb: "#e0b848" } },
    radial: { label: { de: "Radialschleuder", en: "Radial extractor" }, values: { diameter: 0.66, height: 0.8, legs: 0.36, frames: 10, layout: "radial", comb: "#9a5a1a", wood: "#9a7448" } },
  },
  rig: { reel: { label: { de: "Korb", en: "Reel" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    const blech = material("metal", p.colour, 2), holz = material("wood", p.wood, 3, undefined, { grain: "part" }), wabe = material("paint", p.comb, 1);
    const t = new Parts(), seg = 40;
    const R = p.diameter / 2, H = p.height, y0 = p.legs, top = y0 + H, w = 0.002;

    // Drum: a rounded heel, a straight wall, a thin wall back down inside to a floor 1 cm above the outer bottom
    const k = 0.02, kessel: [number, number][] = [[0, y0], [R - k, y0]];
    for (let i = 1; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; kessel.push([R - k + k * Math.sin(a), y0 + k - k * Math.cos(a)]); }
    kessel.push([R, top], [R - w, top], [R - w, y0 + 0.01 + k], [R - k, y0 + 0.01], [0, y0 + 0.01]);
    t.add(blech, turned(kessel, seg));
    // A rolled rim on top and two stiffening beads round the wall
    t.add(blech, new TorusGeometry(R, 0.006, 6, seg).rotateX(Math.PI / 2).translate(0, top, 0));
    for (const f of [0.3, 0.62]) t.add(blech, new TorusGeometry(R, 0.004, 4, seg).rotateX(Math.PI / 2).translate(0, y0 + f * H, 0));

    // Three tube legs, one at the back and two at the front corners, splayed out to round feet, each welded to the wall up to a third
    const yl = y0 + 0.3 * H, rl = 0.014;
    for (const a of [Math.PI, Math.PI / 3, -Math.PI / 3]) {
      const s = Math.sin(a), c = Math.cos(a), r0 = R + rl, r1 = R + 0.05, l = Math.hypot(yl, r1 - r0), tip = Math.atan2(r1 - r0, yl);
      t.add(blech, new CylinderGeometry(rl, rl, l, 10).translate(0, l / 2, 0).rotateX(tip).rotateY(a + Math.PI).translate(r1 * s, 0, r1 * c));
      t.add(blech, new CylinderGeometry(0.03, 0.034, 0.008, 14).translate(r1 * s, 0.004, r1 * c));
    }

    // Honey gate low at the front: a short spout through the wall, a square valve body with an opening underneath and a lever
    if (p.gate) {
      const yg = y0 + 0.04, zg = R + 0.05;
      t.add(blech, new CylinderGeometry(0.018, 0.018, 0.06, 14).rotateX(Math.PI / 2).translate(0, yg, R + 0.02));
      t.add(blech, rounded(0.06, 0.07, 0.04, 0.006, 0, yg - 0.005, zg + 0.012));
      t.add(blech, new CylinderGeometry(0.014, 0.018, 0.02, 12).translate(0, yg - 0.05, zg + 0.012));
      t.add(blech, rounded(0.012, 0.12, 0.008, 0.003, 0, yg + 0.09, zg + 0.03));
      t.add(blech, rounded(0.03, 0.016, 0.012, 0.004, 0, yg + 0.15, zg + 0.03));
    }

    // Crossbar over the rim along x, with a round gear housing in its middle
    t.add(blech, rounded(2 * R + 0.04, 0.016, 0.05, 0.004, 0, top + 0.014, 0));
    t.add(blech, turned([[0, top + 0.022], [0.05, top + 0.022], [0.05, top + 0.06], [0.044, top + 0.07], [0, top + 0.07]], 24));

    // The reel turns about the shaft: shaft, crank, arms, rings and the frames of comb
    const reel = t.moving("reel", 0, y0, 0);
    const fh = Math.min(0.24, H - 0.2), yf1 = top - 0.06, yf0 = yf1 - fh, rc = R - 0.035, n = p.frames;
    reel.add(blech, new CylinderGeometry(0.012, 0.012, top + 0.1 - (y0 + 0.03), 12).translate(0, (y0 + 0.03 + top + 0.1) / 2, 0));
    // Crank on top: an arm along x and an upright turned handle
    const ya = top + 0.09, la = Math.min(0.2, R);
    reel.add(blech, rounded(la + 0.03, 0.012, 0.03, 0.004, la / 2, ya, 0));
    reel.add(blech, turned([[0.012, 0], [0.016, 0.02], [0.018, 0.07], [0.015, 0.1], [0.008, 0.11], [0, 0.112]], 12).translate(la, ya + 0.006, 0));

    // One frame of comb lying in a vertical plane: wooden bars round a comb panel, width across, centred at (cx, cz), facing angle a
    const rahmen = (wf: number, a: number, cx: number, cz: number) => {
      const s = Math.sin(a), c = Math.cos(a), d = 0.022, b = 0.02;
      const put = (g: BoxGeometry) => g.rotateY(a).translate(cx, 0, cz);
      for (const y of [yf0 + b / 2, yf1 - b / 2]) reel.add(holz, put(grained(new BoxGeometry(wf, b, d).translate(0, y, 0), "x")));
      for (const x of [-(wf - b) / 2, (wf - b) / 2]) reel.add(holz, put(grained(new BoxGeometry(b, fh - 2 * b, d).translate(x, (yf0 + yf1) / 2, 0), "y")));
      reel.add(wabe, put(new BoxGeometry(wf - 2 * b, fh - 2 * b, 0.018).translate(0, (yf0 + yf1) / 2, 0)));
      return { s, c };
    };
    if (p.layout === "tangential") {
      // Frames as chords of a circle just inside the wall, each against a wire screen on its outer face
      const rf = Math.max(rc * Math.cos(Math.PI / n), 0.09), wf = 2 * Math.sqrt(rc * rc - rf * rf) * 0.92 - 0.02;
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) / n) * 2 * Math.PI, { s, c } = rahmen(wf, a, rf * Math.sin(a), rf * Math.cos(a));
        const ro = rf + 0.016;
        for (let j = 0; j <= 4; j++) {
          const u = (j / 4 - 0.5) * (wf - 0.01);
          reel.add(blech, new CylinderGeometry(0.0015, 0.0015, fh, 4).translate(ro * s + u * c, (yf0 + yf1) / 2, ro * c - u * s));
        }
        // Arms from the shaft to the screen, top and bottom
        for (const y of [yf0 - 0.008, yf1 + 0.008]) reel.add(blech, new BoxGeometry(0.012, 0.006, ro).translate(0, y, ro / 2).rotateY(a));
      }
      for (const y of [yf0 - 0.008, yf1 + 0.008]) reel.add(blech, new TorusGeometry(Math.hypot(rf + 0.016, wf / 2), 0.003, 4, seg).rotateX(Math.PI / 2).translate(0, y, 0));
    } else {
      // Frames like spokes from a hub out to the wall, held by arms top and bottom and a ring round their outer ends
      const r0 = Math.max(0.04, (0.034 * n) / (2 * Math.PI)), wf = rc - r0;
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) / n) * 2 * Math.PI, rm = (r0 + rc) / 2;
        rahmen(wf, a + Math.PI / 2, rm * Math.sin(a), rm * Math.cos(a));
        for (const y of [yf0 - 0.008, yf1 + 0.008]) reel.add(blech, new BoxGeometry(0.006, 0.006, rc).translate(0, y, rc / 2).rotateY(a));
      }
      for (const y of [yf0 - 0.008, yf1 + 0.008]) reel.add(blech, new TorusGeometry(rc + 0.004, 0.003, 4, seg).rotateX(Math.PI / 2).translate(0, y, 0));
    }

    return t.group();
  },
});
