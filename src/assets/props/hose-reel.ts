import { BufferGeometry, CylinderGeometry, Quaternion, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

// A round rod from a to b with radius r
const rohr = (a: Vector3, b: Vector3, r: number, seg = 10): BufferGeometry => {
  const d = new Vector3().subVectors(b, a);
  const g = new CylinderGeometry(r, r, d.length(), seg);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
};

export const hoseReel = defineAsset({
  id: "hose-reel", category: "props",
  title: { de: "Schlauchhaspel", en: "Hose reel" },
  description: {
    de: "Ein fahrbarer Schlauchwagen der Feuerwehr: zwei Speichenräder, dazwischen auf der Achse der aufgewickelte Schlauch, ein Bügel zum Ziehen mit Griff und eine Stütze, auf der er steht. Das freie Schlauchende hängt vorn mit seiner Kupplung herab. Für Feuerwachen, Gerätehäuser, Höfe und Übungsplätze.",
    en: "A fire brigade hose cart: two spoked wheels with the wound hose on the axle between them, a frame to pull it with a grip and a stand it rests on. The free end of the hose hangs down at the front with its coupling. For fire stations, equipment sheds, yards and training grounds.",
  },
  params: {
    wheel: { type: "number", label: { de: "Radradius", en: "Wheel radius" }, min: 0.3, max: 0.7, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Radius der Räder: 0,3 m eine kleine Haspel für den Hof, 0,5 m üblich, 0,7 m ein großer alter Schlauchwagen.", en: "Radius of the wheels: 0.3 m a small reel for a yard, 0.5 m usual, 0.7 m a large old hose cart." } },
    track: { type: "number", label: { de: "Spurweite", en: "Track" }, min: 0.4, max: 0.9, step: 0.01, default: 0.6, unit: "m",
      describe: { de: "Abstand der Räder und damit Breite der Schlauchrolle: 0,4 m schmal, 0,6 m üblich, 0,9 m breit.", en: "Distance between the wheels and so the width of the hose roll: 0.4 m narrow, 0.6 m usual, 0.9 m wide." } },
    fill: { type: "number", label: { de: "Füllung", en: "Fill" }, min: 0.2, max: 1, step: 0.05, default: 0.8,
      describe: { de: "Wie viel Schlauch aufgewickelt ist: 0,2 fast leer, nur ein paar Lagen auf der Trommel, 0,8 üblich, 1 bis knapp unter die Felgen voll.", en: "How much hose is wound on: 0.2 nearly empty, only a few layers on the drum, 0.8 usual, 1 full to just below the rims." } },
    hose: { type: "number", label: { de: "Schlauchdicke", en: "Hose size" }, min: 0.04, max: 0.08, step: 0.005, default: 0.06, unit: "m",
      describe: { de: "Dicke des Schlauchs: 0,04 m ein dünner Schlauch, 0,06 m ein üblicher Feuerwehrschlauch, 0,08 m ein dicker Zubringerschlauch.", en: "Thickness of the hose: 0.04 m a thin hose, 0.06 m a usual fire hose, 0.08 m a thick supply hose." } },
    handle: { type: "number", label: { de: "Bügellänge", en: "Handle length" }, min: 0.6, max: 1.4, step: 0.05, default: 1, unit: "m",
      describe: { de: "Wie weit der Bügel von der Achse nach vorn reicht: 0,6 m kurz, 1 m üblich, 1,4 m lang.", en: "How far the handle frame reaches forward from the axle: 0.6 m short, 1 m usual, 1.4 m long." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#b8261e",
      describe: { de: "Lack von Rädern und Gestell: Feuerwehrrot #b8261e, Dunkelrot #7a1c18, Gelb #d8a820, Grün #2e5a34.", en: "Paint of the wheels and the frame: fire red #b8261e, dark red #7a1c18, yellow #d8a820, green #2e5a34." } },
    hoseColour: { type: "color", label: { de: "Schlauchfarbe", en: "Hose colour" }, default: "#e4dcc4",
      describe: { de: "Farbe des Schlauchs: Leinen #e4dcc4, Gummirot #a83020, Gelb #d8b030, Gartengrün #3a7a3a.", en: "Colour of the hose: linen #e4dcc4, red rubber #a83020, yellow #d8b030, garden green #3a7a3a." } },
  },
  presets: {
    brigade: { label: { de: "Feuerwehr", en: "Fire brigade" }, values: { wheel: 0.5, track: 0.6 } },
    old: { label: { de: "Alter Schlauchwagen", en: "Old hose cart" }, values: { wheel: 0.66, track: 0.75, handle: 1.3, hose: 0.065, colour: "#7a1c18" } },
    yard: { label: { de: "Hofhaspel", en: "Yard reel" }, values: { wheel: 0.32, track: 0.45, handle: 0.7, hose: 0.045, fill: 0.6, colour: "#2e5a34", hoseColour: "#3a7a3a" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p) {
    // Drawn solid, the reel is mostly air between the spokes and in the hose: about 60 kg with a full hose
    const lack = material("paint", p.colour, 1, 120), schlauch = material("plastic", p.hoseColour, 1, 250);
    const dunkel = material("metal", "#2a2a2a", 1, 400), messing = material("metal", "#b8913a");
    const t = new Parts(), R = p.wheel, hd = p.hose;
    // Wheels at ±xw, the frame's arms just outside them at ±xa; the axle at height R
    const xw = p.track / 2 + 0.02, xa = xw + 0.05;
    // Hose roll on a drum of radius rc, its outer radius ro grows with the fill up to just below the rims
    const rc = Math.max(0.08, 0.25 * R), ro = rc + p.fill * (0.8 * R - rc);
    // A ring about the x axis: inner radius a, outer radius b, width w, at x
    const ring = (a: number, b: number, w: number, x: number) =>
      turned([[a, -w / 2], [b, -w / 2], [b, w / 2], [a, w / 2], [a, -w / 2]], 40).rotateZ(Math.PI / 2).translate(x, R, 0);
    // The roll: one rounded ridge per turn of hose across its width
    const breite = 2 * xw - 0.05, n = Math.max(3, Math.floor(breite / hd)), pitch = breite / n, tief = 0.35 * Math.min(hd, pitch);
    const profil: [number, number][] = [[rc, -breite / 2], [ro - tief, -breite / 2]];
    for (let i = 0; i < n; i++) for (let k = 1; k <= 6; k++) {
      const th = (k / 6) * Math.PI;
      profil.push([ro - tief + tief * Math.sin(th), -breite / 2 + pitch * i + (pitch / 2) * (1 - Math.cos(th))]);
    }
    profil.push([rc, breite / 2]);
    t.add(schlauch, turned(profil, 36).rotateZ(Math.PI / 2).translate(0, R, 0));
    t.add(lack, ring(0.001, rc, breite, 0));
    // The axle through both wheels and the frame
    t.add(dunkel, rohr(new Vector3(-xa - 0.03, R, 0), new Vector3(xa + 0.03, R, 0), 0.018, 12));
    // Wheels: a dark tyre on a painted rim, ten spokes and a hub
    const ri = R - 0.014 - 0.025;
    for (const s of [-1, 1]) {
      const x = s * xw;
      t.add(dunkel, ring(R - 0.014, R, 0.045, x));
      t.add(lack, ring(ri, R - 0.014, 0.035, x));
      t.add(lack, turned([[0.001, -0.05], [0.045, -0.05], [0.055, -0.02], [0.055, 0.02], [0.045, 0.05], [0.001, 0.05]], 16).rotateZ(Math.PI / 2).translate(x, R, 0));
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
        t.add(lack, rohr(new Vector3(x, R + 0.045 * sn, 0.045 * c), new Vector3(x, R + (ri + 0.005) * sn, (ri + 0.005) * c), 0.011, 8));
      }
    }
    // Frame: two arms from the axle ends forward and up to a crossbar with a grip, a brace in front of the roll
    const L = p.handle, hh = Math.max(0.85, R + 0.3), y = (z: number) => R + ((hh - R) * z) / L;
    for (const s of [-1, 1]) {
      t.add(lack, rohr(new Vector3(s * xa, R, 0), new Vector3(s * xa, hh, L), 0.02, 10));
      t.add(lack, ring(0.001, 0.035, 0.05, s * xa));
    }
    t.add(lack, rohr(new Vector3(-xa - 0.02, hh, L), new Vector3(xa + 0.02, hh, L), 0.02, 10));
    t.add(dunkel, rohr(new Vector3(-0.2, hh, L), new Vector3(0.2, hh, L), 0.028, 12));
    // The brace sits along the arms just clear of the roll, never past the grip
    const arm = Math.hypot(L, hh - R), zb = (L / arm) * Math.min(0.9 * arm, Math.max(ro + 0.05, 0.3 * arm));
    t.add(lack, rohr(new Vector3(-xa, y(zb), zb), new Vector3(xa, y(zb), zb), 0.016, 8));
    // Stand: a leg from each arm down to a foot bar on the floor
    const zs = 0.6 * L;
    for (const s of [-1, 1]) t.add(lack, rohr(new Vector3(s * xa, y(zs), zs), new Vector3(s * xa, 0.03, zs), 0.018, 10));
    t.add(lack, rohr(new Vector3(-xa - 0.03, 0.02, zs), new Vector3(xa + 0.03, 0.02, zs), 0.02, 10));
    // The free end hangs down the front of the roll to a coupling with its claws
    const zh = ro + 0.3 * hd, xh = 0.25 * p.track, yk = 0.1;
    t.add(schlauch, rohr(new Vector3(xh, R, zh), new Vector3(xh, yk + 0.05, zh), hd / 2, 12));
    t.add(messing, turned([[0.001, yk - 0.05], [0.4 * hd, yk - 0.05], [0.55 * hd, yk - 0.03], [0.65 * hd, yk - 0.03], [0.65 * hd, yk + 0.02], [0.55 * hd, yk + 0.02], [0.55 * hd, yk + 0.06], [0.001, yk + 0.06]], 16).translate(xh, 0, zh));
    for (const s of [-1, 1]) t.add(messing, rohr(new Vector3(xh + s * 0.65 * hd, yk - 0.01, zh), new Vector3(xh + s * 0.85 * hd, yk - 0.01, zh), 0.008, 6));
    return t.group();
  },
});
