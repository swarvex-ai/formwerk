import { BoxGeometry, CylinderGeometry, Quaternion, TorusGeometry, Vector3, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

// The tube turns up to 75° above the horizon; its back end then still clears the floor at the lowest height
const HOECHST = 75;

export const telescope = defineAsset({
  id: "telescope", category: "props",
  title: { de: "Fernrohr", en: "Telescope" },
  description: {
    de: "Ein Linsenfernrohr für Sternwarten, Arbeitszimmer und Dachterrassen: ein langes Rohr mit Taukappe vorn und Okular hinten, seitlich an einem Arm auf einem Holzdreibein oder einer gusseisernen Säule; das Rohr neigt sich als bewegliches Teil „tube“ bis 75° über den Horizont.",
    en: "A refracting telescope for observatories, studies and roof terraces: a long tube with a dew shield in front and an eyepiece at the back, held at the side by an arm on a wooden tripod or a cast-iron pier; the tube tilts as the movable part \"tube\" up to 75° above the horizon.",
  },
  params: {
    length: { type: "number", label: { de: "Rohrlänge", en: "Tube length" }, min: 0.6, max: 1.8, step: 0.01, default: 1, unit: "m",
      describe: { de: "Länge des Rohrs mit Taukappe, ohne Okular: 0,6 m ein kleines Reisefernrohr, 1 m ein Schulfernrohr, 1,6 m der große Refraktor einer Sternwarte.", en: "Length of the tube with its dew shield, without the eyepiece: 0.6 m a small travel telescope, 1 m a school telescope, 1.6 m the large refractor of an observatory." } },
    aperture: { type: "number", label: { de: "Öffnung", en: "Aperture" }, min: 0.05, max: 0.15, step: 0.005, default: 0.08, unit: "m",
      describe: { de: "Durchmesser der Linse vorn: 0,05 m ein kleines Fernrohr, 0,08 m üblich für Liebhaber, 0,13 m ein großes Sternwartenrohr.", en: "Diameter of the front lens: 0.05 m a small telescope, 0.08 m usual for amateurs, 0.13 m a large observatory tube." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1, max: 1.5, step: 0.01, default: 1.2, unit: "m",
      describe: { de: "Höhe der Kippachse über dem Boden: 1 m für einen Beobachter auf einem Hocker, 1,2 m üblich, 1,45 m im Stehen an einer Säule.", en: "Height of the tilt axis above the floor: 1 m for an observer on a stool, 1.2 m usual, 1.45 m standing at a pier." } },
    tilt: { type: "number", label: { de: "Neigung", en: "Tilt" }, min: 0, max: 60, step: 1, default: 20, unit: "°",
      describe: { de: "Wie hoch das Rohr in der Ruhestellung über den Horizont zeigt: 0° waagerecht auf ein Ziel an Land, 20° üblich, 60° steil zum Himmel.", en: "How high the tube points above the horizon at rest: 0° level at a target on land, 20° usual, 60° steeply at the sky." } },
    mount: { type: "choice", label: { de: "Gestell", en: "Mount" }, options: ["tripod", "pier"], labels: { tripod: { de: "Dreibein", en: "Tripod" }, pier: { de: "Säule", en: "Pier" } }, default: "tripod",
      describe: { de: "Dreibein: drei gespreizte Holzbeine, unten durch ein Spreizkreuz verbunden, zum Aufstellen draußen; Säule: eine gusseiserne Säule auf einem runden Fuß, wie fest in einer Sternwarte.", en: "Tripod: three splayed wooden legs with a spreader between them, to set up outdoors; pier: a cast-iron column on a round foot, as fixed in an observatory." } },
    finder: { type: "boolean", label: { de: "Sucher", en: "Finder" }, default: true,
      describe: { de: "Ein kleines Sucherfernrohr oben auf dem Rohr, auf zwei Haltern; aus: das Rohr allein.", en: "A small finder scope on top of the tube, on two brackets; off: the tube alone." } },
    tube: { type: "color", label: { de: "Rohr", en: "Tube" }, default: "#b8913a",
      describe: { de: "Farbe des Rohrs: Messing #b8913a, weiß lackiert #e6e2d8, schwarz lackiert #24262a.", en: "Colour of the tube: brass #b8913a, white paint #e6e2d8, black paint #24262a." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a5232",
      describe: { de: "Farbe der Dreibeinbeine: Nussbaum #7a5232, Eiche #a8804e, Mahagoni #5a2e1e.", en: "Colour of the tripod legs: walnut #7a5232, oak #a8804e, mahogany #5a2e1e." } },
  },
  presets: {
    brass: { label: { de: "Messingfernrohr", en: "Brass telescope" }, values: { length: 1, aperture: 0.07, mount: "tripod", tube: "#b8913a" } },
    observatory: { label: { de: "Sternwarte", en: "Observatory" }, values: { length: 1.6, aperture: 0.13, height: 1.4, tilt: 40, mount: "pier", tube: "#e6e2d8" } },
    travel: { label: { de: "Reisefernrohr", en: "Travel telescope" }, values: { length: 0.6, aperture: 0.05, height: 1, tilt: 5, finder: false, tube: "#24262a", wood: "#a8804e" } },
  },
  rig: { tube: { label: { de: "Rohr", en: "Tube" }, type: "rotate", axis: [-1, 0, 0], min: -60, max: HOECHST } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    const messing = material("metal", "#b8913a", 1, 8500);
    // The tube is a thin shell drawn solid, the pier a hollow casting
    const rohr = material("metal", p.tube, 1, 900), glas = material("plastic", "#12161c", 1, 2500);
    const H = p.height, L = p.length, rt = p.aperture / 2 + 0.008, th = (p.tilt * Math.PI) / 180;
    // The tube hangs at the side of the mount, so its back end passes beside the stem and the legs when it points up
    const xo = rt + (p.mount === "pier" ? 0.1 : 0.065);

    // Mount: a stem up to the tilt axis, a knuckle, and an axle out to the tube's side plate with a clamp knob
    const stand = p.mount === "pier" ? material("iron", "#2f3136", 1, 2500, { rust: 0.1 }) : material("wood", p.wood, 2, 650);
    const kopf = H - 0.12;
    if (p.mount === "pier") {
      const rc = 0.065, rb = 0.26;
      t.add(stand, turned([[0.001, 0], [rb, 0], [rb, 0.025], [rb * 0.8, 0.045], [rc * 1.9, 0.1], [rc * 1.2, 0.18], [rc, 0.26], [rc * 0.85, kopf * 0.6], [rc, kopf - 0.06], [rc * 1.25, kopf - 0.03], [rc * 1.25, kopf], [0.001, kopf]], 24));
      // Three bolts hold the foot to the floor
      for (let i = 0; i < 3; i++) {
        const w = (i / 3) * Math.PI * 2 + Math.PI / 6;
        t.add(stand, new CylinderGeometry(0.016, 0.016, 0.02, 6).translate(Math.sin(w) * rb * 0.82, 0.035, Math.cos(w) * rb * 0.82));
      }
    } else {
      // Three legs from a hub to the floor: one straight behind, two in front at the sides, so the tube swings down
      // beside the back leg; a spreader ties them at a third of their height
      const rf = 0.36 * H, hub = 0.045;
      t.add(messing, turned([[0.001, kopf - 0.05], [hub * 0.8, kopf - 0.05], [hub, kopf - 0.03], [hub, kopf], [0.001, kopf]], 18));
      const yS = 0.33 * kopf;
      for (const w of [Math.PI / 3, Math.PI, -Math.PI / 3]) {
        const oben = new Vector3(Math.sin(w) * hub, kopf - 0.03, Math.cos(w) * hub), unten = new Vector3(Math.sin(w) * rf, 0.03, Math.cos(w) * rf);
        t.add(stand, stab(oben, unten, 0.032, 0.026, w));
        t.add(messing, new CylinderGeometry(0.014, 0.006, 0.03, 8).translate(unten.x, 0.015, unten.z));
        // The spreader arm runs from a small centre disc to the leg at the spreader's height
        const f = (kopf - 0.03 - yS) / (kopf - 0.06), am = oben.clone().lerp(unten, f);
        t.add(stand, stab(new Vector3(Math.sin(w) * 0.05, yS, Math.cos(w) * 0.05), am, 0.022, 0.016, w));
      }
      t.add(stand, turned([[0.001, yS - 0.012], [0.06, yS - 0.012], [0.06, yS + 0.012], [0.001, yS + 0.012]], 18));
    }
    // Brass head: a collar on the stand, a stem up to a knuckle at the tilt axis, the axle across to the tube side
    t.add(messing, turned([[0.001, kopf], [0.04, kopf], [0.04, kopf + 0.02], [0.018, kopf + 0.035], [0.016, H - 0.03], [0.001, H - 0.03]], 16));
    t.add(messing, new BoxGeometry(0.04, 0.05, 0.05).translate(0, H - 0.01, 0));
    t.add(messing, new CylinderGeometry(0.012, 0.012, xo - rt - 0.004 + 0.03, 12).rotateZ(Math.PI / 2).translate(-(xo - rt - 0.004 - 0.03) / 2, H, 0));
    t.add(messing, turned([[0.001, 0], [0.012, 0], [0.022, 0.006], [0.022, 0.016], [0.001, 0.02]], 12).rotateZ(-Math.PI / 2).translate(0.03, H, 0));

    // The tube, built along +z about the tilt axis, then tilted and moved to the side of the mount
    const rohrteil = t.moving("tube", 0, H, 0, { min: -p.tilt, max: HOECHST - p.tilt });
    const lage = (g: BufferGeometry) => g.rotateX(-th).translate(-xo, H, 0);
    const laengs = (profil: [number, number][], seg: number) => turned(profil, seg).rotateX(Math.PI / 2);
    // The tilt axis sits a little behind the middle, where the tube balances with its eyepiece
    const b = 0.42 * L, f = L - b, ds = Math.min(0.3, 0.22 * L), rs = rt + 0.01;
    rohrteil.add(rohr, lage(laengs([
      [0.001, -b], [rt * 0.8, -b], [rt, -b + 0.012], [rt, -b + 0.03], [rt + 0.005, -b + 0.03], [rt + 0.005, -b + 0.05], [rt, -b + 0.05],
      [rt, f * 0.15], [rt + 0.004, f * 0.15], [rt + 0.004, f * 0.15 + 0.02], [rt, f * 0.15 + 0.02],
      [rt, f - ds], [rs, f - ds + 0.012], [rs, f - 0.012], [rs + 0.005, f - 0.012], [rs + 0.005, f], [rs - 0.004, f], [rs - 0.004, f - ds + 0.03],
    ], 28)));
    // The lens sits at the back of the dew shield, a dark glass dome in a ring
    rohrteil.add(glas, lage(laengs([[0.001, f - ds + 0.03], [rs - 0.004, f - ds + 0.03], [rs - 0.006, f - ds + 0.034], [0.001, f - ds + 0.04]], 24)));
    // Focuser: a drawtube out of the back cap with two knobs, and a dark eyepiece with an eye cup
    const rd = Math.max(0.02, 0.42 * rt), lz = 0.08;
    rohrteil.add(rohr, lage(laengs([[0.001, -b - lz], [rd, -b - lz], [rd, -b - 0.015], [rd * 1.35, -b - 0.012], [rd * 1.35, -b], [0.001, -b]], 18)));
    rohrteil.add(rohr, lage(new CylinderGeometry(0.007, 0.007, rd * 2 + 0.05, 8).rotateZ(Math.PI / 2).translate(0, -rd * 0.4, -b - 0.035)));
    for (const s of [-1, 1]) rohrteil.add(rohr, lage(new CylinderGeometry(0.016, 0.016, 0.012, 14).rotateZ(Math.PI / 2).translate(s * (rd + 0.03), -rd * 0.4, -b - 0.035)));
    rohrteil.add(glas, lage(laengs([[0.001, -b - lz - 0.065], [0.02, -b - lz - 0.065], [0.02, -b - lz - 0.045], [0.015, -b - lz - 0.04], [0.015, -b - lz + 0.005], [0.001, -b - lz + 0.005]], 16)));
    // Cradle: two rings round the tube and a plate on its mount side that the axle holds
    for (const z of [-0.07, 0.07]) rohrteil.add(rohr, lage(new TorusGeometry(rt + 0.004, 0.006, 6, 28).translate(0, 0, z)));
    rohrteil.add(rohr, lage(new BoxGeometry(0.01, 0.04, 0.2).translate(rt + 0.008, 0, 0)));
    if (p.finder) {
      // A small finder scope on two brackets on top of the tube, its lens forward
      const rf = 0.011 + 0.08 * rt, lf = 0.22 * L, yf = rt + 0.035, z0 = -b + 0.06;
      rohrteil.add(rohr, lage(laengs([[0.001, 0], [rf * 0.6, 0], [rf, 0.01], [rf, lf - 0.02], [rf * 1.2, lf - 0.015], [rf * 1.2, lf], [rf, lf], [rf, lf - 0.01]], 14).translate(0, yf, z0)));
      rohrteil.add(glas, lage(new CylinderGeometry(rf, rf, 0.004, 14).rotateX(Math.PI / 2).translate(0, yf, z0 + lf - 0.01)));
      rohrteil.add(glas, lage(new CylinderGeometry(0.006, 0.006, 0.03, 10).rotateX(Math.PI / 2).translate(0, yf, z0 - 0.012)));
      for (const z of [z0 + 0.25 * lf, z0 + 0.75 * lf]) rohrteil.add(rohr, lage(new BoxGeometry(0.008, yf - rt + 0.004, 0.012).translate(0, (yf + rt) / 2 - 0.002, z)));
    }
    return t.group();
  },
});

/** A straight leg from a to b with a w × d section, its wide side across the direction w around the stand. */
function stab(a: Vector3, b: Vector3, w: number, d: number, richtung: number): BufferGeometry {
  const achse = b.clone().sub(a), l = achse.length();
  const g = new BoxGeometry(w, l, d).rotateY(richtung);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), achse.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}
