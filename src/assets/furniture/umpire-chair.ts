import { BoxGeometry, BufferGeometry, CylinderGeometry, Quaternion, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

/** A steel tube (round) or a painted post (square) of half-thickness r from a to b. */
function stab(r: number, a: Vector3, b: Vector3, square: boolean): BufferGeometry {
  const d = b.clone().sub(a), g = square ? new BoxGeometry(2 * r, d.length(), 2 * r) : new CylinderGeometry(r, r, d.length(), 10);
  g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

export const umpireChair = defineAsset({
  id: "umpire-chair", category: "furniture",
  title: { de: "Schiedsrichterstuhl", en: "Umpire chair" },
  description: {
    de: "Ein hoher Schiedsrichterstuhl für Tennis und Volleyball: vier Beine, hinten als Leiter mit Sprossen, oben eine Plattform mit Sitz, Rückenlehne und Armlehnen, wahlweise ein Schreibbrett vorn und ein Sonnendach.",
    en: "A tall umpire chair for tennis and volleyball: four legs, the back ones a ladder with rungs, on top a platform with a seat, backrest and armrests, optionally a writing board in front and a sunshade.",
  },
  params: {
    height: { type: "number", label: { de: "Höhe der Plattform", en: "Platform height" }, min: 1, max: 2.2, step: 0.05, default: 1.6, unit: "m",
      describe: { de: "Höhe der Plattform über dem Boden, der Sitz liegt 0,45 m darüber: 1,6 m auf einem Tennisplatz, 1,2 m auf einem Vereinsplatz, 2,2 m sehr hoch.", en: "Height of the platform above the ground; the seat is 0.45 m above it: 1.6 m at a tennis court, 1.2 m at a club court, 2.2 m very tall." } },
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 0.9, step: 0.01, default: 0.75, unit: "m",
      describe: { de: "Breite der Plattform und des Sitzes zwischen den Beinen: 0,6 m schmal, 0,75 m üblich, 0,9 m breit.", en: "Width of the platform and the seat between the legs: 0.6 m narrow, 0.75 m usual, 0.9 m wide." } },
    splay: { type: "number", label: { de: "Spreizung", en: "Splay" }, min: 0, max: 8, step: 0.5, default: 4, unit: "°",
      describe: { de: "Wie weit die Beine zur Seite nach außen stehen: 0° senkrecht, 4° üblich, 8° breit und standfest.", en: "How far the legs lean out to the sides: 0° upright, 4° usual, 8° wide and steady." } },
    frame: { type: "choice", label: { de: "Gestell", en: "Frame" }, options: ["steel", "wood"],
      labels: { steel: { de: "Stahlrohr", en: "Steel tube" }, wood: { de: "Holz, lackiert", en: "Painted wood" } }, default: "steel",
      describe: { de: "Woraus Beine, Leiter und Lehnen sind: runde Stahlrohre oder eckige, lackierte Holzpfosten wie auf alten Rasenplätzen.", en: "What the legs, ladder and rests are made of: round steel tubes, or square painted wooden posts as on old grass courts." } },
    tray: { type: "boolean", label: { de: "Schreibbrett", en: "Writing board" }, default: true,
      describe: { de: "Ein Brett vorn zwischen den Armlehnen für den Spielbericht.", en: "A board across the front between the armrests for the score sheet." } },
    shade: { type: "boolean", label: { de: "Sonnendach", en: "Sunshade" }, default: false,
      describe: { de: "Ein flaches Dach über dem Sitz auf zwei Stangen hinter der Lehne.", en: "A flat roof over the seat on two poles behind the backrest." } },
    colour: { type: "color", label: { de: "Gestellfarbe", en: "Frame colour" }, default: "#2e4a3a",
      describe: { de: "Farbe des Gestells: Dunkelgrün #2e4a3a, Blau #2a5aa8, Weiß #e8e6e0.", en: "Colour of the frame: dark green #2e4a3a, blue #2a5aa8, white #e8e6e0." } },
    seat: { type: "color", label: { de: "Sitzfarbe", en: "Seat colour" }, default: "#f0eee8",
      describe: { de: "Farbe von Sitz, Rückenlehne und Plattform: Weiß #f0eee8, Dunkelgrün #2e4a3a, Blau #2a5aa8.", en: "Colour of the seat, backrest and platform: white #f0eee8, dark green #2e4a3a, blue #2a5aa8." } },
    canopy: { type: "color", label: { de: "Dachfarbe", en: "Shade colour" }, default: "#2e4a3a",
      describe: { de: "Farbe des Sonnendachs: Dunkelgrün #2e4a3a, Blau #2a5aa8, Weiß #f0eee8.", en: "Colour of the sunshade: dark green #2e4a3a, blue #2a5aa8, white #f0eee8." } },
  },
  presets: {
    "grass-court": { label: { de: "Rasenplatz", en: "Grass court" }, values: { frame: "wood", colour: "#2a4a30", seat: "#2a4a30", shade: true, canopy: "#2a4a30" } },
    "hard-court": { label: { de: "Hartplatz", en: "Hard court" }, values: { height: 1.8, colour: "#2a5aa8", shade: true, canopy: "#2a5aa8" } },
    club: { label: { de: "Vereinsplatz", en: "Club court" }, values: { height: 1.2, width: 0.65, splay: 2, tray: false, colour: "#e8e6e0", seat: "#2e4a3a" } },
  },
  physics: { body: "static", collider: "hull" },
  budget: { triangles: 8000, drawCalls: 3 },
  build(p) {
    const eckig = p.frame === "wood";
    const gestell = eckig ? material("paint", p.colour, 1, 600) : material("metal", p.colour, 1, 900);
    const sitz = material("plastic", p.seat);
    const dach = material("plastic", p.canopy, 1, 150);
    const t = new Parts();
    const H = p.height, W = p.width, D = 0.75, r = eckig ? 0.022 : 0.021;
    const o = H * Math.tan((p.splay * Math.PI) / 180), L = H * Math.tan((16 * Math.PI) / 180), zc = L / 2;
    const x = W / 2 - r;
    // The legs: the front ones upright in z, the back ones lean back as a ladder; both spread by the splay
    const fuss = (s: number, vorn: boolean) => new Vector3(s * (x + o), 0, vorn ? D / 2 - r + zc : -D / 2 + r - L + zc);
    const kopf = (s: number, vorn: boolean) => new Vector3(s * x, H, vorn ? D / 2 - r + zc : -D / 2 + r + zc);
    const bein = (s: number, vorn: boolean, y: number) => fuss(s, vorn).lerp(kopf(s, vorn), y / H);
    for (const s of [-1, 1]) for (const vorn of [true, false]) t.add(gestell, stab(r, fuss(s, vorn), kopf(s, vorn), eckig));
    // Braces on the sides and the front, rungs at the back
    const rb = r * 0.7;
    for (const s of [-1, 1]) for (const y of [0.15 * H, 0.6 * H]) t.add(gestell, stab(rb, bein(s, true, y), bein(s, false, y), eckig));
    t.add(gestell, stab(rb, bein(-1, true, 0.15 * H), bein(1, true, 0.15 * H), eckig));
    const sprossen = Math.max(3, Math.round(H / 0.3));
    for (let k = 1; k < sprossen; k++) {
      const y = (k * H) / sprossen;
      t.add(gestell, stab(rb, bein(-1, false, y), bein(1, false, y), eckig));
    }
    // The platform on top of the legs
    t.add(sitz, rounded(W + 0.04, 0.04, D + 0.04, 0.008, 0, H + 0.02, zc));
    // Posts above the platform: the front ones carry the armrests, the back ones the backrest
    const zf = D / 2 - r + zc, zb = -D / 2 + r + zc, ya = H + 0.66, yl = H + 1.04;
    for (const s of [-1, 1]) {
      t.add(gestell, stab(r, new Vector3(s * x, H + 0.04, zf), new Vector3(s * x, ya, zf), eckig));
      t.add(gestell, stab(r, new Vector3(s * x, H + 0.04, zb), new Vector3(s * x, yl, zb), eckig));
      // Armrest and the rail under the seat
      t.add(gestell, rounded(0.05, 0.03, D + 0.02, 0.008, s * x, ya + 0.015, zc));
      t.add(gestell, stab(rb, new Vector3(s * x, H + 0.42, zf), new Vector3(s * x, H + 0.42, zb), eckig));
    }
    // Seat on a cross rail, backrest and the writing board
    const ws = W - 4 * r - 0.01, ts = 0.46;
    t.add(sitz, rounded(ws, 0.05, ts, 0.012, 0, H + 0.45, zb + r + ts / 2));
    t.add(gestell, stab(rb, new Vector3(-x, H + 0.42, zb + r + ts * 0.5), new Vector3(x, H + 0.42, zb + r + ts * 0.5), eckig));
    t.add(sitz, rounded(ws, 0.42, 0.035, 0.012, 0, H + 0.76, zb));
    if (p.tray) t.add(sitz, rounded(W + 0.06, 0.025, 0.24, 0.006, 0, ya + 0.0425, zf + 0.06));
    // The sunshade: two poles behind the backrest, a sloping roof with a valance and two struts
    if (p.shade) {
      const top = H + 1.95, front = H + 1.85, z0 = zb - 0.1, z1 = zf + 0.35, wr = W + 0.4;
      for (const s of [-1, 1]) {
        t.add(gestell, stab(rb, new Vector3(s * x, yl, zb), new Vector3(s * x, top - 0.02, zb), eckig));
        t.add(gestell, stab(rb * 0.8, new Vector3(s * x, H + 1.45, zb), new Vector3(s * (x + 0.1), front - 0.02, z1 - 0.05), eckig));
      }
      const neig = Math.atan2(top - front, z1 - z0), len = Math.hypot(top - front, z1 - z0);
      t.add(dach, rounded(wr, 0.02, len, 0.005).rotateX(neig).translate(0, (top + front) / 2, (z0 + z1) / 2));
      t.add(dach, new BoxGeometry(wr, 0.14, 0.01).translate(0, front - 0.07, z1));
      for (const s of [-1, 1]) t.add(dach, rounded(0.01, 0.14, len, 0.004).rotateX(neig).translate(s * wr / 2, (top + front) / 2 - 0.07, (z0 + z1) / 2));
    }
    return t.group();
  },
});
