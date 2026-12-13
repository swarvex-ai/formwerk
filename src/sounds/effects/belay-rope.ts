import { Biquad, buffer, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// The rope: weave pitch of the sheath in metres (the buzz is speed / pitch) and the centre of its friction band.
const SEIL = {
  thin: { weave: 0.0022, hz: 2400 },
  thick: { weave: 0.003, hz: 1600 },
} as const;

export const belayRope = defineSound({
  id: "belay-rope", category: "effects",
  title: { de: "Sicherungsseil", en: "Belay rope" },
  description: {
    de: "Ein Kletterseil läuft durch das Sicherungsgerät: ein raues, summendes Zischen, wenn das Seil über das Metall gleitet, Zug um Zug beim Seilausgeben, gleichmäßig beim Ablassen oder als schneller Zug mit hartem Ruck, wenn ein Sturz gehalten wird; auf Wunsch schnappt vorher ein Karabiner zu. Für Kletterhallen, Felswände, Bergsteiger und Höhlen.",
    en: "A climbing rope running through the belay device: a rough, buzzing hiss as the rope slides over the metal, pull by pull when paying out, steady when lowering, or a quick run with a hard jolt when a fall is caught; a carabiner can snap shut first. For climbing gyms, rock faces, mountaineers and caves.",
  },
  params: {
    action: { type: "choice", options: ["pay-out", "lower", "catch"], default: "pay-out", label: { de: "Vorgang", en: "Action" },
      labels: { "pay-out": { de: "Seil ausgeben", en: "Pay out" }, lower: { de: "Ablassen", en: "Lower" }, catch: { de: "Sturz halten", en: "Catch a fall" } },
      describe: { de: "Was mit dem Seil geschieht: Seil ausgeben (der Sichernde zieht Armlänge um Armlänge durch), Ablassen (ein gleichmäßiger, langer Lauf, der langsam beginnt und endet) oder Sturz halten (ein schneller Lauf, dann ein harter Ruck mit Klirren und einem Knarzen des gedehnten Seils).", en: "What happens to the rope: pay out (the belayer pulls it through an arm's length at a time), lower (one steady, long run that starts and ends slowly) or catch a fall (a quick run, then a hard jolt with a clank and a creak of the stretched rope)." } },
    seconds: { type: "number", min: 0.4, max: 2, step: 0.1, default: 1.4, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange das Seil läuft: 0,4 s ein kurzer Ruck, 1,4 s ein paar Züge, 2 s ein langes Ablassen. Beim Sturz ist der Lauf vor dem Ruck höchstens 0,5 s lang.", en: "How long the rope runs: 0.4 s a short tug, 1.4 s a few pulls, 2 s a long lower. When catching a fall the run before the jolt is at most 0.5 s." } },
    speed: { type: "number", min: 0.3, max: 3, step: 0.1, default: 1, unit: "m/s", label: { de: "Tempo", en: "Speed" },
      describe: { de: "Wie schnell das Seil durchläuft: 0,5 m/s ruhig, 1 m/s zügiges Ausgeben, 3 m/s ein Sturz; schneller klingt lauter, heller und das Summen höher (bei 1 m/s um 450 Hz am dünnen Seil).", en: "How fast the rope runs through: 0.5 m/s calm, 1 m/s brisk paying out, 3 m/s a fall; faster sounds louder, brighter and the buzz higher (around 450 Hz on the thin rope at 1 m/s)." } },
    pulls: { type: "integer", min: 1, max: 6, default: 3, label: { de: "Züge", en: "Pulls" },
      describe: { de: "Nur beim Seil ausgeben: wie viele Armlängen in der Dauer durchgezogen werden, jede ein eigenes An- und Abschwellen; 1 ein einzelner Zug, 3 üblich, 6 hastig.", en: "Only when paying out: how many arm's lengths are pulled through in the duration, each its own swell; 1 a single pull, 3 usual, 6 hurried." } },
    rope: { type: "choice", options: ["thin", "thick"], default: "thin", label: { de: "Seil", en: "Rope" },
      labels: { thin: { de: "Dünn", en: "Thin" }, thick: { de: "Dick", en: "Thick" } },
      describe: { de: "Die Seildicke: dünn (etwa 9 mm, heller, das Reiben um 2,4 kHz) oder dick (etwa 11 mm, ein Hallenseil, dumpfer um 1,6 kHz und ein tieferes Summen).", en: "The rope's thickness: thin (about 9 mm, brighter, the rub around 2.4 kHz) or thick (about 11 mm, a gym rope, duller around 1.6 kHz with a lower buzz)." } },
    clip: { type: "boolean", default: false, label: { de: "Karabiner", en: "Carabiner" },
      describe: { de: "Ob vorher ein Karabiner zuschnappt: ein kurzes, helles, metallisches Doppelklicken, bevor das Seil läuft.", en: "Whether a carabiner snaps shut first: a short, bright, metallic double click before the rope runs." } },
  },
  presets: {
    "lower-off": { label: { de: "Ablassen", en: "Lower off" }, values: { action: "lower", seconds: 2, speed: 0.8, rope: "thick" } },
    "fall-caught": { label: { de: "Sturz gehalten", en: "Fall caught" }, values: { action: "catch", seconds: 0.4, speed: 2.6 } },
    "clip-in": { label: { de: "Einhängen", en: "Clip in" }, values: { seconds: 0.6, pulls: 1, clip: true } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), seil = SEIL[p.rope as keyof typeof SEIL];
    const vor = p.clip ? 0.12 : 0.01, fang = p.action === "catch", lauf = fang ? Math.min(p.seconds, 0.5) : p.seconds;
    const s = buffer(Math.min(2.5, vor + lauf + (fang ? 0.55 : 0.08)));
    // Speed of the rope over time, 0 to 1 times the set speed
    const wanken = smooth(r, lauf + 1, 0.12), takt = lauf / p.pulls;
    const zug = (t: number) => {
      if (p.action === "lower") return Math.min(1, t / 0.25, (lauf - t) / 0.3) * (0.9 + 0.2 * wanken(t));
      if (fang) return Math.min(1, (t / lauf) ** 0.6 + 0.15) * (0.95 + 0.1 * wanken(t));
      const u = (t % takt) / takt;
      return Math.sin(Math.PI * u) ** 1.5 * (0.85 + 0.3 * wanken(Math.floor(t / takt) * 0.12 + u * 0.05));
    };
    // The rub: band noise buzzing at the weave rate, brighter and louder the faster the rope runs
    const bp = new Biquad("bandpass", seil.hz, 0.8), bp2 = new Biquad("bandpass", seil.hz * 0.45, 1.2), knister = new Biquad("highpass", 4500, 0.7);
    let phase = 0;
    const i0 = Math.round(vor * RATE), n = Math.round(lauf * RATE);
    for (let i = 0; i < n && i0 + i < s.length; i++) {
      const t = i / RATE, v = Math.max(0, zug(t)), mps = v * p.speed;
      phase += mps / seil.weave / RATE;
      const buzz = 0.55 + 0.45 * Math.sin(2 * Math.PI * phase), laut = Math.min(1.4, 0.35 + 0.45 * p.speed) * v;
      const knack = r() < 0.004 * mps ? white(r) * 3 : white(r) * 0.15;
      s[i0 + i] += (bp.run(white(r)) * (0.5 + 0.2 * v) + bp2.run(white(r)) * 0.35 * buzz + knister.run(knack) * 0.25) * buzz * laut;
    }
    // The carabiner: the gate snaps against the nose, two bright metallic clicks 9 ms apart
    if (p.clip) {
      const d = rng(seed + 1);
      for (const [at, a] of [[0.015, 1], [0.024, 0.6]]) {
        const j0 = Math.round(at * RATE), tone = [3200, 5400, 7300].map((hz) => [new Osc("sine", d()), hz * (0.97 + 0.06 * d())] as const);
        for (let i = 0; i < 0.04 * RATE && j0 + i < s.length; i++) {
          const e = Math.exp(-i / (0.006 * RATE));
          let x = 0;
          for (const [o, hz] of tone) x += o.next(hz);
          s[j0 + i] += (x * 0.25 + white(d) * Math.exp(-i / (0.0008 * RATE))) * e * a * 0.8;
        }
      }
    }
    // The catch: a dull thump, a clank of the device and the creak of the stretching rope
    if (fang) {
      const d = rng(seed + 2), j0 = i0 + n, tief = new Osc("sine", d()), klank = [1900, 3100, 4700].map((hz) => [new Osc("sine", d()), hz] as const);
      const knarz = new Biquad("bandpass", 380, 2), lp = new LowPass();
      for (let i = 0; j0 + i < s.length; i++) {
        const t = i / RATE;
        let k = 0;
        for (const [o, hz] of klank) k += o.next(hz);
        const creak = knarz.run(white(d)) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 23 * t)) * Math.exp(-t / 0.15) * Math.min(1, t / 0.02);
        s[j0 + i] += tief.next(85 - 30 * t) * Math.exp(-t / 0.06) * 0.9 + k * Math.exp(-t / 0.05) * 0.18 * Math.min(1, p.speed / 2)
          + lp.run(creak, 900) * 1.6 + white(d) * Math.exp(-t / 0.004) * 0.4;
      }
    }
    return s;
  },
});
