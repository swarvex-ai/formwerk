import { BufferGeometry, CircleGeometry, CylinderGeometry, Quaternion, SphereGeometry, Vector3 } from "three";
import { rng } from "../../core/rng";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const ballReturn = defineAsset({
  id: "ball-return", category: "props",
  title: { de: "Kugelrücklauf", en: "Ball return" },
  description: {
    de: "Der Kugelrücklauf einer Bowlingbahn: eine Haube mit dunkler Öffnung, aus der die Kugeln zurückkommen, davor zwei Schienen auf einem Sockel, auf denen die Kugeln bis zum Prellbock rollen und mit ihren Grifflöchern liegen bleiben. Auf Wunsch sitzt oben auf der Haube ein Handgebläse. Für Bowlingcenter, Kegelbahnen und Freizeitparks.",
    en: "The ball return of a bowling lane: a hood with a dark opening where the balls come back, in front of it two rails on a plinth on which the balls roll up to a bumper and wait with their finger holes. If wanted, a hand dryer sits on top of the hood. For bowling alleys, skittle lanes and leisure parks.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.9, max: 2.2, step: 0.01, default: 1.5, unit: "m",
      describe: { de: "Länge von der Rückseite der Haube bis zum Prellbock: 0,9 m ein kurzer Rücklauf, 1,5 m üblich, 2,2 m Platz für viele Kugeln.", en: "Length from the back of the hood to the bumper: 0.9 m a short return, 1.5 m usual, 2.2 m room for many balls." } },
    height: { type: "number", label: { de: "Haubenhöhe", en: "Hood height" }, min: 0.6, max: 1.3, step: 0.01, default: 0.95, unit: "m",
      describe: { de: "Höhe der Haube über dem Boden; sie ist immer höher als die liegenden Kugeln: 0,6 m niedrig, 0,95 m üblich, 1,3 m eine hohe Säule.", en: "Height of the hood above the floor; it always stands higher than the waiting balls: 0.6 m low, 0.95 m usual, 1.3 m a tall column." } },
    track: { type: "number", label: { de: "Schienenhöhe", en: "Rail height" }, min: 0.3, max: 0.65, step: 0.01, default: 0.48, unit: "m",
      describe: { de: "Höhe der Schienen über dem Boden, also wie weit man sich nach einer Kugel bücken muss: 0,3 m niedrig für Kinder, 0,48 m üblich, 0,65 m auf Hüfthöhe.", en: "Height of the rails above the floor, that is how far you bend down for a ball: 0.3 m low for children, 0.48 m usual, 0.65 m at hip height." } },
    ball: { type: "number", label: { de: "Kugelgröße", en: "Ball size" }, min: 0.11, max: 0.22, step: 0.002, default: 0.218, unit: "m",
      describe: { de: "Durchmesser der Kugeln; Schienen und Haube wachsen mit: 0,218 m beim Bowling, 0,126 m Duckpin-Kugeln ohne Grifflöcher, 0,16 m Kegelkugeln.", en: "Diameter of the balls; rails and hood grow with it: 0.218 m in tenpin bowling, 0.126 m duckpin balls without finger holes, 0.16 m skittle balls." } },
    balls: { type: "integer", label: { de: "Kugeln", en: "Balls" }, min: 0, max: 8, default: 4,
      describe: { de: "Wie viele Kugeln auf den Schienen warten, vom Prellbock an aufgereiht; es liegen höchstens so viele, wie auf die Schienen passen: 0 leer, 4 üblich, 8 voll.", en: "How many balls wait on the rails, lined up from the bumper; at most as many lie as fit on the rails: 0 empty, 4 usual, 8 full." } },
    hood: { type: "choice", label: { de: "Haube", en: "Hood" }, options: ["round", "square"], default: "round",
      labels: { round: { de: "rund", en: "Round" }, square: { de: "eckig", en: "Square" } },
      describe: { de: "Form der Haube: oben rund gewölbt wie bei heutigen Rückläufen, oder ein eckiger Kasten wie in alten Bahnen.", en: "Shape of the hood: rounded over the top as on today's returns, or a square box as in old alleys." } },
    dryer: { type: "boolean", label: { de: "Handgebläse", en: "Hand dryer" }, default: true,
      describe: { de: "Ein Gitter auf der Haube, aus dem Luft bläst, damit die Hände vor dem Wurf trocken sind.", en: "A grille on top of the hood that blows air, so the hands are dry before a throw." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#2a3a6a",
      describe: { de: "Farbe von Haube und Sockel: Dunkelblau #2a3a6a, Schwarz #22242a, Rot #9a2a2a, Orange #c8602a.", en: "Colour of the hood and the plinth: dark blue #2a3a6a, black #22242a, red #9a2a2a, orange #c8602a." } },
    ballColour: { type: "color", label: { de: "Kugelfarbe", en: "Ball colour" }, default: "#7a2a9a",
      describe: { de: "Farbe der einen Hälfte der Kugeln: Lila #7a2a9a, Blau #2a5ac8, Schwarz #1e1e24.", en: "Colour of one half of the balls: purple #7a2a9a, blue #2a5ac8, black #1e1e24." } },
    ballColour2: { type: "color", label: { de: "Zweite Kugelfarbe", en: "Second ball colour" }, default: "#d8462a",
      describe: { de: "Farbe der übrigen Kugeln, zufällig verteilt: Rot #d8462a, Grün #2a9a5a, Gelb #e0b02a.", en: "Colour of the other balls, spread at random: red #d8462a, green #2a9a5a, yellow #e0b02a." } },
  },
  presets: {
    alley: { label: { de: "Bowlingcenter", en: "Bowling alley" }, values: { balls: 4 } },
    retro: { label: { de: "Alte Bahn", en: "Retro alley" }, values: { hood: "square", dryer: false, height: 0.8, length: 1.3, colour: "#c8602a", ballColour: "#1e1e24", ballColour2: "#2a5ac8", balls: 3 } },
    duckpin: { label: { de: "Duckpin", en: "Duckpin" }, values: { ball: 0.126, length: 1.1, height: 0.75, track: 0.42, balls: 6, colour: "#22242a", ballColour: "#2a9a5a", ballColour2: "#e0b02a" } },
    kids: { label: { de: "Kinderbahn", en: "Kids' lane" }, values: { track: 0.32, height: 0.7, ball: 0.17, balls: 5, colour: "#9a2a2a", ballColour: "#e0b02a", ballColour2: "#2a5ac8" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 9000, drawCalls: 5 },
  build(p, seed) {
    // The hood and plinth are sheet metal round a frame: drawn solid, an effective density for about 70 kg empty;
    // a bowling ball is about 7 kg at 21.8 cm
    const lack = material("paint", p.colour, 1, 220), stahl = material("metal", "#b8bcc2", 1, 1200);
    const dunkel = material("paint", "#141416", 1, 200, { plain: true });
    const kugeln = [material("plastic", p.ballColour, 1, 1290), material("plastic", p.ballColour2, 1, 1290)];
    const t = new Parts();
    const z = rng(seed);
    const R = p.ball / 2, rr = 0.012, s = 0.69 * R;
    // Heights: the rail axes at yr, the plinth below them, a ball's centre at yb where it lies on both rails
    const yr = p.track, ys = yr - rr - 0.015, yb = yr + Math.sqrt((R + rr) ** 2 - s * s);
    const W = 2 * R + 0.26, Dh = Math.max(0.3, 2 * R + 0.14), H = Math.max(p.height, yb + R + 0.14);
    const z0 = -p.length / 2, zh = z0 + Dh, zf = p.length / 2;

    // The hood: a box, rounded over the top or square, with the dark opening the balls come out of
    if (p.hood === "round") {
      const cb = H - W / 2;
      t.add(lack, rounded(W, cb + 0.02, Dh, 0.015, 0, (cb + 0.02) / 2, z0 + Dh / 2));
      t.add(lack, new CylinderGeometry(W / 2, W / 2, Dh, 28, 1, false, Math.PI / 2, Math.PI).rotateX(Math.PI / 2).translate(0, cb, z0 + Dh / 2));
    } else t.add(lack, rounded(W, H, Dh, 0.03, 0, H / 2, z0 + Dh / 2));
    const ow = 2 * R + 0.07, oh = yb + R + 0.04 - ys;
    t.box(dunkel, ow, oh, 0.002, 0, ys + oh / 2, zh + 0.001);
    // The hand dryer: a steel box on top with dark slots
    if (p.dryer) {
      const dw = Math.min(0.22, W - 0.12), dd = Math.min(0.16, Dh - 0.08), dy = H - (p.hood === "round" ? 0.03 : 0.002);
      t.add(stahl, rounded(dw, 0.05, dd, 0.008, 0, dy + 0.025, z0 + Dh / 2));
      for (let i = 0; i < 5; i++) t.box(dunkel, dw - 0.04, 0.002, 0.012, 0, dy + 0.051, z0 + Dh / 2 + ((i - 2) * (dd - 0.04)) / 4);
    }

    // The plinth under the rails, from the hood to the front, and the bumper plate at its end
    const pl = zf - zh;
    t.add(lack, rounded(Math.max(0.22, 2 * R + 0.06), ys, pl, 0.02, 0, ys / 2, zh + pl / 2 - 0.001));
    const gx = R + 0.02, gy = yb + 0.15 * R, gr = 0.01;
    const bd = 0.03, bh = Math.max(yb + 0.5 * R, gy + 0.03) - ys;
    t.add(stahl, rounded(2 * gx + 0.05, bh, bd, 0.01, 0, ys + bh / 2, zf - bd / 2));
    // A rubber pad where the first ball rests against the bumper
    const pad = 0.012;
    t.box(dunkel, 2 * s, Math.min(0.06, 0.6 * R), pad, 0, yb, zf - bd - pad / 2);
    // Two rails from inside the hood to the bumper, on steel cross bars along the plinth, and a guard rail on each side
    const r0 = zh - 0.03, r1 = zf - bd;
    for (const x of [-s, s]) t.add(stahl, new CylinderGeometry(rr, rr, r1 - r0, 10).rotateX(Math.PI / 2).translate(x, yr, (r0 + r1) / 2));
    const bars = Math.max(2, Math.ceil((r1 - zh) / 0.4) + 1);
    for (let i = 0; i < bars; i++) {
      const bz = zh + 0.03 + ((r1 - zh - 0.06) * i) / (bars - 1);
      t.box(stahl, 2 * s + 0.03, 0.015, 0.03, 0, ys + 0.0075, bz);
      // Posts up to the guard rails that keep the balls on the track
      for (const x of [-gx, gx]) t.post(stahl, 0.008, gy - ys, x, ys, bz, 8);
    }
    for (const x of [-gx, gx]) t.add(stahl, new CylinderGeometry(gr, gr, r1 - zh, 10).rotateX(Math.PI / 2).translate(x, gy, (zh + r1) / 2));

    // The balls, lined up from the bumper, as many as fit outside the hood
    const step = 2 * R + 0.003, vorn = zf - bd - pad - R;
    const n = Math.min(p.balls, Math.max(0, Math.floor((vorn - R - zh) / step) + 1));
    const hoch = new Vector3(0, 1, 0);
    for (let k = 0; k < n; k++) {
      const m = kugeln[(k + (z() < 0.25 ? 1 : 0)) % 2], cz = vorn - k * step;
      t.add(m, new SphereGeometry(R, 24, 14).translate(0, yb, cz));
      // Finger holes (tenpin and skittle balls): a thumb hole and two finger holes, turned towards the top at random
      if (R < 0.07) continue;
      const a = z() * Math.PI * 2, kipp = 0.3 + z() * 0.6;
      const n0 = new Vector3(Math.sin(kipp) * Math.cos(a), Math.cos(kipp), Math.sin(kipp) * Math.sin(a));
      const quer = new Vector3().crossVectors(n0, hoch).normalize(), weiter = new Vector3().crossVectors(quer, n0).normalize();
      const loecher: [Vector3, number][] = [[n0, 0.012 * R / 0.109]];
      for (const sg of [-1, 1]) loecher.push([n0.clone().multiplyScalar(Math.cos(0.5)).addScaledVector(weiter, Math.sin(0.5) * Math.cos(0.22)).addScaledVector(quer, sg * Math.sin(0.22)).normalize(), 0.0095 * R / 0.109]);
      for (const [u, r] of loecher) {
        const g: BufferGeometry = new CircleGeometry(r, 12).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), u));
        const lift = R + (r * r) / (2 * R) + 0.0002;
        t.add(dunkel, g.translate(u.x * lift, yb + u.y * lift, cz + u.z * lift));
      }
    }
    return t.group();
  },
});
