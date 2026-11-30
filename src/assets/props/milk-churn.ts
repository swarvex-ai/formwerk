import { CatmullRomCurve3, TubeGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const milkChurn = defineAsset({
  id: "milk-churn", category: "props",
  title: { de: "Milchkanne", en: "Milk churn" },
  description: {
    de: "Eine große Milchkanne aus Blech, wie sie auf Höfen, an der Milchbank und auf Bahnsteigen steht: ein runder Bauch, eine Schulter, ein enger Hals mit Deckel, zwei Griffe und Reifen gegen Stöße.",
    en: "A large sheet-metal milk churn as it stands on farms, at the roadside milk stand and on station platforms: a round body, a shoulder, a narrow neck with a lid, two handles and hoops against knocks.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.45, max: 0.9, step: 0.01, default: 0.72, unit: "m",
      describe: { de: "Höhe ohne Deckel: 0,45 m eine Kanne mit 20 Litern, 0,72 m die übliche mit 40 Litern, 0,9 m eine hohe alte Kanne.", en: "Height without the lid: 0.45 m a 20-litre churn, 0.72 m the usual 40-litre churn, 0.9 m a tall old churn." } },
    radius: { type: "number", label: { de: "Radius", en: "Radius" }, min: 0.12, max: 0.22, step: 0.005, default: 0.165, unit: "m",
      describe: { de: "Radius des Bauchs: 0,12 m eine schlanke Kanne, 0,165 m üblich, 0,22 m eine breite, gedrungene Kanne.", en: "Radius of the body: 0.12 m a slim churn, 0.165 m usual, 0.22 m a wide, squat churn." } },
    shoulder: { type: "number", label: { de: "Schulter", en: "Shoulder" }, min: 0.45, max: 0.75, step: 0.01, default: 0.6,
      describe: { de: "Wo der gerade Bauch endet und die Schulter zum Hals beginnt, als Anteil der Höhe: 0,45 eine lange, flache Schulter, 0,6 üblich, 0,75 ein hoher Bauch mit kurzer, steiler Schulter.", en: "Where the straight body ends and the shoulder towards the neck begins, as a share of the height: 0.45 a long, gentle shoulder, 0.6 usual, 0.75 a tall body with a short, steep shoulder." } },
    neck: { type: "number", label: { de: "Hals", en: "Neck" }, min: 0.07, max: 0.13, step: 0.005, default: 0.095, unit: "m",
      describe: { de: "Radius des Halses unter dem Rand: 0,07 m eng, 0,095 m üblich, 0,13 m weit zum leichten Ausgießen; höchstens 0,8 des Bauchradius.", en: "Radius of the neck below the rim: 0.07 m narrow, 0.095 m usual, 0.13 m wide for easy pouring; at most 0.8 of the body radius." } },
    handles: { type: "choice", label: { de: "Griffe", en: "Handles" }, options: ["loops", "ears", "none"], default: "loops",
      labels: { loops: { de: "Bügel", en: "Loops" }, ears: { de: "Ohren", en: "Ears" }, none: { de: "Keine", en: "None" } },
      describe: { de: "Zwei Bügel vom Hals hinunter zur Schulter, zwei waagerechte Ohren am Hals zum Heben oder keine Griffe.", en: "Two loops from the neck down to the shoulder, two level ears on the neck for lifting, or no handles." } },
    hoops: { type: "boolean", label: { de: "Reifen", en: "Hoops" }, default: true,
      describe: { de: "Ein Fußreifen unten und ein Reifen um die Mitte des Bauchs, die die Kanne beim Rollen und Abstellen schützen.", en: "A foot hoop at the bottom and a hoop round the middle of the body that protect the churn when it is rolled and set down." } },
    lid: { type: "boolean", label: { de: "Deckel", en: "Lid" }, default: true,
      describe: { de: "Ein Stülpdeckel mit Knauf auf dem Hals; ohne ihn ist die Kanne oben offen.", en: "A cap lid with a knob on the neck; without it the churn is open at the top." } },
    mark: { type: "boolean", label: { de: "Farbband", en: "Paint band" }, default: false,
      describe: { de: "Ein gemaltes Band um die Schulter, mit dem eine Molkerei ihre Kannen kennzeichnet.", en: "A painted band round the shoulder by which a dairy marks its churns." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#b8bcc0",
      describe: { de: "Farbe des Blechs: verzinkter Stahl #b8bcc0, Aluminium #d0d2d4, dunkles altes Blech #7a7c7e.", en: "Colour of the metal: galvanised steel #b8bcc0, aluminium #d0d2d4, dark old metal #7a7c7e." } },
    markColour: { type: "color", label: { de: "Bandfarbe", en: "Band colour" }, default: "#2a5aa0",
      describe: { de: "Farbe des gemalten Bands: Blau, Rot #b03028, Grün #3a7040.", en: "Colour of the painted band: blue, red #b03028, green #3a7040." } },
  },
  presets: {
    dairy: { label: { de: "Molkereikanne", en: "Dairy churn" }, values: { handles: "loops", hoops: true, mark: true } },
    "station-churn": { label: { de: "Bahnhofskanne", en: "Station churn" }, values: { height: 0.86, radius: 0.18, shoulder: 0.68, neck: 0.11, handles: "ears", colour: "#7a7c7e" } },
    "small-can": { label: { de: "Kleine Kanne", en: "Small can" }, values: { height: 0.46, radius: 0.125, shoulder: 0.5, neck: 0.075, hoops: false, colour: "#d0d2d4" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 2 },
  build(p) {
    // Drawn solid, the churn is hollow sheet metal: about 10 kg empty for the usual 40 litres
    const blech = material("metal", p.colour, 1, 170);
    const t = new Parts(), seg = 40;
    const h = p.height, r = p.radius, rn = Math.min(p.neck, 0.8 * r);
    // Heights: the straight body to ys, the shoulder up to yn, the neck up to the rim at h
    const ys = p.shoulder * h, yn = Math.max(ys + 0.05, h - Math.max(0.08, 0.16 * h));
    // The shoulder as a quarter curve from the body radius to the neck radius
    const rs = (u: number): number => rn + (r - rn) * Math.cos((u * Math.PI) / 2);
    const k = 0.012, lip = 0.012;
    const profil: [number, number][] = [[0, 0.004], [r - k, 0]];
    for (let i = 1; i <= 3; i++) { const a = (i / 3) * Math.PI / 2; profil.push([r - k + k * Math.sin(a), k - k * Math.cos(a)]); }
    // Points on the wall where hoops and the band sit, so they hug the profile
    const yf = 0.035, ym = 0.5 * ys;
    profil.push([r, yf], [r, ym - 0.02], [r, ym + 0.02], [r, ys]);
    for (let i = 1; i <= 8; i++) { const u = i / 8; profil.push([rs(u), ys + u * (yn - ys)]); }
    profil.push([rn, h - lip - 0.006], [rn + lip, h - lip], [rn + lip, h], [rn - 0.004, h], [rn - 0.004, yn], [0, yn]);
    t.add(blech, turned(profil, seg));

    // Hoops: a rolled foot ring and a band round the middle, each 6 mm proud of the wall
    if (p.hoops) {
      t.add(blech, turned([[r - 0.001, 0.004], [r + 0.006, 0.008], [r + 0.006, yf - 0.004], [r - 0.001, yf]], seg));
      t.add(blech, turned([[r - 0.001, ym - 0.02], [r + 0.005, ym - 0.016], [r + 0.005, ym + 0.016], [r - 0.001, ym + 0.02]], seg));
    }

    // Paint band round the shoulder, on its lower third, 2 mm proud of the metal
    if (p.mark) {
      const band: [number, number][] = [];
      for (let i = 0; i <= 4; i++) { const u = 0.08 + (i / 4) * 0.3; band.push([rs(u) + 0.002, ys + u * (yn - ys)]); }
      t.add(material("paint", p.markColour, 1, 170), turned(band, seg));
    }

    // Lid: a cap over the rim with a domed top and a turned knob
    if (p.lid) {
      const rl = rn + lip + 0.006, yl = h - 0.02;
      t.add(blech, turned([[rn + lip + 0.001, yl], [rl, yl], [rl, h + 0.012], [rl - 0.01, h + 0.022], [0.5 * rl, h + 0.03], [0, h + 0.032]], seg));
      const kn = h + 0.031;
      t.add(blech, turned([[0, kn], [0.012, kn], [0.008, kn + 0.012], [0.018, kn + 0.022], [0.016, kn + 0.03], [0, kn + 0.032]], 16));
    }

    // Handles on ±x: loops from the neck down to the shoulder, or level ears on the neck
    const d = 0.009;
    for (const s of [-1, 1]) {
      if (p.handles === "loops") {
        const y0 = yn + 0.55 * (h - lip - yn), y1 = ys + 0.45 * (yn - ys), u1 = 0.45;
        const aus = Math.max(rs(u1), rn) + Math.max(0.05, 0.35 * r);
        const pts = [
          new Vector3(s * (rn - 0.002), y0, 0),
          new Vector3(s * (rn + 0.035), y0 + 0.012, 0),
          new Vector3(s * aus, 0.5 * (y0 + y1) + 0.01, 0),
          new Vector3(s * (rs(u1) + 0.02), y1 - 0.01, 0),
          new Vector3(s * (rs(u1) - 0.003), y1, 0),
        ];
        t.add(blech, new TubeGeometry(new CatmullRomCurve3(pts), 24, d, 8, false));
      } else if (p.handles === "ears") {
        const y = yn + 0.4 * (h - lip - yn), w = Math.min(0.045, 0.6 * rn), aus = rn + 0.06;
        const pts = [
          new Vector3(s * (rn - 0.002), y, -w),
          new Vector3(s * (aus - 0.01), y, -w),
          new Vector3(s * aus, y, 0),
          new Vector3(s * (aus - 0.01), y, w),
          new Vector3(s * (rn - 0.002), y, w),
        ];
        t.add(blech, new TubeGeometry(new CatmullRomCurve3(pts), 20, d, 8, false));
      }
    }
    return t.group();
  },
});
