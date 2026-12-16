import { CylinderGeometry, SphereGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const glassblowerBench = defineAsset({
  id: "glassblower-bench", category: "furniture",
  title: { de: "Glasmacherbank", en: "Glassblower's bench" },
  description: {
    de: "Die Bank, an der der Glasmacher sitzt: ein Sitzbrett zwischen zwei langen, waagrechten Armen mit Stahlschienen, auf denen er die Glasmacherpfeife rollt, während er das heiße Glas formt. Wahlweise mit einer Pfeife und einem glühenden Glasposten darauf, einem Werkzeugkasten mit Auftreibeisen und Brett am rechten Arm und einem Marbel, einem Tisch mit polierter Stahlplatte, auf dem das Glas gerollt wird.",
    en: "The bench a glassblower sits at: a seat board between two long level arms with steel rails, on which the blowpipe is rolled while the hot glass is shaped. Optionally with a blowpipe and a glowing gather on it, a tool tray with jacks and a paddle on the right arm, and a marver, a table with a polished steel plate on which the glass is rolled.",
  },
  params: {
    length: { type: "number", label: { de: "Armlänge", en: "Arm length" }, min: 1, max: 1.6, step: 0.05, default: 1.3, unit: "m",
      describe: { de: "Länge der Arme von hinten nach vorn: 1 m eine kurze Bank, 1,3 m üblich, 1,6 m für lange Pfeifen.", en: "Length of the arms from back to front: 1 m a short bench, 1.3 m usual, 1.6 m for long pipes." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.5, max: 0.8, step: 0.02, default: 0.62, unit: "m",
      describe: { de: "Abstand der beiden Arme: 0,5 m eng, 0,62 m üblich, 0,8 m breit für große Stücke.", en: "Distance between the two arms: 0.5 m narrow, 0.62 m usual, 0.8 m wide for large pieces." } },
    height: { type: "number", label: { de: "Sitzhöhe", en: "Seat height" }, min: 0.5, max: 0.75, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Höhe des Sitzbretts; die Arme liegen 0,2 m darüber: 0,5 m niedrig, 0,6 m üblich, 0,72 m hoch, fast im Stehen.", en: "Height of the seat board; the arms lie 0.2 m above it: 0.5 m low, 0.6 m usual, 0.72 m high, almost standing." } },
    pipe: { type: "boolean", label: { de: "Pfeife", en: "Blowpipe" }, default: true,
      describe: { de: "Eine Glasmacherpfeife quer über den Armen mit einem glühenden Glasposten am rechten Ende.", en: "A blowpipe lying across the arms with a glowing gather of glass at its right end." } },
    tray: { type: "boolean", label: { de: "Werkzeugkasten", en: "Tool tray" }, default: true,
      describe: { de: "Ein flacher Kasten außen am rechten Arm neben dem Sitz, darin ein Auftreibeisen und ein Brett aus Holz.", en: "A flat tray outside the right arm beside the seat, holding a pair of jacks and a wooden paddle." } },
    marver: { type: "boolean", label: { de: "Marbel", en: "Marver" }, default: true,
      describe: { de: "Ein Tisch mit polierter Stahlplatte links neben der Bank, auf dem der Glasposten gerollt wird.", en: "A table with a polished steel plate to the left of the bench, on which the gather is rolled." } },
    marverLength: { type: "number", label: { de: "Marbellänge", en: "Marver length" }, min: 0.4, max: 1, step: 0.05, default: 0.6, unit: "m",
      describe: { de: "Länge der Stahlplatte des Marbels von hinten nach vorn: 0,4 m klein, 0,6 m üblich, 1 m für große Stücke.", en: "Length of the marver's steel plate from back to front: 0.4 m small, 0.6 m usual, 1 m for large pieces." } },
    colour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#7a5a3c",
      describe: { de: "Farbe des Holzes: Eiche #7a5a3c, Buche #b08a5e, dunkel angekohlt #4a3626.", en: "Colour of the wood: oak #7a5a3c, beech #b08a5e, charred dark #4a3626." } },
  },
  presets: {
    "studio-bench": { label: { de: "Studiobank", en: "Studio bench" }, values: { length: 1.15, width: 0.56, marverLength: 0.5 } },
    "bare-bench": { label: { de: "Leere Bank", en: "Bare bench" }, values: { pipe: false, tray: false, marver: false } },
    glassworks: { label: { de: "Glashütte", en: "Glassworks" }, values: { length: 1.6, width: 0.76, height: 0.64, marverLength: 1, colour: "#4a3626" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const holz = material("wood", p.colour, 1, undefined, { grain: "part" });
    const stahl = material("metal", "#3a3b3d");
    const blank = material("metal", "#c4c8cc");
    const glut = material("glow", "#d9541c");
    const t = new Parts();
    const L = p.length, W = p.width, H = p.height, Ha = H + 0.2, z0 = -L / 2;
    // The marver stands to the left, the gather hangs out to the right: shift everything so the whole sits centred in x
    const mw = 0.4, mx = -(W / 2 + 0.4 + mw / 2), xr = p.pipe ? W / 2 + 0.53 : p.tray ? W / 2 + 0.25 : W / 2 + 0.04;
    const ox = -((p.marver ? mx - mw / 2 : -W / 2 - (p.pipe ? 0.3 : 0.04)) + xr) / 2;
    const brett = (w: number, h: number, d: number, x: number, y: number, z: number, axis: "x" | "y" | "z") => t.add(holz, grained(rounded(w, h, d, 0.004, x + ox, y, z, 1), axis));

    // 1. Two side frames: a back and a front leg under each arm, a seat rail and a low stretcher between them
    const lz0 = z0 + 0.06, lz1 = L / 2 - 0.08, lh = Ha - 0.068;
    for (const s of [-1, 1]) {
      const x = s * W / 2;
      for (const z of [lz0, lz1]) brett(0.06, lh, 0.06, x, lh / 2, z, "y");
      brett(0.05, 0.06, lz1 - lz0, x, H - 0.07, (lz0 + lz1) / 2, "z");
      brett(0.04, 0.05, lz1 - lz0, x, 0.12, (lz0 + lz1) / 2, "z");
      // The arm: a wooden beam the full length, a bright steel rail on top where the pipe rolls
      brett(0.07, 0.06, L, x, Ha - 0.038, 0, "z");
      t.add(blank, rounded(0.05, 0.008, L, 0.002, x + ox, Ha - 0.004, 0, 1));
    }
    // Cross stretchers low at the back and a footrest at the front
    brett(W - 0.06, 0.05, 0.04, 0, 0.12, lz0, "x");
    brett(W - 0.06, 0.05, 0.05, 0, 0.2, lz1, "x");

    // 2. The seat board across the side rails, near the back
    const zs = z0 + 0.23;
    brett(W + 0.06, 0.04, 0.4, 0, H - 0.02, zs, "x");

    // 3. The blowpipe across both arms in front of the seat, the glowing gather at its right end, a wooden sleeve at the left
    if (p.pipe) {
      const zp = z0 + 0.66, rp = 0.011, yp = Ha + rp, x0 = -W / 2 - 0.3, x1 = W / 2 + 0.47;
      t.add(stahl, new CylinderGeometry(rp, rp, x1 - x0, 10).rotateZ(Math.PI / 2).translate((x0 + x1) / 2 + ox, yp, zp));
      t.add(holz, grained(new CylinderGeometry(0.018, 0.018, 0.22, 10).rotateZ(Math.PI / 2).translate(x0 + 0.1 + ox, yp, zp), "x"));
      t.add(glut, new SphereGeometry(0.055, 14, 10).scale(1.25, 1, 1).translate(x1 + 0.03 + ox, yp, zp));
    }

    // 4. The tool tray outside the right arm beside the seat: a bottom, a rim, jacks and a paddle lying in it
    if (p.tray) {
      const tx = W / 2 + 0.035 + 0.09, tz = zs + 0.02, tl = 0.42, yb = Ha - 0.07;
      brett(0.18, 0.012, tl, tx, yb, tz, "z");
      for (const s of [-1, 1]) {
        brett(0.012, 0.04, tl, tx + s * 0.084, yb + 0.014, tz, "z");
        brett(0.156, 0.04, 0.012, tx, yb + 0.014, tz + s * (tl / 2 - 0.006), "x");
      }
      // Jacks: two steel blades from a spring bow at the back, opening toward the front
      for (const s of [-1, 1]) t.box(stahl, 0.008, 0.008, 0.3, tx - 0.03 + s * 0.018 + ox, yb + 0.01, tz, s * 0.06);
      t.box(stahl, 0.05, 0.012, 0.02, tx - 0.03 + ox, yb + 0.012, tz - 0.16);
      // The paddle: a flat board on a round handle
      brett(0.07, 0.012, 0.16, tx + 0.045, yb + 0.012, tz + 0.08, "z");
      t.add(holz, grained(new CylinderGeometry(0.01, 0.01, 0.2, 8).rotateX(Math.PI / 2).translate(tx + 0.045 + ox, yb + 0.016, tz - 0.1), "z"));
    }

    // 5. The marver to the left: a thick polished steel plate on a stand of square tube
    if (p.marver) {
      const ml = p.marverLength, my = 0.86, mz = 0.05, tube = 0.04, lx = mw / 2 - 0.04, lzz = ml / 2 - 0.05;
      t.add(blank, rounded(mw, 0.03, ml, 0.004, mx + ox, my - 0.015, mz, 1));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) t.box(stahl, tube, my - 0.03 - 0.04, tube, mx + sx * lx + ox, (my - 0.07) / 2, mz + sz * lzz);
      for (const s of [-1, 1]) {
        t.box(stahl, 2 * lx + tube, tube, tube, mx + ox, my - 0.05, mz + s * lzz);
        t.box(stahl, tube, tube, 2 * lzz - tube, mx + s * lx + ox, my - 0.05, mz);
        t.box(stahl, tube, tube, 2 * lzz - tube, mx + s * lx + ox, 0.15, mz);
      }
    }
    return t.group();
  },
});
