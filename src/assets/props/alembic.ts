import { CatmullRomCurve3, CylinderGeometry, DoubleSide, Quaternion, TorusGeometry, TubeGeometry, Vector3, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, roundBoards, stave, turned } from "../shapes";

/** Turns a part built upright about the y axis so its axis runs from `a` to `b` */
const between = (g: BufferGeometry, a: Vector3, b: Vector3): BufferGeometry =>
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize())).translate(a.x, a.y, a.z);

/** Helmet profiles as [radius, height] in units of the pot radius, from the pot's mouth upwards */
const HELME: Record<string, [number, number][]> = {
  onion: [[0.5, 0], [0.6, 0.08], [0.66, 0.2], [0.6, 0.33], [0.42, 0.47], [0.22, 0.6], [0.12, 0.7]],
  dome: [[0.5, 0], [0.55, 0.1], [0.52, 0.22], [0.4, 0.34], [0.22, 0.42], [0.12, 0.45]],
  column: [[0.5, 0], [0.42, 0.06], [0.34, 0.14], [0.34, 0.72], [0.38, 0.76], [0.38, 0.8], [0.26, 0.9], [0.12, 0.94]],
};

export const alembic = defineAsset({
  id: "alembic", category: "props",
  title: { de: "Brennblase", en: "Alembic" },
  description: {
    de: "Eine kupferne Brennblase für Parfümerie, Kräuterküche und Schnapsbrennerei: ein bauchiger Kessel über einer Spirituslampe auf einem Dreifuß oder in einem gemauerten Ofen, darauf ein Helm, dessen Schwanenhals in einen Kühler führt, eine Kupfertrommel oder ein Holzfass, und eine Glasflasche unter dem Auslauf.",
    en: "A copper still for a perfumery, a herb kitchen or a distillery: a round-bellied pot over a spirit lamp on a tripod or set into a brick furnace, a helmet on top whose swan neck leads into a cooler, a copper drum or a wooden barrel, and a glass flask under the outlet.",
  },
  params: {
    size: { type: "number", label: { de: "Größe", en: "Size" }, min: 0.08, max: 0.3, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Radius des Kessels an der breitesten Stelle: 0,08 m ein kleiner Kolben auf dem Tisch für Rosenwasser, 0,16 m ein Kessel mit etwa 15 Litern, 0,3 m eine Brennblase mit 100 Litern.", en: "Radius of the pot at its widest point: 0.08 m a small tabletop alembic for rose water, 0.16 m a pot of about 15 litres, 0.3 m a still of 100 litres." } },
    reach: { type: "number", label: { de: "Abstand", en: "Reach" }, min: 0.3, max: 1.2, step: 0.05, default: 0.5, unit: "m",
      describe: { de: "Abstand von der Mitte des Kessels zur Mitte des Kühlers, so lang wird der Schwanenhals: 0,3 m kurz, 0,5 m üblich, 1,2 m ein langer Hals; nie weniger als den Platz, den Kessel, Ofen und Kühler nebeneinander brauchen.", en: "Distance from the middle of the pot to the middle of the cooler, which sets the length of the swan neck: 0.3 m short, 0.5 m usual, 1.2 m a long neck; never less than the pot, the furnace and the cooler need side by side." } },
    helmet: { type: "choice", label: { de: "Helm", en: "Helmet" }, options: ["onion", "dome", "column"], labels: { onion: { de: "Zwiebel", en: "Onion" }, dome: { de: "Kuppel", en: "Dome" }, column: { de: "Säule", en: "Column" } }, default: "onion",
      describe: { de: "Form des Aufsatzes auf dem Kessel: eine bauchige Zwiebel wie bei den portugiesischen Brennblasen, eine flache Kuppel, oder eine hohe, schlanke Säule.", en: "Shape of the top on the pot: a round-bellied onion like on Portuguese stills, a low dome, or a tall, slim column." } },
    heat: { type: "choice", label: { de: "Feuer", en: "Heat" }, options: ["lamp", "furnace"], labels: { lamp: { de: "Spirituslampe", en: "Spirit lamp" }, furnace: { de: "Ofen", en: "Furnace" } }, default: "lamp",
      describe: { de: "Spirituslampe: der Kessel sitzt in einem Ring auf drei Eisenbeinen, darunter eine kleine Kupferlampe; Ofen: der Kessel sitzt bis zum Bauch in einem gemauerten runden Ofen mit eiserner Feuertür vorn.", en: "Spirit lamp: the pot sits in a ring on three iron legs with a small copper lamp below; furnace: the pot sits up to its belly in a round brick furnace with an iron fire door at the front." } },
    cooler: { type: "choice", label: { de: "Kühler", en: "Cooler" }, options: ["drum", "barrel"], labels: { drum: { de: "Kupfertrommel", en: "Copper drum" }, barrel: { de: "Holzfass", en: "Wooden barrel" } }, default: "drum",
      describe: { de: "Worin die Kühlschlange im Wasser liegt: eine Kupfertrommel mit Einfüllstutzen oder ein Fass aus Dauben mit Eisenreifen.", en: "What holds the cooling coil in its water: a copper drum with a filler neck, or a barrel of staves with iron hoops." } },
    flask: { type: "boolean", label: { de: "Flasche", en: "Flask" }, default: true,
      describe: { de: "Eine runde Glasflasche vor dem Kühler, in die der Auslauf tropft.", en: "A round glass flask in front of the cooler for the outlet to drip into." } },
    board: { type: "boolean", label: { de: "Brett", en: "Board" }, default: false,
      describe: { de: "Ein Holzbrett unter allem, wie bei einem Kolben, der auf dem Tisch steht.", en: "A wooden board under everything, like an alembic that stands on a table." } },
    colour: { type: "color", label: { de: "Kupfer", en: "Copper" }, default: "#b5683a",
      describe: { de: "Farbe des Kupfers: blank poliert #c8784a, gebraucht #b5683a, dunkel angelaufen #7a4a30, Messing #b89a4a.", en: "Colour of the copper: polished #c8784a, used #b5683a, darkly tarnished #7a4a30, brass #b89a4a." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a5232",
      describe: { de: "Farbe von Fass und Brett: Eiche #7a5232, helles Buchenholz #b08a5e, dunkles Nussholz #4e3424.", en: "Colour of the barrel and the board: oak #7a5232, light beech #b08a5e, dark walnut #4e3424." } },
  },
  presets: {
    "rose-water": { label: { de: "Rosenwasser", en: "Rose water" }, values: { size: 0.09, reach: 0.3, helmet: "onion", board: true, colour: "#c8784a" } },
    perfumery: { label: { de: "Parfümerie", en: "Perfumery" }, values: { size: 0.14, reach: 0.45, helmet: "dome" } },
    distillery: { label: { de: "Brennerei", en: "Distillery" }, values: { size: 0.28, reach: 0.9, heat: "furnace", cooler: "barrel", flask: false, colour: "#7a4a30" } },
    "column-still": { label: { de: "Säulenbrenner", en: "Column still" }, values: { size: 0.2, reach: 0.6, helmet: "column", heat: "furnace" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 7000, drawCalls: 5 },
  build(p, seed) {
    const z = rng(seed), R = p.size, seg = 32;
    // Pot, helmet and drum are drawn as closed solids but are hollow sheet copper: an effective density for their mass
    const kupfer = material("metal", p.colour, 1, 300), eisen = material("iron", "#3a3634", 1, undefined, { rust: 0.3 });
    const holz = material("wood", p.wood, 1, 300), stein = material("stone", "#8a5a44", 2), glas = material("glass", "#d6e6e4");
    glas.side = DoubleSide;
    const t = new Parts();
    const b = p.board ? 0.025 : 0;

    // Heat: a ring on three legs with a spirit lamp, or a round brick furnace; the pot rests at yr where its radius is 0.8 R
    const hp = 1.1 * R, ofen = p.heat === "furnace";
    const yb = b + (ofen ? 0.9 * R + 0.03 : 0.7 * R + 0.06), yr = yb + 0.15 * hp;
    const Rf = ofen ? 1.2 * R + 0.02 : 1.05 * R + 0.01;

    // Cooler: radius and height follow the pot; the swan neck enters its top
    const Rd = 0.55 * R + 0.04;
    // The still is centred along x: the pot on the left, the cooler on the right
    const dist = Math.max(p.reach, Rf + Rd + 0.05), xp = -(dist + Rd - Rf) / 2, xc = xp + dist;

    // Pot: a turned belly from its foot to the mouth, with a collar for the helmet
    const pot: [number, number][] = [[0, yb], [0.55 * R, yb], [0.8 * R, yr], [0.97 * R, yb + 0.32 * hp], [R, yb + 0.45 * hp], [0.93 * R, yb + 0.65 * hp], [0.75 * R, yb + 0.85 * hp], [0.5 * R, yb + hp], [0.56 * R, yb + hp], [0.56 * R, yb + hp + 0.012], [0.5 * R, yb + hp + 0.012], [0, yb + hp + 0.012]];
    t.add(kupfer, turned(pot, seg).rotateY(z() * Math.PI).translate(xp, 0, 0));
    const ym = yb + hp + 0.012;
    const helm = HELME[p.helmet].map(([r, y]): [number, number] => [r * R, ym + y * R]);
    const rn = 0.12 * R, yh = helm[helm.length - 1][1];
    t.add(kupfer, turned([...helm, [rn, yh + 0.015], [0, yh + 0.015]], seg, xp));

    if (ofen) {
      // Furnace: a round brick body up to the pot's ring height with a rim, and an iron fire door at the front
      t.add(stein, turned([[0, b], [Rf, b], [Rf, yr - 0.03], [Rf + 0.015, yr - 0.03], [Rf + 0.015, yr], [0, yr]], seg, xp));
      const dw = 0.7 * R, dh = Math.min(0.6 * (yr - b), 0.5 * R + 0.06);
      t.add(eisen, rounded(dw, dh, 0.03, 0.006, xp, b + 0.03 + dh / 2, Rf - 0.008, 1));
      t.add(eisen, rounded(0.03, 0.012, 0.025, 0.004, xp + 0.3 * dw, b + 0.03 + dh / 2, Rf + 0.012, 1));
    } else {
      // Tripod: a ring under the belly on three legs splayed to the floor, and a squat spirit lamp below the pot
      const tube = 0.005 + 0.02 * R, rr = 0.8 * R + tube;
      t.add(eisen, new TorusGeometry(rr, tube, 8, 40).rotateX(Math.PI / 2).translate(xp, yr, 0));
      for (let i = 0; i < 3; i++) {
        const a = Math.PI / 2 + (i * 2 * Math.PI) / 3;
        const oben = new Vector3(xp + rr * Math.cos(a), yr + tube, rr * Math.sin(a)), unten = new Vector3(xp + Rf * Math.cos(a), b, Rf * Math.sin(a));
        t.add(eisen, between(new CylinderGeometry(tube, tube, oben.distanceTo(unten), 8).translate(0, oben.distanceTo(unten) / 2, 0), unten, oben));
      }
      const rl = 0.35 * R + 0.015, hl = Math.min(0.45 * (yb - b), 0.25 * R + 0.03);
      t.add(kupfer, turned([[0, 0], [rl, 0], [rl, 0.4 * hl], [0.85 * rl, 0.8 * hl], [0.4 * rl, hl], [0.15 * rl, hl], [0.15 * rl, 1.25 * hl], [0, 1.25 * hl]], 20, xp, b));
    }

    // Cooler at +x: a copper drum with a filler neck, or a barrel of staves with two iron hoops and a lid of boards
    const Hd = Math.max(0.35 * R + 0.1, 0.62 * (yh - b)), yd = b + Hd;
    if (p.cooler === "drum") {
      t.add(kupfer, turned([[0, b], [Rd, b], [Rd, b + 0.012], [Rd - 0.004, b + 0.018], [Rd - 0.004, yd - 0.018], [Rd, yd - 0.012], [Rd, yd], [Rd - 0.008, yd + 0.008], [0, yd + 0.008]], seg, xc));
      const rk = 0.15 * Rd;
      t.add(kupfer, turned([[0, 0], [rk, 0], [rk, 0.03], [rk + 0.005, 0.03], [rk + 0.005, 0.04], [0, 0.04]], 16, xc + 0.45 * Rd, yd, -0.35 * Rd));
    } else {
      const r = (y: number) => Rd * (1 - 0.06 * y / Hd), dicke = Math.max(0.012, 0.06 * Rd);
      const n = Math.max(12, Math.round((2 * Math.PI * Rd) / 0.08)), fuge = 0.0015 / Rd;
      for (let i = 0; i < n; i++) {
        const s0 = (2 * Math.PI * i) / n + fuge / 2, s1 = (2 * Math.PI * (i + 1)) / n - fuge / 2;
        t.add(holz, stave(r, Hd, s0, s1, dicke, 2, 2).translate(xc, b, 0));
      }
      for (const v of [0.15, 0.82]) {
        const y1 = v * Hd - 0.015, y2 = v * Hd + 0.015;
        t.add(eisen, turned([[r(y1), y1], [r(y1) + 0.003, y1], [r(y2) + 0.003, y2], [r(y2), y2]], seg, xc, b));
      }
      const deckel = Hd - 0.02;
      t.add(holz, roundBoards(r(deckel) - dicke + 0.001, Math.max(3, Math.round((2 * Rd) / 0.12)), 0.002, 0.02).translate(xc, b + deckel, 0));
    }

    // Swan neck: from the helmet top a little up, then falling in a long curve into the cooler's top
    const start = new Vector3(xp, yh + 0.01, 0), ein = new Vector3(xc - 0.4 * Rd, yd - 0.02, 0), L = ein.x - start.x;
    const hals = new CatmullRomCurve3([
      new Vector3(xp, yh, 0), start.clone().add(new Vector3(0.05 * L, 0.03 + 0.1 * R, 0)),
      new Vector3(xp + 0.35 * L, yh + 0.02 + 0.05 * R, 0), new Vector3(xp + 0.75 * L, 0.5 * (yh + yd) + 0.03, 0),
      new Vector3(ein.x, yd + 0.04, 0), ein,
    ]);
    t.add(kupfer, new TubeGeometry(hals, 48, rn, 12, false));

    // Outlet: a thin pipe from low on the cooler's front, bent down over the flask's mouth
    const rf = 0.25 * R + 0.035, hf = 2.4 * rf, zf = Rd + rf + 0.02;
    const ya = b + hf + 0.035;
    const rp = Math.max(0.005, 0.04 * R);
    const ausl = new CatmullRomCurve3([new Vector3(xc, ya + 0.02, Rd - 0.01), new Vector3(xc, ya + 0.02, Rd + 0.5 * (zf - Rd)), new Vector3(xc, ya + 0.005, zf - 0.005), new Vector3(xc, ya - 0.02, zf)]);
    t.add(kupfer, new TubeGeometry(ausl, 16, rp, 8, false));
    if (p.flask) {
      // Flask: a flat-bottomed round bulb with a neck and a lip, one glass surface seen from both sides
      const fl: [number, number][] = [[0, 0], [0.5 * rf, 0]];
      for (let i = 0; i <= 10; i++) { const a = -Math.PI / 3 + (i / 10) * (Math.PI * 0.62); fl.push([rf * Math.cos(a), rf * (0.866 + Math.sin(a))]); }
      const yn = fl[fl.length - 1][1];
      fl.push([0.3 * rf, yn + 0.1 * rf], [0.28 * rf, hf - 0.01], [0.36 * rf, hf]);
      t.add(glas, turned(fl, 24, xc, b, zf));
    }

    if (p.board) {
      const x0 = xp - Rf - 0.04, x1 = xc + Rd + 0.04, z1 = Math.max(Rf, p.flask ? zf + rf : Rd) + 0.04, z0 = -Math.max(Rf, Rd) - 0.04;
      t.add(holz, rounded(x1 - x0, b, z1 - z0, 0.004, (x0 + x1) / 2, b / 2, (z0 + z1) / 2, 1));
    }

    return t.group();
  },
});
