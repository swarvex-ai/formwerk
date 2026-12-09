import { CylinderGeometry, Quaternion, Vector3, type BufferGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const micStand = defineAsset({
  id: "mic-stand", category: "props",
  title: { de: "Mikrofonständer", en: "Microphone stand" },
  description: {
    de: "Ein Mikrofonständer für Bühne, Tonstudio, Probenraum und Karaoke: ein Rohr auf einer runden Bodenplatte oder drei gespreizten Beinen, gerade oder mit einem Galgenarm mit Gegengewicht, und am Ende ein Mikrofon in seiner Klemme, ein Handmikrofon mit Kugelkorb oder ein großes Studiomikrofon in einer Ringhalterung.",
    en: "A microphone stand for a stage, a recording studio, a rehearsal room or karaoke: a pole on a round base or three splayed legs, straight or with a boom arm and a counterweight, and at its end a microphone in its clip, a handheld microphone with a ball grille or a large studio microphone in a ring mount.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.5, max: 1.8, step: 0.01, default: 1.4, unit: "m",
      describe: { de: "Höhe des Rohrendes oder des Gelenks am Galgen über dem Boden: 0,5 m vor einer Bassdrum, 1,1 m für Sitzende, 1,4 m üblich für Stehende, 1,8 m weit ausgezogen.", en: "Height of the top of the pole or of the boom joint above the floor: 0.5 m in front of a bass drum, 1.1 m for someone seated, 1.4 m usual for someone standing, 1.8 m fully extended." } },
    type: { type: "choice", label: { de: "Bauart", en: "Type" }, options: ["straight", "boom"], default: "boom",
      labels: { straight: { de: "gerade", en: "straight" }, boom: { de: "Galgen", en: "boom" } },
      describe: { de: "Gerade: das Mikrofon sitzt oben auf dem Rohr; Galgen: ein schräger Arm mit Gegengewicht hinten trägt das Mikrofon vor den Ständer.", en: "Straight: the microphone sits on top of the pole; boom: an angled arm with a counterweight at the back carries the microphone out in front of the stand." } },
    boom: { type: "number", label: { de: "Galgenlänge", en: "Boom length" }, min: 0.3, max: 0.9, step: 0.05, default: 0.6, unit: "m",
      describe: { de: "Länge des Galgenarms vom Gelenk bis zur Klemme (nur beim Galgen): 0,3 m kurz an einer Trommel, 0,6 m üblich, 0,9 m weit über einen Flügel.", en: "Length of the boom arm from the joint to the clip (boom only): 0.3 m short at a drum, 0.6 m usual, 0.9 m reaching far over a grand piano." } },
    angle: { type: "number", label: { de: "Galgenwinkel", en: "Boom angle" }, min: 0, max: 60, step: 1, default: 20, unit: "°",
      describe: { de: "Wie steil der Galgenarm nach oben zeigt (nur beim Galgen): 0° waagerecht, 20° üblich, 60° steil über die Köpfe.", en: "How steeply the boom arm points up (boom only): 0° level, 20° usual, 60° steeply up over the heads." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["round", "tripod"], default: "tripod",
      labels: { round: { de: "Bodenplatte", en: "round base" }, tripod: { de: "Dreibein", en: "tripod" } },
      describe: { de: "Eine schwere runde Bodenplatte wie auf der Bühne beim Gesang oder drei gespreizte Beine mit Streben wie im Studio.", en: "A heavy round base as for a singer on stage, or three splayed legs with braces as in a studio." } },
    mic: { type: "choice", label: { de: "Mikrofon", en: "Microphone" }, options: ["none", "handheld", "studio"], default: "handheld",
      labels: { none: { de: "keins", en: "none" }, handheld: { de: "Handmikrofon", en: "handheld" }, studio: { de: "Studiomikrofon", en: "studio" } },
      describe: { de: "Kein Mikrofon (nur die Klemme), ein Handmikrofon mit Kugelkorb, das schräg in der Klemme steckt, oder ein dickes Studiomikrofon, das aufrecht in einem Ring sitzt.", en: "No microphone (only the clip), a handheld microphone with a ball grille that sits angled in the clip, or a thick studio microphone standing upright in a ring." } },
    colour: { type: "color", label: { de: "Ständer", en: "Stand" }, default: "#1e1e21",
      describe: { de: "Farbe von Rohr, Fuß und Galgen: Schwarz #1e1e21 üblich, Chrom #b4b8bd, Weiß #e6e4df.", en: "Colour of the pole, the base and the boom: black #1e1e21 usual, chrome #b4b8bd, white #e6e4df." } },
    body: { type: "color", label: { de: "Mikrofon", en: "Microphone body" }, default: "#2b2c30",
      describe: { de: "Farbe des Mikrofonkörpers: Schwarz #2b2c30, Silber #a8abb0, Gold #c8a45a bei alten Studiomikrofonen.", en: "Colour of the microphone body: black #2b2c30, silver #a8abb0, gold #c8a45a on old studio microphones." } },
    grille: { type: "color", label: { de: "Korb", en: "Grille" }, default: "#9fa2a6",
      describe: { de: "Farbe des Drahtkorbs über der Kapsel: Silber #9fa2a6 üblich, Schwarz #2a2a2e, Messing #ddd0a4.", en: "Colour of the wire grille over the capsule: silver #9fa2a6 usual, black #2a2a2e, brass #ddd0a4." } },
  },
  presets: {
    vocal: { label: { de: "Gesang", en: "Vocal" }, values: { type: "straight", base: "round", height: 1.45, mic: "handheld" } },
    studio: { label: { de: "Studio", en: "Studio" }, values: { type: "boom", base: "tripod", height: 1.6, boom: 0.8, angle: 35, mic: "studio", body: "#c8a45a", grille: "#ddd0a4" } },
    "kick-drum": { label: { de: "Bassdrum", en: "Kick drum" }, values: { type: "boom", base: "tripod", height: 0.5, boom: 0.4, angle: 0, mic: "handheld" } },
    karaoke: { label: { de: "Karaoke", en: "Karaoke" }, values: { type: "straight", base: "round", height: 1.3, colour: "#b4b8bd", body: "#a8abb0" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 3 },
  build(p) {
    const t = new Parts();
    // Tubes and the base are steel drawn solid but thin-walled; the microphone is a hollow shell
    const gestell = material("metal", p.colour, 1, 2500), koerper = material("metal", p.body, 2, 1200), korb = material("metal", p.grille, 2, 600);
    const H = p.height;

    // Where the clip sits and which way the microphone points: on top of the pole, or at the front end of the boom
    let A: Vector3, neig: number;
    if (p.type === "boom") {
      const a = (p.angle * Math.PI) / 180, L = p.boom, d = new Vector3(0, Math.sin(a), Math.cos(a));
      const P = new Vector3(0, H, 0), F = P.clone().addScaledVector(d, L), B = P.clone().addScaledVector(d, -0.28 * L);
      t.add(gestell, rod(B, F, 0.008));
      // The clutch: a knob across the joint and a short sleeve down into the pole
      t.add(gestell, new CylinderGeometry(0.02, 0.02, 0.05, 14).rotateZ(Math.PI / 2).translate(0, H, 0));
      t.add(gestell, turned([[0.001, 0], [0.022, 0], [0.026, 0.008], [0.026, 0.02], [0.014, 0.026], [0.014, 0.04], [0.001, 0.04]], 12).rotateZ(-Math.PI / 2).translate(0.025, H, 0));
      t.add(gestell, new CylinderGeometry(0.012, 0.012, 0.04, 12).translate(0, H - 0.03, 0));
      // The counterweight: a short drum on the back end
      const g = turned([[0.001, -0.05], [0.026, -0.05], [0.03, -0.045], [0.03, 0.045], [0.026, 0.05], [0.001, 0.05]], 16);
      g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d));
      t.add(gestell, g.translate(B.x, B.y, B.z).translate(-d.x * 0.04, -d.y * 0.04, -d.z * 0.04));
      A = F; neig = a - (35 * Math.PI) / 180;
    } else {
      A = new Vector3(0, H, 0); neig = (40 * Math.PI) / 180;
    }
    // The pole stops below the joint or the clip
    const top = p.type === "boom" ? H - 0.05 : H - 0.005;

    if (p.mic === "studio") {
      // A ring mount: a stub up from the clip point, a yoke and a ring around a fat body with a tall grille and a rounded top
      const y0 = A.y, rb = 0.03;
      t.add(gestell, new CylinderGeometry(0.008, 0.008, 0.04, 8).translate(A.x, y0 + 0.01, A.z));
      t.add(gestell, turned([[rb + 0.002, y0 + 0.05], [rb + 0.014, y0 + 0.05], [rb + 0.014, y0 + 0.062], [rb + 0.002, y0 + 0.062], [rb + 0.002, y0 + 0.05]], 24).translate(A.x, 0, A.z));
      for (const s of [-1, 1]) t.add(gestell, rod(new Vector3(A.x, y0 + 0.028, A.z), new Vector3(A.x + s * (rb + 0.01), y0 + 0.056, A.z), 0.004));
      t.add(gestell, rod(new Vector3(A.x - rb - 0.01, y0 + 0.028, A.z), new Vector3(A.x + rb + 0.01, y0 + 0.028, A.z), 0.004));
      t.add(koerper, turned([[0.001, 0], [rb * 0.8, 0], [rb, 0.01], [rb, 0.12], [rb + 0.002, 0.12], [rb + 0.002, 0.126], [0.001, 0.126]], 24).translate(A.x, y0 + 0.03, A.z));
      const gr: [number, number][] = [];
      for (let i = 0; i <= 8; i++) { const w = (i / 8) * (Math.PI / 2); gr.push([Math.max(0.001, (rb + 0.001) * Math.cos(w)), 0.09 + (rb + 0.001) * Math.sin(w)]); }
      t.add(korb, turned([[rb + 0.001, 0], ...gr], 24).translate(A.x, y0 + 0.156, A.z));
    } else {
      // The clip: a short sleeve along the microphone's axis on a stub from the clip point
      const dir = new Vector3(0, Math.sin(neig), Math.cos(neig));
      const kl = turned([[0.019, -0.018], [0.019, 0.018], [0.015, 0.018], [0.015, -0.018], [0.019, -0.018]], 16);
      const lage = (g: BufferGeometry) => g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir));
      const C = A.clone().add(new Vector3(0, 0.025, 0));
      t.add(gestell, new CylinderGeometry(0.007, 0.007, 0.03, 8).translate(A.x, A.y + 0.008, A.z));
      t.add(gestell, lage(kl).translate(C.x, C.y, C.z));
      if (p.mic === "handheld") {
        // A tapered handle through the clip, a ring, and a ball grille at the front
        const o = C.clone().addScaledVector(dir, -0.07);
        t.add(koerper, lage(turned([[0.001, 0], [0.011, 0], [0.012, 0.01], [0.016, 0.12], [0.018, 0.122], [0.018, 0.132], [0.001, 0.132]], 18)).translate(o.x, o.y, o.z));
        const gr: [number, number][] = [];
        for (let i = 0; i <= 10; i++) { const w = -0.35 + (i / 10) * (Math.PI / 2 + 0.35); gr.push([Math.max(0.001, 0.026 * Math.cos(w)), 0.168 + 0.026 * Math.sin(w)]); }
        t.add(korb, lage(turned([[0.016, 0.13], ...gr], 18)).translate(o.x, o.y, o.z));
      }
    }

    if (p.base === "round") {
      // A heavy round plate with a chamfered edge and the pole straight up from it
      const rp = 0.14;
      t.add(gestell, turned([[0.001, 0], [rp, 0], [rp, 0.012], [rp - 0.015, 0.022], [0.03, 0.026], [0.02, 0.04], [0.001, 0.04]], 32));
      t.add(gestell, new CylinderGeometry(0.011, 0.011, top - 0.035, 12).translate(0, 0.035 + (top - 0.035) / 2, 0));
    } else {
      // A telescopic pole: a thick lower tube up to a clamp, a thinner one above, on three legs with braces
      const yc = Math.min(0.28, 0.3 * H), yb = 0.06, rf = Math.min(0.32, Math.max(0.2, 0.25 * H)), ym = yc + 0.5 * (top - yc);
      t.add(gestell, new CylinderGeometry(0.013, 0.013, ym - (yb - 0.02), 12).translate(0, (ym + yb - 0.02) / 2, 0));
      t.add(gestell, new CylinderGeometry(0.01, 0.01, top - ym, 12).translate(0, (top + ym) / 2, 0));
      t.add(gestell, turned([[0.001, ym - 0.025], [0.018, ym - 0.025], [0.018, ym], [0.001, ym]], 14));
      t.add(gestell, new CylinderGeometry(0.005, 0.005, 0.035, 6).rotateZ(Math.PI / 2).translate(0.03, ym - 0.012, 0));
      t.add(gestell, turned([[0.001, yc - 0.025], [0.022, yc - 0.025], [0.022, yc + 0.01], [0.001, yc + 0.01]], 14));
      t.add(gestell, turned([[0.001, yb - 0.015], [0.02, yb - 0.015], [0.02, yb + 0.01], [0.001, yb + 0.01]], 14));
      for (let i = 0; i < 3; i++) {
        const w = (i / 3) * Math.PI * 2 + Math.PI;
        const oben = new Vector3(Math.sin(w) * 0.02, yc - 0.01, Math.cos(w) * 0.02), unten = new Vector3(Math.sin(w) * rf, 0.009, Math.cos(w) * rf);
        t.add(gestell, rod(oben, unten, 0.008));
        t.add(gestell, new CylinderGeometry(0.012, 0.014, 0.018, 10).translate(unten.x, 0.009, unten.z));
        t.add(gestell, rod(new Vector3(Math.sin(w) * 0.018, yb, Math.cos(w) * 0.018), oben.clone().lerp(unten, 0.5), 0.005));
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
