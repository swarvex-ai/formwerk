import { Biquad, buffer, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Speed of sound in m/s: the pitch drops as the vehicle passes (Doppler)
const SCHALL = 343;

export const engineRev = defineSound({
  id: "engine-rev", category: "ambience",
  title: { de: "Motor aufheulen", en: "Engine rev" },
  description: {
    de: "Ein Rennmotor an der Strecke: er heult im Stand zweimal auf, rast mit fallendem Ton vorbei oder fährt los und schaltet durch die Gänge, bis er in der Ferne verklingt. Vom knatternden Kart mit einem Zylinder bis zum kreischenden Rennwagen mit acht.",
    en: "A racing engine at the track: it revs twice standing still, races past with a falling pitch, or pulls away and shifts up through the gears until it fades in the distance. From a rattling one-cylinder kart to a screaming eight-cylinder race car.",
  },
  params: {
    action: { type: "choice", options: ["rev", "pass-by", "launch"], default: "pass-by", label: { de: "Ablauf", en: "Action" },
      labels: { rev: { de: "Aufheulen", en: "Rev" }, "pass-by": { de: "Vorbeifahrt", en: "Pass-by" }, launch: { de: "Losfahren", en: "Launch" } },
      describe: { de: "Was man hört: Aufheulen (steht im Leerlauf, dreht zweimal hoch), Vorbeifahrt (kommt näher, rast vorbei, der Ton fällt), Losfahren (dreht hoch, fährt los, schaltet dreimal und entfernt sich).", en: "What you hear: rev (idles, revs up twice), pass-by (comes closer, races past, the pitch drops), launch (revs, pulls away, shifts up three times and drives off)." } },
    cylinders: { type: "integer", min: 1, max: 8, default: 1, label: { de: "Zylinder", en: "Cylinders" },
      describe: { de: "1 ein Kart oder Motorroller (knatternd), 2 ein Motorrad, 4 ein Tourenwagen, 8 ein Rennwagen (ein hohes Kreischen).", en: "1 a kart or scooter (rattling), 2 a motorbike, 4 a touring car, 8 a race car (a high scream)." } },
    twoStroke: { type: "boolean", default: true, label: { de: "Zweitakter", en: "Two-stroke" },
      describe: { de: "Ob er ein Zweitakter ist: an (ein Kart oder Motorroller, jeder Zylinder zündet bei jeder Umdrehung, ein helles Sägen), aus (ein Viertakter wie im Auto, halb so viele Zündungen, ein satteres Brummen).", en: "Whether it is a two-stroke: on (a kart or scooter, every cylinder fires on every turn, a bright buzz), off (a four-stroke like a car, half as many firings, a fuller growl)." } },
    maxRpm: { type: "number", min: 4000, max: 15000, step: 100, default: 11000, label: { de: "Höchstdrehzahl (U/min)", en: "Top revs (rpm)" },
      describe: { de: "Wie hoch er dreht: 6000 U/min ein Straßenauto, 11000 ein Kart, 15000 ein Formelwagen. Im Leerlauf dreht er ein Viertel davon.", en: "How high it revs: 6000 rpm a road car, 11000 a kart, 15000 a formula car. Idling it turns a quarter of that." } },
    size: { type: "number", min: 0, max: 1, step: 0.05, default: 0.2, label: { de: "Größe", en: "Size" },
      describe: { de: "Wie groß Motor und Auspuff klingen: 0,1 klein und blechern (ein Kart), 0,5 ein Rennwagen, 1 ein schwerer Motor mit tiefem Dröhnen.", en: "How big engine and exhaust sound: 0.1 small and tinny (a kart), 0.5 a race car, 1 a heavy engine with a deep boom." } },
    speed: { type: "number", min: 10, max: 90, step: 1, default: 22, unit: "m/s", label: { de: "Geschwindigkeit", en: "Speed" },
      describe: { de: "Wie schnell er fährt: 15 m/s ein Leihkart, 22 m/s ein Rennkart, 80 m/s ein Rennwagen auf der Geraden (der Ton fällt stärker ab). Beim Aufheulen ohne Wirkung.", en: "How fast it drives: 15 m/s a rental kart, 22 m/s a racing kart, 80 m/s a race car on the straight (the pitch drops further). No effect on rev." } },
    distance: { type: "number", min: 2, max: 40, step: 1, default: 6, unit: "m", label: { de: "Abstand", en: "Distance" },
      describe: { de: "Wie nah man steht: 2 m direkt daneben (laut und scharf), 6 m an der Bande, 40 m auf der Tribüne (dumpfer und weicher).", en: "How close you stand: 2 m right beside it (loud and sharp), 6 m at the barrier, 40 m in the grandstand (duller and softer)." } },
    length: { type: "number", min: 4, max: 10, step: 0.5, default: 6, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange man es hört: 4 s kurz, 6 s üblich, 10 s ein langes Kommen und Gehen.", en: "How long you hear it: 4 s short, 6 s usual, 10 s a long approach and fade." } },
  },
  presets: {
    "kart-pass": { label: { de: "Kart fährt vorbei", en: "Kart passing" }, values: { action: "pass-by", cylinders: 1, maxRpm: 12000, size: 0.15, speed: 20, distance: 4 } },
    "race-car": { label: { de: "Rennwagen", en: "Race car" }, values: { action: "pass-by", cylinders: 8, twoStroke: false, maxRpm: 15000, size: 0.5, speed: 75, distance: 12, length: 5 } },
    "pit-rev": { label: { de: "Aufheulen in der Box", en: "Revving in the pit" }, values: { action: "rev", cylinders: 4, twoStroke: false, maxRpm: 9000, size: 0.45, distance: 3 } },
    "start-line": { label: { de: "Am Start", en: "At the start" }, values: { action: "launch", cylinders: 1, maxRpm: 12000, size: 0.15, distance: 5, length: 8 } },
  },
  loop: false, maxSeconds: 10,
  build(p, seed) {
    const r = rng(seed), s = buffer(p.length), L = p.length, D = p.distance, v = p.speed, top = p.maxRpm;
    const koerper = 1100 - 750 * p.size, b1 = new Biquad("bandpass", koerper, 2.5), b2 = new Biquad("bandpass", koerper * 2.3, 3);
    const ansaug = new Biquad("bandpass", 2400, 1.5), klang = new LowPass(), fahrt = new LowPass(), hp = new Biquad("highpass", 30, 0.7);
    const grund = new Osc("sine", r()), halb = new Osc("sine", r()), wackeln = smooth(r, L, 0.15);
    // Shifts on launch: each gear lasts longer than the last
    const los = 1.2, gaenge = [0, 0.9, 2.1, 3.7].map((g) => los + g * Math.min(1, L / 8));
    let phase = 0.5, puls = 0;
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE;
      // Revs (share of the top) and throttle (0 off, 1 full) at this moment; x is the distance along the road
      let rpm: number, gas: number, x: number, fahrend = 0;
      if (p.action === "rev") {
        // Two blips of the throttle: up in a quarter second, held briefly, then the revs fall back to idle
        let b = 0; gas = 0.15;
        for (const [at, hoch] of [[0.25 * L - 0.6, 0.6], [0.25 * L + 0.9, 1]]) {
          const u = t - at;
          if (u < 0) continue;
          b = Math.max(b, u < 0.25 ? hoch * Math.sin((Math.PI / 2) * u / 0.25) : u < 0.4 ? hoch : hoch * Math.exp(-(u - 0.4) / 0.25));
          if (u < 0.4) gas = 1;
        }
        rpm = 0.25 + 0.75 * b; gas = Math.max(gas, 0.15 + 0.5 * b); x = 0;
      } else if (p.action === "pass-by") {
        rpm = 0.82 + 0.05 * wackeln(t); gas = 0.9; fahrend = v; x = v * (t - 0.45 * L);
      } else {
        if (t < los) {
          const u = Math.max(0, t - (los - 0.7)) / 0.7;
          rpm = 0.25 + 0.4 * Math.sin(Math.PI / 2 * u) ** 2; gas = 0.2 + 0.8 * u; x = 0;
        } else {
          let g = 0; while (g < 3 && t >= gaenge[g + 1]) g++;
          const u = Math.min(1, (t - gaenge[g]) / (gaenge[g + 1] !== undefined ? gaenge[g + 1] - gaenge[g] : 2.5));
          // A short lift at every shift, then the revs climb again from lower down
          const schalt = g > 0 && t - gaenge[g] < 0.08;
          rpm = (g === 0 ? 0.5 : 0.62) + (0.95 - (g === 0 ? 0.5 : 0.62)) * u; gas = schalt ? 0.1 : 1;
          // It reaches its speed after four seconds and keeps it
          const tt = t - los; fahrend = Math.min(v, (v / 4) * tt); x = tt < 4 ? (v / 8) * tt * tt : 2 * v + v * (tt - 4);
        }
      }
      const d = Math.hypot(D, x), nah = D / d, luft = Math.min(1, 6 / d) ** 0.5;
      // Coming closer sounds higher, going away lower
      const doppler = SCHALL / (SCHALL + fahrend * x / d);
      // A two-stroke engine fires every cylinder once per turn, a four-stroke once per two turns
      const zuenden = (rpm * top / 60) * p.cylinders / (p.twoStroke ? 1 : 2) * doppler;
      phase += zuenden / RATE;
      if (phase >= 1) { phase -= 1; puls = (0.4 + 0.6 * gas) * (0.85 + 0.3 * r()); }
      const reiz = puls * (1 + white(r) * 0.4);
      puls *= Math.exp(-zuenden * 5 / RATE);
      let y = b1.run(reiz) * 1.2 + b2.run(reiz) * 0.6 + grund.next(zuenden) * puls * 0.6 + halb.next(zuenden / 2) * puls * 0.15;
      y += ansaug.run(white(r)) * 0.08 * gas * rpm;
      y = klang.run(y, (900 + 5500 * gas * rpm * (1 - 0.5 * p.size)) * luft + 200);
      // Tyres and wind on the road
      y += fahrt.run(white(r), 400) * 0.25 * Math.min(1, fahrend / 40);
      const rein = Math.min(1, t / 0.05), raus = Math.min(1, (L - t) / (p.action === "rev" ? 0.3 : 0.25 * L));
      const lauter = 0.6 + 0.4 * gas;
      s[i] = hp.run(y) * nah * lauter * Math.sin((Math.PI / 2) * rein) ** 2 * Math.sin((Math.PI / 2) * raus) ** 2;
    }
    return s;
  },
});
