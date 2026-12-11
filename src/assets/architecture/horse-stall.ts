import { BufferGeometry, CylinderGeometry, ExtrudeGeometry, Shape, Vector2, Vector3 } from "three";
import { rng } from "../../core/rng";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded } from "../shapes";

export const horseStall = defineAsset({
  id: "horse-stall", category: "architecture",
  title: { de: "Pferdebox", en: "Horse stall" },
  description: {
    de: "Eine Pferdebox für den Stall: unten waagrechte Bretter, darüber senkrechte Gitterstäbe bis zum Balken, kantige Holzpfosten. Vorn links eine Tür, die nach außen aufschwingt (bewegliches Teil „door“), als halbe Tür, über die das Pferd hinausschaut, oder mit Gitter bis oben. Innen an der Front eine Heuraufe, leer oder mit Heu, und auf Wunsch Trennwände zu beiden Seiten.",
    en: "A horse stall for the stable: horizontal boards below, upright bars above them up to the beam, square wooden posts. At the front left a door that swings outwards (movable part \"door\"), as a half door the horse looks out over or barred to the top. Inside the front a hay rack, empty or full of hay, and optionally partitions on both sides.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 2.4, max: 4, step: 0.05, default: 3.2, unit: "m",
      describe: { de: "Breite der Boxenfront: 2,6 m für ein Pony, 3,2 m für ein Reitpferd, 4 m für ein Kaltblut oder eine Abfohlbox.", en: "Width of the stall front: 2.6 m for a pony, 3.2 m for a riding horse, 4 m for a draught horse or a foaling box." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 2.4, max: 3.6, step: 0.05, default: 3.2, unit: "m",
      describe: { de: "Wie weit die Trennwände nach hinten reichen: 2,6 m für ein Pony, 3,2 m üblich, 3,6 m für ein großes Pferd.", en: "How far back the partitions reach: 2.6 m for a pony, 3.2 m usual, 3.6 m for a large horse." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 2, max: 2.6, step: 0.05, default: 2.2, unit: "m",
      describe: { de: "Höhe bis zur Oberkante des Balkens: 2 m für Ponys, 2,2 m üblich, 2,6 m hoch und luftig.", en: "Height to the top of the beam: 2 m for ponies, 2.2 m usual, 2.6 m tall and airy." } },
    wall: { type: "number", label: { de: "Bretterhöhe", en: "Board height" }, min: 1, max: 1.5, step: 0.05, default: 1.25, unit: "m",
      describe: { de: "Bis wohin die Bretter reichen, darüber beginnt das Gitter: 1,05 m bei Ponys, 1,25 m üblich, 1,5 m bei unruhigen Hengsten.", en: "How high the boards reach before the bars begin: 1.05 m for ponies, 1.25 m usual, 1.5 m for restless stallions." } },
    door: { type: "number", label: { de: "Türbreite", en: "Door width" }, min: 0.9, max: 1.3, step: 0.05, default: 1.1, unit: "m",
      describe: { de: "Lichte Breite der Tür: 0,95 m für Ponys, 1,1 m üblich, 1,3 m für große Pferde.", en: "Clear width of the door: 0.95 m for ponies, 1.1 m usual, 1.3 m for large horses." } },
    top: { type: "choice", label: { de: "Tür oben", en: "Door top" }, options: ["half", "bars"], labels: { half: { de: "halbe Tür", en: "half door" }, bars: { de: "Gitter", en: "bars" } }, default: "half",
      describe: { de: "Halbe Tür nur bis zur Bretterhöhe, über die das Pferd den Kopf hinausstreckt, oder eine Tür mit Gitter bis zum Balken.", en: "A half door only up to the boards, over which the horse puts its head out, or a door barred up to the beam." } },
    partitions: { type: "boolean", label: { de: "Trennwände", en: "Partitions" }, default: true,
      describe: { de: "Trennwände links und rechts mit Brettern und Gitter wie vorn: an für eine ganze Box, aus für eine Front, die man in einer Stallgasse aneinanderreiht.", en: "Partitions left and right with boards and bars like the front: on for a whole stall, off for a front to put side by side along a stable aisle." } },
    hayRack: { type: "choice", label: { de: "Heuraufe", en: "Hay rack" }, options: ["full", "empty", "none"], labels: { full: { de: "mit Heu", en: "full" }, empty: { de: "leer", en: "empty" }, none: { de: "keine", en: "none" } }, default: "full",
      describe: { de: "Eine Heuraufe aus Eisenstäben innen an der Front rechts: mit Heu gefüllt, leer oder keine.", en: "A hay rack of iron rods inside the front on the right: filled with hay, empty or none." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#9a7048",
      describe: { de: "Farbe von Brettern, Pfosten und Balken: Lärche #9a7048, Eiche #7a5a3a, dunkel gebeizt #4a3424.", en: "Colour of the boards, posts and beam: larch #9a7048, oak #7a5a3a, dark stain #4a3424." } },
    metal: { type: "color", label: { de: "Eisen", en: "Metal" }, default: "#2d4a3a",
      describe: { de: "Farbe von Gitter, Beschlägen und Raufe: Stallgrün #2d4a3a, Schwarz #2a2a2c, verzinkt #9ea4a6.", en: "Colour of the bars, fittings and rack: stable green #2d4a3a, black #2a2a2c, galvanised #9ea4a6." } },
  },
  presets: {
    "box-stall": { label: { de: "Pferdebox", en: "Box stall" }, values: { top: "half", partitions: true } },
    "barred-stall": { label: { de: "Box mit Gittertür", en: "Barred stall" }, values: { top: "bars", metal: "#2a2a2c", wood: "#7a5a3a", hayRack: "empty" } },
    "pony-stall": { label: { de: "Ponybox", en: "Pony stall" }, values: { width: 2.6, depth: 2.6, height: 2, wall: 1.05, door: 0.95 } },
    "stable-row": { label: { de: "Boxenfront", en: "Stall front" }, values: { partitions: false, metal: "#9ea4a6", hayRack: "none" } },
  },
  rig: { door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 110 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 30000, drawCalls: 5 },
  build(p, seed) {
    const holz = material("wood", p.wood, 0.5, 550, { grain: "part" }), eisen = material("metal", p.metal, 1, 7800);
    const heu = material("paint", "#c9ab62", 1, 80, { plain: true });
    const t = new Parts(), W = p.width, H = p.height, B = p.wall, P = 0.12, BT = 0.1, R = 0.011, D = Math.min(p.door, W - 3 * P - 0.6);
    // Front plane: the front posts stand flush with the front of the footprint
    const zF = p.partitions ? p.depth / 2 - P / 2 : 0, zB = -p.depth / 2 + P / 2;
    const xh = -W / 2 + P, xd = xh + D;
    // One wall between two posts, built along local x at z = 0: boards, a cap channel, bars and the beam above
    const wand = (a: number, b: number, place: (g: BufferGeometry) => BufferGeometry, ax: "x" | "z") => {
      const n = Math.round(B / 0.15), bh = B / n;
      for (let i = 0; i < n; i++) t.add(holz, place(grained(rounded(b - a, bh, 0.04, 0.006, (a + b) / 2, bh * (i + 0.5), 0), ax)));
      t.add(eisen, place(rounded(b - a, 0.03, 0.06, 0.004, (a + b) / 2, B + 0.015, 0)));
      const k = Math.max(2, Math.round((b - a) / 0.075)), y0 = B + 0.03, y1 = H - BT;
      for (let i = 1; i < k; i++) t.add(eisen, place(new CylinderGeometry(R, R, y1 - y0, 8).translate(a + ((b - a) * i) / k, (y0 + y1) / 2, 0)));
    };
    const vorn = (g: BufferGeometry) => g.translate(0, 0, zF);
    wand(xd + P, W / 2 - P, vorn, "x");
    // Posts at the front, the door post, and at the back when there are partitions
    const pfosten = (x: number, z: number) => t.add(holz, grained(rounded(P, H - BT, P, 0.008, x, (H - BT) / 2, z), "y"));
    for (const x of [-W / 2 + P / 2, xd + P / 2, W / 2 - P / 2]) pfosten(x, zF);
    t.add(holz, grained(rounded(W, BT, P, 0.008, 0, H - BT / 2, zF), "x"));
    if (p.partitions) {
      for (const s of [-1, 1]) {
        const x = s * (W / 2 - P / 2);
        pfosten(x, zB);
        // Local x runs backwards from the front post: rotateY(π/2) turns +x into −z
        wand(P / 2, zF - zB - P / 2, (g) => g.rotateY(Math.PI / 2).translate(x, 0, zF), "z");
        t.add(holz, grained(rounded(P, BT, zF - zB - P, 0.008, x, H - BT / 2, (zF + zB) / 2), "z"));
      }
    }
    // Hinge knuckles on the hinge post; the door swings out on its left edge
    const yA = 0.2, yB = (p.top === "half" ? B : H - BT) - 0.22, zp = zF + 0.032;
    for (const y of [yA, yB]) t.add(eisen, new CylinderGeometry(0.013, 0.013, 0.09, 10).translate(xh, y, zp));
    const tuer = t.moving("door", xh, 0, zp);
    const d0 = xh + 0.008, d1 = xd - 0.008, top = p.top === "half" ? B + 0.03 : H - BT - 0.01, yU = 0.03;
    // Steel frame around the leaf: stiles, bottom rail and the cap at board height
    for (const x of [d0 + 0.02, d1 - 0.02]) tuer.add(eisen, rounded(0.04, top - yU, 0.05, 0.004, x, (yU + top) / 2, zF));
    tuer.add(eisen, rounded(d1 - d0 - 0.08, 0.04, 0.05, 0.004, (d0 + d1) / 2, yU + 0.02, zF));
    tuer.add(eisen, rounded(d1 - d0 - 0.08, 0.03, 0.05, 0.004, (d0 + d1) / 2, B + 0.015, zF));
    const n = Math.round((B - yU - 0.04) / 0.15), bh = (B - yU - 0.04) / n;
    for (let i = 0; i < n; i++) tuer.add(holz, grained(rounded(d1 - d0 - 0.08, bh, 0.04, 0.006, (d0 + d1) / 2, yU + 0.04 + bh * (i + 0.5), zF), "x"));
    if (p.top === "bars") {
      tuer.add(eisen, rounded(d1 - d0 - 0.08, 0.04, 0.05, 0.004, (d0 + d1) / 2, top - 0.02, zF));
      const k = Math.round((d1 - d0 - 0.08) / 0.075), y0 = B + 0.03, y1 = top - 0.04;
      for (let i = 1; i < k; i++) tuer.add(eisen, new CylinderGeometry(R, R, y1 - y0, 8).translate(d0 + 0.04 + ((d1 - d0 - 0.08) * i) / k, (y0 + y1) / 2, zF));
    }
    // Strap hinges on the front face reaching into the knuckles, a sliding bolt into the door post
    for (const y of [yA, yB]) tuer.add(eisen, rounded(0.36, 0.045, 0.008, 0.002, xh + 0.18, y, zF + 0.029));
    const yR = Math.min(B - 0.15, 1.05);
    tuer.add(eisen, rounded(0.12, 0.05, 0.012, 0.002, d1 - 0.1, yR, zF + 0.031));
    tuer.add(eisen, new CylinderGeometry(0.008, 0.008, 0.2, 10).rotateZ(Math.PI / 2).translate(d1 - 0.06, yR, zF + 0.045));
    tuer.add(eisen, new CylinderGeometry(0.007, 0.007, 0.05, 8).translate(d1 - 0.11, yR + 0.03, zF + 0.045));
    t.add(eisen, rounded(0.05, 0.07, 0.012, 0.002, xd + 0.045, yR, zF + P / 2 + 0.005));
    // Hay rack inside the front on the right: a top rail out from the wall, rods sloping down onto the cap
    if (p.hayRack !== "none") {
      const r1 = W / 2 - P - 0.06, r0 = Math.max(xd + P + 0.06, r1 - 0.9), yl = B + 0.03 + 0.012, yt = yl + 0.42, out = 0.38;
      const zl = zF - 0.02, zt = zF - out;
      const stab = (a: Vector3, b: Vector3, r: number) => {
        const v = b.clone().sub(a), g = new CylinderGeometry(r, r, v.length(), 8);
        g.rotateX(Math.PI / 2); g.lookAt(v);
        return t.add(eisen, g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2));
      };
      stab(new Vector3(r0 - 0.02, yl, zl), new Vector3(r1 + 0.02, yl, zl), 0.012);
      stab(new Vector3(r0 - 0.02, yt, zt), new Vector3(r1 + 0.02, yt, zt), 0.012);
      const k = Math.max(3, Math.round((r1 - r0) / 0.08));
      for (let i = 0; i <= k; i++) {
        const x = r0 + ((r1 - r0) * i) / k;
        stab(new Vector3(x, yl, zl), new Vector3(x, yt, zt), 0.009);
      }
      for (const x of [r0, r1]) stab(new Vector3(x, yt, zt), new Vector3(x, yt, zF - R), 0.01);
      if (p.hayRack === "full") {
        const z = rng(seed), lw = r1 - r0, f = [z() * 6, z() * 6, z() * 6];
        // Bulk: a wedge filling the V inside the rods, lengthwise along x
        const keil = new Shape([new Vector2(0.025, yl + 0.012), new Vector2(out - 0.02, yt), new Vector2(0.014, yt)]);
        t.add(heu, new ExtrudeGeometry(keil, { depth: lw - 0.02, bevelEnabled: false }).rotateY(Math.PI / 2).translate(r0 + 0.01, 0, zF));
        // Mound on top: a smooth lumpy heap over the opening
        t.add(heu, grid(16, 8, (u, v) => {
          const hump = Math.pow(Math.sin(Math.PI * u), 0.4) * Math.sin(Math.PI * v);
          const lumps = 1 + 0.25 * Math.sin(17 * u + f[0]) * Math.sin(9 * v + f[1]) + 0.15 * Math.sin(31 * u + f[2]);
          return new Vector3(r0 + 0.01 + (lw - 0.02) * u, yt + 0.11 * hump * lumps, zF - 0.014 - (out - 0.034) * v);
        }, () => new Vector3(0, 1, 0)));
        // Stalks poking out between the rods and over the edge
        const halme = Math.round(lw * 30);
        for (let i = 0; i < halme; i++) {
          const u = 0.05 + 0.9 * z(), v = z(), l = 0.08 + 0.1 * z();
          const a = new Vector3(r0 + lw * u, yl + (yt - yl) * (0.2 + 0.8 * v), zF - 0.02 - (out - 0.04) * (0.2 + 0.8 * v) * 0.95);
          const dir = new Vector3((z() - 0.5) * 0.8, 0.3 + 0.5 * z() - (v < 0.6 ? 0.5 : 0), -0.6 - 0.4 * z()).normalize();
          const g = new CylinderGeometry(0.0025, 0.0025, l, 3);
          g.rotateX(Math.PI / 2); g.lookAt(dir);
          t.add(heu, g.translate(a.x + (dir.x * l) / 2, a.y + (dir.y * l) / 2, a.z + (dir.z * l) / 2));
        }
      }
    }
    return t.group();
  },
});
