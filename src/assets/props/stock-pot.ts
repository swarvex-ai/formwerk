import { CylinderGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const stockPot = defineAsset({
  id: "stock-pot", category: "props",
  title: { de: "Suppentopf", en: "Stock pot" },
  description: {
    de: "Ein hoher Suppentopf für Nudelbars, Großküchen und Lager: eine gerade Wand mit gerolltem Rand, zwei Griffe an den Seiten, ein Deckel mit Knauf, der nach oben gleitet (bewegliches Teil „lid“), Brühe bis zur gewählten Höhe, wahlweise ein Zapfhahn vorn und ein runder Gasbrenner darunter.",
    en: "A tall stock pot for noodle bars, canteens and camps: a straight wall with a rolled rim, two handles on the sides, a lid with a knob that slides up (movable part \"lid\"), broth up to the chosen level, a tap at the front if you like and a round gas burner underneath.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.2, max: 0.6, step: 0.01, default: 0.36, unit: "m",
      describe: { de: "Innendurchmesser des Topfes: 0,2 m ein kleiner Topf für den Herd, 0,36 m ein Suppentopf mit gut 35 Litern, 0,6 m ein Kessel für eine Großküche.", en: "Inner diameter of the pot: 0.2 m a small pot for the stove, 0.36 m a stock pot of about 35 litres, 0.6 m a canteen kettle." } },
    depth: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.7, max: 1.3, step: 0.01, default: 1,
      describe: { de: "Höhe der Wand als Anteil des Durchmessers: 0,7 ein flacher Bräter, 1 der übliche Suppentopf, so hoch wie breit, 1,3 ein hoher Nudeltopf.", en: "Height of the wall as a share of the diameter: 0.7 a shallow braiser, 1 the usual stock pot as tall as it is wide, 1.3 a tall noodle pot." } },
    handles: { type: "choice", label: { de: "Griffe", en: "Handles" }, options: ["loops", "lugs"], default: "loops",
      labels: { loops: { de: "Bügel", en: "Loops" }, lugs: { de: "Laschen", en: "Lugs" } },
      describe: { de: "Bügel sind zwei runde Griffe aus Stahldraht unter dem Rand, Laschen zwei flache, gegossene Griffe, die waagerecht abstehen.", en: "Loops are two round handles of steel rod under the rim, lugs two flat cast handles that stand out level." } },
    broth: { type: "number", label: { de: "Füllstand", en: "Broth level" }, min: 0, max: 0.9, step: 0.05, default: 0.7,
      describe: { de: "Wie hoch die Brühe im Topf steht, als Anteil der Wandhöhe; man sieht sie, wenn der Deckel oben ist: 0 leer, 0,7 üblich, 0,9 fast voll.", en: "How high the broth stands in the pot, as a share of the wall height; it shows when the lid is up: 0 empty, 0.7 usual, 0.9 nearly full." } },
    tap: { type: "boolean", label: { de: "Zapfhahn", en: "Tap" }, default: false,
      describe: { de: "Ein Zapfhahn vorn unten an der Wand mit einem Hebel, um Brühe abzulassen, wie an großen Töpfen in Nudelbars.", en: "A tap low on the front of the wall with a lever for drawing off broth, as on large pots in noodle bars." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Stand" }, options: ["none", "burner"], default: "none",
      labels: { none: { de: "Ohne", en: "None" }, burner: { de: "Gasbrenner", en: "Gas burner" } },
      describe: { de: "Ohne steht der Topf auf dem Boden oder dem Herd; der Gasbrenner ist ein niedriger runder Hocker aus Gusseisen, 0,14 m hoch, mit Brennerkopf, drei Topfstützen und einem Gasknopf vorn.", en: "None stands the pot on the floor or the stove; the gas burner is a low round cast iron stool 0.14 m tall with a burner head, three pot supports and a gas knob at the front." } },
    colour: { type: "color", label: { de: "Topf", en: "Pot" }, default: "#b9bdc1",
      describe: { de: "Farbe von Topf und Deckel: Edelstahl #b9bdc1, Aluminium #a7a9ab, rotes Email #a83a30.", en: "Colour of the pot and the lid: stainless steel #b9bdc1, aluminium #a7a9ab, red enamel #a83a30." } },
    brothColour: { type: "color", label: { de: "Brühe", en: "Broth" }, default: "#d8b98a",
      describe: { de: "Farbe der Brühe: trübe Schweinebrühe #d8b98a, Miso #a8743a, Sojabrühe #6e4320.", en: "Colour of the broth: cloudy pork broth #d8b98a, miso #a8743a, soy broth #6e4320." } },
  },
  presets: {
    ramen: { label: { de: "Ramenküche", en: "Ramen kitchen" }, values: { diameter: 0.5, depth: 1.1, stand: "burner", tap: true, broth: 0.8 } },
    kitchen: { label: { de: "Küche", en: "Kitchen" }, values: { diameter: 0.26, depth: 0.85, broth: 0.5 } },
    enamel: { label: { de: "Emailtopf", en: "Enamel pot" }, values: { diameter: 0.3, depth: 0.8, handles: "lugs", colour: "#a83a30", broth: 0 } },
  },
  rig: { lid: { label: { de: "Deckel", en: "Lid" }, type: "slide", axis: [0, 1, 0], min: 0, max: 0.3 } },
  physics: { body: "dynamic", collider: "cylinder" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p) {
    // Five draw calls: pot, steel fittings, broth and the iron burner on the pot, the lid on its slide.
    // Thin sheet drawn as its real wall: an effective density for steel with a thick sandwich bottom
    const blech = material("metal", p.colour, 1, 2000), stahl = material("metal", "#9da2a8", 1, 3000);
    const t = new Parts(), R = p.diameter / 2, H = p.depth * p.diameter, w = 0.003, seg = 48;
    const y0 = p.stand === "burner" ? 0.14 : 0, top = y0 + H;

    if (p.stand === "burner") {
      // A low round cast iron stool: flared foot, drum, burner head in the middle and three supports the pot sits on
      const eisen = material("iron", "#2b2c2e", 4, 3000, { rust: 0.05 });
      const rb = Math.max(0.12, 0.8 * R + 0.03), hd = y0 - 0.025;
      t.add(eisen, turned([[0, 0], [rb + 0.015, 0], [rb + 0.015, 0.012], [rb, 0.02], [rb, hd - 0.01], [rb - 0.01, hd], [0, hd]], seg));
      t.add(eisen, turned([[0, hd], [0.07, hd], [0.07, hd + 0.012], [0.055, hd + 0.016], [0, hd + 0.016]], 24));
      for (let k = 0; k < 3; k++) {
        const a = (k * 2 * Math.PI) / 3 + Math.PI / 2, rm = (0.09 + rb - 0.01) / 2, l = rb - 0.01 - 0.09;
        t.add(eisen, rounded(l, 0.025, 0.018, 0.004, 0, hd + 0.0125, 0).rotateY(-a).translate(Math.cos(a) * rm, 0, Math.sin(a) * rm));
      }
      // The gas knob on the front of the drum
      t.add(eisen, new CylinderGeometry(0.018, 0.018, 0.022, 16).rotateX(Math.PI / 2).translate(0, hd / 2, rb + 0.01));
    }

    // The pot: a straight wall with a rounded heel and a small rolled lip, open inside down to a thick bottom
    t.add(blech, turned([
      [0, y0], [R - 0.012, y0], [R - 0.003, y0 + 0.003], [R, y0 + 0.012], [R, top - 0.006], [R + 0.003, top - 0.003], [R + 0.003, top],
      [R - w, top], [R - w, y0 + 0.008], [0, y0 + 0.008],
    ], seg));
    // Broth from the bottom up to its level; its side stays hidden just inside the wall
    if (p.broth > 0) {
      const hb = p.broth * (H - 0.008);
      t.add(material("paint", p.brothColour, 1, 1000), new CylinderGeometry(R - w - 0.001, R - w - 0.001, hb, seg).translate(0, y0 + 0.008 + hb / 2, 0));
    }

    // Two handles on the sides under the rim: round loops of steel rod or flat cast lugs
    const yh = top - Math.max(0.03, 0.12 * H);
    for (const s of [-1, 1]) {
      if (p.handles === "loops") {
        const rh = 0.03 + 0.05 * R;
        t.add(stahl, new TorusGeometry(rh, 0.0055, 8, 16, Math.PI).rotateX(Math.PI / 2).rotateY((s * Math.PI) / 2).translate(s * (R - 0.002), yh, 0));
      } else {
        t.add(stahl, rounded(0.05, 0.018, 0.1 + 0.1 * R, 0.006, s * (R + 0.022), yh, 0));
      }
    }
    if (p.tap) {
      // A tap low on the front: a short pipe out of the wall, a spout turning down and a lever on top
      const yt = y0 + Math.max(0.05, 0.12 * H), l = 0.045;
      t.add(stahl, new CylinderGeometry(0.011, 0.011, l, 16).rotateX(Math.PI / 2).translate(0, yt, R - 0.002 + l / 2));
      t.add(stahl, new CylinderGeometry(0.008, 0.007, 0.032, 12).translate(0, yt - 0.016, R + l - 0.01));
      t.add(stahl, rounded(0.012, 0.008, 0.045, 0.003, 0, yt + 0.014, R + l - 0.016));
    }

    // The lid: a shallow dome that sits on the rim with a lip inside it, and a turned knob in the middle
    const lid = t.moving("lid", 0, top, 0), dome = 0.012 + 0.05 * R, k = top + dome;
    lid.add(blech, turned([
      [0, top - 0.004], [R - w - 0.003, top - 0.006], [R - w - 0.002, top], [R + 0.005, top + 0.001], [R + 0.004, top + 0.005],
      [0.85 * R, top + 0.45 * dome], [0.5 * R, top + 0.85 * dome], [0, k],
    ], seg));
    lid.add(blech, turned([[0, k - 0.002], [0.02, k - 0.002], [0.012, k + 0.01], [0.024, k + 0.024], [0.02, k + 0.032], [0, k + 0.033]], 20));
    return t.cylinder(Math.max(R + 0.01, p.stand === "burner" ? Math.max(0.12, 0.8 * R + 0.03) + 0.015 : 0), top + dome + 0.033).group();
  },
});
