// Tests in the swarvex test pipeline and merge train: only what a contribution changes. SWARVEX_CHANGED lists the
// changed paths, one per line. If a contribution touches only single assets (their file, their reference images, their
// lines in the registries, docs), the tests check only those assets (FORMWERK_ONLY, tests/only.mjs); the checks across
// the whole catalogue and the build always run. The gallery's own screens (src/gallery/** except the files the test
// mode loads, and index.html) render a sample of the scenes instead of all of them: a broken page or canvas shows in
// any render. Anything else (shared code, contracts, materials, the test mode, tests, scripts, dependencies, a helper
// next to the assets) runs the full suite, and so does a run without SWARVEX_CHANGED (your own `npm test`, CI). The
// full suite also runs on GitHub after every merge.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const geaendert = (process.env.SWARVEX_CHANGED ?? "").split("\n").map((p) => p.trim()).filter(Boolean);
const ASSET = /^src\/(?:assets|surfaces|sprites|icons|sounds)\/[a-z0-9-]+\/([a-z0-9-]+)\.ts$/;
const BILD = /^tests\/scene\/baseline\/([a-z0-9-]+)(?:\.maps)?\.png$/;
const REGISTER = new Set(["src/index.ts", "src/assets/index.ts", "src/surfaces/index.ts", "src/surfaces/list.ts", "src/sprites/index.ts",
  "src/sprites/lib.ts", "src/icons/index.ts", "src/icons/lib.ts", "src/sounds/index.ts", "src/sounds/lib.ts"]);
const OHNE_TEST = /^(?:docs\/.*|[^/]+\.md)$/;
// The test mode (src/main.ts → test.ts) loads only these gallery files; the other screens never reach a scene render
const GALERIE = /^(?:index\.html|src\/gallery\/(?!(?:test|test-surface|test-speech|stage|viewer)\.ts$)[a-z0-9-]+\.ts)$/;
const STICHPROBE = ["barrel", "chair", "tree", "rock", "lantern", "planks"];

function idOf(p) {
  if (!existsSync(p)) return null;
  const m = /\bdefine(?:Asset|Surface|Sprite|Icon|Sound)\(\s*\{\s*id:\s*"([a-z0-9-]+)"/.exec(readFileSync(p, "utf8"));
  return m ? m[1] : null;
}

let voll = geaendert.length === 0 ? "no SWARVEX_CHANGED" : "";
const ids = new Set();
for (const p of geaendert) {
  const asset = ASSET.exec(p), bild = BILD.exec(p);
  // An asset file calls define<Kind>({ id: "…" }): new ones too, before their reference image exists, and ids that
  // differ from the file name (chest-sprite). A file without one next to the assets is a shared helper
  const id = asset && idOf(p);
  if (id) ids.add(id);
  else if (bild) ids.add(bild[1]);
  else if (GALERIE.test(p)) for (const s of STICHPROBE) ids.add(s);
  else if (!REGISTER.has(p) && !OHNE_TEST.test(p)) { voll = `${p} is shared`; break; }
}
const env = { ...process.env };
if (voll) console.log(`pipeline test: full suite (${voll})`);
else {
  env.FORMWERK_ONLY = ids.size ? [...ids].join(",") : "-";
  console.log(`pipeline test: only ${ids.size ? [...ids].join(", ") : "the catalogue-wide checks"} (from ${geaendert.length} changed paths)`);
}
const r = spawnSync("npm", ["test"], { stdio: "inherit", env });
// The changed models' measured numbers and how their parts sit together, for reviewers who cannot see the render
if (!voll) for (const id of ids) for (const art of ["budget", "contacts"]) {
  const datei = `tests/scene/out/${id}.${art}.txt`;
  if (existsSync(datei)) console.log(`\n${datei}:\n${readFileSync(datei, "utf8").split("\n").slice(0, 12).join("\n")}`);
}
process.exit(r.status ?? 1);
