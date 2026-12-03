import { CylinderGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const shipWheel = defineAsset({
  id: "ship-wheel", category: "props",
  title: { de: "Steuerrad", en: "Ship's wheel" },
  description: {
    de: "Das hölzerne Steuerrad eines Segelschiffs für Achterdecks, Piratenschiffe und Hafenkneipen: ein Radkranz auf gedrechselten Speichen, die außen als Griffe überstehen, mit einer Nabe auf einer Achse; es steht auf einer einzelnen Säule oder vor einer Trommel zwischen zwei Ständern, wahlweise mit einem zweiten Rad hinten; das Rad dreht sich als bewegliches Teil „wheel“.",
    en: "The wooden steering wheel of a sailing ship for quarterdecks, pirate ships and harbour taverns: a rim on turned spokes that stick out beyond it as handles, with a hub on an axle; it stands on a single pedestal or in front of a drum between two standards, optionally with a second wheel behind; the wheel turns as the movable part \"wheel\".",
  },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.6, max: 1.6, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Durchmesser des Radkranzes ohne die Griffe: 0,6 m ein kleines Rad auf einer Jacht, 1,1 m ein übliches Steuerrad auf einem Segelschiff, 1,5 m ein großes Rad auf einer Fregatte.", en: "Diameter of the rim without the handles: 0.6 m a small wheel on a yacht, 1.1 m a usual wheel on a sailing ship, 1.5 m a large wheel on a frigate." } },
    spokes: { type: "integer", label: { de: "Speichen", en: "Spokes" }, min: 6, max: 12, default: 8,
      describe: { de: "Wie viele Speichen von der Nabe ausgehen, jede mit einem Griff außen am Kranz: 6 bei kleinen Rädern, 8 am häufigsten, 10 oder 12 bei großen Rädern.", en: "How many spokes run out from the hub, each with a handle outside the rim: 6 on small wheels, 8 most often, 10 or 12 on large wheels." } },
    handles: { type: "number", label: { de: "Grifflänge", en: "Handle length" }, min: 0.06, max: 0.2, step: 0.01, default: 0.13, unit: "m",
      describe: { de: "Wie weit die gedrechselten Griffe über den Kranz hinausragen: 0,06 m kurze Knäufe, 0,13 m eine Hand breit mit Platz zum Greifen, 0,2 m lange Griffe wie auf alten Kriegsschiffen.", en: "How far the turned handles stick out beyond the rim: 0.06 m short knobs, 0.13 m a hand's width with room to grip, 0.2 m long handles as on old warships." } },
    height: { type: "number", label: { de: "Nabenhöhe", en: "Hub height" }, min: 0.9, max: 1.4, step: 0.01, default: 1.1, unit: "m",
      describe: { de: "Höhe der Nabe über dem Deck, etwa Brusthöhe des Steuermanns: 1,1 m üblich; bei großen Rädern steigt sie von selbst, damit die Griffe 12 cm über dem Deck bleiben.", en: "Height of the hub above the deck, about the helmsman's chest: 1.1 m usual; on large wheels it rises by itself so the handles stay 12 cm above the deck." } },
    stand: { type: "choice", label: { de: "Gestell", en: "Stand" }, options: ["pedestal", "drum", "double"], default: "drum",
      labels: { pedestal: { de: "Säule", en: "Pedestal" }, drum: { de: "Trommel", en: "Drum" }, double: { de: "Doppelrad", en: "Double wheel" } },
      describe: { de: "Säule: das Rad auf einer einzelnen Holzsäule, wie auf Jachten; Trommel: das Rad vor einer Seiltrommel zwischen zwei Ständern, wie auf Segelschiffen; Doppelrad: die Trommel mit einem zweiten Rad hinten, für zwei Rudergänger auf großen Schiffen.", en: "Pedestal: the wheel on a single wooden column, as on yachts; drum: the wheel in front of a rope drum between two standards, as on sailing ships; double wheel: the drum with a second wheel behind, for two helmsmen on large ships." } },
    fittings: { type: "choice", label: { de: "Beschläge", en: "Fittings" }, options: ["brass", "iron"], default: "brass",
      labels: { brass: { de: "Messing", en: "Brass" }, iron: { de: "Eisen", en: "Iron" } },
      describe: { de: "Metall der Nabenkappe, des Bandes auf dem Kranz, der Achse und der Lager: Messing glänzt golden wie auf gepflegten Schiffen, Eisen ist dunkel wie auf Arbeits- und Piratenschiffen.", en: "Metal of the hub cap, the band on the rim, the axle and the bearings: brass shines golden as on well-kept ships, iron is dark as on working and pirate ships." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#7a4e2c",
      describe: { de: "Farbe des Holzes: #7a4e2c geöltes Teakholz, #5a3620 dunkle alte Eiche, #a8703a frisch lackiertes Mahagoni.", en: "Colour of the wood: #7a4e2c oiled teak, #5a3620 dark old oak, #a8703a freshly varnished mahogany." } },
  },
  presets: {
    galleon: { label: { de: "Galeone", en: "Galleon" }, values: { stand: "drum", diameter: 1.3, spokes: 10, fittings: "iron", wood: "#5a3620" } },
    yacht: { label: { de: "Jacht", en: "Yacht" }, values: { stand: "pedestal", diameter: 0.7, handles: 0.08, wood: "#a8703a" } },
    "man-of-war": { label: { de: "Linienschiff", en: "Man-of-war" }, values: { stand: "double", diameter: 1.5, spokes: 10, handles: 0.16 } },
  },
  rig: { wheel: { label: { de: "Rad", en: "Wheel" }, type: "rotate", axis: [0, 0, 1], min: 0, max: 360 } },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    const holz = material("wood", p.wood, 1, 700);
    const metall = p.fittings === "brass" ? material("metal", "#b08a3e", 1, 8500) : material("iron", "#2c2d30", 1, 7000, { rust: 0.25 });
    const R = p.diameter / 2, s = 0.6 + 0.4 * (p.diameter / 1.1), hl = p.handles;
    // The hub rises so the lowest handle clears the deck by 12 cm
    const H = Math.max(p.height, R + hl + 0.12);
    const wr = 0.065 * s, dr = 0.055 * s, rh = 0.085 * s, dh = 0.13 * s, rs = 0.021 * s;
    // A ring about the axle (along z) from radius a to b, w deep, centred at z
    const ring = (a: number, b: number, w: number, z: number) => turned([[a, -w / 2], [b, -w / 2], [b, w / 2], [a, w / 2], [a, -w / 2]], 48).rotateX(Math.PI / 2).translate(0, H, z);
    const radTeile = t.moving("wheel", 0, H, 0);

    // One wheel with its hub centred at z; the cap faces out (o = 1 forward, -1 back)
    const rad = (z: number, o: number) => {
      radTeile.add(holz, ring(R - wr, R, dr, z));
      radTeile.add(metall, ring(R - wr * 0.62, R - wr * 0.38, 0.006, z + o * (dr / 2 + 0.002)));
      // The hub: a turned drum with a rounded front, and a metal cap on its outer face
      radTeile.add(holz, turned([[0.0005, -dh / 2], [rh * 0.9, -dh / 2], [rh, -dh * 0.35], [rh, dh * 0.35], [rh * 0.9, dh / 2], [0.0005, dh / 2]], 20).rotateX(Math.PI / 2).translate(0, H, z));
      radTeile.add(metall, turned([[0.0005, 0], [rh * 0.7, 0], [rh * 0.65, 0.012], [rh * 0.4, 0.024], [0.0005, 0.028]], 16).rotateX((o * Math.PI) / 2).translate(0, H, z + (o * dh) / 2));
      // Spokes from inside the hub through the rim, turned with a bead at the hub, and a handle with two swells outside
      const spoke: [number, number][] = [
        [0.0005, rh * 0.5], [rs * 1.2, rh * 0.5], [rs * 1.5, rh + 0.015], [rs * 1.15, rh + 0.03], [rs, R - wr],
        [rs, R + 0.006], [rs * 1.35, R + 0.012], [rs * 0.85, R + 0.02], [rs * 1.3, R + hl * 0.45], [rs * 0.9, R + hl * 0.68],
        [rs * 1.35, R + hl * 0.86], [rs * 1.05, R + hl * 0.97], [0.0005, R + hl],
      ];
      for (let k = 0; k < p.spokes; k++) radTeile.add(holz, turned(spoke, 8).rotateZ((k * 2 * Math.PI) / p.spokes).translate(0, H, z));
    };

    if (p.stand === "pedestal") {
      // A square column on a plinth, a cap under the axle bearing; the wheel in front on a short axle
      const zw = 0.13 + 0.06 + dh / 2;
      t.add(holz, rounded(0.46, 0.08, 0.46, 0.012, 0, 0.04, 0));
      t.add(holz, rounded(0.34, 0.06, 0.34, 0.012, 0, 0.11, 0));
      t.add(holz, rounded(0.2, H - 0.06, 0.2, 0.015, 0, (H - 0.06) / 2 + 0.14, 0));
      t.add(holz, rounded(0.26, 0.06, 0.26, 0.012, 0, H + 0.11, 0));
      t.add(metall, new CylinderGeometry(0.06 * s, 0.06 * s, 0.02, 20).rotateX(Math.PI / 2).translate(0, H, 0.11));
      t.add(metall, new CylinderGeometry(0.022 * s, 0.022 * s, zw - 0.1, 12).rotateX(Math.PI / 2).translate(0, H, 0.1 + (zw - 0.1) / 2));
      rad(zw, 1);
    } else {
      // Two standards on floor sills, joined by floor rails; the drum turns between them with the wheel
      const L = 0.5 * s, zs = L / 2 + 0.04, zw = zs + 0.04 + 0.04 + dh / 2, rd = 0.13 * s;
      const sill = Math.max(0.6, 2 * rd + 0.36);
      for (const z of [-zs, zs]) {
        t.add(holz, rounded(sill, 0.1, 0.12, 0.012, 0, 0.05, z));
        t.add(holz, rounded(0.16, H + 0.06, 0.08, 0.012, 0, (H + 0.06) / 2 + 0.1, z));
        t.add(holz, rounded(0.22, 0.06, 0.12, 0.012, 0, H + 0.19, z));
        for (const o of [-1, 1]) t.add(metall, new CylinderGeometry(0.05 * s, 0.05 * s, 0.012, 20).rotateX(Math.PI / 2).translate(0, H, z + o * 0.046));
      }
      for (const x of [-1, 1]) t.add(holz, rounded(0.1, 0.08, 2 * zs + 0.12, 0.012, x * (sill / 2 - 0.05), 0.04, 0));
      // The axle through both standards out to the wheels
      const zEnde = p.stand === "double" ? zw : zs + 0.05;
      t.add(metall, new CylinderGeometry(0.022 * s, 0.022 * s, zw + zEnde, 12).rotateX(Math.PI / 2).translate(0, H, (zw - zEnde) / 2));
      // The drum, where the tiller ropes wind: staved wood with a metal band at each end
      radTeile.add(holz, new CylinderGeometry(rd, rd, 2 * zs - 0.1, 24).rotateX(Math.PI / 2).translate(0, H, 0));
      for (const o of [-1, 1]) radTeile.add(metall, ring(rd - 0.004, rd + 0.006, 0.03, o * (zs - 0.08)));
      rad(zw, 1);
      if (p.stand === "double") rad(-zw, -1);
    }
    return t.group();
  },
});
