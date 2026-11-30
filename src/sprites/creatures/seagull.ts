import { Pixels, ramp, type Ramp } from "../../core/pixels";
import { defineSprite } from "../define";

const W = 16, H = 16;

export const seagull = defineSprite({
  id: "seagull", category: "creatures",
  title: { de: "Möwe", en: "Seagull" },
  description: {
    de: "Eine Möwe im Profil für Häfen, Strände und Küsten: steht, trippelt, schlägt mit den Flügeln und segelt. Silbermöwe mit grauem Rücken, Mantelmöwe mit schwarzem Rücken, kleine Dreizehenmöwe oder braun gefleckte junge Möwe. 16 × 16 Pixel.",
    en: "A seagull in profile for harbours, beaches and coasts: stands, walks, flaps its wings and glides. Herring gull with a grey back, black-backed gull, small kittiwake or a brown speckled young gull. 16 × 16 pixels.",
  },
  params: {
    bodyColour: { type: "color", default: "#f2f2ee", label: { de: "Körperfarbe", en: "Body colour" },
      describe: { de: "Farbe von Kopf, Brust und Bauch: erwachsene Möwen Weiß #f2f2ee, junge Möwe Graubraun #b8a68c.", en: "Colour of the head, the breast and the belly: adult gulls white #f2f2ee, young gull grey-brown #b8a68c." } },
    backColour: { type: "color", default: "#a8b4bc", label: { de: "Rückenfarbe", en: "Back colour" },
      describe: { de: "Farbe von Rücken und Flügeln: Silbermöwe Hellgrau #a8b4bc, Mantelmöwe Schiefergrau #3a3e46, junge Möwe Braun #8a7458.", en: "Colour of the back and the wings: herring gull light grey #a8b4bc, black-backed gull slate #3a3e46, young gull brown #8a7458." } },
    billColour: { type: "color", default: "#f0c43a", label: { de: "Schnabelfarbe", en: "Bill colour" },
      describe: { de: "Farbe des Schnabels: erwachsene Möwen Gelb #f0c43a, junge Möwe Schwarzgrau #3a3836.", en: "Colour of the bill: adult gulls yellow #f0c43a, young gull dark grey #3a3836." } },
    legColour: { type: "color", default: "#e8a8a0", label: { de: "Beinfarbe", en: "Leg colour" },
      describe: { de: "Farbe von Beinen und Füßen: Silbermöwe Rosa #e8a8a0, Dreizehenmöwe Schwarz #2a2a2e, Sturmmöwe Gelbgrün #c8c860.", en: "Colour of the legs and the feet: herring gull pink #e8a8a0, kittiwake black #2a2a2e, common gull yellow-green #c8c860." } },
    size: { type: "choice", options: ["small", "large"], default: "large", label: { de: "Größe", en: "Size" },
      labels: { small: { de: "Klein", en: "Small" }, large: { de: "Groß", en: "Large" } },
      describe: { de: "Eine kleine Möwe (Dreizehenmöwe) steht 9 Pixel hoch mit kurzem Schnabel, eine große (Silbermöwe) 11 Pixel mit kräftigem Schnabel; im Flug spannen die Flügel 11 oder 14 Pixel.", en: "A small gull (kittiwake) stands 9 pixels tall with a short bill, a large one (herring gull) 11 pixels with a heavy bill; in flight the wings span 11 or 14 pixels." } },
    wingtips: { type: "boolean", default: true, label: { de: "Schwarze Flügelspitzen", en: "Black wingtips" },
      describe: { de: "Schwarze Spitzen an Flügeln und Schwanz wie bei den meisten erwachsenen Möwen; aus für einfarbige Flügel.", en: "Black tips on the wings and the tail like most adult gulls have; off for plain wings." } },
    billSpot: { type: "boolean", default: true, label: { de: "Schnabelfleck", en: "Bill spot" },
      describe: { de: "Roter Fleck unten an der Schnabelspitze wie bei Silber- und Mantelmöwe; Dreizehen- und junge Möwen haben keinen.", en: "Red spot under the tip of the bill like herring and black-backed gulls have; kittiwakes and young gulls have none." } },
    mottled: { type: "boolean", default: false, label: { de: "Gefleckt", en: "Speckled" },
      describe: { de: "Dunkle Flecken auf Rücken und Flügeln wie bei einer jungen Möwe im ersten Jahr; aus für erwachsene Möwen.", en: "Dark speckles on the back and the wings like a first-year young gull has; off for adults." } },
  },
  presets: {
    herring: { label: { de: "Silbermöwe", en: "Herring gull" }, values: { size: "large", bodyColour: "#f2f2ee", backColour: "#a8b4bc", billColour: "#f0c43a", legColour: "#e8a8a0", wingtips: true, billSpot: true, mottled: false } },
    "black-backed": { label: { de: "Mantelmöwe", en: "Black-backed gull" }, values: { size: "large", backColour: "#3a3e46", legColour: "#e8a8a0", wingtips: false, billSpot: true } },
    kittiwake: { label: { de: "Dreizehenmöwe", en: "Kittiwake" }, values: { size: "small", backColour: "#b4bec6", legColour: "#2a2a2e", billColour: "#e8d050", wingtips: true, billSpot: false } },
    young: { label: { de: "Junge Möwe", en: "Young gull" }, values: { size: "large", bodyColour: "#b8a68c", backColour: "#8a7458", billColour: "#3a3836", legColour: "#c8a8a0", wingtips: false, billSpot: false, mottled: true } },
  },
  frame: { w: W, h: H },
  directions: ["left", "right"],
  animations: [
    { name: "idle", frames: 2, fps: 2, loop: true },
    { name: "walk", frames: 4, fps: 8, loop: true },
    { name: "fly", frames: 4, fps: 8, loop: true },
    { name: "glide", frames: 2, fps: 3, loop: true },
  ],
  grounded: true,
  build(p) {
    const k = ramp(p.bodyColour), r = ramp(p.backColour), s = ramp(p.billColour), l = ramp(p.legColour);
    const spitze = ramp("#2a2a30"), fleck = ramp("#d8402c");
    const gross = p.size === "large", boden = 14;
    const draw = (b: Pixels, x: number, y: number, c: Ramp["base"]) => { if (x >= 1 && x <= 14 && y >= 1 && y <= 14) b.set(x, y, c); };
    // Speckles on the back and the wings: only on pixels already drawn
    const flecken = (b: Pixels, pts: number[][]) => {
      if (p.mottled) pts.forEach(([x, y]) => { if (b.alpha(x, y)) draw(b, x, y, r.deep); });
    };
    const kopf = (b: Pixels, hx: number, hy: number) => {
      b.part(hx, hy, 4, 4, k, true);
      draw(b, hx + 2, hy + 1, spitze.base);
      // The bill: flat, two pixels long (three for the large gull) with a hooked tip; the spot sits under the tip
      const n = gross ? 3 : 2;
      for (let i = 0; i < n; i++) draw(b, hx + 4 + i, hy + 2, i === n - 1 ? s.dark : s.base);
      if (gross) draw(b, hx + 6, hy + 3, s.dark);
      if (p.billSpot) draw(b, hx + 4 + n - 2, hy + 3, fleck.base);
    };
    const stehend = (animation: string, f: number): Pixels => {
      const b = new Pixels(W, H);
      const laeuft = animation === "walk";
      // Walking bobs the body up one pixel on frames 2 and 4; standing, the head turns down a pixel on the second frame
      const dy = laeuft && f % 2 ? -1 : 0;
      const nick = animation === "idle" && f === 1 ? 1 : 0;
      const beinTop = gross ? 11 : 12;
      const schritt = laeuft ? [1, 0, -1, 0][f] : 0;
      [[6, schritt], [9, -schritt]].forEach(([x, sx]) => {
        for (let y = beinTop + dy; y < boden; y++) b.set(x + (y === boden - 1 ? sx : 0), y, l.dark);
        b.set(x + sx, boden, l.base); b.set(x + sx + 1, boden, l.base);
      });
      // Body: an oval, white below; the back and the folded wing lie on top and run back past the tail
      const cx = gross ? 7 : 7.5, cy = (gross ? 9 : 10.5) + dy, my = Math.round(cy);
      b.ellipse(cx, cy, gross ? 4.6 : 3.6, gross ? 2.6 : 2.1, k);
      const hinten = gross ? 2 : 3;
      for (let x = hinten; x <= (gross ? 10 : 9); x++) {
        const y = my - (gross ? 2 : 1) + (x < 5 ? 1 : 0);
        draw(b, x, y, r.light); draw(b, x, y + 1, x > hinten ? r.base : r.dark);
      }
      // Wing tips cross over the tail: black with a white dot, or the back colour
      const tip = p.wingtips ? spitze : r;
      draw(b, hinten - 1, my, tip.base); draw(b, hinten - 1, my - 1, tip.dark); draw(b, hinten, my, tip.dark);
      if (p.wingtips) draw(b, hinten - 1, my - 1, k.light);
      flecken(b, [[4, my - 1], [7, my - 2], [9, my - 1], [6, my]]);
      const hx = (gross ? 8 : 8), hy = (gross ? 3 : 5) + dy + nick;
      // A short white neck joins the head to the front of the body
      b.rect(hx + 1, hy + 3, 2, my - hy - 3 + 1, k.base);
      kopf(b, hx, hy);
      return b;
    };
    // In flight: tip height against the shoulder for wings up, level, down, level; gliding, the wings stay level
    const hub = gross ? [-6, -3, 6, -3] : [-5, -3, 5, -3];
    const fliegend = (animation: string, f: number): Pixels => {
      const b = new Pixels(W, H);
      const fliegt = animation === "fly";
      const cy = 8 + (fliegt ? [1, 0, -1, 0][f] : f), cx = 7;
      // Tail: a short white fan behind the body, black-tipped
      draw(b, 2, cy, k.base); draw(b, 2, cy + 1, k.dark); draw(b, 1, cy, p.wingtips ? spitze.base : k.dark);
      b.ellipse(cx, cy + 0.5, gross ? 4.5 : 3.6, 1.8, k);
      const hx = gross ? 9 : 8, hy = cy - 2;
      b.part(hx, hy, 3, 3, k, true);
      draw(b, hx + 2, hy, spitze.base);
      const n = gross ? 3 : 2;
      for (let i = 0; i < n; i++) draw(b, hx + 3 + i, hy + 1, i === n - 1 ? s.dark : s.base);
      if (p.billSpot) draw(b, hx + 3 + n - 1, hy + 2, fleck.base);
      // The near wing: a triangle from the shoulder (four pixels wide on the back) to its tip above, behind or
      // below the body; light along the leading edge, black at the tip
      const dy = fliegt ? hub[f] : -3, sx = cx + 1, sy = cy - 1;
      const tx = sx - (Math.abs(dy) > 4 ? 3 : gross ? 7 : 6);
      const m = Math.max(Math.abs(dy), sx - tx, 1);
      for (let i = 0; i <= m; i++) {
        const t = i / m, y = Math.round(sy + dy * t);
        const x0 = Math.round(sx - 4 + (tx - sx + 4) * t), x1 = Math.round(sx + (tx - sx) * t);
        const dick = Math.abs(dy) > 4 ? 1 : 2;
        for (let x = x0; x <= x1; x++) for (let j = 0; j < dick; j++) {
          const tipp = p.wingtips && t > 0.7;
          const c = tipp ? (j ? spitze.dark : spitze.base) : x === x1 && t < 1 ? r.light : j || x === x0 ? r.dark : r.base;
          draw(b, x, y + j, c);
        }
      }
      flecken(b, [[sx - 1, sy], [sx - 2, Math.round(sy + dy / 2)], [sx - 3, sy + 1]]);
      return b;
    };
    const rechts = (a: string, f: number) => (a === "fly" || a === "glide" ? fliegend(a, f) : stehend(a, f));
    return (a, d, f) => (d === "right" ? rechts(a, f) : rechts(a, f).mirrored());
  },
});
