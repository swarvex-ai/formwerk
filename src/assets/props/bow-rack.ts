import { BoxGeometry, BufferGeometry, CylinderGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const bowRack = defineAsset({
  id: "bow-rack", category: "props",
  title: { de: "Bogenständer", en: "Bow rack" },
  description: {
    de: "Ein Ständer aus Holz für Bögen und Pfeile, für Schießplätze, Vereinsheime, Burgen und Waffenkammern: zwei Pfosten auf Kufen, unten ein Brett, oben eine Leiste mit Haltestiften; die Bögen stehen aufrecht zwischen den Stiften, dahinter stehen Pfeile in einer Lochleiste.",
    en: "A wooden stand for bows and arrows, for archery ranges, club houses, castles and armouries: two posts on runners, a board below and a rail with pegs on top; the bows stand upright between the pegs, with arrows standing in a holed rail behind them.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.8, max: 2, step: 0.01, default: 1.2, unit: "m",
      describe: { de: "Breite des Ständers außen: 1,2 m für vier bis sechs Bögen, 0,8 m ein kleiner Ständer, 2 m ein langer Ständer im Verein.", en: "Outside width of the rack: 1.2 m for four to six bows, 0.8 m a small rack, 2 m a long rack at a club." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.4, max: 2.1, step: 0.01, default: 1.8, unit: "m",
      describe: { de: "Höhe der Pfosten: 1,8 m üblich; die Bögen sind höchstens so lang, dass ihre Spitzen knapp über die obere Leiste ragen, an einem 1,4 m hohen Ständer also Jugendbögen.", en: "Height of the posts: 1.8 m usual; the bows are at most long enough for their tips to reach just above the top rail, so a 1.4 m rack holds youth bows." } },
    bows: { type: "integer", label: { de: "Bögen", en: "Bows" }, min: 0, max: 8, default: 4,
      describe: { de: "Wie viele Bögen im Ständer stehen: 0 leer, 4 üblich, 8 voll; ein schmaler Ständer fasst weniger (einen Bogen je 12 cm).", en: "How many bows stand in the rack: 0 empty, 4 usual, 8 full; a narrow rack holds fewer (one bow per 12 cm)." } },
    arrows: { type: "integer", label: { de: "Pfeile", en: "Arrows" }, min: 0, max: 24, default: 12,
      describe: { de: "Wie viele Pfeile hinter den Bögen in der Lochleiste stehen: 0 keine, 12 zwei Passen, 24 voll.", en: "How many arrows stand in the holed rail behind the bows: 0 none, 12 two ends, 24 full." } },
    bow: { type: "choice", label: { de: "Bogenart", en: "Bow type" }, options: ["longbow", "recurve"], default: "recurve",
      labels: { longbow: { de: "Langbogen", en: "Longbow" }, recurve: { de: "Recurvebogen", en: "Recurve bow" } },
      describe: { de: "Langbogen: ein langer, gerader Stab bis 1,8 m; Recurvebogen: 1,6 m lang, die Enden nach hinten gebogen.", en: "Longbow: a long, straight stave up to 1.8 m; recurve bow: 1.6 m long, its tips bent backwards." } },
    strung: { type: "boolean", label: { de: "Gespannt", en: "Strung" }, default: true,
      describe: { de: "An: die Bögen sind bespannt, die Sehne läuft vorn gerade von Spitze zu Spitze und der Bogen biegt sich nach hinten. Aus: abgespannt, ohne Sehne und fast gerade.", en: "On: the bows are strung, the string runs straight in front from tip to tip and the bow bends back. Off: unstrung, no string and almost straight." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a6440",
      describe: { de: "Farbe des Ständers: #8a6440 gebeizt, #b98f5e helle Kiefer, #5e4630 dunkle Eiche.", en: "Colour of the rack: #8a6440 stained, #b98f5e light pine, #5e4630 dark oak." } },
    bowWood: { type: "color", label: { de: "Bogenholz", en: "Bow wood" }, default: "#a8673a",
      describe: { de: "Farbe der Bögen und Pfeilschäfte: #a8673a Eibe, #d0b080 helle Esche, #3a3430 schwarz lackiert.", en: "Colour of the bows and arrow shafts: #a8673a yew, #d0b080 light ash, #3a3430 black lacquer." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#c8312b",
      describe: { de: "Farbe der Griffwicklung und der Pfeilfedern: #c8312b rot, #2f5fb0 blau, #3a7a40 grün.", en: "Colour of the grip wraps and the arrow fletchings: #c8312b red, #2f5fb0 blue, #3a7a40 green." } },
  },
  presets: {
    club: { label: { de: "Verein", en: "Club" }, values: { bow: "recurve", strung: true } },
    longbows: { label: { de: "Langbögen", en: "Longbows" }, values: { bow: "longbow", strung: false, width: 1.6, bows: 6, arrows: 18, bowWood: "#a8673a", colour: "#3a7a40" } },
    armoury: { label: { de: "Waffenkammer", en: "Armoury" }, values: { bow: "longbow", width: 2, height: 2.05, bows: 8, arrows: 24, wood: "#5e4630", colour: "#f0f0e8" } },
    youth: { label: { de: "Jugend", en: "Youth" }, values: { width: 0.8, height: 1.4, bows: 3, arrows: 6, wood: "#b98f5e", colour: "#2f5fb0" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: the rack, the bows and arrow shafts, the colour (grips, fletchings) and the light string and nocks
    const holz = material("wood", p.wood, 1, 650, { grain: "part" }), bogenholz = material("wood", p.bowWood, 2, 700);
    const farbe = material("paint", p.colour, 1, 600), hell = material("paint", "#efe9da", 1, 900);
    const t = new Parts();
    const W = p.width, H = p.height, xp = W / 2 - 0.03, innen = 2 * xp - 0.1;
    // The rack: posts on runners, a board below for the bow tips, a rail with pegs on top and a holed rail for the arrows
    const yb = 0.14, zb = -0.04, zp = -0.04;
    for (const s of [-1, 1]) {
      t.add(holz, grained(rounded(0.06, H - 0.05, 0.06, 0.006, s * xp, 0.05 + (H - 0.05) / 2, zp), "y"));
      t.add(holz, grained(rounded(0.07, 0.05, 0.5, 0.006, s * xp, 0.025, zp), "z"));
    }
    t.add(holz, grained(rounded(2 * xp + 0.06, 0.03, 0.3, 0.004, 0, yb - 0.015, zb), "x"));
    const yt = H - 0.06;
    t.add(holz, grained(rounded(2 * xp + 0.06, 0.06, 0.05, 0.006, 0, yt, zp - 0.02), "x"));
    const ya = 0.62, za = -0.1;
    t.add(holz, grained(rounded(2 * xp + 0.06, 0.025, 0.07, 0.004, 0, ya, za), "x"));

    // The bows: as many as fit (one per 12 cm), between pegs on the top rail; each built along y from its lower tip
    const n = Math.min(p.bows, Math.floor(innen / 0.12)), slot = innen / Math.max(1, n);
    if (n > 0) for (let k = 0; k <= n; k++) {
      const x = -innen / 2 + k * slot;
      t.add(holz, grained(new CylinderGeometry(0.009, 0.009, 0.13, 8).rotateX(Math.PI / 2).translate(x, yt, 0.015), "z"));
    }
    const L = Math.min(p.bow === "longbow" ? 1.8 : 1.62, yt + 0.12 - yb), lang = p.bow === "longbow";
    // Centre line in the bow's own plane: z backwards (−) as it bends; the string side is +z
    const zug = p.strung ? (lang ? 0.07 : 0.06) : 0.02;
    const mitte = (v: number) => {
      let z = -zug * Math.sin(Math.PI * v);
      if (!lang) { const e = Math.max(0, Math.abs(2 * v - 1) - 0.72) / 0.28; z -= 0.08 * e * e; }
      return z;
    };
    // Width (x) and depth (z) of the limb: widest at the grip, tapering to the tips
    const breit = (v: number) => {
      const a = Math.abs(2 * v - 1);
      const w = lang ? 0.014 - 0.007 * a * a : (a < 0.18 ? 0.016 : 0.018 - 0.008 * a);
      return v <= 0 || v >= 1 ? 0.002 : w;
    };
    const tief = (v: number) => (lang ? 1.05 : 0.55) * breit(v) + (Math.abs(2 * v - 1) < 0.18 ? 0.006 : 0);
    for (let k = 0; k < n; k++) {
      const x = -innen / 2 + (k + 0.5) * slot;
      // Lower tip on the board in front, upper tip leaning back against the rail between the pegs
      const z0 = zb + 0.08, z1 = 0, c = (v: number) => new Vector3(x, yb + v * L, z0 + (z1 - z0) * v + mitte(v) - mitte(1));
      t.add(bogenholz, grid(10, 32, (u, v) => {
        const a = u * Math.PI * 2;
        return c(v).add(new Vector3(breit(v) * Math.cos(a), 0, tief(v) * Math.sin(a)));
      }, (q) => q.clone().sub(c(0.5)).setY(0)));
      // The grip wrap in the colour, a little thicker than the limb
      const g = c(0.5);
      t.add(farbe, new CylinderGeometry(1, 1, 0.11, 12).scale(breit(0.5) + 0.003, 1, tief(0.5) + 0.003).translate(g.x, g.y, g.z));
      // The string: straight in front, from tip to tip
      if (p.strung) {
        const a = c(0.02), b = c(0.98), m = a.clone().add(b).multiplyScalar(0.5);
        t.add(hell, new CylinderGeometry(0.0016, 0.0016, a.distanceTo(b), 4).rotateX(Math.atan2(b.z - a.z, b.y - a.y)).translate(m.x, m.y, m.z + (lang ? 0.002 : 0.004)));
      }
    }

    // Arrows from their own random stream: standing on the board behind the bows, through the holed rail, a little
    // apart in height and lean; three vanes in the colour near the top and a light nock
    const z = rng(seed + 1), m = p.arrows, schritt = (innen - 0.04) / Math.max(1, m);
    for (let i = 0; i < m; i++) {
      const x = -(innen - 0.04) / 2 + (i + 0.5) * schritt, neig = (z() - 0.5) * 0.05, dreh = z() * Math.PI, hoch = 0.73 + 0.04 * z();
      const auf = (g: BufferGeometry) => g.rotateZ(neig).translate(x, yb, za);
      t.add(bogenholz, auf(new CylinderGeometry(0.004, 0.004, hoch, 6).translate(0, hoch / 2, 0)));
      t.add(hell, auf(new CylinderGeometry(0.0045, 0.004, 0.02, 6).translate(0, hoch + 0.01, 0)));
      for (let v = 0; v < 3; v++) t.add(farbe, auf(new BoxGeometry(0.001, 0.09, 0.016).translate(0, hoch - 0.07, 0.011).rotateY(dreh + (v * 2 * Math.PI) / 3)));
    }
    return t.group();
  },
});
