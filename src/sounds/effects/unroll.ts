import { Biquad, buffer, envelope, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const unroll = defineSound({
  id: "unroll", category: "effects",
  title: { de: "Karte entrollen", en: "Unroll" },
  description: {
    de: "Eine gerollte Karte oder ein Pergament wird auf dem Tisch ausgerollt: die Rolle rumpelt über das Holz, das Blatt knistert, wo es sich löst, das Ende klatscht flach auf, dann streicht die Hand das Blatt glatt. Für Kartenzeichner, Schatzsuchen, Kapitänskajüten und Ratssäle.",
    en: "A rolled map or a parchment unrolled on a table: the roll rumbles over the wood, the sheet crackles where it peels off, the end slaps down flat, then a hand smooths the sheet. For map makers, treasure hunts, captain's cabins and council rooms.",
  },
  params: {
    paper: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Blatt", en: "Sheet" },
      describe: { de: "0 dünnes Papier, hell und leise (Knistern um 4200 Hz), 0,4 eine Seekarte, 1 dickes, steifes Pergament, tiefer und lauter knackend (um 1800 Hz).", en: "0 thin paper, bright and quiet (crackle around 4200 Hz), 0.4 a sea chart, 1 thick, stiff parchment, lower and louder crackling (around 1800 Hz)." } },
    seconds: { type: "number", min: 0.4, max: 1.4, step: 0.05, default: 0.8, unit: "s", label: { de: "Dauer", en: "Length" },
      describe: { de: "Wie lange die Rolle über den Tisch läuft: 0,4 s ein kurzer Stoß, 0,8 s üblich, 1,4 s eine lange Karte, langsam ausgerollt.", en: "How long the roll runs over the table: 0.4 s a quick push, 0.8 s usual, 1.4 s a long map unrolled slowly." } },
    crackle: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Knistern", en: "Crackle" },
      describe: { de: "Wie stark das Blatt beim Lösen knistert: 0 kaum, glatt und neu, 0,5 üblich, 1 alt und brüchig, dichtes Knacken.", en: "How much the sheet crackles as it peels off: 0 hardly, smooth and new, 0.5 usual, 1 old and brittle, dense cracking." } },
    strokes: { type: "integer", min: 0, max: 2, default: 1, label: { de: "Glattstreichen", en: "Smoothing" },
      describe: { de: "Wie oft die Hand danach über das Blatt streicht: 0 gar nicht, 1 einmal, 2 zweimal gründlich.", en: "How often a hand then sweeps over the sheet: 0 not at all, 1 once, 2 twice, thoroughly." } },
  },
  presets: {
    "sea-chart": { label: { de: "Seekarte", en: "Sea chart" }, values: { paper: 0.35, seconds: 0.9, strokes: 2 } },
    "old-parchment": { label: { de: "Altes Pergament", en: "Old parchment" }, values: { paper: 0.95, seconds: 1.2, crackle: 0.95, strokes: 1 } },
    poster: { label: { de: "Plakat", en: "Poster" }, values: { paper: 0.1, seconds: 0.5, crackle: 0.2, strokes: 0 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), hz = 4200 - 2400 * p.paper, strich = 0.32, pause = 0.05;
    const ende = p.seconds, nach = ende + 0.1, s = buffer(nach + p.strokes * (strich + pause) + 0.2);
    // the roll runs over the table: low rumble, a bump each turn, the turns faster as the roll gets thinner
    const rumpel = new Biquad("bandpass", 190, 0.8), knister = new Biquad("bandpass", hz, 1.1 - 0.4 * p.paper), oben = new LowPass();
    let phase = 0, gain = 0, ziel = 0, links = 0;
    for (let i = 0; i < ende * RATE; i++) {
      const t = i / RATE, x = t / ende, hull = Math.min(1, t / 0.03) * (1 - 0.35 * x);
      phase += (5 + 9 * x) / RATE;
      const turn = 0.35 + 0.65 * Math.cos(2 * Math.PI * phase) ** 8;
      s[i] += rumpel.run(white(r)) * 0.9 * hull * turn;
      // the sheet peels off: band-passed noise chopped by a jittered gain, denser and louder with crackle
      if (links-- <= 0) { links = Math.round((0.0008 + 0.0025 * r()) * RATE); ziel = r() ** (4 - 2.5 * p.crackle); }
      gain += (ziel - gain) * 0.08;
      s[i] += oben.run(knister.run(white(r)), hz * 1.6) * 1.4 * hull * (0.03 + gain * (0.6 + 0.9 * p.crackle)) * (0.5 + 0.5 * p.paper);
    }
    // the free end slaps down flat, the sheet rattles once after it
    const klaps = Math.round(ende * RATE), tief = new LowPass(), weich = new LowPass(), nachhall = new Biquad("bandpass", hz * 0.8, 1.2);
    for (let i = 0; i < 0.09 * RATE; i++) {
      const t = i / RATE;
      s[klaps + i] += tief.run(weich.run(white(r), 1600 - 700 * p.paper), 900) * 6 * envelope(t, 0.001, 0.01 + 0.008 * p.paper);
      s[klaps + i] += nachhall.run(white(r)) * 0.5 * envelope(t - 0.012, 0.004, 0.03) * (t > 0.012 ? 1 : 0);
    }
    // a hand smooths the sheet: a soft swish of palm on paper, rising and falling
    for (let k = 0; k < p.strokes; k++) {
      const st = Math.round((nach + k * (strich + pause)) * RATE), wisch = new Biquad("bandpass", 1500, 0.7), zitter = rng(seed + 1 + k);
      let g = 1;
      for (let i = 0; i < strich * RATE; i++) {
        const x = i / RATE / strich, hull = Math.sin(Math.PI * x) ** 2;
        wisch.set((1300 + 900 * x) * (1.15 - 0.3 * p.paper), 0.7);
        if (i % 120 === 0) g = 0.8 + 0.4 * zitter();
        s[st + i] += wisch.run(white(r)) * 0.55 * hull * g * (1 - 0.15 * k);
      }
    }
    // ends on its own decay: a raised-cosine fade over the last 20 ms
    const f = Math.round(0.02 * RATE);
    for (let i = 0; i < f; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / f);
    return s;
  },
});
