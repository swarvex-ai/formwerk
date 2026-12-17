import { buffer, LowPass, mixInto, RATE, type Samples, semitones } from "../../core/audio";
import { rng } from "../../core/rng";
import { voice, type VoiceKey } from "../../core/voice";
import { defineSound } from "../define";

export const elephant = defineSound({
  id: "elephant", category: "voice",
  title: { de: "Elefant", en: "Elephant" },
  description: {
    de: "Ein Elefant ruft: ein schmetterndes, raues Trompeten durch den Rüssel, das hart einsetzt, steigt, hält und am Ende bricht, oder ein tiefes, schnurrendes Grollen aus der Kehle, oder beides nacheinander. Vom hohen Ruf eines Kalbs bis zum lauten Trompeten eines Bullen. Für Zoos, Zirkusse und die Savanne.",
    en: "An elephant calling: a blaring, rough trumpet through the trunk that starts hard, rises, holds and breaks at the end, or a deep, purring rumble from the throat, or both one after the other. From the high call of a calf to the loud trumpet of a bull. For zoos, circuses and the savannah.",
  },
  params: {
    call: { type: "choice", options: ["trumpet", "rumble", "both"], default: "trumpet", label: { de: "Ruf", en: "Call" },
      labels: { trumpet: { de: "Trompeten", en: "Trumpet" }, rumble: { de: "Grollen", en: "Rumble" }, both: { de: "Trompeten, dann Grollen", en: "Trumpet, then rumble" } },
      describe: { de: "Welchen Laut der Elefant macht: ein lautes Trompeten durch den Rüssel, ein tiefes Grollen aus der Kehle (zur Begrüßung in der Herde) oder erst das Trompeten und danach ein Grollen, wenn er sich beruhigt.", en: "Which sound the elephant makes: a loud trumpet through the trunk, a deep rumble from the throat (a greeting in the herd), or first the trumpet and then a rumble as it calms down." } },
    animal: { type: "choice", options: ["calf", "cow", "bull"], default: "cow", label: { de: "Tier", en: "Animal" },
      labels: { calf: { de: "Kalb", en: "Calf" }, cow: { de: "Elefantenkuh", en: "Cow" }, bull: { de: "Bulle", en: "Bull" } },
      describe: { de: "Welcher Elefant ruft: ein Kalb trompetet hoch und dünn (um 750 Hz), eine Elefantenkuh voll (um 470 Hz), ein Bulle tiefer, lauter und rauer (um 380 Hz); das Grollen liegt bei allen tief, beim Bullen am tiefsten.", en: "Which elephant calls: a calf trumpets high and thin (about 750 Hz), a cow full (about 470 Hz), a bull lower, louder and rougher (about 380 Hz); the rumble is low for all of them, lowest for the bull." } },
    length: { type: "number", min: 0.6, max: 2, step: 0.05, default: 1.2, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange das Trompeten dauert (das Grollen dauert 0,6 s plus vier Zehntel davon), ohne Echo: 0,6 s ein kurzer Stoß, 1,2 s ein gewöhnlicher Ruf, 2 s ein langer, wütender Ruf.", en: "How long the trumpet lasts (the rumble lasts 0.6 s plus four tenths of it), without echo: 0.6 s a short blast, 1.2 s an ordinary call, 2 s a long, angry call." } },
    pitch: { type: "number", min: -6, max: 6, step: 1, default: 0, label: { de: "Tonhöhe (Halbtöne)", en: "Pitch (semitones)" },
      describe: { de: "Höher oder tiefer als üblich für das Tier, in Halbtönen: +4 ein junger Elefant, −4 ein alter, schwerer Elefant.", en: "Higher or lower than usual for the animal, in semitones: +4 a young elephant, −4 an old, heavy elephant." } },
    excitement: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Aufregung", en: "Excitement" },
      describe: { de: "Wie aufgeregt der Elefant ist: 0 ein ruhiger Ruf (weicher, steigt kaum), 0,5 ein Ruf über die Ebene, 1 ein wütendes, alarmiertes Trompeten (höher, rauer, steigt stark).", en: "How excited the elephant is: 0 a calm call (softer, hardly rises), 0.5 a call across the plain, 1 an angry, alarmed trumpet (higher, rougher, rises steeply)." } },
    distance: { type: "number", min: 0, max: 1, step: 0.05, default: 0, label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit der Elefant weg ist (nicht leiser, aber dumpfer mit Echo): 0 direkt am Gehege, 0,5 über das Gelände, 0,8 weit über die Savanne.", en: "How far away the elephant is (not quieter, but duller with an echo): 0 right at the enclosure, 0.5 across the grounds, 0.8 far across the savannah." } },
  },
  presets: {
    trumpet: { label: { de: "Trompeten", en: "Trumpet" }, values: { call: "trumpet" } },
    "angry-bull": { label: { de: "Wütender Bulle", en: "Angry bull" }, values: { animal: "bull", excitement: 1, length: 1.8 } },
    calf: { label: { de: "Kalb", en: "Calf" }, values: { animal: "calf", length: 0.8, excitement: 0.6 } },
    rumble: { label: { de: "Grollen", en: "Rumble" }, values: { call: "rumble", excitement: 0.2 } },
    "trumpet-and-rumble": { label: { de: "Trompeten und Grollen", en: "Trumpet and rumble" }, values: { call: "both" } },
    "far-savannah": { label: { de: "Weite Savanne", en: "Far savannah" }, values: { distance: 0.8 } },
  },
  loop: false, maxSeconds: 4,
  build(p, seed) {
    const r = rng(seed), ex = p.excitement, d = p.distance, L = p.length
    const trumpet = p.call !== "rumble", rumble = p.call !== "trumpet"
    const calf = p.animal === "calf", bull = p.animal === "bull"
    const parts: { at: number; s: Samples; gain: number }[] = []
    let at = 0
    if (trumpet) {
      // The trumpet: a hard onset through the trunk, a rise of 1 to 5 semitones, a hold and a break downwards
      const peak = semitones(calf ? 750 : bull ? 380 : 470, p.pitch + 2 * ex)
      const top = peak * semitones(1, 1 + 4 * ex)
      const keys: VoiceKey[] = [
        { t: 0, f0: peak * 0.75, mouth: "u", voice: 0, breath: 0.3 },
        { t: 0.04 * L, f0: peak * 0.92, mouth: "ae", voice: 1, breath: 0.1 },
        { t: 0.3 * L, f0: top, mouth: "a", voice: 1, breath: 0.1 + 0.1 * ex },
        { t: 0.72 * L, f0: top * semitones(1, -1), mouth: "a", voice: 0.95, breath: 0.15 },
        { t: 0.9 * L, f0: peak * 0.62, mouth: "ae", voice: 0.45, breath: 0.4 },
        { t: L, f0: peak * 0.5, mouth: "u", voice: 0, breath: 0.12 },
        { t: L + 0.04, f0: peak * 0.5, mouth: "u", voice: 0, breath: 0 },
      ]
      const s = voice(keys, r, {
        size: calf ? 0.9 : bull ? 1.5 : 1.25,
        open: 0.38 - 0.08 * ex,
        jitter: 0.02 + 0.05 * ex,
        shimmer: 0.05 + 0.1 * ex,
        sub: 0.15 + 0.4 * ex + (bull ? 0.15 : 0),
        growl: 0.15 * ex + (bull ? 0.1 : 0),
        vibrato: 0.35,
        drive: 1.8 + 1.2 * ex,
      })
      parts.push({ at: 0, s, gain: 1 })
      at = s.length + Math.round(0.12 * RATE)
    }
    if (rumble) {
      // The rumble: a pulse of 14 to 30 Hz through a long, closed throat, heard as a purring growl that swells and fades
      const R = 0.6 + 0.4 * L, f = semitones(calf ? 30 : bull ? 14 : 18, p.pitch)
      const keys: VoiceKey[] = [
        { t: 0, f0: f * 0.9, mouth: "m", voice: 0, breath: 0.05 },
        { t: 0.25 * R, f0: f * 1.1, mouth: "u", voice: 1, breath: 0.08 },
        { t: 0.6 * R, f0: f, mouth: "o", voice: 0.9, breath: 0.1 },
        { t: R, f0: f * 0.85, mouth: "m", voice: 0, breath: 0.04 },
        { t: R + 0.05, f0: f * 0.85, mouth: "m", voice: 0, breath: 0 },
      ]
      const s = voice(keys, r, {
        size: calf ? 2.2 : bull ? 3.6 : 3,
        open: 0.6,
        jitter: 0.03,
        shimmer: 0.08,
        sub: 0.2,
        growl: 0.3 + 0.3 * ex,
        drive: 1.2 + ex,
      })
      parts.push({ at, s, gain: trumpet ? 0.7 : 1 })
    }
    const dry = buffer(Math.max(...parts.map((q) => (q.at + q.s.length) / RATE)))
    for (const q of parts) mixInto(dry, q.s, q.at, q.gain)
    if (d === 0) return dry
    // Far away: air takes the highs (to about 1.5 kHz) and a soft echo comes back 0.15 to 0.3 s later
    const delay = Math.round((0.15 + 0.15 * d) * RATE), out = buffer(dry.length / RATE + 0.3 + 0.05)
    const cut = 14000 * (1500 / 14000) ** d, lp = [new LowPass(), new LowPass()], lpEcho = new LowPass()
    mixInto(out, dry)
    const wet = new Float32Array(out.length)
    for (let i = 0; i < out.length; i++) {
      let y = i < dry.length ? dry[i] : 0
      for (const f of lp) y = f.run(y, cut)
      out[i] = y
      if (i >= delay) wet[i] = lpEcho.run(out[i - delay], cut * 0.6) * 0.4 * d
    }
    for (let i = delay; i < out.length; i++) out[i] += wet[i]
    return out
  },
});
