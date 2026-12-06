import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Path, Shape, SphereGeometry, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const catTree = defineAsset({
  id: "cat-tree", category: "props",
  title: { de: "Kratzbaum", en: "Cat tree" },
  description: {
    de: "Ein Kratzbaum: mit Sisal umwickelte Stämme tragen versetzte, mit Teppich bezogene Liegeflächen, eckig oder rund, auf einer Bodenplatte, wahlweise mit einer Höhle mit rundem Eingang und einem Spielball an einer Schnur.",
    en: "A cat tree: posts wrapped in sisal rope carry staggered carpeted platforms, square or round, on a base board, optionally with a cubby with a round entrance and a toy ball on a string.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.6, max: 1.8, step: 0.01, default: 1.2, unit: "m",
      describe: { de: "Höhe bis zur obersten Liegefläche: 0,6 m ein kleiner Kratzbaum, 1,2 m üblich, 1,7 m ein Kletterturm bis fast an die Decke.", en: "Height up to the top platform: 0.6 m a small cat tree, 1.2 m usual, 1.7 m a climbing tower almost to the ceiling." } },
    levels: { type: "integer", label: { de: "Ebenen", en: "Levels" }, min: 2, max: 4, default: 3,
      describe: { de: "Anzahl der Liegeflächen, abwechselnd links und rechts übereinander: 2 bei einem kleinen Baum, 3 üblich, 4 bei einem Turm.", en: "Number of platforms, alternating left and right on the way up: 2 on a small tree, 3 usual, 4 on a tower." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.4, max: 0.8, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Breite der Bodenplatte von links nach rechts: 0,45 m für eine Ecke, 0,6 m üblich, 0,8 m für einen breiten Baum.", en: "Width of the base board from left to right: 0.45 m for a corner, 0.6 m usual, 0.8 m for a wide tree." } },
    platform: { type: "number", label: { de: "Liegefläche", en: "Platform size" }, min: 0.28, max: 0.5, step: 0.01, default: 0.38, unit: "m",
      describe: { de: "Seitenlänge oder Durchmesser einer Liegefläche: 0,3 m zum Sitzen, 0,4 m zum Zusammenrollen, 0,5 m zum Ausstrecken. Sie bleibt höchstens 6 cm breiter als die halbe Bodenplatte.", en: "Side or diameter of a platform: 0.3 m to sit on, 0.4 m to curl up on, 0.5 m to stretch out on. It stays at most 6 cm wider than half the base board." } },
    post: { type: "number", label: { de: "Stammdicke", en: "Post diameter" }, min: 0.07, max: 0.13, step: 0.005, default: 0.1, unit: "m",
      describe: { de: "Durchmesser der umwickelten Stämme: 0,08 m schlank, 0,1 m üblich, 0,12 m für große Katzen.", en: "Diameter of the wrapped posts: 0.08 m slim, 0.1 m usual, 0.12 m for large cats." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["square", "round"], labels: { square: { de: "eckig", en: "square" }, round: { de: "rund", en: "round" } }, default: "square",
      describe: { de: "Form der Liegeflächen: eckig mit abgerundeten Kanten oder rund.", en: "Shape of the platforms: square with rounded edges or round." } },
    cubby: { type: "boolean", label: { de: "Höhle", en: "Cubby" }, default: true,
      describe: { de: "Eine Höhle mit rundem Eingang auf der Bodenplatte unter der zweiten Ebene: an zum Verstecken, aus für einen schlanken Baum.", en: "A cubby with a round entrance on the base board under the second level: on for hiding, off for a slim tree." } },
    toy: { type: "boolean", label: { de: "Spielball", en: "Toy ball" }, default: true,
      describe: { de: "Ein Wollball an einer Schnur hängt unter der untersten Liegefläche: an zum Spielen, aus für einen ruhigen Baum.", en: "A pompom on a string hangs under the lowest platform: on for play, off for a calm tree." } },
    carpet: { type: "color", label: { de: "Teppichfarbe", en: "Carpet colour" }, default: "#b9b2a7",
      describe: { de: "Farbe des Plüschbezugs: Hellgrau #b9b2a7, Creme #ddd2bd, Dunkelgrau #5d5d62.", en: "Colour of the plush cover: light grey #b9b2a7, cream #ddd2bd, dark grey #5d5d62." } },
    sisal: { type: "color", label: { de: "Sisalfarbe", en: "Sisal colour" }, default: "#c8b086",
      describe: { de: "Farbe des Sisalseils um die Stämme: Natur #c8b086, dunkel #8f7a58.", en: "Colour of the sisal rope round the posts: natural #c8b086, dark #8f7a58." } },
    toyColour: { type: "color", label: { de: "Ballfarbe", en: "Ball colour" }, default: "#c8443a",
      describe: { de: "Farbe von Spielball und Schnur: Rot #c8443a, Gelb #e0b43a, Blau #3f6fb0.", en: "Colour of the toy ball and its string: red #c8443a, yellow #e0b43a, blue #3f6fb0." } },
  },
  presets: {
    classic: { label: { de: "Klassischer Kratzbaum", en: "Classic cat tree" }, values: { levels: 3, cubby: true, toy: true } },
    tower: { label: { de: "Kletterturm", en: "Climbing tower" }, values: { height: 1.7, levels: 4, width: 0.7, platform: 0.42, post: 0.12, carpet: "#5d5d62", sisal: "#8f7a58" } },
    kitten: { label: { de: "Für Kätzchen", en: "For a kitten" }, values: { height: 0.65, levels: 2, width: 0.45, platform: 0.3, post: 0.08, shape: "round", carpet: "#ddd2bd", toyColour: "#3f6fb0" } },
    lounger: { label: { de: "Runde Liegeflächen ohne Höhle", en: "Round platforms, no cubby" }, values: { shape: "round", cubby: false, platform: 0.44, toyColour: "#e0b43a" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p) {
    const teppich = material("stone", p.carpet, 1, 150, { plain: true });
    const seil = material("wood", p.sisal, 3, 500, { grain: "level" });
    const ball = material("paint", p.toyColour);
    const dunkel = material("paint", "#1c1a18");
    const t = new Parts();
    const W = p.width, H = p.height, n = p.levels, pr = p.post / 2;
    const ps = Math.min(p.platform, W / 2 + 0.06), D = Math.max(0.4, ps + 0.06), bt = 0.035, pt = 0.03;
    const xs = (k: number) => (k % 2 ? -1 : 1) * W / 4, ys = (k: number) => bt + (H - bt) * (k + 1) / n;
    // Bodenplatte
    t.add(teppich, rounded(W, bt, D, 0.012, 0, bt / 2, 0));
    // Höhle unter der zweiten Ebene: Teppichwände um ein dunkles Inneres, vorn mit rundem Eingang
    const cw = W / 2 - 0.05, cx = -W / 4 - 0.02, cd = Math.min(D - 0.04, 0.42), ch = Math.max(0.12, Math.min(0.36, ys(1) - pt - 0.08 - bt));
    let unten1 = bt;
    if (p.cubby) {
      const wt = 0.015, ex = (s: Shape, d: number): BufferGeometry => new ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 24 });
      const vorn = new Shape(), loch = new Path(), rl = Math.min(0.11, ch * 0.34, cw * 0.36), yl = ch * 0.46;
      vorn.moveTo(-cw / 2, 0); vorn.lineTo(cw / 2, 0); vorn.lineTo(cw / 2, ch); vorn.lineTo(-cw / 2, ch); vorn.closePath();
      loch.absarc(0, yl, rl, 0, Math.PI * 2, true); vorn.holes.push(loch);
      t.add(teppich, ex(vorn, wt).translate(cx, bt, cd / 2 - wt));
      t.add(teppich, new BoxGeometry(cw, ch, wt).translate(cx, bt + ch / 2, -cd / 2 + wt / 2));
      for (const s of [-1, 1]) t.add(teppich, new BoxGeometry(wt, ch, cd - 2 * wt).translate(cx + s * (cw / 2 - wt / 2), bt + ch / 2, 0));
      t.add(teppich, rounded(cw + 0.01, wt, cd + 0.01, 0.006, cx, bt + ch + wt / 2, 0));
      t.add(dunkel, new BoxGeometry(cw - 2 * wt - 0.002, ch - 0.002, cd - 2 * wt - 0.002).translate(cx, bt + ch / 2, 0));
      unten1 = bt + ch + wt;
    }
    // Stämme mit Sisal: ein gedrechseltes Profil mit einem Wulst je Seilwindung, vom Boden (oder der Ebene darunter) bis unter die Ebene
    const stamm = (x: number, y0: number, y1: number) => {
      const h = y1 - y0, m = Math.max(2, Math.round(h / 0.012)), e = h / m, prof: [number, number][] = [[pr - 0.004, 0]];
      for (let i = 0; i < m; i++) { prof.push([pr, i * e + e * 0.3], [pr, i * e + e * 0.7], [pr - 0.004, (i + 1) * e]); }
      t.add(seil, turned(prof, 10, x, y0, 0));
    };
    for (let k = 0; k < n; k++) {
      const y = ys(k), x = xs(k);
      const unten = k >= 2 ? ys(k - 2) : k === 1 ? unten1 : bt;
      stamm(x, unten, y - pt);
      // Liegefläche mit Teppich
      if (p.shape === "round") t.add(teppich, turned([[0.001, 0], [ps / 2 - 0.01, 0], [ps / 2, 0.008], [ps / 2, pt - 0.008], [ps / 2 - 0.01, pt], [0.001, pt]], 32, x, y - pt, 0));
      else t.add(teppich, rounded(ps, pt, ps, 0.012, x, y - pt / 2, 0));
    }
    // Spielball an einer Schnur unter der untersten Liegefläche, schräg vorn außen neben dem Stamm
    if (p.toy) {
      const y = ys(0) - pt, d = (ps / 2 - 0.03) / Math.SQRT2, x = xs(0) + d, z = d, rb = 0.03, ls = Math.max(0.02, Math.min(0.16, y - bt - 2 * rb - 0.06));
      t.add(ball, new CylinderGeometry(0.002, 0.002, ls + 0.005, 4).translate(x, y - ls / 2 + 0.0025, z));
      t.add(ball, new SphereGeometry(rb, 12, 8).translate(x, y - ls - rb + 0.004, z));
    }
    return t.group();
  },
});
