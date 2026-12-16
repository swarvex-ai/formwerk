import { CatmullRomCurve3, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

// Hats as hollow turned shells, from the inner top down the inside, out under the brim and back up the outside: the
// order keeps every face pointing out of the felt. ri = inner radius (a head of 57 cm), d = inner depth.
type Hut = { ri: number; d: number; profile: (y0: number) => [number, number][]; band: [number, number, number] };
const HUETE: Record<"top-hat" | "bowler" | "boater", Hut> = {
  // Tall crown flaring a little to the top, a narrow brim curled up at the sides
  "top-hat": { ri: 0.093, d: 0.14, band: [0.1, 0.008, 0.038], profile: (y) => [
    [0.0006, y + 0.14], [0.093, y + 0.14], [0.093, y], [0.14, y - 0.004], [0.148, y + 0.006], [0.145, y + 0.012],
    [0.1, y + 0.008], [0.106, y + 0.15], [0.104, y + 0.155], [0.0006, y + 0.155]] },
  // A round dome on a short wall, the brim rolled up all round
  bowler: { ri: 0.093, d: 0.105, band: [0.1, 0.008, 0.028], profile: (y) => [
    [0.0006, y + 0.105], [0.06, y + 0.098], [0.088, y + 0.07], [0.093, y], [0.13, y - 0.002], [0.142, y + 0.012],
    [0.138, y + 0.018], [0.1, y + 0.008], [0.1, y + 0.045], [0.093, y + 0.085], [0.064, y + 0.108], [0.0006, y + 0.113]] },
  // Flat straw crown, straight wall, a wide flat brim
  boater: { ri: 0.093, d: 0.07, band: [0.1, 0.006, 0.045], profile: (y) => [
    [0.0006, y + 0.07], [0.093, y + 0.07], [0.093, y], [0.165, y], [0.168, y + 0.006], [0.1, y + 0.006],
    [0.1, y + 0.075], [0.096, y + 0.079], [0.0006, y + 0.079]] },
};

export const hatStand = defineAsset({
  id: "hat-stand", category: "props",
  title: { de: "Hutständer", en: "Hat stand" },
  description: {
    de: "Ein Hutständer aus gedrechseltem Holz für Hutladen, Schaufenster, Flur und Garderobe: eine schlanke Säule auf einem runden Fuß oder drei geschwungenen Beinen, oben ein runder Pilzkopf, auf dem ein Hut zur Schau steht, oder eine Kugel mit Messinghaken rundum; obenauf ein Zylinder, eine Melone, ein Strohhut oder nichts.",
    en: "A hat stand of turned wood for a hat shop, a shop window, a hallway or a cloakroom: a slender column on a round foot or three curved legs, at the top a round mushroom head that shows off a hat, or a ball with brass hooks all round; on top a top hat, a bowler, a straw boater or nothing.",
  },
  params: {
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["display", "hooks"], default: "hooks",
      labels: { display: { de: "Schaustück", en: "display" }, hooks: { de: "mit Haken", en: "with hooks" } },
      describe: { de: "Schaustück: oben ein runder Pilzkopf, auf dem im Laden ein Hut zur Schau steht; mit Haken: oben eine Kugel und darunter Messinghaken rundum für Hüte, Mäntel und Schirme.", en: "Display: a round mushroom head at the top on which a shop shows off a hat; with hooks: a ball at the top and brass hooks all round below it for hats, coats and umbrellas." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.4, max: 1.9, step: 0.01, default: 1.8, unit: "m",
      describe: { de: "Höhe bis zur Oberkante des Kopfes: 0,4 m Schaustück auf der Ladentheke, 1,2 m im Schaufenster, 1,8 m Garderobenständer im Flur.", en: "Height to the top of the head: 0.4 m a display on a shop counter, 1.2 m in a shop window, 1.8 m a coat stand in a hallway." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["round", "tripod"], default: "tripod",
      labels: { round: { de: "runder Fuß", en: "round foot" }, tripod: { de: "drei Beine", en: "three legs" } },
      describe: { de: "Ein gedrechselter runder Fuß, flach und schwer wie bei Schaustücken, oder drei geschwungene Beine wie bei Garderobenständern.", en: "A turned round foot, flat and heavy as on display stands, or three curved legs as on coat stands." } },
    spread: { type: "number", label: { de: "Fußbreite", en: "Base width" }, min: 0.18, max: 0.6, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Durchmesser des Fußes oder Abstand der Beinenden: 0,2 m auf der Theke, 0,3 m im Schaufenster, 0,5 m beim hohen Garderobenständer.", en: "Diameter of the foot or the span of the leg ends: 0.2 m on a counter, 0.3 m in a shop window, 0.5 m under a tall coat stand." } },
    hooks: { type: "number", label: { de: "Haken", en: "Hooks" }, min: 3, max: 8, step: 1, default: 6,
      describe: { de: "Zahl der Messinghaken rundum (nur mit Haken): 3 bei einem schmalen Ständer, 6 üblich, 8 in einer Garderobe.", en: "Number of brass hooks all round (hooks only): 3 on a slim stand, 6 usual, 8 in a cloakroom." } },
    hat: { type: "choice", label: { de: "Hut", en: "Hat" }, options: ["none", "top-hat", "bowler", "boater"], default: "bowler",
      labels: { none: { de: "keiner", en: "none" }, "top-hat": { de: "Zylinder", en: "top hat" }, bowler: { de: "Melone", en: "bowler" }, boater: { de: "Strohhut", en: "boater" } },
      describe: { de: "Der Hut obenauf: keiner, ein hoher Zylinder (0,16 m), eine runde Melone (0,11 m) oder ein flacher Strohhut mit breiter Krempe (0,08 m), jeweils mit Hutband.", en: "The hat on top: none, a tall top hat (0.16 m), a round bowler (0.11 m) or a flat straw boater with a wide brim (0.08 m), each with a hat band." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#5a3a22",
      describe: { de: "Farbe des Holzes: #5a3a22 Nussbaum, #8a5a32 Buche gebeizt, #2a1c14 schwarz gebeizt, #c49a68 helle Eiche.", en: "Colour of the wood: #5a3a22 walnut, #8a5a32 stained beech, #2a1c14 stained black, #c49a68 light oak." } },
    hatColour: { type: "color", label: { de: "Hut", en: "Hat colour" }, default: "#2a2a2c",
      describe: { de: "Farbe von Filz oder Stroh: #2a2a2c schwarzer Filz, #5a4636 brauner Filz, #7a7a78 grauer Filz, #d8c48a Stroh.", en: "Colour of the felt or straw: #2a2a2c black felt, #5a4636 brown felt, #7a7a78 grey felt, #d8c48a straw." } },
    band: { type: "color", label: { de: "Hutband", en: "Hat band" }, default: "#141416",
      describe: { de: "Farbe des Bandes um den Hut: #141416 schwarzes Ripsband, #7a1e24 weinrot, #1e2e5a marineblau.", en: "Colour of the band round the hat: #141416 black grosgrain, #7a1e24 wine red, #1e2e5a navy blue." } },
  },
  presets: {
    "hall-stand": { label: { de: "Flur", en: "Hall stand" }, values: { style: "hooks", height: 1.8, base: "tripod", spread: 0.5, hooks: 6, hat: "bowler" } },
    "shop-window": { label: { de: "Schaufenster", en: "Shop window" }, values: { style: "display", height: 1.2, base: "round", spread: 0.3, hat: "top-hat" } },
    counter: { label: { de: "Ladentheke", en: "Counter" }, values: { style: "display", height: 0.42, base: "round", spread: 0.2, hat: "boater", hatColour: "#d8c48a", band: "#1e2e5a" } },
    cloakroom: { label: { de: "Garderobe", en: "Cloakroom" }, values: { style: "hooks", height: 1.85, base: "round", spread: 0.45, hooks: 8, hat: "none", wood: "#2a1c14" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    // Wood drawn solid; hooks are thin cast brass; felt and straw are shells a few millimetres thick
    const holz = material("wood", p.wood, 2, 650), messing = material("metal", "#b8913e", 2, 8500);
    const filz = material("paint", p.hatColour, 1, 350), band = material("paint", p.band, 1, 400);
    const H = p.height, R = p.spread / 2, haken = p.style === "hooks";
    const hut = p.hat === "none" ? null : HUETE[p.hat as keyof typeof HUETE];
    const pr = 0.012 + 0.008 * (H - 0.4) / 1.5; // radius of the column, thicker on tall stands

    // The head: a ball finial (hooks) or a mushroom head (display); its top is at H, where the hat's inside rests
    const kopfUnten = haken ? H - 0.07 : H - 0.06;
    const kopf: [number, number][] = haken
      ? [[pr, 0], [pr * 1.5, 0.006], [pr * 1.5, 0.012], [0.02, 0.016], [0.03, 0.03], [0.032, 0.042], [0.028, 0.056], [0.016, 0.066], [0.0006, 0.07]]
      : [[pr, 0], [pr * 1.3, 0.008], [0.03, 0.022], [0.066, 0.03], [0.072, 0.038], [0.066, 0.05], [0.04, 0.058], [0.0006, 0.06]];
    t.add(holz, turned(kopf, 24, 0, kopfUnten, 0));

    // The column: beads near the top and the bottom, a slight swell in the middle
    const fussH = p.base === "round" ? 0.045 : Math.min(0.3, 0.22 * H);
    const L = kopfUnten - fussH;
    const saeule: [number, number][] = [[pr * 1.25, 0], [pr * 1.6, 0.012], [pr * 1.25, 0.024], [pr, 0.034],
      [pr * 1.08, L * 0.5], [pr, L - 0.034], [pr * 1.25, L - 0.024], [pr * 1.6, L - 0.012], [pr, L]];
    t.add(holz, turned(saeule, 20, 0, fussH, 0));

    if (p.base === "round") {
      // Turned foot: a flat ogee from the floor into the bottom bead of the column, closed underneath
      t.add(holz, turned([[0.0006, 0], [R, 0], [R, 0.012], [R * 0.92, 0.02], [R * 0.62, 0.026], [R * 0.42, 0.034], [pr * 1.6, 0.04], [pr * 1.25, fussH + 0.001], [0.0006, fussH + 0.001]], 32));
    } else {
      // Three legs curving out from the column to bun feet on the floor, one pointing to the front
      t.add(holz, turned([[0.0006, -0.03], [pr * 1.2, -0.024], [pr * 1.4, -0.01], [pr * 1.25, 0.001], [0.0006, 0.001]], 16, 0, fussH, 0));
      const lr = Math.max(0.011, pr * 0.85);
      for (let i = 0; i < 3; i++) {
        const a = Math.PI / 2 + (i * 2 * Math.PI) / 3, c = Math.cos(a), s = Math.sin(a);
        const at = (r: number, y: number) => new Vector3(c * r, y, s * r);
        // A smooth sweep, steep at the column and flattening towards the foot
        const bogen = [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => at(pr * 0.4 + (R - pr * 0.4) * u, 0.02 + fussH * (1 - u) ** 1.6));
        t.add(holz, new TubeGeometry(new CatmullRomCurve3(bogen, false, "centripetal"), 16, lr, 8, false));
        t.add(holz, turned([[0.0006, 0], [lr * 1.5, 0], [lr * 1.6, 0.01], [lr * 1.2, 0.024], [0.0006, 0.026]], 12, c * R, 0, s * R));
      }
    }

    if (haken) {
      // Brass hooks round a collar; low enough that their tips stay clear under a hat's brim
      const hy = Math.max(0.45 * H, kopfUnten - (hut ? hut.d + 0.06 : 0.1));
      // On a low stand the hooks rise less, so their tips stay 15 mm under the brim
      const k = hut ? Math.min(1, Math.max(0.35, (H - hut.d - 0.015 - hy) / 0.1)) : 1;
      t.add(messing, turned([[0.0006, -0.016], [pr + 0.008, -0.016], [pr + 0.01, -0.012], [pr + 0.01, 0.012], [pr + 0.008, 0.016], [0.0006, 0.016]], 20, 0, hy, 0));
      for (let i = 0; i < p.hooks; i++) {
        const a = Math.PI / 2 + (i * 2 * Math.PI) / p.hooks, c = Math.cos(a), s = Math.sin(a);
        const at = (r: number, y: number) => new Vector3(c * r, hy + y * k, s * r);
        const ende = at(pr + 0.098, 0.088);
        t.add(messing, new TubeGeometry(new CatmullRomCurve3([at(pr, 0), at(pr + 0.05, -0.012), at(pr + 0.1, 0.012), at(pr + 0.112, 0.055), ende], false, "centripetal"), 18, 0.0055, 6, false));
        t.add(messing, new SphereGeometry(0.01, 10, 6).translate(ende.x, ende.y, ende.z));
      }
    }

    if (hut) {
      // The hat's inner top rests on the head at H; its band sits on the crown just above the brim
      const y0 = H - hut.d;
      t.add(filz, turned(hut.profile(y0), 32));
      const [br, b0, bh] = hut.band;
      t.add(band, turned([[br + 0.0015, y0 + b0], [br + 0.0035, y0 + b0], [br + 0.0035 + 0.0001, y0 + b0 + bh * 0.4], [br + 0.0035 + (p.hat === "top-hat" ? 0.0016 : 0), y0 + b0 + bh], [br + 0.0015, y0 + b0 + bh]], 32));
    }
    return t.group();
  },
});
