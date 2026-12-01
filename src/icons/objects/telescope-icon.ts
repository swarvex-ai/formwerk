import { line, polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, stroke, type Part } from "../define";
import { CLEAR, largest, turn } from "../shared";

export const telescopeIcon = defineIcon({
  id: "telescope-icon", category: "objects",
  title: { de: "Fernrohr", en: "Telescope" },
  description: {
    de: "Ein Fernrohr für Sterne, Astronomie, Beobachten und Entdecken: ein schräg zum Himmel gerichtetes Rohr, das zum Objektiv hin weiter wird, auf einem Dreibein, auf einer Säule oder als ausziehbares Fernrohr in der Hand.",
    en: "A telescope for stars, astronomy, observing and discovery: a tube pointed up at the sky that widens towards the objective, on a tripod, on a pillar, or as a handheld spyglass with drawtubes.",
  },
  params: {
    tilt: { type: "number", min: 15, max: 45, step: 5, default: 30, label: { de: "Neigung", en: "Tilt" },
      describe: { de: "Wie steil das Rohr zum Himmel zeigt, in Grad über der Waagerechten: 15 fast flach zum Horizont, 30 üblich, 45 steil nach oben.", en: "How steeply the tube points at the sky, in degrees above level: 15 almost flat to the horizon, 30 usual, 45 steeply up." } },
    mount: { type: "choice", options: ["tripod", "pillar", "none"], default: "tripod", label: { de: "Stativ", en: "Mount" },
      labels: { tripod: { de: "Dreibein", en: "Tripod" }, pillar: { de: "Säule", en: "Pillar" }, none: { de: "Ohne (Handfernrohr)", en: "None (spyglass)" } },
      describe: { de: "Ein Dreibein mit gespreizten Beinen, eine Säule mit breitem Fuß wie in einer Sternwarte, oder kein Stativ: dann ist es ein Handfernrohr mit ausziehbaren Abschnitten.", en: "A tripod with splayed legs, a pillar with a broad foot as in an observatory, or no mount: then it is a handheld spyglass with drawtubes." } },
    aperture: { type: "number", min: 0, max: 1, step: 0.25, default: 0.5, label: { de: "Öffnung", en: "Aperture" },
      describe: { de: "Wie weit das Rohr zum Objektiv hin wird: 0 gleich dick wie am Okular, 0,5 üblich, 1 ein weites Objektiv, anderthalbmal so dick wie das Okularende.", en: "How much the tube widens towards the objective: 0 as thick as at the eyepiece, 0.5 usual, 1 a wide objective, one and a half times the eyepiece end." } },
    shield: { type: "boolean", default: true, label: { de: "Taukappe", en: "Dew shield" },
      describe: { de: "Ein breiterer Ring vorn am Objektiv, der Tau und Streulicht abhält.", en: "A wider ring at the front of the objective that keeps off dew and stray light." } },
  },
  presets: {
    stargazer: { label: { de: "Sternengucker", en: "Stargazer" }, values: { mount: "tripod", tilt: 35 } },
    observatory: { label: { de: "Sternwarte", en: "Observatory" }, values: { mount: "pillar", aperture: 1, tilt: 40 } },
    spyglass: { label: { de: "Handfernrohr", en: "Spyglass" }, values: { mount: "none", shield: false, aperture: 0.25, tilt: 20 } },
  },
  build(p, pen) {
    const hw = pen.width / 2, hand = p.mount === "none";
    const fernrohr = (L: number): Part[] => {
      // Level and y down: the eyepiece end at x = 0, the objective at x = L, then turned up by the tilt about the origin
      const hoch = (pts: Pt[]) => turn(pts, -p.tilt, [0, 0]);
      const r0 = Math.max(0.1 * L, (pen.width + CLEAR + 1) / 2 + (hand ? 1.5 : 0)), r1 = r0 * (1 + 0.5 * p.aperture);
      const r = (x: number) => r0 + ((r1 - r0) * x) / L;
      // The tube up to the shield (when there is one). The shield is a solid, wider ring at the front: with paper
      // inside, so short a ring would pinch it to specks at 24 px
      const s = p.shield ? Math.max(0.14 * L, pen.width + 0.8) : 0, sr = r1 + Math.max(0.9, 0.06 * L), xs = L - s;
      // A spyglass's main tube starts behind two drawtubes, each long enough for clear paper inside
      const b = Math.max(0.2 * L, pen.width + CLEAR + 1.2), x0 = hand ? b + Math.max(0.2 * L, pen.width + CLEAR + 1.2) : 0;
      const teile: Part[] = [area(polygon(...hoch([[x0, -r(x0)], [xs, -r(xs)], [xs, r(xs)], [x0, r(x0)]])))];
      if (p.shield) teile.push(dot(polygon(...hoch([[xs, -sr], [L, -sr], [L, sr], [xs, sr]]))));
      if (hand) {
        // A spyglass: behind the main tube two drawtubes, each a step narrower and still with clear paper inside
        const d = Math.min(0.75, (r0 - (pen.width + CLEAR + 1) / 2) / 2);
        teile.push(area(polygon(...hoch([[b, -(r0 - d)], [x0, -(r0 - d)], [x0, r0 - d], [b, r0 - d]]))));
        teile.push(area(polygon(...hoch([[0, -(r0 - 2 * d)], [b, -(r0 - 2 * d)], [b, r0 - 2 * d], [0, r0 - 2 * d]]))));
      } else {
        // The eyepiece: a short stub at the back end
        teile.push(stroke(line(...hoch([[-0.12 * L, 0], [0, 0]]))));
      }
      if (hand) return teile;
      // The mount: a short neck under the tube's balance point (kept clear of the shield's back corner), then the legs
      // or the pillar down to the floor
      const xz = Math.min(0.45 * L, L - s - (pen.width + CLEAR + 0.6) / Math.cos((p.tilt * Math.PI) / 180));
      const [zapfen] = hoch([[xz, r(xz) + hw]]), [ende] = hoch([[0, r0 + hw]]);
      const nabe: Pt = [zapfen[0], zapfen[1] + Math.max(0.1 * L, pen.width + 1)];
      const boden = Math.max(nabe[1] + 0.4 * L, ende[1] + pen.width + CLEAR + 0.12 * L);
      teile.push(stroke(line(zapfen, nabe)));
      if (p.mount === "tripod") {
        const spreiz = 0.26 * L;
        teile.push(stroke(line([nabe[0] - spreiz, boden], nabe, [nabe[0] + spreiz, boden])));
        teile.push(stroke(line(nabe, [nabe[0], boden])));
      } else {
        const fuss = 0.22 * L;
        teile.push(stroke(line(nabe, [nabe[0], boden])));
        teile.push(stroke(line([nabe[0] - fuss, boden], [nabe[0] + fuss, boden])));
      }
      return teile;
    };
    return largest(8, 30, pen, fernrohr);
  },
});
