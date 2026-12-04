import { Quaternion, TorusGeometry, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const punchingBag = defineAsset({
  id: "punching-bag", category: "props",
  title: { de: "Boxsack", en: "Punching bag" },
  description: { de: "Ein Boxsack aus Leder für Boxhallen, Fitnessräume und Keller: ein gefüllter Zylinder mit Bändern oben und unten, der an vier Ketten von einem freistehenden Stahlgestell hängt, oder ein Standboxsack auf einem runden, mit Wasser gefüllten Fuß; der Sack schwingt nach vorn.", en: "A leather punching bag for boxing gyms, fitness rooms and basements: a filled cylinder with bands at the top and bottom, hanging on four chains from a free-standing steel frame, or a free-standing bag on a round base filled with water; the bag swings forward." },
  params: {
    kind: { type: "choice", label: { de: "Art", en: "Kind" }, options: ["frame", "pedestal"], default: "frame",
      labels: { frame: { de: "Am Gestell", en: "On a frame" }, pedestal: { de: "Standboxsack", en: "Pedestal" } },
      describe: { de: "Am Gestell hängt der Sack an vier Ketten von einem Arm über ihm; ein Standboxsack steht auf einem runden Kunststofffuß, 0,6 m breit, mit Wasser oder Sand gefüllt.", en: "On a frame the bag hangs on four chains from an arm above it; a pedestal bag stands on a round plastic base, 0.6 m wide, filled with water or sand." } },
    length: { type: "number", label: { de: "Länge", en: "Length" }, min: 0.6, max: 1.5, step: 0.05, default: 1.2, unit: "m",
      describe: { de: "Länge des Sacks: 1,2 m bei einem üblichen schweren Sack, 1,5 m bei einem langen Thaiboxsack, 0,7 m für Kinder.", en: "Length of the bag: 1.2 m for a usual heavy bag, 1.5 m for a long Muay Thai bag, 0.7 m for children." } },
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.25, max: 0.45, step: 0.01, default: 0.35, unit: "m",
      describe: { de: "Durchmesser des Sacks: 0,35 m üblich, 0,3 m bei einem schlanken Thaiboxsack, 0,45 m bei einem dicken Sack für Tritte.", en: "Diameter of the bag: 0.35 m usual, 0.3 m for a slim Muay Thai bag, 0.45 m for a thick bag for kicks." } },
    drop: { type: "number", label: { de: "Bodenabstand", en: "Floor gap" }, min: 0.3, max: 0.7, step: 0.01, default: 0.45, unit: "m",
      describe: { de: "Abstand vom Boden bis zur Unterkante des hängenden Sacks: 0,45 m üblich, 0,3 m für Tritte gegen die Beine, 0,7 m für Schläge auf Kopfhöhe; das Gestell wächst mit. Beim Standboxsack ohne Wirkung.", en: "Gap from the floor to the bottom of the hanging bag: 0.45 m usual, 0.3 m for low kicks, 0.7 m for punches at head height; the frame grows with it. No effect on a pedestal bag." } },
    band: { type: "boolean", label: { de: "Mittelband", en: "Middle band" }, default: true,
      describe: { de: "An: ein breites Band in der Bandfarbe um die Mitte, wie ein Markenschild. Aus: nur die Bänder oben und unten.", en: "On: a wide band in the band colour around the middle, like a brand label. Off: only the bands at the top and bottom." } },
    colour: { type: "color", label: { de: "Lederfarbe", en: "Leather colour" }, default: "#8e2a22",
      describe: { de: "Farbe des Leders: #8e2a22 Rot, #1e1e20 Schwarz, #2a4f8e Blau.", en: "Colour of the leather: #8e2a22 red, #1e1e20 black, #2a4f8e blue." } },
    trim: { type: "color", label: { de: "Bandfarbe", en: "Band colour" }, default: "#1e1e20",
      describe: { de: "Farbe der Bänder oben, unten und in der Mitte: #1e1e20 Schwarz, #c9a227 Gold, #e8e4da Weiß.", en: "Colour of the bands at the top, the bottom and the middle: #1e1e20 black, #c9a227 gold, #e8e4da white." } },
  },
  presets: {
    "boxing-gym": { label: { de: "Boxhalle", en: "Boxing gym" }, values: { kind: "frame" } },
    "muay-thai": { label: { de: "Thaiboxsack", en: "Muay Thai bag" }, values: { length: 1.5, diameter: 0.3, drop: 0.3, colour: "#1e1e20", trim: "#c9a227" } },
    pedestal: { label: { de: "Standboxsack", en: "Pedestal bag" }, values: { kind: "pedestal", length: 0.9, diameter: 0.32, colour: "#2a4f8e", trim: "#e8e4da" } },
    kids: { label: { de: "Kinderboxsack", en: "Kids' bag" }, values: { length: 0.7, diameter: 0.28, drop: 0.35, colour: "#2f7a4a", band: false } },
  },
  rig: { swing: { label: { de: "Schwingen", en: "Swing" }, type: "rotate", axis: [-1, 0, 0], min: 0, max: 25 } },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 12000, drawCalls: 4 },
  build(p) {
    const stahl = material("metal", "#2e3034", 1, 2500), leder = material("paint", p.colour, 1, 450);
    const band = material("paint", p.trim, 1, 450), fuss = material("plastic", "#26272a", 1, 900);
    const kette = material("metal", "#b4b6ba", 1, 3000);
    const t = new Parts(), L = p.length, r = p.diameter / 2;
    // The bag from its bottom at y0, its axis at z: rounded bottom and shoulder, tape bands slightly proud of the leather
    const sack = (s: Parts, y0: number, z: number) => {
      s.add(leder, turned([[0, 0], [r * 0.72, 0], [r * 0.94, 0.012], [r, 0.05], [r, L - 0.05], [r * 0.94, L - 0.012], [r * 0.72, L], [0, L]], 32, 0, y0, z));
      const ring = (a: number, b: number) => s.add(band, turned([[r, a], [r + 0.004, a + 0.003], [r + 0.004, b - 0.003], [r, b]], 32, 0, y0, z));
      ring(0.05, 0.11);
      ring(L - 0.11, L - 0.05);
      if (p.band) ring(L * 0.55 - 0.07, L * 0.55 + 0.07);
    };
    // One chain from a to b: oval links, alternately turned by a quarter
    const glieder = (s: Parts, a: Vector3, b: Vector3) => {
      const d = b.clone().sub(a), n = Math.max(1, Math.round(d.length() / 0.034)), q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize());
      for (let k = 0; k < n; k++) {
        const g = new TorusGeometry(0.011, 0.0035, 6, 10).scale(1, 1.6, 1);
        if (k % 2) g.rotateY(Math.PI / 2);
        const m = a.clone().addScaledVector(d, (k + 0.5) / n);
        s.add(kette, g.applyQuaternion(q).translate(m.x, m.y, m.z));
      }
    };
    if (p.kind === "pedestal") {
      // A round base filled with water, a short neck the bag flexes on
      const B = 0.3, h = 0.32;
      t.add(fuss, turned([[0, 0], [B - 0.02, 0], [B, 0.02], [B, 0.1], [B * 0.62, h - 0.03], [B * 0.55, h], [0, h]], 40));
      const s = t.moving("swing", 0, h, 0, { max: 12 });
      s.add(leder, turned([[0, 0], [r * 0.5, 0], [r * 0.5, 0.1], [0, 0.1]], 24, 0, h, 0));
      sack(s, h + 0.1, 0);
      return t.group();
    }
    // The frame: two side rails and two cross bars on the floor, a post at the back with an arm over the bag
    const S = 0.06, reach = r + 0.36, postZ = -reach / 2 - 0.1, bagZ = reach / 2 - 0.1, z0 = postZ - 0.25, z1 = bagZ + 0.45;
    const top = p.drop + L, H = top + 0.44 + S / 2, hook = H - S / 2;
    for (const s of [-1, 1]) t.add(stahl, rounded(S, S, z1 - z0, 0.006, s * 0.45, S / 2, (z0 + z1) / 2, 2));
    for (const z of [postZ, z1 - S / 2]) t.add(stahl, rounded(0.9 - S, S, S, 0.006, 0, S / 2, z, 2));
    t.add(stahl, rounded(S + 0.01, H - S / 2, S + 0.01, 0.006, 0, S + (H - S / 2) / 2 - S / 2, postZ, 2));
    t.add(stahl, rounded(S, S, bagZ + 0.1 - postZ, 0.006, 0, H, (postZ + bagZ + 0.1) / 2, 2));
    // A diagonal brace from the post to the arm
    const ay = H - 0.42, bz = postZ + 0.36, len = Math.hypot(H - ay, bz - postZ), ang = Math.atan2(bz - postZ, H - ay);
    t.add(stahl, rounded(S * 0.7, len, S * 0.7, 0.005, 0, 0, 0, 2).rotateX(ang).translate(0, (ay + H) / 2, (postZ + bz) / 2));
    t.add(stahl, new TorusGeometry(0.02, 0.005, 6, 12).translate(0, hook - 0.016, bagZ));
    const s = t.moving("swing", 0, hook, bagZ);
    // A short chain whose last link hangs through the swivel ring, four chains from there to D-rings on the bag's shoulder
    const ringY = top + 0.3, ra = new Vector3(0, hook - 0.035, bagZ);
    glieder(s, ra, new Vector3(0, ringY + 0.01, bagZ));
    s.add(kette, new TorusGeometry(0.024, 0.005, 6, 16).rotateX(Math.PI / 2).translate(0, ringY + 0.01, bagZ));
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + k * Math.PI / 2, x = Math.cos(a) * r * 0.72, z = bagZ + Math.sin(a) * r * 0.72;
      glieder(s, new Vector3(Math.cos(a) * 0.022, ringY, bagZ + Math.sin(a) * 0.022), new Vector3(x, top + 0.022, z));
      s.add(kette, new TorusGeometry(0.016, 0.004, 6, 12).rotateY(-a + Math.PI / 2).translate(x, top + 0.012, z));
    }
    sack(s, p.drop, bagZ);
    return t.group();
  },
});
