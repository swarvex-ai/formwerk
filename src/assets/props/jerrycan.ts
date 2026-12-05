import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

type P = [number, number];

export const jerrycan = defineAsset({
  id: "jerrycan", category: "props",
  title: { de: "Kanister", en: "Jerrycan" },
  description: {
    de: "Ein flacher Kanister für Benzin, Diesel oder Wasser: aus Stahl mit Schweißnaht und eingeprägtem Kreuz oder aus Kunststoff, mit einem bis drei Griffen oben und einem schrägen Stutzen mit Schraubdeckel oder Ausgießrohr; für Werkstätten, Tankstellen, Lager und Geländewagen.",
    en: "A flat can for petrol, diesel or water: steel with a welded seam and a pressed cross, or plastic, with one to three handles on top and a slanted neck with a screw cap or a pouring spout; for garages, filling stations, camps and off-road vehicles.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 0.55, step: 0.01, default: 0.47, unit: "m",
      describe: { de: "Höhe des Körpers ohne Griffe: 0,3 m ein 5-Liter-Kanister, 0,47 m der übliche 20-Liter-Kanister, 0,55 m groß.", en: "Height of the body without the handles: 0.3 m a 5-litre can, 0.47 m the usual 20-litre can, 0.55 m large." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.22, max: 0.4, step: 0.005, default: 0.345, unit: "m",
      describe: { de: "Breite der flachen Seite entlang x: 0,22 m klein, 0,345 m üblich, 0,4 m breit. Auf einem schmalen Kanister haben weniger Griffe Platz.", en: "Width of the flat side along x: 0.22 m small, 0.345 m usual, 0.4 m wide. Fewer handles fit on a narrow can." } },
    thickness: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.1, max: 0.2, step: 0.005, default: 0.165, unit: "m",
      describe: { de: "Dicke von vorn nach hinten: 0,1 m sehr flach, 0,165 m üblich, 0,2 m bauchig.", en: "Thickness from front to back: 0.1 m very flat, 0.165 m usual, 0.2 m bulky." } },
    handles: { type: "integer", label: { de: "Griffe", en: "Handles" }, min: 1, max: 3, default: 3,
      describe: { de: "Griffe nebeneinander auf einer Stange oben: 1 ein Griff, 3 wie beim Armeekanister (zwei Kanister in einer Hand oder einer für zwei Leute).", en: "Handles side by side on one bar on top: 1 a single grip, 3 as on the army can (two cans in one hand or one can for two people)." } },
    make: { type: "choice", label: { de: "Bauart", en: "Make" }, options: ["steel", "plastic"],
      labels: { steel: { de: "Stahl", en: "Steel" }, plastic: { de: "Kunststoff", en: "Plastic" } }, default: "steel",
      describe: { de: "Stahl: scharfe Kanten, eine Schweißnaht rundum und ein eingeprägtes Kreuz auf beiden Seiten; Kunststoff: weich gerundet mit einem glatten Feld für das Etikett.", en: "Steel: sharp edges, a welded seam all round and a pressed cross on both sides; plastic: softly rounded with a smooth panel for the label." } },
    spout: { type: "choice", label: { de: "Stutzen", en: "Spout" }, options: ["cap", "nozzle"],
      labels: { cap: { de: "Schraubdeckel", en: "Screw cap" }, nozzle: { de: "Ausgießrohr", en: "Pouring spout" } }, default: "cap",
      describe: { de: "Schraubdeckel: der schräge Stutzen ist zu; Ausgießrohr: ein langes Rohr schräg nach außen, zum Einfüllen in einen Tank.", en: "Screw cap: the slanted neck is closed; pouring spout: a long tube slanting outwards, for filling a tank." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#4b5320",
      describe: { de: "Farbe des Kanisters: Olivgrün #4b5320 für die Armee, Rot #b8231c für Benzin, Gelb #d9a520 für Diesel, Blau #2a5da8 für Wasser.", en: "Colour of the can: olive #4b5320 for the army, red #b8231c for petrol, yellow #d9a520 for diesel, blue #2a5da8 for water." } },
    capColour: { type: "color", label: { de: "Deckelfarbe", en: "Cap colour" }, default: "#2a2a2a",
      describe: { de: "Farbe von Deckel und Ausgießrohr: Schwarz #2a2a2a, Gelb #e0b020, Weiß #dcdcdc.", en: "Colour of the cap and the pouring spout: black #2a2a2a, yellow #e0b020, white #dcdcdc." } },
  },
  presets: {
    army: { label: { de: "Armeekanister", en: "Army can" }, values: { make: "steel", handles: 3, spout: "cap" } },
    petrol: { label: { de: "Benzinkanister", en: "Petrol can" }, values: { height: 0.38, width: 0.3, thickness: 0.15, handles: 1, make: "plastic", spout: "nozzle", colour: "#b8231c", capColour: "#2a2a2a" } },
    water: { label: { de: "Wasserkanister", en: "Water can" }, values: { handles: 2, make: "plastic", colour: "#2a5da8", capColour: "#dcdcdc" } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 6000, drawCalls: 2 },
  build(p) {
    const t = new Parts(), H = p.height, W = p.width, T = p.thickness, steel = p.make === "steel";
    // Full of fuel: about 20 kg for the usual size
    const koerper = material(steel ? "metal" : "plastic", p.colour, 1, 700), deckel = material("plastic", p.capColour);
    const r = steel ? 0.012 : 0.035;
    t.add(koerper, rounded(W, H, T, r, 0, H / 2, 0, steel ? 2 : 4));

    if (steel) {
      // The welded seam: a slab at z = 0 that stands 4 mm proud at both sides and on top, flush with the bottom
      const n = 0.004;
      t.add(koerper, rounded(W + 2 * n, H + n, 0.008, r + n, 0, (H + n) / 2, 0));
      // The pressed cross on both flat sides: two bars from corner to corner, half sunk into the face
      const m = Math.min(0.045, W * 0.14), a = W - 2 * m, b = H - 2 * m, w = 0.03, l = Math.hypot(a, b) - w;
      for (const s of [-1, 1]) for (const k of [-1, 1])
        t.add(koerper, rounded(l, w, 0.008, 0.003).rotateZ(k * Math.atan2(b, a)).translate(0, H / 2, s * T / 2));
    } else {
      // A smooth label panel, 2 mm proud, on both flat sides
      for (const s of [-1, 1]) t.add(koerper, rounded(W - 0.09, H * 0.5, 0.006, 0.012, 0, H * 0.45, s * (T / 2 - 0.001)));
    }

    // The neck at the top left, slanting outwards by 18°: a turned stub that starts inside the body
    const xs = -W / 2 + 0.05, kipp = (18 * Math.PI) / 180, rn = 0.021;
    const hals = (g: ReturnType<typeof turned>) => g.rotateZ(kipp).translate(xs, H - 0.006, 0);
    t.add(koerper, hals(turned([[0, -0.012], [rn + 0.006, -0.012], [rn + 0.006, 0.004], [rn, 0.008], [rn, 0.034], [0, 0.034]], 20)));
    if (p.spout === "cap") {
      // The screw cap with a rim at its foot
      t.add(deckel, hals(turned([[0, 0.02], [rn + 0.007, 0.02], [rn + 0.007, 0.026], [rn + 0.005, 0.028], [rn + 0.005, 0.05], [rn + 0.002, 0.054], [0, 0.054]], 20)));
    } else {
      // A collar on the neck and a tapering tube that leaves it at 54° from upright, outwards
      t.add(deckel, hals(turned([[0, 0.02], [rn + 0.007, 0.02], [rn + 0.007, 0.046], [0, 0.046]], 20)));
      const lang = 0.2, rohr: P[] = [[0, 0], [0.015, 0], [0.015, lang * 0.2], [0.01, lang * 0.45], [0.009, lang], [0, lang]];
      const tip = (36 * Math.PI) / 180, ox = xs - Math.sin(kipp) * 0.04, oy = H - 0.006 + Math.cos(kipp) * 0.04;
      t.add(deckel, turned(rohr, 14).rotateZ(kipp + tip).translate(ox, oy, 0));
    }

    // The handles: one bar along x on struts, with as many grips between them as fit (each at least 5 cm)
    const x0 = xs + 0.045, x1 = W / 2 - 0.025, sw = 0.014, hh = steel ? 0.05 : 0.055, bh = 0.018;
    let n = p.handles;
    while (n > 1 && (x1 - x0 - (n + 1) * sw) / n < 0.05) n--;
    const greif = Math.min(0.095, (x1 - x0 - (n + 1) * sw) / n), span = n * greif + (n + 1) * sw, xa = (x0 + x1) / 2 - span / 2;
    const rh = steel ? 0.004 : 0.008;
    t.add(koerper, rounded(span, bh, 0.026, rh, xa + span / 2, H + hh - bh / 2, 0));
    for (let k = 0; k <= n; k++) t.add(koerper, rounded(sw, hh, 0.03, rh, xa + sw / 2 + k * (greif + sw), H + hh / 2 - 0.004, 0));
    return t.group();
  },
});
