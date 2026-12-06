import { CylinderGeometry, ExtrudeGeometry, Path, Shape } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const cinemaSeats = defineAsset({
  id: "cinema-seats", category: "furniture",
  title: { de: "Kinosessel", en: "Cinema seats" },
  description: {
    de: "Eine Reihe Kinosessel für Kino, Theater und Hörsaal: gepolsterte Sitze zwischen Seitenwangen, jede Wange trägt eine Armlehne, die Rückenlehnen neigen sich nach hinten; klassisch mit gusseisernen Wangen und Armlehnen aus Holz oder modern mit Kunststoffwangen, breiten Armlehnen und Becherhaltern. Alle Sitze klappen zusammen hoch (bewegliches Teil „seats“).",
    en: "A row of cinema seats for cinemas, theatres and lecture halls: upholstered seats between side standards, each standard carries an armrest, the backs lean back; classic with cast-iron standards and wooden armrests or modern with plastic standards, wide armrests and cup holders. All seats fold up together (movable part \"seats\").",
  },
  params: {
    seats: { type: "number", label: { de: "Sitze", en: "Seats" }, min: 1, max: 4, step: 1, default: 3,
      describe: { de: "Wie viele Sitze nebeneinander in der Reihe stehen, mit einer Wange mehr als Sitze: 1 ein einzelner Sessel, 3 ein Stück Reihe, 4 eine kurze Reihe; für lange Reihen stellt man mehrere nebeneinander.", en: "How many seats stand side by side in the row, with one standard more than seats: 1 a single seat, 3 a piece of a row, 4 a short row; for long rows place several side by side." } },
    seatWidth: { type: "number", label: { de: "Sitzbreite", en: "Seat width" }, min: 0.46, max: 0.6, step: 0.01, default: 0.5, unit: "m",
      describe: { de: "Lichte Breite eines Sitzes zwischen zwei Wangen: 0,46 m in einem alten Theater, 0,5 m im Kino, 0,6 m in einem Luxuskino.", en: "Clear width of one seat between two standards: 0.46 m in an old theatre, 0.5 m in a cinema, 0.6 m in a luxury cinema." } },
    backHeight: { type: "number", label: { de: "Lehnenhöhe", en: "Back height" }, min: 0.45, max: 0.75, step: 0.01, default: 0.55, unit: "m",
      describe: { de: "Höhe der Rückenlehne über dem Sitz: 0,45 m niedrig wie im Hörsaal, 0,55 m üblich, 0,75 m hoch mit Kopfteil wie in einem Luxuskino.", en: "Height of the back above the seat: 0.45 m low as in a lecture hall, 0.55 m usual, 0.75 m tall with a head part as in a luxury cinema." } },
    style: { type: "choice", label: { de: "Bauart", en: "Style" }, options: ["classic", "modern"], default: "classic",
      labels: { classic: { de: "Klassisch", en: "Classic" }, modern: { de: "Modern", en: "Modern" } },
      describe: { de: "Klassisch: geschwungene Wangen aus Gusseisen mit einem runden Durchbruch, schmale Armlehnen und Lehnenrücken aus Holz; modern: glatte Wangen, breite Armlehnen und Lehnenrücken aus dunklem Kunststoff.", en: "Classic: curved cast-iron standards with a round opening, narrow armrests and back shells of wood; modern: plain standards, wide armrests and back shells of dark plastic." } },
    cupHolders: { type: "boolean", label: { de: "Becherhalter", en: "Cup holders" }, default: false,
      describe: { de: "An: ein runder Becherhalter vorn in jeder Armlehne, aus dem Material der Armlehne. Aus: keiner.", en: "On: a round cup holder at the front of every armrest, in the armrest's material. Off: none." } },
    colour: { type: "color", label: { de: "Bezug", en: "Upholstery" }, default: "#8e1f24",
      describe: { de: "Farbe des Polsterstoffs: Kinorot #8e1f24, Dunkelblau #24345e, Anthrazit #33353a, Grün #2f5a44.", en: "Colour of the upholstery: cinema red #8e1f24, dark blue #24345e, anthracite #33353a, green #2f5a44." } },
  },
  presets: {
    classic: { label: { de: "Altes Kino", en: "Old cinema" }, values: { seats: 3, seatWidth: 0.48, backHeight: 0.55, style: "classic", cupHolders: false, colour: "#8e1f24" } },
    multiplex: { label: { de: "Multiplex", en: "Multiplex" }, values: { seats: 2, seatWidth: 0.56, backHeight: 0.72, style: "modern", cupHolders: true, colour: "#24345e" } },
    "lecture-hall": { label: { de: "Hörsaal", en: "Lecture hall" }, values: { seats: 4, seatWidth: 0.46, backHeight: 0.45, style: "modern", cupHolders: false, colour: "#33353a" } },
  },
  rig: { seats: { label: { de: "Sitze", en: "Seats" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 90 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    // Four draw calls: upholstery, the standards, the armrests with the back shells, and the seats that fold up.
    // Modern standards and armrests share one plastic, so that style needs three.
    const classic = p.style === "classic";
    const stoff = material("paint", p.colour, 1, 120);
    const kunststoff = material("plastic", "#1d1e21", 1, 900);
    const wange = classic ? material("iron", "#2a2a2c", 1, 3000, { rust: 0.1 }) : kunststoff;
    const arm = classic ? material("wood", "#6b4428", 1, 650, { grain: "part" }) : kunststoff;
    const t = new Parts();
    const n = p.seats, sw = p.seatWidth, ts = classic ? 0.03 : 0.05, P = sw + ts, aw = classic ? 0.06 : 0.1;
    const ya = 0.62, yh = 0.4, zh = -0.16, tilt = 0.2, bh = p.backHeight;

    // A standard: a cast-iron silhouette with a round opening, or a plain plastic panel; an armrest on each
    const eisen = new Shape();
    eisen.moveTo(-0.34, 0).lineTo(0.14, 0).lineTo(0.14, 0.03).lineTo(0.05, 0.06).quadraticCurveTo(0, 0.35, 0.08, ya);
    eisen.lineTo(-0.32, ya).quadraticCurveTo(-0.36, 0.3, -0.3, 0.06).lineTo(-0.34, 0.03).lineTo(-0.34, 0);
    eisen.holes.push(new Path().absarc(-0.15, 0.2, 0.08, 0, Math.PI * 2, false));
    for (let i = 0; i <= n; i++) {
      const x = (i - n / 2) * P;
      if (classic) t.add(wange, new ExtrudeGeometry(eisen, { depth: ts, bevelEnabled: false, curveSegments: 10 }).rotateY(-Math.PI / 2).translate(x + ts / 2, 0, 0));
      else t.add(wange, rounded(ts, ya, 0.52, 0.015, x, ya / 2, -0.1, 2));
      t.add(arm, grained(rounded(aw, 0.035, 0.5, 0.012, x, ya + 0.0175, -0.08, 2), "z"));
      if (p.cupHolders) {
        // The cup sits in the armrest's front end: out along its floor, up the outside, over the rim and down inside
        const rc = 0.042, hc = 0.07;
        t.add(arm, turned([[0, 0], [rc * 0.85, 0], [rc, 0.01], [rc, hc], [rc - 0.006, hc], [rc - 0.006, 0.012], [0, 0.012]], 18, x, ya + 0.04 - hc, 0.17 + rc - 0.03));
      }
    }

    // The backs lean back between the standards, a little wider than the clear width so they sit in the standards;
    // a shell covers each one behind
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * P;
      t.add(stoff, rounded(sw + 0.01, bh, 0.08, 0.03, 0, bh / 2, 0, 3).rotateX(-tilt).translate(x, 0.44, -0.27));
      t.add(arm, grained(rounded(sw + 0.01, bh + 0.02, 0.015, 0.006, 0, bh / 2, -0.0475, 1).rotateX(-tilt).translate(x, 0.44, -0.27), "y"));
      // The hinge pins out of the standards into the seat's sides
      for (const s of [-1, 1]) t.add(wange, new CylinderGeometry(0.012, 0.012, 0.03, 10).rotateZ(Math.PI / 2).translate(x + s * (sw / 2 - 0.005), yh, zh));
    }

    // All seats fold up together about the hinge line at their back edge (rig "seats")
    const seats = t.moving("seats", 0, yh, zh);
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * P;
      seats.add(stoff, rounded(sw - 0.01, 0.1, 0.44, 0.03, x, yh, zh + 0.22, 3));
    }
    return t.group();
  },
});
