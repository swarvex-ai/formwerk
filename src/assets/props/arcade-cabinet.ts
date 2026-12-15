import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Shape, SphereGeometry, Vector2 } from "three";
import { material } from "../../materials";
import { defineAsset, Parts } from "../define";
import { rounded } from "../shapes";

export const arcadeCabinet = defineAsset({
  id: "arcade-cabinet", category: "props",
  title: { de: "Spielautomat", en: "Arcade cabinet" },
  description: {
    de: "Ein aufrechter Spielautomat für Spielhallen, Kneipen, Kinos und Retro-Zimmer: ein hoher Kasten zwischen zwei Seitenwänden, oben ein leuchtendes Schild, darunter die Lautsprecher und der schräge Bildschirm, davor das Bedienfeld mit Joystick und Knöpfen für einen oder zwei Spieler und unten die Münztür mit leuchtenden Münzschlitzen.",
    en: "An upright arcade machine for arcades, pubs, cinemas and retro rooms: a tall cabinet between two side panels, a glowing marquee at the top, below it the speakers and the tilted screen, in front the control panel with a joystick and buttons for one or two players, and the coin door with glowing coin slots at the bottom.",
  },
  params: {
    width: { type: "number", label: { de: "Breite", en: "Width" }, min: 0.6, max: 0.8, step: 0.01, default: 0.66, unit: "m",
      describe: { de: "Breite des Automaten über die Seitenwände: 0,6 m ein schmaler Automat für einen Spieler, 0,66 m üblich, 0,8 m ein breiter Automat für zwei Spieler nebeneinander.", en: "Width of the machine across the side panels: 0.6 m a narrow machine for one player, 0.66 m usual, 0.8 m a wide machine for two players side by side." } },
    height: { type: "number", label: { de: "Höhe", en: "Height" }, min: 1.6, max: 1.95, step: 0.01, default: 1.78, unit: "m",
      describe: { de: "Höhe bis zur Oberkante des Schilds: 1,6 m ein niedriger Automat, 1,78 m üblich, 1,95 m ein hoher Automat mit großem Schild. Das Bedienfeld liegt immer etwa 0,9 m hoch.", en: "Height to the top of the marquee: 1.6 m a low machine, 1.78 m usual, 1.95 m a tall machine with a large marquee. The control panel always sits about 0.9 m high." } },
    depth: { type: "number", label: { de: "Tiefe", en: "Depth" }, min: 0.75, max: 0.95, step: 0.01, default: 0.85, unit: "m",
      describe: { de: "Tiefe von der Vorderkante des Bedienfelds bis zur Rückwand: 0,75 m schlank, 0,85 m üblich, 0,95 m ein tiefer Automat mit großer Bildröhre.", en: "Depth from the front edge of the control panel to the back: 0.75 m slim, 0.85 m usual, 0.95 m a deep machine with a large picture tube." } },
    tilt: { type: "number", label: { de: "Bildschirmneigung", en: "Screen tilt" }, min: 5, max: 20, step: 1, default: 12, unit: "°",
      describe: { de: "Wie weit der Bildschirm nach hinten geneigt ist: 5° fast senkrecht, 12° üblich, 20° stark geneigt für einen Spieler, der nah davor steht.", en: "How far the screen leans back: 5° nearly upright, 12° usual, 20° steeply tilted for a player standing close." } },
    players: { type: "choice", label: { de: "Spieler", en: "Players" }, options: ["1", "2"], default: "2",
      labels: { "1": { de: "Ein Spieler", en: "One player" }, "2": { de: "Zwei Spieler", en: "Two players" } },
      describe: { de: "Wie viele Spieler zugleich spielen: ein Joystick mit Knöpfen in der Mitte des Bedienfelds, oder zwei nebeneinander, je einer links und rechts.", en: "How many people play at once: one joystick with its buttons in the middle of the control panel, or two side by side, one at the left and one at the right." } },
    buttons: { type: "number", label: { de: "Knöpfe", en: "Buttons" }, min: 1, max: 6, step: 1, default: 3,
      describe: { de: "Feuerknöpfe neben jedem Joystick: 1 für ein einfaches Spiel, 3 üblich, 6 in zwei Reihen für ein Kampfspiel.", en: "Fire buttons beside each joystick: 1 for a simple game, 3 usual, 6 in two rows for a fighting game." } },
    colour: { type: "color", label: { de: "Seitenwände", en: "Side panels" }, default: "#c23a2b",
      describe: { de: "Farbe der lackierten Seitenwände: Rot #c23a2b, Schwarz #222326, Blau #2b4fa0, Holzbraun #6b4a2e.", en: "Colour of the painted side panels: red #c23a2b, black #222326, blue #2b4fa0, wood brown #6b4a2e." } },
    marquee: { type: "color", label: { de: "Schild und Knöpfe", en: "Marquee and buttons" }, default: "#ffb43a",
      describe: { de: "Leuchtfarbe des Schilds oben, der Münzschlitze, der Knöpfe und der Joystickkugel: Orange #ffb43a, Gelb #ffe14a, Pink #ff4fa3.", en: "Glow colour of the marquee at the top, the coin slots, the buttons and the joystick ball: orange #ffb43a, yellow #ffe14a, pink #ff4fa3." } },
    screen: { type: "color", label: { de: "Bildschirm", en: "Screen" }, default: "#3fd0ff",
      describe: { de: "Leuchtfarbe des Bildschirms: Cyan #3fd0ff, Grün wie ein alter Monitor #5cff7a, Violett #a070ff.", en: "Glow colour of the screen: cyan #3fd0ff, green like an old monitor #5cff7a, violet #a070ff." } },
  },
  presets: {
    classic: { label: { de: "Klassiker", en: "Classic" }, values: { players: "1", buttons: 1, width: 0.62, colour: "#6b4a2e", marquee: "#ffe14a", screen: "#5cff7a" } },
    fighter: { label: { de: "Kampfspiel", en: "Fighting game" }, values: { width: 0.76, height: 1.9, buttons: 6, colour: "#222326", marquee: "#ff4fa3" } },
    "pub-machine": { label: { de: "Kneipenautomat", en: "Pub machine" }, values: { height: 1.62, depth: 0.78, tilt: 18, colour: "#2b4fa0" } },
  },
  physics: { body: "static", collider: "box" },
  budget: { triangles: 5000, drawCalls: 5 },
  build(p) {
    // Five draw calls: painted side panels, the black cabinet, steel fittings, the glowing screen and the glowing marquee.
    // Mostly a hollow chipboard box around the monitor: about 160 kg per cubic metre
    const seite = material("paint", p.colour, 1, 160), dunkel = material("plastic", "#1b1c1f", 1, 160), stahl = material("metal", "#a8abb0");
    const bild = material("glow", p.screen), licht = material("glow", p.marquee);
    const t = new Parts();
    const W = p.width, H = p.height, D = p.depth, zf = D / 2, zb = -D / 2, sw = 0.019, iw = W - 2 * sw;
    const ta = (p.tilt * Math.PI) / 180;

    // The side profile (z, y): the lower front set back 10 cm, the control panel jutting out to the front edge at 0.9 m
    // and sloping back, the tilted screen face, the upright speaker panel, the marquee leaning forward, and the back
    // with a bevelled top edge
    const yc = 0.9, cd = 0.3, zc = zf - cd, yc2 = yc + 0.05, mh = Math.min(0.26, 0.16 + 0.3 * (H - 1.6));
    const L = Math.min(0.52, H - mh - 0.06 - yc2), zs = zc - L * Math.sin(ta), ys = yc2 + L * Math.cos(ta), ym = H - mh;
    const prof: [number, number][] = [[zb, 0], [zf - 0.1, 0], [zf - 0.1, yc - 0.12], [zf, yc - 0.12], [zf, yc], [zc, yc2],
      [zs, ys], [zs, ym], [zs + 0.06, H], [zb + 0.14, H], [zb, H - 0.3]];
    const platte = (pts: [number, number][], w: number, x: number) =>
      new ExtrudeGeometry(new Shape(pts.map(([z, y]) => new Vector2(-z, y))), { depth: w, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x, 0, 0);
    // The black cabinet between the side panels, and the two side panels 2 cm proud of it at the front
    t.add(dunkel, platte(prof, iw, -iw / 2));
    const aus: [number, number][] = prof.map(([z, y], i) => [i === 0 || i >= 9 ? z : z + 0.02, y]);
    for (const s of [-1, 1]) t.add(seite, platte(aus, sw, s > 0 ? iw / 2 : -W / 2));

    // A point on a sloped face: u along the face from (z0, y0) at angle ang from the vertical, lifted along its normal
    const auf = (z0: number, y0: number, ang: number, u: number, lift: number): [number, number] =>
      [y0 + u * Math.cos(ang) + lift * Math.sin(ang), z0 - u * Math.sin(ang) + lift * Math.cos(ang)];

    // The screen: a black bezel on the tilted face with the glowing picture inset in it, 4:3
    {
      const bh = L - 0.04, [y, z] = auf(zc, yc2, ta, L / 2, 0.004);
      t.add(dunkel, rounded(iw - 0.04, bh, 0.008, 0.003).rotateX(-ta).translate(0, y, z));
      const ph = Math.min(bh - 0.08, (iw - 0.14) * 0.75), [y2, z2] = auf(zc, yc2, ta, L / 2, 0.0085);
      t.add(bild, new BoxGeometry(ph / 0.75, ph, 0.002).rotateX(-ta).translate(0, y2, z2));
    }

    // The speaker panel between screen and marquee: two round steel grilles when there is room
    const sp = ym - ys;
    if (sp >= 0.09) for (const s of [-1, 1]) t.add(stahl, new CylinderGeometry(Math.min(0.06, sp / 2 - 0.015), Math.min(0.06, sp / 2 - 0.015), 0.006, 16)
      .rotateX(Math.PI / 2).translate(s * iw * 0.28, (ys + ym) / 2, zs + 0.003));

    // The marquee: a glowing panel on the face that leans forward, framed by a black lip at its top and bottom
    {
      const ma = Math.atan2(0.06, mh), ml = Math.hypot(0.06, mh) - 0.04, [y, z] = auf(zs, ym, -ma, (ml + 0.04) / 2, 0.003);
      t.add(licht, new BoxGeometry(iw - 0.03, ml, 0.004).rotateX(ma).translate(0, y, z));
    }

    // The control panel: a black deck on the slope, wider than the cabinet, with a steel front rail
    const pa = Math.atan2(yc2 - yc, cd), pl = Math.hypot(cd, yc2 - yc);
    {
      const [y, z] = auf(zf, yc, Math.PI / 2 - pa, pl / 2, 0.012);
      t.add(dunkel, rounded(W + 0.06, 0.024, pl + 0.02, 0.006).rotateX(pa).translate(0, y, z));
      t.add(stahl, rounded(W + 0.06, 0.12, 0.012, 0.004, 0, yc - 0.06, zf + 0.006));
    }
    // A point on the deck surface: d back from its front edge, x across, lifted h above it
    const deck = (x: number, d: number, h: number): [number, number, number] => {
      const [y, z] = auf(zf, yc, Math.PI / 2 - pa, d, 0.024 + h);
      return [x, y, z];
    };

    // Per player: a joystick (steel shaft, glowing ball) at the left and the fire buttons in rows of three at the right,
    // and a small steel start button behind them
    const centres = p.players === "2" ? [-W / 4, W / 4] : [0];
    const n = Math.round(p.buttons), reihen = n > 3 ? 2 : 1, proReihe = Math.ceil(n / reihen);
    for (const cx of centres) {
      const jx = cx - 0.07, [, jy, jz] = deck(jx, 0.13, 0);
      t.add(dunkel, new CylinderGeometry(0.03, 0.03, 0.006, 16).rotateX(pa).translate(jx, jy, jz));
      const [, sy, sz] = deck(jx, 0.13, 0.04);
      t.add(stahl, new CylinderGeometry(0.006, 0.006, 0.08, 8).rotateX(pa).translate(jx, sy, sz));
      const [, by, bz] = deck(jx, 0.13, 0.09);
      t.add(licht, new SphereGeometry(0.018, 12, 8).translate(jx, by, bz));
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / proReihe), c = i % proReihe;
        const [bx, ky, kz] = deck(cx + c * 0.04, reihen === 2 ? 0.1 + r * 0.05 : 0.13, 0.006);
        t.add(licht, new CylinderGeometry(0.014, 0.014, 0.012, 14).rotateX(pa).translate(bx, ky, kz));
      }
      const [stx, sty, stz] = deck(cx, 0.25, 0.003);
      t.add(stahl, new CylinderGeometry(0.009, 0.009, 0.006, 12).rotateX(pa).translate(stx, sty, stz));
    }

    // The coin door on the lower front: a steel plate with two glowing coin slots and a lock below them
    {
      const dw = Math.min(0.3, iw - 0.1), dh = 0.34, dy = 0.42, z0 = zf - 0.1;
      t.add(stahl, rounded(dw, dh, 0.012, 0.004, 0, dy, z0 + 0.006));
      for (const s of [-1, 1]) {
        t.add(licht, rounded(0.05, 0.07, 0.008, 0.003, s * dw * 0.25, dy + 0.07, z0 + 0.014));
        t.add(dunkel, new BoxGeometry(0.004, 0.035, 0.004).translate(s * dw * 0.25, dy + 0.07, z0 + 0.019));
      }
      t.add(dunkel, new CylinderGeometry(0.012, 0.012, 0.008, 12).rotateX(Math.PI / 2).translate(0, dy - 0.07, z0 + 0.016));
    }
    return t.group();
  },
});
