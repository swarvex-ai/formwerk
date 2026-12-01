import { abs, color, float, mix, sin, vec2 } from "three/tsl";
import { defineSurface } from "../define";
import { fbm, ramp, voronoi } from "../noise";

export const oreVein = defineSurface({
  id: "ore-vein", category: "stone",
  title: { de: "Erzader", en: "Ore vein" },
  description: {
    de: "Eine Felswand im Stollen aus gebrochenen Brocken, durchzogen von Erzadern und eingesprengten Erzkörnern: Gold, Kupfer, Eisen oder Kohle. Eine Kachel ist 1 × 1 m.",
    en: "A rock face in a mine tunnel of broken chunks, run through by veins of ore with scattered ore grains: gold, copper, iron or coal. One tile is 1 × 1 m.",
  },
  params: {
    veins: { type: "integer", min: 1, max: 5, default: 2, label: { de: "Adern", en: "Veins" },
      describe: { de: "Wie viele Adern schräg über die Kachel laufen: 1 eine einzelne Ader, 2 üblich, 5 ein reiches Erzlager.", en: "How many veins run slanting across the tile: 1 a single vein, 2 usual, 5 a rich lode." } },
    width: { type: "number", min: 0.01, max: 0.12, step: 0.005, default: 0.04, unit: "m", label: { de: "Aderbreite", en: "Vein width" },
      describe: { de: "Breite einer Ader in Metern: 0,01 m feine Goldader, 0,04 m übliche Erzader, 0,12 m breites Kohleflöz.", en: "Width of one vein in metres: 0.01 m a thin gold vein, 0.04 m a usual ore vein, 0.12 m a broad coal seam." } },
    wander: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Verlauf", en: "Wander" },
      describe: { de: "Wie gewunden die Adern laufen: 0 gerade wie ein Kohleflöz, 0,5 üblich, 1 stark verästelt und gewunden.", en: "How winding the veins run: 0 straight like a coal seam, 0.5 usual, 1 strongly winding and branching." } },
    blocks: { type: "integer", min: 3, max: 10, default: 5, label: { de: "Brocken pro Meter", en: "Chunks per metre" },
      describe: { de: "Wie grob der Fels gebrochen ist: 3 große Felsplatten, 5 ein gesprengter Stollen, 10 kleinteiliges Geröll.", en: "How coarsely the rock is broken: 3 large rock slabs, 5 a blasted tunnel, 10 small rubble." } },
    specks: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Erzkörner", en: "Ore grains" },
      describe: { de: "Wie viele einzelne Erzkörner im Fels neben den Adern sitzen: 0 keine, 0,3 einige, 1 dicht gesprenkelt.", en: "How many single ore grains sit in the rock beside the veins: 0 none, 0.3 a few, 1 densely speckled." } },
    shine: { type: "number", min: 0, max: 1, step: 0.05, default: 1, label: { de: "Metallglanz", en: "Metallic shine" },
      describe: { de: "Wie metallisch das Erz glänzt: 1 Gold, 0,4 Eisenerz, 0 Kohle oder Malachit.", en: "How metallic the ore shines: 1 gold, 0.4 iron ore, 0 coal or malachite." } },
    colour: { type: "color", default: "#5c5852", label: { de: "Felsfarbe", en: "Rock colour" },
      describe: { de: "Farbe des Gesteins: Grau #5c5852 für Granit, Braun #5a4a40 für Sandstein, Hellgrau #6b6458 für Schiefer.", en: "Colour of the rock: grey #5c5852 for granite, brown #5a4a40 for sandstone, light grey #6b6458 for shale." } },
    oreColour: { type: "color", default: "#d4a640", label: { de: "Erzfarbe", en: "Ore colour" },
      describe: { de: "Farbe des Erzes: Gold #d4a640, Malachit (Kupfer) #3f9a7a, Roteisen #7a3424, Kohle #18171a.", en: "Colour of the ore: gold #d4a640, malachite (copper) #3f9a7a, hematite (iron) #7a3424, coal #18171a." } },
  },
  presets: {
    gold: { label: { de: "Gold", en: "Gold" }, values: { width: 0.02, specks: 0.4, shine: 1, colour: "#5c5852", oreColour: "#d4a640" } },
    copper: { label: { de: "Kupfer", en: "Copper" }, values: { veins: 3, wander: 0.7, shine: 0.15, colour: "#4a4038", oreColour: "#3f9a7a" } },
    iron: { label: { de: "Eisenerz", en: "Iron ore" }, values: { width: 0.07, specks: 0.5, shine: 0.4, colour: "#5a4a40", oreColour: "#7a3424" } },
    coal: { label: { de: "Kohleflöz", en: "Coal seam" }, values: { veins: 2, width: 0.12, wander: 0.15, blocks: 4, specks: 0, shine: 0, colour: "#6b6458", oreColour: "#18171a" } },
  },
  tile: 1, depth: 0.05,
  build(p, seed) {
    const n = p.blocks, fels = color(p.colour), erz = color(p.oreColour);
    // Width in units of the slanted sine: one period spans 1/√(veins² + 1) m across the vein
    const halb = (Math.PI * p.width / 2) * Math.sqrt(p.veins * p.veins + 1);
    return (q, res) => {
      // Broken rock: warped cells as chunks, each at its own depth
      const w = vec2(fbm(q, [n, n], 64, 0.5, seed + 10, 3), fbm(q, [n, n], 64, 0.5, seed + 20, 3)).mul(0.2);
      const v = voronoi(q.mul(n).add(w), n, 0.9, seed).toVar();
      const rand = v.y, rand2 = v.y.mul(7.13).fract();
      const brocken = ramp(v.x, 0.02, 0.3).toVar();
      const fein = fbm(q, [16, 16], res, 0.6, seed + 30).toVar(), korn = fbm(q, [64, 64], res, 0.6, seed + 40).toVar();
      // Veins: where a warped slanted sine crosses zero, with thin side veins when they wander
      const wirbel = fbm(q, [3, 3], 512, 0.6, seed + 1, 6).toVar();
      const lauf = q.y.mul(p.veins).add(q.x).add(wirbel.mul(0.2 + 1.2 * p.wander));
      const haupt = float(1).sub(ramp(abs(sin(lauf.mul(Math.PI))), halb, halb + 0.12)).toVar();
      const neben = float(1).sub(ramp(abs(sin(lauf.mul(Math.PI * 3).add(fein.mul(3)))), 0.02, 0.1)).mul(ramp(fbm(q, [4, 4], 256, 0.5, seed + 2, 4), 0.1, 0.4)).mul(p.wander * 0.8);
      const koerner = ramp(korn, 0.62 - 0.22 * p.specks, 0.7 - 0.22 * p.specks).mul(p.specks > 0 ? 1 : 0);
      const ader = haupt.max(neben).max(koerner).toVar();
      // The height stays light (the normal map samples it five times): chunks and fine relief; the veins show in colour, roughness and metalness
      const height = brocken.mul(rand2.mul(0.45).add(0.4)).add(fein.mul(0.12)).clamp(0, 1);
      const felsFarbe = fels.mul(rand.sub(0.5).mul(0.3).add(1)).mul(fein.mul(0.2).add(korn.mul(0.1)).add(1)).mul(brocken.mul(0.35).add(0.65));
      const erzFarbe = erz.mul(korn.mul(0.25).add(1));
      const col = mix(felsFarbe, erzFarbe, ader);
      const roughness = mix(korn.mul(0.08).add(0.86), float(0.75 - 0.45 * p.shine), ader);
      return { height, color: col, roughness: roughness.clamp(0.2, 1), metalness: ader.mul(p.shine) };
    };
  },
});
