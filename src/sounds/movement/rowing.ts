import { Biquad, buffer, envelope, grains, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const rowing = defineSound({
  id: "rowing", category: "movement",
  title: { de: "Rudern", en: "Rowing" },
  description: {
    de: "Ein Ruderschlag: das Blatt taucht mit einem dumpfen Platschen ein, zieht gurgelnd durchs Wasser, kommt mit einem Spritzer heraus und tropft ab; dazu auf Wunsch das Knarren der Ruderdolle. Für Ruderboote, Kanus, Häfen und Seen.",
    en: "One stroke of an oar: the blade dips in with a soft plop, pulls through the water with a gurgle, comes out with a splash and drips; if you like, with the creak of the oarlock. For rowboats, canoes, harbours and lakes.",
  },
  params: {
    power: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Kraft", en: "Power" },
      describe: { de: "Wie kräftig gezogen wird: 0,2 ein ruhiges Gleiten (Zug 0,4 s), 0,5 üblich, 1 ein Rennschlag (Zug 0,7 s, lauter, mit mehr Spritzern).", en: "How hard the stroke pulls: 0.2 a calm glide (pull 0.4 s), 0.5 usual, 1 a racing stroke (pull 0.7 s, louder, with more spray)." } },
    blade: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Blatt", en: "Blade" },
      describe: { de: "Wie groß das Blatt ist: 0 ein kleines Paddel (hell), 0,5 ein Ruderboot, 1 ein großer Riemen eines schweren Kahns (tief und voll).", en: "How large the blade is: 0 a small paddle (bright), 0.5 a rowboat, 1 the big oar of a heavy barge (low and full)." } },
    oarlock: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Dolle", en: "Oarlock" },
      describe: { de: "Wie laut das Ruder in seiner Dolle klackt und knarrt: 0 gar nicht (ein Paddel in der Hand), 0,4 ein Ruderboot, 1 ein altes Holzboot mit trockener Dolle.", en: "How loudly the oar knocks and creaks in its oarlock: 0 not at all (a paddle held in the hands), 0.4 a rowboat, 1 an old wooden boat with a dry oarlock." } },
    drips: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Tropfen", en: "Drips" },
      describe: { de: "Wie viele Tropfen vom Blatt fallen, wenn es durch die Luft zurückschwingt: 0 keine, 0,5 üblich (etwa acht), 1 ein triefendes Blatt.", en: "How many drops fall from the blade as it swings back through the air: 0 none, 0.5 usual (about eight), 1 a dripping blade." } },
  },
  presets: {
    rowboat: { label: { de: "Ruderboot", en: "Rowboat" }, values: { power: 0.5, oarlock: 0.5 } },
    canoe: { label: { de: "Kanu", en: "Canoe" }, values: { power: 0.35, blade: 0.25, oarlock: 0, drips: 0.6 } },
    racing: { label: { de: "Rennboot", en: "Racing shell" }, values: { power: 1, blade: 0.4, oarlock: 0.15, drips: 0.2 } },
    "old-barge": { label: { de: "Alter Kahn", en: "Old barge" }, values: { power: 0.6, blade: 1, oarlock: 1, drips: 0.4 } },
  },
  loop: false, maxSeconds: 1.5,
  build(p, seed) {
    const r = rng(seed), s = buffer(1.45), n = s.length;
    const zug = 0.35 + 0.35 * p.power, ein = 0.04, aus = ein + zug, laut = 0.5 + 0.5 * p.power;
    const tief = 1 - 0.55 * p.blade;
    // The catch: the blade dips in, a short low plop with a thump under it
    const plopp = new Biquad("bandpass", 900 * tief, 1.2), dumpf = new Biquad("lowpass", 220 * tief + 60);
    for (let i = 0; i < 0.25 * RATE; i++) {
      const t = i / RATE, x = white(r), at = Math.round(ein * RATE) + i;
      s[at] += (plopp.run(x) * envelope(t, 0.004, 0.035) * 1.2 + dumpf.run(x) * envelope(t, 0.006, 0.05) * 2.5 * (0.4 + p.blade)) * laut;
    }
    // The drive: water swirling past the blade, a band of noise that falls in pitch and wobbles as eddies form
    const wirbel = new Biquad("bandpass", 700, 1.5), wobble = smooth(r, zug + 0.2, 0.06);
    for (let i = Math.round(ein * RATE); i < Math.round((aus + 0.12) * RATE); i++) {
      const t = i / RATE - ein, u = Math.min(1, t / zug);
      const env = Math.min(1, t / 0.08) * Math.min(1, (zug + 0.12 - t) / 0.18);
      wirbel.set((750 - 350 * u) * tief + 120, 1.5);
      s[i] += wirbel.run(white(r)) * env * (0.45 + 0.55 * wobble(t)) * 0.9 * laut;
    }
    // Gurgles: small bubbles behind the blade, short rising tones
    const blasen = Math.round(3 + 6 * p.power), rb = rng(seed + 1);
    for (let k = 0; k < blasen; k++) {
      const at = Math.round((ein + 0.05 + rb() * zug * 0.85) * RATE), f0 = (300 + rb() * 600) * tief + 150, dauer = 0.015 + rb() * 0.03, o = new Osc("sine");
      for (let i = 0; i < dauer * 5 * RATE && at + i < n; i++) {
        const t = i / RATE;
        s[at + i] += o.next(f0 * (1 + 0.8 * (t / dauer))) * envelope(t, 0.002, dauer) * 0.22 * laut;
      }
    }
    // The release: the blade leaves the water with a bright splash and a spray of drops
    const raus = new Biquad("bandpass", 2400, 0.9);
    for (let i = 0; i < 0.2 * RATE; i++) {
      const t = i / RATE, at = Math.round(aus * RATE) + i;
      if (at >= n) break;
      s[at] += raus.run(white(r)) * envelope(t, 0.01, 0.04) * (0.4 + 0.6 * p.power) * laut;
    }
    grains(s, r, { start: aus, seconds: 0.15 + 0.15 * p.power, count: Math.round(6 + 30 * p.power), hz: 3600, q: 1.2, gain: 0.35, grain: 0.001, shape: "front" });
    // The oarlock: a wooden knock as the oar turns at the catch, a creak of stick-slip clicks through the drive
    // and a second knock as it feathers at the release
    if (p.oarlock > 0) {
      const ro = rng(seed + 2);
      for (const [wann, stark] of [[ein - 0.01, 1], [aus + 0.01, 0.7]]) {
        const a = new Biquad("bandpass", 380, 9), b = new Biquad("bandpass", 1150, 7);
        for (let i = 0; i < 0.12 * RATE; i++) {
          const t = i / RATE, at = Math.round(wann * RATE) + i, x = i < 30 ? white(ro) : 0;
          s[at] += (a.run(x) * 5 + b.run(x) * 3) * envelope(t, 0.001, 0.03) * stark * p.oarlock;
        }
      }
      const knarr = new Biquad("bandpass", 1300, 4), rate = smooth(ro, zug + 0.1, 0.12);
      const klick = new Float32Array(n);
      let next = ein + 0.06;
      while (next < aus - 0.05) {
        const at = Math.round(next * RATE), t = next - ein, env = Math.sin(Math.PI * Math.min(1, t / zug));
        for (let j = 0; j < 24 && at + j < n; j++) klick[at + j] += white(ro) * Math.exp(-j / 6) * env;
        next += 1 / (55 + 70 * rate(t));
      }
      for (let i = Math.round((ein + 0.05) * RATE); i < Math.round(aus * RATE); i++) s[i] += knarr.run(klick[i]) * 1.5 * p.oarlock;
    }
    // Drips from the blade as it swings back: single drops, each a tiny plink that rises
    const tropfen = Math.round(p.drips * 16), rd = rng(seed + 3);
    for (let k = 0; k < tropfen; k++) {
      const at = Math.round((aus + 0.12 + rd() * (1.3 - aus - 0.12)) * RATE), f0 = 1100 + rd() * 1400, dauer = 0.008 + rd() * 0.012, o = new Osc("sine");
      const g = (0.04 + 0.06 * rd()) * (1 - 0.5 * (at / n));
      for (let i = 0; i < dauer * 5 * RATE && at + i < n; i++) {
        const t = i / RATE;
        s[at + i] += o.next(f0 * (1 + 1.2 * (t / dauer))) * envelope(t, 0.001, dauer) * g;
      }
    }
    return s;
  },
});
