import { CircleGeometry, CylinderGeometry, Quaternion, RingGeometry, SphereGeometry, Vector3, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

// How far the head tilts down (positive) and up (negative), in degrees
const RUNTER = 60, HOCH = 30;

export const studioLight = defineAsset({
  id: "studio-light", category: "props",
  title: { de: "Studiolicht", en: "Studio light" },
  description: {
    de: "Ein Studioblitz auf einem Lampenstativ für Fotostudio, Filmset und Werbeaufnahmen: drei gespreizte Beine mit Streben, ein ausziehbares Rohr und oben ein Blitzkopf mit einer Softbox (quadratisch, schmal als Striplight oder achteckig), einem Schirm oder einem blanken Reflektor, der sich neigen lässt (bewegliches Teil „head“).",
    en: "A studio flash on a light stand for a photo studio, a film set or a product shoot: three splayed legs with braces, a telescopic pole and on top a flash head with a softbox (square, narrow as a strip light or octagonal), an umbrella or a bare reflector that tilts (movable part \"head\").",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.2, max: 3, step: 0.01, default: 1.9, unit: "m",
      describe: { de: "Höhe des Neigegelenks über dem Boden: 1,2 m für ein Licht von unten, 1,9 m üblich auf Kopfhöhe, 2,6 m für ein Haarlicht von oben, 3 m ganz ausgezogen.", en: "Height of the tilt joint above the floor: 1.2 m for a light from below, 1.9 m usual at head height, 2.6 m for a hair light from above, 3 m fully extended." } },
    spread: { type: "number", label: { de: "Standbreite", en: "Leg spread" }, min: 0.6, max: 1.4, step: 0.01, default: 0.9, unit: "m",
      describe: { de: "Durchmesser des Kreises, auf dem die drei Füße stehen: 0,6 m ein leichtes Reisestativ, 0,9 m üblich, 1,4 m ein schweres Stativ für große Lichtformer.", en: "Diameter of the circle the three feet stand on: 0.6 m a light travel stand, 0.9 m usual, 1.4 m a heavy stand for large light shapers." } },
    head: { type: "choice", label: { de: "Lichtformer", en: "Light shaper" }, options: ["softbox", "umbrella", "reflector"], default: "softbox",
      labels: { softbox: { de: "Softbox", en: "softbox" }, umbrella: { de: "Schirm", en: "umbrella" }, reflector: { de: "Reflektor", en: "reflector" } },
      describe: { de: "Softbox: ein Stoffkasten mit weißer Frontscheibe für weiches Licht; Schirm: der Blitz leuchtet nach hinten in einen Schirm, der das Licht zurückwirft; Reflektor: eine offene Metallschale, ab 0,4 m mit einem Prallteller davor wie ein Beauty-Dish.", en: "Softbox: a fabric box with a white front panel for soft light; umbrella: the flash fires backwards into an umbrella that throws the light back; reflector: an open metal bowl, from 0.4 m with a deflector plate in front like a beauty dish." } },
    size: { type: "number", label: { de: "Größe", en: "Size" }, min: 0.2, max: 1.5, step: 0.01, default: 0.8, unit: "m",
      describe: { de: "Breite der Softbox vorn oder Durchmesser von Schirm und Reflektor (der Reflektor höchstens 0,7 m): 0,2 m ein Normalreflektor, 0,55 m ein Beauty-Dish, 0,8 m eine übliche Softbox, 1,5 m eine große Softbox für ganze Personen.", en: "Width of the softbox front, or diameter of the umbrella and the reflector (the reflector at most 0.7 m): 0.2 m a standard reflector, 0.55 m a beauty dish, 0.8 m a usual softbox, 1.5 m a large softbox for full-length portraits." } },
    box: { type: "choice", label: { de: "Softboxform", en: "Softbox shape" }, options: ["square", "strip", "octa"], default: "square",
      labels: { square: { de: "quadratisch", en: "square" }, strip: { de: "Striplight", en: "strip" }, octa: { de: "achteckig", en: "octagonal" } },
      describe: { de: "Form der Softbox (nur bei der Softbox): quadratisch, schmal und hoch als Striplight (ein Drittel so breit wie hoch) oder achteckig als Octabox.", en: "Shape of the softbox (softbox only): square, narrow and tall as a strip light (a third as wide as tall), or octagonal as an octabox." } },
    colour: { type: "color", label: { de: "Stativ", en: "Stand" }, default: "#1d1d1f",
      describe: { de: "Farbe von Stativ und Rohr: Schwarz #1d1d1f üblich, Alu #a9adb2.", en: "Colour of the stand and the pole: black #1d1d1f usual, aluminium #a9adb2." } },
    front: { type: "color", label: { de: "Frontscheibe", en: "Diffuser" }, default: "#f4f2ec",
      describe: { de: "Farbe der Frontscheibe der Softbox und der Innenseite des Schirms: Weiß #f4f2ec, Silber #c9ccd0 bei einem Silberschirm, Gold #d8b46a bei einem Goldschirm.", en: "Colour of the softbox's front panel and the inside of the umbrella: white #f4f2ec, silver #c9ccd0 for a silver umbrella, gold #d8b46a for a gold umbrella." } },
  },
  presets: {
    "key-light": { label: { de: "Hauptlicht", en: "Key light" }, values: { head: "softbox", box: "square", size: 0.9, height: 1.9 } },
    "strip-light": { label: { de: "Striplight", en: "Strip light" }, values: { head: "softbox", box: "strip", size: 1.2, height: 2 } },
    octabox: { label: { de: "Octabox", en: "Octabox" }, values: { head: "softbox", box: "octa", size: 1.2, height: 2.2, spread: 1.1 } },
    umbrella: { label: { de: "Schirmlicht", en: "Umbrella light" }, values: { head: "umbrella", size: 1, height: 1.8, front: "#c9ccd0" } },
    "hair-light": { label: { de: "Haarlicht", en: "Hair light" }, values: { head: "reflector", size: 0.22, height: 2.6, spread: 1 } },
    "beauty-dish": { label: { de: "Beauty-Dish", en: "Beauty dish" }, values: { head: "reflector", size: 0.55, height: 1.8, colour: "#a9adb2" } },
  },
  rig: { head: { label: { de: "Kopf", en: "Head" }, type: "rotate", axis: [1, 0, 0], min: -HOCH, max: RUNTER } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 4000, drawCalls: 5 },
  build(p) {
    const t = new Parts();
    // Tubes drawn solid but thin-walled; the light shaper is fabric or thin sheet around air
    const gestell = material("metal", p.colour, 1, 2500), schwarz = material("plastic", "#202023", 1, 300);
    const scheibe = material("plastic", p.front, 1, 300, { plain: true }), blank = material("metal", "#d7d9dc", 2, 300);
    const H = p.height, yo = 0.09;

    // Three legs from a collar on the pole, braces from a lower collar to the middle of each leg
    const yc = Math.min(0.62, 0.3 * H), yb = 0.42 * yc, rf = p.spread / 2;
    const y1 = yc + 0.4 * (H - yc), y2 = yc + 0.72 * (H - yc), top = H - 0.03;
    t.add(gestell, new CylinderGeometry(0.016, 0.016, y1 - (yb - 0.03), 12).translate(0, (y1 + yb - 0.03) / 2, 0));
    t.add(gestell, new CylinderGeometry(0.013, 0.013, y2 - (y1 - 0.1), 12).translate(0, (y2 + y1 - 0.1) / 2, 0));
    t.add(gestell, new CylinderGeometry(0.0105, 0.0105, top - (y2 - 0.1), 12).translate(0, (top + y2 - 0.1) / 2, 0));
    for (const y of [y1, y2]) {
      // A clamp at each joint of the pole: a collar and a knob to the right
      t.add(gestell, turned([[0.001, y - 0.035], [0.022, y - 0.035], [0.022, y], [0.001, y]], 14));
      t.add(gestell, new CylinderGeometry(0.005, 0.005, 0.04, 6).rotateZ(Math.PI / 2).translate(0.04, y - 0.017, 0));
      t.add(gestell, new CylinderGeometry(0.014, 0.014, 0.012, 10).rotateZ(Math.PI / 2).translate(0.064, y - 0.017, 0));
    }
    t.add(gestell, turned([[0.001, yc - 0.03], [0.026, yc - 0.03], [0.026, yc + 0.012], [0.001, yc + 0.012]], 14));
    t.add(gestell, turned([[0.001, yb - 0.02], [0.024, yb - 0.02], [0.024, yb + 0.012], [0.001, yb + 0.012]], 14));
    for (let i = 0; i < 3; i++) {
      const w = (i / 3) * Math.PI * 2 + Math.PI;
      const oben = new Vector3(Math.sin(w) * 0.024, yc - 0.01, Math.cos(w) * 0.024), unten = new Vector3(Math.sin(w) * rf, 0.012, Math.cos(w) * rf);
      t.add(gestell, rod(oben, unten, 0.009));
      t.add(gestell, new CylinderGeometry(0.014, 0.017, 0.024, 10).translate(unten.x, 0.012, unten.z));
      t.add(gestell, rod(new Vector3(Math.sin(w) * 0.022, yb, Math.cos(w) * 0.022), oben.clone().lerp(unten, 0.5), 0.0055));
    }
    // The spigot: a collar on top of the pole that the tilt joint sits on
    t.add(gestell, turned([[0.001, top - 0.03], [0.018, top - 0.03], [0.018, top], [0.001, top]], 14));

    // The head turns about the joint; for the umbrella, tilting up is limited so the rim stays behind the pole
    const R = p.size / 2, zr = 0.12 + 0.2 * R;
    const hoch = p.head === "umbrella" ? Math.min(HOCH, Math.floor((Math.atan((zr - 0.04) / R) * 180) / Math.PI)) : HOCH;
    // Tilting down stops before the lowest edge of the shaper comes within 0.12 m of the leg collar
    const rand: [number, number][] = p.head === "softbox" ? [[yo - R, 0.26 + 0.32 * p.size]]
      : p.head === "umbrella" ? [[yo - R, -zr], [yo + R, -zr], [yo - 0.075, 0.3]] : [[yo - Math.min(p.size, 0.7) / 2, 0.22]];
    const tiefster = (a: number) => Math.min(...rand.map(([y, z]) => y * Math.cos((a * Math.PI) / 180) - z * Math.sin((a * Math.PI) / 180)));
    let runter = RUNTER;
    while (runter > 0 && H + tiefster(runter) < yc + 0.12) runter--;
    const k = t.moving("head", 0, H, 0, { min: -hoch, max: runter });
    // The tilt block with its knob, and a post up to the flash
    k.add(gestell, new CylinderGeometry(0.03, 0.03, 0.05, 14).rotateZ(Math.PI / 2).translate(0, H, 0));
    k.add(gestell, new CylinderGeometry(0.007, 0.007, 0.05, 8).rotateZ(Math.PI / 2).translate(0.05, H, 0));
    k.add(gestell, turned([[0.001, 0], [0.024, 0], [0.026, 0.008], [0.026, 0.02], [0.012, 0.026], [0.001, 0.026]], 12).rotateZ(-Math.PI / 2).translate(0.075, H, 0));
    k.add(gestell, new CylinderGeometry(0.012, 0.012, yo - 0.05, 10).translate(0, H + 0.02 + (yo - 0.05) / 2, 0));
    const yk = H + yo;

    // The flash: a body along z with a round front where the tube sits, facing `vorn` (+1 forward, −1 back)
    const blitz = (z0: number, vorn: number) => {
      const r = 0.062, l = 0.2, mitte = z0 - vorn * l / 2;
      k.add(schwarz, turned([[0.001, -l / 2], [r - 0.008, -l / 2], [r, -l / 2 + 0.008], [r, l / 2 - 0.008], [r - 0.008, l / 2], [0.001, l / 2]], 18).rotateX(Math.PI / 2).translate(0, yk, mitte));
      k.add(schwarz, new CylinderGeometry(0.014, 0.014, 0.05, 8).translate(0, yk - r - 0.012, mitte));
      k.add(scheibe, new SphereGeometry(0.026, 12, 6).translate(0, yk, z0));
    };

    if (p.head === "softbox") {
      // A fabric box from a speed ring at the back to the front panel, with a black rim round the panel
      const n = p.box === "octa" ? 8 : 4, dreh = p.box === "octa" ? Math.PI / 8 : Math.PI / 4;
      const rv = p.box === "octa" ? R / Math.cos(Math.PI / 8) : R * Math.SQRT2, rh = p.box === "octa" ? 0.13 : 0.1 * Math.SQRT2;
      const sx = p.box === "strip" ? 1 / 3 : 1, z0 = 0.04, tief = 0.22 + 0.32 * p.size, z1 = z0 + tief;
      const form = (g: BufferGeometry) => g.scale(sx, 1, 1).translate(0, yk, 0);
      k.add(schwarz, form(new CylinderGeometry(rv, rh, tief, n, 1, true).rotateY(dreh).rotateX(Math.PI / 2).translate(0, 0, (z0 + z1) / 2)));
      k.add(schwarz, form(new CylinderGeometry(rv + 0.012, rv + 0.012, 0.05, n, 1, true).rotateY(dreh).rotateX(Math.PI / 2).translate(0, 0, z1 - 0.015)));
      k.add(schwarz, form(new RingGeometry(rv - 0.02, rv + 0.012, n, 1, dreh).translate(0, 0, z1 + 0.01)));
      k.add(scheibe, form(new CircleGeometry(rv - 0.02, n, dreh).translate(0, 0, z1 + 0.004)));
      k.add(schwarz, form(new CircleGeometry(rh, n, dreh).rotateY(Math.PI).translate(0, 0, z0)));
      k.add(gestell, turned([[0.001, 0], [0.1, 0], [0.1, 0.03], [0.001, 0.03]], 18).rotateX(Math.PI / 2).translate(0, yk, z0 - 0.03));
      blitz(z0, 1);
    } else if (p.head === "umbrella") {
      // The flash fires back into the umbrella: a shallow eight-panel dome, white or silver inside and black outside
      const dd = 0.32 * R, prof: [number, number][] = [];
      for (let i = 0; i <= 6; i++) { const r = R * (1 - i / 6); prof.push([Math.max(0.001, r), dd * (1 - (r / R) ** 2)]); }
      const schirm = (pr: [number, number][], m = 0) => turned(pr, 8).translate(0, m, 0).rotateX(-Math.PI / 2).translate(0, yk, -zr);
      k.add(scheibe, schirm([...prof].reverse()));
      k.add(schwarz, schirm(prof, 0.006));
      // The shaft from the tip through the flash's umbrella holder, and the tip behind the dome
      k.add(gestell, rod(new Vector3(0, yk - 0.075, -zr - dd - 0.06), new Vector3(0, yk - 0.075, 0.3), 0.004));
      blitz(0.02, -1);
      // The flash sits in front of the joint, its body from 0.02 to 0.22
      k.add(gestell, new CylinderGeometry(0.012, 0.012, 0.02, 8).translate(0, yk - 0.07, 0.12));
    } else {
      // A bare metal bowl, black outside and bright inside; from 0.4 m wide a deflector plate on a rod in front
      const D = Math.min(p.size, 0.7), r0 = 0.066, L = D >= 0.4 ? 0.14 : 0.08 + 0.45 * D, z0 = 0.04, prof: [number, number][] = [];
      for (let i = 0; i <= 6; i++) { const s = i / 6; prof.push([r0 + (D / 2 - r0) * s, z0 + L * Math.sqrt(s)]); }
      const schale = (pr: [number, number][], dr = 0) => turned(pr.map(([r, z]) => [r + dr, z] as [number, number]), 24).rotateX(Math.PI / 2).translate(0, yk, 0);
      k.add(blank, schale([...prof].reverse()));
      k.add(schwarz, schale(prof, 0.003));
      k.add(schwarz, turned([[D / 2 - 0.004, z0 + L - 0.004], [D / 2 + 0.008, z0 + L - 0.004], [D / 2 + 0.008, z0 + L + 0.004], [D / 2 - 0.004, z0 + L + 0.004]], 24).rotateX(Math.PI / 2).translate(0, yk, 0));
      if (D >= 0.4) {
        const zd = z0 + 0.6 * L;
        k.add(gestell, rod(new Vector3(0, yk, z0), new Vector3(0, yk, zd), 0.004));
        k.add(blank, turned([[0.001, zd - 0.004], [0.06, zd - 0.004], [0.065, zd], [0.06, zd + 0.004], [0.001, zd + 0.004]], 20).rotateX(Math.PI / 2).translate(0, yk, 0));
      }
      blitz(z0, 1);
    }
    return t.group();
  },
});

/** A round rod of radius r from a to b. */
function rod(a: Vector3, b: Vector3, r: number): BufferGeometry {
  const achse = b.clone().sub(a);
  const g = new CylinderGeometry(r, r, achse.length(), 8);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), achse.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}
