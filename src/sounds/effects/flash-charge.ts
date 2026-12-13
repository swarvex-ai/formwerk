import { Biquad, buffer, envelope, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

// Pause between the ready beep and the shot, and the length of the beep
const WARTEN = 0.15, PIEP = 0.1;

export const flashCharge = defineSound({
  id: "flash-charge", category: "effects",
  title: { de: "Blitz laden", en: "Flash charge" },
  description: {
    de: "Ein Kamerablitz: er lädt mit einem hohen, steigenden Pfeifen, piept, wenn er bereit ist, und zündet mit einem scharfen Knacken; danach lädt er leise nach. Für Fotostudios, Reporter, Partys und rote Teppiche.",
    en: "A camera flash: it charges with a high, rising whine, beeps when it is ready and fires with a sharp crack; then it quietly charges again. For photo studios, reporters, parties and red carpets.",
  },
  params: {
    action: { type: "choice", options: ["charge", "fire", "charge-fire"], default: "charge-fire", label: { de: "Ablauf", en: "Action" },
      labels: { charge: { de: "Laden", en: "Charge" }, fire: { de: "Auslösen", en: "Fire" }, "charge-fire": { de: "Laden und auslösen", en: "Charge and fire" } },
      describe: { de: "Was man hört: Laden (das Pfeifen steigt bis zum Bereit-Piepen), Auslösen (gleich der Blitz, dann das Nachladen), Laden und auslösen (beides nacheinander).", en: "What you hear: charge (the whine rises to the ready beep), fire (the flash at once, then the recharge), charge and fire (both in a row)." } },
    charge: { type: "number", min: 0.4, max: 1.6, step: 0.05, default: 0.9, unit: "s", label: { de: "Ladezeit", en: "Charge time" },
      describe: { de: "Wie lange das Laden dauert: 0,5 s ein neuer Aufsteckblitz, 1,5 s ein alter Stabblitz mit schwachen Batterien.", en: "How long charging takes: 0.5 s a new speedlight, 1.5 s an old handle-mount flash with weak batteries." } },
    pitch: { type: "number", min: 2000, max: 12000, step: 100, default: 7000, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Wie hoch das Pfeifen am Ende steigt: 3000 Hz ein alter Blitz (gut hörbar), 7000 Hz üblich, 11000 Hz ein moderner Blitz (sehr hoch und leise). Es beginnt bei einem Viertel davon.", en: "How high the whine climbs at the end: 3000 Hz an old flash (clearly audible), 7000 Hz usual, 11000 Hz a modern flash (very high and faint). It starts at a quarter of that." } },
    ready: { type: "boolean", default: true, label: { de: "Bereit-Piepen", en: "Ready beep" },
      describe: { de: "Ob er piept, wenn er geladen ist: an (ein kurzer Piepton um 2,8 kHz), aus (alte Blitze ohne Piepen).", en: "Whether it beeps when charged: on (a short beep around 2.8 kHz), off (old flashes without a beep)." } },
    pop: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Knall", en: "Pop" },
      describe: { de: "Wie laut der Blitz zündet: 0,2 ein leises Klicken (kleiner Blitz in der Kamera), 0,6 ein Aufsteckblitz, 1 ein kräftiger Studioblitz mit dumpfem Schlag.", en: "How loud the flash fires: 0.2 a soft click (a small built-in flash), 0.6 a speedlight, 1 a strong studio flash with a dull thump." } },
    shots: { type: "integer", min: 1, max: 3, default: 1, label: { de: "Blitze", en: "Shots" },
      describe: { de: "Wie viele Blitze nacheinander: 1 ein Foto, 3 eine schnelle Serie wie bei Reportern (jedes Mal kurz nachgeladen).", en: "How many flashes in a row: 1 one photo, 3 a quick burst like reporters (a short recharge each time)." } },
    recharge: { type: "number", min: 0.1, max: 0.8, step: 0.05, default: 0.45, unit: "s", label: { de: "Nachladen", en: "Recharge" },
      describe: { de: "Wie lange man nach jedem Blitz das Nachladen hört: 0,15 s kurz (bei einer Serie), 0,5 s üblich, 0,8 s lang. Bei vielen Blitzen und langer Ladezeit wird es kürzer, damit alles in 2,5 s passt.", en: "How long you hear the recharge after each flash: 0.15 s short (in a burst), 0.5 s usual, 0.8 s long. With many shots and a long charge it gets shorter so that everything fits in 2.5 s." } },
  },
  presets: {
    speedlight: { label: { de: "Aufsteckblitz", en: "Speedlight" }, values: { charge: 0.55, pitch: 10000, pop: 0.5 } },
    "old-flashgun": { label: { de: "Alter Stabblitz", en: "Old flashgun" }, values: { charge: 1.4, pitch: 3200, ready: false, pop: 0.9, recharge: 0.6 } },
    paparazzi: { label: { de: "Paparazzi", en: "Paparazzi" }, values: { action: "fire", pitch: 8000, pop: 0.7, shots: 3, recharge: 0.25 } },
    "ready-beep": { label: { de: "Blitz bereit", en: "Flash ready" }, values: { action: "charge", charge: 0.8, pitch: 6000 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), top = p.pitch, laden = p.action !== "fire", feuern = p.action !== "charge";
    const vor = laden ? p.charge + (p.ready ? PIEP : 0) + (feuern ? WARTEN : 0.05) : 0.03;
    // Shots and their recharge must fit into the effects budget of 2.5 s
    const nach = feuern ? Math.min(p.recharge, (2.45 - vor) / p.shots - 0.06) : 0;
    const takt = nach + 0.06, L = feuern ? vor + p.shots * takt : vor, s = buffer(L);
    const ton = new Osc("sine", r()), ober = new Osc("sine", r()), piep = new Osc("sine", r()), schlag = new Osc("sine", r());
    const zisch = new Biquad("bandpass", 4200, 1.2), spule = new Biquad("bandpass", 1300, 8), wackeln = smooth(r, L, 0.04);
    const schuesse = feuern ? Array.from({ length: p.shots }, (_, k) => vor + k * takt) : [];
    for (let i = 0; i < s.length; i++) {
      const t = i / RATE;
      // The whine: from a quarter of the pitch it climbs fast, then slows as the capacitor fills, and gets quieter near full
      let u = -1, laut = 0;
      if (laden && t < p.charge) { u = t / p.charge; laut = Math.min(1, t / 0.03, (p.charge - t) / 0.02) * (1 - 0.5 * u); }
      for (const a of schuesse) {
        const v = t - a - 0.02;
        if (v >= 0 && v < nach) { u = 0.15 + 0.6 * v / nach; laut = Math.min(1, v / 0.03) * Math.sin((Math.PI / 2) * (1 - v / nach)) ** 2 * 0.8; }
      }
      let y = 0;
      if (u >= 0) {
        const f = top * (0.25 + 0.75 * (1 - Math.exp(-3 * u)) / (1 - Math.exp(-3))) * (1 + 0.006 * (wackeln(t) - 0.5));
        // High whines are fainter, as on a real flash; the second harmonic only while it stays below 20 kHz
        const hoehe = 1 - 0.55 * (f - 2000) / 10000;
        y += (ton.next(f) + (2 * f < 20000 ? 0.18 * ober.next(2 * f) : 0)) * laut * 0.12 * hoehe;
      }
      // Ready beep at the end of the charge
      if (laden && p.ready) {
        const v = t - p.charge;
        if (v >= 0 && v < PIEP) y += piep.next(2800) * 0.22 * Math.min(1, v / 0.005, (PIEP - v) / 0.01);
      }
      // The flash fires: a crack of noise, a ringing coil and, stronger with pop, a dull thump of the housing
      let z = 0, k = 0, d = 0;
      for (const a of schuesse) {
        const v = t - a;
        if (v >= 0 && v < 0.3) { z += envelope(v, 0.0005, 0.012); k += envelope(v, 0.001, 0.035); d += envelope(v, 0.002, 0.018); }
      }
      const rausch = white(r);
      y += zisch.run(rausch * z) * (0.6 + 1.6 * p.pop) + rausch * z * 0.15 * p.pop;
      y += spule.run(rausch * k) * 0.5 * (0.4 + p.pop);
      y += schlag.next(150) * d * 0.35 * p.pop ** 2;
      s[i] = y;
    }
    return s;
  },
});
