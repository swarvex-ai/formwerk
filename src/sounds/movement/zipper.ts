import { Biquad, buffer, envelope, LowPass, RATE, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

const MAX = 1.5;

export const zipper = defineSound({
  id: "zipper", category: "movement",
  title: { de: "Reißverschluss", en: "Zipper" },
  description: {
    de: "Ein Reißverschluss wird auf- oder zugezogen: Der Schieber rattert schnell über die Zähne, der Stoff raschelt mit, und zum Schluss stößt er an den Anschlag oder die beiden Hälften fallen auseinander. Für Zelte, Jacken, Rucksäcke und Schlafsäcke.",
    en: "A zip pulled open or shut: the slider rattles fast over the teeth, the fabric rustles along, and at the end it knocks against the stop or the two halves fall apart. For tents, jackets, backpacks and sleeping bags.",
  },
  params: {
    pulls: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Züge", en: "Pulls" },
      describe: { de: "In wie vielen Zügen der Reißverschluss gezogen wird: 1 in einem Zug, 2 oder 3, wenn er hakt oder um eine Ecke läuft wie an einer Zelttür.", en: "In how many pulls the zip is drawn: 1 in one go, 2 or 3 when it snags or runs round a corner like on a tent door." } },
    length: { type: "number", min: 0.1, max: 1, step: 0.05, default: 0.5, unit: "m", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie weit der Schieber läuft: 0,15 m ein Hosenschlitz oder Federmäppchen, 0,6 m eine Jacke, 1 m eine Zelttür oder ein Schlafsack.", en: "How far the slider runs: 0.15 m a trouser fly or a pencil case, 0.6 m a jacket, 1 m a tent door or a sleeping bag." } },
    speed: { type: "number", min: 0.2, max: 1.5, step: 0.05, default: 0.7, unit: "m/s", label: { de: "Tempo", en: "Speed" },
      describe: { de: "Wie schnell gezogen wird: 0,3 m/s langsam und vorsichtig (ein tiefes Rattern), 0,7 m/s üblich, 1,4 m/s ein schneller Ruck (ein hohes Sirren). Lange, langsame Züge werden beschleunigt, damit sie in 1,5 s passen.", en: "How fast it is pulled: 0.3 m/s slow and careful (a low rattle), 0.7 m/s usual, 1.4 m/s a quick yank (a high whirr). Long, slow pulls are sped up to fit into 1.5 s." } },
    teeth: { type: "number", min: 0, max: 1, step: 0.05, default: 0.4, label: { de: "Zahngröße", en: "Teeth" },
      describe: { de: "Wie grob die Zähne sind: 0 ein feiner Metallreißverschluss an Jeans (helles Ticken um 6 kHz), 0,4 eine Jacke, 1 ein grober Kunststoffreißverschluss an Zelt oder Rucksack (tieferes Klappern um 2,5 kHz, langsamer).", en: "How coarse the teeth are: 0 a fine metal zip on jeans (bright ticks around 6 kHz), 0.4 a jacket, 1 a coarse plastic zip on a tent or backpack (deeper clatter around 2.5 kHz, slower)." } },
    direction: { type: "choice", options: ["close", "open"], default: "close", label: { de: "Richtung", en: "Direction" },
      labels: { close: { de: "Zuziehen", en: "Close" }, open: { de: "Aufziehen", en: "Open" } },
      describe: { de: "Zuziehen: das Rattern steigt an und endet mit einem Klick am Anschlag. Aufziehen: es fällt ab, und zum Schluss klappen die Hälften mit einem dumpfen Stoß auseinander.", en: "Close: the rattle rises and ends with a click against the stop. Open: it falls, and at the end the halves flap apart with a soft thud." } },
  },
  presets: {
    jacket: { label: { de: "Jacke", en: "Jacket" }, values: { length: 0.6, speed: 0.9 } },
    tent: { label: { de: "Zelttür", en: "Tent door" }, values: { pulls: 2, length: 1, speed: 0.6, teeth: 0.9, direction: "open" } },
    "pencil-case": { label: { de: "Federmäppchen", en: "Pencil case" }, values: { length: 0.2, speed: 1.2, teeth: 0.15 } },
    "trouser-fly": { label: { de: "Hosenschlitz", en: "Trouser fly" }, values: { length: 0.15, speed: 0.4, teeth: 0 } },
  },
  loop: false, maxSeconds: MAX,
  build(p, seed) {
    const r = rng(seed);
    const close = p.direction === "close";
    // One tooth every 1.6 mm (fine) to 3.2 mm (coarse); the slider sounds each tooth it closes or opens
    const pitch = 0.0016 + 0.0016 * p.teeth, tick = 6000 * (2.5 / 6) ** p.teeth;
    // Each pull covers its share of the length; a short break between pulls when the hand takes hold again
    const share = p.length / p.pulls, brk = 0.12, end = close ? 0.06 : 0.14, lead = 0.01;
    // A pull speeds up from rest and slows at its end, so on average it runs at 0.75 of the top speed
    let dur = share / (0.75 * p.speed);
    const room = MAX - lead - end - (p.pulls - 1) * brk - 0.02;
    if (dur * p.pulls > room) dur = room / p.pulls;
    const top = share / (0.75 * dur);
    const s = buffer(lead + p.pulls * dur + (p.pulls - 1) * brk + end + 0.01);
    const body = new Biquad("bandpass", tick, 5), body2 = new Biquad("bandpass", tick * 2.3, 6);
    const rasp = new Biquad("bandpass", 1800, 1.2), cloth = new LowPass();
    let t0 = lead;
    for (let k = 0; k < p.pulls; k++) {
      const i0 = Math.round(t0 * RATE), n = Math.round(dur * RATE);
      let phase = r();
      for (let i = 0; i < n && i0 + i < s.length; i++) {
        const u = i / n;
        // Speed: a quick rise, a long run, a short slow-down (always above zero, so the teeth keep coming)
        const v = Math.min(1, u / 0.15) * Math.min(1, (1 - u) / 0.2 + 0.25) * (0.85 + 0.15 * Math.sin(9 * u + k));
        // The rattle climbs while closing (the cloth tightens) and sinks while opening
        const climb = close ? 0.85 + 0.3 * (k + u) / p.pulls : 1.15 - 0.3 * (k + u) / p.pulls;
        phase += (v * top) / pitch / RATE;
        let imp = 0;
        if (phase >= 1) { phase -= Math.floor(phase); imp = 0.6 + 0.4 * r(); }
        body.set(tick * climb, 5); body2.set(tick * 2.3 * climb, 6);
        const e = imp + white(r) * 0.04 * v;
        const x = body.run(e) * 3 + body2.run(e) * 1.2;
        // Friction of the slider and a rustle of the fabric, louder the faster it runs
        const fr = rasp.run(white(r)) * 0.12 * v, rust = cloth.run(white(r), 500) * 0.2 * v;
        s[i0 + i] += (x + fr + rust) * Math.min(1, u / 0.03) * Math.min(1, (1 - u) / 0.03);
      }
      t0 += dur + brk;
    }
    t0 -= brk;
    // The end: a hard click as the slider meets the stop, or the halves falling apart with a soft cloth thud
    const i0 = Math.round(t0 * RATE), stop = new Biquad("bandpass", tick * 0.8, 3), thud = new LowPass(), flap = new Biquad("bandpass", 900, 0.8);
    for (let i = 0; i + i0 < s.length; i++) {
      const t = i / RATE;
      if (close) s[i0 + i] += stop.run(white(r)) * 1.8 * envelope(t, 0.0002, 0.004);
      else s[i0 + i] += (thud.run(white(r), 220) * 1.3 + flap.run(white(r)) * 0.25) * envelope(t, 0.004, 0.035);
    }
    return s;
  },
});
