import { BoxGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const tatami = defineAsset({
  id: "tatami", category: "architecture",
  title: { de: "Tatami", en: "Tatami" },
  description: {
    de: "Ein Boden aus Tatami-Matten, jede doppelt so lang wie breit: Strohmatten mit gewebter Binsenoberfläche und dunklem Stoffrand an den Längsseiten, wie in japanischen Zimmern und Teehäusern, oder glatte Judomatten mit andersfarbigem Außenring. Parallel, versetzt oder im Flechtmuster verlegt, auf Wunsch in einem Holzrahmen und auf einem Podest. Für Dojos, Teehäuser und japanische Zimmer.",
    en: "A floor of tatami mats, each twice as long as it is wide: straw mats with a woven rush surface and a dark cloth border along the long sides, as in Japanese rooms and tea houses, or smooth judo mats with an outer ring in another colour. Laid parallel, staggered or in a basket pattern, if wanted in a wooden frame and on a raised platform. For dojos, tea houses and Japanese rooms.",
  },
  params: {
    kind: { type: "choice", label: { de: "Art", en: "Kind" }, options: ["straw", "judo"], labels: { straw: { de: "Stroh", en: "Straw" }, judo: { de: "Judo", en: "Judo" } }, default: "straw",
      describe: { de: "Strohmatten mit Binsenoberfläche und Stoffrand (Zimmer, Teehaus) oder glatte Schaumstoffmatten ohne Rand, deren äußerer Ring die Randfarbe trägt (Judo-Dojo, Wettkampffläche).", en: "Straw mats with a rush surface and cloth border (rooms, tea houses), or smooth foam mats without a border whose outer ring takes the border colour (judo dojo, competition area)." } },
    matLength: { type: "number", label: { de: "Mattenlänge", en: "Mat length" }, min: 1.6, max: 2, step: 0.01, default: 1.82, unit: "m",
      describe: { de: "Länge einer Matte, die Breite ist die Hälfte: 1,76 m in Tokio (Edoma), 1,82 m üblich, 1,91 m in Kyoto, 2 m bei Judomatten.", en: "Length of one mat, the width is half of it: 1.76 m in Tokyo (Edoma), 1.82 m usual, 1.91 m in Kyoto, 2 m for judo mats." } },
    across: { type: "integer", label: { de: "Matten quer", en: "Mats across" }, min: 1, max: 6, default: 2,
      describe: { de: "Wie viele Mattenlängen der Boden nach links und rechts misst: 2 für ein kleines Zimmer, 4 bis 6 für ein Dojo.", en: "How many mat lengths the floor spans from left to right: 2 for a small room, 4 to 6 for a dojo." } },
    rows: { type: "integer", label: { de: "Reihen", en: "Rows" }, min: 1, max: 10, default: 3,
      describe: { de: "Wie viele Mattenbreiten der Boden von vorn nach hinten misst: 3 ergibt mit 2 quer ein Sechs-Matten-Zimmer, 8 bis 10 ein Dojo.", en: "How many mat widths the floor spans from front to back: 3 rows with 2 across make a six-mat room, 8 to 10 a dojo." } },
    layout: { type: "choice", label: { de: "Verlegung", en: "Layout" }, options: ["parallel", "staggered", "basket"], labels: { parallel: { de: "Parallel", en: "Parallel" }, staggered: { de: "Versetzt", en: "Staggered" }, basket: { de: "Flechtmuster", en: "Basket" } }, default: "staggered",
      describe: { de: "Parallel: alle Matten in einem Raster. Versetzt: jede zweite Reihe um eine halbe Matte verschoben, mit halben Matten an den Enden, so dass nie vier Ecken zusammentreffen. Flechtmuster: je zwei Matten bilden ein Quadrat, quer und längs im Wechsel. Judomatten liegen meist parallel; versetzt springt ihr Außenring in jeder zweiten Reihe.", en: "Parallel: all mats in a grid. Staggered: every second row shifted by half a mat, with half mats at the ends, so four corners never meet. Basket: each pair of mats forms a square, turned crosswise and lengthwise in turn. Judo mats are usually laid parallel; staggered, their outer ring steps in every second row." } },
    thickness: { type: "number", label: { de: "Dicke", en: "Thickness" }, min: 0.03, max: 0.06, step: 0.005, default: 0.055, unit: "m",
      describe: { de: "Dicke der Matten: 0,055 m bei Strohmatten, 0,04 m bei Judomatten, 0,03 m bei dünnen Matten.", en: "Thickness of the mats: 0.055 m for straw mats, 0.04 m for judo mats, 0.03 m for thin mats." } },
    frame: { type: "boolean", label: { de: "Holzrahmen", en: "Wooden frame" }, default: false,
      describe: { de: "Ein 6 cm breiter Holzrahmen rund um den Boden, ein wenig höher als die Matten.", en: "A 6 cm wide wooden frame around the floor, a little higher than the mats." } },
    raise: { type: "number", label: { de: "Podest", en: "Platform" }, min: 0, max: 0.45, step: 0.01, default: 0, unit: "m",
      describe: { de: "Höhe eines Holzpodests unter den Matten: 0 liegt auf dem Boden, 0,3 bis 0,45 m eine erhöhte Sitzfläche in einem Laden oder Gasthaus.", en: "Height of a wooden platform under the mats: 0 lies on the floor, 0.3 to 0.45 m a raised seating area in a shop or inn." } },
    matColour: { type: "color", label: { de: "Mattenfarbe", en: "Mat colour" }, default: "#bdb27a",
      describe: { de: "Farbe der Matten: Binsen gealtert #bdb27a, frisch #a7b06a; Judo grün #3f7a4a, blau #2f5fa8.", en: "Colour of the mats: aged rush #bdb27a, fresh #a7b06a; judo green #3f7a4a, blue #2f5fa8." } },
    borderColour: { type: "color", label: { de: "Randfarbe", en: "Border colour" }, default: "#2b2a26",
      describe: { de: "Bei Stroh der Stoffrand: schwarz #2b2a26, dunkelblau #283450, braun #4a3426. Bei Judo der äußere Mattenring: rot #b8322e, gelb #d8b23a.", en: "For straw the cloth border: black #2b2a26, navy #283450, brown #4a3426. For judo the outer ring of mats: red #b8322e, yellow #d8b23a." } },
    wood: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#6b4a2e",
      describe: { de: "Farbe von Rahmen und Podest: dunkel #6b4a2e, hell #a07a50.", en: "Colour of the frame and the platform: dark #6b4a2e, light #a07a50." } },
  },
  presets: {
    "six-mat-room": { label: { de: "Sechs-Matten-Zimmer", en: "Six-mat room" }, values: { across: 2, rows: 3, layout: "staggered", frame: true } },
    "tea-room": { label: { de: "Teezimmer", en: "Tea room" }, values: { across: 2, rows: 4, layout: "basket", matColour: "#a7b06a", borderColour: "#283450", frame: true } },
    dojo: { label: { de: "Judo-Dojo", en: "Judo dojo" }, values: { kind: "judo", matLength: 2, across: 4, rows: 8, layout: "parallel", thickness: 0.04, matColour: "#3f7a4a", borderColour: "#b8322e" } },
    competition: { label: { de: "Wettkampffläche", en: "Competition area" }, values: { kind: "judo", matLength: 2, across: 5, rows: 10, layout: "parallel", thickness: 0.04, matColour: "#2f5fa8", borderColour: "#d8b23a" } },
    "raised-seat": { label: { de: "Erhöhte Sitzfläche", en: "Raised seating" }, values: { across: 1, rows: 4, layout: "parallel", frame: true, raise: 0.4, wood: "#a07a50" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    const L = p.matLength, u = L / 2, T = p.thickness, t = new Parts();
    const W = p.across * L, D = p.rows * u, y0 = p.raise;
    // A straw tatami weighs about 20 kg, a judo mat about 18 kg: rice straw or foam, not solid wood
    const judo = p.kind === "judo";
    const mat = judo ? material("paint", p.matColour, 1, 230) : material("wood", p.matColour, 1.5, 230, { grain: "part" });
    const edge = judo ? material("paint", p.borderColour, 1, 230) : material("paint", p.borderColour, 1, 230, { plain: true });
    // The platform is a hollow box of boards, so it carries a low effective density
    const wood = material("wood", p.wood, 1, 150, { grain: "part" });

    // Every mat as a rectangle on the floor: x0, z0 (left back corner), size along x and z
    const cells: [number, number, number, number][] = [];
    const x0 = -W / 2, z0 = -D / 2;
    for (let r = 0; r < p.rows; r++) {
      const z = z0 + r * u;
      if (p.layout === "staggered" && r % 2 === 1) {
        // Half mats at both ends, full mats between them, shifted by half a mat
        cells.push([x0, z, u, u]);
        for (let c = 0; c < p.across - 1; c++) cells.push([x0 + u + c * L, z, L, u]);
        cells.push([x0 + W - u, z, u, u]);
      } else if (p.layout === "basket" && r % 2 === 0 && r + 1 < p.rows) {
        // A square of two mats per mat length: lengthwise (along x) and crosswise (along z) in turn
        for (let c = 0; c < p.across; c++) {
          const x = x0 + c * L;
          if ((c + r / 2) % 2 === 0) cells.push([x, z, L, u], [x, z + u, L, u]);
          else cells.push([x, z, u, L], [x + u, z, u, L]);
        }
      } else if (p.layout === "basket" && r % 2 === 1) {
        // Covered by the square of the row before
      } else {
        for (let c = 0; c < p.across; c++) cells.push([x0 + c * L, z, L, u]);
      }
    }

    // Mats butt with a 3 mm seam; the cloth border wraps the long sides of straw mats, 1.5 mm proud of the rush
    const seam = 0.0015, hw = 0.03;
    for (const [cx, cz, lx, lz] of cells) {
      const mx = cx + lx / 2, mz = cz + lz / 2, w = lx - 2 * seam, d = lz - 2 * seam;
      // A square half mat has its border along x, like the full mats around it in its row
      const alongX = lx >= lz;
      const outer = cx < x0 + 1e-6 || cz < z0 + 1e-6 || cx + lx > x0 + W - 1e-6 || cz + lz > z0 + D - 1e-6;
      if (judo) {
        t.add(outer ? edge : mat, rounded(w, T, d, Math.min(0.008, T * 0.25), mx, y0 + T / 2, mz, 1));
        continue;
      }
      // The rushes run across the mat, along its short side
      const bw = alongX ? w : w - 2 * hw, bd = alongX ? d - 2 * hw : d;
      t.add(mat, grained(rounded(bw, T, bd, Math.min(0.01, T * 0.2), mx, y0 + T / 2, mz, 1), alongX ? "z" : "x"));
      for (const s of [-1, 1]) {
        if (alongX) t.add(edge, new BoxGeometry(w, T + 0.0015, hw).translate(mx, y0 + (T + 0.0015) / 2, mz + s * (d / 2 - hw / 2)));
        else t.add(edge, new BoxGeometry(hw, T + 0.0015, d).translate(mx + s * (w / 2 - hw / 2), y0 + (T + 0.0015) / 2, mz));
      }
    }

    // A wooden frame around the mats, 5 mm higher than their top
    const fw = p.frame ? 0.06 : 0, fh = T + 0.005;
    if (p.frame) {
      for (const s of [-1, 1]) {
        t.add(wood, grained(new BoxGeometry(W + 2 * fw, fh, fw).translate(0, y0 + fh / 2, s * (D / 2 + fw / 2)), "x"));
        t.add(wood, grained(new BoxGeometry(fw, fh, D).translate(s * (W / 2 + fw / 2), y0 + fh / 2, 0), "z"));
      }
    }
    // A platform of boards under the floor and the frame, with a front skirt 2 cm proud
    if (p.raise > 0) {
      t.add(wood, grained(new BoxGeometry(W + 2 * fw, p.raise, D + 2 * fw).translate(0, p.raise / 2, 0), "x"));
      t.add(wood, grained(new BoxGeometry(W + 2 * fw + 0.04, Math.min(0.06, p.raise), 0.02).translate(0, p.raise - Math.min(0.06, p.raise) / 2, D / 2 + fw + 0.01), "x"));
    }
    return t.group();
  },
});
