import { CatmullRomCurve3, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

// A tube along the points `weg` with radius r; `zu` closes it into a ring
const rohr = (weg: Vector3[], r: number, teile: number, zu = false, rund = 6) =>
  new TubeGeometry(new CatmullRomCurve3(weg, zu, "centripetal"), teile, r, rund, zu);

// The convex hull of points in the xy plane (monotone chain), anticlockwise
function huelle(pts: [number, number][]): [number, number][] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const kreuz = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const unten: [number, number][] = [], oben: [number, number][] = [];
  for (const q of p) { while (unten.length > 1 && kreuz(unten[unten.length - 2], unten[unten.length - 1], q) <= 0) unten.pop(); unten.push(q); }
  for (const q of [...p].reverse()) { while (oben.length > 1 && kreuz(oben[oben.length - 2], oben[oben.length - 1], q) <= 0) oben.pop(); oben.push(q); }
  return [...unten.slice(0, -1), ...oben.slice(0, -1)];
}

export const ropeTwister = defineAsset({
  id: "rope-twister", category: "props",
  title: { de: "Seilerrad", en: "Rope twister" },
  description: {
    de: "Das Drehrad eines Seilers: ein Ständer aus einem Balken auf einem Fußkreuz mit Streben, vorne ein Kopfbrett mit eisernen Haken, die sich auf kleinen Wirteln drehen; ein großes Speichenrad treibt sie über eine umlaufende Schnur, hinten sitzt die Kurbel. Von jedem Haken läuft eine Litze nach vorne und hängt bis auf den Boden durch. Rad, Achse und Kurbel drehen sich als bewegliches Teil „wheel“. Für Seilereien, Reeperbahnen, Werften und Dorfhandwerk.",
    en: "A ropemaker's twisting wheel: a stand of one post on a cross foot with braces, in front a head board with iron hooks that turn on small whirls; a big spoked wheel drives them through an endless cord, the crank sits at the back. From each hook a strand runs forward and sags down to the floor. Wheel, axle and crank turn as the movable part \"wheel\". For ropewalks, rope yards, shipyards and village crafts.",
  },
  params: {
    height: { type: "number", label: { de: "Hakenhöhe", en: "Hook height" }, min: 1, max: 1.6, step: 0.01, default: 1.3, unit: "m",
      describe: { de: "Höhe der Haken über dem Boden: 1 m für einen kleinen Ständer, 1,3 m üblich (etwa Hüfthöhe bis Brusthöhe), 1,6 m für lange Reeperbahnen.", en: "Height of the hooks above the floor: 1 m for a small stand, 1.3 m usual (about hip to chest height), 1.6 m for long ropewalks." } },
    wheel: { type: "number", label: { de: "Raddurchmesser", en: "Wheel diameter" }, min: 0.5, max: 1.1, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Durchmesser des Speichenrads: 0,5 m ein kleines Handrad, 0,8 m üblich, 1,1 m ein großes Rad (unter niedrigen Haken kleiner, damit es über dem Boden bleibt).", en: "Diameter of the spoked wheel: 0.5 m a small hand wheel, 0.8 m usual, 1.1 m a big wheel (smaller under low hooks, so it stays clear of the floor)." } },
    hooks: { type: "integer", label: { de: "Haken", en: "Hooks" }, min: 2, max: 4, default: 3,
      describe: { de: "Wie viele Haken nebeneinander drehen, eine Litze je Haken: 2 für Bindfaden, 3 für ein übliches Seil, 4 für ein vierschäftiges Seil.", en: "How many hooks turn side by side, one strand per hook: 2 for twine, 3 for a usual rope, 4 for a four-strand rope." } },
    strands: { type: "number", label: { de: "Litzenlänge", en: "Strand length" }, min: 0, max: 3, step: 0.05, default: 1.6, unit: "m",
      describe: { de: "Wie weit die Litzen von den Haken nach vorne reichen, bis zu ihrem Ende auf dem Boden: 0 leere Haken, 1,6 m üblich, 3 m ein langes Stück.", en: "How far the strands reach forward from the hooks to their end on the floor: 0 empty hooks, 1.6 m usual, 3 m a long piece." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a5634",
      describe: { de: "Farbe des Holzes: Eiche #7a5634, Buche #a07850, dunkel geölt #4e3622.", en: "Colour of the wood: oak #7a5634, beech #a07850, dark oiled #4e3622." } },
    fibre: { type: "color", label: { de: "Faser", en: "Fibre" }, default: "#b89a64",
      describe: { de: "Farbe der Litzen und der Antriebsschnur: Hanf #b89a64, Manila #c9a66b, Flachs #d8cba4, geteert #4a3a2a.", en: "Colour of the strands and the drive cord: hemp #b89a64, manila #c9a66b, flax #d8cba4, tarred #4a3a2a." } },
  },
  presets: {
    ropewalk: { label: { de: "Reeperbahn", en: "Ropewalk" }, values: { height: 1.45, wheel: 1, strands: 3 } },
    twine: { label: { de: "Bindfaden", en: "Twine" }, values: { height: 1.05, wheel: 0.55, hooks: 2, strands: 1, fibre: "#d8cba4" } },
    cable: { label: { de: "Vierschäftig", en: "Four-strand" }, values: { hooks: 4, wood: "#4e3622", fibre: "#4a3a2a" } },
  },
  rig: { wheel: { label: { de: "Rad", en: "Wheel" }, type: "rotate", axis: [0, 0, 1], min: 0, max: 360 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 14000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.wood, 1, 650, { grain: "part" }), eisen = material("iron", "#4a4440", 4);
    const faser = material("plastic", p.fibre, 1, 550);
    const t = new Parts();
    const hy = p.height, n = p.hooks, sp = 0.15;
    // The wheel hangs under the whirls with 12 cm to spare and at least 8 cm over the floor
    const R = Math.min(p.wheel / 2, (hy - 0.12 - 0.08) / 2), yA = hy - 0.12 - R;
    const zB = 0.09, zW = 0.15, rw = 0.035, xs = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * sp);
    // Foot: two crossed beams, halved into each other, with four braces up to the post
    t.add(holz, grained(rounded(0.9, 0.1, 0.1, 0.008, 0, 0.05, 0), "x"));
    t.add(holz, grained(rounded(0.1, 0.1, 0.9, 0.008, 0, 0.05, 0), "z"));
    const hp = hy + 0.11;
    t.add(holz, grained(rounded(0.12, hp - 0.1, 0.12, 0.008, 0, 0.1 + (hp - 0.1) / 2, 0), "y"));
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      // Each brace runs from 0.36 m out on its beam to 0.36 m up the post, at 45°
      const l = 0.36 * Math.SQRT2;
      const g = rounded(0.06, l, 0.06, 0.006).rotateX((-dz * Math.PI) / 4).rotateZ((dx * Math.PI) / 4);
      t.add(holz, grained(g.translate(dx * 0.24, 0.1 + 0.18, dz * 0.24), "y"));
    }
    // Head board across the front of the post, the hooks through it at hook height
    const bw = (n - 1) * sp + 0.26;
    t.add(holz, grained(rounded(bw, 0.2, 0.06, 0.008, 0, hy, zB), "x"));
    // Whirls in front of the board, iron hooks through them: a shaft forward, then a curl turning up and back
    const zt = 0.36, rk = 0.026;
    for (const x of xs) {
      t.add(holz, grained(turned([[0.0085, 0], [rw, 0], [rw - 0.008, 0.012], [rw - 0.008, 0.018], [rw, 0.03], [0.0085, 0.03]], 16).rotateX(Math.PI / 2).translate(x, hy, zW - 0.015), "z"));
      t.add(eisen, turned([[0.001, 0], [0.008, 0], [0.008, zt - 0.05], [0.001, zt - 0.05]], 8).rotateX(Math.PI / 2).translate(x, hy, 0.05));
      const krumm: Vector3[] = [];
      for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI * 0.95; krumm.push(new Vector3(x, hy + rk - rk * Math.cos(a), zt + rk * Math.sin(a))); }
      t.add(eisen, rohr([new Vector3(x, hy, zt - 0.02), ...krumm], 0.006, 12, false, 6));
      t.add(eisen, new SphereGeometry(0.0062, 6, 4).translate(krumm[8].x, krumm[8].y, krumm[8].z));
    }
    // The drive cord: one endless loop round the rim of the wheel and over the whirls
    const rs = 0.006, kreis: [number, number][] = [];
    for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; kreis.push([Math.cos(a) * (R + rs - 0.002), yA + Math.sin(a) * (R + rs - 0.002)]); }
    for (const x of xs) for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; kreis.push([x + Math.cos(a) * (rw - 0.008 + rs - 0.002), hy + Math.sin(a) * (rw - 0.008 + rs - 0.002)]); }
    const ring = huelle(kreis), schnur: Vector3[] = [];
    for (let i = 0; i < ring.length; i++) {
      const [a, b] = [ring[i], ring[(i + 1) % ring.length]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(l / 0.04));
      for (let k = 0; k < m; k++) schnur.push(new Vector3(a[0] + ((b[0] - a[0]) * k) / m, a[1] + ((b[1] - a[1]) * k) / m, zW));
    }
    t.add(faser, rohr(schnur, rs, 160, true, 6));
    // Strands: from each hook forward, sagging down to the floor and lying on it to their end, drawing a little together
    if (p.strands > 0) {
      const L = p.strands, fall = Math.min(L, 0.45 + 0.5 * hy), z0 = zt + rk - 0.013;
      for (const x of xs) {
        const weg: Vector3[] = [], rl = 0.01;
        for (let i = 0; i <= 24; i++) {
          const s = i / 24, z = z0 + L * s, f = Math.min(1, (z - z0) / fall);
          weg.push(new Vector3(x * (1 - 0.5 * s), rl + (hy + rk - rl) * (1 - f) * (1 - f), z));
        }
        t.add(faser, rohr(weg, rl, 48));
        t.add(faser, new SphereGeometry(rl * 1.25, 6, 4).translate(weg[24].x, weg[24].y, weg[24].z));
      }
    }
    // Wheel, hub, spokes, axle and crank turn together about the axle at (0, yA), built where they sit
    const rad = t.moving("wheel", 0, yA, 0);
    rad.add(holz, turned([[R - 0.04, -0.02], [R, -0.02], [R, -0.008], [R - 0.006, -0.004], [R - 0.006, 0.004], [R, 0.008], [R, 0.02], [R - 0.04, 0.02], [R - 0.04, -0.02]], 64).rotateX(Math.PI / 2).translate(0, yA, zW));
    rad.add(holz, turned([[0.02, 0.065], [0.05, 0.065], [0.055, 0.09], [0.055, 0.19], [0.05, 0.21], [0.02, 0.21]], 16).rotateX(Math.PI / 2).translate(0, yA, 0));
    const sk = R - 0.04 - 0.05;
    for (let k = 0; k < 8; k++) rad.add(holz, turned([[0.001, 0], [0.016, 0], [0.013, sk * 0.5], [0.011, sk + 0.01], [0.001, sk + 0.01]], 6, 0, 0.05).rotateZ((k * Math.PI) / 4).translate(0, yA, zW));
    rad.add(holz, turned([[0.001, 0], [0.02, 0], [0.02, 0.3], [0.001, 0.33]], 12).rotateX(-Math.PI / 2).translate(0, yA, 0.2));
    // Crank at the back: an arm down from the axle end and a turned handle sticking out backwards
    rad.add(holz, grained(rounded(0.06, 0.3, 0.04, 0.008, 0, yA - 0.12, -0.12), "y"));
    rad.add(holz, turned([[0.001, 0], [0.02, 0], [0.024, 0.04], [0.022, 0.13], [0.026, 0.15], [0.001, 0.16]], 12).rotateX(-Math.PI / 2).translate(0, yA - 0.24, -0.14));
    return t.group();
  },
});
