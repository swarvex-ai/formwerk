import { Biquad, buffer, envelope, LowPass, Osc, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 4;

// Where the potted ball goes: nowhere, into a leather bag under the pocket, or down the ball return to the other balls
const TASCHE = ["none", "bag", "return"] as const;

export const ballClack = defineSound({
  id: "ball-clack", category: "impact",
  title: { de: "Billardkugeln", en: "Ball clack" },
  description: {
    de: "Ein Stoß am Billardtisch: die Queuespitze tippt die weiße Kugel an, sie rollt leise über das Tuch und trifft mit einem hellen Klacken eine oder mehrere Kugeln; auf Wunsch fällt die Kugel danach in eine Ledertasche oder rollt durch den Kugelrücklauf zu den anderen. Für Billard, Snooker und Kneipenszenen.",
    en: "A shot at the pool table: the cue tip taps the white ball, it rolls quietly over the cloth and hits one or more balls with a bright clack; if you like, the ball then drops into a leather bag or rolls down the ball return to the others. For pool, snooker and pub scenes.",
  },
  params: {
    strength: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Stärke", en: "Strength" },
      describe: { de: "Wie hart gestoßen wird: 0 ein sanftes Antippen (leise, langsam), 0,5 ein üblicher Stoß, 1 ein harter Anstoß (laut und hell).", en: "How hard the shot is: 0 a gentle touch (quiet, slow), 0.5 a usual shot, 1 a hard break (loud and bright)." } },
    distance: { type: "number", min: 0.2, max: 2.5, step: 0.05, default: 1, unit: "m", label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit die weiße Kugel bis zur ersten Kugel rollt: 0,2 m fast angelehnt, 1 m üblich, 2,5 m quer über einen großen Tisch.", en: "How far the white ball rolls to the first ball: 0.2 m almost touching, 1 m usual, 2.5 m across a large table." } },
    clacks: { type: "integer", min: 1, max: 8, default: 1, label: { de: "Treffer", en: "Clacks" },
      describe: { de: "Wie viele Kugeln sich treffen: 1 ein einzelnes Klacken, 3 eine Kugel schiebt zwei weitere, 8 ein Anstoß in das volle Dreieck.", en: "How many balls hit each other: 1 a single clack, 3 one ball pushes two more, 8 a break into the full rack." } },
    pocket: { type: "choice", options: ["none", "bag", "return"], default: "bag", label: { de: "Tasche", en: "Pocket" },
      labels: { none: { de: "keine", en: "none" }, bag: { de: "Ledertasche", en: "leather bag" }, return: { de: "Rücklauf", en: "ball return" } },
      describe: { de: "Was danach geschieht: keine (die Kugeln rollen aus), Ledertasche (ein weicher, dumpfer Plumps unter dem Loch) oder Rücklauf (die Kugel poltert durch eine Rinne im Tisch und klackt an die anderen).", en: "What happens next: none (the balls roll out), leather bag (a soft, dull plop under the pocket) or ball return (the ball rumbles down a channel in the table and clacks into the others)." } },
    cue: { type: "boolean", default: true, label: { de: "Queue", en: "Cue" },
      describe: { de: "Am Anfang ist das kurze, dumpfe Tippen der Queuespitze auf die weiße Kugel zu hören.", en: "At the start you hear the short, dull tap of the cue tip on the white ball." } },
  },
  presets: {
    break: { label: { de: "Anstoß", en: "Break" }, values: { strength: 1, distance: 1.6, clacks: 8, pocket: "none" } },
    "pot-return": { label: { de: "Versenkt im Rücklauf", en: "Potted, ball return" }, values: { strength: 0.6, pocket: "return" } },
    "soft-kiss": { label: { de: "Sanfter Kuss", en: "Soft kiss" }, values: { strength: 0.1, distance: 0.3, pocket: "none", cue: false } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed), st = p.strength, fin = TASCHE.indexOf(p.pocket as (typeof TASCHE)[number]);
    // The white ball rolls at 0.8 m/s on a touch and 4 m/s on a break; the shot starts after 20 ms
    const v0 = 0.8 + 3.2 * st, start = p.cue ? 0.02 : 0.005, T = p.cue ? Math.min(1.5, p.distance / v0) : 0, an = start + T;
    // A break spreads its clacks over a quarter second, a few balls over less
    const cluster = p.clacks > 1 ? 0.06 + 0.03 * p.clacks : 0, potAt = an + cluster + (fin ? 0.35 + 0.25 * (1 - st) : 0);
    const tail = fin === 2 ? 0.75 : fin === 1 ? 0.3 : 0.25;
    const s = buffer(Math.min(MAX, potAt + tail));
    const add = (t0: number, len: number, f: (t: number) => number) => {
      const a = Math.round(t0 * RATE);
      for (let i = 0; i < len * RATE && a + i < s.length; i++) s[a + i] += f(i / RATE);
    };
    // The cue tip: leather on the ball, a dull tap with a little click
    if (p.cue) {
      const tap = new Biquad("bandpass", 1300, 1.1), tief = new Osc("sine", 0);
      add(start, 0.05, (t) => (0.5 + 0.5 * st) * (tap.run(white(r)) * envelope(t, 0.0003, 0.004) * 1.3 + tief.next(240) * envelope(t, 0.001, 0.01) * 0.35));
    }
    // The roll over the cloth: a low, soft rumble, louder the faster the ball rolls, slowing towards the end
    const roll = (t0: number, len: number, laut: number) => {
      const tief = new LowPass(), weich = new LowPass();
      add(t0, len, (t) => {
        const v = 1 - 0.5 * (t / len);
        return (tief.run(white(r), 220) * 0.7 + weich.run(white(r), 900) * 0.12) * laut * v * Math.min(1, t / 0.02) * Math.min(1, (len - t) / 0.04);
      });
    };
    if (p.cue) roll(start + 0.01, T, 0.3 + 0.4 * st);
    // A clack: hard phenolic balls, a sharp click with a short high ring; harder hits are louder and brighter
    const clack = (t0: number, laut: number) => {
      const k = new Biquad("bandpass", 4500 + 2500 * st, 1.4), o1 = new Osc("sine", r()), o2 = new Osc("sine", r()), o3 = new Osc("sine", r());
      const f = 3100 + 500 * r();
      add(t0, 0.04, (t) => laut * (k.run(white(r)) * envelope(t, 0.0001, 0.0012) * 3
        + o1.next(f) * envelope(t, 0.0001, 0.006) * 0.55 + o2.next(f * 1.61) * envelope(t, 0.0001, 0.004) * 0.35 * (0.5 + st)
        + o3.next(f * 2.33) * envelope(t, 0.0001, 0.0025) * 0.25 * (0.5 + st)));
    };
    clack(an, 0.45 + 0.55 * st);
    // Further clacks of a cluster: ever quicker and softer as the pack spreads, with a small scatter
    for (let j = 1; j < p.clacks; j++) {
      const x = j / (p.clacks - 1);
      clack(an + cluster * Math.sqrt(x) * (0.85 + 0.15 * r()), (0.45 + 0.55 * st) * (0.75 - 0.45 * x) * (0.8 + 0.4 * r()));
    }
    // The balls roll out after the clack
    roll(an + 0.005, Math.min(0.6, cluster + 0.3 + 0.3 * st), 0.25 + 0.35 * st);
    if (fin === 1) {
      // Into the bag: a soft, dull plop of leather and the ball knocking against another one in it
      const tief = new Osc("sine", 0), dumpf = new LowPass(), dumpf2 = new LowPass(), stumpf = new Osc("sine", r());
      add(potAt, 0.2, (t) => tief.next(110 - 30 * t) * envelope(t, 0.002, 0.045) * 0.3 + dumpf.run(white(r), 500) * envelope(t, 0.001, 0.02) * 0.4);
      add(potAt + 0.06, 0.08, (t) => (stumpf.next(1500) * 0.3 + dumpf2.run(white(r), 2000) * 0.8) * envelope(t, 0.0003, 0.006) * 0.5);
    } else if (fin === 2) {
      // Down the return: the ball drops into the channel, rumbles hollow along it and clacks into the waiting balls
      const tief = new Osc("sine", 0), hohl = new Biquad("bandpass", 260, 3), rumpel = new LowPass();
      add(potAt, 0.12, (t) => tief.next(150) * envelope(t, 0.002, 0.03) * 0.3);
      const lauf = 0.55;
      add(potAt + 0.04, lauf, (t) => (hohl.run(white(r)) * 1.2 + rumpel.run(white(r), 300) * 0.5) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 18 * t))
        * Math.min(1, t / 0.05) * Math.min(1, (lauf - t) / 0.03) * 0.45);
      clack(potAt + 0.04 + lauf, 0.45);
      clack(potAt + 0.07 + lauf, 0.2);
    }
    // The tail falls silent on its own: a raised cosine over the last 40 ms
    const ende = Math.min(s.length, Math.round(0.04 * RATE));
    for (let i = 0; i < ende; i++) s[s.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ende);
    return s;
  },
});
