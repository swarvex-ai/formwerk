import { Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { grid, turned } from "../shapes";

// The half width of an ellipse with girth c and depth ratio d (Ramanujan's circumference solved for a)
const ellipse = (c: number, d: number) => {
  const h = ((1 - d) / (1 + d)) ** 2, a = c / (Math.PI * (1 + d) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h))));
  return a;
};
const glatt = (x: number) => x * x * (3 - 2 * x);

export const dressForm = defineAsset({
  id: "dress-form", category: "props",
  title: { de: "Schneiderpuppe", en: "Dress form" },
  description: {
    de: "Eine Schneiderpuppe für Schneiderei, Nähzimmer und Modegeschäft: ein bezogener Rumpf mit Brust, Taille und Hüfte nach Maß, oben ein gedrechselter Halsknopf, auf einer Holzstange über einem Dreibein oder einem runden Eisenfuß; der Rumpf gleitet als bewegliches Teil „torso“ an der Stange nach oben.",
    en: "A dress form for a tailor's shop, a sewing room or a boutique: a covered torso with bust, waist and hip to measure, a turned neck knob on top, on a wooden pole above a tripod or a round iron foot; the torso slides up the pole as the movable part \"torso\".",
  },
  params: {
    bust: { type: "number", label: { de: "Brustumfang", en: "Bust" }, min: 0.78, max: 1.2, step: 0.01, default: 0.92, unit: "m",
      describe: { de: "Umfang über der Brust: 0,84 m Kleidergröße 36, 0,92 m Größe 40, 1,04 m ein Herrenanzug, 1,15 m sehr kräftig. Der Rumpf wird mit ihm länger.", en: "Girth around the bust: 0.84 m a small dress size, 0.92 m a medium, 1.04 m a man's suit, 1.15 m very broad. The torso grows longer with it." } },
    waist: { type: "number", label: { de: "Taillenumfang", en: "Waist" }, min: 0.56, max: 1.1, step: 0.01, default: 0.72, unit: "m",
      describe: { de: "Umfang an der schmalsten Stelle: 0,62 m eine Schnürmieder-Puppe, 0,72 m üblich für Damen, 0,88 m für Herren.", en: "Girth at the narrowest point: 0.62 m a corset form, 0.72 m usual for women, 0.88 m for men." } },
    hip: { type: "number", label: { de: "Hüftumfang", en: "Hip" }, min: 0.8, max: 1.25, step: 0.01, default: 0.98, unit: "m",
      describe: { de: "Umfang an der breitesten Stelle der Hüfte: 0,9 m schmal oder Herren, 0,98 m üblich, 1,1 m weit.", en: "Girth at the widest point of the hip: 0.9 m slim or a man's, 0.98 m usual, 1.1 m wide." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.2, max: 1.75, step: 0.01, default: 1.5, unit: "m",
      describe: { de: "Höhe bis zum Halsknopf, wenn der Rumpf ganz unten steht: 1,3 m für die Arbeit im Sitzen, 1,5 m üblich, 1,7 m eine Schaufensterpuppe in Körpergröße.", en: "Height to the neck knob with the torso at its lowest: 1.3 m to work seated, 1.5 m usual, 1.7 m a life-size shop form." } },
    base: { type: "choice", label: { de: "Fuß", en: "Base" }, options: ["tripod", "disc"],
      labels: { tripod: { de: "Dreibein", en: "Tripod" }, disc: { de: "Runder Eisenfuß", en: "Round iron foot" } }, default: "tripod",
      describe: { de: "Dreibein: drei gebogene Holzbeine an einer Nabe, wie bei alten Schneiderpuppen; runder Eisenfuß: ein schwerer gusseiserner Teller, wie im Geschäft.", en: "Tripod: three curved wooden legs at a hub, as on old dress forms; round iron foot: a heavy cast-iron plate, as in a shop." } },
    cover: { type: "color", label: { de: "Bezug", en: "Cover" }, default: "#d9ccb0",
      describe: { de: "Farbe des Stoffbezugs: Leinen #d9ccb0, schwarzer Samt #2b2a2c, Rot #8a2e2e, Grau #8d8d88.", en: "Colour of the fabric cover: linen #d9ccb0, black velvet #2b2a2c, red #8a2e2e, grey #8d8d88." } },
    wood: { type: "color", label: { de: "Holz", en: "Wood" }, default: "#6b4529",
      describe: { de: "Farbe von Stange, Beinen und Halsknopf: Nussbaum #6b4529, Buche #a8784c, schwarz lackiert #262220.", en: "Colour of the pole, legs and neck knob: walnut #6b4529, beech #a8784c, black lacquer #262220." } },
  },
  presets: {
    tailor: { label: { de: "Schneiderei", en: "Tailor's shop" }, values: { base: "tripod", cover: "#d9ccb0" } },
    corset: { label: { de: "Schnürmieder", en: "Corset form" }, values: { bust: 0.88, waist: 0.6, hip: 1.0, cover: "#2b2a2c", wood: "#262220" } },
    menswear: { label: { de: "Herrenschneider", en: "Menswear" }, values: { bust: 1.04, waist: 0.9, hip: 1.0, base: "disc", cover: "#8d8d88" } },
  },
  rig: { torso: { label: { de: "Rumpf", en: "Torso" }, type: "slide", axis: [0, 1, 0], min: 0, max: 0.25 } },
  physics: { body: "dynamic", collider: "hull" },
  budget: { triangles: 6000, drawCalls: 4 },
  build(p) {
    const t = new Parts();
    const holz = material("wood", p.wood, 2, 650), eisen = material("iron", "#3a3836", 1.5, 7200, { rust: 0.2 });
    // The torso is a padded shell over a papier-mâché form: light for its size
    const stoff = material("paint", p.cover, 1, 90);
    // Torso length grows with the bust; its top (neck) sits at the given height
    const L = 0.6 + 0.3 * (p.bust - 0.92), y0 = p.height - L;
    // Landmarks [share of L, girth, depth ratio] with smooth steps between them, so hip, waist and bust read as curves;
    // above the underarm the shoulders take over
    const hipC = Math.max(p.hip, p.waist + 0.06), bustC = Math.max(p.bust, p.waist + 0.06);
    const reihe: [number, number, number][] = [[0, hipC * 0.94, 0.72], [0.13, hipC, 0.74], [0.4, p.waist, 0.74], [0.62, bustC, 0.68], [0.72, bustC * 0.97, 0.6]];
    const schulter = 0.19 + 0.1 * (p.bust - 0.92), hals = 0.05 + 0.02 * (p.bust - 0.92);
    // Half width and half depths at share s of the torso
    const mass = (s: number): [number, number, number] => {
      if (s <= 0.72) {
        let k = 0;
        while (k < reihe.length - 2 && s > reihe[k + 1][0]) k++;
        const [s0, c0, d0] = reihe[k], [s1, c1, d1] = reihe[k + 1], u = glatt((s - s0) / (s1 - s0));
        const c = c0 + (c1 - c0) * u, d = d0 + (d1 - d0) * u, a = ellipse(c, d);
        // The bust stands out in front, between waist and underarm
        const vorn = 1 + 0.16 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (s - 0.45) / 0.3)))) * (p.bust - p.waist) / 0.2;
        return [a, a * d * Math.min(vorn, 1.3), a * d];
      }
      // Underarm to shoulder point: the width grows to the shoulders while the depth shrinks; then the shoulders slope
      // in to the neck, which runs straight up to the top
      const a72 = ellipse(bustC * 0.97, 0.6), b72 = a72 * 0.6;
      if (s <= 0.84) { const u = glatt((s - 0.72) / 0.12); return [a72 + (schulter - a72) * u, b72 + (0.07 - b72) * u, b72 + (0.075 - b72) * u]; }
      if (s <= 0.92) { const u = glatt((s - 0.84) / 0.08); return [schulter + (hals - schulter) * u, 0.07 + (hals - 0.07) * u, 0.075 + (hals - 0.075) * u]; }
      return [hals, hals, hals];
    };
    const torso = t.moving("torso", 0, y0, 0);
    const NU = 40, NV = 36;
    torso.add(stoff, grid(NU, NV, (u, v) => {
      const [a, bv, bh] = mass(v), th = u * Math.PI * 2 - Math.PI / 2, s = Math.sin(th);
      // Superellipse a little squarer than an ellipse across the back and the shoulders
      const c = Math.cos(th), e = v > 0.72 ? 0.8 : 0.92;
      const x = a * Math.sign(c) * Math.abs(c) ** e, z = (s > 0 ? bv : bh) * Math.sign(s) * Math.abs(s) ** e;
      return new Vector3(x, y0 + v * L, z);
    }, (q) => new Vector3(q.x, 0, q.z)));
    // The lower edge is closed by a flat board; the neck by the turned knob, its collar over the cover's edge
    const [ab, , bb] = mass(0);
    torso.add(stoff, turned([[0.001, 0], [Math.max(ab, bb) * 0.98, 0], [Math.max(ab, bb) * 0.98, 0.004], [0.001, 0.004]], 32, 0, y0, 0).scale(1, 1, bb / ab));
    torso.add(holz, turned([[0.001, 0], [hals * 1.12, 0], [hals * 1.12, 0.012], [hals * 0.6, 0.022], [hals * 0.55, 0.04], [hals * 0.9, 0.06], [hals * 0.5, 0.085], [0.001, 0.09]], 20, 0, p.height - 0.004, 0));
    // The pole: from the base up inside the torso, deep enough that the torso never slides off it
    const rStange = 0.018, fussY = p.base === "tripod" ? 0.32 : 0.05;
    t.add(holz, turned([[0.001, 0], [rStange * 1.8, 0], [rStange * 1.8, 0.03], [rStange * 1.2, 0.06], [rStange, 0.1], [rStange, y0 + 0.3 - fussY], [0.001, y0 + 0.3 - fussY]], 14, 0, fussY, 0));
    // A turned clamp collar on the pole just below the torso
    t.add(holz, turned([[0.001, 0], [rStange * 1.9, 0], [rStange * 2.1, 0.02], [rStange * 1.9, 0.04], [0.001, 0.04]], 14, 0, y0 - 0.06, 0));
    if (p.base === "tripod") {
      // Three legs curving out and down from a hub under the pole, each ending in a small foot
      t.add(holz, turned([[0.001, 0], [0.042, 0], [0.045, 0.05], [0.036, 0.09], [0.001, 0.09]], 16, 0, fussY - 0.05, 0));
      for (let k = 0; k < 3; k++) {
        const w = (k * Math.PI * 2) / 3 + Math.PI / 2;
        const bein = grid(6, 10, (u, v) => {
          // v along the leg from the hub (r 0.03, y = fussY) to the foot (r 0.34, y = 0.02), bowed outwards; u around it,
          // starting on the inner side, so that the grid's check at u = 0.5 sees the outer side and turns the faces outwards
          const r = 0.03 + 0.31 * v, y = 0.02 + (fussY - 0.02) * (1 - v) ** 1.6, dick = 0.016 - 0.004 * v;
          const tg = new Vector3(0.31, -(fussY - 0.02) * 1.6 * (1 - v) ** 0.6, 0).normalize();
          const nb = new Vector3(-tg.y, tg.x, 0), q = u * Math.PI * 2 + Math.PI;
          const lx = r + nb.x * dick * Math.cos(q), ly = y + nb.y * dick * Math.cos(q), lz = dick * Math.sin(q);
          return new Vector3(lx * Math.cos(w) - lz * Math.sin(w), ly, lx * Math.sin(w) + lz * Math.cos(w));
        }, (q) => new Vector3(q.x, 0, q.z));
        t.add(holz, bein);
        t.add(holz, turned([[0.001, 0], [0.022, 0], [0.022, 0.01], [0.014, 0.024], [0.001, 0.024]], 12, 0.34 * Math.cos(w), 0, 0.34 * Math.sin(w)));
      }
    } else {
      // A heavy cast-iron foot: a domed plate with a boss for the pole
      t.add(eisen, turned([[0.001, 0], [0.22, 0], [0.22, 0.012], [0.19, 0.026], [0.06, 0.04], [0.04, 0.06], [0.04, 0.075], [0.001, 0.075]], 32));
    }
    return t.group();
  },
});
