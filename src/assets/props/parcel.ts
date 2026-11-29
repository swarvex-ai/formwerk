import { Matrix4, SphereGeometry, TorusGeometry, type BufferGeometry } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const parcel = defineAsset({
  id: "parcel", category: "props",
  title: { de: "Paket", en: "Parcel" },
  description: {
    de: "Ein Paket in braunem Packpapier, kreuzweise oder einmal verschnürt, mit Schleife und Adresszettel; einzeln oder bis zu drei gestapelt. Für Postämter, Läden, Bahnhöfe, Lager und Geschenke.",
    en: "A parcel in brown wrapping paper, tied crosswise or once round, with a bow and an address label; single or in a stack of up to three. For post offices, shops, stations, store rooms and presents."
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.1, max: 0.8, step: 0.01, default: 0.36, unit: "m",
      describe: { de: "Länge entlang x: 0,15 m ein kleines Päckchen, 0,36 m ein Paket, 0,6 m eine große Schachtel.", en: "Length along x: 0.15 m a small packet, 0.36 m a parcel, 0.6 m a large box." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.1, max: 0.6, step: 0.01, default: 0.26, unit: "m",
      describe: { de: "Länge entlang z: 0,15 m ein schmales Päckchen, 0,26 m ein Paket, 0,5 m eine breite Schachtel.", en: "Length along z: 0.15 m a narrow packet, 0.26 m a parcel, 0.5 m a wide box." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.04, max: 0.5, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Höhe des Kartons: 0,05 m ein flaches Päckchen, 0,16 m ein Paket, 0,4 m ein großes Paket.", en: "Height of the box: 0.05 m a flat packet, 0.16 m a parcel, 0.4 m a large parcel." } },
    string: { type: "choice", label: { de: "Schnur", en: "String" }, options: ["cross", "single", "none"], labels: { cross: { de: "Kreuzweise", en: "Crosswise" }, single: { de: "Einmal herum", en: "Once round" }, none: { de: "Keine", en: "None" } }, default: "cross",
      describe: { de: "Wie der Bindfaden um das Paket liegt: kreuzweise oben, einmal herum nur quer oder gar nicht – dann nur Packpapier.", en: "How the twine lies round the parcel: crosswise over the top, once round only across, or not at all – just wrapping paper then." } },
    bow: { type: "boolean", label: { de: "Schleife", en: "Bow" }, default: true,
      describe: { de: "Eine Schleife aus Bindfaden oben in der Mitte, nur wenn es Schnur gibt.", en: "A bow of twine on top in the middle, only when there is string." } },
    label: { type: "boolean", label: { de: "Zettel", en: "Label" }, default: true,
      describe: { de: "Eine weiße Adresskarte oben auf dem Paket, nur auf dem obersten Paket eines Stapels; ihre Neigung wirkt nur auf sie selbst.", en: "A white address card on top of the parcel, only on the top parcel of a stack; its angle affects only itself." } },
    count: { type: "integer", label: { de: "Anzahl", en: "Count" }, min: 1, max: 3, default: 1,
      describe: { de: "Pakete im Stapel, das größte unten: 1 ein Paket, 3 ein kleiner Stapel an der Post.", en: "Parcels in a stack, the biggest at the bottom: 1 a single parcel, 3 a little stack at the post office." } },
    paper: { type: "color", label: { de: "Papier", en: "Paper" }, default: "#a8835a",
      describe: { de: "Farbe des Packpapiers: braun #a8835a, hellbraun #c8b28a.", en: "Colour of the wrapping paper: brown #a8835a, light brown #c8b28a." } },
    twine: { type: "color", label: { de: "Bindfaden", en: "Twine" }, default: "#ddd0a8",
      describe: { de: "Farbe von Bindfaden, Knoten und Schleife: Creme #ddd0a8, Natur #c9b475.", en: "Colour of twine, knot and bow: cream #ddd0a8, natural #c9b475." } },
  },
  presets: {
    parcel: { label: { de: "Ein Paket", en: "One parcel" }, values: { string: "cross" } },
    "book-parcel": { label: { de: "Buchpaket", en: "Book parcel" }, values: { width: 0.26, depth: 0.19, height: 0.05, string: "single", bow: false } },
    present: { label: { de: "Geschenk", en: "Present" }, values: { width: 0.24, depth: 0.24, height: 0.2, paper: "#8a2a2a", twine: "#c9a040", label: false } },
    "parcel-stack": { label: { de: "Paketstapel", en: "Parcel stack" }, values: { count: 3, width: 0.5, depth: 0.36, height: 0.22 } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 5000, drawCalls: 3 },
  build(p, seed) {
    const r = rng(seed), extra = rng(seed + 1);
    const e = 0.0025, s = 0.004;
    const papier = material("paint", p.paper);
    const schnur = material("paint", p.twine, 1, undefined, { plain: true });
    const zettel = material("paint", "#f2eee2", 1, undefined, { plain: true });
    const t = new Parts();
    let y = 0;
    for (let i = 0; i < p.count; i++) {
      const k = i === 0 ? 1 : 0.7 + 0.12 * r();
      const w = p.width * k ** i, d = p.depth * k ** i, h = p.height * (0.8 + 0.2 * r()) ** Math.min(1, i);
      let mat: Matrix4 | undefined;
      if (i > 0) {
        const tx = (r() * 2 - 1) * 0.04 * w, tz = (r() * 2 - 1) * 0.04 * d, winkel = (r() * 2 - 1) * 0.2;
        mat = new Matrix4().makeTranslation(tx, y, tz).multiply(new Matrix4().makeRotationY(winkel));
      }
      const setzen = (g: BufferGeometry) => { if (mat) g.applyMatrix4(mat); return g; };
      t.add(papier, setzen(rounded(w, h, d, Math.min(0.008, 0.08 * h), 0, h / 2, 0, 3)));
      if (p.string === "cross") {
        t.add(schnur, setzen(rounded(w + 2 * e, e, s, 0.001, 0, h + e / 2, 0, 1)));
        for (const sx of [-1, 1]) t.add(schnur, setzen(rounded(e, h + e, s, 0.001, sx * (w / 2 + e / 2), (h + e) / 2, 0, 1)));
      }
      if (p.string !== "none") {
        const ez = p.string === "cross" ? 0.99 * e : e;
        t.add(schnur, setzen(rounded(s, ez, d + 2 * e, 0.001, 0, h + e / 2, 0, 1)));
        for (const sz of [-1, 1]) t.add(schnur, setzen(rounded(s, h + e, e, 0.001, 0, (h + e) / 2, sz * (d / 2 + e / 2), 1)));
      }
      if (i === p.count - 1 && p.bow && p.string !== "none") {
        const L = Math.min(0.035, Math.max(0.012, 0.12 * Math.min(w, d))), tube = 0.0016, neigung = 0.45;
        t.add(schnur, setzen(new SphereGeometry(1.6 * s, 10, 8).scale(1, 0.7, 1).translate(0, h + e + 0.8 * s, 0)));
        for (const sx of [-1, 1]) {
          t.add(schnur, setzen(new TorusGeometry(L, tube, 6, 20).scale(1, 0.6, 1).rotateZ(sx * neigung).translate(sx * L * Math.cos(neigung), h + e + tube + 0.6 * L * Math.sin(neigung), 0)));
          t.add(schnur, setzen(rounded(s, 0.0015, 1.3 * L, 0.0006, 0, 0, 0.65 * L, 1).rotateY(sx * 0.5 + (sx < 0 ? Math.PI : 0)).translate(0, h + 0.00075, 0)));
        }
      }
      if (i === p.count - 1 && p.label) {
        const lw = Math.min(0.11, 0.32 * w), ld = Math.min(0.075, 0.3 * d);
        t.add(zettel, setzen(rounded(lw, 0.001, ld, 0.0004, 0, 0, 0, 1).rotateY((extra() * 2 - 1) * 0.12).translate(0.27 * w, h + 0.0005, 0.25 * d)));
      }
      y += h + (p.string !== "none" ? e : 0);
    }
    return t.group();
  },
});
