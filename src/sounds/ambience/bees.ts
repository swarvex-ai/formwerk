import { Biquad, buffer, LOOP_TAIL, Osc, RATE, smooth } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const bees = defineSound({
  id: "bees", category: "ambience",
  title: { de: "Bienen", en: "Bees" },
  description: {
    de: "Summende Bienen als nahtlose Schleife: das dichte Brummen vor einem Bienenstock, einzelne Bienen in einer Blumenwiese oder ein aufgebrachter Schwarm, mit Bienen, die nah am Ohr vorbeifliegen.",
    en: "Buzzing bees as a seamless loop: the dense drone in front of a beehive, single bees in a flower meadow or an agitated swarm, with bees flying past close to the ear.",
  },
  params: {
    swarm: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Schwarm", en: "Swarm" },
      describe: { de: "Wie viele Bienen zugleich summen: 0 eine Handvoll, 0,6 ein Bienenstock im Sommer, 1 ein dichter Schwarm.", en: "How many bees buzz at once: 0 a handful, 0.6 a beehive in summer, 1 a dense swarm." } },
    mood: { type: "number", min: 0, max: 1, step: 0.05, default: 0.2, label: { de: "Unruhe", en: "Agitation" },
      describe: { de: "Wie aufgeregt die Bienen sind: 0 ruhig um 210 Hz, 0,2 üblich, 1 gereizt um 290 Hz, höher, rauer und unsteter.", en: "How agitated the bees are: 0 calm around 210 Hz, 0.2 usual, 1 angry around 290 Hz, higher, harsher and more unsteady." } },
    passes: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Vorbeiflüge", en: "Fly-bys" },
      describe: { de: "Wie oft eine einzelne Biene nah vorbeifliegt, lauter werdend und mit sinkendem Ton: 0 nie, 0,4 etwa alle 2 s, 1 fast jede halbe Sekunde.", en: "How often a single bee flies past close by, swelling and dropping in pitch: 0 never, 0.4 about every 2 s, 1 nearly every half second." } },
    distance: { type: "number", min: 0, max: 1, step: 0.05, default: 0.2, label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit der Stock entfernt ist: 0 direkt davor, hell und klar; 0,5 ein paar Meter; 1 weit weg, dumpf und ohne Vorbeiflüge.", en: "How far away the hive is: 0 right in front of it, bright and clear; 0.5 a few metres; 1 far away, muffled and without fly-bys." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    hive: { label: { de: "Bienenstock", en: "Beehive" }, values: { swarm: 0.75, passes: 0.3 } },
    meadow: { label: { de: "Blumenwiese", en: "Flower meadow" }, values: { swarm: 0.1, passes: 0.6, distance: 0.1 } },
    angry: { label: { de: "Gereizter Schwarm", en: "Angry swarm" }, values: { swarm: 1, mood: 1, passes: 0.8, distance: 0 } },
    distant: { label: { de: "In der Ferne", en: "In the distance" }, values: { swarm: 0.7, passes: 0, distance: 0.85 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge), n = s.length, nah = 1 - p.distance;
    const grund = 210 + 80 * p.mood, zittern = 0.015 + 0.045 * p.mood;
    // The drone: many bees, each a buzzing saw at its own wing rate that wanders up and down and swells as it moves
    const anzahl = Math.round(5 + 35 * p.swarm), schritt = 32;
    for (let b = 0; b < anzahl; b++) {
      const o = new Osc("saw", r()), f = grund * (0.88 + 0.24 * r()), ton = smooth(r, laenge, 0.25 + 0.5 * r()), laut = smooth(r, laenge, 0.4 + 0.8 * r());
      let fb = f, ab = 0;
      for (let i = 0; i < n; i++) {
        if (i % schritt === 0) { const t = i / RATE; fb = f * (1 + zittern * (2 * ton(t) - 1)); ab = 0.25 + 0.75 * laut(t) ** 2; }
        s[i] += o.next(fb) * ab;
      }
    }
    // Scale the drone so a thin meadow and a dense swarm sit at similar levels before the fly-bys
    const mass = 1 / Math.sqrt(anzahl);
    for (let i = 0; i < n; i++) s[i] *= mass;
    // Fly-bys: one bee coming close, louder and brighter, its pitch dropping as it passes (Doppler); they may overlap
    // the end, the tail wraps into the start
    const vorbei = Math.round(p.passes * nah * laenge * 2), z = new Float32Array(n);
    for (let k = 0; k < vorbei; k++) {
      const mitte = r() * laenge, breite = 0.15 + 0.25 * r(), f = grund * (0.9 + 0.2 * r()), o = new Osc("saw", r()), hub = 0.03 + 0.03 * r();
      const von = Math.max(0, Math.round((mitte - 4 * breite) * RATE)), bis = Math.min(n, Math.round((mitte + 4 * breite) * RATE));
      for (let i = von; i < bis; i++) {
        const x = (i / RATE - mitte) / breite;
        z[i] += o.next(f * (1 - hub * Math.tanh(x))) * (0.6 + 0.6 * nah) / (1 + x * x);
      }
    }
    // The wings' rasp sits in the overtones: the drone's brightness follows the agitation, the fly-bys stay clear
    const hell = 1800 + 2200 * p.mood, lp = new Biquad("lowpass", hell * (0.35 + 0.65 * nah), 0.7), lpz = new Biquad("lowpass", 3200 + 1800 * p.mood, 0.7);
    const hp = new Biquad("highpass", 120, 0.7), ferne = new Biquad("lowpass", 9000 - 7800 * p.distance, 0.7);
    for (let i = 0; i < n; i++) s[i] = ferne.run(hp.run(lp.run(s[i]) + lpz.run(z[i])));
    return s;
  },
});
