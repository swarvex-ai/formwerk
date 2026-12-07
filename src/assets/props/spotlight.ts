import { BoxGeometry, CylinderGeometry, Quaternion, Vector3, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

// The head tilts between 40° below and 60° above the horizon
const TIEF = -40, HOCH = 60;

export const spotlight = defineAsset({
  id: "spotlight", category: "props",
  title: { de: "Scheinwerfer", en: "Spotlight" },
  description: {
    de: "Ein Bühnenscheinwerfer für Theater, Filmsets und Konzerte: ein Lampengehäuse mit leuchtender Linse in einem Bügel auf einem Stativ oder einer runden Bodenplatte, als Stufenlinse mit Torblenden, als langer Profilscheinwerfer mit Blendschiebern oder als runde PAR-Kanne; der Kopf neigt sich als bewegliches Teil „head“ von 40° nach unten bis 60° nach oben.",
    en: "A stage spotlight for theatres, film sets and concerts: a lamp housing with a glowing lens in a yoke on a tripod or a round floor base, as a Fresnel with barn doors, as a long profile spot with shutters or as a round PAR can; the head tilts as the movable part \"head\" from 40° down to 60° up.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1, max: 2.4, step: 0.01, default: 1.6, unit: "m",
      describe: { de: "Höhe der Kippachse über dem Boden: 1 m ein niedriges Licht am Bühnenrand, 1,6 m üblich auf einem Stativ, 2,4 m hoch ausgezogen über den Köpfen.", en: "Height of the tilt axis above the floor: 1 m a low light at the edge of the stage, 1.6 m usual on a tripod, 2.4 m extended high above the heads." } },
    size: { type: "number", label: { de: "Linse", en: "Lens" }, min: 0.1, max: 0.3, step: 0.01, default: 0.16, unit: "m",
      describe: { de: "Durchmesser der Linse vorn: 0,1 m ein kleiner Scheinwerfer, 0,16 m üblich auf kleinen Bühnen, 0,3 m ein großer Scheinwerfer für Film oder Verfolger.", en: "Diameter of the front lens: 0.1 m a small light, 0.16 m usual on small stages, 0.3 m a large light for film or a follow spot." } },
    type: { type: "choice", label: { de: "Bauart", en: "Type" }, options: ["fresnel", "profile", "par"], default: "fresnel",
      labels: { fresnel: { de: "Stufenlinse", en: "Fresnel" }, profile: { de: "Profilscheinwerfer", en: "Profile spot" }, par: { de: "PAR-Kanne", en: "PAR can" } },
      describe: { de: "Stufenlinse: ein kurzes Gehäuse mit Kühlrippen für weiches Licht; Profilscheinwerfer: ein dickes Lampenhaus hinten und ein langes Linsenrohr mit vier Blendschiebern für scharfe Kegel; PAR-Kanne: eine schlichte runde Dose.", en: "Fresnel: a short housing with cooling fins for soft light; profile spot: a bulky lamp house at the back and a long lens tube with four shutters for sharp beams; PAR can: a plain round can." } },
    tilt: { type: "number", label: { de: "Neigung", en: "Tilt" }, min: -30, max: 40, step: 1, default: -10, unit: "°",
      describe: { de: "Wohin der Kopf in der Ruhestellung zeigt: −30° steil nach unten auf die Bühne, −10° üblich auf Schauspieler, 0° waagerecht, 40° von unten nach oben.", en: "Where the head points at rest: −30° steeply down at the stage, −10° usual at actors, 0° level, 40° from below upwards." } },
    barnDoors: { type: "boolean", label: { de: "Torblenden", en: "Barn doors" }, default: true,
      describe: { de: "Vier aufgeklappte Blechklappen vor der Linse, die das Licht seitlich begrenzen (bei Stufenlinse und PAR-Kanne; der Profilscheinwerfer hat Blendschieber); aus: nur der Farbfilterrahmen.", en: "Four sheet-metal flaps opened out in front of the lens that cut the light at the sides (on the Fresnel and the PAR can; the profile spot has shutters); off: only the gel frame." } },
    stand: { type: "choice", label: { de: "Gestell", en: "Stand" }, options: ["tripod", "base"], default: "tripod",
      labels: { tripod: { de: "Stativ", en: "Tripod" }, base: { de: "Bodenplatte", en: "Floor base" } },
      describe: { de: "Stativ: ein ausziehbares Rohr auf drei gespreizten Beinen mit Streben; Bodenplatte: ein Rohr auf einer schweren runden Platte.", en: "Tripod: a telescopic pole on three splayed legs with braces; floor base: a pole on a heavy round plate." } },
    colour: { type: "color", label: { de: "Gehäuse", en: "Housing" }, default: "#1d1e21",
      describe: { de: "Farbe von Gehäuse und Gestell: Schwarz #1d1e21 wie im Theater, Silber #a9adb2 wie beim Film, Weiß #e4e2dc.", en: "Colour of the housing and the stand: black #1d1e21 as in a theatre, silver #a9adb2 as on a film set, white #e4e2dc." } },
    gel: { type: "color", label: { de: "Lichtfarbe", en: "Light colour" }, default: "#ffe4a8",
      describe: { de: "Farbe der leuchtenden Linse mit Farbfilter: warmes Weiß #ffe4a8, kaltes Weiß #eef4ff, Bernstein #ffa640, Blau #4f7fe0, Rot #e0403a.", en: "Colour of the glowing lens with its gel: warm white #ffe4a8, cool white #eef4ff, amber #ffa640, blue #4f7fe0, red #e0403a." } },
  },
  presets: {
    "follow-spot": { label: { de: "Verfolger", en: "Follow spot" }, values: { type: "profile", size: 0.26, height: 1.5, tilt: -5, gel: "#eef4ff" } },
    "floor-par": { label: { de: "PAR am Boden", en: "Floor PAR" }, values: { type: "par", stand: "base", size: 0.2, height: 1, tilt: 30, barnDoors: false, gel: "#4f7fe0" } },
    "film-fresnel": { label: { de: "Filmlicht", en: "Film light" }, values: { type: "fresnel", size: 0.28, height: 2, tilt: -15, colour: "#a9adb2", gel: "#ffe4a8" } },
  },
  rig: { head: { label: { de: "Kopf", en: "Head" }, type: "rotate", axis: [-1, 0, 0], min: TIEF, max: HOCH } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 4000, drawCalls: 3 },
  build(p) {
    const t = new Parts();
    // The stand and the yoke are tubes and flat bar; the housing is thin sheet metal drawn solid
    const gestell = material("metal", p.colour, 1, 2500), blech = material("metal", p.colour, 1, 500);
    const linse = material("glow", p.gel, 1, 2500);
    const H = p.height, D = p.size, th = (p.tilt * Math.PI) / 180;

    // The head, built along +z about the tilt axis at the origin: back end b behind it, front f ahead
    const kopf = t.moving("head", 0, H, 0, { min: TIEF - p.tilt, max: HOCH - p.tilt });
    const lage = (g: BufferGeometry) => g.rotateX(-th).translate(0, H, 0);
    const laengs = (profil: [number, number][], seg: number) => turned(profil, seg).rotateX(Math.PI / 2);
    let b: number, f: number, rv: number, ra: number, rmax: number;
    if (p.type === "profile") {
      // Lamp house behind the axis, the gate with four shutter handles at the axis, the lens tube in front
      const rh = 0.6 * D + 0.04, rb = 0.5 * D + 0.02, lh = 0.8 * D + 0.1;
      b = lh; f = 1.5 * D + 0.12; rv = rb; ra = rb + 0.015; rmax = rh;
      const huelle: [number, number][] = [[0.001, -b]];
      for (let i = 1; i <= 5; i++) { const a = (i / 5) * (Math.PI / 2); huelle.push([rh * Math.sin(a), -b + 0.35 * lh * (1 - Math.cos(a))]); }
      huelle.push([rh, -0.06], [ra, -0.015], [ra, 0.03], [rb, 0.03], [rb, f * 0.6], [rb + 0.006, f * 0.6], [rb + 0.006, f * 0.6 + 0.015], [rb, f * 0.6 + 0.015], [rb, f - 0.015], [rb + 0.008, f - 0.015], [rb + 0.008, f], [rb - 0.01, f], [rb - 0.01, f - 0.012]);
      kopf.add(blech, lage(laengs(huelle, 28)));
      // Shutter handles stick out of the gate at 45°, each with a round grip
      for (let i = 0; i < 4; i++) {
        const w = Math.PI / 4 + (i * Math.PI) / 2, l = 0.05;
        const g = new CylinderGeometry(0.004, 0.004, l, 6).translate(0, ra + l / 2 - 0.004, 0.008);
        kopf.add(blech, lage(g.rotateZ(w)));
        kopf.add(blech, lage(new CylinderGeometry(0.009, 0.009, 0.016, 10).translate(0, ra + l, 0.008).rotateZ(w)));
      }
      // A focus knob under the lens tube
      kopf.add(blech, lage(new CylinderGeometry(0.012, 0.012, 0.03, 10).translate(0, -rb - 0.012, f * 0.35)));
    } else if (p.type === "par") {
      // A plain can with a rounded back and a lip at the front
      const r = 0.55 * D + 0.03, L = D + 0.12;
      b = 0.55 * L; f = 0.45 * L; rv = r; ra = r; rmax = r + 0.012;
      kopf.add(blech, lage(laengs([[0.001, -b - 0.03], [r * 0.6, -b - 0.025], [r * 0.88, -b - 0.008], [r, -b + 0.015], [r, f - 0.015], [r + 0.012, f - 0.015], [r + 0.012, f], [r - 0.006, f], [r - 0.006, f - 0.01]], 28)));
      b += 0.03;
    } else {
      // Fresnel: a short housing with cooling fins round its back half and a stepped rim at the front
      const r = 0.6 * D + 0.025, L = 1.4 * D + 0.12;
      b = 0.5 * L; f = 0.5 * L; rv = r; ra = r; rmax = r + 0.008;
      const huelle: [number, number][] = [[0.001, -b], [r * 0.75, -b], [r * 0.95, -b + 0.012], [r, -b + 0.03]];
      for (let i = 0; i < 4; i++) { const z = -b + 0.045 + i * 0.03; huelle.push([r, z], [r + 0.008, z], [r + 0.008, z + 0.012], [r, z + 0.012]); }
      huelle.push([r, f - 0.025], [r + 0.008, f - 0.02], [r + 0.008, f], [r - 0.012, f], [r - 0.012, f - 0.012]);
      kopf.add(blech, lage(laengs(huelle, 28)));
      // A carrying handle across the top
      kopf.add(blech, lage(new BoxGeometry(0.014, 0.008, 0.6 * L).translate(0, r + 0.035, -0.05 * L)));
      for (const z of [-0.33 * L, 0.23 * L]) kopf.add(blech, lage(new BoxGeometry(0.012, 0.04, 0.012).translate(0, r + 0.015, z)));
    }
    // The lens: a glowing dome set into the front rim
    const rl = rv - 0.01, zl = f - 0.014;
    kopf.add(linse, lage(laengs([[0.001, zl - 0.004], [rl, zl - 0.004], [rl, zl], [rl * 0.6, zl + 0.006], [0.001, zl + 0.008]], 24)));
    // Gel frame: a square frame on the front rim
    const s = rv + 0.02, wr = 0.012, zf = f + wr / 2;
    for (const k of [-1, 1]) {
      kopf.add(blech, lage(new BoxGeometry(2 * s, wr, wr).translate(0, k * (s - wr / 2), zf)));
      kopf.add(blech, lage(new BoxGeometry(wr, 2 * s - 2 * wr, wr).translate(k * (s - wr / 2), 0, zf)));
    }
    if (p.barnDoors && p.type !== "profile") {
      // Four flaps hinged on the frame's front edges, opened out: wide ones top and bottom, narrower ones at the sides
      const zt = f + wr, lw = 0.9 * s, ls = 0.6 * s, a = (35 * Math.PI) / 180, as = (25 * Math.PI) / 180;
      for (const k of [-1, 1]) {
        kopf.add(blech, lage(new BoxGeometry(2 * s, 0.003, lw).translate(0, 0, lw / 2).rotateX(-k * a).translate(0, k * (s - 0.002), zt)));
        kopf.add(blech, lage(new BoxGeometry(0.003, 2 * s - 0.03, ls).translate(0, 0, ls / 2).rotateY(k * as).translate(k * (s - 0.002), 0, zt)));
      }
    }
    // Trunnions from the housing out to the yoke arms
    const ax = rmax + 0.03;
    for (const k of [-1, 1]) kopf.add(blech, lage(new CylinderGeometry(0.014, 0.014, ax - ra + 0.006, 12).rotateZ(Math.PI / 2).translate(k * (ra + ax) / 2, 0, 0)));

    // Yoke: two flat arms and a crossbar below the head, deep enough that the back of the head swings past it
    const d = Math.hypot(b, rmax) + 0.03, yq = H - d;
    for (const k of [-1, 1]) {
      t.add(gestell, new BoxGeometry(0.008, d + 0.03, 0.04).translate(k * (ax + 0.004), yq + (d + 0.03) / 2 - 0.004, 0));
      // A clamp knob outside each arm
      t.add(gestell, turned([[0.001, 0], [0.02, 0], [0.024, 0.008], [0.024, 0.02], [0.012, 0.026], [0.012, 0.04], [0.001, 0.04]], 12).rotateZ(-k * Math.PI / 2).translate(k * (ax + 0.008), H, 0));
    }
    t.add(gestell, new BoxGeometry(2 * ax + 0.016, 0.008, 0.04).translate(0, yq, 0));
    // A spigot from the crossbar down into the top of the pole
    const top = yq - 0.06;
    t.add(gestell, new CylinderGeometry(0.011, 0.011, 0.1, 10).translate(0, yq - 0.05, 0));
    t.add(gestell, turned([[0.001, top - 0.02], [0.02, top - 0.02], [0.02, top], [0.001, top]], 14));
    t.add(gestell, new CylinderGeometry(0.006, 0.006, 0.04, 6).rotateZ(Math.PI / 2).translate(0.035, top - 0.01, 0));

    if (p.stand === "base") {
      // A heavy round plate with a chamfered edge and the pole straight up from it
      const rb = 0.2;
      t.add(gestell, turned([[0.001, 0], [rb, 0], [rb, 0.02], [rb - 0.02, 0.035], [0.04, 0.04], [0.03, 0.06], [0.001, 0.06]], 28));
      t.add(gestell, new CylinderGeometry(0.016, 0.016, top - 0.04 - 0.06, 12).translate(0, 0.06 + (top - 0.1) / 2, 0));
    } else {
      // A telescopic pole: a thick lower tube up to a clamp, a thinner one above, on three legs with braces
      const yc = Math.min(0.55, 0.32 * top), yb = 0.12, rf = Math.min(0.6, Math.max(0.32, 0.3 * H)), ym = yc + 0.45 * (top - yc);
      t.add(gestell, new CylinderGeometry(0.019, 0.019, ym - (yb - 0.03), 12).translate(0, (ym + yb - 0.03) / 2, 0));
      t.add(gestell, new CylinderGeometry(0.014, 0.014, top - 0.02 - ym, 12).translate(0, (top - 0.02 + ym) / 2, 0));
      t.add(gestell, turned([[0.001, ym - 0.03], [0.026, ym - 0.03], [0.026, ym], [0.001, ym]], 14));
      t.add(gestell, new CylinderGeometry(0.006, 0.006, 0.04, 6).rotateZ(Math.PI / 2).translate(0.04, ym - 0.015, 0));
      t.add(gestell, turned([[0.001, yc - 0.03], [0.03, yc - 0.03], [0.03, yc + 0.01], [0.001, yc + 0.01]], 14));
      t.add(gestell, turned([[0.001, yb - 0.02], [0.028, yb - 0.02], [0.028, yb + 0.01], [0.001, yb + 0.01]], 14));
      for (let i = 0; i < 3; i++) {
        const w = (i / 3) * Math.PI * 2 + Math.PI;
        const oben = new Vector3(Math.sin(w) * 0.028, yc - 0.01, Math.cos(w) * 0.028), unten = new Vector3(Math.sin(w) * rf, 0.012, Math.cos(w) * rf);
        t.add(gestell, rod(oben, unten, 0.011));
        t.add(gestell, new CylinderGeometry(0.016, 0.018, 0.024, 10).translate(unten.x, 0.012, unten.z));
        t.add(gestell, rod(new Vector3(Math.sin(w) * 0.026, yb, Math.cos(w) * 0.026), oben.clone().lerp(unten, 0.5), 0.007));
      }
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
