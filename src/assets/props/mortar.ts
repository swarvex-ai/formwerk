import { CatmullRomCurve3, Vector3 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { turned } from "../shapes";

export const mortar = defineAsset({
  id: "mortar", category: "props",
  title: { de: "Mörser", en: "Mortar" },
  description: { de: "Ein Mörser mit Stößel für Küche, Apotheke, Kräuterkammer und Alchemistenlabor: eine dickwandige gedrehte Schale mit runder Mulde, darin ein keulenförmiger Stößel, angelehnt oder daneben liegend.", en: "A mortar and pestle for kitchens, apothecaries, herbalists and alchemy labs: a thick-walled turned bowl with a round hollow and a club-shaped pestle that leans in it or lies beside it." },
  params: {
    diameter: { type: "number", label: { de: "Durchmesser", en: "Diameter" }, min: 0.08, max: 0.3, step: 0.01, default: 0.14, unit: "m",
      describe: { de: "Außendurchmesser am Rand: 0,1 m ein Küchenmörser, 0,14 m ein Apothekermörser, 0,25 m ein großer Steinmörser für Gewürze.", en: "Outer diameter at the rim: 0.1 m a kitchen mortar, 0.14 m an apothecary's, 0.25 m a big stone one for spices." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 0.5, max: 1, step: 0.05, default: 0.7,
      describe: { de: "Höhe als Anteil des Durchmessers: 0,55 eine flache Granitschale, 0,7 üblich, 0,95 ein hoher Messingbecher.", en: "Height as a share of the diameter: 0.55 a flat granite bowl, 0.7 usual, 0.95 a tall brass beaker." } },
    shape: { type: "choice", label: { de: "Form", en: "Shape" }, options: ["bowl", "beaker"],
      labels: { bowl: { de: "Schale", en: "Bowl" }, beaker: { de: "Becher", en: "Beaker" } }, default: "bowl",
      describe: { de: "Schale mit bauchiger Wand, die zum Fuß hin etwas schmaler wird, oder Becher mit gerader, nach unten enger Wand und einem gedrehten Ring wie ein Apothekermörser aus Messing.", en: "A bowl whose wall swells out and narrows a little to the foot, or a beaker with a straight wall tapering to the foot and one turned ring, like a brass apothecary mortar." } },
    pestle: { type: "choice", label: { de: "Stößel", en: "Pestle" }, options: ["leaning", "lying", "none"],
      labels: { leaning: { de: "Angelehnt", en: "Leaning" }, lying: { de: "Liegend", en: "Lying" }, none: { de: "Keiner", en: "None" } }, default: "leaning",
      describe: { de: "Der Stößel steht mit dem Kopf in der Mulde und lehnt am Rand, liegt neben der Schale auf dem Boden (auf +x) oder fehlt.", en: "The pestle stands with its head in the hollow and leans on the rim, lies on the floor beside the bowl (on +x), or is left out." } },
    material: { type: "choice", label: { de: "Werkstoff", en: "Material" }, options: ["stone", "wood", "brass"],
      labels: { stone: { de: "Stein", en: "Stone" }, wood: { de: "Holz", en: "Wood" }, brass: { de: "Messing", en: "Brass" } }, default: "stone",
      describe: { de: "Woraus Schale und Stößel sind: Stein wie Marmor oder Granit, Holz für die Küche, Messing in der Apotheke.", en: "What bowl and pestle are made of: stone such as marble or granite, wood for the kitchen, brass in the apothecary." } },
    colour: { type: "color", label: { de: "Farbe", en: "Colour" }, default: "#cfcac0",
      describe: { de: "Farbe des Werkstoffs: #cfcac0 heller Marmor, #6e6a66 Granit, #9a6a3e Holz, #b8913a Messing.", en: "Colour of the material: #cfcac0 pale marble, #6e6a66 granite, #9a6a3e wood, #b8913a brass." } },
  },
  presets: {
    marble: { label: { de: "Marmor", en: "Marble" }, values: { material: "stone" } },
    apothecary: { label: { de: "Apotheke", en: "Apothecary" }, values: { shape: "beaker", material: "brass", colour: "#b8913a", height: 0.85 } },
    kitchen: { label: { de: "Küche", en: "Kitchen" }, values: { material: "wood", colour: "#9a6a3e", diameter: 0.12 } },
    granite: { label: { de: "Granit", en: "Granite" }, values: { diameter: 0.24, height: 0.55, colour: "#6e6a66", pestle: "lying" } },
  },
  physics: { body: "dynamic", collider: "cylinder" },
  budget: { triangles: 6000, drawCalls: 1 },
  build(p) {
    const D = p.diameter, R = D / 2, H = p.height * D;
    // Bowl and pestle are one piece of the same material: one draw call; brass is cast solid
    const stoff = p.material === "wood" ? material("wood", p.colour, 2, undefined, { grain: "rings" })
      : p.material === "brass" ? material("metal", p.colour, 1, 8500) : material("stone", p.colour, 3, undefined, { moss: 0 });
    // Wall 12 % of the diameter at the rim, rounded over by a half-round; the hollow is a spherical cap from the inner
    // rim down to the floor, at most a half sphere and at least 15 % of the height above the ground
    const wand = 0.12 * D, rl = wand / 2, yr = H - rl, ri = R - wand;
    const tief = Math.min(ri, yr - 0.18 * H), boden = yr - tief;
    const rho = (ri * ri + tief * tief) / (2 * tief), mitte = boden + rho;
    // Foot with a rounded edge of 2 % of the diameter
    const becher = p.shape === "beaker", rf = R * (becher ? 0.65 : 0.75), kante = 0.02 * D;
    const profil: [number, number][] = [[0.001, 0], [rf - kante, 0]];
    for (let i = 1; i <= 3; i++) {
      const a = (Math.PI / 2) * (i / 3);
      profil.push([rf - kante + kante * Math.sin(a), kante - kante * Math.cos(a)]);
    }
    if (becher) {
      // Straight taper with a turned bead 1 cm high at a third of the height
      const wandBei = (y: number) => rf + ((R - rf) * (y - kante)) / (yr - kante), yb = H / 3, rb = 0.005;
      profil.push([wandBei(yb - rb), yb - rb]);
      for (let i = 1; i <= 5; i++) {
        const a = -Math.PI / 2 + (Math.PI * i) / 6;
        profil.push([wandBei(yb + rb * Math.sin(a)) + rb * Math.cos(a), yb + rb * Math.sin(a)]);
      }
      profil.push([wandBei(yb + rb), yb + rb], [R, yr]);
    } else {
      // Swells out over the middle and comes back in to the rim and the foot
      const kurve = new CatmullRomCurve3([
        new Vector3(rf, kante, 0), new Vector3(R * 0.96, yr * 0.32, 0), new Vector3(R * 1.03, yr * 0.66, 0), new Vector3(R, yr, 0),
      ], false, "centripetal");
      for (const v of kurve.getPoints(16).slice(1)) profil.push([v.x, v.y]);
    }
    // Rounded rim from the outside over to the inside
    for (let i = 1; i <= 6; i++) {
      const a = (Math.PI * i) / 6;
      profil.push([R - rl + rl * Math.cos(a), yr + rl * Math.sin(a)]);
    }
    // Down the hollow to the floor: inner faces point into the bowl
    const oben = Math.asin(Math.min(1, ri / rho));
    for (let i = 11; i >= 0; i--) {
      const a = (oben * i) / 12;
      profil.push([Math.max(0.001, rho * Math.sin(a)), mitte - rho * Math.cos(a)]);
    }
    const t = new Parts().add(stoff, turned(profil, 32));
    t.cylinder(R, H);
    if (p.pestle === "none") return t.group();

    // Pestle, turned along +y from the bottom of its head: ball head (scaled with the hollow too), narrowing neck,
    // a handle that thickens a little to a round knob
    const L = 1.1 * D, rh = Math.min(0.18 * D, 0.45 * rho), rn = 0.38 * rh, rg = 0.46 * rh, rk = 0.6 * rh;
    const stab: [number, number][] = [];
    for (let i = 0; i <= 7; i++) {
      const a = -Math.PI / 2 + ((Math.PI / 2 + 0.7) * i) / 7;
      stab.push([rh * Math.cos(a), rh + rh * Math.sin(a)]);
    }
    stab.push([0.52 * rh, 2.1 * rh], [rn, 2.6 * rh], [rg, L - 2.2 * rk]);
    for (let i = 0; i <= 6; i++) {
      const a = -0.5 + ((Math.PI / 2 + 0.5) * i) / 6;
      stab.push([rk * Math.cos(a), L - rk + rk * Math.sin(a)]);
    }
    const radiusBei = (s: number) => {
      if (s <= stab[0][1] || s >= L) return 0;
      const i = stab.findIndex(([, y]) => y >= s), [r0, y0] = stab[i - 1], [r1, y1] = stab[i];
      return r0 + ((r1 - r0) * (s - y0)) / (y1 - y0 || 1);
    };
    const stoessel = turned(stab, 16);

    if (p.pestle === "lying") {
      // Along z beside the widest point of the bowl, tilted so that head and knob both touch the floor
      const weit = Math.max(...profil.map(([r]) => r)), d = L - rk - rh, kipp = Math.asin((rh - rk) / d);
      stoessel.translate(0, -rh, 0).rotateX(Math.PI / 2 + kipp).translate(weit + rh + 0.01, rh, -d / 2);
      return t.add(stoff, stoessel).group();
    }

    // Leaning: the head ball lies in the hollow (touching its sphere from inside, at angle phi from the bottom
    // towards +x) and the handle rests on the inner edge of the rim. Start at 25° from upright; the head may roll
    // up the hollow, and only where it cannot reach does the pestle lean further.
    const Q = { x: R - rl, y: yr }, phiMax = Math.min(1, Math.acos(Math.min(1, Math.max(-1, (mitte - yr + rh) / (rho - rh)))));
    const lage = (tau: number, phi: number) => {
      const px = (rho - rh) * Math.sin(phi), py = mitte - (rho - rh) * Math.cos(phi);
      const vx = Q.x - px, vy = Q.y - py, s = vx * Math.sin(tau) + vy * Math.cos(tau);
      return { px, py, f: vx * Math.cos(tau) - vy * Math.sin(tau) - rl - radiusBei(s + rh) };
    };
    let tau = (25 * Math.PI) / 180, phi = 0;
    suche: for (; tau < (80 * Math.PI) / 180; tau += Math.PI / 720) {
      for (let k = 0; k <= 40; k++) {
        let b = (phiMax * k) / 40;
        if (lage(tau, b).f > 0) continue;
        let a = k ? (phiMax * (k - 1)) / 40 : 0;
        for (let n = 0; n < 30; n++) { const m = (a + b) / 2; if (lage(tau, m).f > 0) a = m; else b = m; }
        phi = b;
        break suche;
      }
    }
    const { px, py } = lage(tau, phi);
    stoessel.translate(0, -rh, 0).rotateZ(-tau).translate(px, py, 0);
    return t.add(stoff, stoessel).group();
  },
});
