import { Biquad, buffer, envelope, LOOP_TAIL, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const JOINT = 0.8; // rail joints are this many metres apart along the ring
const BOGIE = 0.35; // the two wheels of a bogie, metres apart: each joint clacks twice
const BOGIES = [{ at: 0, near: 1 }, { at: 0.27, near: 0.55 }, { at: 0.61, near: 0.35 }]; // three bogies round the ring: offset in joints, nearness

export const domeTurn = defineSound({
  id: "dome-turn", category: "ambience",
  title: { de: "Sternwartenkuppel dreht sich", en: "Observatory dome turning" },
  description: {
    de: "Die Kuppel einer Sternwarte dreht sich als nahtlose Schleife: Die Räder rollen dumpf grollend auf dem Laufring, an jedem Schienenstoß klackt es zweimal kurz hintereinander, dazu das Singen des Zahnkranzes und entweder das Brummen eines Elektromotors oder das Anschwellen und Nachlassen einer Handkurbel. Ab und zu knarzt die Kuppelschale. Für Sternwarten, Labore, Festungstürme und Drehbühnen.",
    en: "An observatory dome turning, as a seamless loop: the wheels rumble on the ring rail, every rail joint clacks twice in quick succession, with the whine of the ring gear and either the hum of an electric motor or the swell and ease of a hand crank. Now and then the dome shell creaks. For observatories, laboratories, fortress turrets and turntables.",
  },
  params: {
    drive: { type: "choice", options: ["motor", "crank"], default: "motor", label: { de: "Antrieb", en: "Drive" },
      labels: { motor: { de: "Elektromotor", en: "Electric motor" }, crank: { de: "Handkurbel", en: "Hand crank" } },
      describe: { de: "Elektromotor: gleichmäßiges Brummen bei 100 Hz und ein ruhiges Singen des Getriebes. Handkurbel: kein Brummen, das Tempo schwillt mit jeder Kurbelumdrehung (etwa einmal pro Sekunde) an und ab.", en: "Electric motor: a steady 100 Hz hum and a calm whine of the gears. Hand crank: no hum, the pace swells and eases with each turn of the crank (about once a second)." } },
    speed: { type: "number", min: 0.1, max: 0.6, step: 0.05, default: 0.3, unit: "m/s", label: { de: "Geschwindigkeit", en: "Speed" },
      describe: { de: "Wie schnell der Kuppelrand auf dem Laufring wandert: 0,1 m/s langsam mit einzelnen Stößen, 0,3 m/s üblich, 0,6 m/s ein schneller Motor.", en: "How fast the dome's rim travels on the ring rail: 0.1 m/s slow with single joints, 0.3 m/s usual, 0.6 m/s a fast motor." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Größe", en: "Size" },
      describe: { de: "Größe der Kuppel: 0 eine kleine Sternwarte von 3 m (helleres Rollen um 260 Hz), 0,5 etwa 8 m, 1 eine große Kuppel von 20 m (tiefes Grollen um 90 Hz, schwere Stöße).", en: "Size of the dome: 0 a small 3 m observatory (brighter rolling around 260 Hz), 0.5 about 8 m, 1 a large 20 m dome (deep rumble around 90 Hz, heavy joints)." } },
    creak: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Knarzen", en: "Creak" },
      describe: { de: "Wie oft und wie laut die Kuppelschale knarzt: 0 nie, 0,4 ab und zu, 1 eine alte Holzkuppel, die ständig ächzt.", en: "How often and how loud the dome shell creaks: 0 never, 0.4 now and then, 1 an old wooden dome that groans all the time." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist kurz, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is short, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    observatory: { label: { de: "Sternwarte", en: "Observatory" }, values: { drive: "motor" } },
    "hand-cranked": { label: { de: "Mit der Kurbel", en: "Hand-cranked" }, values: { drive: "crank", size: 0.2, speed: 0.15, creak: 0.7 } },
    "great-dome": { label: { de: "Große Kuppel", en: "Great dome" }, values: { size: 1, speed: 0.45, creak: 0.2 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), size = p.size, crank = p.drive === "crank";
    const s = buffer(p.seconds + LOOP_TAIL), n = s.length;
    // Pace: a crank swells once per turn, a motor holds steady with a slight drift
    const drift = smooth(rng(seed + 1), p.seconds + LOOP_TAIL, 1.5);
    const pace = (t: number) => crank
      ? 0.55 + 0.45 * Math.sin(2 * Math.PI * 0.9 * t) ** 2 + 0.1 * drift(t)
      : 0.95 + 0.1 * drift(t);
    const rollHz = 260 * (90 / 260) ** size;
    const roll = new Biquad("bandpass", rollHz, 0.9), rumble = new LowPass();
    const whine = new Osc("triangle"), whine2 = new Osc("sine"), hum = new Osc("sine"), hum2 = new Osc("sine");
    const gearHz = 420 - 160 * size, clackBp = new Biquad("bandpass", 1400 - 700 * size, 3);
    const body = new Osc("sine");
    let dist = 0;
    const next = BOGIES.map((b) => JOINT * (0.3 + b.at)), clacks: { at: number; g: number }[] = [];
    for (let i = 0; i < n; i++) {
      const t = i / RATE, v = p.speed * pace(t), rel = v / p.speed;
      dist += v / RATE;
      // A joint passes under the leading wheel, then under the trailing wheel of each bogie
      BOGIES.forEach((b, k) => {
        if (dist < next[k]) return;
        clacks.push({ at: i, g: b.near }, { at: i + Math.round((BOGIE / v) * RATE), g: b.near * 0.8 });
        next[k] += JOINT;
      });
      // Wheels rolling on the ring: a bandpassed rumble under a low growl
      s[i] += roll.run(white(r)) * 0.3 * (0.4 + 0.6 * rel) + rumble.run(white(r), 60 + 40 * (1 - size)) * (0.4 + 0.3 * size);
      // The pinion on the ring gear: a whine that follows the pace
      const gw = gearHz * (0.6 + 0.4 * rel);
      s[i] += (whine.next(gw) * 0.05 + whine2.next(gw * 2.01) * 0.025) * (crank ? 0.7 : 1);
      // The motor hums at 100 Hz (mains) with its overtone
      if (!crank) s[i] += hum.next(100) * 0.06 + hum2.next(200) * 0.03;
    }
    // Clacks: a knock of the wheel on the joint with a low body thud, heavier on a large dome
    const tau = 0.02 + 0.03 * size;
    for (const { at, g: near } of clacks) {
      const g = near * (0.7 + 0.3 * r());
      for (let i = 0; i < 0.25 * RATE && at + i < n; i++) {
        const tt = i / RATE;
        s[at + i] += clackBp.run(white(r)) * envelope(tt, 0.0005, 0.008) * 4 * g
          + body.next(rollHz * 0.6) * envelope(tt, 0.001, tau) * 1.2 * g;
      }
    }
    // Creaks of the shell from their own stream: a slow scraping groan with a wavering pitch
    if (p.creak > 0) {
      const c = rng(seed + 2), count = Math.round(p.seconds * (0.1 + 0.4 * p.creak));
      for (let k = 0; k < count; k++) {
        const at = Math.round(c() * p.seconds * RATE), len = 0.3 + 0.5 * c(), f0 = (180 + 220 * c()) * (1.3 - 0.5 * size);
        const bp = new Biquad("bandpass", f0, 12), saw = new Osc("saw"), a = (0.3 + 0.7 * p.creak) * (0.5 + 0.5 * c());
        for (let i = 0; i < len * RATE && at + i < n; i++) {
          const tt = i / RATE, f = f0 * (1 + 0.08 * Math.sin(2 * Math.PI * 7 * tt));
          const e = Math.sin(Math.PI * tt / len) ** 2;
          bp.set(f, 12);
          s[at + i] += bp.run(saw.next(f / 4) + 0.3 * white(c)) * e * a * 0.8;
        }
      }
    }
    return s;
  },
});
