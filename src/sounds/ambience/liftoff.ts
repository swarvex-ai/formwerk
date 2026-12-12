import { Biquad, buffer, envelope, LowPass, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const liftoff = defineSound({
  id: "liftoff", category: "ambience",
  title: { de: "Raketenstart", en: "Liftoff" },
  description: {
    de: "Eine Rakete startet: die Zünder zischen und knallen, das Triebwerk schwillt zu einem tiefen Donnern an, prasselt und knattert, die Rakete hebt ab, steigt immer schneller und das Donnern wird dumpfer und leiser, bis es in der Höhe verklingt. Von einer kleinen Höhenforschungsrakete bis zur schweren Mondrakete, nah an der Startrampe oder weit entfernt.",
    en: "A rocket lifts off: the igniters hiss and pop, the engine swells into a deep roar that crackles and rips, the rocket clears the pad, climbs faster and faster and the roar grows duller and quieter until it fades away high up. From a small sounding rocket to a heavy moon rocket, close to the pad or far away.",
  },
  params: {
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß die Rakete ist: 0 eine kleine Höhenforschungsrakete (hell, zischend, schnell weg), 0,6 eine mittlere Trägerrakete, 1 eine schwere Mondrakete (tief, dröhnend, hebt langsam ab).", en: "How large the rocket is: 0 a small sounding rocket (bright, hissing, gone quickly), 0.6 a medium launcher, 1 a heavy moon rocket (deep, booming, slow to lift off)." } },
    distance: { type: "number", min: 300, max: 6000, step: 50, default: 1500, unit: "m", label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit man von der Startrampe entfernt steht: 300 m sehr nah (laut, scharf, prasselnd), 1500 m an der Absperrung, 6000 m auf der Zuschauertribüne (dumpf und weich).", en: "How far you stand from the launch pad: 300 m very close (loud, sharp, crackling), 1500 m at the fence, 6000 m in the spectator stands (dull and soft)." } },
    crackle: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Knattern", en: "Crackle" },
      describe: { de: "Wie stark das Triebwerk prasselt und knattert: 0 ein glattes Rauschen, 0,5 üblich, 1 ein reißendes Knattern wie bei großen Feststoffraketen. In der Ferne hört man es weniger.", en: "How strongly the engine crackles and rips: 0 a smooth roar, 0.5 usual, 1 a tearing crackle like large solid rockets. It fades more with distance." } },
    ignition: { type: "boolean", default: true, label: { de: "Zündung", en: "Ignition" },
      describe: { de: "Ob man vor dem Donnern die Zünder hört: ein kurzes Zischen mit ein paar Knallen. Ohne sie beginnt der Klang gleich mit dem Anschwellen.", en: "Whether the igniters are heard before the roar: a short hiss with a few pops. Without them the sound starts straight with the swell." } },
    length: { type: "number", min: 5, max: 10, step: 0.5, default: 8, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange man den Start hört: 5 s kurz, 8 s üblich, 10 s ein langes Verklingen in der Höhe.", en: "How long the launch is heard: 5 s short, 8 s usual, 10 s a long fade high up." } },
  },
  presets: {
    "sounding-rocket": { label: { de: "Höhenforschungsrakete", en: "Sounding rocket" }, values: { size: 0.1, distance: 400, crackle: 0.7, length: 5 } },
    "launch-pad": { label: { de: "An der Rampe", en: "At the pad" }, values: { size: 0.6, distance: 500, crackle: 0.6 } },
    "moon-rocket": { label: { de: "Mondrakete", en: "Moon rocket" }, values: { size: 1, distance: 3000, crackle: 0.9, length: 10 } },
    spectators: { label: { de: "Zuschauertribüne", en: "Spectator stands" }, values: { size: 0.7, distance: 6000, crackle: 0.3, ignition: false } },
  },
  loop: false, maxSeconds: 10,
  build(p, seed) {
    const r = rng(seed), s = buffer(p.length), L = p.length, D = p.distance, gross = p.size;
    // Ignition, then the swell; the rocket lifts off later the heavier it is, and by the end it is four times as high as it is far away
    const zuend = p.ignition ? 0.6 : 0, anschwellen = 0.5 + 0.8 * gross, abheben = zuend + 0.8 + 1.4 * gross, steigen = Math.max(0.5, L - abheben);
    const rauschen = new Biquad("lowpass", 1500, 0.7), dunkel = new LowPass(), tief = new LowPass(), hp = new Biquad("highpass", 25, 0.7);
    const zisch = new Biquad("highpass", 2500, 0.7), knall = new LowPass(), kn = new Biquad("highpass", 700, 0.7), kantig = new LowPass();
    const wogen = smooth(r, L, 0.25), flackern = smooth(r, L, 0.06);
    // A few pops of the igniters
    const pops = p.ignition ? Array.from({ length: 4 }, () => 0.05 + 0.5 * r()) : [];
    let knack = 0, knackPegel = 0;
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE, u = Math.max(0, t - abheben) / steigen, h = 4 * D * u * u, d = Math.hypot(D, h);
      // Farther is quieter and duller: the air takes the highs away
      const nah = (D / d) * Math.min(1, 1500 / D) ** 0.5, luft = Math.min(1, 700 / D) ** 0.6 * (D / d) ** 1.2;
      const an = t < zuend ? 0 : Math.sin((Math.PI / 2) * Math.min(1, (t - zuend) / anschwellen)) ** 2;
      const raus = Math.sin((Math.PI / 2) * Math.min(1, (L - t) / (0.3 * L))) ** 2;
      const grenze = (2800 - 2200 * gross) * luft + 150;
      rauschen.set(grenze, 0.7);
      const roar = dunkel.run(rauschen.run(white(r)), grenze) * 1.4 * (0.8 + 0.4 * wogen(t));
      const donner = tief.run(white(r), 45 + 70 * (1 - gross)) * (2 + 2.5 * gross) * (0.7 + 0.6 * flackern(t));
      // Crackle: short bursts of noise at random moments, sharpest close to the pad
      if (r() < (25 + 70 * p.crackle) / RATE) { knack = 1; knackPegel = (0.4 + 0.6 * r()) * p.crackle; }
      knack *= 0.996;
      const crack = kantig.run(kn.run(white(r) * knack * knackPegel), 800 + 3500 * luft) * 3 * luft;
      let y = (roar + donner + crack) * an * nah * raus;
      // The igniters: a hiss and a few pops before the roar
      if (t < zuend + 0.3) {
        let pop = 0;
        for (const at of pops) if (t >= at) pop += envelope(t - at, 0.001, 0.02);
        y += zisch.run(white(r)) * 0.25 * envelope(t, 0.02, 0.4) * Math.min(1, 1000 / D) + knall.run(white(r), 400) * pop * 2.5 * Math.min(1, 1000 / D);
      }
      s[i] = hp.run(y);
    }
    return s;
  },
});
