import { BoxGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid } from "../shapes";

export const crashPad = defineAsset({
  id: "crash-pad", category: "props",
  title: { de: "Crashpad", en: "Crash pad" },
  description: {
    de: "Eine Fallschutzmatte zum Bouldern: zwei dicke Schaumstoffhälften in einem Bezug aus festem Stoff, mit einem Gelenk in der Mitte zum Zusammenklappen, auf Wunsch mit Tragegriffen und einem Teppichstück zum Abputzen der Schuhe. Für Kletterhallen, Felsblöcke und Turnhallen.",
    en: "A bouldering crash pad: two thick foam halves in a tough fabric cover, hinged in the middle to fold up, if wanted with carry handles and a carpet patch to wipe your shoes on. For climbing gyms, boulders and sports halls.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.8, max: 2, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Länge aufgeklappt, quer zum Gelenk: 0,9 m eine kleine Startmatte, 1,2 m üblich, 1,8 m eine große Matte für hohe Boulder. Zusammengeklappt ist sie halb so lang.", en: "Length unfolded, across the hinge: 0.9 m a small sit-start pad, 1.2 m usual, 1.8 m a large highball pad. Folded, it is half as long." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 1.3, step: 0.05, default: 1, unit: "m",
      describe: { de: "Breite entlang des Gelenks: 0,6 m schmal, 1 m üblich, 1,2 m bei großen Matten.", en: "Width along the hinge: 0.6 m narrow, 1 m usual, 1.2 m on large pads." } },
    thickness: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.04, max: 0.15, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Dicke des Schaumstoffs: 0,05 m eine dünne Startmatte, 0,1 m üblich, 0,13 m für hohe Boulder.", en: "Thickness of the foam: 0.05 m a thin sit-start pad, 0.1 m usual, 0.13 m for tall boulders." } },
    corner: { type: "number", label: { de: "Ecken", en: "Corners" }, min: 0.02, max: 0.15, step: 0.01, default: 0.05, unit: "m",
      describe: { de: "Radius der Ecken von oben gesehen: 0,02 m fast eckig, 0,05 m üblich, 0,15 m weich gerundet.", en: "Radius of the corners seen from above: 0.02 m almost square, 0.05 m usual, 0.15 m softly rounded." } },
    handles: { type: "boolean", label: { de: "Griffe", en: "Handles" }, default: true,
      describe: { de: "Zwei Tragegriffe aus Gurtband: einer an der Stirnseite, einer an der Vorderseite der festen Hälfte.", en: "Two webbing carry handles: one on the end and one on the front of the fixed half." } },
    carpet: { type: "boolean", label: { de: "Teppich", en: "Carpet" }, default: true,
      describe: { de: "Ein Teppichstück auf der Liegefläche vorn, zum Abputzen der Schuhe vor dem Einstieg.", en: "A carpet patch on the landing surface at the front, to wipe your shoes before you start." } },
    top: { type: "color", label: { de: "Oberseite", en: "Top" }, default: "#d0582a",
      describe: { de: "Farbe der Liegefläche: Orange #d0582a, Gelbgrün #9aae2e, Blau #2f6aa8, Rot #b8322e.", en: "Colour of the landing surface: orange #d0582a, lime #9aae2e, blue #2f6aa8, red #b8322e." } },
    cover: { type: "color", label: { de: "Bezug", en: "Cover" }, default: "#2c2f33",
      describe: { de: "Farbe der Seiten und der Unterseite: Anthrazit #2c2f33, Grau #5a5e62, Oliv #4e5a36.", en: "Colour of the sides and the bottom: charcoal #2c2f33, grey #5a5e62, olive #4e5a36." } },
    trim: { type: "color", label: { de: "Gurte", en: "Trim" }, default: "#18191b",
      describe: { de: "Farbe von Griffen und Teppich: Schwarz #18191b, Dunkelgrau #3a3c40.", en: "Colour of the handles and the carpet: black #18191b, dark grey #3a3c40." } },
  },
  presets: {
    highball: { label: { de: "Große Matte", en: "Highball pad" }, values: { length: 1.8, width: 1.2, thickness: 0.13, corner: 0.04, top: "#2f6aa8" } },
    "sit-start": { label: { de: "Startmatte", en: "Sit-start pad" }, values: { length: 0.9, width: 0.6, thickness: 0.05, corner: 0.08, handles: false, carpet: false, top: "#9aae2e", cover: "#4e5a36" } },
    gym: { label: { de: "Hallenmatte", en: "Gym pad" }, values: { thickness: 0.12, corner: 0.12, carpet: false, top: "#b8322e", cover: "#5a5e62" } },
  },
  rig: { fold: { label: { de: "Zuklappen", en: "Fold" }, type: "rotate", axis: [0, 0, 1], min: 0, max: 180 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 5000, drawCalls: 5 },
  build(p) {
    const L = p.length, W = p.width, T = p.thickness, t = new Parts();
    // About 6 kg for a 1.2 × 1 × 0.1 m pad: foam inside a cover, so the cover carries the foam's density
    const cover = material("paint", p.cover, 1, 68), top = material("paint", p.top, 1, 68), trim = material("plastic", p.trim, 1, 300);
    // Two halves with a 2 cm hinge gap; the plan of each is a rounded rectangle with half sides a (x) and b (z)
    const gap = 0.02, half = (L - gap) / 2, a = half / 2, b = W / 2;
    const rc = Math.min(p.corner, a - 0.01, b - 0.01);
    // Rounded vertical edges: a small fillet at the bottom, a fuller roll at the top where the top fabric wraps down
    const rb = Math.min(0.012, T * 0.25), re = Math.min(0.035, T * 0.4, rc), seam = T - re;
    const sa = a - rc, sb = b - rc;
    // The plan outline as eight pieces counter-clockwise from the middle of +x: straight sides with two quads each,
    // corners with eight; each piece gives a point and the outward normal at f from 0 to 1
    type Piece = (f: number) => [number, number, number, number];
    const side = (x0: number, z0: number, dx: number, dz: number, len: number): Piece => (f) => [x0 + dx * len * f, z0 + dz * len * f, dz, -dx];
    const corner = (cx: number, cz: number, a0: number): Piece => (f) => {
      const g = a0 + (Math.PI / 2) * f;
      return [cx + rc * Math.cos(g), cz + rc * Math.sin(g), Math.cos(g), Math.sin(g)];
    };
    const pieces: [Piece, number][] = [
      [side(a, 0, 0, 1, sb), 1], [corner(sa, sb, 0), 8], [side(sa, b, -1, 0, 2 * sa), 2], [corner(-sa, sb, Math.PI / 2), 8],
      [side(-a, sb, 0, -1, 2 * sb), 2], [corner(-sa, -sb, Math.PI), 8], [side(-sa, -b, 1, 0, 2 * sa), 2], [corner(sa, -sb, 1.5 * Math.PI), 8],
      [side(a, -sb, 0, 1, sb), 1],
    ];
    const nu = pieces.reduce((n, [, k]) => n + k, 0);
    const outline = (u: number): [number, number, number, number] => {
      let k = u * nu;
      for (const [piece, n] of pieces) {
        if (k <= n) return piece(k / n);
        k -= n;
      }
      return pieces[pieces.length - 1][0](1);
    };
    // A profile is a list of (inset from the outline, height, share of the way to the centre); f interpolates it
    const surface = (cx: number, prof: [number, number, number][]) => (u: number, v: number) => {
      const k = v * (prof.length - 1), i = Math.min(prof.length - 2, Math.floor(k)), f = k - i;
      const [i0, y0, c0] = prof[i], [i1, y1, c1] = prof[i + 1];
      const inset = i0 + (i1 - i0) * f, y = y0 + (y1 - y0) * f, c = c0 + (c1 - c0) * f;
      const [x, z, nx, nz] = outline(u);
      return new Vector3(cx + (x - nx * inset) * (1 - c), y, (z - nz * inset) * (1 - c));
    };
    const arc = (r: number, y: number, from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => {
      const g = from + ((to - from) * i) / n;
      return [r - r * Math.cos(g), y + r * Math.sin(g), 0] as [number, number, number];
    });
    // Bottom: a fillet from the floor up to the side; side: bulging 4 mm at mid-height; top: a roll over the edge, then flat
    const bulge = Math.min(0.004, T * 0.05);
    const bottomProf: [number, number, number][] = [[rb, 0, 1], [rb, 0, 0.5], [rb, 0, 0]];
    const sideProf: [number, number, number][] = [
      ...arc(rb, rb, -Math.PI / 2, 0, 4),
      ...Array.from({ length: 6 }, (_, i) => { const y = rb + ((seam - rb) * (i + 1)) / 6; return [-bulge * Math.sin((Math.PI * (y - rb)) / (seam - rb + 1e-6)), y, 0] as [number, number, number]; }),
    ];
    const roll = arc(re, seam, 0, Math.PI / 2, 6);
    const topProf: [number, number, number][] = [...roll, [re, T, 0.5], [re, T, 1]];
    const pad = (parts: Parts, cx: number) => {
      const up = () => new Vector3(0, 1, 0), down = () => new Vector3(0, -1, 0);
      const out = (q: Vector3) => new Vector3(q.x - cx, 0, q.z);
      parts.add(cover, grid(nu, 2, surface(cx, bottomProf), down));
      parts.add(cover, grid(nu, sideProf.length - 1, surface(cx, sideProf), out));
      parts.add(top, grid(nu, topProf.length - 1, surface(cx, topProf), (q) => out(q).add(up())));
    };
    const cx = gap / 2 + a;
    pad(t, -cx);
    // The other half turns over the hinge line on top of the gap, its landing surface onto the first one
    pad(t.moving("fold", 0, T, 0), cx);

    // A webbing loop sewn flat at both feet, standing out in the middle; along the face direction (dx, dz)
    const yMid = rb + (seam - rb) / 2, wd = Math.min(0.025, (seam - rb) * 0.9), th = 0.003;
    const loop = (x0: number, z0: number, dx: number, dz: number, span: number) => {
      const nx = dz, nz = -dx, base = bulge + 0.0005, stand = 0.035;
      const path = (s: number) => {
        const k = Math.min(1, Math.max(0, (s - 0.15) / 0.7));
        return { q: (s - 0.5) * span, o: base + stand * Math.pow(Math.sin(Math.PI * k), 0.8) };
      };
      const corners: [number, number][] = [[-wd / 2, 0], [wd / 2, 0], [wd / 2, th], [-wd / 2, th], [-wd / 2, 0]];
      t.add(trim, grid(4, 48, (u, v) => {
        const c = Math.min(3, Math.floor(u * 4)), f = u * 4 - c;
        const [w0, d0] = corners[c], [w1, d1] = corners[c + 1];
        const A = path(v), B = path(Math.min(1, v + 0.01)), C = path(Math.max(0, v - 0.01));
        const tq = B.q - C.q, to = B.o - C.o, tl = Math.hypot(tq, to);
        // Path normal in the plane of the face direction and the face normal
        const pq = -to / tl, po = tq / tl, d = d0 + (d1 - d0) * f;
        const q = A.q + pq * d, o = A.o + po * d;
        return new Vector3(x0 + dx * q + nx * o, yMid + w0 + (w1 - w0) * f, z0 + dz * q + nz * o);
      }, () => new Vector3(nx, 1, nz)));
    };
    if (p.handles) {
      // On the end of the fixed half (facing -x) and on its front (facing +z) where the straight run is long enough
      loop(-cx - a, 0, 0, -1, Math.min(0.16, 2 * sb - 0.02));
      if (2 * sa >= 0.12) loop(-cx, b, -1, 0, Math.min(0.16, 2 * sa - 0.02));
    }
    if (p.carpet) {
      // A 4 mm carpet patch on the flat of the landing surface, at the front of the fixed half
      const cxl = Math.min(0.4, 2 * (a - re) - 0.06), czl = Math.min(0.22, W * 0.25);
      t.add(trim, new BoxGeometry(cxl, 0.004, czl).translate(-cx, T + 0.002, b - re - 0.03 - czl / 2));
    }
    return t.group();
  },
});
