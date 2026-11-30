import { BufferGeometry, ExtrudeGeometry, Path, Shape, SphereGeometry, TorusGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const suitcase = defineAsset({
  id: "suitcase", category: "props",
  title: { de: "Koffer", en: "Suitcase" },
  description: {
    de: "Ein alter Reisekoffer für Bahnhöfe, Dachböden, Hotels und Reisende: zwei Schalen mit einem Rand an der Fuge, ein Tragegriff oben, zwei Schlösser, auf Wunsch Eckkappen aus Metall und Lederriemen mit Schnallen. Er steht aufrecht auf vier Nieten.",
    en: "An old travel suitcase for stations, attics, hotels and travellers: two shells with a rim at the seam, a carrying handle on top, two latches, and if wanted metal corner caps and leather straps with buckles. It stands upright on four studs.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.4, max: 0.9, step: 0.01, default: 0.65, unit: "m",
      describe: { de: "Länge entlang x: 0,4 m ein Kosmetikkoffer, 0,65 m ein üblicher Koffer, 0,9 m ein großer Überseekoffer.", en: "Length along x: 0.4 m a vanity case, 0.65 m a usual suitcase, 0.9 m a large steamer case." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.28, max: 0.6, step: 0.01, default: 0.42, unit: "m",
      describe: { de: "Höhe des stehenden Koffers ohne Griff: 0,28 m klein, 0,42 m üblich, 0,6 m groß.", en: "Height of the standing case without the handle: 0.28 m small, 0.42 m usual, 0.6 m large." } },
    thickness: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.12, max: 0.3, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Dicke von vorn nach hinten: 0,12 m eine flache Aktentasche, 0,2 m üblich, 0,3 m ein dicker Koffer.", en: "Thickness from front to back: 0.12 m a flat attaché, 0.2 m usual, 0.3 m a deep case." } },
    roundness: { type: "number", label: { de: "Rundung", en: "Roundness" }, min: 0.005, max: 0.03, step: 0.001, default: 0.018, unit: "m",
      describe: { de: "Radius der Kanten: 0,005 m eckige Hartpappe, 0,018 m weiches Leder, 0,03 m ganz rund.", en: "Radius of the edges: 0.005 m square fibreboard, 0.018 m soft leather, 0.03 m fully rounded." } },
    straps: { type: "integer", label: { de: "Riemen", en: "Straps" }, min: 0, max: 2, default: 2,
      describe: { de: "Lederriemen mit Schnalle vorn, die einmal um den Koffer laufen: 0 keine, 2 einer an jeder Seite.", en: "Leather straps with a buckle at the front that run once around the case: 0 none, 2 one near each end." } },
    corners: { type: "boolean", label: { de: "Eckkappen", en: "Corners" }, default: true,
      describe: { de: "Metallkappen auf den acht Ecken, die die Kanten schützen.", en: "Metal caps on the eight corners that protect the edges." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#7a4a2a",
      describe: { de: "Farbe der Schalen: braunes Leder #7a4a2a, Hartpappe in Grün #4f6150, Creme #d8c7a0.", en: "Colour of the shells: brown leather #7a4a2a, green fibreboard #4f6150, cream #d8c7a0." } },
    trim: { type: "color", label: { de: "Besatz", en: "Trim" }, default: "#3e2616",
      describe: { de: "Farbe von Rand, Riemen und Griff: dunkles Leder #3e2616, Schwarz #222222, Hellbraun #a0703e.", en: "Colour of the rim, straps and handle: dark leather #3e2616, black #222222, tan #a0703e." } },
    fittings: { type: "color", label: { de: "Beschläge", en: "Fittings" }, default: "#c2a35a",
      describe: { de: "Farbe von Schlössern, Ecken, Schnallen und Nieten: Messing #c2a35a, Chrom #b8bcc0.", en: "Colour of the latches, corners, buckles and studs: brass #c2a35a, chrome #b8bcc0." } },
  },
  presets: {
    leather: { label: { de: "Lederkoffer", en: "Leather case" }, values: { straps: 2, corners: true } },
    fibreboard: { label: { de: "Hartpappe", en: "Fibreboard" }, values: { roundness: 0.006, straps: 0, colour: "#4f6150", trim: "#222222", fittings: "#b8bcc0" } },
    vanity: { label: { de: "Kosmetikkoffer", en: "Vanity case" }, values: { length: 0.4, height: 0.3, thickness: 0.16, roundness: 0.012, straps: 0, corners: false, colour: "#d8c7a0", trim: "#a0703e" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 9000, drawCalls: 3 },
  build(p) {
    const t = new Parts(), L = p.length, H = p.height, T = p.thickness, r = p.roundness;
    // Packed with clothes: about 10 kg for the usual size
    const schale = material("paint", p.colour, 1, 180), besatz = material("paint", p.trim), metall = material("metal", p.fittings);
    // The case stands on studs 8 mm high; y0 is its underside, yt its top
    const st = 0.008, y0 = st, yt = st + H, ym = y0 + H / 2, fuge = 0.004;

    // Two shells, each a rounded box, with a groove at the seam (z = 0) where their rounded edges meet
    for (const s of [-1, 1]) t.add(schale, rounded(L, H, T / 2 - fuge / 2, r, 0, ym, (s * (T / 2 + fuge / 2)) / 2));
    // The rim: a thin slab at the seam that stands 2.5 mm proud of the shells all round
    const rand = 0.0025;
    t.add(besatz, rounded(L + 2 * rand, H + 2 * rand, 0.014, Math.min(r + rand, 0.006), 0, ym, 0));

    // Studs under the bottom
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      t.add(metall, new SphereGeometry(0.011, 10, 4, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(1, st / 0.011, 1).translate(sx * (L / 2 - 0.06), st, sz * (T / 2 - Math.min(0.04, T / 4))));

    if (p.corners) {
      // Corner caps: rounded cubes 1 mm larger than the shell's corner, so their outside follows its rounding
      const c = Math.min(0.05, H / 6, T / 3), o = 0.001;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1])
        t.add(metall, rounded(c, c, c, r + o, sx * (L / 2 - c / 2 + o), ym + sy * (H / 2 - c / 2 + o), sz * (T / 2 - c / 2 + o), 3));
    }

    // A band around the case across x0..x1, lying `off` outside the shells, over front, top and back (not under it):
    // the rounded-rectangle profile of the case in y/z, swept along x, with an outer and inner face and two edges
    const band = (m: ReturnType<typeof material>, x0: number, x1: number, off: number, dick: number) => {
      const rr = r + off, hy = H / 2 + off, hz = T / 2 + off, pts: [number, number][] = [];
      pts.push([-hy + rr, hz]);
      for (let i = 0; i <= 6; i++) { const a = (Math.PI / 2) * (i / 6); pts.push([hy - rr + rr * Math.sin(a), hz - rr + rr * Math.cos(a)]); }
      for (let i = 0; i <= 6; i++) { const a = Math.PI / 2 + (Math.PI / 2) * (i / 6); pts.push([hy - rr + rr * Math.sin(a), -hz + rr + rr * Math.cos(a)]); }
      pts.push([-hy + rr, -hz]);
      const n = pts.length - 1;
      // The point at path position v, pushed `o` outwards along the profile's normal
      const at = (v: number, o: number, x: number) => {
        const k = Math.min(n - 1, Math.floor(v * n)), f = v * n - k, [a1, b1] = pts[k], [a2, b2] = pts[k + 1];
        const ya = a1 + (a2 - a1) * f, za = b1 + (b2 - b1) * f, ny = (ya - Math.max(-hy + rr, Math.min(hy - rr, ya))), nz = (za - Math.max(-hz + rr, Math.min(hz - rr, za)));
        const l = Math.hypot(ny, nz) || 1;
        return new Vector3(x, ym + ya + (o * ny) / l, za + (o * nz) / l);
      };
      const raus = (q: Vector3) => new Vector3(0, q.y - ym, q.z);
      const teile: BufferGeometry[] = [
        grid(1, n, (u, v) => at(v, dick, x0 + (x1 - x0) * u), raus),
        grid(1, n, (u, v) => at(v, 0, x0 + (x1 - x0) * u), (q) => raus(q).negate()),
        grid(1, n, (u, v) => at(v, dick * u, x0), () => new Vector3(-1, 0, 0)),
        grid(1, n, (u, v) => at(v, dick * u, x1), () => new Vector3(1, 0, 0)),
      ];
      t.add(m, mergeGeometries(teile)!);
    };

    // Straps near both ends with a buckle on the front, a little above the middle
    const xs = L / 2 - Math.max(0.07, L * 0.12), sw = 0.03, sd = 0.004;
    for (let k = 0; k < p.straps; k++) {
      const x = (k === 0 ? -1 : 1) * xs;
      band(besatz, x - sw / 2, x + sw / 2, 0.0005, sd);
      const schnalle = new Shape();
      schnalle.moveTo(-sw / 2 - 0.006, -0.022).lineTo(sw / 2 + 0.006, -0.022).lineTo(sw / 2 + 0.006, 0.022).lineTo(-sw / 2 - 0.006, 0.022).lineTo(-sw / 2 - 0.006, -0.022);
      const loch = new Path();
      loch.moveTo(-sw / 2 - 0.001, -0.017).lineTo(-sw / 2 - 0.001, 0.017).lineTo(sw / 2 + 0.001, 0.017).lineTo(sw / 2 + 0.001, -0.017).lineTo(-sw / 2 - 0.001, -0.017);
      schnalle.holes.push(loch);
      const zb = T / 2 + 0.0005 + sd;
      t.add(metall, new ExtrudeGeometry(schnalle, { depth: 0.003, bevelEnabled: false }).translate(x, ym + H * 0.12, zb));
      // The prong across the buckle
      t.box(metall, 0.003, 0.036, 0.003, x, ym + H * 0.12, zb + 0.0045);
    }

    // Two latches across the seam on top, between the handle and the straps
    const xl = Math.min(L * 0.22, xs - sw / 2 - 0.03);
    for (const s of [-1, 1]) {
      t.add(metall, rounded(0.03, 0.004, 0.05, 0.0015, s * xl, yt + 0.002, 0, 1));
      t.add(metall, rounded(0.02, 0.008, 0.022, 0.003, s * xl, yt + 0.006, 0.004, 2));
    }

    // The handle: a flattened half ring of leather between two metal loops on plates
    const hr = 0.055, tube = 0.011, hy = yt + 0.022;
    t.add(besatz, new TorusGeometry(hr, tube, 10, 16, Math.PI).scale(1, 0.55, 1).translate(0, hy, 0));
    for (const s of [-1, 1]) {
      t.add(metall, rounded(0.03, 0.004, 0.028, 0.0015, s * hr, yt + 0.002, 0, 1));
      t.add(metall, new TorusGeometry(0.009, 0.0025, 6, 10).translate(s * hr, yt + 0.011, 0));
    }
    return t.group();
  },
});
