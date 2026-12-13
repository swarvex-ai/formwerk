import { type BufferGeometry, CylinderGeometry, type Material, Quaternion, SphereGeometry, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

type P = [number, number];

/** A round tube of radius r from a to b. */
function rohr(a: Vector3, b: Vector3, r: number, seg = 8): BufferGeometry {
  const d = b.clone().sub(a);
  return new CylinderGeometry(r, r, d.length(), seg).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()))
    .translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

// A wheel part turned about its axle (x), the profile's y running outwards from the inner face at x0 towards side s
const rad = (profil: P[], seg: number, s: number, x0: number) => turned(profil, seg).rotateZ((-s * Math.PI) / 2).translate(x0, 0, 0);

export const goKart = defineAsset({
  id: "go-kart", category: "vehicles",
  title: { de: "Gokart", en: "Go-kart" },
  description: {
    de: "Ein Gokart auf einem flachen Rohrrahmen: Schalensitz, Lenkrad, Motor mit Kette zur Hinterachse, breite Hinterreifen. Als Rennkart mit Frontspoiler und Seitenkästen oder als Leihkart mit einem Gummiring rundum.",
    en: "A go-kart on a low tube frame: a bucket seat, a steering wheel, an engine with a chain to the rear axle and wide rear tyres. As a racing kart with a nose and side pods, or as a rental kart with a rubber bumper all round.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 1.6, max: 2.1, step: 0.01, default: 1.85, unit: "m",
      describe: { de: "Länge von hinten bis zur Nase: 1,6 m ein Kinderkart, 1,85 m ein Rennkart, 2 m ein Leihkart mit Ring.", en: "Length from the rear to the nose: 1.6 m a kids' kart, 1.85 m a racing kart, 2 m a rental kart with its bumper ring." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 1.2, max: 1.5, step: 0.01, default: 1.36, unit: "m",
      describe: { de: "Breite über die Hinterräder: 1,2 m ein Kinderkart, 1,36 m ein Rennkart, 1,45 m ein Leihkart.", en: "Width across the rear wheels: 1.2 m a kids' kart, 1.36 m a racing kart, 1.45 m a rental kart." } },
    wheelRadius: { type: "number", label: { de: "Radradius", en: "Wheel radius" }, min: 0.12, max: 0.16, step: 0.005, default: 0.14, unit: "m",
      describe: { de: "Radius der Hinterräder, die Vorderräder sind etwas kleiner: 0,14 m bei einem Rennkart, 0,15 m bei einem Leihkart.", en: "Radius of the rear wheels; the front wheels are a little smaller: 0.14 m on a racing kart, 0.15 m on a rental kart." } },
    steer: { type: "number", label: { de: "Lenkeinschlag", en: "Steering" }, min: -25, max: 25, step: 1, default: 0, unit: "°",
      describe: { de: "Wie weit Vorderräder und Lenkrad eingeschlagen sind: 0° geradeaus, positiv nach links, negativ nach rechts.", en: "How far the front wheels and the steering wheel are turned: 0° straight ahead, positive to the left, negative to the right." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["racing", "rental"], labels: { racing: { de: "Rennkart", en: "Racing kart" }, rental: { de: "Leihkart", en: "Rental kart" } }, default: "racing",
      describe: { de: "Rennkart mit Frontspoiler, Seitenkästen und Heckstoßfänger, oder Leihkart mit einem dicken Gummiring rund um das ganze Kart.", en: "A racing kart with a nose, side pods and a rear bumper, or a rental kart with a thick rubber ring all round." } },
    bodyColour: { type: "color", label: { de: "Verkleidung", en: "Bodywork" }, default: "#d8342c",
      describe: { de: "Farbe von Spoiler, Seitenkästen und Frontblech.", en: "Colour of the nose, the side pods and the front panel." } },
    frameColour: { type: "color", label: { de: "Rahmen", en: "Frame" }, default: "#3a3f45",
      describe: { de: "Farbe des Rohrrahmens: oft Grau, Chrom oder eine kräftige Farbe.", en: "Colour of the tube frame: often grey, chrome or a bold colour." } },
  },
  presets: {
    racing: { label: { de: "Rennkart", en: "Racing kart" }, values: { style: "racing", bodyColour: "#d8342c", frameColour: "#3a3f45" } },
    rental: { label: { de: "Leihkart", en: "Rental kart" }, values: { style: "rental", length: 2, width: 1.45, wheelRadius: 0.15, bodyColour: "#f2c12e", frameColour: "#24272b" } },
    "kids-kart": { label: { de: "Kinderkart", en: "Kids' kart" }, values: { length: 1.6, width: 1.2, wheelRadius: 0.12, bodyColour: "#2f7fd6", frameColour: "#c9ced3" } },
    cornering: { label: { de: "In der Kurve", en: "Cornering" }, values: { steer: 20, bodyColour: "#1f9d55" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 20000, drawCalls: 6 },
  build(p) {
    // Tubes, tyres and bodywork are hollow: effective densities give a kart of about 110 kg with its engine
    const lack = material("plastic", p.bodyColour, 1, 250), rahmen = material("paint", p.frameColour, 1, 2600), gummi = material("plastic", "#1c1d1e", 1, 500);
    const metall = material("metal", "#b9bec3", 1, 2500), weiss = material("plastic", "#f1f0ea", 1, 300);
    const t = new Parts(), ring = p.style === "rental", L = p.length, W = p.width, R = p.wheelRadius, Rf = R * 0.9;
    const V = (x: number, y: number, z: number) => new Vector3(x, y, z);
    // Wheels: the rear ones wide at the outside, the front ones narrower and a little further in; inside the ring for a rental kart
    const ein = ring ? 0.14 : 0, twr = 0.2 * (W / 1.36), twf = 0.13 * (W / 1.36);
    const xr = W / 2 - ein - twr, xf = W / 2 - ein - 0.04 - twf;
    const zr = -L / 2 + R + (ring ? 0.14 : 0.08), zf = zr + 0.6 * L;
    // The frame: two rails a tube above the floor, wide at the rear axle, narrowing to the nose
    const yc = 0.045, rr = 0.014, xm = Math.min(0.3, xr - 0.12), boden = yc + rr + 0.004;
    const knoten = (q: Vector3) => t.add(rahmen, new SphereGeometry(rr, 8, 6).translate(q.x, q.y, q.z));
    for (const s of [-1, 1]) {
      const zug = [V(s * 0.2, yc, zr - 0.1), V(s * xm, yc, zr + 0.12), V(s * xm, yc, zf - 0.22), V(s * 0.17, yc, zf + 0.04), V(s * 0.12, yc, L / 2 - 0.12)];
      for (let i = 0; i + 1 < zug.length; i++) t.add(rahmen, rohr(zug[i], zug[i + 1], rr));
      zug.forEach(knoten);
      // Bearing hangers up to the rear axle, a bearing block on each
      t.add(rahmen, rohr(zug[1], V(s * xm, R, zr), rr));
      t.add(metall, rounded(0.05, 0.07, 0.07, 0.01, s * xm, R, zr));
    }
    for (const [x, z] of [[0.2, zr - 0.1], [xm, (zr + zf) / 2], [0.17, zf + 0.04]]) t.add(rahmen, rohr(V(-x, yc, z), V(x, yc, z), rr));
    // The floor tray between the rails, from the seat to the front bend
    t.add(gummi, rounded(2 * xm, 0.004, zf - 0.22 - (zr + 0.12), 0.001, 0, yc + rr + 0.002, (zf - 0.22 + zr + 0.12) / 2));

    // Rear axle with the brake disc on the left and the chain sprocket on the right (the driver's right is −x)
    t.add(metall, rohr(V(-xr, R, zr), V(xr, R, zr), 0.02, 12));
    t.add(metall, rad([[0, 0], [0.085, 0], [0.085, 0.008], [0, 0.008]], 20, 1, xm - 0.12).translate(0, R, zr));
    const xk = -(xm + 0.07);
    t.add(metall, rad([[0, 0], [0.075, 0], [0.075, 0.006], [0, 0.006]], 20, -1, xk + 0.003).translate(0, R, zr));

    // Wheels: a tyre with rounded shoulders, a light rim and a hub nut; the front ones turn about a kingpin
    const raeder = (r: number, tw: number, s: number, xi: number, z: number, lenk: number, kx: number) => {
      const rm = r * 0.6, teile: [Material, BufferGeometry][] = [
        [gummi, rad([[rm, 0], [r - 0.02, 0], [r - 0.005, 0.01], [r, 0.03], [r, tw - 0.03], [r - 0.005, tw - 0.01], [r - 0.02, tw], [rm, tw], [rm, 0]], 28, s, xi)],
        [metall, rad([[0, 0.012], [rm + 0.002, 0.012], [rm + 0.002, tw - 0.012], [0, tw - 0.012]], 20, s, xi)],
        [metall, rad([[0, tw - 0.012], [0.03, tw - 0.012], [0.025, tw + 0.004], [0, tw + 0.006]], 6, s, xi)],
      ];
      for (const [m, g] of teile) t.add(m, g.translate(-kx, 0, 0).rotateY(lenk).translate(kx, r, z));
    };
    const lenk = (p.steer * Math.PI) / 180;
    for (const s of [-1, 1]) {
      raeder(R, twr, s, s * xr, zr, 0, 0);
      // Front: a beam from the rail out to the kingpin, the stub axle turning with the wheel
      const kx = s * (xf - 0.035);
      raeder(Rf, twf, s, s * xf, zf, lenk, kx);
      t.add(rahmen, rohr(V(s * 0.17, yc, zf + 0.04), V(kx, Rf - 0.06, zf), rr));
      t.add(rahmen, rohr(V(kx, Rf - 0.07, zf), V(kx, Rf + 0.05, zf), rr * 1.2));
      t.add(metall, rohr(V(0, 0, 0), V(s * 0.04, 0, 0), 0.012).translate(kx, Rf, zf));
    }

    // The bucket seat on the tray: a seat pan, a back leaning 22° and two side wings; stays to the axle bearings
    const zs = zr + 0.32, kipp = (22 * Math.PI) / 180, hl = 0.42;
    t.add(gummi, rounded(0.36, 0.05, 0.34, 0.02, 0, boden + 0.025, zs));
    t.add(gummi, rounded(0.38, hl, 0.045, 0.02).translate(0, hl / 2, 0).rotateX(-kipp).translate(0, boden + 0.02, zs - 0.17));
    for (const s of [-1, 1]) {
      t.add(gummi, rounded(0.04, 0.2, 0.3, 0.015, s * 0.19, boden + 0.12, zs - 0.03));
      const oben = V(s * 0.14, boden + 0.02 + 0.3 * Math.cos(kipp), zs - 0.17 - 0.3 * Math.sin(kipp) - 0.03);
      t.add(rahmen, rohr(oben, V(s * xm, R + 0.03, zr), 0.009));
    }

    // The engine on a plate on the right rail: a block, a finned cylinder, a chain down to the sprocket, a silencer
    const ze = zr + 0.3, xe = -(xm + 0.04), ob = boden + 0.006;
    t.add(metall, rounded(0.2, 0.012, 0.26, 0.004, -(xm + 0.06), boden, ze));
    t.add(metall, rounded(0.16, 0.15, 0.2, 0.025, xe, ob + 0.075, ze));
    const rippen: P[] = [[0, 0]];
    for (let i = 0; i < 6; i++) rippen.push([0.065, i * 0.02], [0.065, i * 0.02 + 0.008], [0.045, i * 0.02 + 0.008], [0.045, i * 0.02 + 0.02]);
    rippen.push([0.03, 0.13], [0, 0.135]);
    t.add(metall, turned(rippen, 16, xe, ob + 0.14, ze));
    for (const dy of [0.065, -0.065]) t.add(gummi, rohr(V(xk, R + dy, zr), V(xk, ob + 0.06 + dy * 0.5, ze - 0.06), 0.006));
    t.add(metall, rohr(V(xe, ob + 0.21, ze + 0.06), V(xe, 0.37, zr + 0.14), 0.018, 10));
    t.add(gummi, turned([[0, 0], [0.045, 0.01], [0.048, 0.04], [0.048, 0.24], [0.04, 0.26], [0, 0.27]], 16).rotateX(Math.PI / 2).translate(xe, 0.38, zr - 0.12));

    // The fuel tank between the driver's legs, the steering column above it, the wheel turned with the front wheels
    t.add(weiss, rounded(0.16, 0.1, 0.22, 0.03, 0, boden + 0.05, zf - 0.12));
    const fuss = V(0, yc + rr, zf + 0.04), kopf = V(0, 0.5, zs + 0.42), achse = kopf.clone().sub(fuss).normalize();
    t.add(metall, rohr(fuss, kopf, 0.011));
    const lage = new Quaternion().setFromUnitVectors(V(0, 0, 1), achse), mitte = kopf.clone().addScaledVector(achse, 0.02);
    const lenkrad = (g: BufferGeometry) => t.add(gummi, g.rotateZ(lenk).applyQuaternion(lage).translate(mitte.x, mitte.y, mitte.z));
    lenkrad(new TorusGeometry(0.14, 0.015, 8, 28));
    for (const a of [0, Math.PI, -Math.PI / 2]) lenkrad(rohr(V(0, 0, 0), V(0.13 * Math.cos(a), 0.13 * Math.sin(a), 0), 0.012));
    lenkrad(new CylinderGeometry(0.035, 0.035, 0.03, 12).rotateX(Math.PI / 2));
    // Pedals on a cross tube in front of the tank
    const zp = zf + 0.16;
    t.add(rahmen, rohr(V(-0.15, yc, zp), V(0.15, yc, zp), rr));
    for (const s of [-1, 1]) t.add(metall, rounded(0.07, 0.13, 0.012, 0.004).translate(0, 0.065, 0).rotateX(-0.45).translate(s * 0.08, yc, zp));
    // The front panel in front of the shins, on two stays from the front cross tube, a white number plate on it
    const zv = zf + 0.1, yv = 0.27, schraeg = -0.25;
    t.add(lack, rounded(0.42, 0.26, 0.016, 0.03).rotateX(schraeg).translate(0, yv, zv));
    if (!ring) t.add(weiss, rounded(0.22, 0.15, 0.006, 0.02).translate(0, 0, 0.011).rotateX(schraeg).translate(0, yv, zv));
    for (const s of [-1, 1]) t.add(rahmen, rohr(V(s * 0.15, yc, zf + 0.04), V(s * 0.15, yv - 0.11, zv + 0.03), 0.009));

    if (!ring) {
      // Racing: a wide nose in front of the front wheels, side pods between the wheels, a rear bumper behind the tyres
      const zn0 = zf + Rf + 0.04, ln = L / 2 - zn0;
      t.add(lack, rounded(W - 0.3, 0.13, ln, 0.05, 0, 0.115, zn0 + ln / 2));
      t.add(lack, rounded(0.5, 0.08, ln * 0.7, 0.035, 0, 0.19, zn0 + ln * 0.4));
      const zp0 = zr + R + 0.05, zp1 = zf - Rf - 0.05, wp = Math.min(0.24, W / 2 - xm - 0.14);
      for (const s of [-1, 1]) {
        t.add(lack, rounded(wp, 0.15, zp1 - zp0, 0.05, s * (W / 2 - wp / 2), 0.13, (zp0 + zp1) / 2));
        t.add(rahmen, rohr(V(s * xm, yc, (zr + zf) / 2), V(s * (W / 2 - wp + 0.01), 0.1, (zr + zf) / 2), 0.01));
        t.add(rahmen, rohr(V(s * 0.2, yc, zr - 0.1), V(s * 0.2, 0.11, -L / 2 + 0.04), 0.01));
      }
      t.add(lack, rounded(W - 0.12, 0.13, 0.05, 0.02, 0, 0.13, -L / 2 + 0.025));
    } else {
      // Rental: a short nose and a thick rubber ring round the whole kart on stays from the frame
      const zn0 = zf + Rf + 0.04, b = L / 2 - 0.06, a = W / 2 - 0.06, ln = b - 0.06 - zn0;
      t.add(lack, rounded(0.7, 0.14, ln, 0.05, 0, 0.12, zn0 + ln / 2));
      const rc = 0.28, gerade = [2 * (a - rc), 2 * (b - rc)], umfang = 2 * gerade[0] + 2 * gerade[1] + 2 * Math.PI * rc, yr = 0.14, rt = 0.06;
      // A point on the ring's centre line at u (0–1) and its outward direction
      const bahn = (u: number): [Vector3, Vector3] => {
        let d = (((u % 1) + 1) % 1) * umfang;
        const stuecke: [number, (l: number) => [Vector3, Vector3]][] = [
          [gerade[1], (l) => [V(a, yr, -b + rc + l), V(1, 0, 0)]],
          [(Math.PI / 2) * rc, (l) => { const w = l / rc; return [V(a - rc + rc * Math.cos(w), yr, b - rc + rc * Math.sin(w)), V(Math.cos(w), 0, Math.sin(w))]; }],
          [gerade[0], (l) => [V(a - rc - l, yr, b), V(0, 0, 1)]],
          [(Math.PI / 2) * rc, (l) => { const w = Math.PI / 2 + l / rc; return [V(-a + rc + rc * Math.cos(w), yr, b - rc + rc * Math.sin(w)), V(Math.cos(w), 0, Math.sin(w))]; }],
          [gerade[1], (l) => [V(-a, yr, b - rc - l), V(-1, 0, 0)]],
          [(Math.PI / 2) * rc, (l) => { const w = Math.PI + l / rc; return [V(-a + rc + rc * Math.cos(w), yr, -b + rc + rc * Math.sin(w)), V(Math.cos(w), 0, Math.sin(w))]; }],
          [gerade[0], (l) => [V(-a + rc + l, yr, -b), V(0, 0, -1)]],
          [(Math.PI / 2) * rc, (l) => { const w = -Math.PI / 2 + l / rc; return [V(a - rc + rc * Math.cos(w), yr, -b + rc + rc * Math.sin(w)), V(Math.cos(w), 0, Math.sin(w))]; }],
        ];
        for (const [laenge, f] of stuecke) { if (d <= laenge + 1e-9) return f(Math.min(d, laenge)); d -= laenge; }
        return stuecke[0][1](0);
      };
      const punkt = (u: number, v: number) => { const [m, n] = bahn(u), w = v * Math.PI * 2; return m.addScaledVector(n, rt * Math.cos(w)).add(V(0, rt * Math.sin(w), 0)); };
      t.add(gummi, grid(96, 10, punkt, (q) => q.clone().sub(bahn(0.5)[0])));
      for (const s of [-1, 1]) {
        t.add(rahmen, rohr(V(s * xm, yc, (zr + zf) / 2), V(s * (a - rt + 0.01), yr - 0.02, (zr + zf) / 2), 0.012));
        t.add(rahmen, rohr(V(s * 0.2, yc, zr - 0.1), V(s * 0.2, yr - 0.02, -b + rt - 0.01), 0.012));
        t.add(rahmen, rohr(V(s * 0.12, yc, L / 2 - 0.12), V(s * 0.12, yr - 0.02, b - rt + 0.01), 0.012));
      }
    }
    return t.group();
  },
});
