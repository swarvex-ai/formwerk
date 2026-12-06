import { BoxGeometry, ExtrudeGeometry, Path, Shape, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";

export const dogKennel = defineAsset({
  id: "dog-kennel", category: "props",
  title: { de: "Hundehütte", en: "Dog kennel" },
  description: {
    de: "Eine Hundehütte aus waagrechten Brettern mit Satteldach aus Schindeln, Brettern oder Dachpappe, einem runden, eckigen oder gewölbten Eingang mit Rahmen und Eckleisten, auf Kufen oder direkt auf dem Boden.",
    en: "A dog kennel of horizontal boards with a gable roof of shingles, boards or roofing felt, a round, square or arched doorway with a frame and corner boards, on skids or straight on the ground.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 1.4, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Breite der Hütte von Seitenwand zu Seitenwand: 0,6 m für einen Dackel, 0,8 m für einen mittleren Hund, 1,2 m für einen Schäferhund.", en: "Width from side wall to side wall: 0.6 m for a dachshund, 0.8 m for a medium dog, 1.2 m for a shepherd." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.6, max: 1.6, step: 0.01, default: 0.95, unit: "m",
      describe: { de: "Tiefe von der Eingangswand bis zur Rückwand: etwas länger als der liegende Hund, 0,95 m für einen mittleren Hund.", en: "Depth from the doorway wall to the back wall: a little longer than the dog lying down, 0.95 m for a medium dog." } },
    height: { type: "number", label: { de: "Wandhöhe", en: "Wall height" }, min: 0.4, max: 1.1, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Höhe der Seitenwände bis zur Traufe, ohne Kufen und Dach: 0,45 m für kleine Hunde, 0,62 m für mittlere, 0,9 m für große.", en: "Height of the side walls up to the eaves, without skids and roof: 0.45 m for small dogs, 0.62 m for medium ones, 0.9 m for large ones." } },
    pitch: { type: "number", label: { de: "Dachneigung", en: "Roof pitch" }, min: 15, max: 50, step: 1, default: 35, unit: "°",
      describe: { de: "Neigung der beiden Dachflächen: 20° flach, 35° üblich, 50° steil wie ein Häuschen im Gebirge.", en: "Slope of the two roof faces: 20° flat, 35° usual, 50° steep like a mountain cottage." } },
    doorWidth: { type: "number", label: { de: "Eingangsbreite", en: "Doorway width" }, min: 0.2, max: 0.6, step: 0.01, default: 0.34, unit: "m",
      describe: { de: "Lichte Breite des Eingangs: etwas breiter als die Schultern des Hundes, 0,34 m bei einer 0,8 m breiten Hütte. Er bleibt immer schmaler als die Wand.", en: "Clear width of the doorway: a little wider than the dog's shoulders, 0.34 m in a 0.8 m wide kennel. It always stays narrower than the wall." } },
    doorHeight: { type: "number", label: { de: "Eingangshöhe", en: "Doorway height" }, min: 0.25, max: 0.9, step: 0.01, default: 0.46, unit: "m",
      describe: { de: "Lichte Höhe des Eingangs über der Schwelle: etwa die Schulterhöhe des Hundes, 0,46 m für einen mittleren Hund. Er bleibt unter der Traufe; ein runder Eingang ist so hoch wie breit.", en: "Clear height of the doorway above the sill: about the dog's shoulder height, 0.46 m for a medium dog. It stays below the eaves; a round doorway is as high as it is wide." } },
    door: { type: "choice", label: { de: "Eingang", en: "Doorway" }, options: ["arch", "square", "round"], labels: { arch: { de: "Rundbogen", en: "arched" }, square: { de: "eckig", en: "square" }, round: { de: "rund", en: "round" } }, default: "arch",
      describe: { de: "Form des Eingangs: oben rund gewölbt, eckig oder ein rundes Loch.", en: "Shape of the doorway: arched at the top, square or a round hole." } },
    roof: { type: "choice", label: { de: "Dach", en: "Roof" }, options: ["shingles", "boards", "felt"], labels: { shingles: { de: "Schindeln", en: "shingles" }, boards: { de: "Bretter", en: "boards" }, felt: { de: "Dachpappe", en: "roofing felt" } }, default: "shingles",
      describe: { de: "Deckung des Dachs: versetzte Holzschindeln, überlappende Bretter oder glatte Dachpappe mit Leisten.", en: "Roof covering: staggered wooden shingles, lapped boards or smooth roofing felt with battens." } },
    skids: { type: "number", label: { de: "Kufenhöhe", en: "Skid height" }, min: 0, max: 0.15, step: 0.01, default: 0.06, unit: "m",
      describe: { de: "Höhe der zwei Kanthölzer, die den Boden trocken halten: 0 stellt die Hütte direkt auf den Boden, 0,06 m üblich.", en: "Height of the two timbers that keep the floor dry: 0 sets the kennel straight on the ground, 0.06 m usual." } },
    colour: { type: "color", label: { de: "Wandfarbe", en: "Wall colour" }, default: "#9c3b2c",
      describe: { de: "Farbe der Wandbretter: Schwedenrot #9c3b2c, Naturholz #b08458, Grün #4e6b45.", en: "Colour of the wall boards: Falu red #9c3b2c, natural wood #b08458, green #4e6b45." } },
    roofColour: { type: "color", label: { de: "Dachfarbe", en: "Roof colour" }, default: "#4a4038",
      describe: { de: "Farbe der Dachdeckung: dunkle Schindeln #4a4038, Zedernholz #8a5a3a, schwarze Pappe #2c2c2e.", en: "Colour of the roof covering: dark shingles #4a4038, cedar #8a5a3a, black felt #2c2c2e." } },
    trim: { type: "color", label: { de: "Leistenfarbe", en: "Trim colour" }, default: "#e8e2d4",
      describe: { de: "Farbe von Eckleisten, Eingangsrahmen, First und Kufen: Weiß #e8e2d4 zu roten Wänden, dunkles Holz #5a4030 zu Naturholz.", en: "Colour of the corner boards, doorway frame, ridge and skids: white #e8e2d4 with red walls, dark wood #5a4030 with natural wood." } },
  },
  presets: {
    classic: { label: { de: "Klassische Hundehütte", en: "Classic kennel" }, values: { door: "arch", roof: "shingles" } },
    garden: { label: { de: "Naturholz mit Dachpappe", en: "Natural wood with felt" }, values: { colour: "#b08458", roofColour: "#2c2c2e", trim: "#5a4030", roof: "felt", door: "square", pitch: 25 } },
    "big-dog": { label: { de: "Für große Hunde", en: "For a large dog" }, values: { width: 1.2, depth: 1.4, height: 0.9, doorWidth: 0.46, doorHeight: 0.7, roof: "boards", roofColour: "#8a5a3a", colour: "#4e6b45", skids: 0.1 } },
    puppy: { label: { de: "Welpenhütte", en: "Puppy house" }, values: { width: 0.55, depth: 0.65, height: 0.42, pitch: 45, door: "round", doorWidth: 0.24, skids: 0.03 } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 4 },
  build(p) {
    const wand = material("wood", p.colour, 1, undefined, { grain: "level" });
    const dach = p.roof === "felt" ? material("paint", p.roofColour) : material("wood", p.roofColour, 1, undefined, { grain: "level" });
    const leiste = material("wood", p.trim);
    const dunkel = material("paint", "#1c1814");
    const t = new Parts();
    const W = p.width, D = p.depth, H = p.height, y0 = p.skids, wt = 0.02, a = p.pitch * Math.PI / 180, tp = Math.tan(a);
    const box = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z);
    // Kufen unter den Seitenwänden
    if (y0 > 0) for (const s of [-1, 1]) t.add(leiste, box(0.06, y0, D, s * (W / 2 - 0.04), y0 / 2, 0));
    // Boden und dunkles Inneres, das durch den Eingang und die Fugen zu sehen ist
    const ft = 0.025;
    t.add(wand, box(W - 2 * wt, ft, D - 2 * wt, 0, y0 + ft / 2, 0));
    t.add(dunkel, box(W - 2 * wt - 0.002, H - ft, D - 2 * wt - 0.002, 0, y0 + ft + (H - ft) / 2, 0));
    // Seitenwände aus waagrechten Brettern mit schmalen Fugen
    const n = Math.max(3, Math.round(H / 0.1)), bh = H / n, fuge = 0.004;
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) t.add(wand, box(wt, bh - fuge, D, s * (W / 2 - wt / 2), y0 + i * bh + (bh - fuge) / 2 + (i === 0 ? 0 : fuge / 2), 0));
    // Giebelwände zwischen den Seitenwänden, vorn mit dem Eingang
    const fw = 0.035, thr = 0.05, ra = W / 2 - wt;
    const dw = Math.min(p.doorWidth, 2 * (ra - fw - 0.03));
    const dh = p.door === "round" ? Math.min(dw, H - thr - fw - 0.03) : Math.min(Math.max(p.doorHeight, dw / 2 + 0.05), H - thr - fw - 0.03);
    const r1 = p.door === "round" ? dh / 2 : dw / 2, hs = dh - r1;
    const giebel = () => {
      const g = new Shape();
      g.moveTo(-ra, 0); g.lineTo(ra, 0); g.lineTo(ra, H + wt * tp); g.lineTo(0, H + (W / 2) * tp); g.lineTo(-ra, H + wt * tp); g.closePath();
      return g;
    };
    const hinten = giebel(), vorn = giebel(), loch = new Path();
    if (p.door === "round") loch.absarc(0, thr + r1, r1, 0, Math.PI * 2, false);
    else if (p.door === "arch") { loch.moveTo(-r1, thr); loch.lineTo(r1, thr); loch.lineTo(r1, thr + hs); loch.absarc(0, thr + hs, r1, 0, Math.PI, false); loch.lineTo(-r1, thr); }
    else { loch.moveTo(-r1, thr); loch.lineTo(r1, thr); loch.lineTo(r1, thr + dh); loch.lineTo(-r1, thr + dh); loch.lineTo(-r1, thr); }
    vorn.holes.push(loch);
    const ex = (s: Shape, d: number): BufferGeometry => new ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 20 });
    t.add(wand, ex(vorn, wt).translate(0, y0, D / 2 - wt));
    t.add(wand, ex(hinten, wt).translate(0, y0, -D / 2));
    // Rahmen um den Eingang, außen auf der Giebelwand
    const r2 = r1 + fw, rahmen = new Shape();
    if (p.door === "round") { rahmen.absarc(0, thr + r1, r2, 0, Math.PI * 2, false); const innen = new Path(); innen.absarc(0, thr + r1, r1, 0, Math.PI * 2, true); rahmen.holes.push(innen); }
    else if (p.door === "arch") { rahmen.moveTo(-r2, thr); rahmen.lineTo(-r1, thr); rahmen.lineTo(-r1, thr + hs); rahmen.absarc(0, thr + hs, r1, Math.PI, 0, true); rahmen.lineTo(r1, thr); rahmen.lineTo(r2, thr); rahmen.lineTo(r2, thr + hs); rahmen.absarc(0, thr + hs, r2, 0, Math.PI, false); rahmen.closePath(); }
    else { rahmen.moveTo(-r2, thr); rahmen.lineTo(-r1, thr); rahmen.lineTo(-r1, thr + dh); rahmen.lineTo(r1, thr + dh); rahmen.lineTo(r1, thr); rahmen.lineTo(r2, thr); rahmen.lineTo(r2, thr + dh + fw); rahmen.lineTo(-r2, thr + dh + fw); rahmen.closePath(); }
    t.add(leiste, ex(rahmen, 0.015).translate(0, y0, D / 2));
    // Eckleisten
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.add(leiste, box(0.035, H, 0.035, sx * W / 2, y0 + H / 2, sz * D / 2));
    // Dach: zwei Flächen auf der Linie y = y0 + H + (W/2 − |x|)·tan a, gebaut längs der Neigung ab dem First
    const o = 0.08, rt = 0.02, Lp = (W / 2 + o) / Math.cos(a), Z = D + 2 * o, ry = y0 + H + (W / 2) * tp;
    const flaeche = (g: BufferGeometry, s: number) => g.rotateZ(-s * a).translate(0, ry, 0);
    const lokal = (u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, s: number, kipp = 0) => {
      const g = new BoxGeometry(u1 - u0, v1 - v0, z1 - z0).translate((u1 - u0) / 2, (v1 - v0) / 2, 0);
      if (kipp) g.rotateZ(kipp);
      g.translate(u0, v0, (z0 + z1) / 2);
      if (s < 0) { const pos = g.getAttribute("position"); for (let i = 0; i < pos.count; i++) pos.setX(i, -pos.getX(i)); g.index && g.index.array.reverse(); g.computeVertexNormals(); }
      return flaeche(g, s);
    };
    for (const s of [-1, 1]) {
      t.add(dach, lokal(0, Lp, 0, rt, -Z / 2, Z / 2, s));
      if (p.roof === "felt") {
        for (const f of [-0.5, -1 / 6, 1 / 6, 0.5]) { const zc = f * (Z - 0.03); t.add(leiste, lokal(0, Lp, rt, rt + 0.012, zc - 0.015, zc + 0.015, s)); }
      } else {
        const schindel = p.roof === "shingles", rows = Math.max(3, Math.round(Lp / (schindel ? 0.075 : 0.1))), e = Lp / rows, sl = e * 1.5, th = 0.008;
        const tw = 0.12, nt = Math.max(2, Math.round(Z / tw)), tz = Z / nt;
        for (let k = 0; k < rows; k++) {
          const u1 = Lp - k * e, u0 = Math.max(0, u1 - sl), kipp = Math.atan(th / (u1 - u0));
          if (!schindel) { t.add(dach, lokal(u0, u1, rt, rt + th, -Z / 2, Z / 2, s, kipp)); continue; }
          const off = k % 2 ? tz / 2 : 0;
          for (let j = -1; j < nt; j++) {
            const z0 = Math.max(-Z / 2, -Z / 2 + j * tz + off + 0.003), z1 = Math.min(Z / 2, -Z / 2 + (j + 1) * tz + off - 0.003);
            if (z1 - z0 > 0.01) t.add(dach, lokal(u0, u1, rt, rt + th, z0, z1, s, kipp));
          }
        }
      }
      // Firstbrett
      t.add(leiste, lokal(-0.004, 0.07, rt + 0.012, rt + 0.03, -Z / 2 - 0.01, Z / 2 + 0.01, s));
    }
    return t.group();
  },
});
