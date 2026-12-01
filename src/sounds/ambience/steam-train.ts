import { Biquad, buffer, envelope, LOOP_TAIL, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const RAIL = 18; // rail length in metres between two joints
const BOGIE = 2.5; // axle spacing of a bogie in metres
// Four exhaust beats per wheel turn (two double-acting cylinders), never quite even
const BEAT = [1, 0.78, 0.92, 0.7];

export const steamTrain = defineSound({
  id: "steam-train", category: "ambience",
  title: { de: "Dampfzug", en: "Steam train" },
  description: {
    de: "Ein fahrender Dampfzug als nahtlose Schleife: vier Dampfstöße je Radumdrehung aus dem Schornstein, langsam einzelnes Schnaufen, schnell ein dichtes Stampfen; darunter das Rattern der Räder über die Schienenstöße und das tiefe Rollen des Zuges – für Bahnhöfe, Reisen, Westernstädte und Bergwerke.",
    en: "A moving steam train as a seamless loop: four exhaust beats per wheel turn from the chimney, single chuffs when slow, a dense chugging when fast; under it the wheels clattering over the rail joints and the low rumble of the train – for stations, journeys, western towns and mines.",
  },
  params: {
    speed: { type: "number", min: 1.5, max: 17, step: 0.5, default: 7, unit: "m/s", label: { de: "Geschwindigkeit", en: "Speed" },
      describe: { de: "Fahrt des Zuges: 1,5 m/s (gut 5 km/h) beim Anfahren mit einzelnen Stößen, 7 m/s (25 km/h) auf einer Nebenbahn, 17 m/s (gut 60 km/h) zügig auf der Strecke.", en: "Speed of the train: 1.5 m/s (about 5 km/h) pulling away with single chuffs, 7 m/s (25 km/h) on a branch line, 17 m/s (about 60 km/h) briskly on the main line." } },
    wheel: { type: "number", min: 1, max: 2, step: 0.05, default: 1.4, unit: "m", label: { de: "Treibraddurchmesser", en: "Driving wheel" },
      describe: { de: "Durchmesser der Treibräder: 1 m bei Güter- und Rangierloks (viele Stöße), 1,4 m bei Personenzügen, 2 m bei Schnellzugloks (weniger Stöße bei gleicher Fahrt).", en: "Diameter of the driving wheels: 1 m on freight and shunting engines (many beats), 1.4 m on passenger engines, 2 m on express engines (fewer beats at the same speed)." } },
    effort: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Zugkraft", en: "Effort" },
      describe: { de: "Wie hart die Lok arbeitet: 0 rollt sie ohne Dampf (nur Räder), 0,6 normale Fahrt, 1 schwerer Zug bergauf mit lauten, langen Stößen.", en: "How hard the engine works: 0 it coasts without steam (wheels only), 0.6 normal running, 1 a heavy train uphill with loud, long beats." } },
    track: { type: "choice", options: ["jointed", "welded"], default: "jointed", label: { de: "Gleis", en: "Track" },
      labels: { jointed: { de: "mit Schienenstößen", en: "jointed" }, welded: { de: "verschweißt", en: "welded" } },
      describe: { de: "Alte Gleise mit Stößen alle 18 m geben das Tak-tak der Drehgestelle; verschweißte Gleise rollen gleichmäßig mit einem leisen Singen.", en: "Old track with a joint every 18 m gives the clickety-clack of the bogies; welded track rolls evenly with a faint singing." } },
    seconds: { type: "number", min: 4, max: 10, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist kurz, 8 bis 10 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is short, 8 to 10 s repeat less noticeably." } },
  },
  presets: {
    "branch-line": { label: { de: "Nebenbahn", en: "Branch line" }, values: { speed: 7 } },
    "pulling-away": { label: { de: "Anfahren", en: "Pulling away" }, values: { speed: 2, wheel: 1.2, effort: 1 } },
    express: { label: { de: "Schnellzug", en: "Express" }, values: { speed: 16, wheel: 2, effort: 0.5, track: "welded" } },
  },
  loop: true, maxSeconds: 10,
  build(p, seed) {
    const r = rng(seed), j = rng(seed + 1);
    const s = buffer(p.seconds + LOOP_TAIL), n = s.length;
    const v = p.speed, takt = (v / (Math.PI * p.wheel)) * 4; // exhaust beats per second
    // A beat fills more of its gap the harder the engine works, but never runs into the next one
    const lang = Math.min(0.5 / takt, 0.12) * (0.4 + 0.6 * p.effort);
    const stoss = new Biquad("bandpass", 650, 0.9), zisch = new Biquad("bandpass", 2400, 1.2);
    const rollen = new LowPass(), singen = new Biquad("bandpass", 1150, 8);
    // Small differences between the beats, drawn once per cylinder from their own stream
    const ungleich = BEAT.map((b) => b * (0.9 + 0.2 * j()));
    let phase = 0, k = 0, seit = 1e9;
    for (let i = 0; i < n; i++) {
      phase += takt / RATE;
      if (phase >= 1) { phase -= 1; k = (k + 1) % 4; seit = 0; }
      const tt = seit / RATE;
      seit++;
      // The exhaust beat: a puff of low steam noise with a hiss on top
      const e = envelope(tt, 0.004, lang) * ungleich[k] * p.effort, x = white(r);
      s[i] += stoss.run(x) * e * 1.6 + zisch.run(x) * e * 0.25;
      // The train rolling: low rumble, louder the faster it goes
      s[i] += rollen.run(white(r), 110) * (0.25 + 0.35 * p.speed / 17);
      if (p.track === "welded") s[i] += singen.run(white(r)) * 0.05 * p.speed / 17;
    }
    // Rail joints: each bogie crosses a joint with two clacks one axle spacing apart
    if (p.track === "jointed") {
      const klack = new Biquad("bandpass", 1700, 3), dumpf = new LowPass();
      const abstand = RAIL / v, achse = BOGIE / v;
      for (let t = 0.05; t < p.seconds + LOOP_TAIL; t += abstand) {
        for (const d of [0, achse]) {
          const at = Math.round((t + d) * RATE);
          for (let i = 0; i < 0.06 * RATE && at + i < n; i++) {
            const e = envelope(i / RATE, 0.0005, 0.012), x = white(r);
            s[at + i] += (klack.run(x) * 0.9 + dumpf.run(x, 160) * 2.2) * e;
          }
        }
      }
    }
    return s;
  },
});
