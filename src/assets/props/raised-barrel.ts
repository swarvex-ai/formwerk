import { Color, CylinderGeometry, IcosahedronGeometry, RingGeometry, TorusGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid } from "../shapes";

export const raisedBarrel = defineAsset({
  id: "raised-barrel", category: "props",
  title: { de: "Aufgesetztes Fass", en: "Raised barrel" },
  description: {
    de: "Ein Fass, das der Böttcher gerade aufsetzt: Die Dauben stehen oben in schweren Setzreifen zusammen und spreizen unten noch offen auseinander, mit keilförmigen Spalten zwischen ihnen. Auf Wunsch steht ein kleiner Feuerkorb darin, dessen Hitze die Dauben biegsam macht, damit sie sich unten zusammenziehen lassen.",
    en: "A barrel the cooper is raising: the staves stand together at the top in heavy truss hoops and still splay open at the bottom, with wedge-shaped gaps between them. If you like, a small fire basket stands inside; its heat makes the staves pliable, so they can be drawn together at the bottom.",
  },
  params: {
    staves: { type: "integer", label: { de: "Dauben", en: "Staves" }, min: 14, max: 36, default: 24,
      describe: { de: "Zahl der Dauben: 16 ein kleines Fässchen, 24 ein Weinfass, 32 ein großes Fass.", en: "Number of staves: 16 a small keg, 24 a wine cask, 32 a big barrel." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.6, max: 1.2, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Länge der Dauben: 0,6 m ein Fässchen, 0,9 m ein Weinfass, 1,1 m ein großes Fass.", en: "Length of the staves: 0.6 m a keg, 0.9 m a wine cask, 1.1 m a big barrel." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.2, max: 0.45, step: 0.01, default: 0.3, unit: "m",
      describe: { de: "Radius oben im Setzreifen: 0,22 m ein Fässchen, 0,3 m ein Weinfass, 0,42 m ein großes Fass.", en: "Radius at the top in the truss hoop: 0.22 m a keg, 0.3 m a wine cask, 0.42 m a big barrel." } },
    splay: { type: "number", label: { de: "Spreizung", en: "Splay" }, min: 0, max: 0.2, step: 0.01, default: 0.1, unit: "m",
      describe: { de: "Wie weit die Dauben am Boden weiter außen stehen als am Bauch: 0,04 m fast zugezogen, 0,1 m frisch aufgesetzt, 0,2 m weit offen.", en: "How much further out the staves stand at the floor than at the belly: 0.04 m nearly drawn together, 0.1 m freshly raised, 0.2 m wide open." } },
    hoops: { type: "integer", label: { de: "Setzreifen", en: "Truss hoops" }, min: 1, max: 3, default: 2,
      describe: { de: "Zahl der schweren Reifen, die die Dauben oben zusammenhalten: 1 gerade aufgestellt, 2 üblich, 3 bis zum Bauch.", en: "Number of heavy hoops holding the staves together at the top: 1 just stood up, 2 usual, 3 down to the belly." } },
    fire: { type: "boolean", label: { de: "Feuerkorb", en: "Fire basket" }, default: false,
      describe: { de: "Ein kleiner eiserner Feuerkorb mit Glut steht im Fass und wärmt die Dauben zum Biegen.", en: "A small iron fire basket with embers stands inside the barrel and warms the staves for bending." } },
    colour: { type: "color", label: { de: "Holzfarbe", en: "Wood colour" }, default: "#b08a5c",
      describe: { de: "Farbe der Dauben: frische Eiche #b08a5c, Kastanie #8f6a46, angekohlt #6e5440.", en: "Colour of the staves: fresh oak #b08a5c, chestnut #8f6a46, charred #6e5440." } },
  },
  presets: {
    "wine-cask": { label: { de: "Weinfass", en: "Wine cask" }, values: { staves: 26, height: 0.95, radius: 0.31, splay: 0.12, hoops: 2 } },
    firing: { label: { de: "Über dem Feuer", en: "Over the fire" }, values: { splay: 0.04, hoops: 3, fire: true, colour: "#8f6a46" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p, seed) {
    const zufall = rng(seed);
    const ton = (k: number) => { const c = new Color(p.colour); c.multiplyScalar(k); return `#${c.getHexString()}`; };
    // Drawn solid, the staves are thin boards around air: an effective density for the mass
    const holz = material("wood", p.colour, 1, 150), holz2 = material("wood", ton(0.88), 1, 150), eisen = material("iron", "#3a3634", 1, 300);
    const t = new Parts();
    const n = p.staves, h = p.height, R = p.radius, bauch = 0.15, ym = h / 2, dicke = 0.022, fuge = 0.002;
    // The finished barrel: what the staves are cut for, wider at the belly than at the ends
    const zu = (y: number) => R * (1 + bauch * Math.sin((Math.PI * y) / h));
    // Raised: closed through the hoops above the belly, below it straight boards standing out toward the floor,
    // bent smoothly into the straight part just under the belly
    const knick = 0.35, gerade = (x: number) => (x < knick ? (x * x) / (2 * knick) : x - knick / 2) / (1 - knick / 2);
    const r = (y: number) => y >= ym ? zu(y) : R * (1 + bauch) + p.splay * gerade((ym - y) / ym);
    const at = (rr: number, a: number, y: number) => new Vector3(rr * Math.cos(a), y, rr * Math.sin(a));
    const radial = (q: Vector3) => new Vector3(q.x, 0, q.z).normalize();
    const segY = 12, segA = 3;
    for (let i = 0; i < n; i++) {
      const c = (2 * Math.PI * (i + 0.5)) / n;
      // Each stave keeps its width; where the circle grows wider than the finished barrel, gaps open
      const halb = (y: number) => (Math.PI * zu(y) / n - fuge / 2) / r(y);
      const ang = (u: number, y: number) => c + (2 * u - 1) * halb(y);
      const seite = (s: number) => (q: Vector3) => { const a = Math.atan2(q.z, q.x); return new Vector3(-s * Math.sin(a), 0, s * Math.cos(a)); };
      t.add(zufall() < 0.45 ? holz2 : holz, mergeGeometries([
        grid(segA, segY, (u, v) => at(r(v * h), ang(u, v * h), v * h), radial),
        grid(segA, segY, (u, v) => at(r(v * h) - dicke, ang(u, v * h), v * h), (q) => radial(q).negate()),
        grid(1, segY, (u, v) => at(r(v * h) - dicke * u, ang(0, v * h), v * h), seite(-1)),
        grid(1, segY, (u, v) => at(r(v * h) - dicke * u, ang(1, v * h), v * h), seite(1)),
        grid(segA, 1, (u, v) => at(r(h) - dicke * v, ang(u, h), h), () => new Vector3(0, 1, 0)),
        grid(segA, 1, (u, v) => at(r(0) - dicke * v, ang(u, 0), 0), () => new Vector3(0, -1, 0)),
      ])!);
    }

    // Heavy iron truss hoops from the top down toward the belly
    const breite = Math.min(0.05, h * 0.06), staerke = 0.008;
    for (let k = 0; k < p.hoops; k++) {
      const y = h - 0.04 - breite / 2 - k * h * 0.15, y0 = y - breite / 2, y1 = y + breite / 2;
      const ru = r(y0) + staerke, ro = r(y1) + staerke;
      t.add(eisen, new CylinderGeometry(ro, ru, breite, 48, 1, true).translate(0, y, 0));
      t.add(eisen, new RingGeometry(r(y1) - 0.001, ro, 48, 1).rotateX(-Math.PI / 2).translate(0, y1, 0));
      t.add(eisen, new RingGeometry(r(y0) - 0.001, ru, 48, 1).rotateX(Math.PI / 2).translate(0, y0, 0));
    }

    if (p.fire) {
      // A small fire basket on three legs in the middle, a bowl of bars with glowing embers
      const glut = material("glow", "#a63a16", 1, 1500, { plain: true });
      const rf = Math.min(0.13, R * 0.45), hf = Math.min(0.3, h * 0.32), boden = hf * 0.45, stab = 0.006;
      for (let k = 0; k < 3; k++) {
        const a = (2 * Math.PI * k) / 3 + 0.3, aussen = rf * 1.05, innen = rf * 0.6;
        const fuss = at(aussen, a, 0), kopf = at(innen, a, boden), dir = kopf.clone().sub(fuss), lang = dir.length();
        t.add(eisen, new CylinderGeometry(stab, stab, lang + stab, 5).translate(0, lang / 2, 0).rotateX(Math.PI / 2).lookAt(dir).translate(fuss.x, fuss.y + stab, fuss.z));
      }
      const bars = 10;
      for (let k = 0; k < bars; k++) {
        const a = (2 * Math.PI * k) / bars, unten = at(rf * 0.6, a, boden), oben = at(rf, a, hf), dir = oben.clone().sub(unten), lang = dir.length();
        t.add(eisen, new CylinderGeometry(stab * 0.8, stab * 0.8, lang, 4).translate(0, lang / 2, 0).rotateX(Math.PI / 2).lookAt(dir).translate(unten.x, unten.y, unten.z));
      }
      t.add(eisen, new TorusGeometry(rf, stab * 1.2, 4, 24).rotateX(Math.PI / 2).translate(0, hf, 0));
      t.add(eisen, new TorusGeometry(rf * 0.6, stab * 1.2, 4, 16).rotateX(Math.PI / 2).translate(0, boden, 0));
      // Embers heaped in the bowl, from their own random stream
      const glutZufall = rng(seed + 1), stuecke = 14;
      for (let k = 0; k < stuecke; k++) {
        const a = glutZufall() * 2 * Math.PI, d = Math.sqrt(glutZufall()) * rf * 0.7, s = 0.018 + glutZufall() * 0.014;
        const y = boden + s + (hf - boden) * (0.35 + 0.5 * (1 - d / (rf * 0.7)) * glutZufall());
        t.add(glut, new IcosahedronGeometry(s, 0).rotateY(glutZufall() * 3).translate(Math.cos(a) * d, y, Math.sin(a) * d));
      }
    }
    return t.group();
  },
});
