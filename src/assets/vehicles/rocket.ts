import { CylinderGeometry, ExtrudeGeometry, LatheGeometry, Quaternion, Shape, TorusGeometry, Vector2, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const rocket = defineAsset({
  id: "rocket", category: "vehicles",
  title: { de: "Rakete", en: "Rocket" },
  description: {
    de: "Eine Rakete, die startbereit aufrecht steht: ein runder Rumpf aus einer bis drei Stufen mit Ringen an den Fugen, darunter die Triebwerksdüse, oben eine spitze Nase, eine Raumkapsel mit Rettungsturm oder eine dicke Nutzlastverkleidung. Dazu Leitwerksflossen, seitliche Zusatzraketen, Landebeine und Bullaugen, auf Wunsch mit Streifen oder Schachbrettmuster.",
    en: "A rocket standing upright, ready for launch: a round body of one to three stages with rings at the joints, the engine nozzle underneath, and on top a pointed nose, a crew capsule with an escape tower, or a wide payload fairing. With tail fins, side boosters, landing legs and portholes, plain, striped or chequered.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 6, max: 70, step: 0.1, default: 20, unit: "m",
      describe: { de: "Gesamthöhe vom Boden bis zur Spitze: 6 m eine kleine Höhenforschungsrakete, 20 m eine Comic-Rakete, 70 m eine große Trägerrakete.", en: "Total height from the ground to the tip: 6 m a small sounding rocket, 20 m a comic rocket, 70 m a large launch vehicle." } },
    slender: { type: "number", label: { de: "Schlankheit", en: "Slenderness" }, min: 0.05, max: 0.2, step: 0.005, default: 0.1,
      describe: { de: "Durchmesser des Rumpfs geteilt durch die Höhe: 0,05 sehr schlank wie eine moderne Trägerrakete, 0,1 üblich, 0,2 gedrungen wie eine Landefähre.", en: "Body diameter divided by the height: 0.05 very slender like a modern launcher, 0.1 usual, 0.2 stubby like a lander." } },
    stages: { type: "integer", label: { de: "Stufen", en: "Stages" }, min: 1, max: 3, default: 2,
      describe: { de: "Zahl der Stufen übereinander, getrennt durch Metallringe: 1 für eine einfache Rakete, 2 üblich, 3 für eine große Mondrakete.", en: "Number of stages stacked on each other, separated by metal rings: 1 for a simple rocket, 2 usual, 3 for a big moon rocket." } },
    nose: { type: "choice", label: { de: "Spitze", en: "Nose" }, options: ["ogive", "capsule", "fairing"], default: "ogive",
      labels: { ogive: { de: "Spitzbogen", en: "Pointed" }, capsule: { de: "Kapsel", en: "Capsule" }, fairing: { de: "Verkleidung", en: "Fairing" } },
      describe: { de: "Spitzbogen: eine schlanke, gerundete Spitze. Kapsel: eine kegelförmige Raumkapsel mit Rettungsturm. Verkleidung: eine dickere Hülle für einen Satelliten.", en: "Pointed: a slim, rounded nose. Capsule: a cone-shaped crew capsule with an escape tower. Fairing: a wider shell around a satellite." } },
    tower: { type: "boolean", label: { de: "Rettungsturm", en: "Escape tower" }, default: true,
      describe: { de: "Nur mit Kapsel: ein schlanker Turm mit einer kleinen Rakete auf der Kapsel, der sie bei einem Fehlstart wegzieht. Ohne ihn endet die Kapsel flach.", en: "Only with the capsule: a slim tower with a small rocket on top of the capsule that pulls it away if the launch fails. Without it the capsule ends flat." } },
    fins: { type: "integer", label: { de: "Flossen", en: "Fins" }, min: 0, max: 6, default: 4,
      describe: { de: "Zahl der Leitwerksflossen unten am Rumpf, die bis zum Boden reichen: 0 keine, 3 oder 4 üblich. Mit Zusatzraketen sitzt je eine Flosse außen an jeder Zusatzrakete.", en: "Number of tail fins at the bottom of the body, reaching down to the ground: 0 none, 3 or 4 usual. With boosters, one fin sits on the outside of each booster instead." } },
    finSize: { type: "number", label: { de: "Flossengröße", en: "Fin size" }, min: 0.5, max: 2, step: 0.05, default: 1,
      describe: { de: "Wie weit die Flossen hinausragen, im Verhältnis zum Rumpfradius: 0,5 kleine Stummel, 1 üblich, 2 große, weit ausgestellte Flossen wie bei einer Comic-Rakete.", en: "How far the fins reach out, relative to the body radius: 0.5 small stubs, 1 usual, 2 large, wide fins like a comic rocket." } },
    boosters: { type: "choice", label: { de: "Zusatzraketen", en: "Boosters" }, options: ["0", "2", "4"], default: "0",
      labels: { "0": { de: "Keine", en: "None" }, "2": { de: "Zwei", en: "Two" }, "4": { de: "Vier", en: "Four" } },
      describe: { de: "Seitliche Zusatzraketen am Rumpf, gut zwei Fünftel so hoch wie die Rakete: keine, zwei oder vier.", en: "Side boosters strapped to the body, a little over two fifths of the rocket's height: none, two or four." } },
    legs: { type: "boolean", label: { de: "Landebeine", en: "Landing legs" }, default: false,
      describe: { de: "Vier ausgeklappte Landebeine mit Tellerfüßen, wie bei einer wiederverwendbaren Rakete oder einer Landefähre.", en: "Four unfolded landing legs with round foot pads, as on a reusable rocket or a lander." } },
    windows: { type: "integer", label: { de: "Bullaugen", en: "Portholes" }, min: 0, max: 4, default: 2,
      describe: { de: "Runde Fenster übereinander auf der Vorderseite unter der Spitze: 0 keine, 2 oder 3 bei einer Comic-Rakete.", en: "Round windows one above the other on the front below the nose: 0 none, 2 or 3 on a comic rocket." } },
    pattern: { type: "choice", label: { de: "Bemalung", en: "Paint scheme" }, options: ["plain", "stripes", "checker"], default: "stripes",
      labels: { plain: { de: "Einfarbig", en: "Plain" }, stripes: { de: "Streifen", en: "Stripes" }, checker: { de: "Schachbrett", en: "Chequered" } },
      describe: { de: "Einfarbig: nur Flossen in der Zweitfarbe. Streifen: dazu Ringe und eine Spitze in der Zweitfarbe. Schachbrett: Felder wie bei frühen Testraketen, damit man die Drehung im Flug sieht.", en: "Plain: only the fins in the accent colour. Stripes: bands and a tip in the accent colour as well. Chequered: blocks like on early test rockets, so the roll can be seen in flight." } },
    colour: { type: "color", label: { de: "Rumpffarbe", en: "Body colour" }, default: "#e8e6e0",
      describe: { de: "Farbe des Rumpfs: #e8e6e0 weiß, #c0c4c8 silbern, #2a2a2a schwarz.", en: "Colour of the body: #e8e6e0 white, #c0c4c8 silver, #2a2a2a black." } },
    accent: { type: "color", label: { de: "Zweitfarbe", en: "Accent colour" }, default: "#c03028",
      describe: { de: "Farbe der Flossen, Streifen und Felder: #c03028 rot, #1c1c1c schwarz, #2a58a8 blau.", en: "Colour of the fins, bands and blocks: #c03028 red, #1c1c1c black, #2a58a8 blue." } },
  },
  presets: {
    "comic-rocket": { label: { de: "Comic-Rakete", en: "Comic rocket" }, values: { height: 14, slender: 0.13, stages: 1, fins: 3, finSize: 1.8, windows: 3, pattern: "stripes" } },
    "test-rocket": { label: { de: "Testrakete", en: "Test rocket" }, values: { height: 14, slender: 0.11, stages: 1, fins: 4, finSize: 1.1, windows: 0, pattern: "checker", accent: "#1c1c1c" } },
    "launcher": { label: { de: "Trägerrakete", en: "Launcher" }, values: { height: 60, slender: 0.06, stages: 2, nose: "fairing", fins: 0, boosters: "2", windows: 0, pattern: "plain", accent: "#1c1c1c" } },
    "moon-rocket": { label: { de: "Mondrakete", en: "Moon rocket" }, values: { height: 70, slender: 0.09, stages: 3, nose: "capsule", fins: 4, finSize: 0.6, windows: 0, pattern: "checker", accent: "#1c1c1c" } },
    "lander": { label: { de: "Landerakete", en: "Lander" }, values: { height: 9, slender: 0.2, stages: 1, nose: "capsule", tower: false, fins: 0, legs: true, windows: 1, pattern: "plain", colour: "#c0c4c8" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: body paint, accent paint, metal (nozzles, rings, legs, tower), dark window glass.
    // A rocket is mostly empty tanks: about 60 kg per m³ drawn solid
    const rumpf = material("paint", p.colour, 1, 60), farbe = material("paint", p.accent, 1, 60);
    const metall = material("metal", "#5a5c60"), fenster = material("paint", "#18222e");
    const t = new Parts();
    const H = p.height, R = (p.slender * H) / 2, n = 0.9 * R;
    // Nose profile from its base up, as [radius, height above the base]
    const ogive = (Rn: number, Ln: number, steps = 10): [number, number][] => {
      const rho = (Rn * Rn + Ln * Ln) / (2 * Rn);
      return Array.from({ length: steps + 1 }, (_, i) => {
        const x = Ln * (1 - i / steps);
        return [Math.max(0.001, Math.sqrt(Math.max(0, rho * rho - (Ln - x) ** 2)) + Rn - rho), Ln - x] as [number, number];
      });
    };
    const nase: [number, number][] = p.nose === "ogive" ? ogive(R, 2.6 * R)
      : p.nose === "capsule" ? [[R, 0], [R * 0.98, 0.05 * R], [R * 0.36, 1.25 * R], [R * 0.3, 1.32 * R], [0.001, 1.34 * R]]
      : [[R, 0], [1.2 * R, 0.5 * R], [1.2 * R, 2.5 * R], ...ogive(1.2 * R, 2.2 * R).slice(1).map(([r, y]): [number, number] => [r, y + 2.5 * R])];
    const turm = p.nose === "capsule" && p.tower ? 1.9 * R : 0;
    const yn = H - nase[nase.length - 1][1] - turm;
    // The whole core as one profile, cut into bands by height, each in its own colour
    const prof: [number, number][] = [[R, n], ...nase.map(([r, y]): [number, number] => [r, y + yn])];
    const stueck = (y0: number, y1: number) => {
      const out: [number, number][] = [];
      for (let i = 0; i < prof.length - 1; i++) {
        const [ra, ya] = prof[i], [rb, yb] = prof[i + 1];
        if (yb < y0 || ya > y1) continue;
        const at = (y: number): [number, number] => [ra + ((rb - ra) * (y - ya)) / Math.max(1e-9, yb - ya), y];
        if (!out.length) out.push(at(Math.max(y0, ya)));
        out.push(at(Math.min(y1, yb)));
      }
      return out;
    };
    const band = (m: ReturnType<typeof material>, y0: number, y1: number, phi0 = 0, phiLen = Math.PI * 2) => {
      const pts = stueck(y0, y1);
      if (y0 <= n + 1e-6) pts.unshift([0.001, n]);
      if (y1 >= H - turm - 1e-6) pts.push([0.001, H - turm]);
      t.add(m, new LatheGeometry(pts.map(([r, y]) => new Vector2(Math.max(1e-4, r), y)), Math.max(4, Math.round((40 * phiLen) / (Math.PI * 2))), phi0, phiLen));
    };
    // Stage joints: the first stage takes 55 % of the body, the upper ones share the rest
    const L = yn - n, fugen: number[] = [];
    for (let k = 1; k < p.stages; k++) fugen.push(n + L * (0.55 + (0.45 * (k - 1)) / (p.stages - 1)));
    // Coloured bands as height ranges [y0, y1, kind]: kind 1 accent, 2 chequered
    const bunt: [number, number, number][] = [];
    if (p.pattern === "stripes") {
      for (const f of fugen) bunt.push([f - 0.5 * R, f - 0.2 * R, 1]);
      bunt.push([n + 0.35 * R, n + 0.65 * R, 1]);
      if (p.nose === "ogive") bunt.push([yn + 1.3 * R, H, 1]);
      else if (p.nose === "fairing") bunt.push([yn + 2.5 * R + 1.1 * R, H, 1]);
      else bunt.push([yn - 0.5 * R, yn - 0.2 * R, 1]);
    } else if (p.pattern === "checker") {
      bunt.push([n + 0.3 * R, n + 1.3 * R, 2], [n + 1.3 * R, n + 2.3 * R, 3]);
      for (const f of fugen) bunt.push([f - 1.2 * R, f - 0.2 * R, 2]);
      bunt.push([yn - 1.1 * R, yn - 0.1 * R, 3]);
    }
    bunt.sort((a, b) => a[0] - b[0]);
    let y = n;
    // Bands that would overlap start where the one below ends
    for (const [a0, b, art] of bunt) {
      const a = Math.max(a0, y);
      if (b <= a + 0.05 * R) continue;
      if (a > y) band(rumpf, y, a);
      if (art === 1) band(farbe, a, b);
      else for (let q = 0; q < 4; q++) band((q + art) % 2 ? farbe : rumpf, a, b, (q * Math.PI) / 2, Math.PI / 2);
      y = b;
    }
    if (y < H - turm) band(rumpf, y, H - turm);
    // Metal rings at the stage joints
    const ring = (rr: number, y0: number, h: number) => t.add(metall, turned([[rr, y0], [rr * 1.015, y0], [rr * 1.015, y0 + h], [rr, y0 + h]], 40));
    for (const f of fugen) ring(R, f - 0.08 * R, 0.16 * R);
    // Engine bell under the body, outside and inside
    const glocke = (rr: number, x: number, z: number, h: number) => {
      const aussen: [number, number][] = [];
      for (let i = 0; i <= 6; i++) { const u = i / 6; aussen.push([rr * (0.62 - 0.34 * Math.sqrt(u)), h * u]); }
      t.add(metall, turned(aussen, 24, x, 0, z));
      t.add(metall, turned(aussen.map(([r, yy]): [number, number] => [r * 0.94, yy]).reverse(), 24, x, 0, z));
      t.add(metall, turned([[0.001, h * 0.98], [rr * 0.3, h * 0.98], [rr * 0.3, h + 0.01 * rr]], 12, x, 0, z));
    };
    glocke(R, 0, 0, n);
    // Escape tower on the capsule: a rod with a small rocket and a needle
    if (turm > 0) {
      const y0 = H - turm;
      t.add(metall, turned([[R * 0.2, 0], [R * 0.05, 0.15 * R], [R * 0.05, 0.9 * R], [R * 0.12, 0.95 * R], [R * 0.12, 1.5 * R], [R * 0.04, 1.75 * R], [0.001, turm]], 12, 0, y0, 0));
    }
    // Fins: a swept trapezoid, its tip reaching down to the floor
    const flosse = (cx: number, cz: number, a: number, r0: number, yRoot: number, span: number, root: number) => {
      const s = new Shape(), th = Math.max(0.02, 0.06 * R);
      s.moveTo(r0 - 0.03 * R, yRoot + root);
      s.lineTo(r0 - 0.03 * R, yRoot);
      s.lineTo(r0 + span, 0);
      s.lineTo(r0 + span, Math.max(0.35 * root, 0.05));
      s.lineTo(r0 - 0.03 * R, yRoot + root);
      const g = new ExtrudeGeometry(s, { depth: th, bevelEnabled: false }).translate(0, 0, -th / 2).rotateY(-a).translate(cx, 0, cz);
      t.add(farbe, g);
    };
    const nb = p.boosters === "0" ? 0 : Number(p.boosters), rb = 0.45 * R, hb = 0.9 * rb;
    if (nb === 0) for (let k = 0; k < p.fins; k++) flosse(0, 0, -Math.PI / 2 + (k / p.fins) * Math.PI * 2 + (p.fins % 2 ? 0 : Math.PI / p.fins), R, n, p.finSize * R, Math.min(2.4 * R, 0.3 * L));
    // Boosters: slim rockets beside the body, each with its own bell, pointed nose and an outer fin
    for (let k = 0; k < nb; k++) {
      const a = (k / nb) * Math.PI * 2 + (nb === 4 ? Math.PI / 4 : 0), d = R + rb, c = Math.cos(a), s = Math.sin(a), Lb = 0.42 * H - hb;
      const kopf = ogive(rb, 2.4 * rb, 8).map(([r, yy]): [number, number] => [r, yy + hb + Lb]);
      t.add(rumpf, turned([[0.001, hb], [rb, hb], [rb, hb + Lb - (p.pattern === "plain" ? 0 : 0.6 * rb)]], 24, c * d, 0, s * d));
      if (p.pattern !== "plain") t.add(farbe, turned([[rb, hb + Lb - 0.6 * rb], ...kopf], 24, c * d, 0, s * d));
      else t.add(rumpf, turned(kopf, 24, c * d, 0, s * d));
      glocke(rb, c * d, s * d, hb);
      if (p.fins > 0) flosse(c * d, s * d, a, rb, hb, p.finSize * rb * 1.4, Math.min(2.4 * rb, 0.25 * Lb));
    }
    // Landing legs: a strut from the body to a round foot on the floor, and a brace back up from the foot
    if (p.legs) {
      const stab = (a: Vector3, b: Vector3, rr: number) => {
        const d = b.clone().sub(a);
        return new CylinderGeometry(rr, rr, d.length(), 8).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()))
          .translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      };
      for (let k = 0; k < 4; k++) {
        const a = ((p.fins === 4 && nb === 0) || nb === 4 ? 0 : Math.PI / 4) + (k * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a), rf = 2.1 * R;
        const fuss = new Vector3(c * rf, 0.07 * R, s * rf);
        t.add(metall, stab(new Vector3(c * R * 0.95, n + 1.6 * R, s * R * 0.95), fuss, 0.06 * R));
        t.add(metall, stab(new Vector3(c * R * 0.95, n + 0.25 * R, s * R * 0.95), fuss, 0.04 * R));
        t.add(metall, turned([[0.001, 0], [0.22 * R, 0], [0.22 * R, 0.04 * R], [0.1 * R, 0.09 * R], [0.001, 0.09 * R]], 16, c * rf, 0, s * rf));
      }
    }
    // Portholes on the front of the top stage, just below the nose, each in a metal frame
    for (let k = 0; k < p.windows; k++) {
      const rw = 0.17 * R, yw = yn - 0.6 * R - k * 0.5 * R;
      if (yw - rw < (fugen.length ? fugen[fugen.length - 1] : n) + 0.2 * R) break;
      t.add(fenster, new CylinderGeometry(rw, rw, 0.06 * R, 20).rotateX(Math.PI / 2).translate(0, yw, R - 0.01 * R));
      t.add(metall, new TorusGeometry(rw, 0.035 * R, 6, 20).translate(0, yw, R + 0.02 * R));
    }
    return t.group();
  },
});
