import { BoxGeometry, BufferGeometry, CylinderGeometry, Quaternion, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";

type P2 = [number, number];

// A twine from a to b with radius r (open ends, four sides)
const garn = (a: Vector3, b: Vector3, r: number): BufferGeometry => {
  const d = new Vector3().subVectors(b, a);
  const g = new CylinderGeometry(r, r, d.length(), 4, 1, true);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
};

// A straight piece of wood from a to b in the z/y plane at x: w wide along x, t thick, turned along the line
const stueck = (w: number, t: number, a: P2, b: P2, x: number, ueber = 0.004): BufferGeometry => {
  const dz = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dz, dy);
  return new BoxGeometry(w, t, l + ueber).rotateX(Math.atan2(-dy / l, dz / l)).translate(x, (a[1] + b[1]) / 2, (a[0] + b[0]) / 2);
};

export const lobsterPot = defineAsset({
  id: "lobster-pot", category: "props",
  title: { de: "Hummerkorb", en: "Lobster pot" },
  description: {
    de: "Eine hölzerne Hummerfalle für Häfen, Kais und Fischerboote: drei Bügel auf einem Lattenboden, darüber Latten mit Lücken, an beiden Enden ein Netztrichter mit Seilring als Einschlupf, auf Wunsch zwei Ziegel als Ballast. Oben öffnet sich eine Klappe aus den mittleren Latten (bewegliches Teil „door“).",
    en: "A wooden lobster trap for harbours, quays and fishing boats: three bows on a floor of laths, laths with gaps over them, a net funnel with a rope ring at each end as the entrance and, if you like, two bricks as ballast. On top a door of the middle laths opens (movable part \"door\").",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.6, max: 1, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Länge von Ende zu Ende, von Trichter zu Trichter: 0,6 m ein kleiner Korb, 0,8 m üblich, 1 m ein langer Korb mit zwei Kammern.", en: "Length from end to end, funnel to funnel: 0.6 m a small pot, 0.8 m usual, 1 m a long trap with two chambers." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 0.6, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Breite quer zu den Latten: 0,4 m schmal, 0,5 m üblich, 0,6 m breit.", en: "Width across the laths: 0.4 m narrow, 0.5 m usual, 0.6 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 0.5, step: 0.01, default: 0.38, unit: "m",
      describe: { de: "Höhe vom Boden bis zur obersten Latte: 0,3 m flach, 0,38 m üblich, 0,5 m hoch.", en: "Height from the floor to the top lath: 0.3 m flat, 0.38 m usual, 0.5 m tall." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["arched", "square"],
      labels: { arched: { de: "halbrund", en: "half-round" }, square: { de: "eckig", en: "square" } }, default: "arched",
      describe: { de: "Halbrund: gebogene Bügel, die Latten liegen auf einem Bogen; eckig: gerade Seiten und ein flaches Dach wie eine Kiste.", en: "Half-round: bent bows with the laths on an arch; square: straight sides and a flat top like a crate." } },
    laths: { type: "integer", label: { de: "Latten", en: "Laths" }, min: 5, max: 11, default: 7,
      describe: { de: "Latten über die Bügel von einer Seite zur anderen: 5 weite Lücken, 7 üblich, 11 dicht.", en: "Laths over the bows from one side to the other: 5 wide gaps, 7 usual, 11 close together." } },
    ballast: { type: "boolean", label: { de: "Ballast", en: "Ballast" }, default: true,
      describe: { de: "An: zwei Ziegel liegen in der Mitte auf dem Boden, damit der Korb sinkt. Aus: ein leerer Boden.", en: "On: two bricks lie on the floor in the middle so the pot sinks. Off: an empty floor." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#a88a64",
      describe: { de: "Farbe des Holzes: #a88a64 verwittertes Eichenholz, #c8a878 frisches Holz, #6a5a48 dunkel und nass.", en: "Colour of the wood: #a88a64 weathered oak, #c8a878 fresh wood, #6a5a48 dark and wet." } },
    net: { type: "color", label: { de: "Netz", en: "Net" }, default: "#d8c8a0",
      describe: { de: "Farbe von Netz und Seilring: #d8c8a0 Hanf, #4a6a4a grün, #d86a2a orange.", en: "Colour of the net and the rope ring: #d8c8a0 hemp, #4a6a4a green, #d86a2a orange." } },
  },
  presets: {
    "half-round": { label: { de: "Halbrund", en: "Half-round" }, values: { shape: "arched", laths: 9 } },
    "square-trap": { label: { de: "Eckige Falle", en: "Square trap" }, values: { shape: "square", length: 0.9, width: 0.55, height: 0.36, laths: 8, net: "#4a6a4a", wood: "#c8a878" } },
    "small-pot": { label: { de: "Kleiner Korb", en: "Small pot" }, values: { length: 0.6, width: 0.42, height: 0.32, laths: 5, net: "#d86a2a", ballast: false } },
  },
  rig: { door: { label: { de: "Klappe", en: "Door" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 110 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.wood, 2), netz = material("wood", p.net, 1, undefined, { plain: true }), stein = material("stone", "#a04a32", 3);
    const t = new Parts(), L = p.length, W = p.width, H = p.height;
    // Sills under the three bows, floor laths on them; the bows stand on y0
    const ys = 0.025, yf = 0.008, y0 = ys + yf, xe = L / 2 - 0.015, hb = 0.03, tb = 0.02, tl = 0.01, bl = 0.035;
    for (const x of [-xe, 0, xe]) t.box(holz, 0.04, ys, W, x, ys / 2, 0);
    for (let k = 0; k < 5; k++) t.box(holz, L, yf, 0.04, 0, ys + yf / 2, -W / 2 + 0.03 + (k * (W - 0.06)) / 4);

    // The outline of a bow's outer face, from the floor at +z over the top to the floor at −z, as points with
    // their outward normals; the arch is half an ellipse, the square one runs up, across and down
    const a = W / 2 - 0.01, b = H - y0 - tl;
    const linie: { q: P2; n: P2 }[] = [];
    if (p.shape === "arched") {
      for (let i = 0; i <= 32; i++) {
        const f = (Math.PI * i) / 32, nz = Math.cos(f) / a, ny = Math.sin(f) / b, l = Math.hypot(nz, ny);
        linie.push({ q: [a * Math.cos(f), y0 + b * Math.sin(f)], n: [nz / l, ny / l] });
      }
    } else {
      const ecke: P2[] = [[a, y0], [a, y0 + b], [-a, y0 + b], [-a, y0]], norm: P2[] = [[1, 0], [0, 1], [-1, 0]];
      for (let s = 0; s < 3; s++) for (let i = 0; i <= 8; i++) {
        const u = i / 8, [z0, v0] = ecke[s], [z1, v1] = ecke[s + 1];
        linie.push({ q: [z0 + (z1 - z0) * u, v0 + (v1 - v0) * u], n: norm[s] });
      }
    }
    const bogen = [0];
    for (let i = 1; i < linie.length; i++) bogen.push(bogen[i - 1] + Math.hypot(linie[i].q[0] - linie[i - 1].q[0], linie[i].q[1] - linie[i - 1].q[1]));
    const gesamt = bogen[bogen.length - 1];
    // Point, normal and tangent at the arc length s
    const bei = (s: number) => {
      let i = 1;
      while (i < linie.length - 1 && bogen[i] < s) i++;
      const u = (s - bogen[i - 1]) / Math.max(1e-6, bogen[i] - bogen[i - 1]), A = linie[i - 1], B = linie[i];
      const q: P2 = [A.q[0] + (B.q[0] - A.q[0]) * u, A.q[1] + (B.q[1] - A.q[1]) * u];
      const tz = B.q[0] - A.q[0], ty = B.q[1] - A.q[1], l = Math.hypot(tz, ty);
      return { q, n: (u < 0.5 ? A.n : B.n) as P2, tan: [tz / l, ty / l] as P2 };
    };
    const innen = (q: P2, n: P2, d: number): P2 => [q[0] - n[0] * d, q[1] - n[1] * d];

    // The bows: pieces along the outline, set in by half their thickness
    const teile = p.shape === "arched" ? 12 : 3;
    for (const x of [-xe, 0, xe]) {
      for (let k = 0; k < teile; k++) {
        const s0 = (gesamt * k) / teile, s1 = (gesamt * (k + 1)) / teile, A = bei(s0 + 1e-4), B = bei(s1 - 1e-4);
        t.add(holz, stueck(hb, tb, innen(A.q, A.n, tb / 2), innen(B.q, B.n, tb / 2), x, p.shape === "arched" ? 0.006 : tb));
      }
    }

    // The laths: evenly along the arch, on the square trap a share on each side and the rest on the top
    const n = p.laths, orte: number[] = [];
    if (p.shape === "arched") for (let k = 0; k < n; k++) orte.push(gesamt * (0.07 + (0.86 * k) / (n - 1)));
    else {
      const seite = b, oben = 2 * a, nt0 = Math.max(3, Math.round((n * oben) / (oben + 2 * seite))), ns = Math.floor((n - nt0) / 2), nt = n - 2 * ns;
      for (let k = 0; k < ns; k++) orte.push(seite * (ns === 1 ? 0.5 : 0.2 + (0.6 * k) / (ns - 1)));
      for (let k = 0; k < nt; k++) orte.push(seite + oben * (0.06 + (0.88 * k) / (nt - 1)));
      for (let k = ns - 1; k >= 0; k--) orte.push(gesamt - orte[k]);
    }
    // The door: the middle laths over the half at +x, hinged along the lath at −z
    const nd = n % 2 ? 3 : 2, k0 = Math.floor((n - nd) / 2), k1 = k0 + nd - 1;
    const lage = orte.map((s) => bei(s));
    const latte = (s: { q: P2; tan: P2; n: P2 }, x0: number, x1: number) =>
      new BoxGeometry(x1 - x0, tl, bl).rotateX(Math.atan2(-s.tan[1], s.tan[0])).translate((x0 + x1) / 2, s.q[1] + s.n[1] * tl / 2, s.q[0] + s.n[0] * tl / 2);
    const hk = lage[k1], ho = (i: 0 | 1) => hk.q[i] + hk.n[i] * tl + (hk.tan[i] * bl) / 2;
    const klappe = t.moving("door", L / 4, ho(1), ho(0));
    lage.forEach((s, k) => {
      if (k < k0 || k > k1) { t.add(holz, latte(s, -L / 2, L / 2)); return; }
      t.add(holz, latte(s, -L / 2, 0.012));
      klappe.add(holz, latte(s, 0.02, L / 2));
    });
    // Two cleats across the door laths, following the arch
    for (const x of [0.07, L / 2 - 0.06]) {
      for (let k = k0; k < k1; k++) {
        const A = lage[k], B = lage[k + 1], o = tl + 0.006;
        klappe.add(holz, stueck(0.03, 0.012, [A.q[0] + A.n[0] * o - A.tan[0] * bl / 2, A.q[1] + A.n[1] * o - A.tan[1] * bl / 2], [B.q[0] + B.n[0] * o + B.tan[0] * bl / 2, B.q[1] + B.n[1] * o + B.tan[1] * bl / 2], x, 0));
      }
    }

    // The net funnels: from the inside of each end bow and the floor to a rope ring in the middle, as diamond mesh
    const rr = 0.16 * H, yc = y0 + 0.5 * b, fd = 0.3 * L, um = 18, lang = 4, rand: P2[] = [];
    for (let i = 0; i < 24; i++) { const s = bei((gesamt * i) / 24); rand.push(innen(s.q, s.n, tb)); }
    for (let i = 0; i < 6; i++) rand.push([-a + tb + ((2 * (a - tb)) * i) / 6, y0 + 0.004]);
    // The outline point at u (0 to 1 around) and the ring point at the same angle
    const umriss = (u: number): P2 => {
      const f = u * rand.length, i = Math.floor(f) % rand.length, j = (i + 1) % rand.length, v = f - Math.floor(f);
      return [rand[i][0] + (rand[j][0] - rand[i][0]) * v, rand[i][1] + (rand[j][1] - rand[i][1]) * v];
    };
    for (const sx of [-1, 1]) {
      const xa = sx * (xe - hb / 2 - 0.004), xi = sx * (xe - fd);
      const pkt = (i: number, j: number) => {
        const [z, y] = umriss((((i % um) + um) % um) / um), w = Math.atan2(y - yc, z), v = j / lang;
        return new Vector3(xa + (xi - xa) * v, y + (yc + rr * Math.sin(w) - y) * v, z + (rr * Math.cos(w) - z) * v);
      };
      for (let i = 0; i < um; i++) for (let j = 0; j < lang; j++) {
        t.add(netz, garn(pkt(i, j), pkt(i + 1, j + 1), 0.0025));
        t.add(netz, garn(pkt(i + 1, j), pkt(i, j + 1), 0.0025));
      }
      for (let i = 0; i < um; i++) t.add(netz, garn(pkt(i, 0), pkt(i + 1, 0), 0.003));
      t.add(netz, new TorusGeometry(rr, 0.007, 5, 20).rotateY(Math.PI / 2).translate(xi, yc, 0));
      // Twines holding the mouth up to the top and down to the floor
      t.add(netz, garn(new Vector3(xi, yc + rr, 0), new Vector3(xi, H - tl - tb, 0), 0.003));
      t.add(netz, garn(new Vector3(xi, yc - rr, 0), new Vector3(xi, y0, 0), 0.003));
    }

    // Two bricks lying across the floor in the middle
    if (p.ballast) for (const sx of [-1, 1]) t.box(stein, 0.105, 0.065, 0.215, sx * 0.065, y0 + 0.0325, 0);
    return t.group();
  },
});
