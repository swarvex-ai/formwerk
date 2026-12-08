import { Biquad, buffer, envelope, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const pizzaCutter = defineSound({
  id: "pizza-cutter", category: "effects",
  title: { de: "Pizzaschneider", en: "Pizza cutter" },
  description: {
    de: "Ein Pizzaroller schneidet eine frische Pizza in Stücke: bei jedem Schnitt knuspert der Rand, das Rad rollt weich und saftig durch Käse und Soße und knuspert am anderen Rand wieder, dann setzt es auf dem Brett oder Blech ab. Für Pizzerien, Küchen und Kochspiele.",
    en: "A pizza wheel cutting a fresh pizza into slices: each cut crunches through the crust, rolls soft and wet through cheese and sauce, crunches through the far crust and comes off onto the board or tray. For pizzerias, kitchens and cooking games.",
  },
  params: {
    cuts: { type: "integer", min: 1, max: 5, default: 4, label: { de: "Schnitte", en: "Cuts" },
      describe: { de: "Wie viele Schnitte quer über die Pizza: 1 ein einzelner Schnitt, 4 üblich (acht Stücke), 5 eine große Pizza in zehn Stücke.", en: "How many cuts across the pizza: 1 a single cut, 4 usual (eight slices), 5 a large pizza in ten slices." } },
    size: { type: "number", min: 0.25, max: 0.45, step: 0.01, default: 0.33, unit: "m", label: { de: "Durchmesser", en: "Diameter" },
      describe: { de: "Durchmesser der Pizza, also die Länge eines Schnitts: 0,25 m eine kleine Pizza, 0,33 m üblich, 0,45 m eine Familienpizza.", en: "Diameter of the pizza, so the length of one cut: 0.25 m a small pizza, 0.33 m usual, 0.45 m a family pizza." } },
    speed: { type: "number", min: 0.6, max: 1.6, step: 0.05, default: 1, unit: "m/s", label: { de: "Tempo", en: "Speed" },
      describe: { de: "Wie schnell das Rad rollt: 0,6 m/s ruhig und sorgfältig, 1 m/s üblich, 1,6 m/s ein eiliger Pizzabäcker. Passen die Schnitte nicht in 2,5 s, wird schneller geschnitten.", en: "How fast the wheel rolls: 0.6 m/s calm and careful, 1 m/s usual, 1.6 m/s a pizza maker in a hurry. If the cuts do not fit in 2.5 s, they are made faster." } },
    crust: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Kruste", en: "Crust" },
      describe: { de: "Wie knusprig der Rand ist: 0 weich (ein kurzes dumpfes Knirschen), 0,6 üblich, 1 dünn und kross aus dem Steinofen (ein lautes, helles Knacken an beiden Rändern).", en: "How crisp the rim is: 0 soft (a short dull crunch), 0.6 usual, 1 thin and crisp from a stone oven (a loud, bright crackle at both rims)." } },
    board: { type: "choice", options: ["wood", "tray"], default: "wood", label: { de: "Unterlage", en: "Surface" },
      labels: { wood: { de: "Holzbrett", en: "Wooden board" }, tray: { de: "Blech", en: "Metal tray" } },
      describe: { de: "Worauf geschnitten wird: Holzbrett, ein leises Holzrauschen unter dem Rad und ein dumpfes Klopfen beim Absetzen; Blech, ein helles metallisches Schaben und ein kurzes Klingen am Ende jedes Schnitts.", en: "What the pizza lies on: a wooden board, a quiet wooden rasp under the wheel and a dull knock where it comes off; a metal tray, a bright metallic scrape and a short ring at the end of each cut." } },
  },
  presets: {
    pizzeria: { label: { de: "Pizzeria", en: "Pizzeria" }, values: { cuts: 4, speed: 1.3, crust: 0.85 } },
    "deep-dish": { label: { de: "Dicke Pizza", en: "Deep dish" }, values: { cuts: 3, size: 0.3, speed: 0.7, crust: 0.2, board: "tray" } },
    "party-tray": { label: { de: "Partyblech", en: "Party tray" }, values: { cuts: 5, size: 0.4, crust: 0.5, board: "tray" } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), tail = 0.14, gap = 0.16, wood = p.board === "wood";
    const per = Math.min(p.size / p.speed, (2.5 - tail) / p.cuts - gap), total = p.cuts * (per + gap) - gap + tail;
    const s = buffer(total), rim = Math.min(0.06, per * 0.18);
    for (let k = 0; k < p.cuts; k++) {
      const at = k * (per + gap), a0 = Math.round(at * RATE), len = Math.round(per * RATE), lean = 0.85 + 0.3 * r();
      // The soft middle: low, wet noise of cheese and sauce, swelling and wobbling under the wheel
      const lp = new LowPass(), lp2 = new LowPass(), wob = smooth(r, per, 0.04);
      const rasp = wood ? new Biquad("bandpass", 1100, 1.6) : new Biquad("bandpass", 3200, 5);
      const ring = wood ? null : new Biquad("bandpass", 6100, 8);
      for (let i = 0; i < len && a0 + i < s.length; i++) {
        const u = i / len, swell = Math.min(1, u / 0.15, (1 - u) / 0.15), w = 0.6 + 0.4 * wob(i / RATE);
        const n = white(r), wet = lp2.run(lp.run(n, 700), 900);
        s[a0 + i] += (wet * 0.7 * w + rasp.run(n) * (wood ? 0.18 : 0.12) + (ring ? ring.run(n) * 0.07 : 0)) * swell * lean;
      }
      // The crust at both rims: a burst of crunchy grains, brighter and denser on a crisp crust
      for (const start of [at, at + per - rim]) {
        grains(s, r, { start, seconds: rim, count: Math.round(6 + 26 * p.crust), hz: 1200 + 1800 * p.crust, q: 1.1, gain: 0.4 + 0.9 * p.crust, grain: 0.0025 - 0.001 * p.crust });
        grains(s, r, { start, seconds: rim, count: Math.round(3 + 6 * p.crust), hz: 450, q: 1.4, gain: 0.35 });
      }
      // Coming off: a dull knock on the board, or a short ring of the tray
      const off = Math.round((at + per) * RATE), knock = new Biquad("bandpass", wood ? 220 : 380, 3);
      const t1 = new Osc("sine"), t2 = new Osc("sine");
      for (let i = 0; i < Math.round(0.1 * RATE) && off + i < s.length; i++) {
        const t = i / RATE;
        s[off + i] += knock.run(white(r)) * envelope(t, 0.001, 0.02) * 0.9 * lean;
        if (!wood) s[off + i] += (t1.next(2870) + 0.6 * t2.next(4630)) * envelope(t, 0.0008, 0.03) * 0.06;
      }
    }
    return s;
  },
});
