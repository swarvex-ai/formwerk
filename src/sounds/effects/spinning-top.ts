import { Biquad, buffer, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The ground under the top: centre of its knock and how bright the scrape of the peg is.
const BODEN = {
  table: { knock: 520, scrape: 1600 },
  floor: { knock: 900, scrape: 2600 },
} as const;

export const spinningTop = defineSound({
  id: "spinning-top", category: "effects",
  title: { de: "Kreisel", en: "Spinning top" },
  description: {
    de: "Ein Kreisel wird angedreht: mit der Schnur abgezogen oder zwischen den Fingern gedreht, er setzt auf, surrt auf seiner Spitze, wird langsamer, beginnt zu taumeln, klappert immer schneller mit dem Rand und fällt zuletzt mit ein paar Klacken um. Ein Blechkreisel singt dabei einen hohlen Ton, der mit ihm sinkt. Für Spielzeug, Kinderzimmer, Jahrmärkte und Rätsel.",
    en: "A top is set spinning: pulled off with a string or twisted between the fingers, it lands, whirrs on its peg, slows, starts to wobble, chatters faster and faster with its rim and at last falls over with a few clacks. A tin top sings a hollow note that sinks with it. For toys, nurseries, fairs and puzzles.",
  },
  params: {
    spin: { type: "number", min: 0.6, max: 1.8, step: 0.05, default: 1.2, label: { de: "Drehdauer", en: "Spin time" },
      describe: { de: "Wie lange der Kreisel steht, bevor er fällt, in Sekunden: 0,6 ein müder Schubs, 1,2 ein guter Wurf, 1,8 ein sehr kräftiger.", en: "How long the top stands before it falls, in seconds: 0.6 a weak push, 1.2 a good throw, 1.8 a very strong one." } },
    top: { type: "choice", options: ["wood", "tin"], default: "wood", label: { de: "Kreisel", en: "Top" },
      labels: { wood: { de: "Holz", en: "Wood" }, tin: { de: "Blech (Brummkreisel)", en: "Tin (humming top)" } },
      describe: { de: "Holz ein trockenes Surren der Spitze; Blech ein Brummkreisel, der zusätzlich einen hohlen Ton um 400 Hz singt, der beim Langsamerwerden um etwa eine Quinte sinkt.", en: "Wood a dry whirr of the peg; tin a humming top that also sings a hollow note around 400 Hz, which sinks by about a fifth as it slows." } },
    size: { type: "number", min: 0.5, max: 1.5, step: 0.05, default: 1, label: { de: "Größe", en: "Size" },
      describe: { de: "Größe des Kreisels: 0,5 ein kleiner Fingerkreisel (heller, schneller), 1 ein Kreisel von etwa 6 cm, 1,5 ein großer Brummkreisel (tiefer, langsamer).", en: "Size of the top: 0.5 a small finger top (brighter, faster), 1 a top of about 6 cm, 1.5 a large humming top (lower, slower)." } },
    surface: { type: "choice", options: ["table", "floor"], default: "table", label: { de: "Unterlage", en: "Surface" },
      labels: { table: { de: "Holztisch", en: "Wooden table" }, floor: { de: "Steinboden", en: "Stone floor" } },
      describe: { de: "Worauf er dreht: ein Holztisch klopft dumpf um 520 Hz und surrt weich, ein Steinboden klickt hart um 900 Hz und kratzt heller.", en: "What it spins on: a wooden table knocks dully around 520 Hz and whirrs softly, a stone floor clicks hard around 900 Hz and scrapes brighter." } },
    launch: { type: "choice", options: ["string", "twist"], default: "string", label: { de: "Andrehen", en: "Launch" },
      labels: { string: { de: "Schnur", en: "String" }, twist: { de: "Finger", en: "Fingers" } },
      describe: { de: "Wie er angedreht wird: Schnur ein kurzes, rasselndes Abziehen von 0,15 s, bevor er aufsetzt; Finger ein leises Schnippen, und er steht sofort.", en: "How it is set spinning: string a short, rattling pull of 0.15 s before it lands; fingers a quiet snap, and it stands at once." } },
  },
  presets: {
    "humming-top": { label: { de: "Brummkreisel", en: "Humming top" }, values: { top: "tin", size: 1.4, launch: "twist", spin: 1.6 } },
    "peg-top": { label: { de: "Peitschenkreisel auf Stein", en: "Peg top on stone" }, values: { surface: "floor", size: 0.8, spin: 1.4 } },
    "quick-spin": { label: { de: "Kurzer Dreh", en: "Quick spin" }, values: { spin: 0.7, launch: "twist", size: 0.6 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), d = rng(seed + 1), boden = BODEN[p.surface as keyof typeof BODEN];
    const land = p.launch === "string" ? 0.15 : 0.03, fall = land + p.spin;
    const s = buffer(Math.min(2.5, fall + 0.5));
    // A short knock: two band-passes on a noise burst, decaying with time constant `tau`.
    const knock = (at: number, hz: number, amp: number, tau: number) => {
      const i0 = Math.round(at * RATE), n = Math.round(tau * 6 * RATE);
      const a = new Biquad("bandpass", hz, 3), b = new Biquad("bandpass", hz * 2.3, 4);
      for (let i = 0; i < n && i0 + i < s.length; i++) {
        const x = white(d), e = Math.exp(-i / (tau * RATE));
        s[i0 + i] += (a.run(x) * 1.4 + b.run(x) * 0.6) * e * amp;
      }
    };

    // The launch: the string rattles off the peg (a band falling 3.2 → 1.4 kHz with a 60 Hz flutter), or a finger snap.
    if (p.launch === "string") {
      const bp = new Biquad("bandpass", 3200, 1.5), n = Math.round(land * RATE);
      for (let i = 0; i < n; i++) {
        const t = i / n;
        bp.set(3200 - 1800 * t, 1.5);
        const flutter = 0.55 + 0.45 * Math.sin(2 * Math.PI * 60 * (i / RATE));
        s[i] += bp.run(white(r)) * flutter * Math.sin(Math.PI * t) * 0.5;
      }
    } else knock(0, 3000, 0.35, 0.004);
    knock(land, boden.knock, 0.9 / Math.sqrt(p.size), 0.012);

    // The spin: the turning rate falls from 30/size to 12/size per second. The peg scrapes in a band, pulsing once
    // per turn; in the last 40 % the top wobbles, and the rim taps the ground faster and harder until it falls.
    const w0 = 30 / p.size, w1 = 12 / p.size, scrape = new Biquad("bandpass", boden.scrape / Math.sqrt(p.size), 1.6);
    const hum = new Osc("sine"), hum2 = new Osc("sine"), soft = new LowPass(), turn = new Osc("sine");
    const humHz = 400 / p.size, i0 = Math.round(land * RATE), n = Math.round(p.spin * RATE);
    for (let i = 0; i < n && i0 + i < s.length; i++) {
      const t = i / n, w = w0 + (w1 - w0) * t;
      const swell = Math.min(1, i / (0.05 * RATE), (n - i) / (0.03 * RATE)), pulse = 0.65 + 0.35 * turn.next(w);
      let x = scrape.run(white(r)) * 0.35 * pulse * (1 - 0.5 * t) * swell;
      if (p.top === "tin") {
        // The humming top: a hollow note sinking a fifth with the turning rate, plus its octave, fading as it slows.
        const hz = humHz * (1 - 0.33 * t);
        x += soft.run(hum.next(hz) * 0.8 + hum2.next(hz * 2) * 0.25, 2400) * 0.12 * (1 - 0.55 * t) * swell;
      }
      s[i0 + i] += x;
    }
    // Wobble taps: from 0.6 of the spin on, their rate climbs from 5 to 28 per second (like a coin settling).
    for (let t = 0.6; t < 1;) {
      const u = (t - 0.6) / 0.4;
      knock(land + t * p.spin + 0.004 * d(), boden.knock * 2.5, 0.4 + 2 * u * u, 0.004);
      t += 1 / (5 + 23 * u) / p.spin;
    }

    // The fall: three clacks with shrinking gaps, then a short roll on its side.
    let at = fall;
    for (const [gap, amp] of [[0, 2.4], [0.09, 1.3], [0.06, 0.7]] as const) {
      at += gap * Math.sqrt(p.size);
      knock(at, boden.knock * (0.9 + 0.2 * d()), amp / Math.sqrt(p.size), 0.01);
    }
    const roll = new Biquad("bandpass", boden.knock * 0.7, 1.2), rollOsc = new Osc("sine");
    const r0 = Math.round((at + 0.03) * RATE), rn = Math.round(0.25 * RATE);
    for (let i = 0; i < rn && r0 + i < s.length; i++) {
      const t = i / rn;
      s[r0 + i] += roll.run(white(r)) * 0.4 * (1 - t) * (1 - t) * (0.6 + 0.4 * rollOsc.next(8 - 4 * t));
    }
    return s;
  },
});
