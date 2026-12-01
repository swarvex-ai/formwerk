import { BufferGeometry, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Quaternion, Shape, SphereGeometry, Vector3, type Material } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const rockingHorse = defineAsset({
  id: "rocking-horse", category: "props",
  title: { de: "Schaukelpferd", en: "Rocking horse" },
  description: {
    de: "Ein bemaltes Holzpferd für Kinderzimmer und Spielzeugläden: Rumpf, Hals und Kopf mit Ohren, Mähne und Schweif, Sattel mit Satteldecke, Zaumzeug und einem Griff durch den Kopf, die Beine gespreizt auf zwei gebogenen Kufen mit Querstangen; das ganze Pferd schaukelt auf den Kufen (bewegliches Teil „rock“).",
    en: "A painted wooden horse for nurseries and toy shops: body, neck and head with ears, mane and tail, a saddle on a saddle cloth, a bridle and a grip through the head, the legs spread on two curved bow rockers with cross bars; the whole horse rocks on the rockers (movable part \"rock\").",
  },
  params: {
    seat: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.45, max: 0.85, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Höhe des Sattels über dem Boden, das ganze Pferd wächst mit: 0,45 m für Kleinkinder, 0,62 m für Kinder, 0,8 m ein großes altes Schaukelpferd.", en: "Height of the saddle above the floor; the whole horse grows with it: 0.45 m for toddlers, 0.62 m for children, 0.8 m a large old rocking horse." } },
    curve: { type: "number", label: { de: "Kufenradius", en: "Rocker radius" }, min: 1.2, max: 3, step: 0.05, default: 1.6, unit: "m",
      describe: { de: "Radius der gebogenen Kufen: 1,2 m stark gebogen, das Pferd schaukelt weit; 1,6 m üblich; 3 m flach, es schaukelt nur wenig.", en: "Radius of the curved rockers: 1.2 m strongly curved, the horse rocks far; 1.6 m usual; 3 m flat, it rocks only a little." } },
    overhang: { type: "number", label: { de: "Kufenüberstand", en: "Rocker overhang" }, min: 0.08, max: 0.35, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Wie weit die Kufen vorn und hinten über die Hufe hinausragen: 0,08 m kurz, 0,2 m üblich, 0,35 m lange Kufen.", en: "How far the rockers reach beyond the hooves at the front and back: 0.08 m short, 0.2 m usual, 0.35 m long rockers." } },
    stride: { type: "number", label: { de: "Beinspreizung", en: "Stride" }, min: 0, max: 30, step: 1, default: 20, unit: "°",
      describe: { de: "Wie weit die Vorderbeine nach vorn und die Hinterbeine nach hinten gestreckt sind: 0° gerade stehend, 20° üblich, 30° im gestreckten Galopp.", en: "How far the front legs reach forward and the hind legs back: 0° standing straight, 20° usual, 30° at full gallop." } },
    neck: { type: "number", label: { de: "Halswinkel", en: "Neck angle" }, min: 35, max: 70, step: 1, default: 55, unit: "°",
      describe: { de: "Winkel des Halses über der Waagerechten: 35° vorgestreckt, 55° üblich, 70° stolz erhoben.", en: "Angle of the neck above the horizontal: 35° stretched forward, 55° usual, 70° proudly raised." } },
    mane: { type: "boolean", label: { de: "Mähne", en: "Mane" }, default: true,
      describe: { de: "Eine Mähne aus Haarbüscheln am Hals und eine Stirnlocke; ohne sie ist der Hals glatt bemalt.", en: "A mane of hair tufts along the neck and a forelock; without it the neck is plain painted." } },
    coat: { type: "color", label: { de: "Fell", en: "Coat" }, default: "#e2dccf",
      describe: { de: "Farbe des Pferdes: Apfelschimmel #e2dccf, Fuchs #b0683a, Rappe #3a3532.", en: "Colour of the horse: dapple grey #e2dccf, chestnut #b0683a, black #3a3532." } },
    hair: { type: "color", label: { de: "Haar", en: "Hair" }, default: "#3b302a",
      describe: { de: "Farbe von Mähne, Schweif, Hufen und Augen: Dunkelbraun #3b302a, Flachsblond #e6d6a8, Schwarz #1f1c1a.", en: "Colour of the mane, tail, hooves and eyes: dark brown #3b302a, flaxen #e6d6a8, black #1f1c1a." } },
    tack: { type: "color", label: { de: "Sattel", en: "Saddle" }, default: "#9a2c26",
      describe: { de: "Farbe von Sattel, Satteldecke und Zaumzeug: Rot #9a2c26, Blau #2f5a94, Grün #3f6b3a.", en: "Colour of the saddle, saddle cloth and bridle: red #9a2c26, blue #2f5a94, green #3f6b3a." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a5a33",
      describe: { de: "Farbe der Kufen, Querstangen und des Griffs: Nussbaum #8a5a33, Eiche #b08a5a, rot lackiert #8e3a2c.", en: "Colour of the rockers, cross bars and the grip: walnut #8a5a33, oak #b08a5a, red lacquer #8e3a2c." } },
  },
  presets: {
    victorian: { label: { de: "Altes Schaukelpferd", en: "Victorian" }, values: { seat: 0.78, stride: 26, neck: 60, overhang: 0.28, curve: 1.8 } },
    toddler: { label: { de: "Für Kleinkinder", en: "Toddler" }, values: { seat: 0.45, stride: 8, neck: 50, curve: 1.3, overhang: 0.12, coat: "#b0683a", hair: "#e6d6a8", tack: "#2f5a94", wood: "#b08a5a" } },
    "black-horse": { label: { de: "Rappe", en: "Black horse" }, values: { coat: "#3a3532", hair: "#1f1c1a", tack: "#9a2c26", stride: 22 } },
  },
  rig: { rock: { label: { de: "Schaukeln", en: "Rock" }, type: "rotate", axis: [-1, 0, 0], min: -14, max: 14 } },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 14000, drawCalls: 4 },
  build(p) {
    const s = p.seat / 0.62, R = p.curve;
    const fell = material("paint", p.coat, 1, 600), haar = material("paint", p.hair), sattel = material("paint", p.tack);
    const holz = material("wood", p.wood, 1, undefined, { grain: "part" });
    // A tapered rod from a to b: radius ra at a, rb at b, flattened sideways by `flat` (heads are narrow)
    const stab = (m: Material, teile: Parts, a: Vector3, b: Vector3, ra: number, rb: number, seg = 12, flat = 1) => {
      const d = b.clone().sub(a), g: BufferGeometry = new CylinderGeometry(rb, ra, d.length(), seg).scale(flat, 1, 1);
      g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
      teile.add(m, g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2));
    };
    const kugel = (m: Material, teile: Parts, c: Vector3, r: number, sx = 1, sy = 1, sz = 1, seg = 12) =>
      teile.add(m, new SphereGeometry(r, seg, Math.max(6, seg / 2)).scale(sx, sy, sz).translate(c.x, c.y, c.z));

    // Everything rocks about the centre of the rocker arcs, R above the floor: the arcs roll on the floor
    const t = new Parts();
    const br = 0.12 * s, bl = 0.62 * s, sh = 0.035 * s;
    const yb = p.seat - br - 0.008 - sh;
    const rh = 0.07 * s, rw = 0.04 * s, xr = 0.19 * s;
    // Top of a rocker at z (radius R - rh about the centre)
    const oben = (z: number) => R - Math.sqrt((R - rh) ** 2 - z * z);

    // Legs: from shoulder and hip, spread by the stride, to hooves on top of the rockers
    const st = (p.stride * Math.PI) / 180, beine: { a: Vector3; b: Vector3 }[] = [];
    for (const sz of [-1, 1]) for (const sx of [-1, 1]) {
      const a = new Vector3(sx * 0.065 * s, yb - 0.35 * br, sz * 0.22 * s);
      let zb = a.z + sz * (a.y - rh) * Math.tan(st);
      zb = a.z + sz * (a.y - oben(zb) - 0.04 * s) * Math.tan(st);
      beine.push({ a, b: new Vector3(sx * xr, oben(zb) + 0.04 * s, zb) });
    }
    const L = Math.max(...beine.map((l) => Math.abs(l.b.z))) + 0.03 * s + p.overhang;
    const phi = Math.asin(Math.min(0.95, L / R));
    // The rocking range: the floor contact stays on the middle 70 % of the arc
    const weit = Math.min(14, (0.7 * phi * 180) / Math.PI);
    const pferd = t.moving("rock", 0, R, 0, { min: -weit, max: weit });

    // Rockers: two bows, an annular sector of radius R outside and R - rh inside, rw thick
    const bogen = new Shape(), n = 24;
    for (let i = 0; i <= n; i++) { const f = -phi + (2 * phi * i) / n; bogen[i ? "lineTo" : "moveTo"](R * Math.sin(f), R - R * Math.cos(f)); }
    for (let i = n; i >= 0; i--) { const f = -phi + (2 * phi * i) / n; bogen.lineTo((R - rh) * Math.sin(f), R - (R - rh) * Math.cos(f)); }
    for (const sx of [-1, 1]) {
      const g = new ExtrudeGeometry(bogen, { depth: rw - 0.004, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelOffset: -0.002, bevelSegments: 1, curveSegments: 1 });
      // The shape lies in x (along the rocker) and y; turned so its x runs along z and the extrusion along x
      g.rotateY(-Math.PI / 2).translate(sx * xr + (rw - 0.004) / 2, 0, 0);
      pferd.add(holz, grained(g, "z"));
    }
    // Cross bars through the rockers near both ends and under the belly, ends showing outside
    for (const f of [-0.82, 0, 0.82]) {
      const a = f * phi, r = R - rh / 2;
      const g = new CylinderGeometry(0.016 * s, 0.016 * s, 2 * xr + rw + 0.02 * s, 12).rotateZ(Math.PI / 2).translate(0, R - r * Math.cos(a), r * Math.sin(a));
      pferd.add(holz, grained(g, "x"));
    }

    // Legs with a thigh at the top, a hoof at the bottom
    for (const { a, b } of beine) {
      const knie = a.clone().lerp(b, 0.45);
      stab(fell, pferd, a, knie, 0.05 * s, 0.032 * s);
      stab(fell, pferd, knie, b, 0.032 * s, 0.024 * s);
      kugel(fell, pferd, knie, 0.032 * s, 1, 1, 1, 10);
      kugel(fell, pferd, a, 0.07 * s, 0.8, 1.1, 1.2);
      stab(haar, pferd, new Vector3(b.x, b.y - 0.045 * s, b.z), new Vector3(b.x, b.y + 0.005 * s, b.z), 0.032 * s, 0.026 * s);
    }

    // Body: a long egg along z, a little fuller at the chest
    kugel(fell, pferd, new Vector3(0, yb, 0.01 * s), br, 0.92, 1, bl / 2 / br, 20);
    kugel(fell, pferd, new Vector3(0, yb + 0.01 * s, 0.17 * s), br * 0.95, 0.95, 1, 1.1, 16);
    kugel(fell, pferd, new Vector3(0, yb + 0.005 * s, -0.19 * s), br * 0.98, 1, 1, 1.05, 16);

    // Neck: from the chest up and forward at the neck angle; head pointing forward and down
    const na = (p.neck * Math.PI) / 180, nd = new Vector3(0, Math.sin(na), Math.cos(na));
    const n0 = new Vector3(0, yb + 0.35 * br, 0.24 * s), n1 = n0.clone().addScaledVector(nd, 0.3 * s);
    stab(fell, pferd, n0, n1, 0.085 * s, 0.055 * s, 14, 0.8);
    kugel(fell, pferd, n1, 0.06 * s, 0.75, 1, 1.05);
    const hd = new Vector3(0, -Math.sin(0.65), Math.cos(0.65)), h1 = n1.clone().addScaledVector(hd, 0.22 * s);
    stab(fell, pferd, n1, h1, 0.058 * s, 0.042 * s, 14, 0.78);
    kugel(fell, pferd, h1, 0.045 * s, 0.8, 0.9, 1.1);
    // Ears: two cones on top of the head, leaning back a little
    for (const sx of [-1, 1]) {
      const g = new ConeGeometry(0.016 * s, 0.06 * s, 8).rotateX(-0.25).translate(sx * 0.024 * s, n1.y + 0.075 * s, n1.z - 0.005 * s);
      pferd.add(fell, g);
    }
    // Eyes on both sides of the head, a third of the way down
    const auge = n1.clone().addScaledVector(hd, 0.06 * s);
    for (const sx of [-1, 1]) kugel(haar, pferd, new Vector3(sx * 0.042 * s, auge.y + 0.008 * s, auge.z), 0.011 * s, 0.6, 1, 1, 8);
    // Bridle: a noseband around the muzzle and a strap behind the ears; the grip runs through the head
    stab(sattel, pferd, n1.clone().addScaledVector(hd, 0.15 * s), n1.clone().addScaledVector(hd, 0.17 * s), 0.05 * s, 0.049 * s, 14, 0.8);
    stab(sattel, pferd, n1.clone().addScaledVector(hd, -0.01 * s), n1.clone().addScaledVector(hd, 0.01 * s), 0.063 * s, 0.062 * s, 14, 0.78);
    const griff = new CylinderGeometry(0.012 * s, 0.012 * s, 0.2 * s, 10).rotateZ(Math.PI / 2).translate(0, auge.y + 0.005 * s, auge.z - 0.035 * s);
    pferd.add(holz, grained(griff, "x"));
    for (const sx of [-1, 1]) kugel(holz, pferd, new Vector3(sx * 0.1 * s, auge.y + 0.005 * s, auge.z - 0.035 * s), 0.018 * s, 1, 1, 1, 10);

    // Saddle cloth: a sector of a cylinder over the back, the seat on top with a raised front and back
    const decke = new CylinderGeometry(br + 0.008, br + 0.008, 0.26 * s, 20, 1, false, -1.25, 2.5).rotateX(-Math.PI / 2).scale(0.93, 1, 1);
    pferd.add(sattel, decke.translate(0, yb, -0.01 * s));
    pferd.add(sattel, rounded(0.13 * s, sh, 0.2 * s, 0.012 * s, 0, yb + br + 0.004 + sh / 2, -0.01 * s));
    for (const sz of [-1, 1]) pferd.add(sattel, rounded(0.11 * s, sh * 0.9, 0.03 * s, 0.01 * s, 0, yb + br + 0.004 + sh, -0.01 * s + sz * 0.095 * s));

    // Tail: hair falling back and down from the rump, widening to its end
    const t0 = new Vector3(0, yb + 0.45 * br, -bl / 2 + 0.01 * s), t1 = t0.clone().add(new Vector3(0, -0.24 * s, -0.12 * s));
    stab(haar, pferd, t0, t1, 0.022 * s, 0.045 * s, 10, 0.7);
    kugel(haar, pferd, t1, 0.045 * s, 0.7, 0.5, 1, 10);

    if (p.mane) {
      // Tufts along the back of the neck, up to a forelock between the ears
      const hinten = new Vector3(0, Math.cos(na), -Math.sin(na));
      const k = 7;
      for (let i = 0; i < k; i++) {
        const u = (i + 0.5) / k, r = 0.085 * s + (0.055 * s - 0.085 * s) * u;
        const c = n0.clone().addScaledVector(nd, 0.3 * s * u).addScaledVector(hinten, r * 0.95);
        // every other tuft falls to the other side
        const g = rounded(0.034 * s, 0.09 * s, (0.3 * s) / k + 0.014 * s, 0.012 * s);
        g.rotateX(-na).applyQuaternion(new Quaternion().setFromAxisAngle(nd, i % 2 ? 0.22 : -0.22)).translate(c.x, c.y, c.z);
        pferd.add(haar, g);
      }
      kugel(haar, pferd, n1.clone().add(new Vector3(0, 0.05 * s, 0.03 * s)), 0.024 * s, 0.9, 0.45, 1.4, 8);
    }
    return t.group();
  },
});
