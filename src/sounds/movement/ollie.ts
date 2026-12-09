import { Biquad, buffer, envelope, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 1.45;
// Per ground: centre of the wheel roar (Hz), its roughness, metres between slab joints (0: none), body of the deck hits (Hz)
const BODEN = {
  concrete: { roll: 520, rau: 0.25, fuge: 1.6, bauch: 130 },
  asphalt: { roll: 1100, rau: 0.7, fuge: 0, bauch: 120 },
  wood: { roll: 320, rau: 0.15, fuge: 1.22, bauch: 95 },
} as const;

export const ollie = defineSound({
  id: "ollie", category: "movement",
  title: { de: "Skateboard-Sprung", en: "Skateboard ollie" },
  description: {
    de: "Ein Skateboard rollt heran, das Ende schlägt auf den Boden, das Brett springt, landet mit beiden Achsen und rollt weiter; auf Wunsch mit Kickflip oder einem Grind auf einer Eisenstange. Für Skateparks, Straßenszenen und Sportspiele.",
    en: "A skateboard rolls in, the tail snaps on the ground, the board jumps, lands on both trucks and rolls on; if wanted with a kickflip or a grind along a metal rail. For skate parks, street scenes and sports games.",
  },
  params: {
    trick: { type: "choice", options: ["ollie", "kickflip", "grind"], default: "ollie", label: { de: "Trick", en: "Trick" },
      labels: { ollie: { de: "Ollie", en: "Ollie" }, kickflip: { de: "Kickflip", en: "Kickflip" }, grind: { de: "Grind", en: "Grind" } },
      describe: { de: "Was in der Luft passiert: beim Ollie nur ein leises Sausen, beim Kickflip streift der Schuh über das Griptape und das Brett dreht sich, beim Grind schleifen die Achsen kreischend über eine Eisenstange.", en: "What happens in the air: an ollie only swishes softly, on a kickflip the shoe scrapes the grip tape and the board spins, on a grind the trucks screech along a metal rail." } },
    ground: { type: "choice", options: ["concrete", "asphalt", "wood"], default: "concrete", label: { de: "Boden", en: "Ground" },
      labels: { concrete: { de: "Beton", en: "Concrete" }, asphalt: { de: "Asphalt", en: "Asphalt" }, wood: { de: "Holzrampe", en: "Wooden ramp" } },
      describe: { de: "Worauf das Brett rollt: Beton glatt mit einem Klacken an jeder Plattenfuge, Asphalt rau und rauschend ohne Fugen, eine Holzrampe hohl und dumpf mit einem tiefen Wumm bei der Landung.", en: "What the board rolls on: smooth concrete with a clack at every slab joint, rough hissing asphalt without joints, a hollow wooden ramp with a deep boom on landing." } },
    speed: { type: "number", min: 2, max: 6, step: 0.1, default: 3.5, unit: "m/s", label: { de: "Tempo", en: "Speed" },
      describe: { de: "Wie schnell das Brett rollt: 2 m/s gemütlich, 3,5 m/s üblich, 6 m/s schnell bergab; schneller rollt es lauter und heller und klackt öfter an den Fugen.", en: "How fast the board rolls: 2 m/s cruising, 3.5 m/s usual, 6 m/s fast downhill; faster rolls louder and brighter and clacks more often at the joints." } },
    air: { type: "number", min: 0.15, max: 0.6, step: 0.01, default: 0.35, unit: "s", label: { de: "Flugzeit", en: "Air time" },
      describe: { de: "Wie lange das Brett vom Abspringen bis zur Landung in der Luft ist: 0,2 s ein kleiner Hüpfer über eine Bordsteinkante, 0,35 s ein üblicher Ollie, 0,6 s ein hoher Sprung von einer Rampe.", en: "How long the board is in the air from the pop to the landing: 0.2 s a small hop over a kerb, 0.35 s a usual ollie, 0.6 s a high jump off a ramp." } },
    wheels: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Rollenhärte", en: "Wheel hardness" },
      describe: { de: "Wie hart die Rollen sind: 0 weiche Cruiser-Rollen, die leise und dumpf rollen; 0,6 übliche Park-Rollen; 1 sehr harte Rollen, die laut und hell rauschen und jede Fuge hart klacken lassen.", en: "How hard the wheels are: 0 soft cruiser wheels that roll quietly and dull; 0.6 usual park wheels; 1 very hard wheels that roar loud and bright and clack hard at every joint." } },
    landing: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Landung", en: "Landing" },
      describe: { de: "Wie hart das Brett landet: 0 weich auf beiden Achsen zugleich, ein kurzes Klacken; 1 hart und zweimal, erst hinten, dann vorne, mit einem lauten Schlag des Bretts.", en: "How hard the board lands: 0 softly on both trucks at once, a short clack; 1 hard and twice, back then front, with a loud slap of the deck." } },
  },
  presets: {
    "street-ollie": { label: { de: "Ollie auf der Straße", en: "Street ollie" }, values: { ground: "asphalt", air: 0.3 } },
    "park-kickflip": { label: { de: "Kickflip im Skatepark", en: "Park kickflip" }, values: { trick: "kickflip", speed: 4, air: 0.42 } },
    "rail-grind": { label: { de: "Grind auf der Stange", en: "Rail grind" }, values: { trick: "grind", speed: 4.5, air: 0.25, landing: 0.8 } },
    "mini-ramp": { label: { de: "Holzrampe", en: "Mini ramp" }, values: { ground: "wood", air: 0.5, wheels: 0.8 } },
    cruiser: { label: { de: "Cruiser", en: "Cruiser" }, values: { speed: 2.5, air: 0.2, wheels: 0.1, landing: 0.2 } },
  },
  loop: false, maxSeconds: 1.5,
  build(p, seed) {
    const r = rng(seed), b = BODEN[p.ground], v = p.speed / 6, hart = p.wheels;
    const grind = p.trick === "grind" ? Math.min(0.4, 0.15 + 0.05 * p.speed) : 0;
    // Roll in, pop, air (a grind sits in the middle of it), land, roll out; the roll-in shrinks first so all fits in MAX
    const aus = 0.32, an = Math.max(0.12, Math.min(0.3, MAX - p.air - grind - aus - 0.02));
    const pop = an, land = pop + p.air + grind, ende = land + aus;
    const s = buffer(ende + 0.02);
    // Fade the roar in and out so the clip begins and ends on its own
    const rollen = (t: number) => t < pop ? Math.min(1, t / 0.06) : t < land ? 0 : Math.max(0, 1 - (t - land) / aus) ** 1.5;
    const zittern = smooth(r, ende + 0.1, 0.02 + 0.04 * (1 - b.rau));
    const roar = new Biquad("bandpass", 1, 0.9), dumpf = new LowPass(), grit = new Biquad("bandpass", 3200, 0.9);
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE, g = rollen(t);
      if (g <= 0) continue;
      // 1. The wheel roar: band-passed noise, higher and louder with speed and hard wheels, rough on asphalt
      roar.set(b.roll * (0.7 + 0.6 * v) * (0.75 + 0.5 * hart), 0.9);
      const w = white(r), rau = 1 - b.rau + b.rau * 1.6 * zittern(t);
      let x = roar.run(w) * (0.35 + 0.65 * hart) + dumpf.run(w, 220) * 1.4;
      if (p.ground === "asphalt") x += grit.run(w) * 0.3 * (0.3 + hart);
      s[i] += x * rau * g * (0.25 + 0.35 * v) * (0.5 + 0.7 * hart);
    }
    // A clack: a short bright crack with a low body under it
    const klack = (at: number, level: number, hz: number, bauch: number, decay: number) => {
      const bp = new Biquad("bandpass", hz, 2.5), o = new Osc("sine");
      for (let i = 0; i < 0.18 * RATE; i++) {
        const t = i / RATE, n = Math.round(at * RATE) + i;
        if (n < 0 || n >= s.length) continue;
        s[n] += (bp.run(white(r)) * 4 * envelope(t, 0.0002, decay) + o.next(bauch * (1 + 0.8 * Math.exp(-t / 0.008))) * envelope(t, 0.001, 0.022)) * level;
      }
    };
    // 2. Slab joints: front and back wheels each clack over every joint the board crosses while rolling
    if (b.fuge > 0) {
      const achse = 0.36 / p.speed;
      for (let x = b.fuge * (0.3 + 0.5 * r()); x / p.speed < ende; x += b.fuge) {
        for (const at of [x / p.speed, x / p.speed + achse]) {
          const g = rollen(at);
          if (g > 0.05) klack(at, 0.18 * g * (0.3 + hart), 2200 + 1200 * hart, 220, 0.004);
        }
      }
    }
    // 3. The pop: the tail cracks on the ground, the deck knocks
    klack(pop, 1.1, 1800, b.bauch * 1.6, 0.009);
    // 4. In the air: a soft swish, the kickflip's shoe on the grip tape, or the grind's screech along the rail
    const luft = new Biquad("bandpass", 900, 1.2), tape = new Biquad("bandpass", 4200, 1.5), dreh = new Biquad("bandpass", 900, 1.2), schiene = new Biquad("bandpass", 2600, 4);
    const ring = new Osc("sine"), ring2 = new Osc("sine");
    for (let i = Math.round(pop * RATE); i < land * RATE && i < s.length; i++) {
      const t = i / RATE - pop, x = white(r);
      // Up onto the rail halfway through the air time, then the trucks grind, then down
      const auf = p.air / 2, u = t < auf ? t / p.air : (t - grind) / p.air;
      if (p.trick !== "grind" || t < auf || t > auf + grind) s[i] += luft.run(x) * Math.sin(Math.PI * u) ** 2 * 0.06 * (0.5 + v);
      if (p.trick === "kickflip") {
        // The shoe scrapes off the nose, then the board spins once, swishing twice
        s[i] += tape.run(x) * envelope(t - 0.01, 0.006, 0.03) * 0.9;
        dreh.set(700 + 900 * Math.abs(Math.sin(2 * Math.PI * u)), 1.2);
        s[i] += dreh.run(x) * Math.abs(Math.sin(2 * Math.PI * u)) * 0.25;
      } else if (p.trick === "grind" && t >= auf && t <= auf + grind) {
        const w = t - auf, g = Math.min(1, w / 0.015) * Math.min(1, (grind - w) / 0.03) * (0.85 + 0.3 * zittern(t));
        s[i] += (schiene.run(x) * 1.2 + ring.next(1150) * 0.12 + ring2.next(2870) * 0.06) * g;
      }
    }
    if (p.trick === "grind") klack(pop + p.air / 2, 0.9, 3000, 300, 0.006);
    // 5. The landing: both trucks hit; harder landings split into back then front and slap the deck
    const spalt = 0.004 + 0.03 * p.landing;
    klack(land, 0.6 + 0.6 * p.landing, 1600, b.bauch, 0.008 + 0.004 * p.landing);
    klack(land + spalt, 0.4 + 0.9 * p.landing, 1400, b.bauch * 0.85, 0.01);
    if (p.ground === "wood") {
      // The hollow ramp booms under the landing
      const o = new Osc("sine");
      for (let i = 0; i < 0.25 * RATE; i++) {
        const n = Math.round(land * RATE) + i;
        if (n < s.length) s[n] += o.next(62) * envelope(i / RATE, 0.003, 0.07) * (0.4 + 0.5 * p.landing);
      }
    }
    // Ends on its own decay: a raised-cosine fade over the last 20 ms
    const e = Math.round(0.02 * RATE);
    for (let i = 0; i < e; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / e);
    return s;
  },
});
