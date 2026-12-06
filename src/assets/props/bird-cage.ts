import { BufferGeometry, CylinderGeometry, Float32BufferAttribute, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { rounded, turned } from "../shapes";
import { defineAsset, Parts } from "../define";

// A wire of radius r along the points, `rad` sides; `side` is perpendicular to every piece of it (the wire is flat)
const draht = (punkte: Vector3[], r: number, side: Vector3, rad = 5, zu = false): BufferGeometry => {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [], n = punkte.length;
  punkte.forEach((q, i) => {
    const a = punkte[zu ? (i - 1 + n) % n : Math.max(0, i - 1)], b = punkte[zu ? (i + 1) % n : Math.min(n - 1, i + 1)];
    const tg = new Vector3().subVectors(b, a).normalize(), u = side.clone().normalize(), v = new Vector3().crossVectors(tg, u).normalize();
    for (let k = 0; k < rad; k++) {
      const w = (2 * Math.PI * k) / rad, d = u.clone().multiplyScalar(Math.cos(w)).addScaledVector(v, Math.sin(w));
      pos.push(q.x + d.x * r, q.y + d.y * r, q.z + d.z * r);
      nor.push(d.x, d.y, d.z);
      uv.push(k / rad, i / (n - 1));
    }
  });
  for (let i = 0; i < (zu ? n : n - 1); i++) {
    const j = (i + 1) % n;
    for (let k = 0; k < rad; k++) {
      const k1 = (k + 1) % rad, a = i * rad + k, b = i * rad + k1, c = j * rad + k, d = j * rad + k1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
};

export const birdCage = defineAsset({
  id: "bird-cage", category: "props",
  title: { de: "Vogelkäfig", en: "Bird cage" },
  description: {
    de: "Ein Vogelkäfig aus Draht, rund oder eckig, mit gewölbtem Dach, Knauf und Aufhängering, auf einer Bodenschale; innen Sitzstangen aus Holz und auf Wunsch eine Schaukel. Vorne unten schwingt eine Drahttür auf (bewegliches Teil „door“).",
    en: "A wire bird cage, round or square, with a domed top, a finial and a hanging ring, on a base tray; inside, wooden perches and, if you like, a swing. At the front a wire door swings open (movable part \"door\").",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.3, max: 0.9, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Höhe von der Unterseite der Schale bis zum Knauf, ohne Ring: 0,35 m für einen Kanarienvogel, 0,5 m für Wellensittiche, 0,8 m für einen großen Käfig.", en: "Height from the bottom of the tray to the finial, without the ring: 0.35 m for a canary, 0.5 m for budgies, 0.8 m for a large cage." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.2, max: 0.6, step: 0.01, default: 0.34, unit: "m",
      describe: { de: "Durchmesser eines runden Käfigs oder Seitenlänge eines eckigen: 0,25 m klein, 0,34 m üblich, 0,55 m geräumig.", en: "Diameter of a round cage or side of a square one: 0.25 m small, 0.34 m usual, 0.55 m roomy." } },
    dome: { type: "number", label: { de: "Dachhöhe", en: "Dome height" }, min: 0.02, max: 0.3, step: 0.01, default: 0.12, unit: "m",
      describe: { de: "Wie hoch sich das Dach über die senkrechten Stäbe wölbt: 0,03 m fast flach, 0,12 m üblich, 0,25 m wie eine hohe Kuppel. Es bleibt unter der halben Käfighöhe.", en: "How high the top arches above the upright bars: 0.03 m nearly flat, 0.12 m usual, 0.25 m like a tall dome. It stays below half the cage height." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["round", "square"],
      labels: { round: { de: "rund", en: "round" }, square: { de: "eckig", en: "square" } }, default: "round",
      describe: { de: "Rund: ein Zylinder aus Stäben mit runder Kuppel; eckig: vier gerade Seiten mit gerundeten Ecken, das Dach läuft zur Mitte zusammen.", en: "Round: a cylinder of bars with a round dome; square: four straight sides with rounded corners, the top meets in the middle." } },
    bars: { type: "integer", label: { de: "Stäbe", en: "Bars" }, min: 12, max: 48, default: 28,
      describe: { de: "Senkrechte Stäbe rundherum: 16 weit für große Vögel, 28 üblich, 44 eng für kleine Finken.", en: "Upright bars all round: 16 wide apart for big birds, 28 usual, 44 close together for small finches." } },
    tray: { type: "number", label: { de: "Schalenhöhe", en: "Tray height" }, min: 0.02, max: 0.12, step: 0.01, default: 0.06, unit: "m",
      describe: { de: "Höhe der Bodenschale, die Sand und Futterreste auffängt: 0,03 m flach, 0,06 m üblich, 0,1 m tief.", en: "Height of the base tray that catches sand and seed husks: 0.03 m shallow, 0.06 m usual, 0.1 m deep." } },
    perches: { type: "integer", label: { de: "Sitzstangen", en: "Perches" }, min: 1, max: 3, default: 2,
      describe: { de: "Holzstangen quer durch den Käfig in verschiedenen Höhen: 1 bis 3.", en: "Wooden rods across the cage at different heights: 1 to 3." } },
    swing: { type: "boolean", label: { de: "Schaukel", en: "Swing" }, default: true,
      describe: { de: "An: unter dem Dach hängt eine Schaukel aus zwei Drähten und einer Holzstange. Aus: keine Schaukel.", en: "On: a swing of two wires and a wooden rod hangs under the top. Off: no swing." } },
    wire: { type: "color", label: { de: "Draht", en: "Wire" }, default: "#b8913a",
      describe: { de: "Farbe der Stäbe und der Tür: Messing #b8913a, weiß lackiert #ece8df, schwarz #2a2a2c.", en: "Colour of the bars and the door: brass #b8913a, white paint #ece8df, black #2a2a2c." } },
    trayColour: { type: "color", label: { de: "Schalenfarbe", en: "Tray colour" }, default: "#3f5a4a",
      describe: { de: "Farbe der Bodenschale: dunkelgrün #3f5a4a, hellblau #6f9fc4, cremeweiß #e4dccb.", en: "Colour of the base tray: dark green #3f5a4a, light blue #6f9fc4, cream #e4dccb." } },
  },
  presets: {
    classic: { label: { de: "Klassischer Käfig", en: "Classic cage" }, values: { shape: "round" } },
    budgie: { label: { de: "Wellensittichkäfig", en: "Budgie cage" }, values: { shape: "square", width: 0.42, height: 0.55, dome: 0.08, bars: 36, wire: "#ece8df", trayColour: "#6f9fc4", perches: 3 } },
    canary: { label: { de: "Kanarienkäfig", en: "Canary cage" }, values: { width: 0.24, height: 0.38, dome: 0.1, bars: 20, tray: 0.04, perches: 1, swing: false } },
    victorian: { label: { de: "Viktorianischer Käfig", en: "Victorian cage" }, values: { height: 0.8, width: 0.4, dome: 0.24, bars: 40, wire: "#2a2a2c", trayColour: "#e4dccb", tray: 0.09, perches: 3 } },
  },
  rig: { door: { label: { de: "Tür", en: "Door" }, type: "rotate", axis: [0, -1, 0], min: 0, max: 110 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 14000, drawCalls: 4 },
  build(p) {
    const draht_ = material("metal", p.wire), schale = material("paint", p.trayColour, 1, 300), holz = material("wood", "#c9a26b", 4, undefined, { grain: "x" });
    const t = new Parts(), R = p.width / 2, wr = 0.0018, rund = p.shape === "round";
    const y0 = p.tray, ring = 0.03, knauf = 0.03, rise = Math.min(p.dome, 0.45 * (p.height - y0)), ys = p.height - knauf - rise;
    const body = ys - y0;

    // The outline seen from above, by arc length from the front centre (+z) towards +x: a circle or a rounded square
    const ex = rund ? 2 : 8, dicht: { q: Vector3; n: Vector3; s: number }[] = [];
    for (let i = 0; i <= 720; i++) {
      const f = (2 * Math.PI * i) / 720, c = Math.cos(f), s = Math.sin(f);
      const k = R / Math.pow(Math.pow(Math.abs(s), ex) + Math.pow(Math.abs(c), ex), 1 / ex);
      const x = s * k, z = c * k;
      const n = new Vector3(Math.sign(x) * Math.pow(Math.abs(x / R), ex - 1), 0, Math.sign(z) * Math.pow(Math.abs(z / R), ex - 1)).normalize();
      dicht.push({ q: new Vector3(x, 0, z), n, s: i ? dicht[i - 1].s + dicht[i - 1].q.distanceTo(new Vector3(x, 0, z)) : 0 });
    }
    const L = dicht[720].s;
    const bei = (s: number) => {
      const w = ((s % L) + L) % L;
      let i = 1;
      while (i < 720 && dicht[i].s < w) i++;
      const a = dicht[i - 1], b = dicht[i], u = (w - a.s) / Math.max(1e-9, b.s - a.s);
      return { q: a.q.clone().lerp(b.q, u), n: a.n.clone().lerp(b.n, u).normalize() };
    };
    // A horizontal wire along the outline from s0 to s1 at height y, set out by `aus`
    const bogen = (s0: number, s1: number, y: number, aus = 0) => {
      const m = Math.max(2, Math.ceil(((s1 - s0) / L) * 64)), pts: Vector3[] = [];
      for (let i = 0; i <= m; i++) { const b = bei(s0 + ((s1 - s0) * i) / m); pts.push(b.q.addScaledVector(b.n, aus).setY(y)); }
      return draht(pts, wr, new Vector3(0, 1, 0));
    };
    const reif = (y: number, f: number) => {
      const pts: Vector3[] = [];
      for (let i = 0; i < 64; i++) pts.push(bei((L * i) / 64).q.multiplyScalar(f).setY(y));
      return draht(pts, wr, new Vector3(0, 1, 0), 5, true);
    };

    // The door at the front, from the tray to yd, with m bar spaces no wider than the cage's and at most 25 mm
    const N = p.bars, sp = L / N, dh = Math.min(L / 8, Math.min(0.16, Math.max(0.09, 0.4 * p.width)) / 2);
    const m = Math.max(2, Math.ceil((2 * dh) / Math.min(sp, 0.025))), yd = y0 + Math.min(0.17, 0.5 * body), aus = 2.4 * wr;

    // The bars: upright from the tray to ys, then curving in to the top; over the door they start at the header
    const top = ys + rise;
    for (let k = 0; k < N; k++) {
      const s = (k + 0.5) * sp, ds = Math.min(s, L - s), b = bei(s), pts: Vector3[] = [];
      const unten = ds < dh ? yd + wr : y0;
      pts.push(b.q.clone().setY(unten), b.q.clone().setY(ys));
      for (let i = 1; i <= 10; i++) {
        const f = (i / 10) * (Math.PI / 2) * 0.92;
        pts.push(b.q.clone().multiplyScalar(Math.cos(f)).setY(ys + rise * Math.sin(f)));
      }
      t.add(draht_, draht(pts, wr, new Vector3(-b.q.z, 0, b.q.x)));
    }
    // Rings: at the bottom and in the lower part they leave the doorway free; the header over the door
    t.add(draht_, bogen(dh, L - dh, y0 + wr));
    const hoch = Math.max(1, Math.round(body / 0.12));
    for (let i = 1; i <= hoch; i++) {
      const y = y0 + (body * i) / (hoch + 1);
      if (y < yd + 2 * wr) t.add(draht_, bogen(dh, L - dh, y));
      else t.add(draht_, reif(y, 1));
    }
    t.add(draht_, bogen(-dh - 0.4 * sp, dh + 0.4 * sp, yd + wr));
    t.add(draht_, reif(ys, 1));
    t.add(draht_, reif(ys + rise * Math.sin(Math.PI / 4), Math.cos(Math.PI / 4)));

    // The finial on top and the hanging ring above it
    const kr = Math.max(0.018, 0.12 * R), yk = ys + rise * Math.sin(0.92 * Math.PI / 2) - 0.004;
    t.add(draht_, turned([[0.001, 0], [kr, 0.002], [kr * 0.9, 0.008], [kr * 0.35, 0.014], [kr * 0.45, knauf * 0.65], [0.006, knauf * 0.9], [0.001, knauf + 0.004]], 16, 0, yk, 0));
    t.add(draht_, new TorusGeometry(ring * 0.75, 0.003, 6, 24).translate(0, yk + knauf + ring * 0.75, 0));

    // The base tray: a pan a little wider than the cage with a lip
    const tw = R + 0.012;
    if (rund) t.add(schale, turned([[0.001, 0], [tw - 0.008, 0], [tw, 0.006], [tw, y0 * 0.8], [tw + 0.004, y0 * 0.85], [tw + 0.004, y0], [0.001, y0]], 40));
    else {
      t.add(schale, rounded(2 * tw, y0 * 0.85, 2 * tw, 0.006, 0, y0 * 0.425, 0));
      t.add(schale, rounded(2 * tw + 0.008, y0 * 0.15, 2 * tw + 0.008, 0.003, 0, y0 * 0.925, 0));
    }

    // Perches along x at alternating depths, from wire to wire
    const halb = (z: number) => Math.pow(Math.pow(R, ex) - Math.pow(Math.abs(z), ex), 1 / ex) - wr;
    const pr = 0.006;
    for (let k = 0; k < p.perches; k++) {
      const z = (k % 2 ? 0.3 : -0.25) * R, y = y0 + body * (p.perches === 1 ? 0.35 : 0.25 + (0.4 * k) / (p.perches - 1)), hx = halb(z);
      t.add(holz, new CylinderGeometry(pr, pr, 2 * hx, 10).rotateZ(Math.PI / 2).translate(0, y, z));
    }
    // The swing: two wires from a hook under the finial down to a rod
    if (p.swing) {
      const sw = Math.min(0.055, 0.35 * R), yh = top - 0.03, yS = Math.max(y0 + body * 0.72, ys - 0.06);
      t.add(draht_, draht([new Vector3(-sw, yS, 0), new Vector3(0, yh, 0), new Vector3(sw, yS, 0)], wr * 0.8, new Vector3(0, 0, 1)));
      t.add(draht_, draht([new Vector3(0, yh - 0.002, 0), new Vector3(0, yk + 0.002, 0)], wr * 0.8, new Vector3(1, 0, 0)));
      t.add(holz, new CylinderGeometry(pr * 0.8, pr * 0.8, 2 * sw + 0.012, 8).rotateZ(Math.PI / 2).translate(0, yS - pr * 0.6, 0));
    }

    // The door, hinged on its left edge: a frame of wire just outside the cage with its own bars
    const h0 = bei(-dh), hinge = h0.q.clone().addScaledVector(h0.n, aus);
    const tuer = t.moving("door", hinge.x, y0, hinge.z);
    tuer.add(draht_, bogen(-dh, dh, y0 + 2 * wr, aus));
    tuer.add(draht_, bogen(-dh, dh, yd - wr, aus));
    for (let j = 0; j <= m; j++) {
      const b = bei(-dh + (2 * dh * j) / m), q = b.q.addScaledVector(b.n, aus);
      tuer.add(draht_, draht([q.clone().setY(y0 + 2 * wr), q.clone().setY(yd - wr)], wr, new Vector3(-b.n.z, 0, b.n.x)));
    }
    // A small latch loop on the free edge
    const l = bei(dh), lq = l.q.addScaledVector(l.n, aus + 0.004);
    tuer.add(draht_, new TorusGeometry(0.006, wr, 5, 12).translate(lq.x, (y0 + yd) / 2, lq.z));
    return t.group();
  },
});
