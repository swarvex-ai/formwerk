import { Biquad, buffer, envelope, LowPass, Osc, RATE, smooth, white } from "../../core/audio";
import { rng } from "../../core/rng";
import { defineSound } from "../define";

export const refuel = defineSound({
  id: "refuel", category: "effects",
  title: { de: "Tanken", en: "Refuel" },
  description: {
    de: "Tanken an der Zapfsäule: die Zapfpistole schlägt in den Einfüllstutzen, die Pumpe läuft an, der Kraftstoff rauscht gurgelnd in den Tank und klingt höher, je voller er wird, bis die Pistole mit einem Klacken abschaltet. Für Tankstellen, Werkstätten und Rennspiele.",
    en: "Refuelling at the pump: the nozzle knocks into the filler neck, the pump starts, the fuel rushes gurgling into the tank and sounds higher the fuller it gets, until the nozzle cuts off with a clack. For petrol stations, garages and racing games.",
  },
  params: {
    seconds: { type: "number", min: 0.8, max: 2, step: 0.1, default: 1.5, unit: "s", label: { de: "Dauer", en: "Seconds" },
      describe: { de: "Wie lange der Kraftstoff fließt: 0,8 s ein kurzer Spritzer, 1,5 s ein üblicher Tankvorgang im Spiel, 2 s ein langer.", en: "How long the fuel flows: 0.8 s a quick top-up, 1.5 s a usual refuel in a game, 2 s a long one." } },
    flow: { type: "number", min: 0, max: 1, step: 0.05, default: 0.6, label: { de: "Durchfluss", en: "Flow" },
      describe: { de: "Wie kräftig der Strahl ist: 0 ein dünnes Rinnen, 0,6 eine Zapfsäule für Autos, 1 eine Lkw-Säule mit dickem Schlauch.", en: "How strong the stream is: 0 a thin trickle, 0.6 a car pump, 1 a lorry pump with a thick hose." } },
    tank: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Tankgröße", en: "Tank size" },
      describe: { de: "Wie groß der Tank klingt: 0 ein Kanister oder Mopedtank (hell und hohl), 0,5 ein Autotank, 1 ein Lkw-Tank (tief und dumpf).", en: "How big the tank sounds: 0 a can or moped tank (bright and hollow), 0.5 a car tank, 1 a lorry tank (deep and dull)." } },
    pump: { type: "choice", options: ["modern", "vintage"], default: "modern", label: { de: "Zapfsäule", en: "Pump" },
      labels: { modern: { de: "Modern", en: "Modern" }, vintage: { de: "Alt", en: "Vintage" } },
      describe: { de: "Modern: ein kurzer Piepton und ein leise surrender Elektromotor. Alt: ein brummender Motor und das Klicken des mechanischen Zählwerks.", en: "Modern: a short beep and a softly whirring electric motor. Vintage: a humming motor and the clicking of the mechanical counter." } },
    shutoff: { type: "boolean", default: true, label: { de: "Abschalten", en: "Shut-off" },
      describe: { de: "An: der Tank ist voll und die Pistole schaltet mit einem harten Klacken ab. Aus: der Hebel wird losgelassen und der Strahl verebbt.", en: "On: the tank is full and the nozzle cuts off with a hard clack. Off: the lever is let go and the stream dies away." } },
  },
  presets: {
    car: { label: { de: "Auto", en: "Car" }, values: { flow: 0.6, tank: 0.5, pump: "modern", shutoff: true } },
    "fuel-can": { label: { de: "Kanister", en: "Fuel can" }, values: { seconds: 1.1, flow: 0.35, tank: 0.05, shutoff: false } },
    "old-station": { label: { de: "Alte Tankstelle", en: "Old station" }, values: { seconds: 1.8, flow: 0.5, tank: 0.6, pump: "vintage" } },
    lorry: { label: { de: "Lkw", en: "Lorry" }, values: { seconds: 2, flow: 1, tank: 1 } },
  },
  loop: false, maxSeconds: 2.5,
  build(p, seed) {
    const r = rng(seed), alt = p.pump === "vintage";
    const start = 0.16, ende = start + p.seconds, s = buffer(ende + 0.34), n = s.length;

    // The nozzle knocks into the filler neck: a dull thud with a short metal ring
    for (const [f, a, tau] of [[140, 0.9, 0.025], [930, 0.35, 0.03], [2350, 0.2, 0.015]] as const) {
      const o = new Osc("sine", r());
      for (let i = 0; i < 0.2 * RATE; i++) s[i] += o.next(f * (1 + 0.05 * r())) * envelope(i / RATE, 0.0006, tau) * a;
    }
    const klopf = new Biquad("bandpass", 1800, 0.9);
    for (let i = 0; i < 0.03 * RATE; i++) s[i] += klopf.run(white(r)) * envelope(i / RATE, 0.0003, 0.004) * 0.9;

    // The pump: a modern one beeps once and whirs, an old one hums lower; it spins up with the flow and down after it
    if (!alt) {
      const piep = new Osc("sine");
      for (let i = Math.round(0.05 * RATE), m = Math.round(0.13 * RATE); i < m; i++) {
        const t = i / RATE - 0.05;
        s[i] += piep.next(2100) * Math.min(1, t / 0.004, (0.08 - t) / 0.004) * 0.12;
      }
    }
    const motor = new Osc("saw"), surr = new Osc("sine"), motorLp = new LowPass(), grund = alt ? 55 : 92;
    for (let i = Math.round(start * 0.6 * RATE); i < n; i++) {
      const t = i / RATE, an = Math.min(1, (t - start * 0.6) / 0.18), aus = t < ende ? 1 : Math.exp(-(t - ende) / 0.09);
      const lauf = an * aus, f = grund * (0.6 + 0.4 * lauf);
      s[i] += (motorLp.run(motor.next(f), alt ? 500 : 900) * (alt ? 0.2 : 0.09) + surr.next(f * 4) * (alt ? 0.02 : 0.035)) * lauf;
    }

    // The stream: noise through the tank's resonance, which rises as the air space above the fuel shrinks
    const tief = 520 - 330 * p.tank, hoch = tief * (2.4 - 0.6 * p.tank), q = 2.4 - 1.2 * p.tank;
    const strom = new Biquad("bandpass", tief, q), rausch = new Biquad("bandpass", 1800, 0.8), wogen = smooth(r, n / RATE, 0.045);
    const laut = 0.5 + 0.5 * p.flow, zu = p.shutoff ? 0.012 : 0.14;
    for (let i = Math.round(start * RATE); i < n; i++) {
      const t = i / RATE, u = Math.min(1, (t - start) / p.seconds);
      const auf = Math.min(1, (t - start) / 0.05), ab = t < ende ? 1 : Math.exp(-(t - ende) / zu);
      if (ab < 1e-4) break;
      strom.set(tief + (hoch - tief) * u * u, q);
      const w = white(r), wog = 0.65 + 0.7 * wogen(t);
      s[i] += (strom.run(w) * 2.4 + rausch.run(w) * (0.05 + 0.15 * p.flow)) * auf * ab * wog * laut;
    }

    // Gurgles: short rising sine blips at the tank's pitch, more of them as it fills
    const dichte = (14 + 30 * p.flow) * (1.3 - 0.5 * p.tank);
    for (let t0 = start + 0.04 + r() / dichte; t0 < ende - 0.02; t0 += (0.3 + 1.4 * r()) / (dichte * (0.6 + 0.8 * ((t0 - start) / p.seconds)))) {
      const u = (t0 - start) / p.seconds, f0 = (tief + (hoch - tief) * u * u) * (0.8 + 0.5 * r()), f1 = f0 * (1.3 + 0.4 * r());
      const dauer = 0.012 + 0.03 * p.tank * r(), a = (0.25 + 0.45 * r()) * (0.6 + 0.4 * u), o = new Osc("sine");
      for (let i = 0, at = Math.round(t0 * RATE), m = Math.round(dauer * 3 * RATE); i < m && at + i < n; i++) {
        const t = i / RATE;
        s[at + i] += o.next(f0 + (f1 - f0) * Math.min(1, t / dauer)) * envelope(t, 0.001, dauer * 0.5) * a;
      }
    }

    // An old pump's counter clicks for every unit it counts, faster as the flow builds
    if (alt) {
      const tick = new Biquad("bandpass", 3200, 1.5), takt = 7 + 7 * p.flow;
      for (let t0 = start + 0.08; t0 < ende; t0 += 1 / takt) {
        for (let i = 0, at = Math.round(t0 * RATE); i < 0.012 * RATE && at + i < n; i++) s[at + i] += tick.run(white(r)) * envelope(i / RATE, 0.0003, 0.004) * 1.8;
      }
    }

    // The end: the automatic shut-off snaps with a hard metal clack, a let-go lever only clicks softly
    const knack = new Biquad("bandpass", p.shutoff ? 2400 : 3000, 1.2), ring = new Osc("sine", r()), at = Math.round(ende * RATE);
    for (let i = 0; i < 0.12 * RATE && at + i < n; i++) {
      const t = i / RATE;
      s[at + i] += p.shutoff
        ? knack.run(white(r)) * envelope(t, 0.0003, 0.006) * 2 + ring.next(1650) * envelope(t, 0.0005, 0.03) * 0.6
        : knack.run(white(r)) * envelope(t, 0.0003, 0.003) * 0.35;
    }
    return s;
  },
});
