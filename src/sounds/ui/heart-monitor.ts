import { buffer, Osc, RATE } from "../../core/audio";
import { defineSound } from "../define";

const MAX = 4;
// The end after the last beat: the steady tone of a flatline, or three quick higher pulses of an alarm
const FLAT = 1.5, PULSES = 3, PULSE_GAP = 0.16;

export const heartMonitor = defineSound({
  id: "heart-monitor", category: "ui",
  title: { de: "Herzmonitor", en: "Heart monitor" },
  description: {
    de: "Der Piepton eines Patientenmonitors im Krankenhaus: ein kurzer, reiner Ton bei jedem Herzschlag, ruhig oder rasend, und am Ende wahlweise ein Dauerton (Nulllinie) oder ein Alarm. Für Krankenhausszenen, Arztspiele und Gesundheits-Apps.",
    en: "The beep of a patient monitor in a hospital: a short, pure tone at every heartbeat, calm or racing, optionally ending in a steady tone (flatline) or an alarm. For hospital scenes, doctor games and health apps.",
  },
  params: {
    bpm: { type: "number", min: 40, max: 180, step: 1, default: 72, label: { de: "Puls (pro Minute)", en: "Heart rate (per minute)" },
      describe: { de: "Herzschläge pro Minute: 50 im Schlaf, 72 in Ruhe, 120 nach dem Treppensteigen, 170 in höchster Not.", en: "Heartbeats per minute: 50 asleep, 72 at rest, 120 after climbing stairs, 170 in an emergency." } },
    beats: { type: "integer", min: 1, max: 6, default: 3, label: { de: "Schläge", en: "Beats" },
      describe: { de: "Wie viele Pieptöne vor dem Ende; bei langsamem Puls und einem Ende passen weniger in 4 s, dann werden es so viele, wie passen.", en: "How many beeps before the end; at a slow rate with an ending fewer fit into 4 s, then it plays as many as fit." } },
    pitch: { type: "number", min: 600, max: 1600, step: 10, default: 1000, unit: "Hz", label: { de: "Tonhöhe", en: "Pitch" },
      describe: { de: "Höhe des Pieptons: 700 Hz weich, 1000 Hz üblich, 1500 Hz hell und durchdringend.", en: "Pitch of the beep: 700 Hz soft, 1000 Hz usual, 1500 Hz bright and piercing." } },
    beep: { type: "number", min: 0.04, max: 0.2, step: 0.01, default: 0.09, unit: "s", label: { de: "Tonlänge", en: "Beep length" },
      describe: { de: "Dauer jedes Pieptons: 0,05 s ein knappes Ticken, 0,09 s üblich, 0,18 s ein langer Ton.", en: "Duration of each beep: 0.05 s a short tick, 0.09 s usual, 0.18 s a long tone." } },
    ending: { type: "choice", options: ["none", "flatline", "alarm"], default: "none", label: { de: "Ende", en: "Ending" },
      labels: { none: { de: "Keines", en: "None" }, flatline: { de: "Nulllinie", en: "Flatline" }, alarm: { de: "Alarm", en: "Alarm" } },
      describe: { de: "Was nach dem letzten Schlag kommt: nichts, ein Dauerton von 1,5 s (das Herz steht still) oder drei schnelle, höhere Warntöne.", en: "What comes after the last beat: nothing, a steady tone of 1.5 s (the heart has stopped) or three quick, higher warning tones." } },
    tone: { type: "choice", options: ["pure", "buzzy"], default: "pure", label: { de: "Klangfarbe", en: "Timbre" },
      labels: { pure: { de: "Rein", en: "Pure" }, buzzy: { de: "Schnarrend", en: "Buzzy" } },
      describe: { de: "Rein wie ein moderner Monitor, oder schnarrend mit Obertönen wie ein altes Gerät mit kleinem Lautsprecher.", en: "Pure like a modern monitor, or buzzy with overtones like an old device with a small speaker." } },
  },
  presets: {
    resting: { label: { de: "In Ruhe", en: "Resting" }, values: { bpm: 64, beats: 4 } },
    racing: { label: { de: "Rasend", en: "Racing" }, values: { bpm: 150, beats: 6, beep: 0.06, pitch: 1200 } },
    flatline: { label: { de: "Nulllinie", en: "Flatline" }, values: { bpm: 80, beats: 3, ending: "flatline" } },
    "old-ward": { label: { de: "Alte Station", en: "Old ward" }, values: { bpm: 70, pitch: 800, beep: 0.12, tone: "buzzy", ending: "alarm" } },
  },
  loop: false, maxSeconds: MAX,
  build(p) {
    const period = 60 / p.bpm, lead = 0.02, tail = 0.07;
    const ende = p.ending === "flatline" ? period + FLAT : p.ending === "alarm" ? period + (PULSES - 1) * PULSE_GAP + p.beep : 0;
    // As many beats as fit, with the ending after the last one
    let beats = p.beats;
    const length = (b: number) => lead + (b - 1) * period + (p.ending === "none" ? p.beep : ende) + tail;
    while (beats > 1 && length(beats) > MAX) beats--;
    const s = buffer(Math.min(MAX, length(beats)));
    // Each harmonic has its own oscillator, so none of them shares a phase
    const grund = new Osc("sine"), zwei = new Osc("sine"), drei = new Osc("sine");
    const ton = (at: number, seconds: number, hz: number, gain: number) => {
      const start = Math.round(at * RATE), n = Math.round((seconds + 0.06) * RATE);
      for (let i = 0; i < n && start + i < s.length; i++) {
        const t = i / RATE, an = Math.min(1, t / 0.004), aus = t < seconds ? 1 : Math.exp(-(t - seconds) / 0.008);
        let x = grund.next(hz);
        const h2 = zwei.next(2 * hz), h3 = drei.next(3 * hz);
        if (p.tone === "buzzy") x = 0.7 * x + 0.3 * h2 + 0.25 * h3;
        s[start + i] += x * an * aus * gain;
      }
    };
    for (let b = 0; b < beats; b++) ton(lead + b * period, p.beep, p.pitch, 1);
    const nach = lead + beats * period;
    if (p.ending === "flatline") ton(nach, FLAT, p.pitch, 0.85);
    // The alarm sits a fourth above the beat, so it reads as a warning and not as more beats
    if (p.ending === "alarm") for (let k = 0; k < PULSES; k++) ton(nach + k * PULSE_GAP, Math.min(p.beep, PULSE_GAP * 0.6), p.pitch * 4 / 3, 1);
    return s;
  },
});
