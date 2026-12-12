import { CylinderGeometry, Quaternion, TorusGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const giraffeFeeder = defineAsset({
  id: "giraffe-feeder", category: "props",
  title: { de: "Giraffen-Futterkorb", en: "Giraffe feeder" },
  description: {
    de: "Ein hoher Futterkorb für Giraffen in Zoos, Tierparks und Safariparks: ein Pfosten auf einem Betonsockel trägt oben einen Korb aus Stahlstäben voller Heu, aus dem die Tiere mit der Zunge fressen. Der Korb ist trichterförmig oder gerade, auf Wunsch mit einem kleinen Kegeldach gegen Regen.",
    en: "A tall hay feeder for giraffes in zoos, wildlife parks and safari parks: a post on a concrete footing carries a basket of steel bars full of hay at its top, which the animals pull out with their tongues. The basket is a funnel or a straight drum, with an optional small cone roof against the rain.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 2.5, max: 5, step: 0.01, default: 4, unit: "m",
      describe: { de: "Höhe des Korbrands über dem Boden: 2,5 m für Jungtiere oder Okapis, 4 m üblich für Giraffen, 5 m für große Bullen.", en: "Height of the basket rim above the ground: 2.5 m for young animals or okapis, 4 m usual for giraffes, 5 m for big bulls." } },
    diameter: { type: "number", label: { de: "Korbdurchmesser", en: "Basket diameter" }, min: 0.6, max: 1.4, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Durchmesser des Korbs am oberen Rand: 0,6 m ein kleiner Korb, 0,9 m üblich, 1,4 m ein großer Korb für eine ganze Herde.", en: "Diameter of the basket at its top rim: 0.6 m a small basket, 0.9 m usual, 1.4 m a big basket for a whole herd." } },
    shape: { type: "choice", label: { de: "Korbform", en: "Basket shape" }, options: ["funnel", "drum"], default: "funnel",
      labels: { funnel: { de: "Trichter", en: "Funnel" }, drum: { de: "Trommel", en: "Drum" } },
      describe: { de: "Trichter: der Korb wird nach unten schmaler, das Heu rutscht nach. Trommel: gerade Wände, unten so breit wie oben.", en: "Funnel: the basket narrows towards the bottom, so the hay slides down. Drum: straight sides, as wide at the bottom as at the top." } },
    bars: { type: "integer", label: { de: "Stäbe", en: "Bars" }, min: 10, max: 28, default: 18,
      describe: { de: "Zahl der Stahlstäbe rund um den Korb: 10 weite Lücken, 18 üblich, 28 eng gestellt, damit nur wenig Heu herausfällt.", en: "Number of steel bars around the basket: 10 wide gaps, 18 usual, 28 close together so little hay falls out." } },
    hay: { type: "number", label: { de: "Heu", en: "Hay" }, min: 0, max: 1, step: 0.05, default: 0.8,
      describe: { de: "Wie voll der Korb mit Heu ist: 0 leer, 0,8 frisch aufgefüllt, 1 gehäuft über den Rand.", en: "How full of hay the basket is: 0 empty, 0.8 freshly filled, 1 heaped over the rim." } },
    post: { type: "choice", label: { de: "Pfosten", en: "Post" }, options: ["timber", "steel"], default: "timber",
      labels: { timber: { de: "Holzbalken", en: "Timber" }, steel: { de: "Stahlrohr", en: "Steel pipe" } },
      describe: { de: "Holzbalken: ein kräftiger Vierkantpfosten. Stahlrohr: ein schlankes Rohr in der Farbe des Korbs.", en: "Timber: a stout square post. Steel pipe: a slim pipe in the colour of the basket." } },
    roof: { type: "boolean", label: { de: "Dach", en: "Roof" }, default: true,
      describe: { de: "Ein kleines Kegeldach über dem Korb, damit das Heu trocken bleibt.", en: "A small cone roof above the basket that keeps the hay dry." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a5a3a",
      describe: { de: "Farbe des Holzpfostens: #7a5a3a verwittert braun, #a07a4e hell, #5a4030 dunkel.", en: "Colour of the timber post: #7a5a3a weathered brown, #a07a4e light, #5a4030 dark." } },
    steel: { type: "color", label: { de: "Stahlfarbe", en: "Steel colour" }, default: "#3c4a3e",
      describe: { de: "Farbe von Korb und Stahlrohr: #3c4a3e dunkelgrün gestrichen, #9aa0a6 verzinkt, #2a2a2a schwarz.", en: "Colour of the basket and the steel pipe: #3c4a3e painted dark green, #9aa0a6 galvanised, #2a2a2a black." } },
    roofColour: { type: "color", label: { de: "Dachfarbe", en: "Roof colour" }, default: "#8a3a2a",
      describe: { de: "Farbe des Kegeldachs: #8a3a2a rotbraun, #3c4a3e dunkelgrün, #c8b078 wie ein Strohdach.", en: "Colour of the cone roof: #8a3a2a red-brown, #3c4a3e dark green, #c8b078 like a thatched roof." } },
  },
  presets: {
    savannah: { label: { de: "Savanne", en: "Savannah" }, values: { shape: "funnel", post: "timber", roof: true, roofColour: "#c8b078" } },
    "steel-drum": { label: { de: "Stahltrommel", en: "Steel drum" }, values: { shape: "drum", post: "steel", roof: false, bars: 24, steel: "#9aa0a6", hay: 0.6 } },
    "young-giraffes": { label: { de: "Für Jungtiere", en: "Young giraffes" }, values: { height: 2.8, diameter: 0.7, bars: 14, roofColour: "#3c4a3e" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 10000, drawCalls: 5 },
  build(p, seed) {
    const r = rng(seed);
    // Five draw calls: timber post, steel, hay, roof, concrete footing (a steel pipe saves the timber)
    const holz = material("wood", p.wood, 1, undefined, { grain: "part" });
    const stahl = material("metal", p.steel);
    // Hay is drawn solid: loose hay weighs about 80 kg per m³
    const heu = material("leaf", "#c8a85a", 1, 80, { plain: true });
    const dach = material("paint", p.roofColour), beton = material("stone", "#a4a29a", 1, undefined, { moss: 0.1 });
    const t = new Parts();
    const H = p.height, R = p.diameter / 2, tief = Math.max(0.35, 0.55 * R + 0.1), yb = H - tief;
    const rb = p.shape === "funnel" ? R * 0.45 : R, rad = (y: number) => rb + ((R - rb) * (y - yb)) / tief;
    const timber = p.post === "timber", ps = timber ? 0.09 : 0.05;
    // Footing: a concrete block, the post standing in it
    t.box(beton, 0.56, 0.14, 0.56, 0, 0.07, 0);
    // The post runs through the middle of the basket up to the roof or a cap above the rim
    const top = p.roof ? H + 0.3 + 0.08 : H + 0.12;
    if (timber) t.add(holz, grained(new CylinderGeometry(ps * Math.SQRT2, ps * Math.SQRT2, top - 0.1, 4, 1).rotateY(Math.PI / 4).translate(0, 0.1 + (top - 0.1) / 2, 0), "y"));
    else {
      t.post(stahl, ps, top - 0.1, 0, 0.1, 0, 16);
      t.add(stahl, turned([[ps + 0.02, 0], [ps + 0.02, 0.012], [ps, 0.03], [ps, 0.04]], 16, 0, 0.14, 0));
    }
    // The basket: a collar on the post, spokes out to the bottom ring, sloped bars to the top rim, a ring halfway
    const w = 0.012;
    t.add(stahl, new CylinderGeometry(ps * 1.45 + 0.02, ps * 1.45 + 0.02, 0.12, timber ? 4 : 16).rotateY(timber ? Math.PI / 4 : 0).translate(0, yb - 0.02, 0));
    const stab = (a: Vector3, b: Vector3, rr: number, seg = 6) => {
      const d = b.clone().sub(a);
      return new CylinderGeometry(rr, rr, d.length(), seg).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()))
        .translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    };
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      t.add(stahl, stab(new Vector3(0, yb, 0), new Vector3(Math.cos(a) * rb, yb, Math.sin(a) * rb), w * 1.3));
    }
    for (let k = 0; k < p.bars; k++) {
      const a = ((k + 0.5) / p.bars) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      t.add(stahl, stab(new Vector3(c * rb, yb, s * rb), new Vector3(c * R, H, s * R), w));
    }
    for (const [y, dick] of [[yb, w * 1.6], [yb + tief / 2, w * 1.2], [H, w * 1.8]] as const)
      t.add(stahl, new TorusGeometry(rad(y), dick, 6, Math.max(24, p.bars * 2)).rotateX(Math.PI / 2).translate(0, y, 0));
    // A plate of mesh under the hay, just above the bottom ring
    t.add(stahl, turned([[0.001, 0], [rb, 0], [rb, 0.008], [0.001, 0.008]], 24, 0, yb - 0.004, 0));
    // Hay: a solid fill just inside the bars, heaped in the middle, with tufts poking out between the bars
    if (p.hay > 0.02) {
      const fy = yb + 0.004 + (tief - 0.004) * Math.min(1, p.hay / 0.85), berg = R * 0.35 * p.hay;
      const prof: [number, number][] = [[0.001, yb + 0.006]];
      for (let j = 0; j <= 6; j++) { const y = yb + 0.006 + ((fy - yb - 0.006) * j) / 6; prof.push([rad(y) - w * 1.5, y]); }
      for (let j = 1; j <= 5; j++) { const u = j / 5; prof.push([(rad(fy) - w * 1.5) * Math.cos((u * Math.PI) / 2) + 0.001, fy + berg * Math.sin((u * Math.PI) / 2)]); }
      t.add(heu, turned(prof, 24));
      // Tufts: bundles of straws in the gaps between the bars, hanging out and down; more of them the fuller the basket
      const n = Math.round(p.bars * (0.4 + p.hay)), lo = yb + 0.05, hi = Math.max(lo + 0.01, fy - 0.03);
      for (let k = 0; k < n; k++) {
        const a = ((Math.floor(r() * p.bars) + 1) / p.bars) * Math.PI * 2, y = lo + (hi - lo) * r(), c = Math.cos(a), s = Math.sin(a);
        const fuss = new Vector3(c * (rad(y) - 0.05), y, s * (rad(y) - 0.05));
        for (let q = 0; q < 5; q++) {
          const quer = (r() - 0.5) * 0.7, len = 0.12 + 0.14 * r();
          const d = new Vector3(c - s * quer, -0.3 - 0.9 * r(), s + c * quer).normalize();
          t.add(heu, stab(fuss.clone().add(new Vector3(-s, 0, c).multiplyScalar((r() - 0.5) * 0.03)), fuss.clone().addScaledVector(d, len), 0.004, 3));
        }
      }
      // Loose straws lying on the heap in every direction
      const X0 = rad(fy) - w * 1.5, hoehe = (x: number) => fy + berg * Math.sqrt(Math.max(0, 1 - (x / X0) ** 2)) + 0.003;
      for (let k = 0; k < Math.round(60 * R * p.hay); k++) {
        const d = X0 * 0.85 * Math.sqrt(r()), a = r() * Math.PI * 2, b = r() * Math.PI * 2, len = 0.12 + 0.14 * r();
        const m = new Vector3(Math.cos(a) * d, 0, Math.sin(a) * d), u = new Vector3(Math.cos(b), 0, Math.sin(b)).multiplyScalar(len / 2);
        const e = [m.clone().sub(u), m.clone().add(u)].map((v) => { const l = Math.hypot(v.x, v.z); if (l > X0 * 0.95) v.multiplyScalar((X0 * 0.95) / l); return v.setY(hoehe(Math.hypot(v.x, v.z))); });
        t.add(heu, stab(e[0], e[1], 0.004, 3));
      }
    }
    // Roof: a shallow cone on the post top, its rim past the basket, closed underneath
    if (p.roof) {
      const Rr = R * 1.2, hr = Rr * 0.45, y0 = H + 0.3;
      t.add(dach, turned([[0.001, 0], [Rr, 0], [Rr, 0.025], [0.03, hr], [0.001, hr]], 24, 0, y0, 0));
      t.add(stahl, turned([[0.025, 0], [0.04, 0.04], [0.001, 0.1]], 8, 0, y0 + hr - 0.01, 0));
    } else if (timber) t.box(stahl, ps * 2 + 0.02, 0.02, ps * 2 + 0.02, 0, top + 0.01, 0);
    else t.add(stahl, turned([[ps + 0.008, 0], [ps + 0.008, 0.02], [0.001, 0.035]], 16, 0, top, 0));
    return t.group();
  },
});
