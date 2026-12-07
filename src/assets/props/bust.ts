import { SphereGeometry, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, rounded, turned } from "../shapes";

const glatt = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };

export const bust = defineAsset({
  id: "bust", category: "props",
  title: { de: "Büste", en: "Bust" },
  description: {
    de: "Eine Büste wie im Museum: ein Kopf aus Marmor oder Bronze mit Hals, Schultern oder Brust auf einem gedrechselten Fuß, wahlweise mit kurzem Haar, Locken, Bart und Lorbeerkranz, auf einer runden Säule, einem eckigen Sockel oder ohne Unterbau für ein Regal.",
    en: "A bust as in a museum: a head of marble or bronze with its neck, shoulders or chest on a turned foot, with short hair, curls, a beard and a laurel wreath if you like, on a round column, a square plinth or without a stand for a shelf.",
  },
  params: {
    cut: { type: "choice", label: { de: "Ausschnitt", en: "Cut" }, options: ["head", "shoulders", "chest"], default: "chest",
      labels: { head: { de: "Kopf", en: "Head" }, shoulders: { de: "Schultern", en: "Shoulders" }, chest: { de: "Brust", en: "Chest" } },
      describe: { de: "Wie viel vom Körper dabei ist: nur Kopf und Hals, dazu die Schultern, oder Schultern und Brust wie bei römischen Büsten.", en: "How much of the body there is: only the head and neck, the shoulders too, or shoulders and chest as on Roman busts." } },
    size: { type: "number", label: { de: "Größe", en: "Size" }, min: 0.3, max: 0.9, step: 0.01, default: 0.68, unit: "m",
      describe: { de: "Höhe der Büste vom Fuß bis zum Scheitel: 0,3 m eine kleine Büste für das Regal, 0,62 m lebensgroß mit Brust, 0,9 m überlebensgroß.", en: "Height of the bust from its foot to the crown: 0.3 m a small bust for a shelf, 0.62 m life size with chest, 0.9 m larger than life." } },
    shoulders: { type: "number", label: { de: "Schulterbreite", en: "Shoulder width" }, min: 0.75, max: 1.25, step: 0.01, default: 1,
      describe: { de: "Breite der Schultern im Verhältnis zum Kopf: 0,8 schmal wie bei einer Frau oder einem Kind, 1 üblich, 1,2 breit wie bei einem Feldherrn.", en: "Width of the shoulders compared with the head: 0.8 narrow as on a woman or a child, 1 usual, 1.2 broad as on a general." } },
    hair: { type: "choice", label: { de: "Haar", en: "Hair" }, options: ["short", "curls", "bald"], default: "curls",
      labels: { short: { de: "Kurz", en: "Short" }, curls: { de: "Locken", en: "Curls" }, bald: { de: "Glatze", en: "Bald" } },
      describe: { de: "Kurz: eine glatte Haarkappe. Locken: viele kleine Locken wie bei griechischen Köpfen. Glatze: ohne Haar.", en: "Short: a smooth cap of hair. Curls: many small curls as on Greek heads. Bald: no hair." } },
    beard: { type: "boolean", label: { de: "Bart", en: "Beard" }, default: false,
      describe: { de: "Ein Vollbart aus Locken an Kinn und Wangen, wie bei einem Philosophen.", en: "A full beard of curls on the chin and cheeks, as on a philosopher." } },
    wreath: { type: "boolean", label: { de: "Lorbeerkranz", en: "Laurel wreath" }, default: false,
      describe: { de: "Ein Lorbeerkranz um den Kopf, wie bei einem Kaiser oder Dichter.", en: "A laurel wreath around the head, as on an emperor or a poet." } },
    stand: { type: "choice", label: { de: "Unterbau", en: "Stand" }, options: ["column", "plinth", "none"], default: "column",
      labels: { column: { de: "Säule", en: "Column" }, plinth: { de: "Sockel", en: "Plinth" }, none: { de: "Keiner", en: "None" } },
      describe: { de: "Säule: eine runde Säule mit Fuß und Deckplatte. Sockel: ein eckiger Pfeiler mit Gesimsen. Keiner: die Büste steht auf ihrem Fuß, für ein Regal oder einen Tisch.", en: "Column: a round column with a base and a top slab. Plinth: a square pillar with mouldings. None: the bust stands on its foot, for a shelf or a table." } },
    height: { type: "number", label: { de: "Unterbauhöhe", en: "Stand height" }, min: 0.8, max: 1.4, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Höhe von Säule oder Sockel: 0,9 m niedrig, 1,1 m üblich, sodass das Gesicht etwa auf Augenhöhe ist, 1,3 m hoch.", en: "Height of the column or plinth: 0.9 m low, 1.1 m usual so that the face is about at eye level, 1.3 m tall." } },
    finish: { type: "choice", label: { de: "Werkstoff", en: "Material" }, options: ["marble", "bronze"], default: "marble",
      labels: { marble: { de: "Marmor", en: "Marble" }, bronze: { de: "Bronze", en: "Bronze" } },
      describe: { de: "Marmor: matter Stein. Bronze: glänzendes Metall.", en: "Marble: matt stone. Bronze: shiny metal." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#e4ded2",
      describe: { de: "Farbe der Büste: weißer Marmor #e4ded2, gelblicher Marmor #d8ccb0, Bronze #7a5530, grüne Bronze #4f6b55.", en: "Colour of the bust: white marble #e4ded2, yellowish marble #d8ccb0, bronze #7a5530, green bronze #4f6b55." } },
    stone: { type: "color", label: { de: "Unterbau", en: "Stand" }, default: "#5c5852",
      describe: { de: "Farbe von Säule oder Sockel: dunkler Marmor #5c5852, weißer Marmor #e4ded2, roter Marmor #7a3e34.", en: "Colour of the column or plinth: dark marble #5c5852, white marble #e4ded2, red marble #7a3e34." } },
  },
  presets: {
    emperor: { label: { de: "Kaiser", en: "Emperor" }, values: { hair: "short", wreath: true, shoulders: 1.15 } },
    philosopher: { label: { de: "Philosoph", en: "Philosopher" }, values: { hair: "curls", beard: true, stand: "plinth", stone: "#e4ded2" } },
    bronze: { label: { de: "Bronzebüste", en: "Bronze bust" }, values: { cut: "shoulders", size: 0.5, hair: "curls", finish: "bronze", colour: "#7a5530", stand: "none" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 16000, drawCalls: 2 },
  build(p) {
    // Draw calls: the bust (foot, body, head, hair, wreath) and the stand. Marble busts are solid stone; bronze ones
    // are hollow casts, hence the low density
    const t = new Parts();
    const figur = p.finish === "bronze" ? material("metal", p.colour, 3, 1500) : material("stone", p.colour, 6, 2700, { moss: 0 });
    const sockel = material("stone", p.stone, 1.5, 2600, { moss: 0 });
    const H = p.stand === "none" ? 0 : p.height;

    if (p.stand === "column") {
      // A round column: a plinth and a torus at the foot, a slightly tapering shaft, a neck ring and a top slab
      t.add(sockel, turned([[0.001, 0], [0.2, 0], [0.2, 0.05], [0.18, 0.055], [0.17, 0.07], [0.175, 0.085], [0.16, 0.1],
        [0.145, 0.11], [0.14, 0.13], [0.125, H - 0.13], [0.13, H - 0.12], [0.14, H - 0.105], [0.135, H - 0.095],
        [0.16, H - 0.07], [0.19, H - 0.055], [0.19, H], [0.001, H]], 32));
    } else if (p.stand === "plinth") {
      // A square pillar between a moulded foot and a moulded top
      t.add(sockel, rounded(0.4, 0.08, 0.4, 0.008, 0, 0.04, 0));
      t.add(sockel, rounded(0.35, 0.04, 0.35, 0.006, 0, 0.1, 0));
      t.add(sockel, rounded(0.3, H - 0.24, 0.3, 0.006, 0, 0.12 + (H - 0.24) / 2, 0));
      t.add(sockel, rounded(0.35, 0.04, 0.35, 0.006, 0, H - 0.1, 0));
      t.add(sockel, rounded(0.4, 0.08, 0.4, 0.008, 0, H - 0.04, 0));
    }

    // The bust is built life size with its foot at y = 0, then scaled to `size` and set on the stand
    const torso = p.cut === "chest" ? 0.25 : p.cut === "shoulders" ? 0.12 : 0;
    const fussH = 0.09, yn = fussH + torso, hc = yn + 0.163, k = p.size / (hc + 0.118);
    const setze = (g: ReturnType<typeof grid>) => g.scale(k, k, k).translate(0, H, 0);
    const W = 0.19 * p.shoulders;

    // The turned foot: a small round base under the body
    const rf = p.cut === "head" ? 0.07 : 0.085;
    t.add(figur, setze(turned([[0.001, 0], [rf, 0], [rf, 0.018], [rf * 0.8, 0.03], [rf * 0.62, 0.05], [rf * 0.72, 0.07],
      [rf * 0.85, 0.08], [rf * 0.85, fussH], [0.001, fussH]], 28)));

    if (torso > 0) {
      // Body: horizontal sections from the cut up into the neck. Below the shoulder points the width stays near W; above
      // them the shoulders round over and slope in to the neck. The cut rises at the sides, where the arms are cut off,
      // and the first row closes it to a point under the middle
      const y0 = fussH - 0.002, y1 = yn + 0.01, sy = yn - 0.085, heben = Math.min(0.08, torso * 0.32);
      const mass = (y: number): [number, number, number] => {
        if (y >= sy) {
          // A round deltoid at the shoulder point, then a straight slope up to the neck
          const u = Math.min(1, (y - sy) / (y1 - sy)), c = (W - 0.058) / (0.4 * 1.6);
          const a = u < 0.4 ? W - c * u * u : W - c * 0.16 - 2 * c * 0.4 * (u - 0.4);
          return [a, 0.056 + 0.034 * (1 - u) ** 0.8, 0.052 + 0.028 * (1 - u) ** 0.8];
        }
        const u = glatt((sy - y) / Math.max(0.08, torso - 0.05));
        // The chest stands out in front a little more than the back
        return [W * (1 - 0.2 * u), 0.09 + 0.012 * u, 0.08 - 0.006 * u];
      };
      t.add(figur, setze(grid(36, 25, (u, v) => {
        const th = u * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), unten = y0 + heben * Math.abs(c) ** 3;
        if (v < 0.02) return new Vector3(0, y0, 0);
        const y = unten + ((v * 25 - 1) / 24) * (y1 - unten), [a, vorn, hinten] = mass(y);
        return new Vector3(a * Math.sign(c) * Math.abs(c) ** 0.8, y, (s > 0 ? vorn : hinten) * Math.sign(s) * Math.abs(s) ** 0.9);
      }, (q) => new Vector3(q.x, 0, q.z))));
    }

    // The neck, from inside the body (or from the foot) up into the head
    const hals0 = torso > 0 ? yn - 0.04 : fussH - 0.005, rh = torso > 0 ? 0.054 : 0.058;
    // Without a body the neck flares out over the foot, as on a cast head
    const kragen: [number, number][] = torso > 0 ? [[rh, hals0]] : [[0.076, hals0], [0.072, hals0 + 0.012], [0.062, hals0 + 0.035]];
    t.add(figur, setze(turned([[0.001, hals0], ...kragen, [rh, yn], [0.052, yn + 0.05], [0.05, yn + 0.1], [0.001, yn + 0.1]], 20, 0, 0, -0.01)));

    // The head: sections from the chin (v = 0) to the crown (v = 1); the jaw is narrower than the skull, the back of the
    // skull bulges out above the neck
    const kopf = (v: number, th: number, aus = 0): Vector3 => {
      const r = Math.sin(Math.PI * v) + 1e-4, y = hc - 0.118 * Math.cos(Math.PI * v);
      const kiefer = v < 0.5 ? 0.78 + 0.22 * glatt(v / 0.5) : 1;
      const a = 0.077 * r ** 0.7 * kiefer + aus, vorn = 0.098 * r ** 0.55 + aus, hinten = 0.1 * r ** 0.8 * (v > 0.35 ? 1 : 0.85 + 0.15 * v / 0.35) + aus;
      const c = Math.cos(th), s = Math.sin(th);
      return new Vector3(a * Math.sign(c) * Math.abs(c) ** 0.85, y, (s > 0 ? vorn : -hinten) * Math.abs(s) ** 0.85);
    };
    const mitte = (q: Vector3) => new Vector3(q.x, 0, q.z);
    t.add(figur, setze(grid(32, 24, (u, v) => kopf(v, u * Math.PI * 2), mitte)));
    // The front of the face at height y, for nose, brows and lips
    const front = (y: number) => kopf(Math.acos(Math.min(1, Math.max(-1, (hc - y) / 0.118))) / Math.PI, Math.PI / 2).z;
    // The nose leans out from the bridge between the brows down to its tip, with a wing on each side
    const yn0 = hc - 0.012;
    t.add(figur, setze(new SphereGeometry(1, 10, 8).scale(0.01, 0.031, 0.011).rotateX(-0.32).translate(0, yn0, front(yn0) + 0.002)));
    // Brows over the eyes, the eyeballs, nose wings, lips and the ears at the sides
    for (const s of [-1, 1]) {
      t.add(figur, setze(new SphereGeometry(1, 10, 6).scale(0.023, 0.007, 0.01).rotateZ(-s * 0.1).translate(s * 0.028, hc + 0.03, front(hc + 0.03) - 0.008)));
      t.add(figur, setze(new SphereGeometry(1, 10, 6).scale(0.016, 0.01, 0.008).translate(s * 0.03, hc + 0.013, front(hc + 0.013) - 0.006)));
      t.add(figur, setze(new SphereGeometry(1, 8, 6).scale(0.008, 0.007, 0.008).translate(s * 0.011, hc - 0.04, front(hc - 0.04) + 0.003)));
      t.add(figur, setze(new SphereGeometry(1, 8, 8).scale(0.01, 0.03, 0.02).rotateY(s * 0.3).translate(s * 0.076, hc - 0.005, -0.012)));
    }
    t.add(figur, setze(new SphereGeometry(1, 10, 6).scale(0.022, 0.007, 0.01).translate(0, hc - 0.062, front(hc - 0.062) - 0.003)));

    // Curls: small spheres on a spiral over the skull, kept off the face; the beard covers chin and cheeks
    const locken = (n: number, v0: number, v1: number, r: number, frei: (v: number, th: number) => boolean) => {
      for (let i = 0; i < n; i++) {
        const v = v0 + (v1 - v0) * ((i + 0.5) / n), th = i * 2.39996;
        if (!frei(v, th)) continue;
        const q = kopf(v, th, 0.004);
        t.add(figur, setze(new SphereGeometry(r, 6, 4).translate(q.x, q.y, q.z)));
      }
    };
    // The face lies in front, between the temples; hair stops above the brows in front and runs down behind the ears
    const gesicht = (v: number, th: number) => Math.sin(th) > 0.35 && v < 0.78;
    if (p.hair === "curls") locken(170, 0.5, 0.99, 0.017, (v, th) => !gesicht(v, th));
    if (p.hair === "short") {
      t.add(figur, setze(grid(32, 10, (u, v) => {
        const th = u * Math.PI * 2, s = Math.sin(th), unten = s > 0 ? 0.62 + 0.18 * s : 0.42;
        return kopf(unten + (1 - unten) * v, th, 0.006 * Math.sin(Math.PI * Math.min(1, v * 4 + 0.15)) + 0.002);
      }, mitte)));
    }
    if (p.beard) locken(90, 0.04, 0.46, 0.014, (v, th) => Math.sin(th) > -0.1 && (Math.abs(Math.cos(th)) > 0.55 ? true : v < 0.24));

    if (p.wreath) {
      // A band around the head above the brows, with pairs of leaves pointing back to a knot at the nape
      const yk = hc + 0.06;
      t.add(figur, setze(new TorusGeometry(1, 0.006, 6, 36).rotateX(Math.PI / 2).scale(0.082, 1, 0.105).rotateX(-0.12).translate(0, yk, -0.004)));
      for (let i = 0; i < 18; i++) {
        const th = Math.PI / 2 + (i % 9 + 0.5) / 9 * Math.PI * 0.95 * (i < 9 ? 1 : -1);
        const x = 0.084 * Math.cos(th), z = 0.107 * Math.sin(th) - 0.004, y = yk - 0.12 * z * 0.12 / 0.1;
        for (const h of [-1, 1]) {
          t.add(figur, setze(new SphereGeometry(1, 6, 4).scale(0.007, 0.004, 0.02).rotateX(h * 0.5)
            .rotateY(Math.atan2(x, z) + (i < 9 ? -1 : 1) * 1.3).translate(x * 1.06, y + h * 0.008, z * 1.06)));
        }
      }
    }
    return t.group();
  },
});
