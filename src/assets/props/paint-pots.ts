import { BufferGeometry, CircleGeometry, CylinderGeometry, TorusGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, stave, turned } from "../shapes";

export const paintPots = defineAsset({
  id: "paint-pots", category: "props",
  title: { de: "Farbdosen", en: "Paint pots" },
  description: {
    de: "Ein paar Blechdosen Farbe für Ateliers, Werkstätten, Baustellen und Malerbetriebe: runde Dosen mit gerolltem Rand, Etikett mit Farbfeld und Drahtbügel, zu oder offen mit der Farbe darin, der Deckel liegt dann daneben auf dem Boden, auf Wunsch mit Farbläufen außen an der Dose.",
    en: "A few tin pots of paint for studios, workshops, building sites and decorators: round tins with a rolled rim, a label with a colour swatch and a wire handle, shut or open with the paint inside, the lid then lying beside them on the floor, with runs of paint down the outside if you like.",
  },
  params: {
    count: { type: "integer", label: { de: "Anzahl", en: "Count" }, min: 1, max: 4, default: 3,
      describe: { de: "Wie viele Dosen beieinander stehen: 1 eine einzelne Dose, 2 nebeneinander, 3 im Dreieck, 4 im Quadrat.", en: "How many tins stand together: 1 a single tin, 2 side by side, 3 in a triangle, 4 in a square." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.04, max: 0.15, step: 0.005, default: 0.085, unit: "m",
      describe: { de: "Radius der größten Dose; die anderen sind bis zu 20 % schmaler: 0,05 m eine Probedose, 0,085 m eine 2,5-Liter-Dose, 0,14 m ein 10-Liter-Eimer.", en: "Radius of the largest tin; the others are up to 20 % narrower: 0.05 m a sample tin, 0.085 m a 2.5 litre tin, 0.14 m a 10 litre pail." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.06, max: 0.3, step: 0.01, default: 0.19, unit: "m",
      describe: { de: "Höhe der größten Dose ohne Bügel; die anderen sind bis zu 25 % niedriger: 0,07 m eine Probedose, 0,19 m eine 2,5-Liter-Dose, 0,28 m ein 10-Liter-Eimer.", en: "Height of the largest tin without its handle; the others are up to 25 % lower: 0.07 m a sample tin, 0.19 m a 2.5 litre tin, 0.28 m a 10 litre pail." } },
    open: { type: "choice", label: { de: "Offen", en: "Open" }, options: ["one", "all", "none"], default: "one",
      labels: { one: { de: "eine", en: "one" }, all: { de: "alle", en: "all" }, none: { de: "keine", en: "none" } },
      describe: { de: "Welche Dosen offen sind: die erste, alle oder keine. Der Deckel einer offenen Dose liegt mit der Farbseite nach oben neben ihr auf dem Boden.", en: "Which tins are open: the first, all or none. The lid of an open tin lies beside it on the floor, paint side up." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0, max: 1, step: 0.05, default: 0.7,
      describe: { de: "Wie hoch die Farbe in den offenen Dosen steht: 0 leer, 0,7 angebraucht, 1 bis knapp unter den Rand.", en: "How high the paint stands in the open tins: 0 empty, 0.7 in use, 1 just below the rim." } },
    drips: { type: "boolean", label: { de: "Farbläufe", en: "Drips" }, default: true,
      describe: { de: "An: an jeder offenen Dose laufen zwei bis vier Farbstreifen vom Rand außen herunter. Aus: saubere Dosen.", en: "On: two to four runs of paint trickle down the outside of every open tin from the rim. Off: clean tins." } },
    colour: { type: "color", label: { de: "Farbe", en: "Paint" }, default: "#2f6fc0",
      describe: { de: "Farbe der Farbe in den Dosen und auf dem Etikett: #2f6fc0 Blau, #c8302c Rot, #f0c020 Gelb, #f4f2ec Weiß, #3f7a4a Grün.", en: "Colour of the paint in the tins and on the label: #2f6fc0 blue, #c8302c red, #f0c020 yellow, #f4f2ec white, #3f7a4a green." } },
    label: { type: "color", label: { de: "Etikett", en: "Label" }, default: "#ece6d4",
      describe: { de: "Farbe des Etiketts: #ece6d4 cremeweiß, #2c2c32 schwarz, #c8a040 gelb wie Baustellenfarbe.", en: "Colour of the label: #ece6d4 off-white, #2c2c32 black, #c8a040 yellow like site paint." } },
  },
  presets: {
    studio: { label: { de: "Atelier", en: "Studio" }, values: { count: 3, open: "one" } },
    sample: { label: { de: "Probedosen", en: "Sample tins" }, values: { count: 4, radius: 0.045, height: 0.07, open: "all", fill: 0.8, drips: false, colour: "#c8302c" } },
    decorator: { label: { de: "Malereimer", en: "Decorator's pail" }, values: { count: 1, radius: 0.14, height: 0.28, open: "all", fill: 0.85, colour: "#f4f2ec", label: "#c8a040" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 3 },
  build(p, seed) {
    // Three draw calls: the tin (with lids and handles), the paint (in the tins, on the lids, the swatches and the runs), the labels.
    // Tins drawn as solid volumes, filled with paint: an effective density for their mass
    const blech = material("metal", "#aeb3ba", 1, 1200), farbe = material("paint", p.colour, 1, 1300), etikett = material("paint", p.label, 1, 1300, { plain: true });
    const t = new Parts();
    const z = rng(seed), zLauf = rng(seed + 1), zBuegel = rng(seed + 2);
    const n = p.count, gap = 0.02, seg = 32;
    // Sizes: the first tin is the largest, the others up to 20 % narrower and 25 % lower
    const dosen = Array.from({ length: n }, (_, i) => ({
      r: i === 0 ? p.radius : p.radius * (0.8 + 0.2 * z()), h: i === 0 ? p.height : p.height * (0.75 + 0.25 * z()), x: 0, z: 0,
      dreh: z() * 2 * Math.PI, offen: p.open === "all" || (p.open === "one" && i === 0),
    }));
    // Layout: two side by side in the back row, the third in front between them, the fourth beside it
    if (n >= 2) { dosen[0].x = -(dosen[0].r + gap / 2); dosen[1].x = dosen[1].r + gap / 2; }
    if (n === 3) {
      const d = dosen[2], mx = (dosen[0].x + dosen[1].x) / 2;
      const zv = Math.max(...[0, 1].map((k) => Math.sqrt(Math.max(0, (dosen[k].r + d.r + gap) ** 2 - (dosen[k].x - mx) ** 2))));
      d.x = mx; d.z = zv;
    }
    if (n === 4) {
      for (const k of [2, 3]) dosen[k].x = dosen[k - 2].x;
      const zv = Math.max(dosen[0].r + dosen[2].r, dosen[1].r + dosen[3].r) + gap;
      dosen[2].z = zv; dosen[3].z = zv;
    }
    // The origin sits under the middle of the tins
    const xs = dosen.flatMap((d) => [d.x - d.r, d.x + d.r]), zs = dosen.flatMap((d) => [d.z - d.r, d.z + d.r]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    for (const d of dosen) { d.x -= cx; d.z -= cz; }
    const winkelAussen = z() * 2 * Math.PI;

    for (const d of dosen) {
      const { r, h } = d;
      const setze = (g: BufferGeometry) => g.rotateY(d.dreh).translate(d.x, 0, d.z);
      // The tin in one lathe profile: floor with a chime, wall, a rolled bead at the rim; open: down the inner wall to
      // the paint, shut: the lid pressed into the rim with a groove
      const yf = 0.006 + p.fill * (h - 0.018);
      const profil: [number, number][] = [[0, 0], [r - 0.004, 0], [r, 0.004], [r, h - 0.006], [r + 0.0025, h - 0.0045], [r + 0.0025, h - 0.0015], [r, h]];
      if (d.offen) profil.push([r - 0.003, h], [r - 0.004, h - 0.003], [r - 0.004, yf], [0, yf]);
      else profil.push([r - 0.003, h], [r - 0.005, h - 0.004], [r - 0.011, h - 0.004], [r - 0.013, h - 0.0015], [0, h - 0.0015]);
      t.add(blech, setze(turned(profil, seg)));
      if (d.offen && p.fill > 0.02) t.add(farbe, setze(new CircleGeometry(r - 0.0035, seg).rotateX(-Math.PI / 2).translate(0, yf + 0.0005, 0)));
      // The label round the middle, with a swatch of the paint on its front
      const y0 = 0.22 * h, y1 = 0.8 * h;
      t.add(etikett, setze(new CylinderGeometry(r + 0.0004, r + 0.0004, y1 - y0, seg, 1, true).translate(0, (y0 + y1) / 2, 0)));
      const sw = Math.min(0.016, r * 0.3) / r;
      t.add(farbe, setze(stave(() => r + 0.0009, 0.18 * h, Math.PI / 2 - sw, Math.PI / 2 + sw, 0.0005, 1, 4).translate(0, 0.4 * h, 0)));
      // The handle: two ears on the wall below the rim and a wire half circle, upright or lowered against the wall
      const yo = h - 0.014, R = r + 0.004;
      for (const s of [-1, 1]) t.add(blech, setze(turned([[0.001, 0], [0.005, 0], [0.005, 0.004], [0.001, 0.0065]], 12).rotateZ((-s * Math.PI) / 2).translate(s * (r - 0.0005), yo, 0)));
      const lage = zBuegel(), haeng = lage < 0.35 ? 0 : (lage < 0.7 ? 1 : -1) * (Math.PI / 2 + 0.17);
      t.add(blech, setze(new TorusGeometry(R, 0.0016, 6, 24, Math.PI).rotateX(haeng).translate(0, yo, 0)));
      if (!d.offen) continue;
      // Runs of paint from the rim down the outside, over the bead
      if (p.drips) {
        const laeufe = 2 + Math.floor(zLauf() * 3);
        for (let k = 0; k < laeufe; k++) {
          const a = zLauf() * 2 * Math.PI, len = h * (0.12 + 0.35 * zLauf()), w = 0.006 + 0.006 * zLauf();
          t.add(farbe, setze(rounded(w, len, 0.004, 0.0018, 0, h - 0.002 - len / 2, r + 0.0012).rotateY(a)));
        }
      }
      // The lid lies on the floor beside the tin, paint side up, away from the middle of the group
      const rl = r + 0.001;
      const aussen = n === 1 ? winkelAussen : Math.atan2(d.z, d.x), ab = r + rl + 0.02;
      const lx = d.x + Math.cos(aussen) * ab, lz = d.z + Math.sin(aussen) * ab;
      t.add(blech, turned([[0, 0], [rl, 0], [rl, 0.004], [rl - 0.003, 0.004], [rl - 0.003, 0.008], [rl - 0.005, 0.008], [rl - 0.005, 0.003], [0, 0.003]], seg, lx, 0, lz));
      t.add(farbe, new CircleGeometry(rl - 0.0055, seg).rotateX(-Math.PI / 2).translate(lx, 0.0035, lz));
    }
    return t.group();
  },
});
