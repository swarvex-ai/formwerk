import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";

const FASER = { manila: "#c9a66b", hemp: "#a58c5f", sisal: "#d9c792", cotton: "#e6dfcc", tarred: "#4a3a2a" } as const;

// A laid rope along the points `weg` (centres, about evenly spaced): three strands twisted about its axis, radius rr,
// one lay every `lay` metres (round without strands when lay is 0); both ends closed flat. The rings of vertices turn
// with the strands, so crests and grooves run along edges and a lay needs only about eight sections. Each strand has its
// own vertices at the grooves, so it is shaded round on its own and the groove stays a clean crease
function seil(weg: Vector3[], rr: number, lay: number, n = 12): BufferGeometry {
  const pos: number[] = [], idx: number[] = [], m = weg.length, up = new Vector3(0, 1, 0);
  // Slots of a ring: the vertex number k around the rope, and the pairs of slots that form the faces
  const k3 = n / 3, slots: number[] = [], kanten: [number, number][] = [];
  if (lay > 0) for (let j = 0; j < 3; j++) for (let t = 0; t <= k3; t++) {
    slots.push(j * k3 + t - k3 / 2);
    if (t < k3) kanten.push([slots.length - 1, slots.length]);
  }
  else for (let k = 0; k < n; k++) { slots.push(k); kanten.push([k, (k + 1) % n]); }
  const w = slots.length;
  let s = 0;
  for (let i = 0; i < m; i++) {
    if (i > 0) s += weg[i].distanceTo(weg[i - 1]);
    const tg = new Vector3().subVectors(weg[Math.min(m - 1, i + 1)], weg[Math.max(0, i - 1)]).normalize();
    const b = up.clone().addScaledVector(tg, -up.dot(tg)).normalize(), nn = new Vector3().crossVectors(b, tg);
    const dreh = lay > 0 ? (2 * Math.PI * s) / lay : 0;
    for (const k of slots) {
      const phi = (2 * Math.PI * k) / n + dreh;
      // Three round strands with sharp grooves between them
      const r = lay > 0 ? rr * (0.74 + 0.26 * Math.sqrt(Math.abs(Math.cos((3 * Math.PI * k) / n)))) : rr;
      const q = weg[i].clone().addScaledVector(nn, r * Math.cos(phi)).addScaledVector(b, r * Math.sin(phi));
      pos.push(q.x, q.y, q.z);
    }
  }
  for (let i = 0; i < m - 1; i++) for (const [u, v] of kanten) {
    const a = i * w + u, c = i * w + v, a2 = a + w, c2 = c + w;
    idx.push(a, a2, c, c, a2, c2);
  }
  // Flat ends: a fan about a centre point
  for (const [i, sgn] of [[0, -1], [m - 1, 1]] as const) {
    const mitte = pos.length / 3;
    pos.push(weg[i].x, weg[i].y, weg[i].z);
    for (const [u, v] of kanten) {
      const a = i * w + u, c = i * w + v;
      if (sgn > 0) idx.push(mitte, a, c); else idx.push(mitte, c, a);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export const ropeCoil = defineAsset({
  id: "rope-coil", category: "props",
  title: { de: "Seilrolle", en: "Rope coil" },
  description: {
    de: "Ein Bündel dickes, gedrehtes Tauwerk, auf dem Boden in Ringen aufgeschossen: Lage um Lage spiralförmig nach außen und wieder nach innen, das lose Ende läuft über den Rand hinunter und ein Stück über den Boden, am Ende mit Garn abgebunden. Für Seilereien, Häfen, Schiffsdecks, Lagerhäuser und Scheunen.",
    en: "A coil of thick laid rope on the floor, laid down in rings: layer on layer spiralling outwards and back in, the loose end runs over the edge down to the floor and a little way across it, whipped with twine at the end. For ropewalks, harbours, ship decks, warehouses and barns.",
  },
  params: {
    turns: { type: "integer", label: { de: "Windungen", en: "Turns" }, min: 2, max: 7, default: 4,
      describe: { de: "Windungen in jeder Lage, von innen nach außen: 2 ein schmaler Ring, 4 üblich, 7 eine breite, flache Scheibe.", en: "Turns in each layer, from the inside out: 2 a narrow ring, 4 usual, 7 a wide, flat disc." } },
    layers: { type: "integer", label: { de: "Lagen", en: "Layers" }, min: 1, max: 4, default: 3,
      describe: { de: "Lagen übereinander: 1 flach auf dem Boden ausgelegt, 3 üblich, 4 ein hoher Stapel.", en: "Layers on top of each other: 1 laid out flat on the floor, 3 usual, 4 a tall stack." } },
    thickness: { type: "number", label: { de: "Seildicke", en: "Thickness" }, min: 0.016, max: 0.05, step: 0.002, default: 0.03, unit: "m",
      describe: { de: "Durchmesser des Seils: 0,016 m eine Festmacherleine für ein kleines Boot, 0,03 m ein übliches Tau, 0,05 m eine schwere Trosse für ein Schiff.", en: "Diameter of the rope: 0.016 m a mooring line for a small boat, 0.03 m a usual rope, 0.05 m a heavy hawser for a ship." } },
    eye: { type: "number", label: { de: "Innenradius", en: "Inner radius" }, min: 0.08, max: 0.3, step: 0.01, default: 0.14, unit: "m",
      describe: { de: "Radius des Lochs in der Mitte bis zur Mitte der innersten Windung: 0,08 m eng gewickelt, 0,14 m üblich, 0,3 m ein weiter Ring.", en: "Radius of the hole in the middle, to the centre of the innermost turn: 0.08 m wound tight, 0.14 m usual, 0.3 m a wide ring." } },
    tail: { type: "number", label: { de: "Loses Ende", en: "Loose end" }, min: 0, max: 1.2, step: 0.05, default: 0.6, unit: "m",
      describe: { de: "Wie weit das lose Ende vom Rand der Rolle über den Boden läuft: 0 endet am Rand, 0,6 m üblich, 1,2 m ein langes Stück.", en: "How far the loose end runs from the edge of the coil across the floor: 0 ends at the edge, 0.6 m usual, 1.2 m a long piece." } },
    fibre: { type: "choice", label: { de: "Faser", en: "Fibre" }, options: ["manila", "hemp", "sisal", "cotton", "tarred"], default: "manila",
      labels: { manila: { de: "Manila", en: "Manila" }, hemp: { de: "Hanf", en: "Hemp" }, sisal: { de: "Sisal", en: "Sisal" }, cotton: { de: "Baumwolle", en: "Cotton" }, tarred: { de: "Geteert", en: "Tarred" } },
      describe: { de: "Woraus das Seil gedreht ist: Manila goldbraun, Hanf graubraun, Sisal hellgelb, Baumwolle fast weiß, geteerter Hanf dunkelbraun wie auf alten Schiffen.", en: "What the rope is laid from: manila golden brown, hemp grey-brown, sisal pale yellow, cotton almost white, tarred hemp dark brown as on old ships." } },
  },
  presets: {
    deck: { label: { de: "Schiffsdeck", en: "Ship deck" }, values: { turns: 5, layers: 3, thickness: 0.036, fibre: "manila" } },
    hawser: { label: { de: "Trosse", en: "Hawser" }, values: { turns: 4, layers: 4, thickness: 0.05, eye: 0.2, tail: 1, fibre: "tarred" } },
    line: { label: { de: "Leine", en: "Line" }, values: { turns: 6, layers: 2, thickness: 0.016, eye: 0.1, tail: 0.4, fibre: "cotton" } },
  },
  physics: { body: "dynamic", collider: "cylinder" },
  budget: { triangles: 20000, drawCalls: 2 },
  build(p, seed) {
    const d = p.thickness, rr = d / 2, T = p.turns, L = p.layers, hoch = d;
    // Fibre drawn solid: about 550 kg/m³ for laid hemp or manila with the air between the strands
    const faser = material("plastic", FASER[p.fibre as keyof typeof FASER], 1, 550), garn = material("plastic", "#3a2e24", 1, 550);
    // The coil as one path: each layer spirals T turns outwards or inwards and rises onto the next over a quarter turn;
    // the top layer always ends outside, where the loose end leaves
    const aussen = (k: number) => (L - 1 - k) % 2 === 0;
    const R0 = p.eye, R1 = p.eye + d * T, lang = T * 2 * Math.PI;
    const roh: Vector3[] = [], schritt = 0.18;
    for (let k = 0; k < L; k++) {
      const steps = Math.ceil((lang * (R0 + R1) / 2) / (schritt * d * 5));
      for (let i = k === 0 ? 0 : 1; i <= steps; i++) {
        const u = i / steps, th = k * lang + u * lang, r = aussen(k) ? R0 + (R1 - R0) * u : R1 - (R1 - R0) * u;
        const auf = Math.min(1, (u * lang) / (Math.PI / 2)), stufe = k === 0 ? 0 : k - 1 + auf * auf * (3 - 2 * auf);
        roh.push(new Vector3(r * Math.cos(th), rr + hoch * stufe, r * Math.sin(th)));
      }
    }
    // The loose end: along the coil, then turning outwards over the edge and down to the floor, with a slight wave
    const zufall = rng(seed), welle = (zufall() - 0.5) * 0.6, top = roh[roh.length - 1].y;
    const fall = Math.max(0.15, 3 * (top - rr)), weit = fall + p.tail;
    let q = roh[roh.length - 1].clone(), s = 0;
    const ds = 0.6 * d;
    while (s < weit) {
      const rad = new Vector3(q.x, 0, q.z).normalize(), tang = new Vector3(-rad.z, 0, rad.x);
      const a = (Math.PI / 180) * (12 + 28 * Math.min(1, s / Math.max(0.3, fall))) + (0.35 + welle) * Math.sin((s / 0.5) * Math.PI);
      const dir = tang.multiplyScalar(Math.cos(a)).addScaledVector(rad, Math.sin(a));
      q = q.clone().addScaledVector(dir, ds);
      s += ds;
      const f = Math.min(1, s / fall);
      q.y = rr + (top - rr) * (1 - f * f * (3 - 2 * f));
      roh.push(q);
    }
    // At most 800 sections: on long thin ropes the lay stretches so that one lay keeps at least eight sections
    const gesamt = roh.reduce((a, v, i) => a + (i ? v.distanceTo(roh[i - 1]) : 0), 0);
    const teil = Math.max(gesamt / 800, 4.5 * d / 8);
    const weg: Vector3[] = [roh[0]];
    let rest = 0;
    for (let i = 1; i < roh.length; i++) {
      const a = roh[i - 1], b = roh[i], l = a.distanceTo(b);
      let t = teil - rest;
      while (t <= l) { weg.push(a.clone().lerp(b, t / l)); t += teil; }
      rest = l - (t - teil);
    }
    weg.push(roh[roh.length - 1]);
    const t = new Parts();
    t.add(faser, seil(weg, rr, Math.max(4.5 * d, 8 * teil)));
    // Whipping at both ends: a band of dark twine just short of the cut, slightly proud of the strands
    for (const [i, j] of [[0, 1], [weg.length - 1, weg.length - 2]]) {
      const a = weg[i], dir = new Vector3().subVectors(weg[j], a).normalize();
      t.add(garn, seil([a.clone().addScaledVector(dir, 0.4 * d), a.clone().addScaledVector(dir, 1.6 * d)], rr * 1.03, 0, 12));
    }
    // The collider covers the coil itself; the loose end lies flat beside it
    t.cylinder(R1 + rr, top + rr);
    return t.group();
  },
});
