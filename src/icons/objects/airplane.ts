import { polygon, type Pt } from "../../core/vector";
import { area, defineIcon, dot, type Part } from "../define";
import { largest, turn } from "../shared";

export const airplane = defineIcon({
  id: "airplane", category: "objects",
  title: { de: "Flugzeug", en: "Airplane" },
  description: {
    de: "Ein Verkehrsflugzeug von oben: ein Rumpf mit Flügeln und Höhenleitwerk, nach oben oder schräg nach rechts oben gerichtet; für Flüge, Reisen, Flughafen und Flugmodus.",
    en: "An airliner seen from above: a fuselage with wings and a tailplane, pointing up or up to the right; for flights, travel, airports and flight mode.",
  },
  params: {
    heading: { type: "choice", options: ["up", "tilted"], default: "tilted", label: { de: "Richtung", en: "Heading" },
      labels: { up: { de: "Nach oben", en: "Up" }, tilted: { de: "Schräg", en: "Tilted" } },
      describe: { de: "Wohin die Nase zeigt: gerade nach oben, oder schräg nach rechts oben wie auf Schildern am Flughafen.", en: "Where the nose points: straight up, or up to the right as on airport signs." } },
    span: { type: "number", min: 0.7, max: 1, step: 0.05, default: 0.85, label: { de: "Spannweite", en: "Wingspan" },
      describe: { de: "Spannweite der Flügel als Anteil der Rumpflänge: 0,7 kurz wie ein Kampfjet, 0,85 wie ein Verkehrsflugzeug, 1 breit wie ein Segelflieger.", en: "Span of the wings as a share of the fuselage length: 0.7 short like a fighter jet, 0.85 like an airliner, 1 wide like a glider." } },
    sweep: { type: "number", min: 0, max: 35, step: 5, default: 25, label: { de: "Pfeilung", en: "Sweep" },
      describe: { de: "Wie weit die Flügel nach hinten gezogen sind, in Grad: 0 gerade wie bei einem Propellerflugzeug, 25 wie bei einem Verkehrsflugzeug, 35 stark gepfeilt.", en: "How far the wings sweep back, in degrees: 0 straight as on a propeller plane, 25 as on an airliner, 35 strongly swept." } },
    engines: { type: "number", min: 0, max: 4, step: 2, default: 2, label: { de: "Triebwerke", en: "Engines" },
      describe: { de: "Triebwerke vorn unter den Flügeln: 0 ohne, 2 wie bei den meisten Verkehrsflugzeugen, 4 wie bei einem Jumbo. Kurze Flügel haben bei kräftigem Strich nur für zwei Platz.", en: "Engines at the front under the wings: 0 none, 2 as on most airliners, 4 as on a jumbo jet. Short wings at a bold stroke only have room for two." } },
  },
  presets: {
    airliner: { label: { de: "Verkehrsflugzeug", en: "Airliner" }, values: { heading: "tilted", span: 0.85, sweep: 25, engines: 2 } },
    jumbo: { label: { de: "Jumbo", en: "Jumbo jet" }, values: { heading: "up", span: 0.9, sweep: 35, engines: 4 } },
    propeller: { label: { de: "Propellerflugzeug", en: "Propeller plane" }, values: { heading: "up", span: 1, sweep: 0, engines: 0, style: "filled" } },
  },
  build(p, pen) {
    const hw = pen.width / 2, tan = Math.tan((p.sweep * Math.PI) / 180);
    const flugzeug = (L: number): Part[] => {
      // Nose up at y = -L/2 around (12, 12). The fuselage is outlined with room for paper inside it at every stroke
      const r = Math.max(0.11 * L, hw + 0.75), y0 = 12 - L / 2, y1 = 12 + L / 2, n = 10, rumpf: Pt[] = [];
      for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n; rumpf.push([12 + r * Math.cos(a), y0 + r - r * Math.sin(a) * 1.4 + 0.4 * r]); }
      for (let i = 0; i <= n; i++) { const a = Math.PI + (Math.PI * i) / n; rumpf.push([12 + r * 0.8 * Math.cos(a), y1 - r * 0.8 - r * 0.8 * Math.sin(a)]); }
      const teile: Part[] = [area(polygon(...rumpf))];
      // Wings and tailplane are solid: as outlines they would be too narrow inside. Each starts in the middle of the
      // fuselage's stroke and sweeps back. The fuselage's sides taper from r behind the nose to 0.8 r at the tail
      const ya = y0 + 1.4 * r, ye = y1 - 0.8 * r, seite = (y: number) => r - 0.2 * r * Math.max(0, Math.min(1, (y - ya) / (ye - ya)));
      const fluegel = (y: number, halb: number, c0: number, c1: number): Pt[][] => [1, -1].map((s) => {
        const sp = halb - r, t = y + tan * sp;
        return [[12 + s * seite(y), y], [12 + s * halb, t], [12 + s * halb, t + c1], [12 + s * seite(y + c0), y + c0]] as Pt[];
      });
      const b = (p.span * L) / 2, yw = 12 - 0.12 * L, c0 = Math.max(0.26 * L, 3), c1 = Math.max(0.09 * L, pen.width * 0.7 + 0.9);
      for (const f of fluegel(yw, b, c0, c1)) teile.push(dot(polygon(...f)));
      const yt = y1 - 0.2 * L, bt = Math.max(0.2 * L, r + 2.4);
      for (const f of fluegel(yt, bt, Math.max(0.13 * L, 2), Math.max(0.06 * L, pen.width * 0.6 + 0.8))) teile.push(dot(polygon(...f)));
      // Engines hang in front of the wing's leading edge, each with clear paper to the fuselage and to its neighbour:
      // narrower slits close at 24 px. Short wings at a bold stroke have no room for four and show two
      const ew = Math.max(0.65, 0.04 * L), el = Math.max(2, 0.12 * L), frei = 2 * ew + 1, innen = r + hw + ew + 1;
      const vier = [Math.max(r + 0.38 * (b - r), innen)], zwei = [Math.max(r + 0.45 * (b - r), innen)];
      vier.push(Math.max(r + 0.72 * (b - r), vier[0] + frei));
      const orte = p.engines === 4 && vier[1] <= b - ew - 0.2 ? vier : p.engines > 0 ? zwei : [];
      for (const x of orte) for (const s of [1, -1]) {
        const y = yw + tan * (x - r), hinter = y + Math.max(0.15 * el, tan * ew + 0.3);
        teile.push(dot(polygon([12 + s * (x - ew), y - el * 0.85], [12 + s * (x + ew), y - el * 0.85], [12 + s * (x + ew), hinter], [12 + s * (x - ew), hinter])));
      }
      if (p.heading === "up") return teile;
      return teile.map((t) => t.shape.kind === "line" ? { ...t, shape: polygon(...turn(t.shape.points, 45)) } : t);
    };
    return largest(10, 30, pen, flugzeug);
  },
});
