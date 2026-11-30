import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, roundBoards, turned } from "../shapes";

export const throwingWheel = defineAsset({
  id: "throwing-wheel", category: "props",
  title: { de: "Töpferscheibe", en: "Throwing wheel" },
  description: { de: "Eine Fußtöpferscheibe: ein Holzgestell mit Kufen, Tischbrett und Sitzbrett, darin eine senkrechte Eisenwelle mit dem Scheibenkopf oben in einer runden Spritzschale und der schweren Schwungscheibe unten, die mit dem Fuß angetreten wird; Welle, Kopf, Schwungscheibe und der Ton darauf drehen sich als bewegliches Teil „head“.",
    en: "A potter's kick wheel: a wooden frame with floor runners, a table board and a seat board, holding an upright iron shaft with the wheel head at the top inside a round splash pan and the heavy flywheel low down that the potter kicks; shaft, head, flywheel and the clay on it turn as the movable part \"head\"." },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.45, max: 0.7, step: 0.01, default: 0.58, unit: "m",
      describe: { de: "Höhe der Scheibenkopf-Oberseite über dem Boden: 0,48 m eine niedrige Scheibe für Kinder, 0,58 m üblich, 0,68 m für große Leute.", en: "Height of the top of the wheel head above the floor: 0.48 m a low wheel for children, 0.58 m usual, 0.68 m for tall people." } },
    head: { type: "number", label: { de: "Kopfdurchmesser", en: "Head diameter" }, min: 0.25, max: 0.4, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Durchmesser des Scheibenkopfs, auf dem der Ton liegt: 0,25 m für kleine Gefäße, 0,3 m üblich, 0,38 m für große Schalen und Teller.", en: "Diameter of the wheel head the clay sits on: 0.25 m for small pots, 0.3 m usual, 0.38 m for large bowls and plates." } },
    flywheel: { type: "number", label: { de: "Schwungscheibe", en: "Flywheel" }, min: 0.55, max: 0.9, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Durchmesser der Schwungscheibe unten, die man mit dem Fuß antritt; das Gestell wächst mit: 0,6 m eine leichte Scheibe, 0,75 m üblich, 0,9 m eine schwere Werkstattscheibe.", en: "Diameter of the flywheel low down that the potter kicks; the frame grows with it: 0.6 m a light wheel, 0.75 m usual, 0.9 m a heavy workshop wheel." } },
    weight: { type: "choice", label: { de: "Schwungmasse", en: "Flywheel kind" }, options: ["wood", "iron"], labels: { wood: { de: "Holz", en: "Wood" }, iron: { de: "Gusseisen", en: "Cast iron" } }, default: "wood",
      describe: { de: "Holz: eine dicke runde Scheibe aus verleimten Brettern; Gusseisen: ein flaches Rad mit schwerem Kranz außen und Nabe in der Mitte.", en: "Wood: a thick round disc of glued boards; cast iron: a flat wheel with a heavy rim and a hub in the middle." } },
    seat: { type: "boolean", label: { de: "Sitzbrett", en: "Seat" }, default: true,
      describe: { de: "Ein Sitzbrett hinten auf den hohen hinteren Pfosten, 4 cm über dem Scheibenkopf; aus für eine Scheibe, an der man auf einem Hocker sitzt.", en: "A seat board at the back on the tall back posts, 4 cm above the wheel head; off for a wheel used from a stool." } },
    clay: { type: "choice", label: { de: "Ton", en: "Clay" }, options: ["none", "lump", "pot", "bowl"], labels: { none: { de: "Keiner", en: "None" }, lump: { de: "Klumpen", en: "Lump" }, pot: { de: "Topf", en: "Pot" }, bowl: { de: "Schale", en: "Bowl" } }, default: "pot",
      describe: { de: "Was auf dem Scheibenkopf steht: nichts, ein zentrierter Tonklumpen, ein hochgezogener Topf (20 cm) oder eine weite Schale.", en: "What sits on the wheel head: nothing, a centred lump of clay, a pulled-up pot (20 cm) or a wide bowl." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a5a3a",
      describe: { de: "Farbe des Holzes von Gestell, Spritzschale und hölzerner Schwungscheibe: Eiche #7a5a3a, mit Ton verschmiert #8f8274.", en: "Colour of the wood of frame, splash pan and wooden flywheel: oak #7a5a3a, smeared with clay #8f8274." } },
    clayColour: { type: "color", label: { de: "Tonfarbe", en: "Clay colour" }, default: "#9c6b4e",
      describe: { de: "Farbe des nassen Tons: roter Ton #9c6b4e, Steinzeug grau #8a8580, Porzellan #d8d2c6.", en: "Colour of the wet clay: red clay #9c6b4e, grey stoneware #8a8580, porcelain #d8d2c6." } },
  },
  presets: {
    "kick-wheel": { label: { de: "Fußtöpferscheibe", en: "Kick wheel" }, values: { clay: "pot" } },
    "iron-flywheel": { label: { de: "Eiserne Schwungscheibe", en: "Iron flywheel" }, values: { weight: "iron", flywheel: 0.65, clay: "lump", clayColour: "#8a8580" } },
    "bowl-maker": { label: { de: "Schalendreher", en: "Bowl thrower" }, values: { head: 0.38, flywheel: 0.85, clay: "bowl" } },
  },
  rig: { head: { label: { de: "Scheibe", en: "Wheel" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.wood, 1, undefined, { grain: "part" }), eisen = material("iron", "#4a4642", 3, undefined, { rust: 0.15 });
    const ton = material("stone", p.clayColour, 3, 1800, { plain: true });
    const t = new Parts(), h = p.height, Rh = p.head / 2, Rf = p.flywheel / 2;
    // Splash pan around the head: floor top 9 cm below the head top, wall 2 cm above it
    const Rp = Rh + 0.09, yp = h - 0.09, yt = yp - 0.02;
    // Frame: posts 7 cm square at x = ±hw, front at zF, back at -zB (the seat side), the seat clear of the pan
    const b = 0.07, hw = Rf + 0.08, zF = Rf + 0.08, zB = Math.max(zF, Rp + 0.2), kufe = 0.07;
    // Runners along z under the posts and a floor beam across x under the shaft
    for (const s of [-1, 1]) t.add(holz, grained(rounded(0.08, kufe, zF + zB + 0.16, 0.006, s * hw, kufe / 2, (zF - zB) / 2), "z"));
    t.add(holz, grained(rounded(2 * hw - 0.08, kufe - 0.01, 0.12, 0.006, 0, (kufe - 0.01) / 2, 0), "x"));
    // Posts: front ones up to the table, back ones up to the seat
    const ys = h + 0.04, top = p.seat ? ys - 0.03 : yt;
    for (const s of [-1, 1]) {
      t.add(holz, grained(rounded(b, yt - kufe, b, 0.006, s * hw, (kufe + yt) / 2, zF), "y"));
      t.add(holz, grained(rounded(b, top - kufe, b, 0.006, s * hw, (kufe + top) / 2, -zB), "y"));
      // Side rail under the table, from the front post to the back post
      t.add(holz, grained(rounded(0.05, 0.08, zF + zB + b, 0.006, s * hw, yt - 0.04, (zF - zB) / 2), "z"));
    }
    // Front stretcher across x above the flywheel's kick height, table board across x under the pan
    t.add(holz, grained(rounded(2 * hw, 0.06, 0.04, 0.006, 0, 0.3, zF), "x"));
    t.add(holz, grained(rounded(2 * hw - b, 0.03, 0.24, 0.006, 0, yt - 0.015, 0), "x"));
    // Splash pan: a turned wooden bowl with a 1.5 cm wall and floor
    t.add(holz, grained(turned([[0.045, 0], [Rp - 0.01, 0], [Rp, 0.01], [Rp, 0.11], [Rp - 0.015, 0.11], [Rp - 0.015, 0.02], [0.045, 0.02]], 40, 0, yt), "y"));
    if (p.seat) t.add(holz, grained(rounded(2 * hw + 0.1, 0.03, 0.3, 0.01, 0, ys - 0.015, -zB - 0.04), "x"));
    // Shaft, head, flywheel and clay turn about the y axis
    const dreh = t.moving("head", 0, 0, 0), yb = kufe + 0.03, tf = p.weight === "wood" ? 0.07 : 0.06;
    dreh.add(eisen, turned([[0.001, kufe - 0.01], [0.03, kufe - 0.01], [0.03, kufe + 0.02], [0.018, kufe + 0.03], [0.018, h - 0.07], [0.001, h - 0.07]], 16));
    dreh.add(eisen, turned([[0.001, h - 0.075], [0.04, h - 0.075], [0.04, h - 0.03], [Rh - 0.01, h - 0.03], [Rh, h - 0.02], [Rh, h - 0.005], [Rh - 0.005, h], [0.001, h]], 40));
    if (p.weight === "wood") {
      dreh.add(holz, grained(roundBoards(Rf, 5, 0.003, tf, 16).translate(0, yb + tf, 0), "z"));
      dreh.add(eisen, turned([[0.03, yb + tf], [0.06, yb + tf], [0.06, yb + tf + 0.03], [0.03, yb + tf + 0.03]], 16));
    } else {
      // Cast iron: heavy rim 6 cm high, a thin web, a hub around the shaft
      dreh.add(eisen, turned([[0.03, yb], [Rf - 0.06, yb + 0.02], [Rf - 0.06, yb], [Rf - 0.005, yb], [Rf, yb + 0.005], [Rf, yb + tf - 0.005], [Rf - 0.005, yb + tf],
        [Rf - 0.06, yb + tf], [Rf - 0.06, yb + 0.035], [0.07, yb + 0.035], [0.06, yb + tf + 0.02], [0.03, yb + tf + 0.02]], 40));
    }
    // Clay on the head
    const c = h, w = 0.012;
    if (p.clay === "lump") dreh.add(ton, turned([[0.001, c], [0.075, c], [0.078, c + 0.04], [0.065, c + 0.09], [0.035, c + 0.12], [0.001, c + 0.125]], 32));
    else if (p.clay === "pot") dreh.add(ton, turned([[0.001, c], [0.07, c], [0.072, c + 0.03], [0.066, c + 0.12], [0.068, c + 0.19], [0.071, c + 0.2], [0.071 - w, c + 0.2],
      [0.068 - w, c + 0.19], [0.066 - w, c + 0.12], [0.07 - w, c + 0.03], [0.05, c + 0.018], [0.001, c + 0.016]], 32));
    else if (p.clay === "bowl") {
      const rr = Math.min(0.14, Rh - 0.01);
      dreh.add(ton, turned([[0.001, c], [0.05, c], [0.065, c + 0.012], [rr * 0.8, c + 0.045], [rr, c + 0.085], [rr - w, c + 0.085], [rr * 0.8 - w, c + 0.047],
        [0.06, c + 0.025], [0.001, c + 0.022]], 40));
    }
    return t.group();
  },
});
