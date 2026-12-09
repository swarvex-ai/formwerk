import { BoxGeometry, BufferGeometry, CylinderGeometry, Material, Quaternion, SphereGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { rng } from "../../core/rng";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const golfBag = defineAsset({
  id: "golf-bag", category: "props",
  title: { de: "Golftasche", en: "Golf bag" },
  description: {
    de: "Eine Golftasche mit Schlägerköpfen oben: ein Rohr mit Fuß, Kragen und Fronttasche, ein Tragegurt an der Seite und, als Standbag, zwei ausgeklappte Beine, auf denen sie schräg steht. Hinten Hölzer, wahlweise mit Schlägerhauben, davor Eisen und vorn ein Putter.",
    en: "A golf bag with club heads at the top: a tube with a base, a cuff and a front pocket, a carry strap on the side and, as a stand bag, two folded-out legs it leans on. Woods at the back, optionally with head covers, irons in front of them and a putter at the front.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.75, max: 0.95, step: 0.01, default: 0.88, unit: "m",
      describe: { de: "Länge der Tasche vom Boden bis zum oberen Rand: 0,88 m bei einer üblichen Tasche, 0,92 m bei einer großen Tourtasche, 0,76 m für Kinder.", en: "Length of the bag from its base to the top rim: 0.88 m for a usual bag, 0.92 m for a large tour bag, 0.76 m for children." } },
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.18, max: 0.3, step: 0.01, default: 0.23, unit: "m",
      describe: { de: "Durchmesser der Tasche unten, oben ist sie ein Achtel weiter: 0,23 m bei einem Standbag, 0,28 m bei einer Tourtasche, 0,18 m bei einer schlanken Tasche für wenige Schläger.", en: "Diameter of the bag at the bottom, at the top it is an eighth wider: 0.23 m for a stand bag, 0.28 m for a tour bag, 0.18 m for a slim bag for a few clubs." } },
    clubs: { type: "number", label: { de: "Schläger", en: "Clubs" }, min: 3, max: 14, step: 1, default: 10,
      describe: { de: "Zahl der Schläger in der Tasche: 14 erlauben die Regeln, 7 in einem halben Satz, 3 für den Übungsplatz. Ab 5 Schlägern stehen zwei Hölzer hinten, ab 8 drei.", en: "Number of clubs in the bag: the rules allow 14, 7 in a half set, 3 for the driving range. From 5 clubs on two woods stand at the back, from 8 on three." } },
    stand: { type: "boolean", label: { de: "Standbeine", en: "Stand legs" }, default: true,
      describe: { de: "An: zwei Beine sind ausgeklappt und die Tasche lehnt 18° nach hinten. Aus: die Tasche steht aufrecht ohne Beine, wie eine Tour- oder Trolleytasche.", en: "On: two legs are folded out and the bag leans back 18°. Off: the bag stands upright without legs, like a tour or cart bag." } },
    covers: { type: "boolean", label: { de: "Schlägerhauben", en: "Head covers" }, default: true,
      describe: { de: "An: die Hölzer tragen gestrickte Hauben in der Haubenfarbe. Aus: man sieht ihre schwarzen Köpfe.", en: "On: the woods wear knitted covers in the cover colour. Off: their black heads show." } },
    colour: { type: "color", label: { de: "Taschenfarbe", en: "Bag colour" }, default: "#1f3f6e",
      describe: { de: "Farbe des Rohrs: Marineblau #1f3f6e, Grün #2f6a3a, Weiß #e9e7e1, Schwarz #1c1c1e, Rot #a8262a.", en: "Colour of the tube: navy #1f3f6e, green #2f6a3a, white #e9e7e1, black #1c1c1e, red #a8262a." } },
    trim: { type: "color", label: { de: "Besatz", en: "Trim" }, default: "#e9e7e1",
      describe: { de: "Farbe von Fuß, Kragen, Tasche und Gurt: Weiß #e9e7e1, Schwarz #1c1c1e, Rot #a8262a.", en: "Colour of the base, the cuff, the pocket and the strap: white #e9e7e1, black #1c1c1e, red #a8262a." } },
    cover: { type: "color", label: { de: "Haubenfarbe", en: "Cover colour" }, default: "#c8302a",
      describe: { de: "Farbe der Schlägerhauben: Rot #c8302a, Grau #8a8c8e, Gelb #e8c02a.", en: "Colour of the head covers: red #c8302a, grey #8a8c8e, yellow #e8c02a." } },
  },
  presets: {
    "stand-bag": { label: { de: "Standbag", en: "Stand bag" }, values: { clubs: 12, colour: "#2f6a3a" } },
    tour: { label: { de: "Tourtasche", en: "Tour bag" }, values: { length: 0.92, diameter: 0.28, clubs: 14, stand: false, colour: "#1c1c1e", trim: "#a8262a", cover: "#8a8c8e" } },
    "half-set": { label: { de: "Halber Satz", en: "Half set" }, values: { diameter: 0.19, clubs: 7, covers: false, colour: "#e9e7e1", trim: "#1c1c1e" } },
    junior: { label: { de: "Kindertasche", en: "Junior bag" }, values: { length: 0.76, diameter: 0.18, clubs: 5, colour: "#a8262a", cover: "#e8c02a" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 5 },
  build(p, seed) {
    // The tube is drawn solid; its density stands for a nylon bag with its dividers and the clubs' grips inside
    const tasche = material("paint", p.colour, 1, 120), besatz = material("paint", p.trim, 1, 120), stahl = material("metal", "#b8bcc0");
    const schwarz = material("plastic", "#1c1c1e"), haube = material("paint", p.cover, 1, 80);
    const t = new Parts(), r = rng(seed);
    const L = p.length, rb = p.diameter / 2, rt = rb * 1.125;
    const rad = (y: number) => rb + (rt - rb) * Math.min(1, Math.max(0, (y - 0.12) / (L - 0.26)));
    // Built upright with the base at the origin, then tilted back about the base's back edge; the footprint is centred
    const th = p.stand ? (18 * Math.PI) / 180 : 0, c = Math.cos(th), s = Math.sin(th);
    const welt = (v: Vector3) => new Vector3(v.x, v.y * c + (v.z + rb) * s, -v.y * s + (v.z + rb) * c - rb);
    const A = welt(new Vector3(0, 0.62 * L, -0.85 * rt)), fussZ = A.z - A.y * Math.tan(th + (12 * Math.PI) / 180);
    const shift = p.stand ? -(fussZ + welt(new Vector3(0, 0, rb)).z) / 2 : 0;
    const put = (m: Material, g: BufferGeometry) => t.add(m, g.translate(0, 0, rb).rotateX(-th).translate(0, 0, shift - rb));
    // Base, tube widening to the top, cuff with a rolled rim and the dark top where the clubs go in
    put(besatz, turned([[0.001, 0], [rb - 0.012, 0], [rb + 0.004, 0.014], [rb + 0.004, 0.11], [rb, 0.125]], 32));
    put(tasche, turned([[rb - 0.002, 0.11], [rb, 0.12], [rt, L - 0.14]], 32));
    put(besatz, turned([[rt - 0.002, L - 0.15], [rt + 0.006, L - 0.13], [rt + 0.006, L - 0.012], [rt - 0.004, L], [rt - 0.014, L - 0.006], [rt - 0.014, L - 0.03]], 32));
    put(schwarz, turned([[rt - 0.014, L - 0.03], [0.001, L - 0.03]], 32));
    // A front pocket that bulges from the tube, its back inside the tube
    const ph = 0.38 * L, pd = 0.05 + 0.3 * rb, py = 0.2 * L + ph / 2;
    put(besatz, rounded(1.1 * rb, ph, pd, 0.02, 0, py, 0.75 * rad(py) + pd / 2, 2));
    // Carry strap on the -x side: an arch of short pieces, wider as a pad in the middle
    const y0 = 0.3 * L, y1 = 0.78 * L, n = 10;
    const bogen = (u: number) => new Vector3(-rad(y0 + (y1 - y0) * u) + 0.004 - 0.09 * Math.sin(Math.PI * u), y0 + (y1 - y0) * u, 0);
    for (let k = 0; k < n; k++) {
      const a = bogen(k / n), b = bogen((k + 1) / n), d = b.clone().sub(a), m = a.clone().add(b).multiplyScalar(0.5);
      const w = 0.045 + 0.03 * Math.sin((Math.PI * (k + 0.5)) / n);
      put(besatz, new BoxGeometry(0.012, d.length() + 0.006, w).rotateZ(Math.atan2(-d.x, d.y)).translate(m.x, m.y, m.z));
    }
    // Clubs: points on a spiral in the opening, the back ones woods, then irons from long to short, the front one a putter
    const N = p.clubs, holz = N >= 8 ? 3 : N >= 5 ? 2 : 1;
    const plaetze = Array.from({ length: N }, (_, i) => {
      const q = 0.72 * (rt - 0.02) * Math.sqrt((i + 0.5) / N), w = i * 2.39996 + (r() - 0.5) * 0.4;
      return { x: q * Math.cos(w), z: q * Math.sin(w), yaw: r() * Math.PI * 2 };
    }).sort((a, b) => a.z - b.z);
    const unten = L - 0.12;
    plaetze.forEach((o, i) => {
      const art = i < holz ? "wood" : i === N - 1 ? "putter" : "iron";
      const top = L + (art === "wood" ? 0.3 - 0.03 * i : art === "putter" ? 0.2 : 0.24 - (0.1 * (i - holz)) / Math.max(1, N - holz - 2));
      const schaft = top - unten;
      put(stahl, new CylinderGeometry(0.0055, 0.0055, schaft, 6).translate(o.x, unten + schaft / 2, o.z));
      const kopf = (g: BufferGeometry) => g.rotateY(o.yaw).translate(o.x, top, o.z);
      if (art === "wood" && p.covers) put(haube, turned([[0.008, -0.12], [0.03, -0.08], [0.052, 0.0], [0.058, 0.05], [0.044, 0.1], [0.001, 0.12]], 14, o.x, top, o.z));
      else if (art === "wood") put(schwarz, kopf(new SphereGeometry(0.05, 14, 8).scale(1.15, 0.7, 0.95).translate(0.04, 0.02, 0)));
      else if (art === "putter") put(stahl, kopf(new BoxGeometry(0.1, 0.03, 0.025).translate(0.045, 0.012, 0)));
      else put(stahl, kopf(new BoxGeometry(0.075, 0.045, 0.014).rotateZ(0.12).translate(0.033, 0.016, 0)));
    });
    // Stand legs from under the cuff at the back to the floor behind the bag, with rubber feet
    if (p.stand) for (const sx of [-1, 1]) {
      const a = new Vector3(sx * 0.45 * rt, A.y, A.z + shift), f = new Vector3(sx * (0.45 * rt + 0.08), 0.012, fussZ + shift);
      const d = f.clone().sub(a), m = a.clone().add(f).multiplyScalar(0.5);
      const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize());
      t.add(stahl, new CylinderGeometry(0.0065, 0.0065, d.length(), 8).applyQuaternion(q).translate(m.x, m.y, m.z));
      t.add(schwarz, new CylinderGeometry(0.012, 0.014, 0.024, 10).translate(f.x, 0.012, f.z));
    }
    return t.group();
  },
});
