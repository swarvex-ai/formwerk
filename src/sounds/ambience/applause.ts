import { Biquad, buffer, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const applause = defineSound({
  id: "applause", category: "ambience",
  title: { de: "Applaus", en: "Applause" },
  description: {
    de: "Ein Publikum klatscht: jede Person mit ihren eigenen Händen und ihrem eigenen Takt, der Beifall schwillt an, wenn alle einsetzen, und verebbt, wenn einer nach dem anderen aufhört. Von einem einzelnen Klatschen bis zum vollen Saal.",
    en: "An audience applauds: every person with their own hands and their own pace; the applause swells as everyone joins in and dies away as one after another stops. From a single person clapping to a full hall.",
  },
  params: {
    duration: { type: "number", min: 1.5, max: 6, step: 0.1, default: 4, unit: "s", label: { de: "Dauer", en: "Duration" },
      describe: { de: "Wie lange geklatscht wird: 1,5 s ein höflicher Beifall, 4 s nach einer Szene, 6 s nach dem letzten Vorhang.", en: "How long the clapping lasts: 1.5 s polite applause, 4 s after a scene, 6 s after the final curtain." } },
    crowd: { type: "integer", min: 1, max: 80, default: 30, label: { de: "Publikum", en: "Crowd" },
      describe: { de: "Wie viele Menschen klatschen: 1 eine einzelne Person, 8 ein kleiner Raum, 30 ein Theater, 80 ein voller Saal.", en: "How many people clap: 1 a single person, 8 a small room, 30 a theatre, 80 a full hall." } },
    enthusiasm: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Begeisterung", en: "Enthusiasm" },
      describe: { de: "Wie begeistert das Publikum ist: 0 lahm und langsam, etwa zwei Klatscher pro Sekunde, und früh vorbei; 0,5 herzlich; 1 stürmisch, schnell und laut bis zum Schluss.", en: "How enthusiastic the audience is: 0 lukewarm and slow, about two claps a second, over early; 0.5 warm; 1 stormy, fast and loud to the end." } },
    room: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Raum", en: "Room" },
      describe: { de: "Wie sehr der Raum nachhallt: 0 draußen, trocken; 0,4 ein Theater; 1 eine große Halle mit langem Hall.", en: "How much the room rings on: 0 outdoors, dry; 0.4 a theatre; 1 a large hall with a long echo." } },
  },
  presets: {
    theatre: { label: { de: "Theater", en: "Theatre" }, values: { crowd: 40, room: 0.45 } },
    "polite-clap": { label: { de: "Höflicher Beifall", en: "Polite applause" }, values: { duration: 2, crowd: 12, enthusiasm: 0.1, room: 0.3 } },
    "standing-ovation": { label: { de: "Stehende Ovationen", en: "Standing ovation" }, values: { duration: 6, crowd: 80, enthusiasm: 1, room: 0.6 } },
    "lone-clapper": { label: { de: "Einzelner Klatscher", en: "Lone clapper" }, values: { duration: 2.5, crowd: 1, enthusiasm: 0.2, room: 0.7 } },
    "open-air": { label: { de: "Freilichtbühne", en: "Open air" }, values: { crowd: 50, enthusiasm: 0.7, room: 0 } },
  },
  loop: false, maxSeconds: 6.9,
  build(p, seed) {
    const r = rng(seed), k = rng(seed + 1), d = p.duration, e = p.enthusiasm, hall = 0.1 + 0.8 * p.room;
    const dry = buffer(d + hall);
    for (let n = 0; n < p.crowd; n++) {
      // Every person: their own hands (a cupped clap is low, a flat one bright), their own pace, when they join and stop
      const hz = 700 + 1700 * k() + 400 * e, decay = 0.004 + 0.005 * k(), rate = (2.2 + 3.8 * e) * (0.85 + 0.3 * k());
      const u = k(), join = n === 0 ? 0 : (0.03 + 0.5 * u * u) * Math.min(1, d / 3);
      const stop = d * (n === 0 ? 0.96 : 1 - (0.45 - 0.35 * e) * (0.3 + 0.7 * k()) - 0.08 * k()), loud = 0.5 + 0.5 * k();
      const band = new Biquad("bandpass", hz, 1.4 + 1.6 * k());
      for (let t = join; t < stop; t += (1 / rate) * (0.93 + 0.14 * k())) {
        // The first claps come in a little softer, the last ones tire
        const swell = Math.min(1, 0.55 + (t - join) * 1.5) * Math.min(1, 0.4 + (stop - t) * 1.6);
        const a = Math.round(t * RATE), m = Math.round(decay * 6 * RATE), g = loud * swell * (0.75 + 0.25 * k());
        for (let i = 0; i < m && a + i < dry.length; i++) dry[a + i] += band.run(white(r)) * Math.exp(-i / (decay * RATE)) * g;
      }
    }
    // The room: three damped echoes that feed back on themselves, longer and louder the larger the hall
    const s = buffer(dry.length / RATE), lags = [0.031, 0.047, 0.067].map((x) => Math.round(x * (0.7 + p.room) * RATE));
    const fb = 0.2 + 0.5 * p.room, mix = 0.15 + 0.6 * p.room, tails = lags.map(() => new Float32Array(dry.length)), damp = lags.map(() => new LowPass()), cut = 3500 - 2000 * p.room;
    for (let i = 0; i < s.length; i++) {
      let wet = 0;
      lags.forEach((lag, j) => { const back = i >= lag ? tails[j][i - lag] : 0; tails[j][i] = damp[j].run(dry[i] + back * fb, cut); wet += tails[j][i]; });
      s[i] = dry[i] + (wet / 3) * mix;
    }
    return s;
  },
});
