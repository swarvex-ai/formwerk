import { ExtrudeGeometry, Path, Shape, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const kiln = defineAsset({
  id: "kiln", category: "architecture",
  title: { de: "Brennofen", en: "Kiln" },
  description: {
    de: "Ein runder gemauerter Brennofen für Töpferware: Feuerlöcher rund um den Fuß, ein Einsetztor vorn, Eisenreifen um die Wand und ein Schornstein auf der Kuppel oder ein Flaschenhals, für Töpfereien, Ziegeleien und Dörfer.",
    en: "A round brick kiln for firing pottery: fire mouths around the foot, a loading door at the front, iron hoops round the wall and a chimney on the dome or a bottle neck, for potteries, brickworks and villages.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 1.6, max: 4, step: 0.1, default: 2.4, unit: "m",
      describe: { de: "Äußerer Durchmesser der Wand am Fuß: 1,6 m bei einem kleinen Dorfofen, 2,4 m in einer Töpferei, 3,6 m in einer Manufaktur.", en: "Outer diameter of the wall at the foot: 1.6 m a small village kiln, 2.4 m a pottery workshop, 3.6 m a manufactory." } },
    height: { type: "number", label: { de: "Wandhöhe", en: "Wall height" }, min: 1.4, max: 3.2, step: 0.1, default: 1.8, unit: "m",
      describe: { de: "Höhe der Wand bis zum Ansatz von Kuppel oder Schulter: 1,4 m bei einem niedrigen Ofen, 1,8 m üblich, 3 m bei einem Flaschenofen.", en: "Height of the wall up to where the dome or shoulder starts: 1.4 m a low kiln, 1.8 m usual, 3 m a bottle kiln." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["beehive", "bottle"],
      labels: { beehive: { de: "Bienenkorb", en: "Beehive" }, bottle: { de: "Flasche", en: "Bottle" } }, default: "beehive",
      describe: { de: "Bienenkorb: gerade Wand mit flacher Kuppel und Schornstein darauf. Flasche: leicht bauchige Wand, die in einen Hals zuläuft wie bei den englischen Flaschenöfen.", en: "Beehive: a straight wall with a low dome and a chimney on top. Bottle: a slightly bellied wall that narrows into a neck like the English bottle kilns." } },
    mouths: { type: "number", label: { de: "Feuerlöcher", en: "Fire mouths" }, min: 1, max: 4, step: 1, default: 3,
      describe: { de: "Zahl der Feuerlöcher rund um den Fuß, jedes in einem kleinen gemauerten Vorbau; das Tor vorn bleibt frei: 1 bei einem kleinen Ofen, 3 üblich, 4 bei einem großen.", en: "Number of fire mouths round the foot, each in a small brick firebox; the door at the front stays clear: 1 on a small kiln, 3 usual, 4 on a large one." } },
    chimney: { type: "number", label: { de: "Schornstein", en: "Chimney" }, min: 0.3, max: 2.5, step: 0.1, default: 1,
      describe: { de: "Höhe von Schornstein oder Hals über Kuppel oder Schulter: 0,3 m ein kurzer Abzug, 1 m üblich, 2,5 m ein hoher Flaschenhals.", en: "Height of the chimney or neck above the dome or shoulder: 0.3 m a short vent, 1 m usual, 2.5 m a tall bottle neck." } },
    hoops: { type: "number", label: { de: "Eisenreifen", en: "Iron hoops" }, min: 0, max: 4, step: 1, default: 2,
      describe: { de: "Eisenreifen um die Wand, die sie beim Heizen zusammenhalten; sie sparen das Tor aus: 0 bei einem neuen Ofen, 2 üblich, 4 bei einem alten, rissigen.", en: "Iron hoops round the wall that hold it together when it heats; they leave out the door: 0 on a new kiln, 2 usual, 4 on an old cracked one." } },
    door: { type: "choice", label: { de: "Tor", en: "Door" }, options: ["bricked", "open"],
      labels: { bricked: { de: "Zugemauert", en: "Bricked up" }, open: { de: "Offen", en: "Open" } }, default: "bricked",
      describe: { de: "Das Einsetztor vorn: zum Brand zugemauert oder offen zum Ein- und Ausräumen.", en: "The loading door at the front: bricked up for a firing, or open for loading and unloading." } },
    fire: { type: "boolean", label: { de: "Feuer", en: "Fire" }, default: true,
      describe: { de: "Glut in den Feuerlöchern oder kalte, dunkle Löcher.", en: "Embers glowing in the fire mouths, or cold dark mouths." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#9a6048",
      describe: { de: "Farbe der Ziegel: roter Ziegel #9a6048, gelber Ziegel #c8a46a, rußiger Ziegel #5e4a40.", en: "Colour of the brick: red brick #9a6048, yellow brick #c8a46a, sooty brick #5e4a40." } },
  },
  presets: {
    workshop: { label: { de: "Töpferei", en: "Pottery workshop" }, values: { diameter: 2.4, height: 1.8, shape: "beehive", mouths: 3 } },
    "bottle-kiln": { label: { de: "Flaschenofen", en: "Bottle kiln" }, values: { diameter: 3.6, height: 3, shape: "bottle", mouths: 4, chimney: 2.2, hoops: 4, colour: "#c8a46a" } },
    village: { label: { de: "Dorfofen", en: "Village kiln" }, values: { diameter: 1.6, height: 1.4, mouths: 1, chimney: 0.5, hoops: 0, door: "open", fire: false } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 9000, drawCalls: 4 },
  build(p) {
    // Drawn solid but hollow inside: an effective density for walls about 0.4 m thick
    const ziegel = material("stone", p.colour, 1, 1100, { moss: 0 });
    const dunkel = material("stone", "#2a2422", 4, undefined, { moss: 0 });
    const glut = p.fire ? material("glow", "#ff7a2a") : dunkel;
    const eisen = material("iron", "#3a3634", 2, undefined, { rust: 0.5 });
    const t = new Parts();

    const R = p.diameter / 2, H = p.height, bottle = p.shape === "bottle";
    const rc = Math.min(0.45, 0.1 + 0.12 * R); // chimney or neck radius
    // The wall radius at height y (bottle: a slight belly at a third of the wall)
    const wall = (y: number) => bottle ? R * (1 + 0.05 * Math.sin(Math.PI * Math.min(1, y / H))) : R;

    // 1. Body: wall, dome or shoulder, chimney or neck with a lip, closed at the top
    const prof: [number, number][] = [[0, 0]];
    for (let i = 0; i <= 8; i++) prof.push([wall((i / 8) * H), (i / 8) * H]);
    let top: number;
    if (bottle) {
      // the shoulder narrows from the wall to the neck over 0.9 R
      const s = 0.9 * R;
      for (let i = 1; i <= 10; i++) { const u = i / 10; prof.push([rc + (R - rc) * (0.5 + 0.5 * Math.cos(Math.PI * u)), H + s * u]); }
      top = H + s + p.chimney;
    } else {
      const d = 0.45 * R, aEnd = Math.acos(rc / R);
      for (let i = 1; i <= 10; i++) { const a = (i / 10) * aEnd; prof.push([R * Math.cos(a), H + d * Math.sin(a)]); }
      top = H + d * Math.sin(aEnd) + p.chimney;
    }
    prof.push([rc, top], [rc + 0.05, top], [rc + 0.05, top + 0.1], [0, top + 0.1]);
    t.add(ziegel, turned(prof, 40));

    // An arched hole of width w and height h with its sill at y0, as a shape in x/y
    const arch = (s: Shape | Path, w: number, h: number, y0: number) => {
      const yA = y0 + h - w / 2;
      s.moveTo(-w / 2, y0); s.lineTo(w / 2, y0); s.lineTo(w / 2, yA); s.absarc(0, yA, w / 2, 0, Math.PI, false); s.closePath();
    };
    const plate = (w: number, h: number, y0: number, depth: number) => {
      const s = new Shape(); arch(s, w, h, y0);
      return new ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 10 });
    };

    // 2. Door at the front: a brick frame proud of the wall around an arched opening, bricked up or open and dark
    const dw = Math.min(0.8, 0.45 * R), dh = Math.min(1.5, 0.75 * H), fr = 0.12;
    let rMax = 0; for (let i = 0; i <= 8; i++) rMax = Math.max(rMax, wall((i / 8) * (dh + fr)));
    const sag = rMax - Math.sqrt(rMax * rMax - (dw / 2 + fr) ** 2);
    const z0 = rMax - sag - 0.12, z1 = rMax + 0.08;
    const frame = new Shape();
    frame.moveTo(-dw / 2 - fr, 0); frame.lineTo(dw / 2 + fr, 0); frame.lineTo(dw / 2 + fr, dh + fr); frame.lineTo(-dw / 2 - fr, dh + fr); frame.closePath();
    const hole = new Path(); arch(hole, dw, dh, 0); frame.holes.push(hole);
    t.add(ziegel, new ExtrudeGeometry(frame, { depth: z1 - z0, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, z0));
    // the plate stands just in front of the wall, so the frame shows as a reveal around it
    if (p.door === "bricked") t.add(ziegel, plate(dw, dh, 0, 0.04).translate(0, 0, rMax - 0.01));
    else t.add(dunkel, plate(dw, dh, 0, 0.02).translate(0, 0, rMax));

    // 3. Fire mouths: a brick firebox on the foot with an arched mouth, spread evenly round the back, the door clear
    const fw = 0.5, fh = 0.6, fd = 0.35, mw = 0.3, mh = 0.34;
    for (let i = 0; i < p.mouths; i++) {
      const a = Math.PI + (i - (p.mouths - 1) / 2) * ((2 * Math.PI) / (p.mouths + 1));
      const rf = wall(fh / 2), zf = rf - 0.15 + (fd + 0.15) / 2;
      t.add(ziegel, rounded(fw, fh, fd + 0.15, 0.02, 0, fh / 2, zf).rotateY(a));
      t.add(glut, plate(mw, mh, 0.08, 0.02).translate(0, 0, rf + fd - 0.01).rotateY(a));
    }

    // 4. Iron hoops round the wall above the fireboxes, each with a gap over the door frame
    for (let k = 0; k < p.hoops; k++) {
      const y = fh + 0.15 + ((k + 0.5) * (H - fh - 0.25)) / p.hoops;
      const r = wall(y) + 0.012;
      const gap = y < dh + fr + 0.05 ? 2 * Math.asin(Math.min(1, (dw / 2 + fr + 0.04) / r)) : 0;
      t.add(eisen, new TorusGeometry(r, 0.025, 4, 48, 2 * Math.PI - gap).rotateZ(Math.PI / 2 + gap / 2).rotateX(Math.PI / 2).translate(0, y, 0));
    }

    return t.group();
  },
});
