import { Biquad, buffer, envelope, grains, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 2.5;

export const gumball = defineSound({
  id: "gumball", category: "effects",
  title: { de: "Kaugummiautomat", en: "Gumball machine" },
  description: {
    de: "Jemand dreht die Kurbel eines Kaugummiautomaten: Das Rad rastet klickend ein, die Kugeln im Glas rutschen nach, dann fällt eine Kugel heraus, rollt die Rinne hinunter und schlägt klirrend gegen die Klappe. Für Süßwarenläden, Jahrmärkte, Spielhallen und Belohnungen in Spielen.",
    en: "Someone turns the crank of a gumball machine: the wheel clicks into place, the balls in the globe shift, then one ball drops out, rolls down the chute and clinks against the flap. For sweet shops, fairgrounds, arcades and rewards in games.",
  },
  params: {
    turns: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Kurbeldrehungen", en: "Crank turns" },
      describe: { de: "Wie oft die Kurbel ganz herumgedreht wird: 1 üblich, 2 oder 3 bei einem schwergängigen Automaten (es fällt trotzdem nur eine Kugel).", en: "How many full turns of the crank: 1 usual, 2 or 3 on a stiff machine (still only one ball comes out)." } },
    loops: { type: "integer", min: 0, max: 4, default: 0, label: { de: "Spiralrunden", en: "Spiral loops" },
      describe: { de: "Runden der Rinne, die die Kugel hinunterrollt: 0 fällt sie gleich in die Klappe, 2 eine kleine Spirale, 4 eine hohe Spiralbahn auf dem Jahrmarkt.", en: "Loops of the chute the ball rolls down: 0 it drops straight to the flap, 2 a small spiral, 4 a tall spiral track at a fair." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Kugelgröße", en: "Ball size" },
      describe: { de: "Größe der Kugel: 0 ein kleiner Kaugummi von 12 mm (helles Klicken), 0,3 eine übliche Kugel von 2 cm, 1 eine Spielzeugkapsel von 5 cm (tiefer und schwerer).", en: "Size of the ball: 0 a small 12 mm gumball (bright clicks), 0.3 a common 2 cm ball, 1 a 5 cm toy capsule (deeper and heavier)." } },
    fill: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Füllung", en: "Fill" },
      describe: { de: "Wie voll das Glas ist: 0 fast leer (kaum Rascheln), 0,6 üblich, 1 randvoll (die Kugeln rutschen laut nach).", en: "How full the globe is: 0 nearly empty (hardly a rattle), 0.6 usual, 1 full to the top (the balls shift loudly)." } },
    machine: { type: "choice", options: ["metal", "plastic"], default: "metal", label: { de: "Bauart", en: "Machine" },
      labels: { metal: { de: "Metall", en: "metal" }, plastic: { de: "Kunststoff", en: "plastic" } },
      describe: { de: "Woraus Rinne und Klappe sind: Metall klingt hell und lange nach (alter Gussautomat), Kunststoff klopft kurz und dumpf (neuer Automat).", en: "What the chute and the flap are made of: metal rings bright and long (an old cast machine), plastic knocks short and dull (a new machine)." } },
  },
  presets: {
    "corner-shop": { label: { de: "Tante-Emma-Laden", en: "Corner shop" }, values: { fill: 0.8 } },
    "spiral-tower": { label: { de: "Spiralturm", en: "Spiral tower" }, values: { loops: 4, size: 0.15, fill: 0.9 } },
    "toy-capsule": { label: { de: "Spielzeugkapsel", en: "Toy capsule" }, values: { turns: 2, size: 1, fill: 0.4, machine: "plastic" } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), metal = p.machine === "metal";
    // A bigger ball sounds lower and rolls a little slower
    const low = 0.55 ** p.size, crank = 0.42 * (1 - 0.12 * (p.turns - 1)), drop = crank * p.turns + 0.06;
    // Many loops after a long crank roll faster, so the landing and its ring still fit into the budget
    const loop = Math.min(0.32 + 0.08 * p.size, (MAX - 0.6 - drop - 0.09) / Math.max(1, p.loops)), roll = p.loops * loop, land = drop + 0.09 + roll;
    const s = buffer(land + 0.55);
    // One knock of the ball on the chute or the flap: a short noise tick and, on metal, three ringing modes
    const knock = (at: number, hz: number, g: number) => {
      const bp = new Biquad("bandpass", hz * 1.6, 1.5), m1 = new Osc("sine", r()), m2 = new Osc("sine", r()), m3 = new Osc("sine", r());
      const i0 = Math.round(at * RATE), d = metal ? 0.05 : 0.012, n = Math.round(d * 6 * RATE);
      for (let i = 0; i < n && i0 + i < s.length; i++) {
        const t = i / RATE;
        const ring = metal ? m1.next(hz) * 0.5 + m2.next(hz * 2.76) * 0.3 * envelope(t, 0.0002, d * 0.6) + m3.next(hz * 5.4) * 0.15 * envelope(t, 0.0002, d * 0.3) : m1.next(hz * 0.7) * 0.6;
        s[i0 + i] += (bp.run(white(r)) * 1.6 * envelope(t, 0.0001, 0.0015) + ring * envelope(t, 0.0003, d)) * g;
      }
    };
    // The crank: the wheel inside clicks into each of its eight notches, a low grind under it, a clunk at the end of each turn
    for (let k = 0; k < p.turns; k++) {
      const t0 = 0.02 + k * crank;
      for (let c = 0; c < 8; c++) {
        const at = t0 + crank * (c + 0.5 + (r() - 0.5) * 0.2) / 8.4;
        const bp = new Biquad("bandpass", 2600 * (0.95 + 0.1 * r()), 5), i0 = Math.round(at * RATE);
        for (let i = 0; i < 0.012 * RATE && i0 + i < s.length; i++) s[i0 + i] += bp.run(white(r)) * 2.2 * envelope(i / RATE, 0.0001, 0.0012) * (0.5 + 0.3 * r());
      }
      const bp = new Biquad("bandpass", 320, 1.2), i0 = Math.round(t0 * RATE), n = Math.round(crank * RATE);
      for (let i = 0; i < n && i0 + i < s.length; i++) s[i0 + i] += bp.run(white(r)) * 0.08 * Math.sin((Math.PI * i) / n);
      // The clunk as the wheel locks: a dull, damped thump, no ring
      const th = new Biquad("bandpass", 240, 1.5), j0 = Math.round((t0 + crank - 0.01) * RATE);
      for (let i = 0; i < 0.12 * RATE && j0 + i < s.length; i++) s[j0 + i] += th.run(white(r)) * 1.4 * envelope(i / RATE, 0.001, 0.018);
      // The balls in the globe shift with the wheel: many tiny glassy clicks, more on a full globe
      grains(s, r, { start: t0 + 0.03, seconds: crank, count: Math.round(4 + 26 * p.fill), hz: 4200 * low, q: 6, gain: 0.25 + 0.35 * p.fill, grain: 0.0012, shape: "bell" });
    }
    // The ball drops out of the wheel onto the top of the chute
    knock(drop, 1500 * low, 0.6);
    // The spiral: a rolling rumble whose level swells and dips once per loop, with a tick where the track joins
    if (p.loops > 0) {
      const bp = new Biquad("bandpass", 900 * low, 1.4), lp = new Biquad("lowpass", 2400 * low), i0 = Math.round((drop + 0.05) * RATE), n = Math.round(roll * RATE);
      for (let i = 0; i < n && i0 + i < s.length; i++) {
        const u = i / n, ph = (u * p.loops) % 1, e = Math.min(1, u * 12, (1 - u) * 20) * (0.6 + 0.4 * Math.sin(2 * Math.PI * ph) ** 2);
        s[i0 + i] += lp.run(bp.run(white(r))) * 0.45 * e * (metal ? 1 : 0.7);
      }
      for (let k = 1; k < p.loops; k++) knock(drop + 0.05 + k * loop, 1300 * low * (0.95 + 0.1 * r()), 0.18);
    }
    // The landing: the ball strikes the flap, bounces twice with shrinking gaps and lies still
    const flap = 1250 * low * (metal ? 1 : 0.8);
    knock(land, flap, 1);
    knock(land + 0.11 * (1 + 0.3 * p.size), flap * 1.02, 0.45);
    knock(land + 0.17 * (1 + 0.3 * p.size), flap * 0.98, 0.2);
    return s;
  },
});
