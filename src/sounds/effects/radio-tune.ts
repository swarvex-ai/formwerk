import { Biquad, buffer, grains, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// How fast the dial sweeps past a station, in hertz of whistle per second
const RATE_HZ = 9000;
// What the band changes: centre and width of the hiss, how often a crackle snaps
const BAND = {
  medium: { hz: 1400, q: 0.7, knack: 1 },
  short: { hz: 2600, q: 0.5, knack: 0.6 },
};

export const radioTune = defineSound({
  id: "radio-tune", category: "effects",
  title: { de: "Radio einstellen", en: "Radio tuning" },
  description: {
    de: "Jemand dreht am Senderknopf eines alten Röhrenradios: Rauschen und Knistern, dazwischen das Pfeifen der Sender, an denen die Skala vorbeiläuft, am Ende auf Wunsch ein gedämpftes Gemurmel, als hätte man einen Sprecher gefunden. Für Werkstätten, Wohnzimmer, Funkräume und Verstecke.",
    en: "Someone turns the tuning knob of an old valve radio: hiss and crackle, the whistle of the stations the dial passes, and at the end, if wanted, a muffled murmur as if a speaker had been found. For workshops, living rooms, radio rooms and hideouts.",
  },
  params: {
    seconds: { type: "number", min: 0.8, max: 2.4, step: 0.05, default: 1.6, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange gedreht wird: 0,8 s ein kurzer Ruck am Knopf, 1,6 s ein Suchen über die halbe Skala, 2,4 s ein langes Suchen.", en: "How long the knob is turned: 0.8 s a short twist, 1.6 s a search across half the dial, 2.4 s a long search." } },
    stations: { type: "number", min: 0, max: 4, step: 1, default: 2, label: { de: "Sender", en: "Stations" },
      describe: { de: "An wie vielen Sendern die Skala vorbeiläuft: 0 nur Rauschen, 2 zweimal ein Pfeifen, das hoch einsetzt, bis zum Brummen fällt und wieder steigt, 4 ein voller Abend.", en: "How many stations the dial passes: 0 only hiss, 2 two whistles that start high, fall to a hum and rise again, 4 a busy evening." } },
    crackle: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Knistern", en: "Crackle" },
      describe: { de: "Wie viel es knistert und knackt: 0 ein sauberes Rauschen, 0,5 ein altes Gerät, 1 ein Gewitter in der Nähe.", en: "How much it crackles and snaps: 0 a clean hiss, 0.5 an old set, 1 a thunderstorm nearby." } },
    tone: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Klang", en: "Tone" },
      describe: { de: "Wie hell das Gerät klingt: 0 ein dumpfer Kasten mit Stoffbespannung, 0,4 ein Küchenradio, 1 ein heller, dünner Lautsprecher.", en: "How bright the set sounds: 0 a dull cabinet with a cloth front, 0.4 a kitchen radio, 1 a bright, thin speaker." } },
    band: { type: "choice", options: ["medium", "short"], default: "medium", label: { de: "Band", en: "Band" },
      labels: { medium: { de: "Mittelwelle", en: "medium wave" }, short: { de: "Kurzwelle", en: "short wave" } },
      describe: { de: "Welches Band eingestellt ist: Mittelwelle rauscht tief und knackt oft, Kurzwelle rauscht heller und schwankt stärker.", en: "Which band is set: medium wave hisses low and snaps often, short wave hisses brighter and fades in and out more." } },
    found: { type: "boolean", default: true, label: { de: "Sender gefunden", en: "Station found" },
      describe: { de: "Ob am Ende ein Sender gefunden wird: an, dann wird das Rauschen leiser und ein dumpfes Gemurmel wie von einem Sprecher bleibt; aus, dann verklingt das Rauschen.", en: "Whether a station is found at the end: on, the hiss drops and a dull murmur like a speaker remains; off, the hiss fades away." } },
  },
  presets: {
    "kitchen-radio": { label: { de: "Küchenradio", en: "Kitchen radio" }, values: { stations: 1, crackle: 0.3 } },
    "short-wave": { label: { de: "Kurzwelle", en: "Short wave" }, values: { seconds: 2.4, stations: 4, crackle: 0.7, tone: 0.7, band: "short", found: false } },
    "storm-static": { label: { de: "Gewitterrauschen", en: "Storm static" }, values: { seconds: 1.2, stations: 0, crackle: 1, tone: 0.2, found: false } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), lang = p.seconds, b = BAND[p.band as keyof typeof BAND], n = Math.round(p.stations);
    const s = buffer(lang), m = s.length;
    // The station takes over the last 40 %, otherwise everything fades over the last 30 %
    const fund = p.found ? lang * 0.6 : lang;
    const hell = 2200 + 5000 * p.tone, schwund = smooth(rng(seed + 1), lang, p.band === "short" ? 0.12 : 0.3);
    // Without a station the band fades over the last 30 %; with one, the hiss drops to a murmur under the voice
    const leer = (t: number) => Math.min(1, (lang - t) / (lang * 0.3)) ** 1.5;
    // 1. The hiss of the empty band, swelling and fading a little as the dial turns
    const bp = new Biquad("bandpass", b.hz, b.q), hp = new Biquad("highpass", 180, 0.7), dumpf = new LowPass();
    for (let i = 0; i < m; i++) {
      const t = i / RATE;
      const aus = p.found ? Math.max(0.12, 1 - Math.max(0, t - fund) / 0.12) * Math.min(1, (lang - t) / 0.25) : leer(t);
      const ein = Math.min(1, t / 0.03), welle = 0.55 + 0.45 * schwund(t);
      s[i] += dumpf.run(hp.run(bp.run(white(r))), hell) * ein * aus * welle * 0.9;
    }
    // 2. Crackle: sparse snaps across the band, a few louder ones
    if (p.crackle > 0) {
      const knistern = buffer(lang);
      grains(knistern, rng(seed + 2), { start: 0.02, seconds: lang - 0.1, count: Math.round(lang * (4 + 40 * p.crackle) * b.knack), hz: 1800 + 1200 * p.tone, q: 0.7, gain: 0.6 * p.crackle, grain: 0.0012 });
      grains(knistern, rng(seed + 3), { start: 0.05, seconds: lang - 0.2, count: Math.round(lang * 3 * p.crackle), hz: 900, q: 0.6, gain: 1.2 * p.crackle, grain: 0.003 });
      for (let i = 0; i < m; i++) s[i] += knistern[i] * Math.min(1, (m - i) / (0.05 * RATE));
    }
    // 3. The whistle of each station the dial passes: the beat note falls to a hum at the station and rises again
    const rs = rng(seed + 4);
    for (let k = 0; k < n; k++) {
      const mitte = (fund - 0.1) * (k + 0.5 + 0.3 * (rs() - 0.5)) / Math.max(n, 1) + 0.05, weite = 0.18 + 0.08 * rs();
      const ton = new Osc("sine"), oben = new Osc("sine"), stark = 0.5 + 0.3 * rs();
      for (let i = Math.max(0, Math.round((mitte - 2 * weite) * RATE)); i < Math.min(m, Math.round((mitte + 2 * weite) * RATE)); i++) {
        const t = i / RATE, d = t - mitte, hz = 60 + RATE_HZ * Math.abs(d);
        const fenster = Math.exp(-((d / weite) ** 2) * 2.2);
        s[i] += (ton.next(hz) + 0.25 * oben.next(hz * 2)) * fenster * stark * 0.5 * (p.found ? 1 : leer(t));
      }
    }
    // 4. The found station: a muffled voice, a buzz around 120 Hz through two vowel bands, in syllables of 4 to 6 a second
    if (p.found) {
      const silben = smooth(rng(seed + 5), lang, 0.07), hoehe = smooth(rng(seed + 6), lang, 0.4), worte = smooth(rng(seed + 7), lang, 0.3);
      let takt = 0;
      const stimme = new Osc("saw"), v1 = new Biquad("bandpass", 600, 2.5), v2 = new Biquad("bandpass", 1600, 3), zu = new LowPass();
      const a = Math.round((fund - 0.05) * RATE);
      for (let i = a; i < m; i++) {
        const t = i / RATE, x = (t - fund + 0.05) / (lang - fund + 0.05);
        takt += (4 + 2 * silben(t)) / RATE;
        const silbe = (0.5 + 0.5 * Math.sin(2 * Math.PI * takt)) ** 2 * Math.min(1, Math.max(0, worte(t) - 0.15) * 4), ein = Math.min(1, x * 6), aus = (1 - x) ** 1.2;
        if (i % 64 === 0) { v1.set(500 + 300 * silben(t * 1.7), 2.5); v2.set(1400 + 500 * silben(t * 2.3), 3); }
        const z = stimme.next(105 + 35 * hoehe(t));
        s[i] += zu.run(v1.run(z) + 0.6 * v2.run(z), 1200 + 2500 * p.tone) * silbe * ein * aus * 3.5;
      }
    }
    return s;
  },
});
