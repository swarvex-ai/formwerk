import { BoxGeometry, BufferGeometry, CircleGeometry, CylinderGeometry, Quaternion, RingGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const archeryTarget = defineAsset({
  id: "archery-target", category: "props",
  title: { de: "Bogenscheibe", en: "Archery target" },
  description: {
    de: "Eine Zielscheibe für Bogenschützen: eine runde, dick gewickelte Strohscheibe mit einer Scheibenauflage aus Papier, nach hinten geneigt auf einem Dreibein oder einem Gestell aus Holz; wahlweise stecken Pfeile darin.",
    en: "A target for archers: a round, thickly wound straw boss with a paper target face, leaning back on a wooden tripod or frame; optionally with arrows stuck in it.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.6, max: 1.3, step: 0.01, default: 1.0, unit: "m",
      describe: { de: "Durchmesser der Strohscheibe: 1,25 m eine Turnierscheibe für die 122-cm-Auflage, 1 m im Verein, 0,6 m eine kleine Scheibe für Kinder oder den Garten.", en: "Diameter of the straw boss: 1.25 m a tournament boss for the 122 cm face, 1 m at a club, 0.6 m a small boss for children or the garden." } },
    thickness: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.1, max: 0.35, step: 0.01, default: 0.2, unit: "m",
      describe: { de: "Dicke der Strohscheibe von vorn nach hinten: 0,2 m üblich, 0,35 m eine schwere Scheibe für starke Bögen, 0,1 m eine dünne Übungsscheibe.", en: "Thickness of the straw boss from front to back: 0.2 m usual, 0.35 m a heavy boss for strong bows, 0.1 m a thin practice boss." } },
    height: { type: "number", label: { de: "Mittelhöhe", en: "Centre height" }, min: 0.8, max: 1.5, step: 0.01, default: 1.3, unit: "m",
      describe: { de: "Höhe der Scheibenmitte über dem Boden: 1,3 m nach den Turnierregeln, 1 m für Kinder; eine große Scheibe steht mindestens so hoch, dass sie den Boden nicht berührt.", en: "Height of the target centre above the ground: 1.3 m by the tournament rules, 1 m for children; a large boss stands at least high enough to clear the ground." } },
    tilt: { type: "number", label: { de: "Neigung", en: "Tilt" }, min: 0, max: 25, step: 1, default: 12, unit: "°",
      describe: { de: "Wie weit die Scheibe nach hinten geneigt ist: 10 bis 15° üblich, 0° senkrecht, 25° stark geneigt für kurze Entfernungen.", en: "How far the boss leans back: 10 to 15° usual, 0° upright, 25° steep for short distances." } },
    stand: { type: "choice", label: { de: "Gestell", en: "Stand" }, options: ["tripod", "frame"], default: "tripod",
      labels: { tripod: { de: "Dreibein", en: "Tripod" }, frame: { de: "Gestell", en: "Frame" } },
      describe: { de: "Dreibein: zwei Beine vorn, eines hinten, oben zusammengebunden; Gestell: zwei Pfosten auf Kufen mit Querbrett und schrägen Streben nach hinten.", en: "Tripod: two legs in front and one behind, tied together at the top; frame: two posts on runners with a cross board and slanted braces behind." } },
    face: { type: "choice", label: { de: "Auflage", en: "Face" }, options: ["rings", "lines", "none"], default: "rings",
      labels: { rings: { de: "Farbringe", en: "Coloured rings" }, lines: { de: "Linien", en: "Lines" }, none: { de: "keine", en: "None" } },
      describe: { de: "Farbringe: fünf breite Ringe abwechselnd in der Farbe und hell, jeder durch eine feine Linie geteilt; Linien: eine helle Auflage mit farbigem Mittelpunkt und dünnen Ringen; keine: nur das Stroh.", en: "Coloured rings: five wide rings alternating in the colour and light, each split by a fine line; lines: a light face with a coloured centre spot and thin rings; none: bare straw." } },
    arrows: { type: "integer", label: { de: "Pfeile", en: "Arrows" }, min: 0, max: 6, default: 3,
      describe: { de: "Wie viele Pfeile in der Scheibe stecken: 0 keine, 3 eine Passe auf der Halle, 6 eine Passe im Freien.", en: "How many arrows are stuck in the boss: 0 none, 3 an indoor end, 6 an outdoor end." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#c8312b",
      describe: { de: "Farbe der Ringe, des Mittelpunkts und der Pfeilfedern: #c8312b Rot, #2f5fb0 Blau, #d9a520 Gold.", en: "Colour of the rings, the centre and the arrow fletchings: #c8312b red, #2f5fb0 blue, #d9a520 gold." } },
    straw: { type: "color", label: { de: "Stroh", en: "Straw" }, default: "#c9a85a",
      describe: { de: "Farbe der Strohscheibe: #c9a85a frisches Stroh, #9c8150 altes, verwittertes Stroh.", en: "Colour of the straw boss: #c9a85a fresh straw, #9c8150 old, weathered straw." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#8a6440",
      describe: { de: "Farbe des Holzgestells und der Pfeilschäfte: #8a6440 gebeizt, #b98f5e helles Kiefernholz.", en: "Colour of the wooden stand and the arrow shafts: #8a6440 stained, #b98f5e light pine." } },
  },
  presets: {
    club: { label: { de: "Verein", en: "Club" }, values: { face: "rings" } },
    tournament: { label: { de: "Turnier", en: "Tournament" }, values: { diameter: 1.25, thickness: 0.3, stand: "frame", arrows: 6, colour: "#2f5fb0" } },
    garden: { label: { de: "Garten", en: "Garden" }, values: { diameter: 0.6, thickness: 0.12, height: 1, tilt: 18, face: "lines", arrows: 2 } },
    "old-boss": { label: { de: "Alte Strohscheibe", en: "Old straw boss" }, values: { face: "none", straw: "#9c8150", wood: "#5e4630", arrows: 0 } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p, seed) {
    // Four draw calls: the wood of the stand and the shafts, the straw, the light paper and the colour
    const holz = material("wood", p.wood, 1, 650), stroh = material("paint", p.straw, 1, 250);
    const hell = material("paint", "#efe9da", 1, 600), farbe = material("paint", p.colour, 1, 600);
    const t = new Parts();
    const R = p.diameter / 2, d = p.thickness, a = (p.tilt * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
    // The boss leans back by tilt about its centre; a large boss stands high enough that the rest under it clears the floor
    const h = Math.max(p.height, (R + 0.08) * ca + (d / 2) * sa + 0.12);
    const welt = (x: number, y: number, z: number) => new Vector3(x, y * ca + z * sa, -y * sa + z * ca).add(new Vector3(0, h, 0));
    const lege = <G extends BufferGeometry>(g: G) => g.rotateX(-a).translate(0, h, 0);
    // A straight piece of wood from a to b (asset coordinates), w wide and deep
    const stab = (von: Vector3, bis: Vector3, w: number, dd = w) => {
      const r = bis.clone().sub(von), q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), r.clone().normalize());
      const m = von.clone().add(bis).multiplyScalar(0.5);
      return rounded(w, r.length(), dd, 0.006).applyQuaternion(q).translate(m.x, m.y, m.z);
    };

    // The boss: wound straw, a lathe along z with the coils as ridges round its side and a rounded front and back edge
    const prof: [number, number][] = [[0.001, 0], [R - 0.03, 0], [R - 0.008, 0.012]];
    const n = Math.max(4, Math.round(d / 0.03));
    for (let i = 0; i <= n; i++) prof.push([R - (i % 2 ? 0.009 : 0), 0.02 + ((d - 0.04) * i) / n]);
    prof.push([R - 0.008, d - 0.012], [R - 0.03, d], [0.001, d]);
    t.add(stroh, lege(turned(prof, 48).rotateX(Math.PI / 2).translate(0, 0, -d / 2)));

    // The face: paper on the front, 0.8 of the boss; rings: five bands, colour in the middle, each split by a fine line
    // in the other tone; lines: light paper with a colour spot and thin colour rings
    const Rf = 0.8 * R, zf = d / 2 + 0.002, fein = Math.max(0.0025, 0.004 * Rf);
    const ring = (m: typeof hell, r0: number, r1: number, z: number) => t.add(m, lege(r0 > 0 ? new RingGeometry(r0, r1, 64, 1).translate(0, 0, z) : new CircleGeometry(r1, 64).translate(0, 0, z)));
    if (p.face === "rings") {
      for (let b = 0; b < 5; b++) {
        const m = b % 2 ? hell : farbe, linie = b % 2 ? farbe : hell, r0 = (b * Rf) / 5, r1 = ((b + 1) * Rf) / 5;
        ring(m, r0, r1, zf);
        ring(linie, (r0 + r1) / 2 - fein / 2, (r0 + r1) / 2 + fein / 2, zf + 0.0008);
      }
      ring(hell, Rf / 20 - fein / 2, Rf / 20 + fein / 2, zf + 0.0008);
    } else if (p.face === "lines") {
      ring(hell, Rf / 5, Rf, zf);
      ring(farbe, 0, Rf / 5, zf);
      for (let b = 2; b <= 10; b++) ring(farbe, (b * Rf) / 10 - fein / 2, (b * Rf) / 10 + fein / 2, zf + 0.0008);
    }

    // The stand. Both carry the boss on a rest board under it, in the boss's own leaning plane, just behind its back
    const zr = -d / 2 - 0.03, yr = -R - 0.03, boden = (z: number) => -(h + z * sa) / ca;
    // The rest: a board across under the boss, as deep as the boss with a lip in front
    t.add(holz, lege(rounded(Math.max(0.5, 1.3 * R), 0.04, d + 0.06, 0.006, 0, yr - 0.02, 0)));
    t.add(holz, lege(rounded(Math.max(0.5, 1.3 * R), 0.06, 0.03, 0.006, 0, yr + 0.01, d / 2 + 0.045)));
    if (p.stand === "tripod") {
      // Two front legs in the leaning plane behind the boss, spread at the floor, meeting near its top; one back leg
      const yt = R + 0.14, xb = Math.max(0.35, 0.75 * R), xt = 0.06, yb = boden(zr);
      for (const s of [-1, 1]) t.add(holz, stab(welt(s * xb, yb, zr), welt(s * xt, yt, zr), 0.05));
      const top = welt(0, yt - 0.04, zr - 0.04), fuss = new Vector3(0, 0, top.z - Math.max(0.6, 0.55 * top.y));
      t.add(holz, stab(fuss, top, 0.05));
      // A lashing round the three tops
      t.add(holz, lege(new CylinderGeometry(0.07, 0.07, 0.06, 12).translate(0, yt - 0.04, zr - 0.02)));
    } else {
      // Two posts on runners at the boss's sides, rising in its leaning plane to its top; a cross board behind its
      // upper half and braces from the post tops back to the runner ends
      const xp = R + 0.05, yt = R * 0.85, yb = boden(zr - 0.01);
      const tief = Math.max(0.7, 0.6 * h);
      for (const s of [-1, 1]) {
        const unten = welt(s * xp, yb, zr), oben = welt(s * xp, yt, zr);
        t.add(holz, stab(unten, oben, 0.07));
        t.add(holz, rounded(0.07, 0.07, tief + 0.3, 0.006, s * xp, 0.035, unten.z - tief / 2 + 0.1));
        const hinten = new Vector3(s * xp, 0.07, unten.z - tief + 0.05);
        t.add(holz, stab(hinten, welt(s * xp, yt - 0.1, zr - 0.04), 0.05));
      }
      t.add(holz, lege(rounded(2 * xp + 0.07, 0.12, 0.03, 0.006, 0, R * 0.45, zr - 0.05)));
    }

    // Arrows from their own random stream: tip in the boss, the tail a little higher, three vanes in the colour
    const z = rng(seed + 1), treffer: [number, number][] = [], rmax = 0.9 * (p.face === "none" ? R * 0.85 : Rf);
    for (let i = 0; i < p.arrows; i++) {
      let x = 0, y = 0;
      for (let versuch = 0; versuch < 30; versuch++) {
        const r = Math.sqrt(z()) * rmax * 0.8, w = z() * Math.PI * 2;
        x = r * Math.cos(w); y = r * Math.sin(w);
        if (treffer.every(([u, v]) => Math.hypot(u - x, v - y) > 0.06)) break;
      }
      treffer.push([x, y]);
      const hit = welt(x, y, d / 2), dir = new Vector3((z() - 0.5) * 0.12, 0.04 + 0.1 * z(), 1).normalize(), roll = z() * Math.PI;
      const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir);
      // Built along +y from the hit at 0: 7 cm inside the boss, 0.62 m out, vanes near the end, a light nock
      const auf = (g: BufferGeometry) => g.applyQuaternion(q).translate(hit.x, hit.y, hit.z);
      t.add(holz, auf(new CylinderGeometry(0.004, 0.004, 0.69, 6).translate(0, 0.275, 0)));
      t.add(hell, auf(new CylinderGeometry(0.0045, 0.004, 0.02, 6).translate(0, 0.62, 0)));
      for (let v = 0; v < 3; v++)
        t.add(farbe, auf(new BoxGeometry(0.001, 0.09, 0.016).translate(0, 0.55, 0.012).rotateY(roll + (v * 2 * Math.PI) / 3)));
    }
    return t.group();
  },
});
