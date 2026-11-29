import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const AUF = 0.12;
const PAUSE = 0.12;
const KLAPPE = 0.35;
const FALL = 0.2;
const TICK = 0.01;
const TICK_DUR = 0.05;

const HZ: { [metal: string]: number } = { brass: 1500, iron: 950 };

export const mailSlot = defineSound({
  id: "mail-slot", category: "impact",
  title: { de: "Briefschlitz", en: "Mail slot" },
  description: {
    de: "Briefe werden durch den Briefschlitz einer Haustür gesteckt: ein leises Ticken, wenn die Klappe aufgeht, ein kurzes Quietschen des Scharniers, das Rauschen des Papiers durch die Bürste, dann schnappt die Feder die Klappe zu mit einem metallischen Klappern, und wenig später landet der Brief auf der Fußmatte. Für Häuser, Postämter, Quests und „du hast Post“ in Spielen und Apps.",
    en: "Letters pushed through the brass letter slot of a front door: a light tick as the flap lifts and a short hinge squeak, the papery hiss of each letter sliding through the slot's brush, then the spring snaps the flap shut with a metal clack, and a moment later the letter lands on the doormat. For houses, post offices, quests and \"you have mail\" in games and apps.",
  },
  params: {
    letters: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Briefe", en: "Letters" },
      describe: { de: "Wie viele Briefe einer nach dem anderen durch den Schlitz gesteckt werden: 1 ein einzelner Brief, 3 ein Stapel Post.", en: "How many letters are pushed through one after another: 1 a single letter, 3 a stack of post." } },
    slide: { type: "number", min: 0.15, max: 0.6, step: 0.05, default: 0.3, label: { de: "Gleiten", en: "Slide" },
      describe: { de: "Wie lange ein Brief durch den Schlitz gleitet, in Sekunden: 0,15 eine Postkarte, die hineingeschnippt wird, 0,6 ein dicker Umschlag, der langsam hineingeschoben wird.", en: "Seconds each letter takes to slide through the slot: 0.15 a postcard flicked in, 0.6 a thick envelope pushed slowly." } },
    metal: { type: "choice", options: ["brass", "iron"], default: "brass", label: { de: "Metall", en: "Metal" },
      labels: { brass: { de: "Messing", en: "Brass" }, iron: { de: "Eisen", en: "Iron" } },
      describe: { de: "Das Metall des Schlitzes: Messing klappert heller (um 1500 Hz), Eisen tiefer (um 950 Hz).", en: "The slot's metal: brass clacks brighter (around 1500 Hz), iron lower (around 950 Hz)." } },
    spring: { type: "number", min: 0.2, max: 1, step: 0.05, default: 0.6, label: { de: "Feder", en: "Spring" },
      describe: { de: "Wie hart die Feder die Klappe zuschlagen lässt: 0,2 eine weiche Klappe, 1 eine steife Feder, die zuschlägt.", en: "How hard the spring snaps the flap shut: 0.2 a soft flap, 1 a stiff spring that slams." } },
    squeak: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Quietschen", en: "Squeak" },
      describe: { de: "Wie stark das Scharnier quietscht, wenn die Klappe aufgeht: 0 gar nicht, 1 stark.", en: "How much the hinge squeaks as the flap opens: 0 none, 1 a lot." } },
    land: { type: "boolean", default: true, label: { de: "Aufkommen", en: "Land" },
      describe: { de: "Ob der Brief nach dem Zuschlagen der Klappe auf die Fußmatte fällt.", en: "Whether the letter falls onto the doormat after the flap shuts." } },
  },
  presets: {
    post: { label: { de: "Post", en: "Post" }, values: { letters: 1 } },
    bundle: { label: { de: "Stapel", en: "Bundle" }, values: { letters: 3, slide: 0.25, spring: 0.8 } },
    "old-door": { label: { de: "Alte Tür", en: "Old door" }, values: { metal: "iron", squeak: 0.9, spring: 1 } },
    postcard: { label: { de: "Postkarte", en: "Postcard" }, values: { slide: 0.15, spring: 0.3, squeak: 0 } },
  },
  loop: false, maxSeconds: 3.2,
  build(p, seed) {
    const r = rng(seed);
    const hz = HZ[p.metal];
    const zu = AUF + p.letters * p.slide + (p.letters - 1) * PAUSE;
    const s = buffer(zu + KLAPPE);
    // 1. Tick, 0.01 s after the start
    const tick = new Biquad("bandpass", hz * 1.6, 3);
    const at0 = Math.round(TICK * RATE);
    for (let i = 0; i < TICK_DUR * RATE && at0 + i < s.length; i++) {
      const t = i / RATE;
      s[at0 + i] += tick.run(white(r)) * envelope(t, 0.0003, 0.004) * 0.5;
    }
    // 2. Squeak of the hinge while the flap opens
    if (p.squeak > 0) {
      const at1 = Math.round(0.015 * RATE);
      const n1 = Math.round(AUF * RATE);
      const g1 = 0.12 * p.squeak;
      const a = new Osc("sine"), b = new Osc("sine");
      for (let i = 0; i < n1 && at1 + i < s.length; i++) {
        const t = i / RATE, x = i / n1;
        const f = 1700 + 900 * x + 120 * Math.sin(2 * Math.PI * 23 * t);
        const shape = Math.sin(Math.PI * x) ** 2;
        s[at1 + i] += (a.next(f) + 0.4 * b.next(2 * f)) * shape * g1;
      }
    }
    // 3. Each letter sliding through the brush
    for (let k = 0; k < p.letters; k++) {
      const at2 = Math.round((AUF + k * (p.slide + PAUSE)) * RATE);
      const n2 = Math.round(p.slide * RATE);
      const rub = new Biquad("bandpass", 3200, 0.9), weich = new LowPass();
      for (let i = 0; i < n2 && at2 + i < s.length; i++) {
        const x = i / n2;
        const shape = Math.min(1, x / 0.15, (1 - x) / 0.1);
        s[at2 + i] += (rub.run(white(r)) * 0.9 + weich.run(white(r), 900) * 0.15) * shape * 0.35;
      }
    }
    // 4. The spring snaps the flap shut
    const g4 = 0.3 + 0.7 * p.spring;
    const tau = 0.03 + 0.07 * p.spring;
    const at3 = Math.round(zu * RATE);
    const n3 = Math.round(KLAPPE * RATE);
    const a = new Osc("sine"), b = new Osc("sine"), c = new Osc("sine"), koerper = new Osc("sine");
    const klack = new Biquad("bandpass", hz * 2, 1.2);
    for (let i = 0; i < n3 && at3 + i < s.length; i++) {
      const t = i / RATE;
      let y = 0;
      y += a.next(hz) * envelope(t, 0.0005, tau);
      y += b.next(hz * 2.71) * envelope(t, 0.0004, tau * 0.5) * 0.5;
      y += c.next(hz * 4.1) * envelope(t, 0.0003, tau * 0.3) * 0.3;
      y += klack.run(white(r)) * envelope(t, 0.0002, 0.003) * 2.5;
      y += koerper.next(140) * envelope(t, 0.001, 0.02) * 0.8;
      s[at3 + i] += y * g4;
    }
    // 5. The letter lands on the mat, from its own stream
    if (p.land) {
      const d = rng(seed + 1);
      const at4 = Math.round((zu + FALL * (0.85 + 0.3 * d())) * RATE);
      const n4 = Math.round(0.12 * RATE);
      const lp = new Biquad("lowpass", 1200, 0.7);
      for (let i = 0; i < n4 && at4 + i < s.length; i++) {
        const t = i / RATE;
        s[at4 + i] += lp.run(white(d)) * envelope(t, 0.002, 0.018) * 2;
      }
    }
    return s;
  },
});
