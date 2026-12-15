import { CapsuleGeometry, CylinderGeometry, TorusGeometry } from "three";
import { grained, material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded, turned } from "../shapes";

export const hamStand = defineAsset({
  id: "ham-stand", category: "props",
  title: { de: "Schinkenständer", en: "Ham stand" },
  description: { de: "Ein freistehendes Gestell für Metzgereien, Feinkostläden, Räucherkammern und Märkte: zwei Pfosten auf Fußbalken tragen oben zwei Querstangen, an der hinteren hängen Schinken an Haken, an der vorderen Würste in Ketten.", en: "A free-standing rack for butcher's shops, delicatessens, smokehouses and markets: two posts on foot beams carry two bars at the top, hams hang on hooks from the back one and strings of sausages from the front one." },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.8, max: 1.6, step: 0.05, default: 1.1, unit: "m",
      describe: { de: "Abstand der beiden Pfosten: 0,8 m ein schmales Gestell in der Ecke, 1,1 m üblich, 1,6 m ein langes über der Theke.", en: "Distance between the two posts: 0.8 m a narrow rack in a corner, 1.1 m usual, 1.6 m a long one above the counter." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.5, max: 2.1, step: 0.05, default: 1.8, unit: "m",
      describe: { de: "Höhe der Querstangen über dem Boden: 1,5 m niedrig, 1,8 m üblich, 2,1 m hoch unter einer Decke.", en: "Height of the bars above the floor: 1.5 m low, 1.8 m usual, 2.1 m high under a ceiling." } },
    hams: { type: "integer", label: { de: "Schinken", en: "Hams" }, min: 0, max: 4, step: 1, default: 2,
      describe: { de: "Schinken an der hinteren Stange, so viele wie nebeneinander passen: 0 keine, 2 üblich, 4 ein voll behängtes langes Gestell.", en: "Hams on the back bar, as many as fit side by side: 0 none, 2 usual, 4 a fully hung long rack." } },
    hamLength: { type: "number", label: { de: "Schinkenlänge", en: "Ham length" }, min: 0.45, max: 0.85, step: 0.01, default: 0.7, unit: "m",
      describe: { de: "Länge eines Schinkens vom Huf bis zur Keule: 0,45 m ein kleiner Schinken, 0,7 m üblich, 0,85 m eine große Keule.", en: "Length of a ham from the hoof to the rump: 0.45 m a small ham, 0.7 m usual, 0.85 m a large leg." } },
    strings: { type: "integer", label: { de: "Wurstketten", en: "Sausage strings" }, min: 0, max: 6, step: 1, default: 3,
      describe: { de: "Wurstketten an der vorderen Stange: 0 keine, 3 üblich, 6 dicht behängt.", en: "Strings of sausages on the front bar: 0 none, 3 usual, 6 densely hung." } },
    links: { type: "integer", label: { de: "Würste je Kette", en: "Sausages per string" }, min: 2, max: 8, step: 1, default: 5,
      describe: { de: "Würste in jeder Kette, jede 13 cm lang: 2 eine kurze Kette, 5 üblich, 8 eine lange bis fast zum Boden.", en: "Sausages in each string, each 13 cm long: 2 a short string, 5 usual, 8 a long one almost to the floor." } },
    frame: { type: "choice", label: { de: "Gestell", en: "Frame" }, options: ["wood", "steel"], default: "wood",
      labels: { wood: { de: "Holz", en: "Wood" }, steel: { de: "Stahl", en: "Steel" } },
      describe: { de: "Holz: kräftige Balken, 6 cm stark, wie in einer Räucherkammer. Stahl: schlanke Vierkantrohre, 3,5 cm, wie in einem Laden.", en: "Wood: sturdy beams 6 cm thick, as in a smokehouse. Steel: slim square tubes 3.5 cm thick, as in a shop." } },
    frameColour: { type: "color", label: { de: "Gestellfarbe", en: "Frame colour" }, default: "#8a6a48",
      describe: { de: "Farbe des Gestells: Holz #8a6a48, dunkles Holz #5c4026, Edelstahl #b8bcc0, schwarzer Stahl #2a2a2c.", en: "Colour of the frame: wood #8a6a48, dark wood #5c4026, stainless steel #b8bcc0, black steel #2a2a2c." } },
    hamColour: { type: "color", label: { de: "Schinkenfarbe", en: "Ham colour" }, default: "#9a5a38",
      describe: { de: "Farbe der Schinkenschwarte: luftgetrocknet #9a5a38, geräuchert #6a3a22, hell #c08a62.", en: "Colour of the ham's rind: air-dried #9a5a38, smoked #6a3a22, pale #c08a62." } },
    sausageColour: { type: "color", label: { de: "Wurstfarbe", en: "Sausage colour" }, default: "#9a3a2a",
      describe: { de: "Farbe der Würste: rote Wurst #9a3a2a, Salami #5a2a22, helle Bratwurst #d0a080.", en: "Colour of the sausages: red sausage #9a3a2a, salami #5a2a22, pale bratwurst #d0a080." } },
  },
  presets: {
    "ham-shop": { label: { de: "Schinkenladen", en: "Ham shop" }, values: { width: 1.4, hams: 4, strings: 0, hamColour: "#8a4a2e" } },
    deli: { label: { de: "Feinkost", en: "Deli" }, values: { frame: "steel", frameColour: "#b8bcc0", hams: 1, strings: 4 } },
    smokehouse: { label: { de: "Räucherkammer", en: "Smokehouse" }, values: { frameColour: "#5c4026", hamColour: "#6a3a22", sausageColour: "#5a2a22", strings: 5, links: 7 } },
  },
  physics: { body: "dynamic", collider: "box" },
  budget: { triangles: 20000, drawCalls: 4 },
  build(p) {
    const holz = p.frame === "wood";
    const gestell = holz ? material("wood", p.frameColour, 1, 700, { grain: "part" }) : material("metal", p.frameColour, 1, 900);
    // Meat is about as dense as water; the hooks are thin steel rods
    const haken = material("metal", "#8a8e92", 1, 7800), schinken = material("paint", p.hamColour, 1, 1000), wurst = material("paint", p.sausageColour, 1, 1000);
    const t = new Parts(), W = p.width, H = p.height, S = holz ? 0.06 : 0.035, B = holz ? 0.045 : 0.03;
    const zB = -0.17, zF = 0.17, foot = 0.62, head = 2 * 0.17 + B + 0.04;
    const bar = (part: ReturnType<typeof rounded>, axis: "x" | "y" | "z") => t.add(gestell, holz ? grained(part, axis) : part);
    // Each side: a foot beam along z, a post and a head beam on which both bars rest
    for (const s of [-1, 1]) {
      const x = s * W / 2;
      bar(rounded(S, S, foot, 0.006, x, S / 2, 0), "z");
      bar(rounded(S, H - S - B, S, 0.006, x, S + (H - S - B) / 2 - 0.001, 0), "y");
      bar(rounded(S, S * 0.8, head, 0.006, x, H - B - S * 0.4, 0), "z");
    }
    // The two bars lie on the heads, reaching a little past the posts
    for (const z of [zB, zF]) bar(rounded(W + S + 0.04, B, B, 0.004, 0, H - B / 2, z), "x");
    // A ring round the bar and a rod down: the top of a hook at x on the bar at z, ending at y
    const hook = (x: number, z: number, y: number) => {
      t.add(haken, new TorusGeometry(B * 0.62, 0.004, 6, 14).rotateY(Math.PI / 2).translate(x, H - B / 2, z));
      const top = H - B / 2 - B * 0.62;
      t.add(haken, new CylinderGeometry(0.004, 0.004, top - y + 0.004, 6).translate(x, (top + y) / 2, z));
    };
    const inner = W - S - 0.06;
    // Hams on the back bar, hoof up: as many as fit side by side
    const L = p.hamLength, R = 0.17 * L, fit = Math.max(0, Math.floor(inner / (2 * R + 0.04)));
    const n = Math.min(p.hams, fit);
    for (let k = 0; k < n; k++) {
      const x = -inner / 2 + inner * (k + 0.5) / n, yTop = H - B - 0.1, y0 = yTop - L;
      hook(x, zB, yTop - 0.01);
      // From the rounded rump at the bottom up the leg to a long narrow shank and the hoof
      const g = turned([[0, 0], [0.5 * R, 0.03 * L], [0.85 * R, 0.1 * L], [R, 0.22 * L], [0.93 * R, 0.36 * L], [0.66 * R, 0.5 * L],
        [0.34 * R, 0.61 * L], [0.2 * R, 0.69 * L], [0.16 * R, 0.88 * L], [0.21 * R, 0.93 * L], [0.13 * R, L], [0, L]], 16);
      // The leg is flat at the back and bulges forward, most at the rump
      const a = g.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const z = a.getZ(i), y = a.getY(i) / L;
        a.setZ(i, (z < 0 ? 0.5 * z : 0.8 * z) + 0.3 * R * (1 - y) * (1 - y));
      }
      g.computeVertexNormals();
      g.translate(x, y0, zB);
      t.add(schinken, g);
    }
    // Strings of sausages on the front bar from end to end, so the outer ones hang clear of the hams; links touch at
    // their twisted ends
    const r = 0.018, len = 0.13, m = p.strings;
    for (let k = 0; k < m; k++) {
      const x = m === 1 ? 0 : -inner / 2 + inner * k / (m - 1), yTop = H - B - 0.06;
      hook(x, zF, yTop - 0.01);
      for (let j = 0; j < p.links; j++) {
        const yc = yTop - len / 2 - j * (len - 0.004);
        t.add(wurst, new CapsuleGeometry(r, len - 2 * r, 4, 10).translate(x, yc, zF));
      }
    }
    return t.group();
  },
});
