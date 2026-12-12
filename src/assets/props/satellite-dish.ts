import { BoxGeometry, CylinderGeometry, Quaternion, Vector3, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const satelliteDish = defineAsset({
  id: "satellite-dish", category: "props",
  title: { de: "Parabolantenne", en: "Satellite dish" },
  description: {
    de: "Eine Parabolantenne für Bodenstationen, Raumfahrtzentren, Sternwarten und Gärten: eine gewölbte Schüssel auf einem Drehkopf, mit dem Empfänger im Brennpunkt auf Streben oder mit einem kleinen Gegenspiegel vor einem Hornstrahler. Sie steht auf einer Stahlsäule über einem Betonsockel oder auf einem Dreibein und dreht sich um die Senkrechte.",
    en: "A dish antenna for ground stations, space centres, observatories and back gardens: a curved dish on a turning head, with the receiver at the focus on struts or with a small second mirror in front of a feed horn. It stands on a steel column over a concrete footing or on a tripod and turns about the vertical.",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.6, max: 6, step: 0.05, default: 2.4, unit: "m",
      describe: { de: "Durchmesser der Schüssel: 0,6 m eine kleine Fernsehschüssel, 2,4 m eine Funkamateurantenne, 6 m eine Bodenstation.", en: "Diameter of the dish: 0.6 m a small TV dish, 2.4 m a radio amateur's antenna, 6 m a ground station." } },
    elevation: { type: "number", label: { de: "Höhenwinkel", en: "Elevation" }, min: 5, max: 90, step: 1, default: 35, unit: "°",
      describe: { de: "Wie hoch die Schüssel über den Horizont zielt: 5° fast waagerecht, 35° zu einem Fernsehsatelliten in Mitteleuropa, 90° senkrecht nach oben.", en: "How high above the horizon the dish points: 5° almost level, 35° at a TV satellite from central Europe, 90° straight up." } },
    focal: { type: "number", label: { de: "Brennweitenverhältnis", en: "Focal ratio" }, min: 0.3, max: 0.6, step: 0.01, default: 0.4,
      describe: { de: "Brennweite geteilt durch den Durchmesser: 0,3 eine tiefe Schüssel mit nahem Empfänger, 0,4 üblich, 0,6 eine flache Schüssel mit weit vorne sitzendem Empfänger.", en: "Focal length divided by the diameter: 0.3 a deep dish with the receiver close in, 0.4 usual, 0.6 a shallow dish with the receiver far out in front." } },
    feed: { type: "choice", label: { de: "Empfänger", en: "Feed" }, options: ["prime", "cassegrain"], default: "prime",
      labels: { prime: { de: "im Brennpunkt", en: "Prime focus" }, cassegrain: { de: "mit Gegenspiegel", en: "Cassegrain" } },
      describe: { de: "Im Brennpunkt: ein kleiner Empfänger sitzt vorne auf den Streben. Mit Gegenspiegel: ein Horn ragt aus der Mitte, die Streben tragen einen kleinen runden Spiegel davor.", en: "Prime focus: a small receiver sits out in front on the struts. Cassegrain: a horn sticks out of the centre and the struts carry a small round mirror in front of it." } },
    struts: { type: "integer", label: { de: "Streben", en: "Struts" }, min: 3, max: 4, default: 3,
      describe: { de: "Zahl der Streben vom Schüsselrand zum Empfänger oder Gegenspiegel: 3 bei kleinen Schüsseln üblich, 4 bei großen.", en: "Number of struts from the dish rim to the receiver or the second mirror: 3 usual on small dishes, 4 on big ones." } },
    mount: { type: "choice", label: { de: "Unterbau", en: "Mount" }, options: ["pedestal", "tripod"], default: "pedestal",
      labels: { pedestal: { de: "Säule", en: "Pedestal" }, tripod: { de: "Dreibein", en: "Tripod" } },
      describe: { de: "Säule: ein Stahlrohr auf einem Betonsockel. Dreibein: drei gespreizte Stahlbeine, die man aufstellen und mitnehmen kann.", en: "Pedestal: a steel column on a concrete footing. Tripod: three splayed steel legs that can be set up and carried away." } },
    dishColour: { type: "color", label: { de: "Schüsselfarbe", en: "Dish colour" }, default: "#e6e6e1",
      describe: { de: "Farbe der Schüssel: #e6e6e1 weiß lackiert, #b8bcc0 Aluminium, #6a6e72 dunkelgrau.", en: "Colour of the dish: #e6e6e1 painted white, #b8bcc0 aluminium, #6a6e72 dark grey." } },
    frameColour: { type: "color", label: { de: "Gestellfarbe", en: "Frame colour" }, default: "#8a9096",
      describe: { de: "Farbe von Säule, Drehkopf, Streben und Empfänger: #8a9096 verzinkt, #3a3d42 schwarz, #c8c8c2 weiß.", en: "Colour of the column, the turning head, the struts and the receiver: #8a9096 galvanised, #3a3d42 black, #c8c8c2 white." } },
  },
  presets: {
    "ground-station": { label: { de: "Bodenstation", en: "Ground station" }, values: { diameter: 5.5, elevation: 30, focal: 0.35, feed: "cassegrain", struts: 4, mount: "pedestal" } },
    "radio-telescope": { label: { de: "Radioteleskop", en: "Radio telescope" }, values: { diameter: 6, elevation: 70, focal: 0.45, feed: "prime", struts: 4, frameColour: "#c8c8c2" } },
    "field-antenna": { label: { de: "Feldantenne", en: "Field antenna" }, values: { diameter: 1.2, elevation: 20, feed: "prime", struts: 3, mount: "tripod", dishColour: "#6a6e72", frameColour: "#3a3d42" } },
  },
  rig: { turn: { label: { de: "Drehung", en: "Turn" }, type: "rotate", axis: [0, 1, 0], min: 0, max: 360 } },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 7000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    // Static: concrete footing and the column or tripod; turning: dish and head. Steel parts are thin-walled tubes.
    const beton = material("stone", "#a4a29a", 1, undefined, { moss: 0 });
    const gestell = material("metal", p.frameColour, 1, 2500);
    const schale = material("paint", p.dishColour, 1, 2700);
    const D = p.diameter, R = D / 2, f = p.focal * D, tiefe = (R * R) / (4 * f);
    const e = (p.elevation * Math.PI) / 180, achse = new Vector3(0, Math.sin(e), Math.cos(e));
    const lage = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), achse);
    const im = (g: BufferGeometry, o: Vector3) => g.applyQuaternion(lage).translate(o.x, o.y, o.z);

    const th = Math.max(0.006, 0.006 * D);
    // The elevation axle sits high enough that the rim clears the floor even when the dish looks at the horizon
    const hp = 0.55 * D + 0.35, P = new Vector3(0, hp, 0);
    const ra = Math.max(0.03, 0.025 * D), arm = Math.max(0.08, 0.12 * D);
    // The dish's vertex sits a little in front of the axle, on a hub
    const off = ra * 2.2, V = P.clone().addScaledVector(achse, off);

    // Turning head (rig "turn"): a turntable, two yoke arms up to the axle, the axle, the hub and everything on the dish
    const kopf = t.moving("turn", 0, 0, 0);
    const yt = hp - arm - 1.6 * ra;
    kopf.add(gestell, turned([[0.001, yt - 0.6 * ra], [1.4 * arm, yt - 0.6 * ra], [1.4 * arm, yt], [0.001, yt]], 24));
    for (const s of [-1, 1]) kopf.add(gestell, new BoxGeometry(0.6 * ra, hp - yt, 2.2 * ra).translate(s * (arm + 0.3 * ra), (hp + yt) / 2, 0));
    kopf.add(gestell, new CylinderGeometry(ra, ra, 2 * arm + 1.4 * ra, 16).rotateZ(Math.PI / 2).translate(0, hp, 0));
    kopf.add(gestell, im(new CylinderGeometry(1.2 * ra, 1.6 * ra, off - 2 * th, 16), P.clone().addScaledVector(achse, off / 2 - th)));

    // The dish: a paraboloid shell with a rolled rim, back face first from the vertex outward, inner face home (so both face out)
    const n = 12, prof: [number, number][] = [];
    for (let i = 0; i <= n; i++) { const r = Math.max(0.001, (R * i) / n); prof.push([r, (r * r) / (4 * f)]); }
    prof.push([R + th, tiefe + 0.5 * th], [R + th, tiefe - 1.5 * th]);
    for (let i = n; i >= 0; i--) { const r = Math.max(0.001, (R * i) / n); prof.push([r, (r * r) / (4 * f) - th]); }
    kopf.add(schale, im(turned(prof.reverse(), 48), V));
    // Ribs on the back: rods along the shell from the hub to the rim, each in six bends
    const rr = Math.max(0.006, 0.008 * D), hinten = (r: number, w: number) => new Vector3(r * Math.cos(w), (r * r) / (4 * f) - th - 0.8 * rr, r * Math.sin(w));
    for (let k = 0; k < 8; k++) {
      const w = (k / 8) * Math.PI * 2;
      for (let j = 0; j < 6; j++) kopf.add(gestell, im(rod(hinten(1.6 * ra + ((R - 1.6 * ra) * j) / 6, w), hinten(1.6 * ra + ((R - 1.6 * ra) * (j + 1)) / 6, w), rr), V));
    }

    // Struts from the rim to the receiver or the second mirror; one strut points down so the top stays clear
    const vorne = p.feed === "prime" ? f - 0.04 * D : 0.82 * f;
    const F = V.clone().addScaledVector(achse, vorne);
    const quer = new Vector3(1, 0, 0), hoch = new Vector3().crossVectors(achse, quer);
    for (let i = 0; i < p.struts; i++) {
      const w = -Math.PI / 2 + (i / p.struts) * Math.PI * 2 + (p.struts === 4 ? Math.PI / 4 : 0);
      const rr = 0.92 * R, r0 = V.clone().addScaledVector(achse, (rr * rr) / (4 * f)).addScaledVector(quer, rr * Math.cos(w)).addScaledVector(hoch, rr * Math.sin(w));
      kopf.add(gestell, rod(r0, F, Math.max(0.006, 0.007 * D)));
    }
    if (p.feed === "prime") {
      // The receiver: a small can with a flared mouth facing the dish
      const rk = Math.max(0.025, 0.04 * D), lk = Math.max(0.07, 0.1 * D);
      kopf.add(gestell, im(turned([[0.001, -0.6 * lk], [rk * 1.4, -0.6 * lk], [rk, -0.45 * lk], [rk, 0.4 * lk], [rk * 0.7, 0.5 * lk], [0.001, 0.5 * lk]], 16), F));
    } else {
      // A cone horn from the vertex and a small convex mirror held out in front of it
      const rs = 0.1 * D, lh = 0.35 * f;
      kopf.add(gestell, im(turned([[0.001, 0], [0.06 * D, 0], [0.035 * D, lh], [0.03 * D, lh], [0.001, lh * 0.95]], 20), V.clone().addScaledVector(achse, -0.01 * D)));
      kopf.add(gestell, im(turned([[0.001, -0.25 * rs], [0.6 * rs, -0.12 * rs], [rs, 0], [rs, 0.06 * rs], [0.001, 0.08 * rs]], 24), F));
    }

    if (p.mount === "pedestal") {
      // A square footing and a column up to the turntable
      const rc = Math.max(0.05, 0.05 * D), b = Math.max(0.5, 0.42 * D), hb = Math.max(0.12, 0.05 * D);
      t.add(beton, new BoxGeometry(b, hb, b).translate(0, hb / 2, 0));
      t.add(gestell, turned([[0.001, hb], [2.2 * rc, hb], [2.2 * rc, hb + 0.012 * D + 0.01], [rc, hb + 0.03 * D + 0.03], [rc, yt - 0.6 * ra], [0.001, yt - 0.6 * ra]], 20));
    } else {
      // A mast down to a hub and three splayed legs to the floor
      const rc = Math.max(0.03, 0.03 * D), yh = 0.4 * (yt - 0.6 * ra), fuss = 0.5 * D + 0.2;
      t.add(gestell, new CylinderGeometry(rc, rc, yt - 0.6 * ra - yh * 0.9, 16).translate(0, (yt - 0.6 * ra + yh * 0.9) / 2, 0));
      t.add(gestell, new CylinderGeometry(1.6 * rc, 1.6 * rc, 0.25 * yh, 16).translate(0, yh, 0));
      for (let i = 0; i < 3; i++) {
        const w = Math.PI + (i / 3) * Math.PI * 2, u = new Vector3(Math.sin(w), 0, Math.cos(w));
        const unten = u.clone().multiplyScalar(fuss).setY(0.6 * rc);
        t.add(gestell, rod(u.clone().multiplyScalar(1.2 * rc).setY(yh), unten, 0.6 * rc));
        t.add(gestell, new CylinderGeometry(1.6 * rc, 1.8 * rc, 0.6 * rc, 12).translate(unten.x, 0.3 * rc, unten.z));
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
