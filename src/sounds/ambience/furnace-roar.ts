import { Biquad, buffer, LOOP_TAIL, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const furnaceRoar = defineSound({
  id: "furnace-roar", category: "ambience",
  title: { de: "Brausender Glasofen", en: "Furnace roar" },
  description: {
    de: "Ein gasbefeuerter Glasofen als nahtlose Schleife: das tiefe, breite Brausen des Brenners, bei offener Ofentür heller und unruhiger, bei geschlossener dumpf, dazu das Surren des Gebläses und das Knistern der heißen Steine. Für Glasbläsereien, Gießereien, Schmieden und Heizungskeller.",
    en: "A gas-fired glass furnace as a seamless loop: the deep, broad roar of the burner, brighter and more restless with the furnace door open, muffled with it shut, plus the whine of the blower and the ticking of the hot bricks. For glassworks, foundries, forges and boiler rooms.",
  },
  params: {
    heat: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Feuer", en: "Heat" },
      describe: { de: "Wie stark der Brenner feuert: 0,2 ein leises Halten über Nacht, 0,6 üblich bei der Arbeit, 1 volles Feuer zum Schmelzen, lauter und tiefer.", en: "How hard the burner fires: 0.2 a quiet hold overnight, 0.6 usual while working, 1 full fire for melting, louder and deeper." } },
    door: { type: "choice", options: ["open", "closed"], default: "open", label: { de: "Ofentür", en: "Door" },
      labels: { open: { de: "offen", en: "open" }, closed: { de: "zu", en: "closed" } },
      describe: { de: "Ob die Tür vor der Ofenöffnung offen steht: offen, wenn das Glas am Rohr aufgewärmt wird, ein helles, flatterndes Fauchen; zu, ein dumpfes Brummen hinter der Wand.", en: "Whether the door in front of the furnace mouth stands open: open while the glass on the pipe is reheated, a bright, fluttering rush; closed, a dull drone behind the wall." } },
    blower: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Gebläse", en: "Blower" },
      describe: { de: "Wie laut das Gebläse surrt, das dem Brenner Luft zuführt: 0 nicht zu hören, 0,4 üblich, 1 ein deutlicher Ton von etwa 390 Hz.", en: "How loud the fan that feeds the burner air whines: 0 not heard, 0.4 usual, 1 a clear tone of about 390 Hz." } },
    ticks: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Knistern", en: "Ticks" },
      describe: { de: "Wie oft die heißen Steine und das Blech knacken: 0 nie, 0,3 etwa zweimal in der Sekunde, 1 ständig, wie beim Aufheizen.", en: "How often the hot bricks and the sheet metal tick: 0 never, 0.3 about twice a second, 1 all the time, as while heating up." } },
    seconds: { type: "number", min: 4, max: 12, step: 1, default: 8, unit: "s", label: { de: "Schleifenlänge", en: "Loop length" },
      describe: { de: "Länge der Schleife: 4 s ist klein, 8 bis 12 s wiederholen sich unauffälliger.", en: "Length of the loop: 4 s is small, 8 to 12 s repeat less noticeably." } },
  },
  presets: {
    "glory-hole": { label: { de: "Aufwärmofen", en: "Glory hole" }, values: { heat: 0.8, door: "open", blower: 0.6 } },
    "melting-night": { label: { de: "Schmelze bei Nacht", en: "Melting at night" }, values: { heat: 1, door: "closed", blower: 0.3, ticks: 0.15 } },
    "banked-down": { label: { de: "Heruntergefahren", en: "Banked down" }, values: { heat: 0.15, door: "closed", blower: 0.15, ticks: 0.7 } },
  },
  loop: true, maxSeconds: 12,
  build(p, seed) {
    const r = rng(seed), laenge = p.seconds + LOOP_TAIL, s = buffer(laenge), offen = p.door === "open";
    // The slow swell of the fire and the fast flutter of the flame at the open mouth
    const wogen = smooth(r, laenge, 0.9), flattern = smooth(r, laenge, 0.03), surren = smooth(r, laenge, 1.7);
    // The roar: a deep body of noise and, with the door open, a brighter rush on top
    const tiefOben = new Biquad("lowpass", 180 + 160 * p.heat, 0.7), tiefUnten = new Biquad("highpass", 45, 0.7);
    const hellOben = new Biquad("lowpass", offen ? 1400 + 900 * p.heat : 500, 0.6), hellUnten = new Biquad("highpass", 260, 0.7);
    // The blower: a fan with eight blades at 48.5 turns a second, its blade tone and two overtones, plus a little air
    const fluegel = [new Osc("sine", 0.1), new Osc("sine", 0.4), new Osc("sine", 0.7)], luft = new Biquad("bandpass", 390, 6);
    const kraft = 0.35 + 0.65 * p.heat, koerper = kraft * (offen ? 1 : 0.8), hell = kraft * (offen ? 0.55 : 0.12);
    const ton = 0.1 * p.blower;
    // The ticks: a few short, dry clicks of hot bricks and steel, each with its own pitch, at random times
    const zahl = Math.round(p.ticks * 7 * p.seconds), knacks = Array.from({ length: zahl }, () => ({ at: r() * p.seconds, hz: 1800 + 3400 * r(), laut: 0.25 + 0.75 * r() }));
    const knackSpur = buffer(laenge);
    for (const k of knacks) {
      const start = Math.round(k.at * RATE), f = new Biquad("bandpass", k.hz, 4);
      for (let j = 0; j < 0.02 * RATE && start + j < knackSpur.length; j++) knackSpur[start + j] += f.run(j < 24 ? white(r) : 0) * k.laut * 1.5;
    }
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE, n = white(r);
      const welle = 0.8 + 0.4 * wogen(t), zittern = offen ? 0.7 + 0.6 * flattern(t) : 1;
      const brausen = tiefOben.run(tiefUnten.run(n)) * 2.2 * koerper * welle;
      const fauchen = hellOben.run(hellUnten.run(n)) * hell * welle * zittern;
      const drehen = 1 + 0.004 * (surren(t) - 0.5), hz = 388 * drehen;
      const gebl = (fluegel[0].next(hz) + 0.35 * fluegel[1].next(2 * hz) + 0.15 * fluegel[2].next(3 * hz)) * ton + luft.run(n) * ton * 0.8;
      s[i] = brausen + fauchen + gebl + knackSpur[i];
    }
    return s;
  },
});
