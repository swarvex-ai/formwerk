import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 3.6;
// The cliffs of a cove throw the shot back twice: after this many seconds, and quieter each time
const ECHOS = [[0.42, 0.45], [0.95, 0.25]] as const;

export const cannonShot = defineSound({
  id: "cannon-shot", category: "impact",
  title: { de: "Kanonenschuss", en: "Cannon shot" },
  description: {
    de: "Der Schuss einer alten Vorderlader-Kanone: ein scharfer Knall an der Mündung, ein tiefer Donner, der langsam verrollt, wahlweise die Lafette, die über die Deckplanken zurückrollt und vom Brooktau aufgefangen wird, und das Echo von den Felsen einer Bucht. Nah oder über das Wasser, für Schiffe, Festungen, Salutschüsse und Piratenbuchten.",
    en: "The shot of an old muzzle-loading cannon: a sharp crack at the muzzle, a deep boom that slowly rolls away, optionally the carriage rolling back over the deck planks until the breeching rope catches it, and the echo from the rocks of a cove. Near or across the water, for ships, forts, salutes and pirate coves.",
  },
  params: {
    calibre: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Kaliber", en: "Calibre" },
      describe: { de: "Wie groß die Kanone ist: 0 eine kleine Drehbasse auf der Reling, 0,5 ein 12-Pfünder, 1 ein schwerer 32-Pfünder. Größer klingt tiefer und donnert länger.", en: "How big the gun is: 0 a small swivel gun on the rail, 0.5 a 12-pounder, 1 a heavy 32-pounder. Bigger sounds deeper and booms longer." } },
    distance: { type: "number", min: 0, max: 1, step: 0.05, default: 0, label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit weg: 0 direkt neben der Kanone, 0,5 auf dem Nachbarschiff, 1 weit über das Wasser, nur noch ein dumpfes Wummern ohne Knall.", en: "How far away: 0 right beside the gun, 0.5 on the next ship, 1 far across the water, only a dull thud without the crack." } },
    recoil: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Rückstoß", en: "Recoil" },
      describe: { de: "Wie laut die Lafette zurückrollt: 0 gar nicht (eine Kanone fest in der Festungsmauer), 0,6 die Holzräder poltern über die Planken, 1 laut, mit einem harten Ruck, wenn das Tau sie fängt.", en: "How loud the carriage rolls back: 0 not at all (a gun fixed in a fort wall), 0.6 the wooden trucks rumble over the planks, 1 loud, with a hard jerk when the rope catches it." } },
    echo: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Echo", en: "Echo" },
      describe: { de: "Wie stark Felsen den Schuss zurückwerfen: 0 offenes Meer, 0,3 eine Küste in der Nähe, 1 eine enge Bucht mit Klippen, zwei deutliche Echos.", en: "How strongly rocks throw the shot back: 0 open sea, 0.3 a coast nearby, 1 a narrow cove with cliffs, two clear echoes." } },
  },
  presets: {
    broadside: { label: { de: "Breitseite", en: "Broadside" }, values: { calibre: 0.7, recoil: 0.8, echo: 0.1 } },
    fort: { label: { de: "Festung", en: "Fort" }, values: { calibre: 1, recoil: 0, echo: 0.5 } },
    swivel: { label: { de: "Drehbasse", en: "Swivel gun" }, values: { calibre: 0.1, recoil: 0, echo: 0.2 } },
    "across-the-bay": { label: { de: "Über die Bucht", en: "Across the bay" }, values: { calibre: 0.6, distance: 0.85, recoil: 0, echo: 0.9 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), gross = p.calibre, nah = 1 - p.distance;
    // The boom rolls away the longer the bigger the gun; far away the air has taken the high end
    const donner = 0.15 + 0.3 * gross + 0.1 * p.distance;
    const ruck = 0.32 + 0.12 * gross, roll = p.recoil > 0 ? ruck + 0.25 : 0;
    // The last echo needs its own delay on top of the dry shot
    const dry = buffer(Math.max(4.5 * donner, roll) + 0.05), s = buffer(dry.length / RATE + (p.echo > 0 ? ECHOS[1][0] : 0)), n = dry.length;
    const lp1 = new Biquad("lowpass", 4000), lp2 = new Biquad("lowpass", 4000), boom = new Osc("sine", r()), sub = new Osc("sine", r());
    const verzug = Math.round(p.distance * 0.03 * RATE), hell = 300 + 6000 * nah * (1 - 0.5 * gross);
    for (let i = verzug; i < n; i++) {
      const t = (i - verzug) / RATE;
      // Powder gas: noise whose brightness falls fast from the crack to a low roar
      const grenze = hell * Math.exp(-t / 0.03) + 90 + 260 * (1 - gross) * nah;
      if (i % 16 === 0) { lp1.set(grenze); lp2.set(grenze); }
      const gas = lp2.run(lp1.run(white(r))) * envelope(t, 0.002 + 0.02 * p.distance, donner) * 1.6;
      // The deep thump: a sine that drops from twice its pitch, 45 Hz for a 32-pounder, 95 Hz for a swivel gun
      const hz = 45 + 50 * (1 - gross);
      const tief = (boom.next(hz * (1 + Math.exp(-t / 0.03))) + 0.4 * sub.next(hz * 0.5)) * envelope(t, 0.004, 0.08 + 0.25 * gross) * (0.7 + 0.5 * gross);
      // The crack at the muzzle: a very short, bright burst, gone at a distance
      const knall = nah * nah * white(r) * envelope(t, 0.0002, 0.003 + 0.002 * gross) * 1.2;
      dry[i] = gas + tief + knall;
    }
    if (p.recoil > 0) {
      // The trucks rumble back over the plank seams, slowing down, until the breeching rope jerks the carriage to a stop
      const rumpel = new Biquad("bandpass", 260, 1.5), naht = new Osc("sine", r()), holz = new Osc("sine", r()), dumpf = new LowPass();
      const laut = p.recoil * (0.5 + 0.5 * nah) * (1 - 0.6 * p.distance);
      for (let i = 0; i < n; i++) {
        const t = i / RATE - 0.03;
        if (t < 0) continue;
        if (t < ruck) {
          const tempo = 1 - t / ruck, tick = Math.max(0, naht.next(14 + 18 * tempo)) ** 6;
          dry[i] += dumpf.run(rumpel.run(white(r)) * (0.35 + 1.4 * tick), 1800 - 1200 * p.distance) * laut * Math.min(1, t / 0.02) * (0.4 + 0.6 * tempo) * 10;
        }
        const u = t - ruck;
        if (u >= 0) dry[i] += holz.next(110 - 30 * gross) * envelope(u, 0.002, 0.05) * laut * (0.4 + 0.6 * p.recoil) * 1.5;
      }
    }
    for (let i = 0; i < n; i++) s[i] = dry[i];
    if (p.echo > 0) {
      // Each echo comes back from the rocks muffled
      for (const [at, g] of ECHOS) {
        const d = Math.round(at * RATE), lp = new LowPass(), lp2 = new LowPass();
        for (let i = 0; i < n && i + d < s.length; i++) s[i + d] += lp2.run(lp.run(dry[i], 900), 900) * g * p.echo * 1.2;
      }
    }
    return s;
  },
});
