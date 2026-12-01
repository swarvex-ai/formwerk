import { ExtrudeGeometry, Path, Shape, Vector3, type BufferGeometry } from "three";
import { fbm3 } from "../../core/noise";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const mineEntrance = defineAsset({
  id: "mine-entrance", category: "architecture",
  title: { de: "Stolleneingang", en: "Mine entrance" },
  description: {
    de: "Der Eingang eines Bergwerksstollens in einem Hang: ein Türstock aus Holz oder ein gemauertes Portal mit Bogen, dahinter ein dunkler Stollen mit Holzausbau, auf Wunsch ein Grubengleis heraus und Bretter vor dem Loch, für Bergwerke, Höhlen und Abenteuer.",
    en: "The mouth of a mine tunnel in a hillside: a timber frame or a masonry portal with an arch, a dark tunnel with timber sets behind it, an optional mine track running out and boards across the hole, for mines, caves and adventures.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 1.2, max: 3, step: 0.1, default: 1.8, unit: "m",
      describe: { de: "Lichte Breite des Stollens: 1,2 m bei einem engen Suchstollen, 1,8 m bei einem Förderstollen mit Gleis, 3 m bei einem großen Hauptstollen.", en: "Clear width of the tunnel: 1.2 m a narrow prospecting drift, 1.8 m a haulage tunnel with a track, 3 m a large main adit." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.6, max: 3, step: 0.1, default: 2.1, unit: "m",
      describe: { de: "Lichte Höhe des Stollens bis unter die Kappe oder den Bogen: 1,6 m, in dem man sich bückt, 2,1 m üblich, 3 m bei einem großen Portal.", en: "Clear height of the tunnel up to the cap or the arch: 1.6 m where you stoop, 2.1 m usual, 3 m a large portal." } },
    cover: { type: "number", label: { de: "Überdeckung", en: "Cover" }, min: 0.6, max: 3, step: 0.1, default: 1.4, unit: "m",
      describe: { de: "Wie hoch der Hang über dem Eingang noch ansteigt: 0,6 m bei einem flachen Hügel, 1,4 m üblich, 3 m an einer hohen Felswand.", en: "How far the hill rises above the entrance: 0.6 m a low mound, 1.4 m usual, 3 m a tall rock face." } },
    sets: { type: "number", label: { de: "Türstöcke", en: "Timber sets" }, min: 1, max: 5, step: 1, default: 3,
      describe: { de: "Wie viele Türstöcke aus zwei Stempeln und einer Kappe man im Stollen sieht, je 0,9 m auseinander; mehr Türstöcke machen den Stollen tiefer: 1 bei einem kurzen Loch, 3 üblich, 5 bei einem langen Stollen.", en: "How many timber sets of two posts and a cap you see in the tunnel, 0.9 m apart; more sets make the tunnel deeper: 1 a short hole, 3 usual, 5 a long tunnel." } },
    portal: { type: "choice", label: { de: "Portal", en: "Portal" }, options: ["timber", "stone"],
      labels: { timber: { de: "Holz", en: "Timber" }, stone: { de: "Gemauert", en: "Masonry" } }, default: "timber",
      describe: { de: "Holz: ein Türstock aus zwei Stempeln und einer Kappe vor dem Hang. Gemauert: eine Stirnmauer aus Quadern mit Rundbogen, Schlussstein und Abdeckplatte.", en: "Timber: a set of two posts and a cap in front of the hill. Masonry: a headwall of dressed stone with a round arch, a keystone and a coping slab." } },
    boarded: { type: "boolean", label: { de: "Zugenagelt", en: "Boarded up" }, default: false,
      describe: { de: "Bretter quer über dem Eingang, schief angenagelt, wie bei einem aufgegebenen Stollen.", en: "Boards nailed across the entrance at a slant, as on an abandoned mine." } },
    rails: { type: "boolean", label: { de: "Gleis", en: "Track" }, default: true,
      describe: { de: "Ein Grubengleis mit 0,6 m Spurweite, das aus dem Stollen 2 m nach vorn herausläuft.", en: "A mine track of 0.6 m gauge running 2 m out of the tunnel to the front." } },
    moss: { type: "number", label: { de: "Bewuchs", en: "Growth" }, min: 0, max: 1, step: 0.05, default: 0.5,
      describe: { de: "Moos und Gras auf den Flächen des Hangs, die nach oben zeigen: 0 kahler Fels, 0,5 ein Hang im Wald, 0,9 dicht bewachsen.", en: "Moss and grass on the faces of the hill that look up: 0 bare rock, 0.5 a wooded slope, 0.9 thickly overgrown." } },
    colour: { type: "color", label: { de: "Gesteinsfarbe", en: "Rock colour" }, default: "#7a7064",
      describe: { de: "Farbe des Gesteins: graubrauner Fels #7a7064, roter Sandstein #8a5a44, dunkler Schiefer #4e4c4e.", en: "Colour of the rock: grey-brown rock #7a7064, red sandstone #8a5a44, dark slate #4e4c4e." } },
  },
  presets: {
    adit: { label: { de: "Förderstollen", en: "Haulage adit" }, values: { width: 1.8, height: 2.1, sets: 3, rails: true } },
    "stone-portal": { label: { de: "Gemauertes Mundloch", en: "Masonry portal" }, values: { width: 2.4, height: 2.6, cover: 2, sets: 4, portal: "stone", moss: 0.3 } },
    abandoned: { label: { de: "Verlassener Stollen", en: "Abandoned mine" }, values: { width: 1.4, height: 1.8, cover: 1, sets: 2, boarded: true, rails: false, moss: 0.85 } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 5 },
  build(p, seed) {
    const fels = material("stone", p.colour, 0.5, undefined, { moss: p.moss });
    const dunkel = material("stone", "#221e1c", 2, undefined, { moss: 0 });
    const holz = material("wood", "#6a5038", 1);
    const eisen = material("iron", "#4a4642", 1, undefined, { rust: 0.6 });
    const quader = material("stone", "#a09a8e", 1, undefined, { moss: p.moss * 0.4 });
    const t = new Parts();

    const w = p.width, h = p.height, tb = 0.14 + 0.03 * w; // timber thickness
    const L = 1.2 + 0.9 * p.sets; // tunnel depth behind the face
    const Htop = h + tb + p.cover, Wf = w + 2 * (1.6 + 0.6 * p.cover);
    const plateau = L + 0.4, D = plateau + 1.2 * Htop; // the hill reaches D back from the face
    // Every part moves back by half the hill, so the origin sits at the centre of its footprint
    const add = (m: typeof fels, g: BufferGeometry) => t.add(m, g.translate(0, 0, D / 2));
    // Hill height at x: full over the entrance, falling to the ground at both ends
    const Hf = (x: number) => Htop * (1 - Math.min(1, (2 * Math.abs(x)) / Wf) ** 4);
    // Rock relief, faded out next to the portal so the frame meets a flat face
    const fade = (x: number, y: number) => {
      const dx = Math.max(0, Math.abs(x) - w / 2 - tb), dy = Math.max(0, y - h - tb);
      const d = Math.hypot(dx, dy);
      return Math.min(1, Math.max(0, (d - 0.35) / 0.8));
    };
    const relief = (x: number, y: number, z: number) => fbm3(x * 0.5 + 7, y * 0.5, z * 0.5, seed) - 0.5;
    // The face: upright next to the portal, leaning back more and more towards the flanks, with broken relief
    const face = (x: number, y: number) => fade(x, y) * (-(0.15 + 0.9 * ((2 * x) / Wf) ** 2) * y + 0.8 * relief(x, y, 0));

    // 1. The hill: one grid across x and along a profile up the face, over the top and down the back. Columns and
    // rows repeat at the opening's edges, so the opening is a notch with straight walls pushed back to the tunnel end.
    const NA = 14, NB = 8, cols: { x: number; inside: boolean }[] = [];
    for (let k = 0; k <= NA; k++) cols.push({ x: -Wf / 2 + (Wf / 2 - w / 2) * (k / NA), inside: false });
    for (let k = 0; k <= NB; k++) cols.push({ x: -w / 2 + w * (k / NB), inside: true });
    for (let k = 0; k <= NA; k++) cols.push({ x: w / 2 + (Wf / 2 - w / 2) * (k / NA), inside: false });
    const J1 = 8, J2 = 8, P = 8, S = 8;
    type Row = { kind: "low" | "face" | "top" | "back"; s: number; inside: boolean };
    const rows: Row[] = [];
    for (let k = 0; k <= J1; k++) rows.push({ kind: "low", s: k / J1, inside: true });
    for (let k = 0; k <= J2; k++) rows.push({ kind: "face", s: k / J2, inside: false });
    for (let k = 1; k <= P; k++) rows.push({ kind: "top", s: k / P, inside: false });
    for (let k = 1; k <= S; k++) rows.push({ kind: "back", s: k / S, inside: false });
    const at = (i: number, j: number) => {
      const c = cols[i], r = rows[j], x = c.x, H = Hf(x);
      if (r.kind === "low" || r.kind === "face") {
        const y = r.kind === "low" ? Math.min(h * r.s, H) : Math.min(H, h + (H - h) * r.s);
        if (c.inside && r.inside) return new Vector3(x, y, -L);
        return new Vector3(x, y, face(x, y));
      }
      const brow = new Vector3(x, H, face(x, H));
      if (r.kind === "top") {
        // the top runs back almost level, with a rounded brow and some relief
        const z = brow.z + (-plateau - brow.z) * r.s;
        const y = H * (1 + 0.04 * Math.sin(Math.PI * r.s)) + 0.5 * relief(x, 0, z) * Math.min(1, r.s * 3) * (H / Htop);
        return new Vector3(x, Math.max(0, y), z);
      }
      // the back slopes down to the ground in a quarter curve
      const a = (r.s * Math.PI) / 2, z = -plateau - 1.2 * Htop * Math.sin(a);
      const y = H * Math.cos(a) + 0.5 * relief(x, 0, z) * Math.cos(a) * (H / Htop);
      return new Vector3(x, Math.max(0, y), z);
    };
    const nu = cols.length - 1, nv = rows.length - 1;
    const f = (u: number, v: number) => {
      const fi = Math.min(nu, Math.max(0, u * nu)), fj = Math.min(nv, Math.max(0, v * nv));
      const i0 = Math.min(nu - 1, Math.floor(fi)), j0 = Math.min(nv - 1, Math.floor(fj)), a = fi - i0, b = fj - j0;
      const p00 = at(i0, j0), p10 = at(i0 + 1, j0), p01 = at(i0, j0 + 1), p11 = at(i0 + 1, j0 + 1);
      return p00.multiplyScalar((1 - a) * (1 - b)).add(p10.multiplyScalar(a * (1 - b))).add(p01.multiplyScalar((1 - a) * b)).add(p11.multiplyScalar(a * b));
    };
    add(fels, grid(nu, nv, f, (q) => new Vector3(q.x * 0.2, q.y + 2, q.z + D / 2)));

    // 2. The tunnel lining: dark walls, ceiling, floor and end, just inside the notch
    const e = 0.01, xl = -w / 2 + e, xr = w / 2 - e, yc = h - e, z0 = -0.02, z1 = -L + e;
    const lin = (u: number, v: number, a: Vector3, b: Vector3, c: Vector3) => a.clone().add(b.clone().sub(a).multiplyScalar(u)).add(c.clone().sub(a).multiplyScalar(v));
    const wand = (a: Vector3, b: Vector3, c: Vector3, n: Vector3) => grid(1, 1, (u, v) => lin(u, v, a, b, c), () => n);
    add(dunkel, wand(new Vector3(xl, 0, z0), new Vector3(xl, 0, z1), new Vector3(xl, yc, z0), new Vector3(1, 0, 0)));
    add(dunkel, wand(new Vector3(xr, 0, z0), new Vector3(xr, 0, z1), new Vector3(xr, yc, z0), new Vector3(-1, 0, 0)));
    add(dunkel, wand(new Vector3(xl, yc, z0), new Vector3(xr, yc, z0), new Vector3(xl, yc, z1), new Vector3(0, -1, 0)));
    add(dunkel, wand(new Vector3(xl, 0.004, z0), new Vector3(xr, 0.004, z0), new Vector3(xl, 0.004, z1), new Vector3(0, 1, 0)));
    add(dunkel, wand(new Vector3(xl, 0, z1), new Vector3(xr, 0, z1), new Vector3(xl, yc, z1), new Vector3(0, 0, 1)));

    // 3. Timber sets inside the tunnel, 0.9 m apart, just within the lining
    for (let k = 1; k < p.sets; k++) {
      const z = -0.9 * k;
      for (const s of [-1, 1]) add(holz, rounded(tb, h - tb, tb, 0.02, s * (w / 2 - e - tb / 2), (h - tb) / 2, z));
      add(holz, rounded(w - 2 * e, tb, tb, 0.02, 0, h - e - tb / 2, z));
    }

    // 4. The portal: a front timber set around the opening, or a masonry headwall with a round arch
    if (p.portal === "timber") {
      for (const s of [-1, 1]) add(holz, rounded(tb, h, tb, 0.02, s * (w / 2 + tb / 2), h / 2, tb / 2 - 0.04));
      add(holz, rounded(w + 2 * tb + 0.24, tb, tb, 0.02, 0, h + tb / 2, tb / 2 - 0.04));
    } else {
      const m = 0.45, top = h + 0.55, sd = 0.35, yA = h - w / 2;
      const wall = new Shape();
      wall.moveTo(-w / 2 - m, 0); wall.lineTo(w / 2 + m, 0); wall.lineTo(w / 2 + m, top); wall.lineTo(-w / 2 - m, top); wall.closePath();
      const hole = new Path();
      hole.moveTo(-w / 2, 0); hole.lineTo(w / 2, 0); hole.lineTo(w / 2, yA); hole.absarc(0, yA, w / 2, 0, Math.PI, false); hole.closePath();
      wall.holes.push(hole);
      add(quader, new ExtrudeGeometry(wall, { depth: sd, bevelEnabled: false, curveSegments: 16 }).translate(0, 0, -0.1));
      add(quader, rounded(0.26, 0.36, sd + 0.06, 0.02, 0, h + 0.1, sd / 2 - 0.1 + 0.03));
      add(quader, rounded(w + 2 * m + 0.2, 0.14, sd + 0.12, 0.02, 0, top + 0.07, sd / 2 - 0.1 + 0.02));
    }
    const front = p.portal === "timber" ? tb - 0.04 : 0.25;

    // 5. Boards nailed across the entrance at a slant, from their own random stream
    if (p.boarded) {
      const r = rng(seed + 1), n = Math.max(2, Math.floor(h / 0.5));
      for (let k = 0; k < n; k++) {
        const y = 0.35 + ((h - 0.5) * (k + 0.5)) / n, tilt = (r() - 0.5) * 0.16;
        add(holz, rounded(w + 0.3, 0.18, 0.03, 0.008, 0, 0, 0).rotateZ(tilt).translate((r() - 0.5) * 0.1, y, front + 0.02 + 0.012 * k));
      }
    }

    // 6. A mine track of 0.6 m gauge from the tunnel end out to 2 m in front
    if (p.rails) {
      const za = -L + 0.15, zb = 2, len = zb - za;
      for (const s of [-1, 1]) add(eisen, rounded(0.035, 0.06, len, 0.005, s * 0.3175, 0.06 + 0.03, za + len / 2));
      for (let z = zb - 0.3; z > za; z -= 0.7) add(holz, rounded(0.9, 0.06, 0.12, 0.01, 0, 0.035, z));
    }

    return t.group();
  },
});
