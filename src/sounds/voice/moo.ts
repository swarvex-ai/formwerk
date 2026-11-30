import { buffer, LowPass, mixInto, RATE, semitones } from "../../core/audio";
import { rng } from "../../core/rng";
import { voice, type Mouth, type VoiceKey } from "../../core/voice";
import { defineSound } from "../define";

export const moo = defineSound({
  id: "moo", category: "voice",
  title: { de: "Muhen", en: "Cow moo" },
  description: {
    de: "Eine Kuh muht: ein tiefes Brummen mit geschlossenem Maul, das sich zu einem langen „muuh“ öffnet, in der Mitte etwas steigt und am Ende wieder sinkt und sich schließt. Vom ruhigen Muhen auf der Weide bis zum lauten Brüllen eines Bullen, mit einem hohen Kalb. Für Bauernhöfe, Weiden und Ställe.",
    en: "A cow mooing: a low hum with the mouth closed that opens into a long \"moo\", rises a little in the middle and falls and closes again at the end. From a calm moo in the pasture to the loud bellow of a bull, with a high calf. For farms, pastures and byres.",
  },
  params: {
    animal: { type: "choice", options: ["calf", "cow", "bull"], default: "cow", label: { de: "Tier", en: "Animal" },
      labels: { calf: { de: "Kalb", en: "Calf" }, cow: { de: "Kuh", en: "Cow" }, bull: { de: "Bulle", en: "Bull" } },
      describe: { de: "Welches Rind muht: ein Kalb höher und kürzer (um 240 Hz), eine Kuh tief (um 130 Hz), ein Bulle noch tiefer, voller und rauer (um 90 Hz).", en: "Which animal moos: a calf higher and shorter (about 240 Hz), a cow low (about 130 Hz), a bull lower still, fuller and rougher (about 90 Hz)." } },
    length: { type: "number", min: 0.8, max: 3, step: 0.05, default: 1.6, unit: "s", label: { de: "Länge", en: "Length" },
      describe: { de: "Wie lange das Muhen dauert, ohne Echo: 0,8 s ein kurzes Muhen, 1,6 s ein gewöhnliches, 3 s ein langes Rufen nach dem Kalb.", en: "How long the moo lasts, without echo: 0.8 s a short moo, 1.6 s an ordinary one, 3 s a long call for the calf." } },
    pitch: { type: "number", min: -6, max: 6, step: 1, default: 0, label: { de: "Tonhöhe (Halbtöne)", en: "Pitch (semitones)" },
      describe: { de: "Höher oder tiefer als üblich für das Tier, in Halbtönen: +4 eine junge Kuh, −4 eine alte, schwere Kuh.", en: "Higher or lower than usual for the animal, in semitones: +4 a young cow, −4 an old, heavy cow." } },
    urgency: { type: "number", min: 0, max: 1, step: 0.05, default: 0.3, label: { de: "Dringlichkeit", en: "Urgency" },
      describe: { de: "Wie dringend das Rind ruft: 0 ein ruhiges, leises Muhen beim Grasen, 0,5 ein Ruf über die Weide, 1 ein lautes, raues Brüllen (hungrig, nach dem Kalb, ein wütender Bulle).", en: "How urgently the animal calls: 0 a calm, soft moo while grazing, 0.5 a call across the pasture, 1 a loud, rough bellow (hungry, calling for the calf, an angry bull)." } },
    mouth: { type: "number", min: 0, max: 1, step: 0.05, default: 0.5, label: { de: "Maul", en: "Mouth" },
      describe: { de: "Wie weit das Maul aufgeht: 0 bleibt es zu und das Rind brummt nur „mmm“, 0,5 ein rundes „muuh“, 1 ein weit offenes „muoaah“.", en: "How wide the mouth opens: 0 it stays shut and the animal only hums \"mmm\", 0.5 a round \"moo\", 1 a wide-open \"moo-aah\"." } },
    distance: { type: "number", min: 0, max: 1, step: 0.05, default: 0, label: { de: "Entfernung", en: "Distance" },
      describe: { de: "Wie weit das Rind weg ist (nicht leiser, aber dumpfer mit Echo): 0 im Stall, 0,5 auf der Weide, 0,8 über das Tal.", en: "How far away the animal is (not quieter, but duller with an echo): 0 in the byre, 0.5 in the pasture, 0.8 across the valley." } },
  },
  presets: {
    grazing: { label: { de: "Beim Grasen", en: "Grazing" }, values: { urgency: 0.05, length: 1.2, mouth: 0.3 } },
    calf: { label: { de: "Kalb", en: "Calf" }, values: { animal: "calf", length: 1, urgency: 0.5 } },
    hungry: { label: { de: "Hungrig", en: "Hungry" }, values: { urgency: 0.75, length: 2.2, mouth: 0.8 } },
    "bull-bellow": { label: { de: "Brüllender Bulle", en: "Bellowing bull" }, values: { animal: "bull", urgency: 1, length: 2, mouth: 0.9 } },
    "far-pasture": { label: { de: "Weite Weide", en: "Far pasture" }, values: { distance: 0.8, urgency: 0.4 } },
  },
  loop: false, maxSeconds: 3.6,
  build(p, seed) {
    const r = rng(seed), u = p.urgency, d = p.distance, m = p.mouth
    const L = p.animal === "calf" ? p.length * 0.8 : p.length
    const base = semitones(p.animal === "calf" ? 240 : p.animal === "bull" ? 90 : 130, p.pitch)
    const top = base * semitones(1, 2 + 4 * u) // the middle of the moo rises 2 to 6 semitones
    // The mouth glides from the closed m through u to o or a, then closes again
    const wide: Mouth = m < 0.33 ? "m" : m < 0.66 ? "u" : "o"
    const widest: Mouth = m < 0.33 ? "m" : m < 0.75 ? "o" : "a"
    const keys: VoiceKey[] = [
      { t: 0, f0: base * 0.9, mouth: "m", voice: 0, breath: 0.05 },
      { t: 0.06 * L, f0: base, mouth: "m", voice: 0.55, breath: 0.05 },
      { t: 0.22 * L, f0: base * semitones(1, 1 + 2 * u), mouth: wide, voice: 0.9, breath: 0.08 },
      { t: 0.45 * L, f0: top, mouth: widest, voice: 1, breath: 0.1 + 0.2 * u },
      { t: 0.75 * L, f0: base * semitones(1, 1 + u), mouth: wide, voice: 0.85, breath: 0.12 + 0.2 * u },
      { t: 0.93 * L, f0: base * 0.85, mouth: m < 0.33 ? "m" : "u", voice: 0.4, breath: 0.15 },
      { t: L, f0: base * 0.8, mouth: "m", voice: 0, breath: 0.05 },
      { t: L + 0.05, f0: base * 0.8, mouth: "m", voice: 0, breath: 0 },
    ]
    const dry = voice(keys, r, {
      size: p.animal === "calf" ? 1.5 : p.animal === "bull" ? 2.6 : 2.2,
      open: 0.65 - 0.2 * u,
      jitter: 0.01 + 0.03 * u,
      shimmer: 0.03 + 0.06 * u,
      sub: 0.1 + 0.4 * u + (p.animal === "bull" ? 0.2 : 0),
      growl: 0.3 * u + (p.animal === "bull" ? 0.25 : 0),
      vibrato: 0.15,
      drive: 0.5 + 2 * u,
    })
    if (d === 0) return dry
    // Far away: air takes the highs (to about 1.5 kHz) and a soft echo comes back 0.15 to 0.35 s later
    const delay = Math.round((0.15 + 0.2 * d) * RATE), out = buffer(dry.length / RATE + 0.4 + 0.05)
    const cut = 12000 * (1500 / 12000) ** d, lp = [new LowPass(), new LowPass()], lpEcho = new LowPass()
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
