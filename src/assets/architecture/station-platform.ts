import { BoxGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const stationPlatform = defineAsset({
  id: "station-platform", category: "architecture",
  title: { de: "Bahnsteig", en: "Station platform" },
  description: {
    de: "Ein Stück Bahnsteig entlang x: eine Stirnmauer aus Ziegeln, Quadern oder Beton zur Gleisseite (+z), darauf Kantensteine, die über die Mauer vorstehen, eine gemalte Warnlinie und ein Belag aus Platten, Asphalt oder Holzbohlen. Stücke gleicher Höhe schließen an den Enden aneinander an.",
    en: "A piece of station platform along x: a face wall of brick, ashlar or concrete towards the track (+z), coping stones on top that overhang the wall, a painted warning line and a surface of slabs, asphalt or timber boards. Pieces of the same height join at their ends.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 3, max: 20, step: 0.1, default: 6, unit: "m",
      describe: { de: "Länge des Stücks entlang x: 6 m für ein Spielfeld wie beim Gleis, 12 bis 20 m für einen langen Bahnsteig.", en: "Length of the piece along x: 6 m for a game tile like the rail track, 12 to 20 m for a long platform." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 1.5, max: 6, step: 0.05, default: 3, unit: "m",
      describe: { de: "Tiefe von der Rückseite bis zur Vorderkante der Kantensteine: 1,5 m an einem Haltepunkt, 3 m üblich, 6 m an einem großen Bahnhof.", en: "Depth from the back to the front edge of the coping: 1.5 m at a small halt, 3 m usual, 6 m at a large station." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 1.4, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Höhe der Oberfläche über dem Boden. Die Schienen des Gleises mit Schotterbett liegen 0,56 m hoch: 1,1 m ergibt 0,55 m über der Schiene, 1,32 m die hohen 0,76 m; 0,3 m für einen Haltepunkt einer Feldbahn.", en: "Height of the surface above the floor. The rails of the rail track with ballast sit 0.56 m high: 1.1 m gives 0.55 m above the rail, 1.32 m the high 0.76 m; 0.3 m for a halt on a field railway." } },
    overhang: { type: "number", label: { de: "Überstand", en: "Overhang" }, min: 0.05, max: 0.4, step: 0.01, default: 0.25, unit: "m",
      describe: { de: "Wie weit die Kantensteine über die Stirnmauer zum Gleis hin vorstehen: 0,05 m kaum, 0,25 m üblich, 0,4 m mit tiefem Schatten darunter.", en: "How far the coping stones overhang the face wall towards the track: 0.05 m barely, 0.25 m usual, 0.4 m with a deep shadow below." } },
    wall: { type: "choice", label: { de: "Mauer", en: "Wall" }, options: ["brick", "ashlar", "concrete"], default: "brick",
      labels: { brick: { de: "Ziegel", en: "Brick" }, ashlar: { de: "Quader", en: "Ashlar" }, concrete: { de: "Beton", en: "Concrete" } },
      describe: { de: "Die Stirnmauer: Ziegel im Läuferverband, große behauene Quader oder glatter Beton mit Fugen alle 2 m; Rückseite und Enden sind in der Fugenfarbe verputzt.", en: "The face wall: bricks in stretcher bond, large dressed ashlar blocks or smooth concrete with joints every 2 m; the back and ends are rendered in the joint colour." } },
    surface: { type: "choice", label: { de: "Belag", en: "Surface" }, options: ["slabs", "asphalt", "boards"], default: "slabs",
      labels: { slabs: { de: "Platten", en: "Slabs" }, asphalt: { de: "Asphalt", en: "Asphalt" }, boards: { de: "Holzbohlen", en: "Timber boards" } },
      describe: { de: "Der Belag hinter den Kantensteinen: quadratische Gehwegplatten mit Fugen, dunkler Asphalt in einem Stück oder Holzbohlen quer zur Länge wie an einem Haltepunkt.", en: "The surface behind the coping: square paving slabs with joints, dark asphalt in one piece, or timber boards across the length as at a small halt." } },
    line: { type: "boolean", default: true, label: { de: "Warnlinie", en: "Warning line" },
      describe: { de: "Eine gemalte Linie 0,1 m breit, 0,8 m hinter der Vorderkante, hinter der man auf den Zug wartet.", en: "A painted line 0.1 m wide, 0.8 m behind the front edge, behind which people wait for the train." } },
    wallColour: { type: "color", label: { de: "Mauerfarbe", en: "Wall colour" }, default: "#8a4632",
      describe: { de: "Farbe der Stirnmauer: Ziegelrot, Sandstein #b09a78, Beton #9a968e.", en: "Colour of the face wall: brick red, sandstone #b09a78, concrete #9a968e." } },
    surfaceColour: { type: "color", label: { de: "Belagfarbe", en: "Surface colour" }, default: "#8e8a82",
      describe: { de: "Farbe des Belags: Grau für Platten, fast Schwarz #3a3a3c für Asphalt, Braun #7a6048 für Holzbohlen.", en: "Colour of the surface: grey for slabs, nearly black #3a3a3c for asphalt, brown #7a6048 for timber boards." } },
    lineColour: { type: "color", label: { de: "Linienfarbe", en: "Line colour" }, default: "#e8e4d8",
      describe: { de: "Farbe der Warnlinie: Weiß in Deutschland, Gelb #e0b828 in Großbritannien und vielen anderen Ländern.", en: "Colour of the warning line: white in Germany, yellow #e0b828 in Britain and many other countries." } },
  },
  presets: {
    "brick-platform": { label: { de: "Ziegelbahnsteig", en: "Brick platform" }, values: { wall: "brick", surface: "slabs" } },
    "country-halt": { label: { de: "Haltepunkt auf dem Land", en: "Country halt" }, values: { depth: 2, height: 0.7, overhang: 0.12, wall: "ashlar", surface: "boards", line: false, wallColour: "#b09a78", surfaceColour: "#7a6048" } },
    "modern-platform": { label: { de: "Moderner Bahnsteig", en: "Modern platform" }, values: { length: 12, depth: 4, height: 1.32, wall: "concrete", surface: "asphalt", wallColour: "#9a968e", surfaceColour: "#3a3a3c", lineColour: "#e0b828" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 40000, drawCalls: 5 },
  build(p) {
    const mauer = material("stone", p.wallColour, 2);
    const putz = material("stone", "#a49c8e", 2);
    const kante = material("stone", "#b8b2a6", 2);
    const belag = p.surface === "boards" ? material("wood", p.surfaceColour, 1, undefined, { grain: "part" }) : material("stone", p.surfaceColour, p.surface === "asphalt" ? 4 : 2);
    const farbe = material("paint", p.lineColour, 1, undefined, { plain: true });
    const t = new Parts();
    const L = p.length, D = p.depth, h = p.height, ov = p.overhang;
    // The coping: 0.12 m thick, 0.6 m deep, its front edge at +D/2; the face wall's front ov behind it
    const kd = 0.12, kt = 0.6, zf = D / 2 - ov, zk = D / 2 - kt;
    // The core in the joint colour: back, ends and joints; its front 2 cm behind the wall face, under the coping
    t.add(putz, new BoxGeometry(L, h - kd, zf - 0.02 + D / 2).translate(0, (h - kd) / 2, (zf - 0.02 - D / 2) / 2));
    // Under the surface layer behind the coping
    const bs = p.surface === "boards" ? 0.05 : 0.06;
    t.add(putz, new BoxGeometry(L, kd - bs, zk + D / 2).translate(0, h - kd + (kd - bs) / 2, (zk - D / 2) / 2));

    // The face wall: courses from the floor to the coping, each block 3 cm deep with 1 cm in the core
    const H = h - kd;
    if (p.wall === "concrete") {
      const n = Math.max(1, Math.round(L / 2)), w = L / n;
      for (let i = 0; i < n; i++) t.add(mauer, new BoxGeometry(w - 0.012, H, 0.03).translate(-L / 2 + (i + 0.5) * w, H / 2, zf - 0.015));
    } else {
      const brick = p.wall === "brick";
      const bl = brick ? 0.24 : 0.6, bh0 = brick ? 0.075 : 0.3, fuge = brick ? 0.01 : 0.015;
      const reihen = Math.max(1, Math.round(H / bh0)), bh = H / reihen;
      const n = Math.max(1, Math.round(L / bl)), w = L / n;
      for (let r = 0; r < reihen; r++) {
        const y = (r + 0.5) * bh, versatz = r % 2 === 1;
        // Stretcher bond: every other course starts with a half block, so the joints alternate and the ends stay flush
        const stuecke: [number, number][] = [];
        if (versatz) {
          stuecke.push([-L / 2, -L / 2 + w / 2]);
          for (let i = 0; i < n - 1; i++) stuecke.push([-L / 2 + w / 2 + i * w, -L / 2 + w / 2 + (i + 1) * w]);
          stuecke.push([L / 2 - w / 2, L / 2]);
        } else for (let i = 0; i < n; i++) stuecke.push([-L / 2 + i * w, -L / 2 + (i + 1) * w]);
        for (const [a, b] of stuecke) {
          const x0 = a + (a > -L / 2 ? fuge / 2 : 0), x1 = b - (b < L / 2 ? fuge / 2 : 0);
          const yb = bh - fuge;
          t.add(mauer, brick
            ? new BoxGeometry(x1 - x0, yb, 0.03).translate((x0 + x1) / 2, y, zf - 0.015)
            : rounded(x1 - x0, yb, 0.03, 0.008, (x0 + x1) / 2, y, zf - 0.015, 1));
        }
      }
    }

    // Coping stones 1 m long with 1 cm joints, overhanging the wall
    const nk = Math.max(1, Math.round(L / 1)), wk = L / nk;
    for (let i = 0; i < nk; i++) {
      const x0 = -L / 2 + i * wk + (i ? 0.005 : 0), x1 = -L / 2 + (i + 1) * wk - (i < nk - 1 ? 0.005 : 0);
      t.add(kante, rounded(x1 - x0, kd, kt, 0.012, (x0 + x1) / 2, h - kd / 2, D / 2 - kt / 2, 1));
    }

    // The surface behind the coping, from the back to the coping
    const tiefe = zk + D / 2, mz = (zk - D / 2) / 2;
    if (p.surface === "asphalt") t.add(belag, new BoxGeometry(L, bs, tiefe).translate(0, h - bs / 2, mz));
    else if (p.surface === "slabs") {
      // Slabs about 0.5 m square with 6 mm joints; the outer ones flush with the ends and the back
      const nx = Math.max(1, Math.round(L / 0.5)), nz = Math.max(1, Math.round(tiefe / 0.5)), sx = L / nx, sz = tiefe / nz, j = 0.006;
      for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
        const x0 = -L / 2 + i * sx + (i ? j / 2 : 0), x1 = -L / 2 + (i + 1) * sx - (i < nx - 1 ? j / 2 : 0);
        const z0 = -D / 2 + k * sz + (k ? j / 2 : 0), z1 = -D / 2 + (k + 1) * sz - j / 2;
        t.add(belag, new BoxGeometry(x1 - x0, bs, z1 - z0).translate((x0 + x1) / 2, h - bs / 2, (z0 + z1) / 2));
      }
    } else {
      // Timber boards 0.2 m wide across the length (along z), 1 cm gaps
      const n = Math.max(1, Math.round(L / 0.2)), w = L / n;
      for (let i = 0; i < n; i++) {
        const x0 = -L / 2 + i * w + (i ? 0.005 : 0), x1 = -L / 2 + (i + 1) * w - (i < n - 1 ? 0.005 : 0);
        t.add(belag, grained(rounded(x1 - x0, bs, tiefe - 0.005, 0.006, (x0 + x1) / 2, h - bs / 2, mz - 0.0025, 1), "z"));
      }
    }

    // The warning line: 0.1 m wide, 0.8 m behind the front edge, 3 mm proud of the surface
    if (p.line) {
      const zl = D / 2 - 0.8;
      t.add(farbe, new BoxGeometry(L, 0.003, 0.1).translate(0, h + 0.0015, zl));
    }
    return t.group();
  },
});
