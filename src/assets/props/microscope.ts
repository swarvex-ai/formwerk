import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Shape, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const microscope = defineAsset({
  id: "microscope", category: "props",
  title: { de: "Mikroskop", en: "Microscope" },
  description: {
    de: "Ein Lichtmikroskop für Labore, Klassenzimmer und Arbeitszimmer: Fuß, gebogenes Stativ, Objekttisch mit Klemmen und Objektträger, ein Revolver mit bis zu vier Objektiven und ein gerades oder schräges Okular; darunter ein Spiegel oder eine Lampe. Der Tubus fährt als bewegliches Teil „focus“ zum Scharfstellen nach oben.",
    en: "A light microscope for labs, classrooms and studies: a foot, a curved arm, a stage with clips and a slide, a nosepiece with up to four objectives and a straight or inclined eyepiece; below the stage a mirror or a lamp. The tube rises as the movable part \"focus\" to bring the slide into focus.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.22, max: 0.45, step: 0.01, default: 0.33, unit: "m",
      describe: { de: "Höhe bis zum Okular, das ganze Mikroskop wächst mit: 0,24 m ein kleines Kindermikroskop, 0,33 m ein Schulmikroskop, 0,42 m ein großes Labormikroskop.", en: "Height up to the eyepiece; the whole microscope grows with it: 0.24 m a small children's microscope, 0.33 m a school microscope, 0.42 m a large lab microscope." } },
    objectives: { type: "integer", label: { de: "Objektive", en: "Objectives" }, min: 1, max: 4, default: 3,
      describe: { de: "Wie viele Objektive am Revolver hängen, jedes länger als das vorige; freie Plätze tragen eine Kappe: 1 ein einfaches Mikroskop, 3 üblich in der Schule, 4 im Labor.", en: "How many objectives hang on the nosepiece, each longer than the one before; free places carry a cap: 1 a simple microscope, 3 usual at school, 4 in a lab." } },
    head: { type: "choice", label: { de: "Kopf", en: "Head" }, options: ["straight", "inclined"], default: "straight",
      labels: { straight: { de: "gerade", en: "straight" }, inclined: { de: "schräg", en: "inclined" } },
      describe: { de: "Gerade: das Okular sitzt oben auf dem Tubus wie bei alten Mikroskopen; schräg: ein Kopf oben lenkt das Okular um 45° zum Betrachter, wie bei heutigen Schulmikroskopen.", en: "Straight: the eyepiece sits on top of the tube as on old microscopes; inclined: a head at the top turns the eyepiece 45° towards the viewer, as on today's school microscopes." } },
    foot: { type: "choice", label: { de: "Fuß", en: "Foot" }, options: ["horseshoe", "block"], default: "horseshoe",
      labels: { horseshoe: { de: "Hufeisen", en: "horseshoe" }, block: { de: "Block", en: "block" } },
      describe: { de: "Hufeisen: ein gegossener Fuß, vorn offen, wie bei alten Mikroskopen; Block: ein flacher, rechteckiger Fuß mit runden Kanten.", en: "Horseshoe: a cast foot open at the front, as on old microscopes; block: a flat rectangular foot with rounded edges." } },
    light: { type: "choice", label: { de: "Licht", en: "Light" }, options: ["mirror", "lamp"], default: "mirror",
      labels: { mirror: { de: "Spiegel", en: "mirror" }, lamp: { de: "Lampe", en: "lamp" } },
      describe: { de: "Was unter dem Tisch das Licht nach oben schickt: ein runder, schräg gestellter Spiegel in einer Gabel oder eine kleine Lampe mit Glas oben.", en: "What sends the light up from below the stage: a round tilted mirror in a fork, or a small lamp with a glass on top." } },
    slide: { type: "boolean", label: { de: "Objektträger", en: "Slide" }, default: true,
      describe: { de: "An: ein gläserner Objektträger mit Deckglas liegt unter den Klemmen auf dem Tisch. Aus: der Tisch ist leer.", en: "On: a glass slide with a cover slip lies under the clips on the stage. Off: the stage is empty." } },
    colour: { type: "color", label: { de: "Lack", en: "Paint" }, default: "#23252b",
      describe: { de: "Farbe von Fuß, Stativ und Tisch: #23252b schwarz lackiert wie früher, #e6e1d4 cremeweiß wie heute, #2f4f7a blau.", en: "Colour of the foot, arm and stage: #23252b black paint as in the old days, #e6e1d4 off-white as today, #2f4f7a blue." } },
    metal: { type: "color", label: { de: "Metall", en: "Metal" }, default: "#b8913a",
      describe: { de: "Farbe von Tubus, Objektiven, Knöpfen und Klemmen: #b8913a Messing, #c4c8cc Chrom, #2a2c30 schwarz.", en: "Colour of the tube, objectives, knobs and clips: #b8913a brass, #c4c8cc chrome, #2a2c30 black." } },
  },
  presets: {
    classic: { label: { de: "Altes Messingmikroskop", en: "Old brass microscope" }, values: { objectives: 3, head: "straight", foot: "horseshoe", light: "mirror", colour: "#23252b", metal: "#b8913a" } },
    school: { label: { de: "Schulmikroskop", en: "School microscope" }, values: { height: 0.36, objectives: 3, head: "inclined", foot: "block", light: "lamp", colour: "#e6e1d4", metal: "#c4c8cc" } },
    lab: { label: { de: "Labormikroskop", en: "Lab microscope" }, values: { height: 0.42, objectives: 4, head: "inclined", foot: "block", light: "lamp", colour: "#2a2c30", metal: "#c4c8cc" } },
    kids: { label: { de: "Kindermikroskop", en: "Children's microscope" }, values: { height: 0.24, objectives: 1, head: "straight", foot: "block", light: "mirror", slide: false, colour: "#2f4f7a", metal: "#c4c8cc" } },
  },
  rig: { focus: { label: { de: "Scharfstellen", en: "Focus" }, type: "slide", axis: [0, 1, 0], min: 0, max: 0.05 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    // Four draw calls: the painted stand, the metal parts on it, the glass (slide, mirror, lamp glass), the moving tube.
    // Stand and tube are drawn solid but are hollow castings and thin tubes: effective densities for their mass
    const lack = material("paint", p.colour, 1, 4000), metall = material("metal", p.metal, 1, 2500), glas = material("plastic", "#cfe2e8", 1, 2500);
    const t = new Parts();
    // Every size below is for a 0.33 m microscope and grows with k
    const k = p.height / 0.33;
    const yF = 0.024 * k, yS = 0.105 * k, yST = yS + 0.007 * k, zA = 0.015 * k;

    // Foot
    if (p.foot === "block") {
      t.add(lack, rounded(0.13 * k, yF, 0.17 * k, 0.006 * k, 0, yF / 2, -0.02 * k));
    } else {
      // A horseshoe open to the front: an outer arc round the back, the two legs forward, an inner arc back again
      const zc = -0.03 * k, zf = 0.07 * k, ro = 0.075 * k, ri = 0.035 * k, n = 14, punkte: [number, number][] = [];
      for (let i = 0; i <= n; i++) { const w = Math.PI + (i / n) * Math.PI; punkte.push([ro * Math.cos(w), zc + ro * Math.sin(w)]); }
      punkte.push([ro, zf], [ri, zf]);
      for (let i = 0; i <= n; i++) { const w = (i / n) * Math.PI; punkte.push([ri * Math.cos(w), zc - ri * Math.sin(w)]); }
      punkte.push([-ri, zf], [-ro, zf]);
      // Shape y is −z: after rotateX(−90°) the shape lies on the floor and the extrusion rises along y
      const form = new Shape(); punkte.forEach(([x, z], i) => (i ? form.lineTo(x, -z) : form.moveTo(x, -z)));
      const b = 0.003 * k;
      t.add(lack, new ExtrudeGeometry(form, { depth: yF - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 1 }).rotateX(-Math.PI / 2).translate(0, b, 0));
    }

    // Pillar from the foot to the stage, a joint under the stage, the stage, and the curved arm up to the tube
    t.add(lack, rounded(0.03 * k, yS - yF + 0.004 * k, 0.028 * k, 0.004 * k, 0, (yS + yF) / 2, -0.06 * k));
    t.add(lack, new CylinderGeometry(0.014 * k, 0.014 * k, 0.034 * k, 18).rotateZ(Math.PI / 2).translate(0, yS + 0.003 * k, -0.062 * k));
    t.add(lack, rounded(0.11 * k, 0.007 * k, 0.11 * k, 0.003 * k, 0, yS + 0.0035 * k, -0.005 * k));
    // The arm in the y–z plane: shape x is −z, the extrusion runs along x across the arm
    const arm = new Shape(), a = (z: number, y: number) => [-z * k, y * k] as const;
    arm.moveTo(...a(-0.047, 0.107));
    arm.quadraticCurveTo(...a(-0.045, 0.17), ...a(-0.016, 0.195));
    arm.lineTo(...a(-0.016, 0.255));
    arm.quadraticCurveTo(...a(-0.03, 0.264), ...a(-0.05, 0.26));
    arm.quadraticCurveTo(...a(-0.09, 0.24), ...a(-0.085, 0.17));
    arm.quadraticCurveTo(...a(-0.082, 0.13), ...a(-0.075, 0.107));
    arm.closePath();
    const d = 0.026 * k, ab = 0.002 * k;
    t.add(lack, new ExtrudeGeometry(arm, { depth: d - 2 * ab, curveSegments: 8, bevelEnabled: true, bevelSize: ab, bevelThickness: ab, bevelOffset: -ab, bevelSegments: 1 })
      .translate(0, 0, -d / 2 + ab).rotateY(Math.PI / 2));

    // Focus knobs on both sides of the arm: a large coarse knob and a small fine knob on shafts through it
    for (const s of [-1, 1]) {
      t.add(metall, knopf(0.016 * k, 0.008 * k).translate(s * 0.022 * k, 0.205 * k, -0.045 * k));
      t.add(metall, knopf(0.009 * k, 0.006 * k).translate(s * 0.019 * k, 0.15 * k, -0.068 * k));
    }
    t.add(metall, new CylinderGeometry(0.004 * k, 0.004 * k, 0.04 * k, 8).rotateZ(Math.PI / 2).translate(0, 0.205 * k, -0.045 * k));
    t.add(metall, new CylinderGeometry(0.003 * k, 0.003 * k, 0.034 * k, 8).rotateZ(Math.PI / 2).translate(0, 0.15 * k, -0.068 * k));

    // Stage clips: spring strips from posts at the back, lying on the slide (or on the stage when there is none)
    const yK = yST + (p.slide ? 0.0012 * k : 0) + 0.00075 * k;
    for (const s of [-1, 1]) {
      t.add(metall, new BoxGeometry(0.008 * k, 0.0015 * k, 0.042 * k).translate(s * 0.032 * k, yK, -0.012 * k));
      t.add(metall, new CylinderGeometry(0.003 * k, 0.003 * k, yK - yST + 0.004 * k, 10).translate(s * 0.032 * k, (yK + yST) / 2 + 0.002 * k, -0.033 * k));
    }
    // The light through the stage: a glass disc in a ring on top, a condenser under the stage
    t.add(glas, new CylinderGeometry(0.008 * k, 0.008 * k, 0.001 * k, 20).translate(0, yST + 0.0003 * k, zA));
    t.add(metall, turned([[0.001, -0.014 * k], [0.008 * k, -0.014 * k], [0.014 * k, -0.012 * k], [0.014 * k, -0.002 * k], [0.01 * k, 0], [0.001, 0]], 20, 0, yS, zA));
    if (p.slide) {
      t.add(glas, new BoxGeometry(0.076 * k, 0.0012 * k, 0.026 * k).translate(0, yST + 0.0006 * k, zA));
      t.add(glas, new BoxGeometry(0.02 * k, 0.0005 * k, 0.02 * k).translate(0, yST + 0.0014 * k, zA));
    }

    // Light below the stage, held by a rod from the front of the pillar
    const yM = 0.058 * k;
    if (p.light === "mirror") {
      // A fork round the mirror with pins at its sides; the mirror tilts 35° towards the front, where the window is
      const zG = zA - 0.026 * k;
      t.add(metall, new CylinderGeometry(0.004 * k, 0.004 * k, zG + 0.046 * k, 8).rotateX(Math.PI / 2).translate(0, yM, (zG - 0.046 * k) / 2));
      t.add(metall, new BoxGeometry(0.049 * k, 0.004 * k, 0.004 * k).translate(0, yM, zG));
      for (const s of [-1, 1]) {
        t.add(metall, new BoxGeometry(0.003 * k, 0.006 * k, 0.026 * k).translate(s * 0.0225 * k, yM, zA - 0.013 * k));
        t.add(metall, new CylinderGeometry(0.0025 * k, 0.0025 * k, 0.006 * k, 8).rotateZ(Math.PI / 2).translate(s * 0.021 * k, yM, zA));
      }
      const kipp = (g: BufferGeometry) => g.rotateX((35 * Math.PI) / 180).translate(0, yM, zA);
      t.add(metall, kipp(turned([[0.001, -0.003 * k], [0.017 * k, -0.003 * k], [0.019 * k, -0.001 * k], [0.019 * k, 0.002 * k], [0.017 * k, 0.002 * k]], 24)));
      t.add(glas, kipp(new CylinderGeometry(0.017 * k, 0.017 * k, 0.001 * k, 24).translate(0, 0.0018 * k, 0)));
    } else {
      // A round lamp housing on the rod, with a glass on top under the condenser
      t.add(metall, new CylinderGeometry(0.004 * k, 0.004 * k, 0.045 * k, 8).rotateX(Math.PI / 2).translate(0, yM, -0.0235 * k));
      t.add(metall, turned([[0.001, -0.018 * k], [0.016 * k, -0.018 * k], [0.02 * k, -0.012 * k], [0.02 * k, 0.012 * k], [0.017 * k, 0.014 * k], [0.001, 0.014 * k]], 24, 0, yM, zA));
      t.add(glas, new CylinderGeometry(0.0145 * k, 0.0145 * k, 0.002 * k, 24).translate(0, yM + 0.0145 * k, zA));
    }

    // The tube with the nosepiece and the eyepiece, all one movable part sliding up along its rack on the arm
    const rohr = t.moving("focus", 0, 0, 0, { max: 0.035 * k });
    // Rack block between the arm and the tube
    rohr.add(metall, new BoxGeometry(0.018 * k, 0.05 * k, 0.018 * k).translate(0, 0.225 * k, -0.007 * k));
    // Nosepiece: a dome turning about a point behind the axis; slot 0 points forward and sits on the optical axis
    const e = 0.013 * k, zR = zA - e, yN = yST + 0.044 * k;
    rohr.add(metall, turned([[0.001, -0.004 * k], [0.018 * k, -0.004 * k], [0.022 * k, 0], [0.02 * k, 0.006 * k], [0.012 * k, 0.011 * k], [0.001, 0.012 * k]], 24, 0, yN, zR));
    for (let i = 0; i < 4; i++) {
      const w = (i * Math.PI) / 2, x = e * Math.sin(w), z = zR + e * Math.cos(w);
      if (i < p.objectives) {
        // Each objective longer than the one before: a knurled collar, a body and a narrower tip
        const l = (0.018 + 0.006 * i) * k;
        rohr.add(metall, turned([[0.001, -l], [0.004 * k, -l], [0.005 * k, -l + 0.003 * k], [0.005 * k, -l * 0.45], [0.0065 * k, -l * 0.4], [0.0065 * k, -0.004 * k], [0.0075 * k, -0.003 * k], [0.0075 * k, 0], [0.001, 0]], 14, x, yN - 0.004 * k, z));
      } else {
        rohr.add(metall, turned([[0.001, -0.003 * k], [0.0065 * k, -0.003 * k], [0.0065 * k, 0], [0.001, 0]], 12, x, yN - 0.004 * k, z));
      }
    }
    const y0 = yN + 0.008 * k, r = 0.016 * k;
    if (p.head === "straight") {
      // Body tube up to the drawtube, then the eyepiece with a collar and a dark eye lens
      const yT = 0.33 * k - 0.035 * k;
      rohr.add(metall, turned([[0.001, y0], [r + 0.001 * k, y0], [r + 0.001 * k, y0 + 0.008 * k], [r, y0 + 0.012 * k], [r, yT - 0.01 * k], [r + 0.0015 * k, yT - 0.008 * k], [r + 0.0015 * k, yT], [0.001, yT]], 24, 0, 0, zA));
      rohr.add(metall, okular(0.035 * k, k).translate(0, yT, zA));
    } else {
      // Body tube up to a head that turns the light 45° towards the viewer, then the eyepiece tube
      const yH = 0.33 * k - 0.058 * k;
      rohr.add(metall, turned([[0.001, y0], [r + 0.001 * k, y0], [r + 0.001 * k, y0 + 0.008 * k], [r, y0 + 0.012 * k], [r, yH], [0.001, yH]], 24, 0, 0, zA));
      rohr.add(metall, rounded(0.036 * k, 0.036 * k, 0.044 * k, 0.008 * k, 0, yH + 0.006 * k, zA + 0.004 * k));
      const schraeg = (g: BufferGeometry) => g.rotateX(Math.PI / 4).translate(0, yH + 0.006 * k, zA + 0.004 * k);
      rohr.add(metall, schraeg(turned([[0.001, 0], [0.013 * k, 0], [0.013 * k, 0.05 * k], [0.001, 0.05 * k]], 20)));
      rohr.add(metall, schraeg(okular(0.03 * k, k).translate(0, 0.05 * k, 0)));
    }
    return t.group();
  },
});

/** A knurled knob on a shaft along x: a disc with a rim and a small boss, centred at the origin. */
function knopf(r: number, w: number): BufferGeometry {
  return turned([[0.001, -w / 2], [r * 0.9, -w / 2], [r, -w / 3], [r, w / 3], [r * 0.9, w / 2], [r * 0.4, w / 2], [r * 0.4, w / 2 + r * 0.25], [0.001, w / 2 + r * 0.25]], 20).rotateZ(-Math.PI / 2);
}

/** An eyepiece of length l standing at the origin: a barrel, a collar and an eye cup with a sunken lens. */
function okular(l: number, k: number): BufferGeometry {
  return turned([[0.001, 0], [0.0105 * k, 0], [0.0105 * k, l - 0.012 * k], [0.013 * k, l - 0.01 * k], [0.013 * k, l], [0.009 * k, l], [0.008 * k, l - 0.003 * k], [0.001, l - 0.003 * k]], 20);
}
