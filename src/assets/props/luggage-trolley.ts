import { BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const luggageTrolley = defineAsset({
  id: "luggage-trolley", category: "props",
  title: { de: "Gepäckwagen", en: "Luggage trolley" },
  description: {
    de: "Ein Gepäckwagen für Hotelhallen, Bahnhöfe und Flughäfen: eine Plattform mit Teppich auf vier Lenkrollen, darüber ein Gestell aus Messingrohr, als Bogen an beiden Enden mit einer Kleiderstange dazwischen, als eckiger Rahmen mit Stange oder nur als Schiebebügel an einem Ende; ein schwarzer Stoßschutz läuft um die Plattform.",
    en: "A luggage trolley for hotel lobbies, stations and airports: a carpeted platform on four swivel castors, above it a frame of brass tube, as an arch at both ends with a hanging rail between them, as a square frame with a rail or only as a push handle at one end; a black bumper runs round the platform.",
  },
  params: {
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.9, max: 1.4, step: 0.01, default: 1.15, unit: "m",
      describe: { de: "Länge der Plattform entlang x: 0,9 m ein kleiner Wagen für eine Pension, 1,15 m üblich im Hotel, 1,4 m ein großer Wagen für eine Reisegruppe.", en: "Length of the platform along x: 0.9 m a small trolley for a guest house, 1.15 m usual in a hotel, 1.4 m a large trolley for a tour group." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.55, max: 0.75, step: 0.01, default: 0.62, unit: "m",
      describe: { de: "Breite der Plattform von vorn nach hinten: 0,55 m schmal für enge Aufzüge, 0,62 m üblich, 0,75 m breit.", en: "Width of the platform from front to back: 0.55 m narrow for small lifts, 0.62 m usual, 0.75 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.5, max: 2, step: 0.01, default: 1.8, unit: "m",
      describe: { de: "Höhe der Kleiderstange über dem Boden: 1,5 m für kurze Jacken, 1,8 m üblich, 2,0 m für lange Mäntel und Kleider. Der Schiebebügel ist immer etwa 1 m hoch.", en: "Height of the hanging rail above the floor: 1.5 m for short jackets, 1.8 m usual, 2.0 m for long coats and dresses. The push handle is always about 1 m tall." } },
    wheel: { type: "number", label: { de: "Rollen", en: "Wheels" }, min: 0.05, max: 0.1, step: 0.005, default: 0.075, unit: "m",
      describe: { de: "Radius der Rollen: 0,05 m kleine Rollen für glatte Böden, 0,075 m üblich, 0,1 m große Rollen für Teppich und Schwellen.", en: "Radius of the wheels: 0.05 m small wheels for smooth floors, 0.075 m usual, 0.1 m large wheels for carpet and door sills." } },
    frame: { type: "choice", label: { de: "Gestell", en: "Frame" }, options: ["arch", "square", "handle"], default: "arch",
      labels: { arch: { de: "Bögen", en: "Arches" }, square: { de: "eckig", en: "Square" }, handle: { de: "Schiebebügel", en: "Push handle" } },
      describe: { de: "Das Gestell aus Rohr: an beiden Enden ein runder Bogen mit einer Kleiderstange oben dazwischen wie im Grandhotel, an beiden Enden ein eckiger Rahmen mit Stange, oder nur ein Schiebebügel an einem Ende wie ein Plattformwagen am Bahnhof.", en: "The tube frame: a round arch at both ends with a hanging rail between their tops as in a grand hotel, a square frame at both ends with a rail, or only a push handle at one end like a platform trolley at a station." } },
    carpet: { type: "color", label: { de: "Teppich", en: "Carpet" }, default: "#8a1e24",
      describe: { de: "Farbe des Teppichs auf der Plattform: #8a1e24 Hotelrot, #1f3a5a Königsblau, #2f4a32 Grün, #3a3634 Anthrazit.", en: "Colour of the carpet on the platform: #8a1e24 hotel red, #1f3a5a royal blue, #2f4a32 green, #3a3634 charcoal." } },
    tube: { type: "color", label: { de: "Rohr", en: "Tube" }, default: "#c89a3c",
      describe: { de: "Farbe des Rohrgestells: #c89a3c Messing, #c8ccd0 Chrom, #2a2a2a schwarz lackiert.", en: "Colour of the tube frame: #c89a3c brass, #c8ccd0 chrome, #2a2a2a black paint." } },
  },
  presets: {
    "grand-hotel": { label: { de: "Grandhotel", en: "Grand hotel" }, values: { length: 1.2, height: 1.85, frame: "arch", carpet: "#8a1e24", tube: "#c89a3c" } },
    modern: { label: { de: "Modern", en: "Modern" }, values: { length: 1.1, height: 1.7, frame: "square", carpet: "#3a3634", tube: "#c8ccd0" } },
    station: { label: { de: "Bahnhof", en: "Station" }, values: { length: 1.3, width: 0.7, wheel: 0.1, frame: "handle", carpet: "#3a3634", tube: "#2a2a2a" } },
  },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 4000, drawCalls: 4 },
  build(p) {
    // Four draw calls: carpet, the tube frame (hollow: an effective density), black rubber and plastic, the wooden deck
    const teppich = material("paint", p.carpet, 1, 300), rohr = material("metal", p.tube, 1, 2500);
    const gummi = material("plastic", "#1c1c1e", 1, 1100), holz = material("wood", "#4a3424", 1, 600, { grain: "level" });
    const t = new Parts();
    const L = p.length, W = p.width, r = p.wheel, tr = 0.0125;
    // Deck: a wooden board 3 cm thick on the castors, the carpet on top, a rubber bumper round its edge
    const yd0 = 2 * r + 0.035, yd1 = yd0 + 0.03, yc = yd1 + 0.012;
    t.add(holz, new BoxGeometry(L, 0.03, W).translate(0, yd0 + 0.015, 0));
    t.add(teppich, rounded(L - 0.03, 0.012, W - 0.03, 0.004, 0, yd1 + 0.006, 0, 1));
    for (const s of [-1, 1]) {
      t.add(gummi, rounded(L + 0.03, 0.035, 0.015, 0.006, 0, yd0 + 0.015, s * (W / 2 + 0.0075), 1));
      t.add(gummi, rounded(0.015, 0.035, W, 0.006, s * (L / 2 + 0.0075), yd0 + 0.015, 0, 1));
    }
    // Four swivel castors under the corners: a mounting plate, a swivel, a fork and a wheel rolling along x with a hub
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = sx * (L / 2 - 0.1), z = sz * (W / 2 - 0.09);
      t.add(gummi, new BoxGeometry(0.07, 0.006, 0.06).translate(x, yd0 - 0.003, z));
      t.add(gummi, new CylinderGeometry(0.022, 0.022, 0.012, 12).translate(x, yd0 - 0.012, z));
      const yf = 2 * r + 0.017, fh = r + 0.02;
      t.add(gummi, new BoxGeometry(0.04, 0.006, 0.05).translate(x, yd0 - 0.021, z));
      for (const s of [-1, 1]) t.add(gummi, new BoxGeometry(0.03, fh, 0.004).translate(x, yf - fh / 2, z + s * 0.022));
      t.add(gummi, new CylinderGeometry(r, r, 0.03, 18).rotateX(Math.PI / 2).translate(x, r, z));
      t.add(rohr, new CylinderGeometry(0.4 * r, 0.4 * r, 0.034, 12).rotateX(Math.PI / 2).translate(x, r, z));
      t.add(rohr, new CylinderGeometry(0.005, 0.005, 0.05, 6).rotateX(Math.PI / 2).translate(x, r, z));
    }
    // The tube frame stands on the deck at the ends, with the uprights near the front and back edges
    const xe = L / 2 - 0.035, zu = W / 2 - 0.035, H = p.height;
    const upright = (x: number, z: number, top: number) => t.add(rohr, new CylinderGeometry(tr, tr, top - yc, 10).translate(x, (yc + top) / 2, z));
    const ball = (x: number, y: number, z: number) => t.add(rohr, new SphereGeometry(0.02, 10, 6).translate(x, y, z));
    const across = (x: number, y: number) => t.add(rohr, new CylinderGeometry(tr, tr, 2 * zu, 10).rotateX(Math.PI / 2).translate(x, y, 0));
    // A flange under every upright; the push handle stands at the left end only
    for (const sz of [-1, 1]) for (const sx of p.frame === "handle" ? [-1] : [-1, 1]) t.add(rohr, new CylinderGeometry(0.025, 0.025, 0.01, 12).translate(sx * xe, yc + 0.005, sz * zu));
    if (p.frame === "arch") {
      // A half circle on two uprights at each end, a ball at the crown, the hanging rail from crown to crown
      for (const sx of [-1, 1]) {
        const x = sx * xe, yb = H - zu;
        for (const sz of [-1, 1]) upright(x, sz * zu, yb);
        t.add(rohr, new TorusGeometry(zu, tr, 8, 24, Math.PI).rotateY(Math.PI / 2).translate(x, yb, 0));
        ball(x, H, 0);
      }
      t.add(rohr, new CylinderGeometry(tr, tr, 2 * xe, 10).rotateZ(Math.PI / 2).translate(0, H, 0));
    } else if (p.frame === "square") {
      // A square frame at each end with balls on its corners, the hanging rail between the middles of the top bars
      for (const sx of [-1, 1]) {
        const x = sx * xe;
        for (const sz of [-1, 1]) { upright(x, sz * zu, H); ball(x, H, sz * zu); }
        across(x, H);
      }
      t.add(rohr, new CylinderGeometry(tr, tr, 2 * xe, 10).rotateZ(Math.PI / 2).translate(0, H, 0));
    } else {
      // A push handle at the left end only, about 1 m tall, with a second bar half way up
      const x = -xe, yh = yc + 0.85;
      for (const sz of [-1, 1]) { upright(x, sz * zu, yh); ball(x, yh, sz * zu); }
      across(x, yh);
      across(x, (yc + yh) / 2);
    }
    return t.group();
  },
});
