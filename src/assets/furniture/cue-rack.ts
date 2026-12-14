import { BoxGeometry, BufferGeometry, CylinderGeometry, Quaternion, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const cueRack = defineAsset({
  id: "cue-rack", category: "furniture",
  title: { de: "Queueständer", en: "Cue rack" },
  description: {
    de: "Ein Ständer aus Holz für Billardqueues, für Billardräume, Kneipen und Vereinsheime: ein Brett mit zwei Pfosten und einer Leiste mit Haltestiften oder ein runder Ständer mit Mittelsäule; die Queues stehen schräg darin, dazu ein Bord mit Kreidewürfeln und ein Kugeldreieck.",
    en: "A wooden stand for billiard cues, for billiard rooms, bars and club houses: a board with two posts and a rail with pegs, or a round stand with a centre post; the cues lean in it, with a shelf for chalk cubes and a ball triangle.",
  },
  params: {
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["upright", "round"],
      labels: { upright: { de: "Gestell", en: "upright" }, round: { de: "rund", en: "round" } }, default: "upright",
      describe: { de: "Gestell: ein Bodenbrett mit zwei Pfosten und einer Leiste, die Queues lehnen in einer Reihe nach hinten. Rund: eine Bodenscheibe, eine Säule und eine obere Scheibe, die Queues stehen im Kreis.", en: "Upright: a floor board with two posts and a rail, the cues lean back in a row. Round: a floor disc, a post and a top disc, the cues stand in a circle." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 1, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite des Gestells außen oder Durchmesser des runden Ständers: 0,4 m für vier Queues, 0,6 m üblich, 1 m im Verein.", en: "Outside width of the upright or diameter of the round stand: 0.4 m for four cues, 0.6 m usual, 1 m at a club." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.9, max: 1.3, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Höhe der oberen Leiste oder Scheibe, an der die Queues lehnen: 1,1 m üblich; die Queues sind 1,46 m lang und ragen darüber hinaus.", en: "Height of the top rail or disc the cues lean on: 1.1 m usual; the cues are 1.46 m long and reach above it." } },
    cues: { type: "integer", label: { de: "Queues", en: "Cues" }, min: 0, max: 16, default: 8,
      describe: { de: "Wie viele Queues im Ständer stehen: 0 leer, 8 üblich, 16 voll; ein schmaler Ständer fasst weniger (ein Queue je 6,5 cm), die Plätze sind zufällig belegt.", en: "How many cues stand in the rack: 0 empty, 8 usual, 16 full; a narrow rack holds fewer (one cue per 6.5 cm), and the places taken are random." } },
    shelf: { type: "boolean", label: { de: "Bord", en: "Shelf" }, default: true,
      describe: { de: "An: ein Bord mit Kreidewürfeln, beim Gestell hinter den Queues, beim runden Ständer als Teller an der Säule.", en: "On: a shelf with chalk cubes, behind the cues on the upright, as a tray on the post of the round stand." } },
    triangle: { type: "boolean", label: { de: "Dreieck", en: "Triangle" }, default: true,
      describe: { de: "An: ein hölzernes Kugeldreieck, am Gestell an einem Stift außen am rechten Pfosten, beim runden Ständer auf der oberen Scheibe (erst ab 0,55 m Durchmesser).", en: "On: a wooden ball triangle, on a peg outside the right post of the upright, lying on the top disc of the round stand (from 0.55 m across)." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#6b4428",
      describe: { de: "Farbe des Ständers: #6b4428 Nussbaum, #b98f5e helle Eiche, #2a2522 schwarz gebeizt.", en: "Colour of the rack: #6b4428 walnut, #b98f5e light oak, #2a2522 stained black." } },
    butt: { type: "color", label: { de: "Queueende", en: "Cue butt" }, default: "#2b1d16",
      describe: { de: "Farbe des dicken unteren Queueteils: #2b1d16 Ebenholz, #7a2026 weinrot, #24406e blau.", en: "Colour of the thick lower part of the cues: #2b1d16 ebony, #7a2026 burgundy, #24406e blue." } },
  },
  presets: {
    club: { label: { de: "Verein", en: "Club" }, values: { width: 0.95, height: 1.2, cues: 14, wood: "#2a2522" } },
    "round-stand": { label: { de: "Rundständer", en: "Round stand" }, values: { style: "round", width: 0.6, cues: 12, butt: "#7a2026" } },
    home: { label: { de: "Zuhause", en: "Home" }, values: { width: 0.42, height: 1, cues: 3, triangle: false, wood: "#b98f5e" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p, seed) {
    // Five draw calls: the rack, the maple shafts, the cue butts, the white joints and ferrules, the blue tips and chalk
    const holz = material("wood", p.wood, 1, 650, { grain: "part" }), ahorn = material("wood", "#dcc08c", 1, 700, { plain: true });
    const griff = material("paint", p.butt, 1, 900), weiss = material("plastic", "#eee8da"), blau = material("plastic", "#3d64a8");
    const t = new Parts();
    const W = p.width, H = p.height, rund = p.style === "round", z = rng(seed), y0 = 0.04;
    // One cue, built along y from its butt end at the origin: the butt with its bumper, a white joint, the tapering
    // maple shaft, the white ferrule and the blue tip
    const queue = (unten: Vector3, oben: Vector3) => {
      const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), oben.clone().sub(unten).normalize());
      const auf = (g: BufferGeometry) => g.applyQuaternion(q).translate(unten.x, unten.y, unten.z);
      t.add(griff, auf(turned([[0, 0], [0.0135, 0], [0.0145, 0.012], [0.0142, 0.25], [0.0128, 0.72], [0, 0.72]], 10)));
      t.add(weiss, auf(turned([[0, 0.72], [0.0131, 0.72], [0.0128, 0.735], [0, 0.735]], 10)));
      t.add(ahorn, auf(turned([[0, 0.735], [0.0122, 0.735], [0.0068, 1.425], [0, 1.425]], 10)));
      t.add(weiss, auf(turned([[0, 1.425], [0.0068, 1.425], [0.0066, 1.448], [0, 1.448]], 10)));
      t.add(blau, auf(turned([[0, 1.448], [0.0066, 1.448], [0.0058, 1.456], [0, 1.46]], 10)));
    };
    // The ball triangle for 15 balls: three bars round a side of 0.33 m, lying in x/z about its centre
    const s = 0.33, ri = s / (2 * Math.sqrt(3)), Rc = s / Math.sqrt(3);
    const dreieck = () => [0, 1, 2].map((k) => new BoxGeometry(0.025, 0.028, s + 0.03).translate(ri, 0, 0).rotateY((k * 2 * Math.PI) / 3));
    // Chalk cubes on a shelf, turned at random from their own stream
    const kreide = (punkte: [number, number][], y: number) => {
      const k = rng(seed + 1);
      for (const [x, zz] of punkte) t.add(blau, new BoxGeometry(0.022, 0.022, 0.022).rotateY(k() * Math.PI).translate(x, y + 0.011, zz));
    };

    if (!rund) {
      // The upright: a floor board with a lip in front, two posts, a top rail with pegs between the cue places
      const xp = W / 2 - 0.025, zp = -0.08, innen = 2 * xp - 0.06;
      t.add(holz, grained(rounded(W, y0, 0.3, 0.006, 0, y0 / 2, -0.03), "x"));
      t.add(holz, grained(rounded(2 * xp - 0.05, 0.03, 0.02, 0.004, 0, y0 + 0.015, 0.105), "x"));
      for (const k of [-1, 1]) t.add(holz, grained(rounded(0.05, H + 0.02 - y0, 0.05, 0.005, k * xp, y0 + (H + 0.02 - y0) / 2, zp), "y"));
      t.add(holz, grained(rounded(2 * xp + 0.05, 0.05, 0.05, 0.005, 0, H - 0.005, zp), "x"));
      const platz = Math.max(1, Math.floor(innen / 0.065)), slot = innen / platz;
      for (let k = 0; k <= platz; k++)
        t.add(holz, grained(new CylinderGeometry(0.007, 0.007, 0.07, 8).rotateX(Math.PI / 2).translate(-innen / 2 + k * slot, H, -0.02), "z"));
      // The cues stand on the board behind the lip and lean back against the rail between the pegs
      const frei = Array.from({ length: platz }, (_, k) => k), n = Math.min(p.cues, platz);
      for (let k = 0; k < n; k++) {
        const x = -innen / 2 + (frei.splice(Math.floor(z() * frei.length), 1)[0] + 0.5) * slot;
        queue(new Vector3(x, y0, 0.06), new Vector3(x, H, -0.0415));
      }
      // The shelf between the posts, behind the cues, with two chalk cubes at its right end
      const ys = 0.42 * H;
      if (p.shelf) {
        t.add(holz, grained(rounded(2 * xp - 0.05, 0.02, 0.16, 0.004, 0, ys - 0.01, -0.09), "x"));
        kreide([[xp - 0.08, -0.12], [xp - 0.12, -0.13]], ys);
      }
      // The triangle hangs on a peg outside the right post, apex down, in the plane of the post's side
      if (p.triangle) {
        const yh = H - 0.12, xh = xp + 0.025 + 0.032;
        t.add(holz, grained(new CylinderGeometry(0.008, 0.008, 0.064, 8).rotateZ(Math.PI / 2).translate(xp + 0.057, yh, zp), "x"));
        dreieck().forEach((g, k) => t.add(holz, grained(g.rotateZ(Math.PI / 2).translate(xh, yh + 0.008 + 0.0125 - ri, zp), k ? "y" : "z")));
      }
    } else {
      // The round stand: a floor disc with a collar for the butts, a turned post, a top disc and a knob
      const Rb = W / 2, rb = Rb - 0.045, rt = rb + 0.02;
      t.add(holz, turned([[0, 0], [Rb - 0.01, 0], [Rb, 0.01], [Rb, y0 - 0.01], [Rb - 0.01, y0], [0, y0]], 32));
      t.add(holz, turned([[rb - 0.025, y0], [rb + 0.025, y0], [rb + 0.025, y0 + 0.03], [rb - 0.025, y0 + 0.03], [rb - 0.025, y0]], 32));
      t.add(holz, turned([[0.045, y0], [0.03, y0 + 0.05], [0.026, 0.5 * H], [0.03, H - 0.06], [0.026, H], [0, H]], 12));
      t.add(holz, turned([[0, H], [rt + 0.025, H], [rt + 0.025, H + 0.03], [0, H + 0.03]], 32));
      t.add(holz, turned([[0, H + 0.03], [0.022, H + 0.03], [0.03, H + 0.055], [0.018, H + 0.08], [0, H + 0.085]], 12));
      const platz = Math.max(1, Math.floor((2 * Math.PI * rt) / 0.065)), frei = Array.from({ length: platz }, (_, k) => k), n = Math.min(p.cues, platz);
      for (let k = 0; k < n; k++) {
        const w = ((frei.splice(Math.floor(z() * frei.length), 1)[0] + 0.5) / platz) * 2 * Math.PI;
        queue(new Vector3(rb * Math.sin(w), y0, rb * Math.cos(w)), new Vector3(rt * Math.sin(w), H, rt * Math.cos(w)));
      }
      // The tray on the post with three chalk cubes, inside the ring of cues
      const ys = 0.42 * H, rs = rb - 0.04;
      if (p.shelf) {
        t.add(holz, turned([[0, ys - 0.02], [rs, ys - 0.02], [rs, ys + 0.008], [rs - 0.008, ys + 0.008], [rs - 0.008, ys], [0, ys]], 24));
        kreide([0, 1, 2].map((k) => [0.065 * Math.sin(k * 2.1 + 0.5), 0.065 * Math.cos(k * 2.1 + 0.5)] as [number, number]), ys);
      }
      // The triangle lies on the top disc round the knob when the disc is wide enough to keep it inside the cues
      if (p.triangle && rt - 0.016 > Rc + 0.0125) for (const g of dreieck()) t.add(holz, grained(g.rotateY(Math.PI / 2).translate(0, H + 0.044, 0), "x"));
    }
    return t.group();
  },
});
