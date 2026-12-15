import { Color } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const saunaBench = defineAsset({
  id: "sauna-bench", category: "furniture",
  title: { de: "Saunabank", en: "Sauna bench" },
  description: {
    de: "Die Bänke einer Sauna: eine bis drei Stufen aus hellen Latten, jede höher und weiter hinten als die vorige, auf Pfosten und Querriegeln aus Holz, wahlweise mit einer Rückenlehne aus Brettern hinter der obersten Stufe und mit Blenden, die vorn unter den Sitzen schließen.",
    en: "The benches of a sauna: one to three tiers of pale slats, each higher and further back than the one before, on wooden posts and bearers, optionally with a backrest of boards behind the top tier and with skirt boards that close the front under the seats.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.8, max: 2.4, step: 0.05, default: 1.6, unit: "m",
      describe: { de: "Länge der Bänke: 0,8 m für eine Person, 1,6 m für eine Familiensauna, 2,4 m für eine lange Wand in einer öffentlichen Sauna.", en: "Length of the benches: 0.8 m for one person, 1.6 m for a family sauna, 2.4 m for a long wall in a public sauna." } },
    tiers: { type: "integer", label: { de: "Stufen", en: "Tiers" }, min: 1, max: 3, default: 2,
      describe: { de: "Zahl der Sitzstufen: 1 eine einzelne Bank, 2 üblich zu Hause (unten kühler, oben heißer), 3 in einer großen Sauna.", en: "Number of seat tiers: 1 a single bench, 2 usual at home (cooler below, hotter above), 3 in a large sauna." } },
    rise: { type: "number", label: { de: "Stufenhöhe", en: "Rise" }, min: 0.36, max: 0.5, step: 0.01, default: 0.44, unit: "m",
      describe: { de: "Höhenunterschied von Stufe zu Stufe und Höhe der untersten Sitzfläche: 0,36 m niedrig, 0,44 m üblich, 0,5 m hoch.", en: "Height from tier to tier, and of the lowest seat: 0.36 m low, 0.44 m usual, 0.5 m high." } },
    depth: { type: "number", label: { de: "Sitztiefe", en: "Seat depth" }, min: 0.45, max: 0.65, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Tiefe jeder Stufe von vorn nach hinten: 0,45 m zum Sitzen, 0,55 m üblich, 0,65 m zum Liegen.", en: "Depth of each tier from front to back: 0.45 m for sitting, 0.55 m usual, 0.65 m for lying down." } },
    slats: { type: "integer", label: { de: "Latten", en: "Slats" }, min: 3, max: 6, default: 4,
      describe: { de: "Zahl der Latten jeder Sitzfläche: 3 breite Bretter, 4 üblich, 6 schmale Latten.", en: "Number of slats in each seat: 3 wide boards, 4 usual, 6 narrow slats." } },
    backrest: { type: "boolean", label: { de: "Rückenlehne", en: "Backrest" }, default: true,
      describe: { de: "Drei waagrechte Bretter auf hohen Pfosten hinter der obersten Stufe, zum Anlehnen.", en: "Three level boards on tall posts behind the top tier, to lean against." } },
    skirt: { type: "boolean", label: { de: "Blenden", en: "Skirt" }, default: false,
      describe: { de: "Waagrechte Bretter vorn unter jeder Sitzfläche, die den Raum darunter schließen.", en: "Level boards at the front under each seat that close the space below." } },
    colour: { type: "color", label: { de: "Latten", en: "Slats" }, default: "#dcc29a",
      describe: { de: "Farbe der Latten: helle Espe #dcc29a, Abachi #e2cc9c, dunkles Thermoholz #7a5232.", en: "Colour of the slats: pale aspen #dcc29a, abachi #e2cc9c, dark thermo wood #7a5232." } },
    frameColour: { type: "color", label: { de: "Gestell", en: "Frame" }, default: "#c9a676",
      describe: { de: "Farbe der Pfosten und Riegel: Fichte #c9a676, dunkles Thermoholz #5e3e25.", en: "Colour of the posts and bearers: spruce #c9a676, dark thermo wood #5e3e25." } },
  },
  presets: {
    single: { label: { de: "Einzelne Bank", en: "Single bench" }, values: { tiers: 1, length: 1.2, depth: 0.5, backrest: false } },
    public: { label: { de: "Öffentliche Sauna", en: "Public sauna" }, values: { tiers: 3, length: 2.4, depth: 0.6, slats: 5, skirt: true } },
    thermo: { label: { de: "Thermoholz", en: "Thermo wood" }, values: { colour: "#7a5232", frameColour: "#5e3e25", skirt: true } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 9000, drawCalls: 4 },
  build(p) {
    // Slats in two tones of the same wood, alternated board by board; the grain lies along every board
    const ton = (k: number) => { const c = new Color(p.colour); c.multiplyScalar(k); return `#${c.getHexString()}`; };
    const latten = [material("wood", p.colour, 1, undefined, { grain: "level" }), material("wood", ton(0.9), 1, undefined, { grain: "level" })];
    const pfosten = material("wood", p.frameColour), riegel = material("wood", p.frameColour, 1, undefined, { grain: "level" });
    const t = new Parts(), n = p.tiers, L = p.length, d = p.depth;
    const dick = 0.028, spalt = 0.012, bh = 0.07, bw = 0.045, ps = 0.06, rr = 0.004;
    // Behind the top tier the backrest posts stand outside the seat; the whole set is centred on its floor print
    const hinten = p.backrest ? ps : 0, tiefe = n * d + hinten, z0 = tiefe / 2;
    // Bearers every 0.7 m at most, 0.08 m in from the ends
    const nb = Math.max(2, Math.ceil((L - 0.16) / 0.7) + 1);
    const xs = Array.from({ length: nb }, (_, k) => -L / 2 + 0.08 + (k * (L - 0.16)) / (nb - 1));
    const lb = (d - spalt * (p.slats - 1)) / p.slats;
    for (let i = 0; i < n; i++) {
      const vorn = z0 - i * d, rueck = vorn - d, sitz = (i + 1) * p.rise, yb = sitz - dick - bh / 2;
      for (let k = 0; k < p.slats; k++) {
        const z = vorn - lb / 2 - k * (lb + spalt);
        t.add(latten[(k + i) % 2], rounded(L, dick, lb, rr, 0, sitz - dick / 2, z, 1));
      }
      // Front posts 0.04 m behind the front edge; each bearer runs back to the next tier's front post, or to the back
      const zp = vorn - 0.04, oben = sitz - dick - bh;
      const zEnde = i < n - 1 ? rueck - 0.04 + ps / 2 : p.backrest ? rueck : rueck + 0.01;
      for (const x of xs) {
        t.add(pfosten, rounded(ps, oben, ps, rr, x, oben / 2, zp, 1));
        t.add(riegel, rounded(bw, bh, vorn - 0.01 - zEnde, rr, x, yb, (vorn - 0.01 + zEnde) / 2, 1));
      }
      if (i === n - 1) {
        // The back posts: under the bearer ends, or tall behind the seat to carry the backrest
        const hoch = p.backrest ? sitz + 0.46 : oben, zh = p.backrest ? rueck - ps / 2 : rueck + 0.01 + ps / 2;
        for (const x of xs) t.add(pfosten, rounded(ps, hoch, ps, rr, x, hoch / 2, zh, 1));
        if (p.backrest) [0.1, 0.25, 0.4].forEach((h, k) => {
          t.add(latten[k % 2], rounded(L, 0.09, 0.022, rr, 0, sitz + h, rueck + 0.011, 1));
        });
      }
      if (p.skirt) {
        // Skirt boards in front of the front posts, from the floor (or the seat below) up to the bearers
        const unten = i === 0 ? 0.06 : i * p.rise, hoehe = oben + bh - unten, nbr = Math.max(1, Math.round(hoehe / 0.1));
        const bb = (hoehe - 0.006 * (nbr - 1)) / nbr, zs = zp + ps / 2 + 0.011;
        for (let k = 0; k < nbr; k++) t.add(latten[k % 2], rounded(L, bb, 0.022, rr, 0, unten + bb / 2 + k * (bb + 0.006), zs, 1));
      }
    }
    return t.group();
  },
});
