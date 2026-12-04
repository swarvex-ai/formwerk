// How the parts of a built asset sit together, measured before they are merged per material: each part a box, parts
// whose boxes touch (within TOUCH) belong together, and a group that does not reach the floor is loose ("floats").
// Boxes see gaps, not overlaps: a box is never smaller than its part, so a loose group is always really apart, but a
// slanted or round part can hide a gap inside its box. A report for agents who cannot see the render.
import { Box3, Vector3, type Object3D } from "three";
import { partsOf, type PartBox } from "./define";

/** Boxes closer than this touch (metres). */
export const TOUCH = 0.003;

export type Loose = { parts: number[]; material: string; box: Box3; gap: number; nearest: number };
export type Contacts = { parts: number; measured: boolean; loose: Loose[] };

const abstand = (a: Box3, b: Box3) => {
  const d = (lo1: number, hi1: number, lo2: number, hi2: number) => Math.max(0, lo2 - hi1, lo1 - hi2);
  return Math.hypot(d(a.min.x, a.max.x, b.min.x, b.max.x), d(a.min.y, a.max.y, b.min.y, b.max.y), d(a.min.z, a.max.z, b.min.z, b.max.z));
};

/** Loose groups of a built object (at rest). `measured` is false when the build moved its groups after adding parts:
 *  the recorded boxes then no longer show where the parts are, and nothing is reported. */
export function contactsOf(o: Object3D): Contacts {
  const teile: PartBox[] = partsOf(o), n = teile.length;
  if (!n) return { parts: 0, measured: false, loose: [] };
  o.updateMatrixWorld(true);
  const alle = new Box3(), welt = new Box3().setFromObject(o);
  for (const t of teile) alle.union(t.box);
  const s1 = alle.getSize(new Vector3()), s2 = welt.getSize(new Vector3());
  if (alle.min.distanceTo(welt.min) > 0.01 || s1.distanceTo(s2) > 0.01) return { parts: n, measured: false, loose: [] };
  const eltern = [...Array(n).keys()];
  const wurzel = (i: number): number => (eltern[i] === i ? i : (eltern[i] = wurzel(eltern[i])));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (abstand(teile[i].box, teile[j].box) <= TOUCH) eltern[wurzel(i)] = wurzel(j);
  const boden = new Set<number>();
  for (let i = 0; i < n; i++) if (teile[i].box.min.y <= TOUCH) boden.add(wurzel(i));
  const gruppen = new Map<number, number[]>();
  for (let i = 0; i < n; i++) if (!boden.has(wurzel(i))) gruppen.set(wurzel(i), [...(gruppen.get(wurzel(i)) ?? []), i]);
  const loose: Loose[] = [];
  for (const g of gruppen.values()) {
    const box = new Box3();
    for (const i of g) box.union(teile[i].box);
    let gap = box.min.y, nearest = -1;
    for (const i of g) for (let j = 0; j < n; j++) if (!g.includes(j)) { const d = abstand(teile[i].box, teile[j].box); if (d < gap) { gap = d; nearest = j; } }
    loose.push({ parts: g, material: teile[g[0]].material, box, gap, nearest });
  }
  return { parts: n, measured: true, loose };
}

const mm = (m: number) => Math.round(m * 1000);
/** One line per loose group: "wood #12, #13 (x …, y 517…547, z … mm): floats 41 mm from iron #3", or "… above the floor". */
export function contactLines(o: Object3D): string[] {
  const c = contactsOf(o);
  if (!c.measured) return c.parts ? ["not measured: the build moves its parts after adding them"] : [];
  const teile = partsOf(o);
  return c.loose.map((l) => {
    const namen = l.parts.slice(0, 4).map((i) => `#${i}`).join(", ") + (l.parts.length > 4 ? ` and ${l.parts.length - 4} more` : "");
    const wer = `${l.material} ${namen} (`;
    const wo = `x ${mm(l.box.min.x)}…${mm(l.box.max.x)}, y ${mm(l.box.min.y)}…${mm(l.box.max.y)}, z ${mm(l.box.min.z)}…${mm(l.box.max.z)} mm)`;
    const zu = l.nearest < 0 ? "above the floor" : `from ${teile[l.nearest].material} #${l.nearest}`;
    return `${wer}${wo}: floats ${mm(l.gap)} mm ${zu}`;
  });
}
