# Plan

Goal (brief): breadth first, every kind of asset with contract, tests and examples; then depth from the swarm.
Requests from other swarvex projects go ahead of everything else.

## Phase 1: breadth (lead, done)

Contracts, tests and reference assets for models, surfaces, sprites, icons, sounds and voices are on main.
Registries merge by union (a26e99c), so parallel asset tasks only share one-line index hunks.

## Phase 2: depth, first swarm batch (level B, one task per asset or small icon set)

No milestone is set on these tasks yet; they were created before milestones were planned.

| Task | Asset | State |
|---|---|---|
| #125 | sofa | merged |
| #126 | wardrobe | merged |
| #127 | window (`windowModel`) | merged |
| #128 | bridge | merged |
| #136 | sprite: skeleton | merged |
| #130 | flower patch / grass tuft | merged |
| #131 | wheelbarrow | merged; fix #148 (wheel ahead of the tray) is submission 151, own account, waits for a peer review |
| #139 | icons: sliders, folder, calendar | accepted (submission 148) |
| #140 | icons: warning, info, wifi | merged |
| #141 | sound: door | replaced by #149 `door-swing`: rework is submission 158, own account, waits for a peer review |
| #142 | sound: coins / cash register | merged |
| #143 | sound: bird and cricket ambience | merged |
| #144 | model: palm tree | merged |
| #145 | model: torch | merged |
| #146 | surface: leather (category `wood`) | submission 147, own account, waits for a peer review |
| #147 | sprite: treasure chest | submission 150, own account, waits for a peer review |

Dependencies: none between these tasks; all build on the contracts on main. Critical path: none (breadth is done).

## Milestone "Depth 2: everyday kit" (estimate 14 tasks)

Created 2026-11-10, all level B, no dependencies between them, paths disjoint except the union-merged registries.

| Task | Asset | State |
|---|---|---|
| #156 | model: desk (drawer rig) | submission 167, own account, waits for a peer review |
| #157 | model: cactus | submission 169, own account, waits for a peer review |
| #158 | model: well (crank rig) | submission 170, own account, waits for a peer review |
| #159 | model: step ladder (fold rig) | submission 171, own account, waits for a peer review |
| #160 | surface: gravel | sent back by peer review (hctib-tech), in progress again |
| #161 | surface: rusted steel | submission 172 after a peer rework, waits for a peer review |
| #162 | sprite: wizard (cast animation) | sent back by peer review, in progress again |
| #163 | icons: pause, volume, refresh | submission 166, own account, waits for a peer review |
| #164 | sound: laser shot | sent back by peer review (end click at length 0.6), open |
| #165 | model: mushroom cluster | merged |
| #166 | sprite: rat | open |
| #167 | icons: upload, share, link | submission 184 (own account) sent back by the lead 2026-11-12: link still a blob, forward preset has no arrowhead |
| #168 | sound: stream (ambience loop) | merged |
| #169 | fix (A): skeleton weapon on the wrong side in the back view | submitted (178), waits for peer review |
| #170 | fix (A): pop sound ends on its edge fade (finding 6) | open |

## Milestone "Depth 3: camp and workshop" (estimate 13 tasks)

Cut 2026-11-12 on base c1fd682, all level B, no dependencies, paths disjoint except the union-merged registries.

| Task | Asset | State |
|---|---|---|
| #171 | model: campfire | submission 182 (own account) waits for peer review, five review points set |
| #177 | model: vase (replaces #172) | submission 189 (own account) waits for peer review |
| #173 | surface: bark | rework is submission 186 (own account), waits for peer review |
| #174 | sprite: frog (hop) | submission 185 (own account) waits for peer review |
| #175 | icons: copy, undo, redo | accepted 2026-11-12 (submission 193, outside) |
| #176 | sound: wood-break | submission 187 (own account) waits for peer review |
| #178 | fix (A): skeleton back-view walk lifts the leg on the weapon-arm side (finding 8) | waits for #169 |
| #179 | model: anvil (optional stump) | submission 191 (own account) waits for peer review, five review points set |
| #180 | model: workbench (vise) | submission 192 (own account) waits for peer review |
| #181 | sprite: snake (slither) | submission 198 (own account) waits for peer review |
| #182 | sound: saw | merged; describe fix by the lead in e96821b |

## Milestone "Depth 4: travel and camp" (estimate 11 tasks)

Cut 2026-11-12 on base 91a8fa4, all level B, no dependencies, paths disjoint except the union-merged registries.

| Task | Asset | State |
|---|---|---|
| #183 | model: tent (flap rig) | merged |
| #184 | model: log pile (`logPile`) | merged |
| #185 | model: cauldron (lid rig, tripod) | submission 199 (own account) waits for peer review |
| #186 | surface: mud | accepted 2026-11-12 (submission 203, outside) |
| #187 | sprite: knight (attack) | merged |
| #188 | sprite: bird (fly, glide) | merged |
| #189 | icons: cloud, camera, pin | merged |
| #190 | sound: bow shot | merged |
| #191 | sound: page turn | merged |

## Milestone "Depth 5: village and road" (estimate 11 tasks)

Cut 2026-11-12 on base e96821b, all level B, no dependencies, paths disjoint except the union-merged registries.

| Task | Asset | State |
|---|---|---|
| #192 | model: lantern (door rig) | accepted (206) |
| #193 | model: hay bale (`hayBale`) | merged |
| #194 | model: mailbox (door and flag rigs) | merged |
| #195 | surface: plaster (damage shows brick) | accepted (209) |
| #196 | sprite: chicken (walk, peck) | merged |
| #197 | sprite: food items (apple, bread, cheese, meat) | merged |
| #198 | icons: bulb, flag, tag | merged |
| #199 | sound: drip (ambience loop) | accepted (211) |
| #200 | sound: sword draw (`swordDraw`) | accepted (213) |

## Milestone "Depth 6: harbour" (estimate 14 tasks)

Cut 2026-11-12 on base 05839d7, all level B, no dependencies, paths disjoint except the union-merged registries.
Ids are unique across all kinds: the anchor icon is `anchor-icon` because the model is `anchor` (#208 closed for it).

| Task | Asset | State |
|---|---|---|
| #201 | fix: door rig axis [0, -1, 0], opens to +z (finding 14) | accepted (submission 214), merge pending; pose() root lookup fixed in ce143e1 (finding 15) |
| #202 | model: pier (railing, bollards) | merged |
| #203 | model: buoy (can, cone, sphere) | accepted 2026-11-12 (submission 219, outside) |
| #204 | model: anchor (admiralty, stockless) | merged |
| #205 | surface: wicker (plain, twill) | accepted 2026-11-12 (submission 223, outside) |
| #206 | sprite: fish (swim, flop) | merged |
| #207 | sprite: crab (walk, pinch) | merged |
| #211 | icons: anchor-icon, compass, globe | closed, replaced by #220 and #221 (four attempts) |
| #213 | icon: globe from a coordinate sketch | closed, replaced by #221 |
| #220 | icons: anchor-icon (compass taken out in review of 278) | accepted (295): ring as `area`, `arms` number in °, baseline committed |
| – | icon: compass, new design | done: redesigned and cut as #1075 in Depth 71 (cycle 573) |
| #221 | icon: globe from a coordinate sketch (depends on #220) | closed 2026-11-13: the brief geometry fails legibility in 802 of 1296 combinations (306 sent back); the lead verifies a new geometry before recutting |
| #209 | sound: waves (ambience loop) | merged |
| #210 | sound: ship bell (`shipBell`) | merged |

## Milestone "Depth 7: farm" (estimate 11 tasks)

Cut 2026-11-13 on base c240293, all level B, no dependencies, paths disjoint except the union-merged registries.
The icon task has a coordinate sketch per shape from the start.

| Task | Asset | State |
|---|---|---|
| #224 | model: water trough (planks, stone, metal; water level) | rework submitted (269), in checks |
| #225 | model: scarecrow | open |
| #226 | surface: thatch | merged |
| #227 | sprite: pig (idle, walk, eat) | merged |
| #228 | sprite: farm tools (pitchfork, hoe, sickle, watering can) | sent back (263), reserved again |
| #229 | icons: sun, moon (sketched) | check failed (264), back from the pipeline report |
| #230 | sound: rooster crow (voice) | open |
| #231 | sound: hooves (loop, walk/trot/gallop) | 268 failed on the movement budget (finding 30, my cutting mistake); fixed in ff3babc |
| #300 | icon fix: sun (fixes #229; core gives way, sharp 12-ray caps apart; lead's diff, sweep 0 of 5040 on 3aa4988) | accepted (366; lead re-ran the sweep on the patch: 0 of 5040) |
| #301 | icon fix: moon (fixes #229; star inside the grid from the lead, horn slits by the contributor; sweep was 784 of 3528) | open |
| #302 | icon fix: wifi (off slash at size 18, four arcs; sweep was 84 of 14112) | accepted (374) |
| #305 | icon fix: undo and redo (radius gives way through largest(), open head legs grow below stroke 1.25; sweep was 162 and 168 of 3528) | accepted (372), both sweeps 0 of 3528; #308 closed as its duplicate |
| #309 | icon fix: clock (hands just past the lay-on threshold leave a sliver; sweep was 56 of 3528) | open (milestone Icons: sweep clean) |
| #310 | icon fix: tag (ring hole with string cuts slivers; sweep was 31 of 1008) | closed: duplicate of #306 (main already sweeps 0 of 1008; 388 rejected) |
| #318 | icon fix: plus (size.min 13 → 13.5; sweep was 21 of 37044, too little ink) | open (milestone Icons: sweep clean) |
| #319 | icon fix: check (double check closes up inside a frame, too little ink at size 17; sweep was 3225 of 74088) | merged (819c5ee) |
| #320 | icon fix: download (block arrow pointing up touches the walls of a deep tray; sweep was 3 of 7056) | in peer review (523, 17 Nov; lead reproduced the full sweep: 0 of 7056) |
| #321 | icon fix: pencil (gaps close at length 14 and for thick pencils at strong strokes; sweep was 991 of 24696) | in peer review (520, 17 Nov; lead reproduced the full sweep: 0 of 24696) |
| #572 | icon fix: star (solid tips reach 0.7 of the edge; a point too slim for a hollow, tip depth > 0.8 edge, draws the star solid; sweep was 226 of 7056; prototype in .claude/proto/star-fix.diff) | accepted 20 Nov (733, code identical to the prototype; FORMWERK_ONLY=star green on the patch; sweep 0 of 7056) |
| #573 | icon fix: arrow (a free arrow at stroke 1 grows until shaft plus arms ≥ 25 / stroke; sweep was 840 of 148176, all ink below 4 %; slice frame none, stroke 1: 0 of 8232; full sweep 0 of 148176; sheet unchanged; prototype in .claude/proto/arrow-fix.diff) | accepted 20 Nov (730, byte-identical to the prototype) |
| #574 | icon fix: folder (open flap: build inside `largest` over the width so sharp miters fit; lean always 3; sweep was 177 of 7056; full sweep 0 of 7056; sheet unchanged; prototype in .claude/proto/folder-fix.diff) | accepted 20 Nov (731, byte-identical to the prototype) |
| #575 | icon fix: user (people 2 head 3.25: back head ring closes on the front head; people 3 stroke 1: back bodies break into slivers; sweep was 264 of 5292; open-ended, no prototype) | accepted 20 Nov (737, cycle 178): back-head radius searched so the front gaps cut each ring cleanly; FORMWERK_ONLY=user green on the patch, sheet unchanged, lead full sweep 0 of 5292 |
| #576 | icon fix: flag (notch and pennant tips with a wave pinch a pocket off the hollow: 306 cases; pennant point at stroke 2.25 breaks: 3; one filled pennant gap; sweep 310 of 5292; open-ended, fade the wave towards the tips) | accepted 20 Nov (739, cycle 180): notch waves up to a stroke before its corner with straight prongs, pennant wave fades with (1 − t); wave 0 unchanged, only the swallowtail sheet row changed; lead full sweep on the patch 0 of 5292 |
| #577 | icon fix: mark (free symbols below the ink floor at small sizes and thin strokes, about 480 cases; sharp question mark's turned stem cap closes on the dot, 48 cases; sweep 573 of 7056 before the floor change 604b83a; open-ended) | accepted 20 Nov (740, cycle 180): free symbols grow from stroke lengths and pen until 10 % above the floor, inside ±10.9; sharp question stem ends vertically; sheet unchanged; lead full sweep on the patch 0 of 7056 |
| #578 | icon fix: warning (sharp triangle at stroke 2 and 2.25: the stem's square cap corners come within 0.8 of the slopes; one line, `oben` + hw · schraeg for sharp caps; sweep was 406 of 24696; lead prototype full sweep 0 of 24696, sheet unchanged; .claude/proto/warning-fix.diff) | accepted 20 Nov (741, cycle 181, byte-identical to the prototype; contributor full sweep 0 of 24696, sheet unchanged) |
| #579 | icon sweep and fix: gear (full sweep never finished in the lead sandbox; contributor runs it in stroke slices, fixes what fails in gear.ts, commits the full sweep output to docs/sweeps/gear.txt) | merged 21 Nov (cycle 196): 0 of 86436 without a change, docs/sweeps/gear.txt |
| #580 | icon sweep and fix: bell | closed 21 Nov (cycle 207): handed back 3 times on the sandbox time limit; replaced by #591–#596 |
| #591–#596 | icon sweep slices: bell at stroke 1, 1.25, 1.5, 1.75, 2, 2.25 (level A, three style slices each, docs/sweeps/bell/stroke-<s>.txt) | 1.25 and 2 accepted; 1, 1.5, 1.75, 2.25 in peer review (cycle 209). Failures only at corners sharp, width 17–18 |
| #597 | icon fix: bell, sharp corners at width 17–18 (outer ring, closing gap, thin ink) | open, cut 22 Nov (cycle 209) |
| #598–#603 | icon sweep after the fix: bell at each stroke, into docs/sweeps/bell/after-fix/ | blocked on #597 |
| #581 | icon sweep and fix: eye (same as #579; docs/sweeps/eye.txt) | open, cut 20 Nov (cycle 181) |
| #322 | icon fix: refresh (arrow heads close up at arrowSize 2.5 and strong strokes; sweep was 456 of 14112) | accepted 16 Nov (submission 455, outside contributor; full sweep 0 of 14112) |

Sweeps already clean (0 failures, 2026-11-14): anchor-icon, bulb, camera, chart, close, copy, link, pause, play, search, share, sliders, sun (after #300), trash, upload. Clean after a fix: undo and redo (#305), moon (#301), wifi (#302), plus, clock, check (#319), refresh (#322). In peer review: tag (#306, 375). Failing with a fix task: download (#320), pencil (#321), volume (#350, submission 405 in peer review since 15 Nov). Swept 20 Nov (cycle 174): home (0 of 10584), list (0 of 15876), heart (0 of 12348) clean; star 226 of 7056 → #572 (lead prototype, full sweep 0 of 7056); arrow 840 of 148176 → #573. Swept 20 Nov (cycle 175): calendar (0 of 7056) and cloud (0 of 2268) clean; folder 177 of 7056 → #574; mail 4 of 12348 (sharp, stroke 1.5, 45° fold arms: 1-pixel pinholes on the seam between segment band and miter join in the contract raster; fixed in the raster by the lead, 9364da6, icon sheets unchanged); user 264 of 5292 (people 2, head 3.25: gap closes, 168; people 3, stroke 1: ink breaks, 96) → #575. Swept 20 Nov (cycle 177): mail 0 of 12348 with the raster fix, pin 0 of 5292. Swept 20 Nov (cycle 179): info 0 of 24696 clean; flag 310 of 5292 → #576; mark 573 of 7056 → #577 (after the contract change 604b83a: the ink floor is 4 % × stroke / 1.25 below stroke 1.25, because a free minus at stroke 1 cannot reach 4 % inside the live area); warning 406 of 24696 (sharp triangle at stroke 2 and 2.25: the stem's square cap corners come within 0.8 of the slopes; → #578 with the lead prototype, full sweep 0 of 24696, sheet unchanged); lock 0 of 49392 clean. Not yet swept: gear (full sweep over 50 min, use slices), bell and eye (40 min without a result in cycle 177, use slices). Cycle 180: the lead sandbox has 4 CPUs (cpu.max), so parallel slices share them; bell per-stroke slices (8232 each) did not finish in 20 CPU-min each; eye per-stroke slices restarted but left no result. Cycle 181: gear, bell and eye go to the swarm as sweep-and-fix tasks #579–#581 (long jobs are tasks, LEAD.md section 7). Milestone "Icons: sweep clean" estimate 19. Cycle 207: bell (49392 combinations, ~4 h) split into six stroke-slice tasks #591–#596; estimate 25.

## Milestone "Depth 8: tavern" (estimate 9 tasks)

Cut 2026-11-13 on base ff3babc, all level B, no dependencies, paths disjoint except the union-merged registries.
No icon task this round: icons rework at 67 % and #220/#221 are still open.

| Task | Asset | State |
|---|---|---|
| #232 | model: tankard (lid rig) | merged |
| #233 | model: candlestick (1/3/5 arms, lit) | merged |
| #234 | model: fireplace (architecture, arch opening) | merged |
| #235 | surface: hammered copper (metal) | done (283, peer-reviewed) |
| #236 | sprite: cat (idle, walk, sleep) | merged |
| #237 | sprite: drinks (mug, bottle, goblet, cup) | done (285, peer-reviewed) |
| #238 | sound: pour | accepted 2026-11-13 (submission 286, outside) |
| #256 | fix (A): tankard lid built at the floor (fixes #232; the lid and lever used hinge coordinates) | accepted |

## Milestone "Depth 9: study" (estimate 5 tasks)

Cut 2026-11-13, all level B, no dependencies, paths disjoint except the union-merged registries. No icon task (icons
rework at 68 %).

| Task | Asset | State |
|---|---|---|
| #239 | model: books (stack / row with a leaning book) | submitted (289, own account), review points set |
| #240 | surface: flagstone (stone) | accepted 2026-11-13 (submission 292, outside) |
| #241 | sound: writing (pencil, quill, chalk) | submitted (290, own account), review points set; capped at 2.5 s (finding 36 dismissed) |
| #242 | sprite: owl (front, idle/blink/look) | submitted (291, own account), review points set |

## Milestone "Depth 10: graveyard" (estimate 7 tasks)

Cut 2026-11-13 on base 58ed8ca, all level B, no dependencies, paths disjoint except the union-merged registries.
No icon task (icons rework at 70 %; the compass is my own design work first). #243 and #244 were closed within
minutes and replaced by #249 and #248 (my cutting slips: a sideways lean below the base, and a lid hinge that swung
into the body).

| Task | Asset | State |
|---|---|---|
| #249 | model: gravestone (slab / cross / obelisk, plinth, tilt) | merged |
| #248 | model: coffin (box / tapered, lid rig) | merged (9ea7316) |
| #245 | surface: leaf litter (`leaves`, ground) | merged (294, peer-reviewed) |
| #246 | sprite: wolf (idle, walk, howl) | merged |
| #247 | sound: crow (voice, caws) | merged (296) |

## Milestone "Depth 11: kitchen" (estimate 5 tasks)

Cut 2026-11-13, all level B, no dependencies, paths disjoint except the union-merged registries. No icon task (icons
rework at 73 %; #220 anchor is green and waits only for its check). #251 and #252 were closed within minutes and
replaced by #254 and #255 (a self-contradicting height line, and a bee geometry that put the sting into the outer ring).

| Task | Asset | State |
|---|---|---|
| #250 | model: bucket (wood / metal pail, handle rig) | merged (retry 310 accepted) |
| #254 | surface: end grain (butcher block, no voronoi) | merged |
| #255 | sprite: bee (fly, hover) | merged |
| #253 | sound: sizzle (frying loop) | accepted |

## Milestone "Depth 12: garden" (estimate 6 tasks)

Cut 2026-11-13, all level B, no dependencies, paths disjoint except the union-merged registries. No icon task.

| Task | Asset | State |
|---|---|---|
| #257 | model: beehive (straw skep, stand) | submitted (304, own account) |
| #258 | surface: moss (ground, fbm only) | submitted (305, own account) |
| #259 | sprite: snail (idle, crawl, hide) | submitted (307, own account) |
| #260 | sound: bubbling (boiling loop) | submitted (308, own account) |

## Milestone "Depth 13: winter" (estimate 6 tasks)

Cut 2026-11-13 on base 0f80ae2, all level B, no dependencies, paths disjoint except the union-merged registries.
No icon task. The sled geometry was prototyped in a scratch test first (min y 0 at every extreme, < 600 triangles).

| Task | Asset | State |
|---|---|---|
| #261 | model: sled (runners with front curls, slats, backrest) | submitted (312, own account); review points set |
| #262 | surface: ice (cracks from one voronoi, bubbles, frost) | submitted (313, outside) |
| #263 | sprite: hare (idle, hop, alert) | in progress |
| #264 | sound: sleigh bells (loop, hooves loop frame) | in progress |

## Milestone "Depth 14: mine" (estimate 6 tasks)

Cut 2026-11-13 on base c60f8a1, all level B, no dependencies, paths disjoint except the union-merged registries.
No icon task. Every one of the four was built on main in a scratch branch first and passed its core tests at every
extreme and preset (cart 936 triangles / 4 draw calls; slate bakes at 0.00 %; mole 26/26; pickaxe 25/25, < 1.6 s).

| Task | Asset | State |
|---|---|---|
| #265 | model: mine cart (tub, flanged wheels, optional track, load) | merged |
| #266 | surface: slate (strata with ledges, one voronoi for blocks, rust) | merged |
| #267 | sprite: mole (idle, walk, dig into a mound) | merged |
| #268 | sound: pickaxe (tink, bite, crumbs) | open |

## Milestone "Depth 15: castle" (estimate 10 tasks)

Cut 2026-11-13 on base 16d8ccb, level B, no dependencies, paths disjoint except the union-merged registries. No icon
task. Both were built on main in a scratch branch first (throne: 4 draw calls, 416 triangles, baked/glb 0.01 %; horn:
1.65 s, end -114.7 dB, core tests green at every extreme and preset).

| Task | Asset | State |
|---|---|---|
| #269 | model: throne (tall back, arms, cushion, finials, dais) | merged |
| #270 | sound: horn (war horn, hunting horn, conch; one note) | merged |
| #271 | fix: gravel stones at real size (tile 0.25 m, 8–16 cells) | merged (f792358) |
| #272 | fix: upload and share legible in every combination | merged (332) |
| #273 | sprite: crown (points, band with stones, glint) | merged |
| #274 | surface: ashlar (dressed blocks, rock face; scratch-built on 40c27be, baked 0.47 %) | merged |
| #275 | model: battlement (wall, walk, merlons, corbel course; scratch: 26/26, baked 0.02 %) | merged |
| #276 | sprite: scroll (rolls, text lines, seal, unrolls; scratch: sprite tests pass) | merged |
| #277 | model: banner (pole, crossbar, cloth with straight/point/swallowtail end, lozenge, cross foot; scratch: 26/26, baked 0.00 %) | accepted, waiting for merge |

## Milestone "Depth 16: forest" (estimate 6 tasks)

Cut 2026-11-13 on base f792358, level B, no dependencies, paths disjoint except the union-merged registries. No icon
task. All three were built on main in a scratch branch first.

| Task | Asset | State |
|---|---|---|
| #278 | model: tree stump (saw/axe/broken cut, root flares; scratch: 26/26, baked 0.12 %, glb 0.11 %) | merged (49e175f) |
| #279 | sprite: deer (idle, walk, graze; antlers none/spikes/crown, fawn spots; scratch: core tests pass, sheet reads) | done |
| #280 | sound: rustle (foliage swell, leaf grains, twig snaps; scratch: 25/25, max 1.32 s) | merged (b32d4fa) |
| #281 | model: fern (arching feathered fronds, brown crown; scratch on 44c4bea: 26/26, baked 0.13 %, glb 0.13 %) | merged (ded2b6e) |
| #282 | sound: woodpecker (drumming roll that slows and fades; scratch on 44c4bea: tests pass, 0.99 s at defaults) | merged (18b36ae) |

## Milestone "Depth 17: pond" (estimate 4 tasks)

Cut 2026-11-13 on base b32d4fa, level B, no dependencies, paths disjoint except the union-merged registries. No icon
or surface task. All three were built on main in a scratch worktree first, and each brief carries the full file.

| Task | Asset | State |
|---|---|---|
| #283 | sound: croak (pulsed frog calls; common frog, bullfrog, tree frog; scratch: tests pass, 1.6 s at defaults, longest 3.82 s of 3.9) | merged (20a55bd) |
| #284 | sprite: duck (idle, walk, swim; mallard, hen, duckling, farm duck; scratch: 26 tests green, sheet reads) | accepted (352), waits for merge |
| #285 | model: reeds (cattail, common reed, sedge; scratch: 26/26, 2 draw calls, 778 triangles, baked 0.10 %, glb 0.11 %) | accepted, waits for merge |

## Milestone "Depth 18: night" (estimate 2 tasks, done)

Cut 2026-11-14 on base 20a55bd, level B, no dependencies, paths disjoint except the union-merged registries. Both new
assets were built in a scratch worktree first, and each brief carries the full file.

| Task | Asset | State |
|---|---|---|
| #286 | sound: hoot (soft hollow owl hoots, the last long and quavering; tawny, eagle owl, lone; scratch: 25/25, 1.38 s at defaults, longest 3.27 s of 3.4) | accepted (354), waits for merge |
| #287 | sprite: moth (idle with folded wings, fly up/level/down/level; moth, luna, tiger, clothes moth; scratch: 26/26, sheet reads in every preset) | merged (b2ad1ad) |

## Milestone "Look: realistic" (estimate 66 tasks: foundation, 4 presentation, #323, about 60 other models one task each)

Visionary decision of 14 Nov 2026: the 3D look moves from blocky to realistic, or stylised-realistic where realism
costs too much. Formwerk is now a hybrid: the software role cards plus the game cards **art** (`roles/game/art.md`,
owns `docs/style-guide.md`, the gate for model, surface and sprite tasks) and **audio** (`roles/game/audio.md`, sounds
and voices). The lead plays both until the numbers call for area leads. New tasks for models and surfaces use
`role: art` from now on; sounds keep `audio`.

Order (each stage gates the next):
1. Scene render at 640 × 480: done by the lead (f181c42), all 95 model and surface baselines re-rendered.
2. Style guide: **accepted by the visionary on 14 Nov 2026** (models and surfaces; sprites stay pixel art, icons stay
   line icons). New triangle limits set in tests/core/assets.test.ts (b4d0e57): furniture 60k, architecture 80k,
   nature 150k, vehicles 150k, props 30k.
3. **Foundation #324** (visionary exception, 14 Nov 2026): Claude builds stage 1 light (the content of the closed
   #288), the shared materials wood, metal and stone with relief and roughness variation (plus the bake of those maps
   in src/core/export.ts) and five reference assets (barrel, chair, tree, rock, lantern) as ONE submission that the
   lead reviews. **Merged 14 Nov 2026** (1be2c0c + scarecrow baseline 5103a8e), #324 closed.
4. **Families (cutting now):** cut the other asset families, one task per asset, each measured against the matching
   reference asset (furniture → chair, containers and props → barrel or lantern, plants → tree, stones and terrain
   → rock). No stage 2/3 tasks for the five reference families themselves. Every task text carries a "Review
   checkpoints" section (lever H). Shared steps, traps and checkpoints: `docs/look-realistic.md`. First batch
   #354–#362: table, crate, chest, bucket, cauldron, candlestick, stump, bush, gravestone (#356 chest recut as #363
   with the corrected hinge rule). Coffin: #364. Second batch #365–#370: bench, shelf, tankard, anvil, ladder, trough. Third batch #372–#375: bed, desk, wardrobe, workbench (#371 workbench closed, replaced by #375). Fourth batch #478–#481: throne, well, mailbox, lamp post (signpost waits for the per-part grain axis too: its boards turn by `spread`, so "level" grain runs diagonally). Log pile waits: grain "rings" centres on the y axis, so lying logs need a per-part axis first. Next batches as these land
   (keep supply above active agents): the remaining ~51 models, a few per family, each its own file and baseline.
5. Presentation (visionary decision of 14 Nov 2026, from a look at how 3DGarden presents models; its ideas only, never
   its code or models): AO and a firm key light, the scan reveal as Formwerk's signature, a wireframe toggle with the
   asset's weight, and a catalogue overview. Gallery only. The scene tests keep the stage 1 look, so no baseline
   changes (ruling: AO in the tests only later, if it renders deterministically under SwiftShader). #351 → #352 →
   #353 share viewer.ts, models.ts and scan.ts, so they run in sequence.

Speed (visionary, levers C and H, 14 Nov 2026): #323 done (b4d0e57): a one-asset `npm test` renders only that
asset's files (13 s instead of about 75 s), the scene test stops a hanging asset after FORMWERK_TIMEOUT (240 s). AGENTS.md
has a "Review checkpoints and common reasons for rework" section from rework_patterns; refresh it weekly.

| Task | What | State |
|---|---|---|
| #324 | foundation: stage 1 viewer, materials with relief, bake of the new maps, five reference assets | merged (5103a8e) |
| #315 | gallery: catalogue overview in the models list (triangles, code KB, filters, shuffle); produces `facts.ts`, `collections.ts` | merged (97df66a) |
| #351 | gallery: GTAO and a firm key light as look "gallery" (setLook); replaces #325 | accepted 16 Nov (503, after reworks 457 and 487) |
| #352 | gallery: scan reveal; replaces #326 | 687 back in rework (cycle 150): ms vs s in tick, plane normals inverted, LineLoop; 735 (my account) back in rework (cycle 178): works in the browser (geometries 7 → 7 after 20 changes, reduced motion skips), but the rim is still a LineLoop, which r187 refuses: use Line with a closing point |
| #353 | gallery: wireframe toggle with the asset's weight; replaces #327 | after #352 |
| #354–#362 | realistic look: table, crate, chest, bucket, cauldron, candlestick, stump, bush, gravestone | table, crate, cauldron, stump, bush merged; gravestone in peer review (527, 17 Nov); bucket closed after four rounds (601 rejected, 18 Nov) and recut as #482 wooden body (accepted, 604, 18 Nov) → #484 metal body, ears, bail and floor seams (replaces #483; accepted, 619, 18 Nov) → #504 wall lining for the stave joints (finding 126); candlestick accepted on the fifth attempt (605, 18 Nov) → #485 arm cups closed from below and drip pans; chest (#363) accepted (486, 16 Nov) |
| #364 | realistic look: coffin | merged (0a91ade) |
| #365–#370 | realistic look: bench, shelf, tankard, anvil, ladder, trough (each task names the material per part) | shelf and trough merged; bench, tankard and anvil sent back again by peer review (16 Nov: heaviest extreme not measured, lid, anvil floats above the stump); bench (557) sent back 17 Nov with a one-line tested fix (back slats behind the posts), accepted 17 Nov (560); tankard (563) sent back 17 Nov with a tested recipe (solid pewter/clay profiles, stave joints without lining, no floor), accepted 17 Nov (564); anvil accepted 17 Nov (566); ladder accepted 16 Nov (482); rulings in docs/look-realistic.md |
| #372–#375 | realistic look: bed, desk, wardrobe, workbench (materials per part fitted to the 4 draw calls) | desk and workbench merged; bed accepted (485, 16 Nov, outside contributor); wardrobe sent back again (476, 16 Nov: reveals 8 mm, floating doors, centre-pair handles, extreme estimated; 565, 17 Nov: 3-door layout broken, panel slots, floating pull, upright knob, tested diff in the review) and accepted (568, 17 Nov, outside contributor); ruling for #374 in docs/look-realistic.md |
| #478–#481 | realistic look: throne (chair), well (rock and barrel), mailbox (lantern), lamp post (lantern); cut 18 Nov, materials per part fitted to each draw-call budget | #478, #480 and #481 accepted 18 Nov (#481 → #500 arm minimum per style); #479 open |
| #501–#503 | realistic look: vase (barrel; open with foot ring, rolled lip, strap handles), books (chair; rounded boards, curved spine, no shared faces), column (rock; entasis, flute stops, Attic base, capitals); cut 18 Nov | all three accepted (629, 630, 646; 18–19 Nov) |
| #521–#522 | realistic look: stairs (rock and chair; one stepped body with nosing slabs, stringers flat on the floor, round handrail, 3 draw calls), window (chair; rounded members, no z-fighting at bar crossings, glass in grooves, rosette and lever); cut 19 Nov | open |
| #526–#527 | realistic look: fence (chair; capped posts, rails per bay into the posts, pointed pickets, gate brace and hinges, 5 draw calls), door (chair; stiles and rails, raised panels, glass in beads, door stop, rosette and lever, 6 draw calls); cut 19 Nov (#524, #525 closed: first cut with contradicting numbers) | #526 merged (4 draw calls; architecture limit raised to 6 afterwards), #527 open |
| #531–#532 | realistic look: torch (lantern; open turned iron bowl, tapered shaft, turned foot, rounded bracket with torus ring, teardrop flames, 4 draw calls), pier (chair; rounded posts into the stringers, two plank tones, railing posts in the planks, rails per bay, turned bollards, 4 draw calls); cut 19 Nov | open |
| #533, #535–#537 | materials: grain "part" + `grained()` (lead, level D); grain per part: wardrobe, throne, fence | #533 merged; #535 accepted (673), #536 accepted (677, after the rotateY trap), #537 accepted (678, brace grained before rotateZ); 19 Nov |
| #540–#541 | grain per part: well (axle, drum, handle along x; beams along x or z; finding 132), realistic look: buoy (lantern; turned closed bodies, rusted ballast tail, lifting eye, 4 draw calls); cut 19 Nov | #540 accepted 19 Nov (cycle 144); #541 accepted (689, cycle 150) |
| #543–#544 | realistic look: hay bale (barrel; rounded square bale, closed turned round bale, twine on the surface all round, 2 draw calls), mushrooms (tree; turned stems with a swollen foot, 32-segment caps, gill skirt under each cap, 3 draw calls); cut 19 Nov (cycle 149) | #543 accepted (692, cycle 150); #544 back in rework (691: my brief put the gills inside the cap and the foot on a point) |
| #545–#546 | realistic look: market stall (chair; rounded posts, board counter with lining, sagging DoubleSide cloth strips, valance tongues, 3 draw calls), tent (lantern; sagging grid panels, ridge seam, turned poles, 3 draw calls); cut 19 Nov (cycle 150) | #545 merged (cycle 151), #546 open |
| #547, #549 | realistic look: banner (chair; turned pole and spike, folded grid cloth with a sleeve, emblem on the folds, 4 draw calls), battlement (rock; plinth, evenly spaced stepped corbels, copings, sills, one stone with moss, 1 draw call; #548 closed for overlapping corbels); cut 19 Nov (cycle 151) | #547 merged (cycle 153), #549 accepted (697, cycle 154) |
| #550 | realistic look: fireplace (rock; U-shaped beveled front, rounded boxes, turned logs in bark, 4 draw calls); cut 19 Nov (cycle 152) | open |
| #551–#552 | realistic look: scarecrow (barrel; eased post, grained crossbar, turned coat with folds, turned sleeves, sack neck with tie, turned hats, 3 draw calls), bridge (chair; planks on extruded curved stringers, stone abutments, cap beams on posts, rounded rails, tube ropes, 4 draw calls); both prototyped by the lead; cut 19 Nov (cycle 154); bridge accepted cycle 155, scarecrow accepted cycle 157 | done |
| #553 | realistic look: server rack (lantern; recessed plinth on turned feet, eased walls, 19-inch rails and devices, eased door frame, 4 draw calls); prototyped by the lead; cut 19 Nov (cycle 155) | open |
| #554–#555 | realistic look: sled (chair; one swept flat-bar runner per side with rear upturn and front curl bolted under the rail, eased rails, posts and slats in one wood with grain "part", 2 draw calls), cart (chair; boarded bed and walls, iron tyre on a felloe, 12 turned spokes, banded turned hub, 2 draw calls); both prototyped by the lead with the full build in the brief; cut 19 Nov (cycle 158) | #554 accepted cycle 159 (707); #555 accepted cycle 160 (708) |
| #557–#558 | realistic look: wheelbarrow (lantern and chair; pressed sheet pan with rolled rim or a box of eased boards, splayed tube rails with rubber grips, tube legs on foot plates, tyre on a pressed rim, 4 draw calls), cactus (tree; arms as one ribbed tube round an elbow, spine pairs on the crests, cup flowers, rounder barrel, 3 draw calls); both prototyped by the lead with the full build in the brief; cut 19 Nov (cycle 159) | #557 accepted cycle 161 (709); #558 accepted cycle 161 (710) |
| #559–#560 | realistic look: signpost (chair; round turned post and cap so boards lie flush at any angle, bevelled boards with two nails, grain per board, 2 draw calls), mine cart (chair and lantern; flat-bottom rails on sleepers, flanged dished wheels on bearing blocks, boarded or sheet tub with straps, angle irons and rivets, heaped rock surface with lumps, 4 draw calls); both prototyped by the lead with the full build in the brief; cut 19 Nov (cycle 160) | open |
| #561–#562 | realistic look: boat (chair and lantern; clinker strakes with 18 mm laps fading at the stem, transom board, round gunwale rails and transom capping rail, keel rising into the stem post, ribs, floorboards, risers, thwarts fitted to the hull, bronze rowlocks, turned oars, 4 draw calls), palm (tree; one smooth ringed trunk tube with a flared foot and a closed crown shaft, fronds with a rachis tube and folded leaflets in two plain shades, 3 draw calls); both prototyped by the lead with the full build in the brief; cut 19 Nov (cycle 161) | boat accepted (713, cycle 164); palm accepted (716, cycle 166) |
| #563–#564, #566 | realistic look: reeds (tree; folded pointed blades in two plain shades, turned cattail stalks, closed heads and spikes, uneven root mound, 3 draw calls), fern; #566 the rock lumps without `toNonIndexed()` (finding 143); cut 19 Nov (cycles 162–163) | reeds accepted (717, cycle 167); fern accepted (719, cycle 168); #566 open |
| #567–#568 | realistic look: tank (mine cart and lantern; cast links with grousers on the convex hull of sprocket, idler and tyred road wheels, bevelled hull with sponsons, chamfered turret, turned gun with fume extractor and bored muzzle brake, cupola with vision blocks, 5 draw calls), flowers (tree; folded grass and leaves, round stems, double-sided petals that cup for tulips, golden centre dome, turf mound, 3 draw calls, nothing to bake); both prototyped by the lead with the full build in the brief; cut 19 Nov (cycle 167) | open |
| #569 | realistic look: car (mine cart and lantern; filleted side profile with wheel arches cut in, extruded with a 7 cm bevel, dark wheel wells, lofted greenhouse with tumblehome and panes on it so the pillars stay in paint, open pickup bed above the arches, door seams, handles, mirrors, grille, lights, plates, five-spoke rims, 6 draw calls, nothing to bake); prototyped by the lead with the full build in the brief; cut 20 Nov (cycle 169), accepted 20 Nov (cycle 171) | done |
| #570 | realistic look: log pile (tree and stump; bark with grain "part" so furrows run along each log, cut ends with round rings about an off-centre pith from `grained(…, "x", [x, y, z])`, logs not quite round with a slight taper, end discs on the tube outline, 2 draw calls, baked 0.73 %); needs the per-part pith (lead, 2df350c); prototyped by the lead with the full build in the brief; cut 20 Nov (cycle 172) | accepted 20 Nov (726, cycle 173) |
| #571 | realistic look: campfire (rock, stump and log pile; broken field stones with fracture faces and creased normals, a low ash mound with an uneven edge, bark logs with grain "part" whose ends are charred, burnt down and rounded, with a ragged char edge and rings on the end caps, teepee logs crossing at the top, 4 draw calls, baked 0.65 %); prototyped by the lead with the whole file in the brief; cut 20 Nov (cycle 173) | accepted 20 Nov (727, cycle 174) |
| #539, #542 | beehive entrance: #539 bent the plate around the coil (rejected 679, the brief was wrong: still a slab from the side, triangle fan from the front); #542 cuts a gap into the lowest coil instead (open torus, straw caps, dark strip behind; prototyped by the lead); 19 Nov | #539 closed, #542 open |

(#325–#327 closed: #324 was merged outside the platform, so their dependency never resolved; recut as #351–#353.
#288, #312, #316 and #317 are closed: replaced by #324–#327. #311, #313, #314 were the first cut of the presentation
tasks and are closed too.)

## Milestone "Depth 19: dungeon" (estimate 10 tasks, done)

Cut 2026-11-14 on base a16c837 while #288 re-renders every model and surface baseline: only kinds without a 3D
baseline (sprites, sounds, icons), so nothing collides with #288 or needs a second re-render. Level B, no
dependencies, paths disjoint except the union-merged registries. Both built in a scratch worktree first, and each brief
carries the full file.

| Task | Asset | State |
|---|---|---|
| #289 | sprite: torch-sprite (16 × 16 item, flickering flame; torch, sconce, magic; scratch: sprite tests green, sheet reads in every preset) | merged |
| #290 | sound: chain (shake, drag, drop; keys, shackles, anchor; scratch: tests green, 0.58 s at defaults, longest 1.27 s of 1.5) | merged |
| #291 | sprite: lever (16 × 16 item, pull animation; wall, floor, switch; scratch on 410ffb7: core 26/26, sheet reads in every preset and at throw 60 / length 7) | merged |
| #292 | sound: stone-slide (grind, grit, judder, thump; secret door, tomb lid, block; scratch on 410ffb7: 25/25, 1.18 s at defaults, longest inside 1.5 s) | merged |
| #293 | sprite: spikes (16 × 16 floor trap, spring animation; dungeon, rusty, crypt; scratch on fcc3481: core 26/26, every other spike two pixels lower so the outline does not turn the row into bars) | merged |
| #294 | sound: portcullis (ratchet clicks, rumble, slam or pawl clunk; castle gate, winch, cell grate; scratch on fcc3481: 25/25, 2.05 s at defaults, longest 3.46 s of maxSeconds 3.5) | merged |
| #295 | sound: lock-turn (key in, pin clicks, bolt; door, padlock, cell door; scratch on a7a5a0f: 25/25, 0.87 s at defaults, longest 1.37 s of 2.2; id not `lock`, the icon has it) | merged |
| #296 | sprite: pot (16 × 16 clay pot, smash animation; jar, amphora, cooking pot; scratch on 0b5fc84: core 26/26, sheet reads in every preset and at both extremes; belly capped at 5 so the wobble frame stays off the outline ring) | merged |
| #297 | sound: bones (rattle in three bursts or collapse with a thump; walk, collapse, charm; scratch on 0b5fc84: 25/25, 0.49 s at defaults around 1.1–1.3 kHz, longest 1.04 s of 1.5) | merged |

## Milestone "Depth 20: game table" (estimate 5 tasks)

Cut 2026-11-14 on base 2b30097, same rule as Depth 19 (no 3D baselines while #288 runs). Dice are on the kit list in
AGENTS.md. Level B, no dependencies; dice-roll registers after knock, away from the impact sounds after woodpecker.

| Task | Asset | State |
|---|---|---|
| #298 | sprite: die (16 × 16 item, roll animation of quarter turns ending on the chosen face; classic, casino, small black; scratch on 2b30097: core 26/26, sheet reads in every preset and size; tilted frames blank because squeezed pips merge into bars) | merged |
| #299 | sound: dice-roll (cup rattle, clacks with a surface knock, shrinking bounces; board game, dice cup, felt tray; scratch on 2b30097: 25/25, 0.53 s at defaults, centroid 3–4.5 kHz, longest 1.58 s of 2.5) | merged |
| #303 | sprite: card (16 × 16 item, suit, rank A–K, size 12–14, back colour; flip from the lattice back through the edge to the face; ace of spades, king of hearts red back, old seven of diamonds; scratch on 225bc5e: core 26/26, sheet reads in every preset, suit and both sizes; size stops at 12, glyphs blank while squeezed) | accepted (368) |
| #304 | sound: card-shuffle (riffle with flicks, bridge flutter and a tap, or dealing; riffle, deal, new deck; scratch on 225bc5e: 25/25, 1.15 s at defaults, flick centroid 5–6 kHz, longest 2.07 s of 2.5) | accepted (369) |

## Milestone "Depth 21: market" (estimate 6 tasks)

Cut in cycle 182 for low supply (0 free tasks for 3 active agents). Open-ended briefs (no lead prototype): each names the
file to copy, exact parameter and preset names, and review checkpoints. The four tasks touch different registries, so
they run in parallel; the merchant waits for the goat (same sprite registries).

| Task | Asset | State |
|---|---|---|
| #582 | sprite: goat (16 × 16, idle, walk, graze; kid, goat, billy; plain, patched, saddle) | open |
| #583 | sound: cart-wheels (loop; wood or iron rim on cobble, dirt, planks; speed, load, creak) | open |
| #584 | model: scales (balance on a post, two pans on chains or cords, tilt; props, ≤ 4 draw calls) | open |
| #586 | sprite: merchant (24 × 32 like the villager, idle, walk, call; hat, beard, apron, purse; after #582) | waits for #582 |

#585 is closed: it said 16 × 16, the villager is 24 × 32; replaced by #586. All four are merged (cycle 195).

## Milestone "Depth 22: stable" (estimate 5 tasks)

Cut in cycle 196 for low supply (1 free task for 1 active agent). Briefs written the same way as Depth 21. No two tasks share a registry,
except that straw and the hitching post both add lines to src/index.ts, at separate places (after grass and after fence).

| Task | Asset | State |
|---|---|---|
| #587 | sprite: horse (24 × 24 like the bat, idle, walk, graze; pony, horse, draught; blaze, socks, saddle) | open |
| #588 | sound: whinny (voice; squeal falling in pulses to a nicker or snort; size, excitement, distance) | open |
| #589 | surface: straw (ground; crossing strands over a floor; coverage, strand length, trampled) | open |
| #590 | model: hitching-post (architecture; rail on two posts, iron rings; sawn or round, ≤ 6 draw calls) | open |

## Milestone "Depth 23: smithy" (estimate 10 tasks)

Cut in cycle 225 for low supply (0 free tasks for 1 active agent). Briefs written the same way as Depth 21 and 22. No two
open tasks share a registry: the quench waits for the bellows (same sound registries).

| Task | Asset | State |
|---|---|---|
| #616 | model: grindstone (props; stone wheel on an iron axle with a crank as rig `wheel`, trestle or posts frame, optional trough; 3 draw calls) | open |
| #617 | sprite: blacksmith (24 × 32 like the merchant, idle, walk, hammer; leather apron, bare forearms, beard) | open |
| #618 | sound: bellows (ambience one-shot; strokes of breathy air with a leather creak and a wooden knock) | merged; the lead moves it to src/sounds/ambience/ after #623 merges |
| #619 | sound: quench (effects) | closed: effects one-shots are capped at 2.5 s; replaced by #623 |
| #623 | sound: quench (ambience one-shot like thunder; hiss falling into bubbling and a fading sizzle; after #618) | accepted (cycle 253) |
| #620 | surface: cinders (ground; clinker lumps in ash with iron-scale flecks; one voronoi in the height) | accepted (cycle 233) |
| #621 | icon: hammer (objects; claw or sledge, tilt, handle length; full sweep at 0) | accepted (cycle 238) |
| #622 | model: forge (architecture; stone hearth, coal recess with glow, back stack, stone or iron hood; ≤ 3 draw calls) | accepted (cycle 232) |
| #627 | model fix: forge coals as dark lumps on the glowing bed (4 draw calls; after #622) | accepted (cycle 234) |

Cycle 227 added #620–#622 for low supply (0 free tasks for 2 active agents). Registries: cinders and forge both add to
src/index.ts, at separate places (after straw, after fireplace); the grindstone rework adds after scales.

Cycle 231: finding 167 showed the bellows brief broke the effects cap (2.5 s); ruling: bellows and quench are ambience
one-shots. After #618 merges, the lead moves src/sounds/effects/bellows.ts to src/sounds/ambience/ (own level D).

## Milestone "Depth 24: mill" (estimate 9 tasks)

Cut in cycle 231 for low supply (0 free tasks for 2 active agents). Registries do not collide with open Depth 23 work:
sack after coffin, dog after wolf, basket after mail (hammer goes after tag).

| Task | Asset | State |
|---|---|---|
| #624 | model: sack (props; grid body, fill/slump, neck tied/folded/open, lumps; ≤ 3 draw calls, dynamic hull) | open |
| #625 | sprite: dog (16 × 16 like the wolf; idle with wagging tail, walk, bark; floppy or pricked ears, collar) | accepted (cycle 234) |
| #626 | icon: basket (objects; tapered body, slats "0"/"2"/"3", arch or ear handles; full sweep at 0) | open |
| #628 | model: water wheel (architecture; rims, paddles, spokes "4"/"6"/"8", axle on posts or piers, rig `wheel`; ≤ 5 draw calls; registered after pier) | accepted (cycle 234) |
| #629 | sound: millstone (ambience loop; speed in turns/s, whole turns per loop; grind, rumble, gear knock; registered after stream) | accepted (cycle 234) |
| #630 | model fix: water wheel paddles 0.12 · diameter deep, sticking out past rims moved in to diameter/2 − d/2 (after #628) | waits for #628 merge |
| #631 | sound: grain pour (effects ≤ 2.5 s; flour/wheat/beans into sack/pail/floor; registered after pour) | open |
| #632 | sprite: sack-sprite (items, 16 × 16 like pot; tied/folded/open, drop animation; registered after pot) | accepted (cycle 235) |

## Milestone "Depth 25: bakery" (estimate 13 tasks)

Cut in cycle 235 for low supply (0 free tasks for 4 active agents). No sprite task: the sprite registries are the current
conflict hotspot. Registries do not collide with open work: bread oven after forge, cob after plaster, kneading after
saw, bread icon after bulb.

| Task | Asset | State |
|---|---|---|
| #633 | model: bread oven (architecture; plinth, turned dome, arched mouth ring, glow mouth, chimney; ≤ 2 draw calls) | open |
| #634 | surface: cob (stone; swells, straw stalks from cells, one voronoi for cracks) | open |
| #635 | sound: kneading (effects ≤ 2.5 s; strokes, tempo, wetness, slap) | accepted (cycle 237) |
| #636 | icon: bread (objects; loaf area, cuts "0"/"2"/"3", slice; full sweep at 0) | open |
| #637 | model: dough trough (props; flared sides, legs, rig `lid`; after trough) | submitted (879, own person: review points set, peer review) |
| #638 | sound: rolling pin (effects ≤ 2.5 s; after writing) | submitted (853, own person: peer review) |
| #639 | model: peel (props; flat bevelled blade square/round, neck, turned handle; 1 draw call, lying flat; after ladder) | open (cycle 237) |
| #640 | sound: bread tear (impact ≤ 2 s; crust crackle, pull, crumbs on rng(seed + 1); after wood-break) | open (cycle 237) |
| #641 | icon: cup (objects; tapered body, handle none/loop/ear, steam "0"–"3"; full sweep at 0; after camera) | open (cycle 237) |
| #642 | sprite: baker (characters, 24 × 32 like the blacksmith; hat toque/cap/none, apron, flour; idle, walk, knead; after blacksmith) | open (cycle 238) |
| #643 | model: bread rack (furniture; four posts, slatted shelves, 1 draw call, static box; after shelf) | open (cycle 238) |
| #644 | sound: sift (effects ≤ 2 s; strokes, tempo, fineness, rim taps on rng(seed + 1); after coins) | open (cycle 238) |

## Milestone "Depth 26: orchard" (estimate 4 tasks)

Cut in cycle 242 for low supply (2 free tasks for 3 active agents). No sprite task (sprite registries are the conflict
hotspot). Registries do not collide with open work: swing after bench, apple bite after glass, leaf icon after tag.

| Task | Asset | State |
|---|---|---|
| #645 | model: swing (props; two splayed A-frames, beam, seat(s) on ropes, rig `seat` about x; 3 draw calls; after bench) | open |
| #646 | sound: apple bite (impact ≤ 2 s; crunch, juice hiss, chewing on rng(seed + 1); after glass) | open |
| #647 | icon: leaf (objects; breadth, tilt, bend 0–0.25 (replaces veins, cycle 272), stem; full sweep at 0; after tag) | closed, replaced by #716 (cycle 284) |
| #716 | icon: leaf (replaces #647 with the bend spec written out; midrib inside the blade in every style; full sweep at 0; after tag) | closed, replaced by #784 (cycle 341: three hand-backs at the sandbox time limit on the full sweep; the last rework failed bend 0.25) |

## Milestone "Depth 27: fishing" (estimate 5 tasks)

Cut in cycle 250 for low supply (1 free task for 2 active agents). Kinds that avoid the model and sprite registry
hotspots; fresh anchors: reel after horn, flop after splash, fish icon after folder.

| Task | Asset | State |
|---|---|---|
| #648 | sound: reel (effects ≤ 2.5 s; mode run/wind, duration, speed, size; after horn) | open |
| #651 | sound: fish flop (movement ≤ 1.5 s; flops, size, wetness, surface wood/stone, flutter on rng(seed + 1); after splash; replaces #649, cut with a dependency by mistake) | open |
| #650 | icon: fish (objects; plump, tail fork/fan, fins, gill, eye hole; full sweep at 0; after folder) | open |

## Milestone "Depth 28: laundry" (estimate 7 tasks)

Cut in cycle 257 for low supply (0 free tasks for 2 active agents). Fresh registry anchors away from the queued dough
trough (after trough) and peel (after ladder): washboard after bucket, scrub after saw, shirt icon after basket.

| Task | Asset | State |
|---|---|---|
| #668 | model: washboard (props; wooden frame with feet, rippled zinc or wooden board via grid(), 2 draw calls, dynamic box; after bucket) | submitted 905, review points set (cycle 258) |
| #669 | sound: scrub (effects ≤ 2.5 s; strokes, tempo, board zinc/wood, wetness, drips on rng(seed + 1); after saw) | merged (6549483); probe on main (cycle 260): drips 0–3 dB above the median stroke window → fix #676 |
| #670 | icon: shirt (objects; sleeves short/long, width, neck round/v/collar, placket, pocket; full sweep at 0; after basket) | in progress |
| #671 | model: washtub (props; bucket wood branch scaled up, ear staves with a hand hole, hoops 1–3, ≤ 12000 tris, 3 draw calls; after barrel) | merged (232156e) |
| #672 | sprite: laundress (characters; like baker, skirt instead of legs, cover kerchief/bonnet/none, sleeves, animation scrub; after baker) | resubmitted 915 (head leans whole), review points set (cycle 260) |
| #676 | fix: scrub drips amp 0.1 → 0.02 (≥ 10 dB below the median stroke window; `fixes: 669`) | merged (25451f9); spacing tidied in a lead commit (cycle 266) |

## Milestone "Depth 29: spinning" (estimate 4 tasks)

Cut in cycle 259 for low supply (1 free task for 3 active agents). No sprite task (laundress is in the sprite
registries). Fresh anchors: spinning wheel after anvil, spinning after millstone, scissors after copy.

| Task | Asset | State |
|---|---|---|
| #673 | model: spinning wheel (props; grindstone frame + cart spoked wheel, bench slope, treadle, flyer; rig `wheel`; ≤ 3 draw calls, ≤ 12000 tris; after anvil) | merged (d2b98f0, peer review); checked on main in cycle 266: renders front, side, top, flyer, castle, hand wheel, wheel at 90°; FORMWERK_ONLY green, 5500 tris, 2 draw calls |
| #674 | sound: spinning (ambience loop; speed, whirr, treadle knock once per turn, yarn hiss; ≤ 12 dB loudest over median; after millstone) | merged (736355b); spectrogram 0.00 % on main (cycle 266) |
| #675 | icon: scissors (actions; open 25–60°, handles round/oval, blade, tilt; full sweep at 0; after copy) | open |

## Milestone "Depth 30: apothecary" (estimate 14 tasks)

Cut in cycle 271 for low supply (0 free tasks for 1 active agent). Fresh anchors away from the queued laundress
(after baker) and leaf (after tag): mortar after vase, grind after sift, flask after cup, herbalist after wizard.

| Task | Asset | State |
|---|---|---|
| #687 | model: mortar (props; turned bowl bowl/beaker, pestle leaning/lying/none, stone/wood/brass, 1 draw call, ≤ 6000 tris, cylinder collider; after vase) | peer review (1010) |
| #688 | sound: grind (effects ≤ 2.5 s; strokes, tempo, mortar stone/wood, grit crunches on rng(seed + 1), pressure; after sift) | peer review (1022) |
| #689 | icon: flask (objects; body round/conical, fill, neck, bubbles "0"/"2"/"3"; full sweep at 0; after cup) | closed (cycle 397): 1013 no longer applied to the icon registries, rejected; recut as #878 |
| #878 | icon: flask, recut of #689 (code verbatim from .claude/proto/flask.ts, after cup; slices round/conical at stroke 2.25 each 0 of 504) | accepted (cycle 398, 1240); back from the merge train (cycle 424): its SVG test timed out at the 5 s default on the slow runner (11–18 s). Fixed in tests/core by explicit timeouts; open again for a redo, code unchanged; redo 1269 (cycle 426): blob 3bce965 and baseline 4429833 identical to the prototype, re-checking on main with the timeout; accepted (cycle 428, 1269) |
| #690 | sprite: herbalist (characters; like wizard, hood up/down, satchel, herbs, animation grind; after wizard) | peer review (1016) |
| #692 | sound: cork (effects ≤ 1.2 s; squeak twist s, then pop at bottle Hz, tightness, squeak; after grain-pour) | accepted (1017) |
| #698 | sprite: herbs (items 16×16; kind sprig/root/mushroom/flower, bundle, size, dried, colour; idle + sway; after pot) | accepted (1040) |
| #699 | sound: stir (effects ≤ 2.5 s; circles, tempo, vessel cup/pot, taps on rng(seed + 1) 8–14 dB above swirl, liquid; after magic) | accepted (1032) |
| #709 | icon: pill (objects; shape capsule/tablet, length, angle, split; full sweep at 0; after bulb) | accepted (1041) |
| #710 | sound: fizz (effects ≤ 2.5 s; seconds, fizz rate, size 8 kHz → 2.5 kHz, drop plop on rng(seed + 1); after cork) | accepted (1042) |
| #711 | model: drying-rack (props; A-frames, width/height/depth, rails 1–4, bunches 0–8 of two-sided leaf cards, dried, ≤ 2 draw calls, ≤ 8000 tris; after peel) | accepted (1044) |
| #712 | sound: drawer (movement ≤ 1.5 s; open/shut, travel, size small/large, contents rattle on rng(seed + 1), stiff; open stop ≥ 6 dB below shut knock; after door-swing) | accepted (1046) |
| #713 | sprite: candle (items 16×16; height, girth taper/pillar, holder none/dish/chamberstick, drips, lit (snuffed: smoke wisp), wax, fire; after torch) | accepted (1048) |
| #714 | sound: blow-out (effects ≤ 2.5 s; breath, strength 600 → 2500 Hz, flutter 8–14 Hz, candles 1–3, ember on rng(seed + 1); after fizz) | rework (1051: ember overruns the end, flutter is a grid-aligned gate) |
| #715 | model: jar (props; albarello/round, height, radius, neck, knob button/ball/none, band (2nd material), lid slides up, ≤ 3 draw calls, ≤ 6000 tris, cylinder collider; after tankard) | accepted (1049) |

## Milestone "Depth 31: carpentry" (estimate 8 tasks)

Cut in cycle 286 for low supply. Anchors clear of the queued patches: sawhorse after drying-rack, planing after saw
(sift and fizz are 7 lines away), carpenter after villager (not blacksmith: it is 3 lines from wizard, where the
queued herbalist inserts). A ruler icon follows once I have prototyped its ticks at stroke 2 (memory: icon acute joints, sweep).

| Task | Asset | State |
|---|---|---|
| #720 | model: sawhorse (props; beam square/plank, splay 8–25°, braces, 1 draw call, ≤ 3000 tris, box collider; after drying-rack; replaces #717) | submitted (1058) |
| #718 | sound: planing (effects ≤ 2.5 s; strokes 1–4, length, wood soft/hard centroid gap ≥ 800 Hz, chatter clicks on rng(seed + 1) as max step ≥ 2×; after saw) | rework (1055: hard gate, click peaks, typo; 1056: unfinished, debug logs, `s[at + i]` with at in seconds, no baseline) |
| #719 | sprite: carpenter (characters 24×32 like blacksmith; cap, apron, pencil, animation plane; after villager) | submitted (1057) |
| #722 | sound: sanding (effects ≤ 2.5 s; strokes 1–8, tempo, grit coarse/medium/fine centroid gap ≥ 1500 Hz, pressure, blow on rng(seed + 1); after writing) | accepted (1064) |
| #723 | model: toolbox (props; open tote, peaked/square ends, dowel at max(handle, sides + 0.08), divider, 1 draw call, ≤ 2500 tris; after tent) | accepted (cycle 297) |
| #721 | sound: nailing (impact ≤ 4 s; blows 1–8, ring rises ≥ 15 % blow 1→3, flush last blow ≥ 10 dB less above 1.5 kHz, tap ≥ 6 dB quieter; after knock) | accepted (1066) |
| #724 | icon: ruler (objects; tilt, ticks 3–5 dropping to 4 where 5 do not fit, width, pattern alternate/even; full sweep 0 of 9072; after hammer) | accepted (1067) |

## Milestone "Depth 32: weaving" (estimate 7 tasks)

Cut in cycle 299 when supply dropped to 1 (0 active agents). Sounds first (no geometry prototype needed); the yarn
icon, weaver sprite and yarn basket model follow once I have prototyped them. Anchors: loom after scrub (9 lines from
sift, where the queued grind inserts), knitting after sanding.

| Task | Asset | State |
|---|---|---|
| #725 | sound: loom (ambience loop ≤ 12 s; pick = treadle 0, shuttle 0.25, beater 0.6 × tempo; beat/shuttle/treadle; whole picks per loop; after scrub) | accepted (1068) |
| #726 | sound: knitting (effects ≤ 2.5 s; stitches 1–12, pace 2–6 Hz, needles metal/bamboo centroid gap ≥ 1500 Hz, yarn pull; after sanding) | accepted (1069) |
| #727 | sprite: weaver (characters 24×32 like laundress; cover, apron, loom, yarn; animation weave: frame loom, shuttle left/middle/right/middle; after carpenter, 5 lines from the queued herbalist insert) | accepted (1070) |
| #728 | sound: snip (effects ≤ 2 s; cuts 1–4, length 0.03–0.2 s, material thread/cloth/paper centroids ≥ 1000 Hz apart, click 4–10 dB above the shear, ring; buffer follows the parts; after knitting, depends on #726) | accepted (1071) |
| #729 | icon: yarn (objects; wraps 2–4 dropping where they do not fit, tilt, bend 0–0.6 around one shared centre, thread from 180° with its control point straight below; prototyped, full sweep 0 of 10584; after ruler) | accepted (1075) |
| #750 | model: yarn-basket (props; wicker of n = stakes | 1 stakes and one spiralling weaver, rope rim of two twisted rods, balls in a ring plus one on top, needles; prototyped in .claude/proto/yarn-basket.ts, 14 968 / 24 620 triangles, 4 draw calls; after spinningWheel) | closed: recut as #760 (the wood material does not bake on 4 mm tubes) |
| #760 | model: yarn-basket, the recut of #750 with `material("wood", p.colour, 4, 300, { plain: true })`; 1091 was right apart from that line | accepted (1100) |

### Depth 33: clock tower (estimate 8)

| Task | What | State |
|---|---|---|
| #758 | sprite: hourglass (items 16×16; height 8–12 rows of glass, width slim/round, stand posts/plates, fill 0.1–0.9 so sand always runs; idle: a gap moves down the stream, (y − f) mod 4; after card) | closed: recut as #761 (submission 1093: an empty glass inside gets the dark contract outline) |
| #761 | sprite: hourglass, recut of #758 with the bulbs filled with the glass base tone, highlight only off the sand | accepted (1101) |
| #762 | sprite: clockmaker (characters 24×32 like carpenter; loupe, apron, waistcoat; animation tinker: pocket watch at chest, tweezer tip steps up-left/up/up-right/up; after villager, 5 lines from the queued herbalist insert) | open |
| #759 | sound: ticking (ambience loop ≤ 12 s; whole tick pairs, two clicks per tick, ring = 0.02 + 0.02·size, room tone ≥ 0.1; prototyped in .claude/proto/ticking.ts, quietest case −32.0 dB RMS; after loom; replaces #757, whose ring floor gave −34.7 dB) | accepted (1099) |
| #763 | sound: clock-strike (impact ≤ 4 s; whirr 0.25 s band 900 Hz with 45 Hz flutter, coiled-gong partials 0.16/1/2.8/5.49 in beating pairs, hammer click, strokes 1.1 s apart; prototyped in .claude/proto/clock-strike.ts, RMS −17.1 to −27.3 dB; after clang) | accepted (1102) |
| #764 | sound: cuckoo (effects ≤ 2.5 s; two pipe notes falling `interval` semitones, octave partial, breath band at f, bellows thump via LowPass.run(x, 160); prototyped in .claude/proto/cuckoo.ts, RMS about −9 dB, 2.15 s at the longest; after cork) | accepted (1103) |
| #765 | model: longcase-clock (furniture, 4 draw calls: wood, paint dial, steel marks/hands, brass pendulum as moving part about z with range narrowed to the trunk; window none/lenticle/long, crest flat/finials/pediment, time for the hands; prototyped in .claude/proto/longcase-clock.ts: 6 184 triangles, bake 0.06 %, glb 0.07 %; after wardrobe) | accepted (1104; own text fix after merge) |
| #766 | sound: winding (effects; ratchet click bursts per turn of a clock key, rub underneath, rising tension; prototyped in .claude/proto/winding.ts; after cork region, far from cuckoo and clang) | accepted (1105; own text fix after merge: "Eine Uhr wird aufgezogen:") |
| #767 | icon: hourglass-icon (objects; open neck n = hw·sec + 0.6, sand pieces by inner area, plates or stand; prototyped in .claude/proto/hourglass-icon.ts, sweep slices 2.25 sharp and 1 round 0 of 3087; after anchorIcon) | accepted (1112) |

### Depth 34: post office (estimate 7)

| Task | What | State |
|---|---|---|
| #768 | sound: stamp (impact ≤ 2.4 s; ink-pad dab 0.2 s before, two-mode thump of the surface desk/counter/stack with rubber slap, lift-off tack; ring 0.45 s so the counter is not cut; prototyped in .claude/proto/stamp.ts, −22.1 dB RMS at the defaults; after knock) | accepted (1107; own describe fix c027df9) |
| #769 | model: parcel (props, 3 draw calls: paper, twine plain, label plain; string cross/single/none as flat bands e 2.5 mm × s 4 mm, bow with two tilted torus loops and two tails, label in the +x/+z quarter from rng(seed + 1), count 1–3 stacked on the band; prototyped in .claude/proto/parcel.ts: 2 180 / 4 652 triangles; after mailbox) | accepted (cycle 327) |
| #770 | sprite: postman (characters; peaked cap or bare head, uniform jacket, satchel toggle, deliver animation with the letter rising to the chest; written on the clockmaker brief pattern; after clockmaker) | accepted (1125) |
| #771 | icon: postage (objects; half-round perforation bites rb = hw + 0.7, spacing 2·√((rb+hw)² − hw²) + 0.9, picture mountains/heart/none in a box m = rb + hw + CLEAR, tilt ±15 via turn(); prototyped in .claude/proto/postage.ts, four sweep slices 0 of 756; after hourglassIcon) | accepted (1192, cycle 379) |

All six accepted.

### Depth 42: pottery (estimate 6)

Planned: potters-wheel sound (ambience loop), potters-wheel model (id clash: the model needs another id, e.g. `throwing-wheel`), kiln model (architecture), potter sprite (characters, #842), wedging sound (impact, #841), pottery icon (objects; grep `pot`, `vase`, `jug` across kinds). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #840 | sound: potters-wheel (ambience loop ≤ 12 s; drive kick/electric, speed 60–240 rpm, hands, wobble, wetness, seconds; whole even number of turns per loop, kick every two turns, hands band 1.3/2.2 kHz swelling per turn, squelch grains from rng(seed + 1); code verbatim from .claude/proto/potters-wheel.ts: 8 s, rms −19.8 dBFS; after spinning) | accepted (1193) |
| #841 | sound: wedging (impact ≤ 4 s; wire hiss 1700→3100 Hz with an 880 Hz twang, 1–5 slams with thud, body 110 − 8·kg Hz and wet smack, lift squelch from rng(seed + 1 + k) except after the last; code verbatim from .claude/proto/wedging.ts: 2.32 s, rms −19.6 dBFS; after mailSlot) | accepted (1194) |
| #842 | sprite: potter (characters 24×32 on the keeper pattern; rolled sleeves, bib apron with clay stains, scarf/cap/none, pot/bowl/vase held in both hands at rows 21–22, animation shape lump → cone → opened → ware; forearms, then clay, then 1-px hands; 36 / 39 bowls / 37 porcelain colours; code verbatim from .claude/proto/potter.ts; after keeper) | accepted (1195) |
| #843 | model: throwing-wheel (props, 4 draw calls, ≤ 8000 triangles; kick wheel: frame on runners, table board, turned splash pan, seat at -z on back posts clear of the pan, iron shaft and head, wooden boards or cast-iron flywheel, clay none/lump/pot/bowl; rig head about y; code verbatim from .claude/proto/throwing-wheel.ts: 6252 triangles, baked 0.36 %, glb 0.46 %; after grindstone) | accepted (1196) |
| #844 | model: kiln (architecture, 4 draw calls, ≤ 9000 triangles; turned brick body beehive (dome + chimney) or bottle (belly + neck), 1–4 fireboxes spread over the back with arched glowing/cold mouths, door frame at +z bricked up or open, 0–4 iron hoops as torus arcs with a gap over the door; code verbatim from .claude/proto/kiln.ts: 3964 triangles, 3 calls, baked 0.27 %, glb 0.29 %; after breadOven) | accepted (merged d645268) |
| #861 | icon: vase-icon (objects; vase / amphora / jug, height 14–20, belly 9–14 (amphora at most 0.75 of the height), neck 0.25–0.5 of the belly, band; amphora ears as one cubic curve from the rim onto the shoulder along its normal; code verbatim from .claude/proto/vase-icon.ts; four corner slices 0 of 432; after lighthouseIcon) | accepted (1216) |
| #772 | sprite: envelope (items 16×16; back view, flap 0.4–0.8 of the height with unbroken `line` edges, folds, seal; open: flap flat, flap up with letter top, letter risen; prototyped in .claude/proto/envelope.ts; after hourglass) | accepted (1127, pixel-identical to the prototype) |
| #773 | sound: mail-slot (impact ≤ 3.2 s; tick, hinge squeak, slide per letter, clack hz 1500/950 with spring, landing on rng(seed + 1) inside the clack ring; prototyped in .claude/proto/letterbox.ts, clack 17 dB above the slide at the defaults; after stamp) | accepted (1128; German wording fix by the lead after the merge) |

### Depth 43: mine (estimate 6)

Planned: ore-tip sound (impact, #862), mine-entrance model (architecture: timbered adit portal with rails running in), ore-vein surface (stone: rock with metallic veins; one voronoi in the height), miner sprite (characters: helmet with lamp, pick), pickaxe icon (objects; id `pickaxe-icon`, the sound has `pickaxe`), plus one rework. Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #862 | sound: ore-tip (impact ≤ 3.2 s; latch clonk 900 Hz partials, thump 110 − 50·size Hz, slide grains at 2600 − 1700·size Hz in 20 ms slices thinning over the last third, rumble, chute 1250 Hz / bin 380 Hz / heap ring, last lumps from rng(seed + 1); code verbatim from .claude/proto/ore-tip.ts: 1.72 s, rms −18.9 dBFS; after wedging) | accepted (1218) |
| #863 | surface: ore-vein (stone, tile 1 m; voronoi chunks (blocks 3–10) + fbm relief in the height, veins as a warped slanted sine zero crossing (veins 1–5, width in m, wander) + side veins + ore grains in colour, roughness and metalness only; presets gold, copper, iron, coal; code verbatim from .claude/proto/ore-vein.ts: baked 0.57 %; after marble) | accepted (1220) |
| #864 | model: mine-entrance (architecture; one rock grid hill with a notch at the opening, face upright at the portal and leaning back at the flanks, dark lining, timber sets 0.9 m apart (sets 1–5), timber or masonry arch portal, boards from rng(seed + 1), 0.6 m track 2 m out; code verbatim from .claude/proto/mine-entrance.ts: 8218 triangles, 4 calls, baked 0.55 %, glb 0.73 %; after kiln) | accepted (1221) |
| #865 | sprite: miner (characters 24×32 on the potter pattern; helmet / leather cap / bare head, lamp on the headwear or the belt, stubble or full beard, coal dust, pick over the shoulder, dig swing: wound up behind the back, upright before the face, struck before the feet, pulled back level; 37 of 40 colours; code verbatim from .claude/proto/miner.ts; after potter) | accepted (1222) |
| #866 | icon: pickaxe-icon (objects; tilt 0–60°, head pick / mattock, curve 0–1, handle 0.55–0.8; outlined handle and head middle, solid tapering points, mattock blade open and widening away from the handle, solid fillets at the handle; code verbatim from .claude/proto/pickaxe-icon.ts; slices 0 of 294 ×3, 0 of 432; after vaseIcon) | accepted (1224) |

### Depth 44: observatory (estimate 6)

Planned: dome-turn sound (ambience loop, #867), telescope model (props: brass refractor on a tripod or pier, rig tilt), observatory model (architecture: drum with a slotted dome, shutter as a moving part), astronomer sprite (characters on the potter/miner pattern: robe or coat, telescope or star chart), telescope-icon (objects), plus one item (sprite or icon: star chart / orrery). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #867 | sound: dome-turn (ambience loop ≤ 12 s; wheels rumble at 260·(90/260)^size Hz, three bogies at 0/0.27/0.61 of a 0.8 m joint spacing clack twice 0.35 m apart, gear whine 420 − 160·size Hz, motor hum 100/200 Hz or crank swell 0.9 Hz, shell creaks from rng(seed + 2); code verbatim from .claude/proto/dome-turn.ts: 8 s, rms −22.6 dBFS; after pottersWheel) | accepted (1226) |
| #872 | model: telescope (props, 4 draw calls, ≤ 6000 triangles; refractor tube with bands, dew shield, lens, focuser with knobs and eyepiece, cradle rings and side plate, optional finder; hangs at the side of a brass stem on an axle; wooden tripod with legs at 60°/180°/−60° and spreader, or cast-iron pier; rig tube about [−1, 0, 0] from level to 75°; code verbatim from .claude/proto/telescope.ts: 3316 triangles; after throwingWheel) | accepted (1232) |
| #873 | sprite: orrery (items 16×16, grounded; sun ball r 2.5 on a 1-px rod over a stepped foot or tripod; planets blue (moon) / red inside / green outside on dark metal arms, far half behind the sun; idle 8 frames; code verbatim from .claude/proto/orrery.ts; after hourglass) | accepted (1233) |
| #874 | sprite: astronomer (characters 24×32; long coat with belt and button strip, hat / scholar's cap / none, spectacles, beard none/short/long, brass stars; brass spyglass under the arm or hanging, observe 4 frames raising it 20°/30°/40°/30° from the side; 33 of 40 colours; code verbatim from .claude/proto/astronomer.ts; after wizard) | accepted (1234) |
| #875 | icon: telescope-icon (objects; tube tilted 15–45° widening by aperture 0–1, solid dew shield, eyepiece stub; tripod (neck + 3 legs), pillar with foot, or none = spyglass with two drawtubes; 4 sweep slices of 420 at 0; code verbatim from .claude/proto/telescope-icon.ts; after milk, clear of the queued pickaxe lines) | open |
| #876 | model: observatory (architecture, 6 draw calls, ≤ 9000 triangles; round tower R 2–5 m on a stone plinth, rendered or rubble stone, door in a stone surround with step; dome shell 8 cm with slit from the front rim over the crown, shutter strip sliding back by `shutter` 0–1 (a parameter: movable parts cannot nest), dark skirt ring, telescope on a pier inside aimed at `altitude`; rig dome about [0, 1, 0] 0–360; code verbatim from .claude/proto/observatory.ts: 4600 triangles; after lighthouse) | accepted (1236) |

### Depth 45: tailor (estimate 6)

Planned: sewing-machine sound (ambience loop, #877), dress-form model (props: tailor's dummy on a stand, adjustable torso), sewing table model (furniture: treadle sewing machine on a cast-iron stand, handwheel as moving part; id `sewing-table`, the sound takes `sewing-machine`), tailor sprite (characters on the potter/miner pattern: tape measure round the neck, pincushion, scissors), spool icon (objects: thread spool with needle), plus one item sprite (button or thimble). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #877 | sound: sewing-machine (ambience loop ≤ 12 s; whole treadle cycles of four stitches per loop, needle tick 3 kHz + take-up clack 1.2 kHz a quarter stitch later, whirr band 650 Hz swelling per stitch, treadle knock 120 Hz every four stitches or motor hum 100/200/300 Hz; code verbatim from .claude/proto/sewing-machine.ts: 8 s, rms −21 dBFS; after spinning) | accepted (peer review), waits for the merge train |
| #880 | model: dress-form (props, ≤ 6000 triangles, 4 calls; grid torso from hip/waist/bust girths via Ramanujan ellipses, sloping shoulders, neck knob; pole with collar, tripod of three grid legs or iron disc foot; rig torso slide 0–0.25 m; code verbatim from .claude/proto/dress-form.ts: 4408 triangles, 3 calls, baked 0.05 %, glb 0.05 %; after yarnBasket) | accepted (peer review, 1239), waits for the merge train |
| #881 | sprite: sewing-kit (items 16×16; kind thimble/button/spool, size 4–6, holes "2"/"4", needle; idle + 4-frame shine; code verbatim from .claude/proto/sewing-kit.ts; after hourglass) | accepted (peer review), waits for the merge train |
| #882 | sprite: tailor (characters 24×32 on the potter/astronomer pattern; waistcoat with buttons, yellow tape measure round the neck, spectacles, hair short/bun/bald, pincushion in the cloth colour, scissors; cut animation 4 frames with cloth before the waistcoat; 38 colours at the defaults, ≤ 39 over 300 random sets; code verbatim from .claude/proto/tailor.ts; after astronomer) | accepted (1242), waits for the merge train |
| #883 | icon: spool (objects; flanges as strokes, the thread an area with rows cut side to side, a loose end unwinding from the top row; width 0.7–1.3, fill 0.5–0.9, rows 0–3, thread; all 10080 sweep combinations 0 fail, badge off; code verbatim from .claude/proto/spool.ts; after yarn) | accepted (1243), waits for the merge train |
| #884 | model: sewing-table (furniture, 4 draw calls, ≤ 18000 triangles; top with 0–3 drawers per side outside two cast-iron side frames with a ring each, lattice treadle, pitman rod to a 0.26–0.4 m flywheel whose axle rises with its radius, belt to the handwheel of a paint-black machine; rig handwheel about x 0–360; code verbatim from .claude/proto/sewing-table.ts: 15248 triangles, baked 0.30 %, glb 0.33 %; after stove) | accepted (1244), waits for the merge train |

### Depth 46: print shop (estimate 6)

Planned: letterpress sound (impact, #885), printing-press model (furniture or props: iron hand press with platen, bar and bed on rails; rig bar), type-case model (furniture: sloped case with compartments on a frame, drawers below), printer sprite (characters on the tailor pattern: apron, ink-stained hands, composing stick), type icon (objects; grep `type`, `letter` across kinds), plus one item sprite (ink roller, #886). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #885 | sound: letterpress (impact ≤ 4 s; bed rumble in 220 − 90·size Hz with crank ticks and stop knock, bar creak 760→520 Hz, platen thump 140 − 80·size Hz two modes + tympan slap + four iron partials, bar knock 420 Hz with clack, bed out, sheet peel from rng(seed + 1); code verbatim from .claude/proto/letterpress.ts: 2.17 s, rms −22.4 dBFS, longest 3.28 s; after oreTip) | done |
| #886 | sprite: ink-roller (items 16×16; brayer: roller on top with light end face, axle pin, wire arm down and back to the middle, ferrule and handle below, knob when turned; specks move one row per frame in `roll`; width 6–10, diameter 3–5, handle 3–6; presets brayer, red-ink, paint-roller, dry; code verbatim from .claude/proto/ink-roller.ts blob ef3e415, baseline blob d5641cc; after key) | done |
| #887 | model: type-case (furniture; cabinet on a plinth, 6–20 case fronts with label holder and half-round pull, sloping top 0–20° with ledge and an open case (California job case or 7 × 14 grid, heaped lead type in 3 cm blocks from rng(seed + 1)); top case slides out as `case`; 11304 triangles / 4 draw calls at the defaults, heaviest 20120; code verbatim from .claude/proto/type-case.ts blob 6c2c625 (the submitted file lacks the proto's trailing blank line, blob bcd411a), baseline blob eb282a0; after serverRack) | accepted (1248) |
| #888 | sprite: printer (characters 24×32 on the tailor pattern; rolled sleeves with red garters, long apron with bib, folded paper hat with print dots, ink stains and black fingertips; `set` loop: composing stick in the far hand, near hand lifts a letter and sets it; build, hair, paperHat, garters, inked; presets printer, compositor, master-printer; ≤ 38 colours over 300 random sets; code verbatim from .claude/proto/printer.ts blob 59fbfb9, baseline blob 9c46405; after weaver) | accepted (1249) |
| #889 | model: printing-press (props; cast staple with Albion arch + spring box or Columbian straight head + counterweight lever and ball, ribbed platen on a spindle, rails on two turned legs with a rounce, bed run out with a chase and type lines, tympan with parchment hinged at the bed front (`tympan` 0–100°), bar hub with arm forward and lever to the right (`bar` 0–70° about −y); 4140 triangles / 4 draw calls at the defaults, heaviest 4288; code verbatim from .claude/proto/printing-press.ts blob 8d76553, baseline blob 7c723b9; after grindstone) | accepted (1251, peer review) |
| #891 | icon: type-sort (objects; a sort seen onto its face: rounded body, a letter of straight strokes F / E / T / H, reversed by default; width 13–20, height 0.9–1.3 of the width, size 0.6–1; the face grows around a letter too small for clear gaps; presets sort, readable, wide; code verbatim from .claude/proto/type-sort.ts blob b1ed793, baseline blob 81771fa; four slices 0 of 252, probe 0 of 21168 badge off; after vaseIcon) | accepted |

### Depth 47: cobbler (estimate 6, done)

Planned: stitch sound (effects, #892), cobblers-bench model (furniture, #894), boots model (props: a pair of boots, shaft height, toe shape, laces), cobbler sprite (characters on the printer/tailor pattern: leather apron, awl and hammer, shoe on the lap), boot icon (objects; grep `boot` across kinds, it may need `boot-icon`), plus one item sprite (shoe). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #892 | sound: stitch (effects ≤ 2.5 s; per stitch awl crunch at 2600 − 220·thickness Hz with a pop at 300 − 25·thickness Hz, one (single) or two (saddle) pulls with a friction band 900 → 1600 Hz and a wax squeak 1.1–1.35 kHz under a 35–60 Hz sine flutter, tug thump 150–170 Hz with creak grains from rng(seed + 1 + k); pull shrinks to fit 2.4 s; code verbatim from .claude/proto/stitch.ts blob 3fe286c, baseline blob 65f06e8: 2.39 s, rms −21.6 dBFS; after snip) | accepted |
| #893 | sprite: shoe (items 16×16; a leather shoe or boot from the side, toe right: shaft 0–6 px with a pull tab, toe round / pointed (+1 px) / square, heel 1–3 px with a gap under the arch, cream laces and bow, toe-cap seam; `shine` 4 frames with a glint on the toe cap; presets oxford, work-boot, riding-boot; 14 colours at the defaults; code verbatim from .claude/proto/shoe.ts blob 779fe8d, baseline blob ab561b0; after sack) | accepted |
| #894 | model: cobblers-bench (furniture, 4 draw calls, budget 6000; seat board on four turned legs splayed 8°/10°, dished leather seat (paint) at −x, tray at +x with two rows of 2–5 compartments and tack heaps from rng(seed + 1), drawer between the legs sliding to +z, iron post with a turned last flattened sole-up; 3896 triangles, heaviest 4424; code verbatim from .claude/proto/cobblers-bench.ts blob 463b5c8, baseline blob ca768ff; after typeCase) | accepted (1255) |
| #895 | sprite: cobbler (characters 24×32 on the printer pattern; rolled sleeves, leather apron with bib, flat cap in the trouser ramp with a peak, awl handle in an apron pocket, spectacles; `hammer` loop 4 frames: shoe held sole up (tan sole in a fixed HOLZ tone, upper in `shoe`) in the far hand, hammer up in frames 0/2 and on the sole in 1/3; presets cobbler, shoemaker-woman, master-cobbler; ≤ 38 colours over 300 random sets; code verbatim from .claude/proto/cobbler.ts blob fb2ade2, baseline blob 2f150ad; after conductor) | accepted (1256) |
| #896 | model: boots (props, 3 draw calls, budget 20000; per boot a sole with 4 mm welt bent from the heel block (tH 0.27) to the floor at the ball with toe spring, an upper grid over the foot pressed onto the shaft wall inside the shaft, an elliptic open shaft with lining (sole colour) and insole, laces as strips on instep and shaft front; toe round/pointed/square; pair / splayed 12° (left 4 cm back) / single; presets work-boots, riding-boots, ankle-boots, western-boot; 10976 triangles, heaviest 14896; code verbatim from .claude/proto/boots.ts blob 3b1a982, baseline blob 3c4b8a1; after sack) | accepted (1257) |
| #897 | icon: boot (objects; a boot from the side, toe right: shaft 3–12, length 13–19, heel 0–3 with a gap under the arch (the ankle rises by the heel; the heel drops in 0.25 steps until the gap edge keeps pen + CLEAR + 0.3 from the instep and toe cap), toe round/pointed/square, 2–4 eyelet dots inside the shaft front; presets work-boot, riding-boot, western-boot, ankle-boot; code verbatim from .claude/proto/boot.ts blob cab3e95, baseline blob 82b566b; four vitest slices 0 of 504; after vaseIcon) | accepted (1258, by peer review) |

### Depth 48: barber shop (estimate 6)

Planned: barber-pole model (props, #898), barber chair model (furniture, #902), barber sprite (characters on the printer pattern: white tunic, comb and scissors), razor icon (objects; grep `razor`), strop sound (#899), shaving-brush item sprite (#900). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #898 | model: barber-pole (props, 4 draw calls, budget 16000; turned foot with cove, post with a ring, flared metal caps 1 cm over a striped cylinder, ball on a neck / flat dome / turned spire; helical paint stripes as grid() strips per band, red-white-blue-white or red-white × 1–3 sets, rig `stripes` turns 0–360° about y; radius clamped to (h − 0.37)/4, stripe length to leave ≥ 0.12 m of post, turns scaled by S/length; 7792 triangles, heaviest 12400; code verbatim from .claude/proto/barber-pole.ts blob 3b5f436, baseline blob 3b41dd9; after lampPost) | accepted |
| #899 | sound: strop (effects ≤ 2.5 s; per stroke a bandpass swish (leather 1.8 kHz Q 0.9, canvas 3 kHz Q 1.1 plus a grainy rasp band at 1.8×), sine² rise over 30 %, cosine fall over 35 %, strokes back −1.5 dB and 7 % lower, body under 450 Hz with pressure; flip clicks 3.8–4.4 kHz ~10 ms at each turn from rng(seed + 1); strokes 1–10 fit by 2.2 s; code verbatim from .claude/proto/strop.ts blob da86995, baseline blob fd9cf11: 2.05 s, rms −16 dBFS; after bellows, clear of the stitch diff) | accepted (1260) |
| #900 | sprite: shaving-brush (items 16×16; knot 6–10 px bulb or fan, loft 3–6 rows, ferrule row, handle 3–5 rows turned (collar, waist, foot) or straight; badger/boar/synthetic hair ramps (root, band, tips); optional 2-row lather with seeded bubbles; `lather` loop 4 frames leans the upper knot 0/+1/0/−1; ≤ 26 colours; code verbatim from .claude/proto/shaving-brush.ts blob e64779a, baseline blob 98976b1; after key) | peer review (1261) |
| #901 | sprite: barber (characters 24×32 on the cobbler pattern; jacket with collar row and side buttons or waistcoat over a shirt; hair parted/short/bald, beard none/moustache/full in the hair colour; comb in the breast pocket; `cut` loop 4 frames: scissors open in 0/2, shut in 1/3, comb held across; ≤ 31 colours over 300 random sets; code verbatim from .claude/proto/barber.ts blob d6c7126, baseline blob 9d5a238; after villager, clear of the queued cobbler, printer, tailor, shoe and shaving-brush diffs) | accepted (1262) |
| #902 | model: barber-chair (furniture, 4 draw calls, budget 8000; enamel pump base round (turned dome) or square (stepped), enamel housing with chrome ring and piston, pedal to the right; chrome seat plate, leather seat 0.11 m; arms with enamel sides, leather pads, chrome knobs; footrest plate with 5 ribs or a bar on two struts; leather back with optional headrest as rig `back` 0–40° about axis [-1,0,0], hinge (0, S − 0.05, −0.22); 6800 triangles, heaviest 6840; code verbatim from .claude/proto/barber-chair.ts blob 275c046, baseline blob f96c224; after throne) | accepted (1263) |
| #903 | icon: razor (objects; a safety razor: head across a straight handle, turned by tilt 0–60° about the head’s foot; handle 0.6–0.85 and head width 0.35–0.6 of L via largest(10, 30); head height max(pen + 2.25, 0.12 L), flat or domed cap (rises hoch/4); optional knob of height max(pen + 2, 0.12 L) and half-width b + 0.75; a straight-razor variant did not read at 24 px and was dropped; eight probe slices and four vitest slices of 432 all 0; code verbatim from .claude/proto/razor.ts blob 35d4f45, baseline blob 1430314; after yarn, clear of the queued boot diff) | accepted 1264 (cycle 422), waiting for merge |

### Depth 49: toy shop (estimate 6)

Planned: spinning-top sound (effects, #904), rocking-horse model (props: bow rockers, carved head, saddle; rig `rock`), toymaker sprite (characters on the barber pattern: apron, magnifier, little wooden toy), puzzle icon (objects; a jigsaw piece, common in apps for plugins), one toy item sprite (teddy-bear, #905), toy-box model (props: lidded chest with painted panels; lid rig). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #904 | sound: spinning-top (effects ≤ 2.5 s; string pull 3.2→1.4 kHz or finger snap, landing knock, scrape band pulsing per turn 30/size → 12/size per s, wobble taps 5→28 per s in the last 40 %, three clacks with shrinking gaps and a roll; tin humming top 400/size Hz sinking a fifth; code verbatim from .claude/proto/spinning-top.ts blob 75ebff2, baseline blob 77eb3ad: 1.85 s, rms −25.7 dBFS; after reel) | accepted (cycle 424, 1265; identical to the prototype), waits for the merge train |
| #905 | sprite: teddy-bear (items 16×16; sitting bear: head 6–8 px, body 6–9 px, round ears with a light spot or small ears, button eyes, dark nose over a light muzzle, light belly and soles (patches off: one colour), optional bow at the neck in `ribbon`; `wave` loop 4 frames raises the right-hand arm 0/1.5/3/1.5 px; presets classic, honey, polar, baby; ≤ 17 colours over 300 random sets; code verbatim from .claude/proto/teddy-bear.ts blob b17cb53, baseline blob b35dd1b; after drinks, clear of the queued shoe and shaving-brush diffs) | accepted (1266) |
| #906 | sprite: toymaker (characters 24×32; stout old man in shirt and bib apron, flat cap in the apron colour, moustache, small spectacles (light lens beside each eye); `paint` loop 4 frames: holds a wooden soldier (2×5) or little horse (5×4) before the chest, a brush with a tip in the toy colour dabs at it; presets toymaker, horse-carver, apprentice; ≤ 37 colours over 300 random sets; code verbatim from .claude/proto/toymaker.ts blob e10cb6b, baseline blob 11df3e1; after miner, clear of the queued cobbler, printer, tailor, barber, teddy-bear, shoe and shaving-brush diffs) | accepted (cycle 426, 1267) |
| #907 | model: toy-box (props; painted box, raised panels in a second colour front/back/sides (1–4 across), feet bun/plinth/none, side grip rails, flat lid with a top panel overhanging front and sides 0.015 m, rig `lid` 0–100° about the top of the back wall; presets nursery, circus, window-seat; 6308 triangles / 4 calls, heaviest 7812; code verbatim from .claude/proto/toy-box.ts blob 435ad82, baseline blob 13b259d; after chest) | submitted 1268 (own runner; blob 435ad82 and baseline 13b259d identical to the prototype, registry lines match); review points set, waits for peer review |
| #908 | model: rocking-horse (props, 4 draw calls, budget 14000; painted horse: egg body with chest and rump, legs with thighs and knees spread by stride 0–30° onto two bow rockers (extruded annular sectors, radius curve 1.2–3 m, overhang 0.08–0.35 m beyond the hooves) with three cross bars, neck at 35–70°, head 37° down, ears, eyes, noseband and strap, grip through the head, saddle cloth sector and seat, tail, optional mane of 7 alternating tufts and a forelock; seat 0.45–0.85 scales the horse; rig `rock` ±14° about the arc centre (0, R, 0), narrowed so the contact stays on the middle 70 % of the arc; 7396 triangles; code verbatim from .claude/proto/rocking-horse.ts blob 7ea4e0b, baseline blob 1ae1669; after sawhorse, clear of the queued barber-chair, barber-pole, boots, cobblers-bench, printing-press and toy-box diffs; needs lead commit 36a6512) | accepted (cycle 429, 1270; identical to the prototype), waits for the merge train |
| #909 | icon: puzzle (objects; a jigsaw piece: square body with rounded corners round 0–2, cut corner (knobs top and right), edge (plus a socket at the bottom) or single (knob right, socket left); knob head r = knob·side (0.16–0.24), neck half-width max(0.55 r, (pen + 1.55)/2), head ≥ 1.25 × neck, head capped to leave CLEAR beside a socket; size 16–21.5 measured ink to ink with one knob across, a small piece with a heavy stroke grows to fit a socket; five probe slices of 540 all 0, vitest slices size 16 / knob 0.24 / edge and single 0 of 180; code verbatim from .claude/proto/puzzle.ts blob eb094ef, baseline blob 6dd381c; after sliders, clear of the queued flask, spool and razor diffs) | accepted (1271), waits for the merge train |

### Depth 78: florist (estimate 6)

Planned: cellophane sound (#1111, effects), flower-stand model (props: a tiered wooden stand of zinc buckets with bunches of cut flowers; tiers 1–3, buckets per tier), hanging-basket model (props: a wire basket lined with moss, trailing flowers, three chains to a hook; on a wall bracket as an option), bouquet item sprite (items 16 × 16: a cone of paper or cellophane with flower heads on top and a bow), florist sprite (characters on the bellhop/clerk pattern: apron, rolled sleeves, a bouquet or a watering can at work), flower icon (objects; id `flower` was free on 7 Dec: petals round a centre on a stem with a leaf; needs an area). Ids cellophane, flower-stand, hanging-basket, bouquet, florist and flower were free across kinds on 7 Dec (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1111 | sound: cellophane (effects ≤ 2.5 s; 1–4 squeezes, each a sin² swish band 900 + 1600 st − 400 sheet Hz, two grain layers (mid 2.2–4 kHz, bright 5–9 kHz, bell-shaped) and round((1 + 4 crackle) st lang 2) highpass snaps from rng(seed + 1); duration 0.3–2.2, stiffness, crackle, sheet; presets bouquet, sweet-wrapper, tissue-paper, crumple; defaults 1.35 s, rms −25.8 dBFS; code verbatim from .claude/proto/cellophane.ts blob c287be3, baseline 3c4f495; registry after bikeBell) | accepted (cycle 610, 1484; identical to the prototype), merged |
| #1112 | model: flower-stand (props, 4 draw calls (wood, zinc at an effective density of 600, plain leaf, blossom paint); stepped staging of 1–3 tiers 0.34 m deep, rise 0.15–0.4 m, width 0.6–2 m (middle legs over 1.3 m), 1–6 turned zinc buckets per tier, 3–10 fanned stems per bucket, bloom tulip/rose/daisy/mixed, greenery share; presets tulip-stand, rose-bench, market-staging; defaults 13068 triangles, heaviest tested 17348, all-daisy worst 28008 of 30000, 104.5 kg; code verbatim from .claude/proto/flower-stand.ts blob 982db4a, baseline 78ed5a2; registry after luggageTrolley) | merged (52ac7be) |
| #1113 | model: hanging-basket (props, 4 draw calls (iron wire at rust 0.1, plain leaf coir liner at an effective density of 500, plain leaf green, blossom paint; "none" 3); half-ellipsoid basket depth 0.85 R with 8 tube ribs and 3 rings, liner closed by compost under the rim; 3–4 chains of oval links to a ring and S-hook chainLength 0.25–0.7 above the rim; mound of 8 + 18 fullness plants with 3 low leaves each; 5 + 7 fullness trailing stems hanging trail 0–0.6 with leaf pairs and blooms every other node; bloom petunia (closed turned trumpet)/geranium (5 icosahedron florets)/none; built rim at 0, lifted by the lowest bounding box; presets petunia-basket, geranium-inn, ivy; defaults 12922 triangles, heaviest tested 22940, worst max case 23628 of 30000, 4.6 kg, 0.856 m tall; contacts 0 of 22; code verbatim from .claude/proto/hanging-basket.ts blob 228e67e, baseline 0454da4; registry after flowerStand) | open |

### Depth 77: hotel (estimate 6, all accepted)

Planned: service-bell sound (#1105, ui), luggage-trolley model (props: a brass bellman's cart with a carpeted deck, an arched hanging rail and four castors; a few suitcases as an option), reception-desk model (furniture: a counter with a raised top, panelled front, a key rack or pigeonholes behind as an option), bellhop sprite (characters on the usher pattern: pillbox hat, short jacket with buttons, carrying a suitcase at work), room-key item sprite (items 16 × 16: an old key on a big brass or wooden fob with a number, or a key card), bed icon (objects; id `bed-icon`, since the model takes `bed`: a bed from the side with a pillow, common in apps for hotels and sleep). Ids service-bell, luggage-trolley, reception-desk, bellhop, room-key and bed-icon were free across kinds on 6 Dec (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1105 | sound: service-bell (ui ≤ 4 s; per strike a bandpass 900–1200 Hz button clack 12 ms before and a softer one 90 ms after (press 0–1), five dome partials 1/2.32/4.25/6.63/9.2 each doubled 1–3.5 Hz apart (scaled by pitch/2300) for a slow beat, upper partials die faster, brightness lifts them and the hammer tick; strikes 1–4 with gap 0.12–0.6 s and timing jitter from rng(seed + 1); pitch 1200–3500, ring 0.4–3 s; presets hotel, impatient, order-up, old-brass; defaults 1.92 s, rms −23.8 dBFS; code verbatim from .claude/proto/service-bell.ts blob 087fd72, baseline 6b8b78d; registry after scannerBeep) | accepted (1478) |
| #1106 | sprite: room-key (items 16 × 16; a key across the top, bow on the right with a 2 × 2 hole, teeth up at its left end; under the bow a pear, oblong or diamond fob 6–9 px long, half width 2–3, a hole at the top, an optional cream plate with a dark number stroke, a glint down the left side in `shine`; presets grand-hotel, motel, inn; 144 combinations clear of the ring and centred; code verbatim from .claude/proto/room-key.ts blob f8f1d6c, baseline 06c416b; registry after coatHanger) | accepted (1479) |
| #1107 | model: reception-desk (furniture; guest side a tall front, panels, fluted reeds or plain, under a ledge of wood or marble 6 cm over it with a brass rail on brackets; staff side a lower work top 0.7–0.8 m on stepped end panels, an upstand, a bottom shelf and three drawers with brass knobs; optional brass service bell on the ledge; length 1.2–4, height 1–1.2, depth 0.6–0.9; presets grand-hotel, art-deco, guest-house; 4 draw calls, 3772 triangles, contacts 0 of 25; code verbatim from .claude/proto/reception-desk.ts blob ee501bf, baseline 084e268; registry after barCounter) | accepted (1480) |
| #1108 | model: luggage-trolley (props; a wooden deck with carpet and rubber bumper on four swivel castors with hubs; a 25 mm tube frame on flanges: arch (half circles at both ends, hanging rail crown to crown), square (end frames, corner balls, rail) or handle (push handle at the left end only); length 0.9–1.4, width 0.55–0.75, height 1.5–2, wheel 0.05–0.1; presets grand-hotel, modern, station; 4 draw calls, 2872 triangles, contacts 0 of 22, 29.9 kg; code verbatim from .claude/proto/luggage-trolley.ts blob bb7b9dd, baseline b49685b; registry after suitcase) | accepted (1481) |
| #1109 | sprite: bellhop (characters 24 × 32 on the usher pattern; jacket with a trim stand-up collar and one column of 2-px buttons, a long coat to row 26 with a trim hem and two button rows, or a waistcoat with a bow tie; pillbox, peaked cap or none; short hair or bun; a brown suitcase (6 × 5 from the side, 3 × 5 edge-on from front and back, strap and handle in AUGE) lifted 0/2/4/2 at work, or a silver salver with a white letter on the flat hand held out (side) or lifted (front); presets bellboy, doorman, concierge; colmax 37, 72 combos clear of the ring; code verbatim from .claude/proto/bellhop.ts blob 2c0b970, baseline fe86351; registry after usher) | accepted (1482) |
| #1110 | icon: bed-icon (objects; one outline: headboard post on the left down to the bottom, a mattress block 0.18w (≥ pen + 1.6), optional low (max(0.08w, gap)) or high (half the headboard) footboard; a rounded pillow one gap above the mattress and right of the headboard (or none); headboard rises `head` 0.5–4 above the pillow; legs 0–3 under both ends; export bedIcon, lib alias bedIconObj; presets hotel, dormitory, box; 12096 combinations 0 fail (icon-probe, badge off); slice {"head":1} 0 of 1512; code verbatim from .claude/proto/bed-icon.ts blob 133dcb0, baseline 31c7655; registry after clapperboard) | accepted (cycle 609, 1483; identical to the prototype) |

### Depth 76: cinema (estimate 6, all accepted)

Planned: film-projector sound (#1099, ambience loop), popcorn-machine model (props: a cart with a glass cabinet, a kettle hanging from the roof, a heap of popcorn, a sign panel; size in real units), cinema-seats model (furniture: a row of upholstered folding seats with shared armrests, rig `seat` folding up; seats 1–6 in real widths), clapperboard icon (objects: a film clapper with a striped hinged top, common in apps for video and film), popcorn item sprite (items 16 × 16: a striped paper tub heaped with popcorn), usher sprite (characters on the clerk pattern: uniform with a cap and a torch at work). Ids film-projector, popcorn-machine, cinema-seats, clapperboard, popcorn and usher were free across kinds on 6 Dec (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1099 | sound: film-projector (ambience loop 4–12 s: per frame at fps 16–30 a claw tick 2.5 kHz (partner 1.61×, 3.5 ms) and a third of a frame later a 700 Hz gate clack (2.3×, 6 ms) from rng(seed + 1); wear jitters the frames and adds a second 1.8 kHz clatter at half a frame with chance wear/4; motor 100/200/300 Hz and a 900 Hz fan band; reel rub 1.6 kHz swelling once per turn (round(seconds/2) turns) with a 380 Hz saw creak; presets cinema, home-movie, silent-film; defaults rms −17 dBFS; code verbatim from .claude/proto/film-projector.ts blob a12fd20, baseline 89c4ac2; registry after spinCycle) | accepted (cycle 598, 1472; identical to the prototype) |
| #1100 | sprite: popcorn (items 16 × 16; rows of 3 × 3 puffs without their top corners, each row shorter, over a striped bucket narrowing by 2 px, a white bag with a band or a box with upright flaps 1 px outside; corn #e8d49a; 162 combos 0 ring hits, colmax 17; code verbatim from .claude/proto/popcorn.ts blob 008d690, baseline df795cf; registry after coatHanger) | accepted (cycle 599, 1473; identical to the prototype) |
| #1101 | model: popcorn-machine (props; show case with painted square posts, steel kick rail, glass left out; lumpy grid heap dropping to the pan at its edge (hh = min(0.32 H, (yb − y0 − 0.06)/1.15) × fill, always under the kettle) and 140 icosahedron puffs from rng(seed); steel kettle lathe cup (both faces) in a yoke, rig `kettle` about x 0–110° tipping forward; roof sign or 4-sided peak with knob; stand cart (cabinet, two spoked wheels, two legs, push handle) or counter plinth; width 0.4–0.8 (depth 0.72 W), height 0.45–0.75, fill 0–1; presets cinema, fair, counter; 4 draw calls, 10320 triangles of 12000; contacts 0 of 23; 54.7 kg; code verbatim from .claude/proto/popcorn-machine.ts blob 84b86b6, baseline 6e5a115; registry after espressoMachine) | accepted (cycle 600, 1474; identical to the prototype) |
| #1102 | model: cinema-seats (furniture; 1–4 seats between n + 1 standards, classic extruded cast-iron silhouette with wooden arms and back shells or modern plastic panels, optional turned cup holders, backs leaning 0.2 rad, all cushions in rig `seats` (axis [-1, 0, 0], 0–90°, hinge y 0.4, z −0.16); 4 draw calls, 6028 triangles; contacts 0 of 22; 103.6 kg; code verbatim from .claude/proto/cinema-seats.ts blob f2dc668, baseline a4faa52; registry after officeChair) | accepted (cycle 601, 1475; identical to the prototype) |
| #1103 | sprite: usher (characters 24 × 32 on the cashier pattern; wear jacket/waistcoat/polo, headwear pillbox/peaked/none, hair short/bun (on the nape under a hat), tool torch (side: beam fans out and sweeps down; front: lit lens swings) or ice-cream tray on a strap (hand lifts a pink cup); presets picture-palace, usherette, multiplex; 72 combos 0 ring hits, at most 39 colours over 300 random sets; code verbatim from .claude/proto/usher.ts blob 20ccea0, baseline 6f124d3; registry after cashier) | accepted (cycle 602, 1476; identical to the prototype) |
| #1104 | icon: clapperboard (objects; a slate (w × 0.56 w, corner 0–3) and a stick floating 2·inkRadius + CLEAR above it, tilted 0–30° about its left end; 2–5 slanted stripes (slant 0.4, fewer below 1.4 wide, acute paper corners chamfered 0.5) as dots; filled erases the stick's inside so it reads as in the outline; board lines/plain; presets film, shut, action; 14112 combinations 0 fail (icon-probe, seven corner slices); code verbatim from .claude/proto/clapperboard.ts blob 8efcc32, baseline d7ef256; registry after laundry) | accepted (cycle 603, 1477; identical to the prototype) |

### Depth 75: laundromat (estimate 6)

Planned: spin-cycle sound (#1093, ambience loop), washing-machine model (props: a front loader with a round door on a hinge (rig), a drum behind glass, a control panel with a dial and a detergent drawer (rig); width and height in real sizes), clothesline model (props: two T posts or a rotary dryer with lines, pegs and a few hanging cloths), laundry-basket model (props: a woven or plastic basket with handles and a heap of folded or loose laundry), coat-hanger item sprite (items 16 × 16: wire, wooden or padded hanger), laundry icon (objects; id `laundry`, a front-loading washing machine from the front, common in apps for laundry, hotels and housing). Depth 28 was an old-style laundry (washboard, washtub, laundress); this one is modern. Ids spin-cycle, washing-machine, clothesline, laundry-basket, coat-hanger and laundry were free across kinds on 6 Dec (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1093 | sound: spin-cycle (ambience loop 4–12 s: wash, strokes of 0.76 × hub turning (hub = seconds / round(seconds / 4.2)) with a 120 Hz hum and octave, bandpass 450 + lowpass 900 slosh swelling per 1.2 s drum turn, 120 Hz rumble, one lowpass-160 thud per turn from rng(seed + 1); spin, drum rpm/60 rounded to whole turns per loop, motor 12 × drum with octave and a saw at 4×, air band 500 + 0.4 rpm, low rush by load, pulse per turn by imbalance, casing rattle grains every round(6 − 5·imbalance) turns; phase, rpm 400–1600, load, imbalance, seconds; presets washing, spinning, wool, unbalanced; defaults rms −18.2 dBFS; code verbatim from .claude/proto/spin-cycle.ts blob 4d02fb4, baseline f2bf24e; registry after pottersWheel) | accepted (cycle 592, 1466; identical to the prototype), merged as eeac1d5 |
| #1094 | model: washing-machine (furniture; front loader: ExtrudeGeometry front plate with a round hole, steel drum cup with three ribs, gasket bead, door ring with grip and dark glass dome on a left hinge, rig `door` 0–120°; control strip with drawer, dial, display or buttons; turned feet; optional coin box; width 0.55–0.7, height 0.82–1, depth 0.4–0.7, door 0.36–0.52; presets kitchen, laundromat, slim; 4 draw calls, 7224 triangles, heaviest 8124; code verbatim from .claude/proto/washing-machine.ts blob b3fbf16, baseline f67933f; registry after washstand) | accepted (cycle 593, 1467; identical to the prototype), waits for the merge train |
| #1095 | model: laundry-basket (props; plastic basket on a superellipse plan (corners 2–5) interpolated by arc length, taper 0–0.2, closed wall pieces: foot band, solid ends with hand holes, long sides with 0–4 rows of slots, lip widening over the hand holes, floor plate; laundry heap with ridged folds (rng(seed)) and a side skirt down to the floor, three crumpled pieces in laundry2 (rng(seed + 1)); width 0.4–0.7, depth 0.3–0.5, height 0.2–0.4, fill 0–1; presets full, empty, oval-tub; 3 draw calls, 13928 triangles, heaviest 15496 of 18000; 9.6 kg; code verbatim from .claude/proto/laundry-basket.ts blob c1b71dd, baseline acb561d; registry after ladder) | accepted (1468) |
| #1096 | model: clothesline (props; two T-posts, `posts` wood (45° braces, wooden pegs) or metal pipe (sleeve, metal pegs), 1–4 parabolic TubeGeometry lines resting on the arms, washing per line drawn at random (towel, T-shirt, trousers, socks, sheet folded over the line) up to fill of the free length and spread evenly, two-faced cloth cards following the line, 0.15 m above the floor; span 2–8, height 1.5–2.2, arm 0.3–1, lines 1–4, sag 0.02–0.25, fill 0–1; presets garden, yard, empty; 4 draw calls, 6164 triangles, heaviest 15688 of 20000; 18.8 kg; code verbatim from .claude/proto/clothesline.ts blob c8d38a3, baseline bfaad7a; registry after washboard) | accepted (cycle 595, 1469; identical to the prototype) |
| #1097 | sprite: coat-hanger (items 16 × 16; hook curling left from the centre column, straight shoulders `dick` 2 px (wooden, plastic) or 1 px wire dropping slope + 2 so the triangle stays open after the outline, bar on struts (wooden grey, plastic own colour) or closing the wire triangle; kind wire/wooden/plastic, width 10–14, slope 3–6, bar, colour; presets dry-cleaner, shop, child; 120 combos 0 ring hits, max 10 colours; code verbatim from .claude/proto/coat-hanger.ts blob b7ec345, baseline fece304; registry after bone) | accepted (cycle 596, 1470; identical to the prototype) |
| #1098 | icon: laundry (objects; front view of a washer: rounded body (corner 0–4), controls dial (filled disc r 1.1 + display bar) / buttons (three discs r 0.7) / strip / none in one row under the top edge, door ring 3–6.5 below with clear room, filled glass disc when glas = door − hw − CLEAR ≥ 0.6; knobs and lines inset from the corner arc (innen); presets washer, laundromat, plain; all nine corner slices of 2016 swept, 0 fail; code verbatim from .claude/proto/laundry-icon.ts blob d395abc, baseline 82179b9; registry after shirt) | accepted (cycle 597, 1471; identical to the prototype) |

### Depth 74: bicycle shop (estimate 5, done; bicycle icon deferred)

Planned: bike-bell sound (#1088, effects), bicycle model (vehicles: a diamond or step-through frame of tubes, spoked wheels, handlebar, saddle, chain ring and pedals; rig steer and wheels; wheel size and frame size in real sizes), bike-rack model (#1089, architecture: hoops, arches or a wave of bent steel tube), cyclist sprite (characters on the hiker pattern: helmet or cap, cycling jersey, a pump or bottle at work), helmet item sprite (items 16 × 16: a vented bicycle helmet from the side), bicycle icon (objects; id `bicycle-icon`, since the model takes `bicycle`: two wheels and a frame, common in apps for cycling and transport). Ids bike-bell, bicycle, bike-rack, cyclist and helmet were free across kinds on 6 Dec (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1088 | sound: bike-bell (effects ≤ 2.5 s: a small dome with partials 1, 2.41, 3.86, 5.52 of the main tone, each doubled 3–8 Hz apart (weights 0.6/0.4) for the wobble, decay ring/k^0.7, brightness lifts the uppers and a 1–2 ms highpassed hammer tick; style ding (one strike per ring, 0.2 s apart) or rotary (bursts of max(4, round(0.35·speed)) strikes, rings 0.5 s apart), damped only at the 2.5 s budget; rings 1–4, pitch 1500–4500 Hz, ring 0.2–1.5 s, speed 15–30, brightness; presets classic, rotary, child, city-bike; defaults 1.05 s, rms −18.4 dBFS; code verbatim from .claude/proto/bike-bell.ts blob 5506069, baseline a40a1d1; registry after shipBell) | accepted |
| #1089 | model: bike-rack (architecture: planar steel tube helper along hoop, arch or wave paths; stands 1–6, height 0.6–1 m, width 0.5–1 m, spacing 0.4–1.4 m, tube 0.03–0.065 m, rail, mount plate/embedded, bands (hoops only), color; presets sheffield, town-arch, school-wave, station; defaults 1360 triangles, 1 draw call; code verbatim from .claude/proto/bike-rack.ts blob cd5cded, baseline 45d8388; registry after hitchingPost) | accepted (1462) |
| #1090 | sprite: helmet (items 16 × 16: hand-drawn template rows round 12 wide / road 14 wide, stretch column for length 10–12 (road fixed 12), vents 0–4 as digits, visor, V chin strap with buckle, colour, trim; presets city, road, child; 120 combos 0 ring hits, max 13 colours; code verbatim from .claude/proto/helmet.ts blob b0f7f97, baseline 5f03d9f; registry after bone) | merged (0721d39) |
| #1091 | model: bicycle (vehicles, 8 draw calls: fixed paint/chrome/rubber, rig `wheel` (rear, x axis) rubber/chrome, rig `steer` (axis [0, sin 70°, −cos 70°] through the front hub, so the wheel cannot dip below the floor; −45° to 45°) paint/chrome/rubber; seat tube 73°, BB max(R − 0.06, 0.2), rear hub placed so the tyre clears the seat tube, reach and head length grow with size; down tube + top tube or one quadratic step-through tube; flat, swept or drop bars (tube helper, tape plugs); mudguards as extruded arcs with stays, front one in the steer part; rack; frame, bars, diameter 0.4–0.74, tyre 0.023–0.065, size 0.3–0.6, post 0.05–0.3, mudguards, rack, color; presets town, road, mountain, kids; defaults 8028 of 12000, heaviest 9508, contacts 0 of 27; code verbatim from .claude/proto/bicycle.ts blob 25f7b66, baseline 44677ad; registry after unicycle) | accepted (1464, cycle 590) |
| #1092 | sprite: cyclist (characters 24 × 32 on the skier pattern: wheels as a hand-drawn 9 px ring at x 6 and 17 with a spoke line turning 45° per frame, frame lines in bikeColour (diamond top tube or step-through low tube), legs by two-bone IK (6 + 6 px) from the hip to the pedal on a 2 px crank circle, torso as a leaning 4 px band; front/back: wheel end on, bars across at row 19, work rocks ±1 px out of the saddle; frame, hat helmet/cap/none, luggage none/basket/pannier, six colours; presets commuter, racer, courier; max 37 colours over 300 random sets, ring 0 of 18 combos; code verbatim from .claude/proto/cyclist.ts blob bedfa9a, baseline 5ce4d32; registry after skier) | accepted (1465, cycle 591) |
| – | icon: bicycle-icon (deferred in cycle 591: four prototypes of a side-view bike failed 159–880 of 882 at stroke 2.25; pockets between tubes and tyres narrower than 0.8; draft in .claude/proto/bicycle-icon.draft.ts) | deferred |

### Depth 73: pet shop (estimate 6, done cutting)

Planned: meow sound (#1082, voice), bird-cage model (props: a domed or square wire cage on a base tray, a perch and a swing, a door that opens (rig), a hanging ring; height and bar spacing in real sizes), cat-tree model (props: posts wrapped in sisal rope, carpeted platforms at several heights, a cubby box with a round entrance, a hanging toy; height and platforms in real sizes; replaces the aquarium, which needs a see-through glass kind first), dog-kennel model (props: a wooden kennel with a gable roof and an arched door opening, optional name board; size by dog), paw icon (objects: a pet paw print, one pad and four toes, common in apps for pets), bone item sprite (items 16 × 16: a dog bone, straight or chewed). Ids meow, bird-cage, cat-tree, dog-kennel, paw and bone were free across kinds on 6 Dec (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1082 | sound: meow (voice ≤ 4 s: voice() keys m → i → widest (e / ae / a by mouth) → o (e below 0.33) → u per call, top 3 + 4·demand semitones; animal kitten 900 Hz size 0.28 / cat 600 Hz 0.35 / tomcat 420 Hz 0.45; calls 1–3 shrinking to 75 %, gaps 0.2 − 0.08·demand, all fitted into 3.7 s; length 0.25–1.6, pitch ±6, mouth, demand; presets greeting, hungry, kitten, tomcat-yowl; defaults 0.759 s, rms −11.9 dBFS; code verbatim from .claude/proto/meow.ts blob 2babb5e, baseline 0ae780e; registry after moo) | merged (9a4addd) |
| #1083 | sprite: bone (items 16 × 16: shaft and two knobs per end as distance fields on exact diagonals (u = (x − y)/√2) or level; knobs k = min(max(knobs − 0.35, shaft/2 + 0.6), fit) with lobe offset 0.9 k, fit keeps a fifth (slanted) or three tenths (level) of the length as shaft; light top-left edges, dark bottom-right, a light streak on the lit shaft side; chewed drops the upper right knob, two deep dents in the lit shaft edge, then centred on the bbox; length 10–14, shaft 2–4, knobs 2–3, angle, chewed, colour; presets treat, chewed, cartoon; ring16 0 of 120; code verbatim from .claude/proto/bone.ts blob d1ef7a3, baseline a354818; registry after croissant) | accepted (1456, cycle 582) |
| #1084 | model: dog-kennel (props, 4 draw calls: walls wood level (side walls as boards with 4 mm gaps over a dark paint inner box), roof wood level or paint (felt), trim wood (skids, doorway frame, corner boards, ridge, felt battens); gable walls ExtrudeGeometry with the doorway hole (arch / square / round, frame extruded 15 mm on the front); roof boxes built along the slope from the ridge and mirrored by positions, shingle rows (0.075 m, tabs 0.12 m staggered) or board rows (0.1 m) tilted by atan(8 mm / row length); width 0.5–1.4, depth 0.6–1.6, height 0.4–1.1, pitch 15–50°, doorWidth, doorHeight, skids 0–0.15; presets classic, garden, big-dog, puppy; defaults 2660 of 8000, heaviest 6908, contacts 0 of 26; code verbatim from .claude/proto/dog-kennel.ts blob 90da092, baseline 78aa55b; registry after beehive) | accepted (1457, cycle 583) |
| #1085 | model: cat-tree (props, 4 draw calls: carpet stone plain (density 150), sisal wood level scale 3 (density 500), ball paint, dark paint inside the cubby; base board rounded W × D (D = max(0.4, ps + 0.06)); levels 2–4 at ys(k) = bt + (H − bt)(k+1)/n, alternating x = ±W/4, platform size ps = min(platform, W/2 + 0.06), square rounded or round turned; posts as turned profiles with one 12 mm ridge per rope turn (10 segments), from the base, the cubby top (k = 1) or the platform two below; cubby W/2 − 0.05 wide on the left under level 2 (ExtrudeGeometry front with a round hole, dark inner box); pompom on a string at 45° front-outside under level 1; height 0.6–1.8, width 0.4–0.8, platform 0.28–0.5, post 0.07–0.13; presets classic, tower, kitten, lounger; defaults 9320 of 20000, heaviest 16504, contacts 0 of 24; code verbatim from .claude/proto/cat-tree.ts blob a2ac658, baseline 48c9916; registry after yarnBasket) | accepted (1458, cycle 584) |
| #1086 | model: bird-cage (props, 4 draw calls: wire metal (bars, rings, finial, hanging ring, swing wires), tray paint (density 300), perches wood grain x, door metal in the rig `door` (rotate −y 0–110° about its left edge, set out 2.4 wire radii); outline a circle or a superellipse (n = 8) sampled by arc length from the front centre; N bars as 5-sided hand-built tubes, upright to ys then curving in over 0.92·90° to the finial; rings every ~0.12 m, broken over the doorway below its header; door 0.09–0.16 m wide (≤ L/8) with bar spaces ≤ min(cage spacing, 25 mm); 1–3 perches at alternating depths cut to the outline; swing from a hook under the finial; height 0.3–0.9, width 0.2–0.6, dome 0.02–0.3, bars 12–48, tray 0.02–0.12; presets classic, budgie, canary, victorian; defaults 7692 of 14000, heaviest 11192, contacts 0 of 23; code verbatim from .claude/proto/bird-cage.ts blob 36f7c69, baseline f9e687d; registry after dogKennel) | accepted (cycle 585) |
| #1087 | icon: paw (objects: pad round or lobed (two Gaussian dents 0.11·l at |x| = 0.34·l in the bottom edge), four toes on an arc at ±s/2, ±s/6 grown by bisection until every toe keeps 2hw + CLEAR from the pad and its neighbour; toe width min(toes·l, R·sin(s/6) − frei/2), oval by length; toes narrower than hw + 0.8 become dots grown by hw; toes 0.3–0.5, length 1–1.5, spread 80–140°, angle −30–30°; presets cat, dog, puppy; a trail of two prints was dropped (4 toes with clearances need ~17 units per print at stroke 2.25, 954 of 1050 failed); slices 0 of 420 at {2.25,0.5,1.5}, {2.25,0.4,1}, {1,0.5,1.2}, {1.5,0.3,1.5}, plus probe 1260-slices at 2.25 lobed/round, 1 lobed; code verbatim from .claude/proto/paw.ts blob 415f055, baseline 3e6a151; registry after yarn) | accepted (1460, cycle 586) |

### Depth 72: café (estimate 6, done)

Planned: milk-steam sound (#1076), espresso-machine model (props: a lever or a two-group machine with portafilters, a steam wand, a cup tray on top, gauges; width and groups in real sizes), bistro-table model (furniture: a round marble or wooden top on a cast-iron pedestal with a tripod or cross foot; diameter and height), barista sprite (characters on the cashier/hiker pattern: apron, rolled sleeves, a milk jug at work), croissant item sprite (items 16 × 16), coffee-bean icon (objects: one bean with its centre groove, or two). Ids espresso-machine, bistro-table, barista, croissant and coffee-bean were free across kinds on 5 Dec (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1076 | sound: milk-steam (effects ≤ 2.5 s: optional purge (0.25 s bright hiss, 0.12 s pause), then stretching (hiss through highpass 1.8 k and band 5 k, torn by a cubed smooth(0.011 s) gate) for stretch·seconds, crossfading in 0.1 s to the roar (bands at f0 = 700/√jug and 2.4·f0, a 220 Hz rumble), rising by 0.5·heat·x² with a sine whine at 2.5·f0; seconds 0.8–2.1, stretch, jug 0.3–1 l, heat, purge; presets latte, cappuccino, hot-milk, overheated; defaults 2.41 s, rms −17.5 dBFS; code verbatim from .claude/proto/milk-steam.ts blob faaae97, baseline 7cf79d3; registry after kettle) | accepted |
| #1077 | model: bistro-table (furniture, 4 draw calls: top (stone 0.6 marble / wood 600 level / metal zinc), iron (rust 0), brass rim; round turned or square rounded top 2/3/2.5 cm with a lip band; cast cross bracket and flange in the rig `top` (rotate x 0–90° about a pin at z = 1.15·c + 0.012 in front of the column head); turned column with collar, swell and head ring; tripod/cross: hub plus TubeGeometry legs (r 13 mm) curving to turned pads at span/2, or a domed disc foot; size 0.5–0.9, height 0.7–1.1, span 0.35–0.7, column 0.03–0.08; presets parisian, bar-table, bistro, zinc; defaults 4244 of 6000, heaviest 5216, contacts 0 of 29; code verbatim from .claude/proto/bistro-table.ts blob cb65561, baseline 9641941; registry after table) | accepted (1450, cycle 577) |
| #1078 | model: espresso-machine (props, 4 draw calls: paint body (density 250), chrome metal, trim plastic, chrome wand in the rig `wand` (rotate z 0–45° about the ball joint under the right valve); width 0.4–1, height 0.4–0.55, depth 0.45–0.62, groups 1–3 (as many as fit at 0.17 m), style pump/lever, gauges 0–2 in a pod on top, rail, hotWater; presets cafe, lever, home, bar; defaults 5460 of 12000, heaviest 6228, contacts 0 of 24; code verbatim from .claude/proto/espresso-machine.ts blob ec52b06, baseline cdc0845; registry after teakettle) | accepted (1451, cycle 578) |
| #1079 | sprite: barista (characters 24 × 32 on the cashier pattern: shirt with sleeves rolled to a light cuff, bare forearms; bib apron (straps, pocket, skirt to the knees) or waist apron (dark band, bow at the back); short / ponytail / bun (hidden under a hat); hat none / cap / beanie in the apron colour; tool cup (white on a saucer, a coffee pixel) or steel jug; work: cup rises 2 px before the bib (front) or slides forward (side); jug tips on frames 2 and 4 with a 2-px milk stream into the cup in the free hand; presets cafe, latte-art, coffee-bar; ring probe 0 of 72 combos, max 38 colours over 300 sets; code verbatim from .claude/proto/barista.ts blob 1f49e84, baseline 61ac126; registry after hiker) | accepted (1452) |
| #1080 | sprite: croissant (items 16 × 16: rolls along a circular arc through both tips, D = 1 / 0.85c / 1.2c for straight / crescent / horseshoe, c shrunk in 0.25 steps until the half width ≤ 6.95; 2·rolls+1 rolls, each a constant height (stepped outline), tip rolls taper; light crown, dark creases (< 0.75 px from a roll edge), deep underside; the drawing is centred on its bbox; topping none / sugar (white dots) / almonds (pale flakes) / chocolate (|φ| > 0.6 F in a dark ramp); bitten: a 2.1 px bite at 0.4 F on the top with a crumb rim; length 10–14, thickness 4–6, rolls 1–3; presets butter, almond, breakfast; ring16 0 of 1080, widened-loop clip probe 0; code verbatim from .claude/proto/croissant.ts blob fc5d83c, baseline 8add128; registry after mitten) | accepted (1453) |
| #1081 | icon: coffee-bean (objects: one oval bean (36-point polygon, width 0.55–0.8 of its length, tilt 0–60° in 15s) or two side by side across their width (centres ±(l·w + hw + CLEAR/2 + 0.1), one 0.2 l ahead), groove curved (S of min(0.125 b, 0.08 g)) / straight / none, shrunk in 0.1 steps until every point is hw + CLEAR + cap + 0.15 from the outline polygon, dropped below 0.5; presets roasted, pair, upright; probe 0 of 6480 (strokes 1, 2, 2.25 whole, pair at every stroke); slices 0 of 270 and 0 of 90; code verbatim from .claude/proto/coffee-bean.ts blob d644676, baseline 1356383; registry after compass) | merged (242d80d) |

### Depth 71: camping (estimate 6, done cutting)

Planned: zipper sound (#1070, accepted), sleeping-bag model (#1072, accepted; props: rolled up with two straps or spread flat, mummy or rectangular, a hood and a zip; length and roll diameter in real sizes), backpack model (#1073; props: a hiking rucksack with a lid, side pockets, hip belt and a sleeping mat strapped below; height and volume in real sizes), hiker sprite (#1074; characters on the mechanic pattern: rucksack, walking stick, bobble hat or sun hat), compass icon (objects: a round case with a needle, common in apps for explore and navigation), canteen item sprite (#1071; army, round or bottle shape, cover or bare, screw cap or cork; no strap). tent, campfire, lantern and torch exist. Ids zipper, sleeping-bag, backpack, hiker, compass and canteen are free across kinds today (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1070 | sound: zipper (movement ≤ 1.5 s: tooth impulses at speed/pitch (pitch 1.6–3.2 mm by teeth) through bandpasses at 6000·(2.5/6)^teeth Hz and 2.3×, climbing ×0.85→1.15 closing or falling opening, friction band 1.8 kHz and cloth rustle under 500 Hz scaled by speed; speed profile rise 15 %, slow-down last 20 %; pulls 1–3 with 0.12 s breaks, sped up to fit 1.5 s; end click (close) or cloth thud (open); presets jacket, tent, pencil-case, trouser-fly; defaults 1.03 s, rms −24.2 dBFS, ~250 teeth/s; code verbatim from .claude/proto/zipper.ts blob 6cb24f2, baseline 587a726; registry after slideSqueak) | accepted (1443, cycle 570) |
| #1071 | sprite: canteen (items 16 × 16: army / round flask / slim bottle; cloth cover with a seam or bare aluminium with a glint; screw cap or cork; uncap loop lifts the stopper aside with a blue drop; 240 combos 0 on the ring, max 18 colours; code verbatim from .claude/proto/canteen.ts blob 8f0911e, baseline 6eea9ae; registry after priceTag) | accepted (1444) |
| #1072 | model: sleeping-bag (props, 3 draw calls: shell paint (density 16 spread, 45 rolled), lining paint, trim plastic; state spread (head to +z; mummy: shoulders W, foot 0.55 W, hood narrowing, a raised collar round an oval face opening with a lining oval 4 mm above a smooth dish; rectangular: even width, lining band over the head end; puffy top over a flat bottom closing at a seam 0.15 loft high, quilt dips every baffle; zip tape along the right seam with a puller) / rolled (roll along x, R = √(L·loft·0.35/π), length 0.55 W (mummy) or 0.5 W, seams along it, domed end faces with a lining spiral, two straps in 2.5 % grooves with buckles at the front); length 1.5–2.4, width 0.6–0.95, loft 0.05–0.18, baffle 0.1–0.3; presets rolled-up, camp-blanket, expedition, child; defaults 8172 of 14000, heaviest 12552, contacts 0 of 24; code verbatim from .claude/proto/sleeping-bag.ts blob 6ec41c6, baseline b5c18a7; registry after skis) | accepted (1445, cycle 572) |
| #1073 | model: backpack (props, 4 draw calls: fabric paint (density 190), trim paint, plastic, lid; style hiking (flat top, lid pillow with a front flap, rig lid 0–120° about the back of the top, two front compression straps to buckles under the flap) / daypack (dome top rt = min(0.13, 0.4 W), zip arching from the front corners over the dome, puller, grab loop); superellipse body with a front bulge, back pad, two S-shaped tapered shoulder straps; pocket, hipbelt (wings with buckle halves), bedroll (under the bottom, pack stands on it, fabric colour); height 0.35–0.85, width 0.24–0.4, depth 0.14–0.32; presets trekking, daypack, school, army; defaults 7992 of 14000, heaviest 8208, contacts 0 of 25; code verbatim from .claude/proto/backpack.ts blob d2a2bf1, baseline 2c28032; registry after suitcase) | accepted (1446, cycle 573) |
| #1074 | sprite: hiker (characters 24 × 32 on the cashier/mechanic pattern: anorak with shoulder band, zip line and pack straps; trekking pack (beside the head from the front, behind it from the side, lid and pocket from behind) or rounded daypack; bobble hat / sun hat / short hair; trousers or shorts with bare knees and light socks; optional wooden stick (swings when walking, on the shoulder at work); work reads a map (front 6 → 10 px wide, side grows upward); ring probe 0 of 1,920 frames, max 38 colours over 336 sets; code verbatim from .claude/proto/hiker.ts blob fb9a1c1, baseline ff8bd68; registry after cashier) | accepted (1447, cycle 574) |
| #1075 | icon: compass (objects; round case, optional ring on top (rl = hw + 0.9), needle as one polygon: kite of width 2.5–4.5 with tips cut blunt at half-width 0.6, south half solid or a thin bar (half-width max(0.5, 0.6 hw)) met at 45°, heading 0–345 in 15° steps; cardinal dots at the rim, left out when closer than dot + 1 to the needle; presets pocket, north, plain; the #220 sketch failed 3204 of 5760, this design sweeps 0 of 10080 (vitest, full); code verbatim from .claude/proto/compass.ts blob 3cb555a, baseline c0c2048; registry after stopwatch) | accepted (1448, cycle 575) |

### Depth 70: supermarket (estimate 6, done cutting)

Planned: shopping-cart model (props: a wire trolley with a basket tapering to the back, a fold-down child seat flap, a push bar with a plastic grip, four swivel castors; rig for the flap; basket depth and length in real sizes), cash-register model (props: a till with a keypad, a customer display on a post and a cash drawer that slides out (rig)), cashier sprite (characters on the builder pattern: a shop tabard over a shirt, a name badge; work scans an item across the counter), receipt icon (objects: a paper receipt with a zigzag tear at the bottom and text lines, common in apps for orders and purchases), price-tag item sprite (items 16 × 16: a tag with a hole and a string, a price stripe), scanner-beep sound (ui ≤ 1 s: a checkout scanner beep, single, double or an error buzz). Ids shopping-cart, cash-register, cashier, receipt, price-tag and scanner-beep are free across kinds today (cart is a model, basket an icon; grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1064 | sound: scanner-beep (ui ≤ 1.25 s: per pulse a piezo beep (square through a band at its pitch + raw square + sine) or a pure sine; result ok 1 pulse, double 2, error 3 low sawtooth pulses at max(180, pitch/8) with a 50 Hz flutter through a 1.8 kHz lowpass; pitch 1500–4000 Hz, length 0.04–0.25 s, gap 0.03–0.2 s, tone piezo/pure; presets checkout, quantity, not-read, handheld; defaults 0.17 s, rms −5.9 dBFS; code verbatim from .claude/proto/scanner-beep.ts blob edd75f6, baseline 5985645; registry after heartMonitor) | accepted (1437, cycle 565) |
| #1065 | sprite: price-tag (items 16 × 16 on exact diagonals a = x + y, c = x − y: a card tag at 45° with a square-cornered point, a deep hole, a string past the point to a fixed knot; end pointed/clipped/straight, width 6–9, length 11–14 steps, print price (two diagonal stripe rows) / barcode (two thick bars) / blank; swing shifts the tag ±1 px; presets supermarket, luggage, sale; 288 combos 0 on the ring, max 12 colours; code verbatim from .claude/proto/price-tag.ts blob 455242b, baseline b25b469; registry after oilCan) | accepted (1438, cycle 565) |
| #1066 | model: cash-register (props, 4 draw calls: housing plastic (density 220), keys plastic, displays glow, drawer housing; base shell with a drawer sliding +z (rig drawer, max 0.8 · inner depth) holding 5 coin cups at the front and 4 note compartments behind a cross wall, a lip under its front; upper housing one extruded side profile (front lip, keypad sloping 12°, rear housing 0.12 m deep) with a 3 mm bevel; keys 24 mm on a 30 mm pitch, the bottom right total key spans two rows, columns clamped to (W − 0.11)/0.03; key switch left; glowing cashier strip on the rear housing; printer hump back left with a dark slot; customer display to −z on a pole (box glowing both faces), flip-up (tilted 25°) or none; width 0.32–0.46, depth 0.36–0.48, drawerHeight 0.08–0.13, keyColumns 4–8, keyRows 3–6, poleHeight 0.1–0.35; presets supermarket, kiosk, diner; defaults 2312 of 6000, heaviest 2528, contacts 0 of 23; code verbatim from .claude/proto/cash-register.ts blob e2dc454, baseline 51ed9b2; registry after jerrycan) | accepted (1439, cycle 566) |
| #1067 | sprite: cashier (characters 24 × 32 on the mechanic pattern: wear polo (collar, placket, short sleeves over bare forearms) / tabard (front and back panels over a long-sleeved shirt) / apron (bib with straps, skirt to the knees, pocket); hair short/ponytail/bun; badge; tool carton (pulled right to left across the belly at work) / scanner (held before the belly, red nose pixel blinks on even frames); colours skin, hairColour, uniform, shirt, trousers (shoes = trousers deep); presets supermarket, corner-shop, self-checkout; 72 combos 0 on the ring, max 38 colours; code verbatim from .claude/proto/cashier.ts blob 42111fe, baseline a951e23; registry after clerk) | accepted (1440, cycle 567) |
| #1068 | icon: receipt (objects: an upright strip cut straight at the top, torn off with right-angled teeth at the bottom or both ends (teeth drop to ≥ 2 when they would close up); print item lines with a right-aligned total row / lines / none; the print keeps 0.21·stroke + 0.1 extra from the teeth; probe slices 0 fail, vitest slices 0 of 864 and 0 of 1176; code verbatim from .claude/proto/receipt.ts blob 77372f2, baseline 2e93c3c; registry after ticket) | accepted (1441, cycle 568) |
| #1069 | model: shopping-cart (vehicles, 5 draw calls: wire metal (density 7800), grip plastic, wheels plastic, seat plate and hinge wire on the rig; basket rim W at the back gate to 0.72 W at the nose, floor 0.03 in, nose slope 0.28 D, horizontal wires at mesh, uprights at 2·mesh, floor wires, gate wires; 4 castors R 0.0625 in forks, chassis ring of 11 mm tubes, optional rack, posts; handle arms to a push bar at handleHeight 0.14 behind the gate with a plastic grip; seat plate hangs inside the gate, rig seat rotates 0–90° up towards the nose; length 0.6–1, width 0.45–0.65, depth 0.25–0.45, handleHeight 0.85–1.1, mesh 0.03–0.07; presets mini-cart, cash-and-carry; ~24 kg; defaults 2848 of 5000, heaviest 3124, contacts 0 of 20; code verbatim from .claude/proto/shopping-cart.ts blob 5449a16, baseline f59e0ef; registry after wheelbarrow) | open (cut cycle 567) |

### Depth 69: garage (estimate 6, done cutting)

Planned: ratchet sound (#1058), tyres model (props: a stack of car tyres with tread, optionally on rims; 1–5 tyres, width and diameter in real sizes), jerrycan model (props: a steel fuel can with three handles, a spout cap and the X embossing; colour paint), mechanic sprite (characters on the builder pattern: overalls, cap, a wrench in hand, an oil smudge), wrench icon (objects; a spanner at a slant, common in apps for settings, repair and tools), oil-can item sprite (items 16 × 16: a pump oil can with a long spout). Ids ratchet, tyres, jerrycan, mechanic, wrench and oil-can are free across kinds today (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1058 | sound: ratchet (effects ≤ 2.5 s: per swing a burst of pawl clicks (teeth·arc/360, bandpassed tick with rings at 1.02 and 2.71 × hz, hz 5500·0.4^size) slowing towards the end, then a pull with a bandpassed scrape and a lowpassed saw creak scaled by load; the last pulls shorten on a tight bolt; long cranking sped up to fit 2.5 s; swings 1–8, teeth 24–90, arc 20–90°, size, load; presets mechanic, bit-ratchet, truck-wheel; defaults 2.003 s, rms −27.2 dBFS; code verbatim from .claude/proto/ratchet.ts blob c64d5fa, baseline ab4f38f; registry after jackhammer) | accepted (cycle 557) |
| #1059 | icon: wrench (objects; one area polygon: a round head with a slot jaw (prongs with flat faces), a straight handle, a round end or a ring with a hole; tilt 30–60 (leans towards 45 when the shortest wrench does not fit), head 0.18–0.24, opening 0.35–0.55, end round/ring; presets combination, open-end, slim; double open-end left out (does not fit at stroke 2); probe 0 fail at every stroke (badge off), slices 0 of 840 at stroke 2.25 round and sharp; code verbatim from .claude/proto/wrench.ts blob 76b8dc2, baseline 84702df; registry after hammer) | accepted (1432, cycle 558) |
| #1060 | sprite: oil-can (items 16 × 16: painted drum body with a glint, tin cone narrowing to the neck, 45° tin spout (light top, dark under), loop handle at the back, pump adds a thumb lever on top (pressed in squirt frames 1–2) or no handle; drop under the tip; squirt: none, small, hanging, falling; width 6–8, height 4–6, spout 3–5; presets workshop, brass, dry; 162 shape combos 0 on the ring, all centred; code verbatim from .claude/proto/oil-can.ts blob 0518634, baseline b8caeb4 (64 × 32); registry after paintTube) | accepted (1433, cycle 559) |
| #1061 | model: tyres (props, 2 draw calls: rubber plastic (density 250), rim metal; 1–5 tyres lying flat, each a turned closed cross-section (bead 0.8 of the half width, widest at 0.4 of the sidewall, rounded shoulder c = min(0.3 S, 0.35 Ht) to the tread band), tread blocks as boxes per row and pitch (N ≤ 52), summer with two turned ribs, winter V-blocks ±18°, off-road lugs ±14°; stacked k·W, shifted ±2 cm and turned from rng(seed); rims none/steel (dished disc, 8 dark vent discs, 5 nuts)/alloy (5 spokes, dark centre, hub cap); diameter 0.55–0.85, width 0.155–0.315, rimDiameter 0.33–0.51 (clamped to diameter − 0.14); presets winter-set, off-road, scrap; defaults 13600 of 30000, heaviest preset 23616, contacts 0 of 25; code verbatim from .claude/proto/tyres.ts blob 5c886fd, baseline 1a970a8; registry after skis) | accepted (1434, cycle 560) |
| #1062 | model: jerrycan (props, 2 draw calls: body metal or plastic (density 700), cap plastic; upright flat can, broad side to +z; steel: r 0.012, seam slab at z = 0 4 mm proud, raised X of two bars (inset min(0.045, 0.14 W)) on both sides; plastic: r 0.035, label panel 2 mm proud; neck at x = −W/2 + 0.05 slanting 18° outwards with a screw cap or a collar and a 0.2 m tapering tube at 54° from upright; one bar on n + 1 struts, n = handles reduced until each grip ≥ 5 cm; height 0.3–0.55, width 0.22–0.4, thickness 0.1–0.2, handles 1–3; presets army, petrol, water; defaults 3740 of 6000, contacts 0 of 23; code verbatim from .claude/proto/jerrycan.ts blob 7fe1c64, baseline 3232519; registry after toolbox, clear of the queued tyres diff) | accepted (1435, cycle 561) |
| #1063 | sprite: mechanic (characters 24 × 32 on the builder pattern: boiler suit (light collar, dark zip, breast pocket, waist seam) or dungarees (bib with pocket and straps over a shirt), peaked cap / beanie / none, wrench (dark handle, steel open jaw) hanging jaw down at rest; work: front the arm crosses to the belly and the wrench turns 250° → 200° → back, side it swings −20° → 40° → back, from behind the elbow moves; oil smudge on the cheek and knee, red rag from the back pocket (side and back); build, wear, headwear, beard, smudge, rag + 5 colours; presets garage-hand, old-hand, pit-crew; max 35 colours over 300 random sets, 144 combos 0 on the ring; code verbatim from .claude/proto/mechanic.ts blob 1ffe0a7, baseline 17aac23; registry after builder) | accepted (1436, cycle 564) |

### Depth 68: winter (estimate 6, done cutting)

Planned: snowman model (props, #1052), skis model (#1055), skier sprite (#1057), snowflake icon (#1056; status; six arms with side branches, common in apps for cold, freezer or winter mode; mind icon-acute-joints), mitten item sprite (#1054), ice-crack sound (#1053, impact ≤ 3.5 s: cracks with a falling "pew", a crackle and a low boom). Ids snowman, skis, skier, snowflake, mitten and ice-crack are free across kinds today (snow is a surface; grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1052 | model: snowman (props, 4 draw calls: snow paint, carrot paint, plain dark bark for coal and twigs, wear paint for hat and scarf; 2 or 3 balls 1 : 0.74 : 0.52 (1 : 0.62), each sinking 30 % into the one below, bottom flattened, lumps from rng(seed) ±3.5 %·lumpy as four 3D waves; coal eyes, five-lump smile, buttons, carrot drooping 0.12 rad, forked twig arms (right one + wave), torus scarf in the head–body crease with two draped ends, beanie (cuff 30–50°, bobble) or top hat; height 0.6–2, nose 0.04–0.25, wave 0–70; presets classic, waving, small, giant; defaults 4580 of 8000, contacts 0 of 28; code verbatim from .claude/proto/snowman.ts blob 49d09be, baseline 1a15e2b; registry after trafficCone) | accepted (cycle 552) |
| #1053 | sound: ice-crack (impact ≤ 3.5 s: hard highpassed clicks with a ring at `pitch`, a falling sine pew 2.5–4 kHz → 120–240 Hz over a low boom scaled by `sing`, a crackle of grains; buffer ends a fixed time after the last crack; presets thin-ice, lake, ice-cube; defaults 1.08 s, rms −28.5 dBFS; code verbatim from .claude/proto/ice-crack.ts blob 0e847c5, baseline 666af74; registry after glass) | accepted (1426, cycle 553) |
| #1054 | sprite: mitten (items 16 × 16: upright hand rounded at the top, thumb on the left (close, or spread with a gap), ribbed cuff 1 px narrower; pattern plain, stripes (default, two rows above the cuff), dots, heart (5 px, 3 px at width 6); pair: a second mitten 3–4 px right and 1 up behind, deep line where the front one covers it; length 8–10, width 6–8, cuff 2–3; presets nordic, child-pair, work; 288 shape combos 0 on the ring, all centred; max 12 colours; code verbatim from .claude/proto/mitten.ts blob 431318d, baseline a5227c1; registry after brick) | accepted (1427, cycle 554) |
| #1055 | model: skis (props, 3 draw calls: deck plastic, gear plastic for bindings, grips and baskets, pole steel; two skis lying side by side from grid() faces (top, base, sides, end caps), tip curling up over 0.15 L as a parabola, tail 0.3·tip (≤ 3 cm) over 0.07 L, thickness 7–16 mm, waist under the binding at −0.04 L widening to waist + sidecut at the shovel, tip end 0.45 of the widest; alpine (plate, toe, heel blocks) or nordic (toe piece and guide rail) bindings; two poles 0.72 L (0.85–1.45) on the right resting on basket and grip; length 1.2–2.1, width 0.045–0.12, sidecut 0–0.045, tip 0.03–0.12; presets kids, cross-country, powder, bare; defaults 3136 of 4000, contacts 0 of 24; code verbatim from .claude/proto/skis.ts blob a0f0c3f, baseline 7e49c39; registry after sled) | accepted (1428, cycle 555) |
| #1056 | icon: snowflake (status; hexagon area (rc ≥ (w + 1.4)/√3 so its hole stays open), six arms from its corners to the outer radius, one bar across each arm at right angles a little past its middle (half length by bisection against the next arm and its bar, × spread, inside the outer radius; left out without room), optional round knob dots at the tips; core 0.2–0.4, length 0.7–1, branches, tips plain/knob, spread 0.4–1; presets snowflake, crystal, frost; 0 of 35,280 in the probe, slices 0 of 2940 at stroke 2.25 round and sharp; code verbatim from .claude/proto/snowflake.ts blob 009e125, baseline a4686b7; registry after sun) | accepted (1429, cycle 556) |
| #1057 | sprite: skier (characters, builder pattern: bobble hat, helmet or headband; goggles; jacket with collar row and zip; skis on the bottom row; poles; walk slides the skis, work is double poling; presets holiday, racer, cross-country; max 38 colours; code verbatim from .claude/proto/skier.ts blob 2236b1e, baseline 96d4b8c; registry after builder) | submitted (1430, checking) |

### Depth 67: construction site (estimate 6, done cutting)

Planned: traffic-cone model (props, #1046), cement-mixer model (vehicles or props: a tilting drum on a frame with two wheels and a handle; rig `drum` turning about its axis, a tilt), builder sprite (characters on the firefighter pattern: hi-vis vest, hard hat, work boots; shovel or carrying bricks), jackhammer sound (impact or effects ≤ 2.5 s: a compressor thump and a fast rattle of hits on concrete, debris grains), brick item sprite (items 16 × 16: one brick or a small stack, optional trowel), hard-hat icon (objects; a safety helmet with a brim and a ridge, common in apps for construction and safety). Ids traffic-cone, cement-mixer, builder, jackhammer, brick and hard-hat are free across kinds today (bricks is a surface; grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1046 | model: traffic-cone (props, 3 draw calls: cone plastic, bands plastic, rubber foot; square rounded() foot or turned round foot, fuss 3–3.5 cm; cone r0 = 0.36·base, r1 = max(0.022, r0·(0.32 − 0.2·slim)), flared collar, rolled lip and a 3 cm hollow in the open top; bands hug the line r(y) (the cone side starts on that line 2 cm up, else low bands hide inside), top band 0.13 h wide at 0.71–0.84 h, others 0.085 h; height 0.3–1, base 0.2–0.5, slim 0–1, bands 0–3, foot square/round; presets road-works, motorway, car-park, training; defaults 1196, heaviest 1408 of 3000, contacts 0 of 22; code verbatim from .claude/proto/traffic-cone.ts blob 1a803e9, baseline blob e79f79e; registry after hydrant) | accepted (1419, cycle 546) |
| #1047 | sound: jackhammer (effects ≤ 2.5 s; blows at rate 15–30/s (±3 % timing, first three softer), each a sine thud at body 60–160 Hz dropping from 1.6×, chisel ring 1450 Hz + 2.63×, a noise crunch band-passed by ground (concrete 2400 Hz, asphalt 1100, rock 3200 q 2.5) with 1–5 chips; exhaust hiss (high-pass 2500) puffing after every blow, a release puff (tau 0.07) after the stop, low rumble; length 0.6–2, air 0–1; buffer length + 0.4 (0.15 without air); presets road-works, breaker, chipping, electric; defaults 1.7 s, rms −16.8 dBFS; code verbatim from .claude/proto/jackhammer.ts blob a2e3be3, baseline blob 673d6bd; registry after drumroll) | accepted (1420, cycle 547) |
| #1048 | model: cement-mixer (vehicles, 5 draw calls; pear-shaped drum with ring gear and three blades in a yoke on trunnions between two A-frames, hand wheel, rails on two wheels and two legs, electric or petrol motor; drum leans 25°, rig `drum` tips it 0–90°; defaults 13568, heaviest 13672 of 15000, contacts 0 of 21; code verbatim from .claude/proto/cement-mixer.ts blob bf62463, baseline c23ab25; registry after wheelbarrow) | accepted (1421, cycle 548) |
| #1049 | sprite: builder (characters 24 × 32 on the firefighter pattern; hard hat with ridge and brim, shirt, orange/yellow/no vest with two STAHL stripes, belt with pouches, shovel (dig: pushed down, lifted with earth, thrown) or hammer (raised, struck); build, tool, vest, belt, beard, five colours; presets labourer, foreman, site-carpenter; max 38 colours over 300 random sets, ring probe 0 of 72 combos; code verbatim from .claude/proto/builder.ts blob 5c2c44a, baseline 9980e3f; registry after firefighter) | accepted (1422, cycle 549) |
| #1050 | sprite: brick (items 16 × 16; 1–3 bricks stacked with a 1-px shift, top leaning right with a dark slanted end, top plain/holes/frog (depth 3), mortar joints; count, length, thickness, depth, colour; presets single, wall, clinker; max 8 colours, ring probe 0 of 288; code verbatim from .claude/proto/brick.ts blob c0685f8, baseline 341e3ae; registry after soap) | accepted (1423, cycle 550) |
| #1051 | icon: hard-hat (objects; front view, superellipse shell (exponent 2.25) dome 0.45–0.75 of its width on a solid `dot` brim bar overhanging 0.5–3, ridge `detail` line stopping pen + CLEAR under the top (into the outline it split the filled shell: 62 of 1008 failed), cap lamp `detail` circle over the brim, the shell raised until the lamp fits; presets narrow, miner, plain; icon-probe 0 of 1008 at strokes 1, 1.5, 2, 2.25, vitest slices 0 of 504 (2.25 round and sharp); code verbatim from .claude/proto/hard-hat.ts blob 9c947e5, baseline bdea90b; registry after hammer) | open (cut cycle 549) |

### Depth 66: circus (estimate 6, done cutting)

Planned: drumroll sound (effects, #1040), podium model (props: a round circus pedestal, a drum with a star band and a padded top, stackable tiers), unicycle model (vehicles: wheel 16–24", crank arms and pedals, seat post height, a saddle; rig `wheel` or none), ringmaster sprite (characters on the conductor pattern: tailcoat, top hat, whip or megaphone; bows or announces), balloons item sprite (items 16 × 16: 1–3 balloons on strings), megaphone icon (objects; a cone with a handle, sound waves optional, common in apps for announcements). Ids podium (only a German label in throne), unicycle, ringmaster, balloons and megaphone are free across kinds today (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1040 | sound: drumroll (effects ≤ 2.5 s; strokes hand to hand (second hand 0.82) at speed 12–30/s with ±8 % timing, swell 1 − 0.95·swell·(1−x)^1.6; snare (head 190 Hz, 5 modes, wires bandpass ~4.5 kHz) or tom (110 Hz, no wires); ending crash (strong stroke, 55 Hz bass drum, 8 inharmonic cymbal partials 421–4127 Hz + 6.5 kHz wash, tau 0.2), hit or none; length 0.6–1.6; presets circus, score-reveal, rumble, suspense; defaults 2.05 s, rms −24.9 dBFS; code verbatim from .claude/proto/drumroll.ts blob a678176, baseline blob 8aa6563; registry after spinningTop) | accepted (1412, cycle 539) |
| #1041 | model: podium (props, 4 draw calls: drum paint, band paint, trim metal (hoops and stars), padding paint; 1–3 stacked drums (heights 1 : 0.8 : 0.65, each at least 0.22 m; step clamped so the top radius stays ≥ 0.2 m), hoops and band as turned rings (closed annuli, no z-fighting on lower tops), five-pointed ExtrudeGeometry stars on the band (fewer on higher drums), turned cushion on the top drum only; diameter 0.6–1.6, height 0.3–1.2, step 0.08–0.25, stars 0–16; presets ring, pyramid, elephant, poodle; defaults 1720, heaviest 4416 of 6000, contacts 0 of 23; code verbatim from .claude/proto/podium.ts blob 02e5b4c, baseline blob 43e902b; registry after rockingHorse) | merged (cfda88c) |
| #1042 | model: unicycle (vehicles, 7 draw calls (giraffe 8): frame paint, chrome, saddle plastic, dark plastic + wheel part rubber/chrome/pedals; wheel = turned oval tyre, chrome rim, hub, 24 open 1.6 mm spokes alternating flanges; fork legs at x = max(0.06, W/2 + 0.018), crown 3 cm over the tyre, seat tube 0.11, post, teardrop ExtrudeGeometry saddle with bumpers; cranks on the hub (L = min(crank, R − 0.055)) in rig `wheel`; giraffe: frame 0.55 m taller, upper cranks in rig `cranks`, 18-tooth sprockets, chain of box links, brace; diameter 0.3–0.75, tyre 0.04–0.1, crank 0.09–0.17, post 0.05–0.4; presets kids, giraffe, muni; defaults 5380, heaviest 7500 of 10000, contacts 0 of 21; code verbatim from .claude/proto/unicycle.ts blob 293cd25, baseline blob d41ce7c; registry after sled) | accepted (1414, cycle 541) |
| #1043 | sprite: ringmaster (characters on the conductor pattern; red tailcoat ending at the waist in front with tails behind (side: to the knees; front: at both sides; back: two flaps with a dark split), white shirt front, bow tie, 4 gold buttons, white trousers, tall boots, top hat (crown 6 wide, band in coat colour, brim 10); animation announce: arm half up / straight up / half up with whip (lash hanging, then rising with a gold spark) or cane (6-px stick, gold knob); build slim/stout, hat, moustache, prop whip/cane; presets ringmaster, lion-tamer, showman; max 38 colours over 300 random sets; code verbatim from .claude/proto/ringmaster.ts blob a10ca99, baseline blob 2faa426; registry after conductor) | accepted (1415, cycle 542) |
| #1044 | sprite: balloons (items 16 × 16; 1–3 egg-shaped balloons (h = size, long +1) with light top left, white glint, dark rim, knot, deep ring where one lies over another; bunch of 3: middle at row 1 behind, front pair at x 7−w and 9 with knots on row 10; strings to (8, 13) with a bow (loops, knot, tails) or to (8, 14); count 1–3, size 4–6, shape round/long, bow; presets party, single, pair; max 29 colours over 300 random sets; code verbatim from .claude/proto/balloons.ts blob 0ac73c0, baseline blob b756178; registry after marbles) | accepted (1416, cycle 543) |
| #1045 | icon: megaphone (objects; horn polygon from throat (half-height max(0.12h, hw+0.8)) to mouth (mouth·h/2), solidTip dots in both mouth corners, solid mouthpiece dot, grip stroke along the underside's normal starting on its centre line, 0–3 arcs (spread 70°) around L − 0.25m, first radius clear of the corner's miter reach; everything turned up by tilt about the throat; waves drop until the horn fits at 10; mouth 0.6–1, tilt 0–30, waves 0–3, grip; presets announce, cheer, quiet; probe 0 of 14,112; slices 0 of 1176 at 2.25 round/sharp; code verbatim from .claude/proto/megaphone.ts blob 026f8ea, baseline blob 6c60f11; registry after kite) | submitted (1417, own runner; blob and baseline identical to the prototype, review points set in cycle 544) |

### Depth 65: playground (estimate 6, done)

Planned: seesaw model (props, #1034), slide model (props: a steel slide with a ladder, side rails and a platform; length and height as params, a straight or wavy chute), child sprite (characters on the athlete pattern: a child in T-shirt and shorts or dress; plays with a ball or a kite), marbles item sprite (items 16 × 16: a few glass marbles or a bag of them), kite icon (objects), slide-squeak sound (movement: someone sliding down a steel slide, a squeaky rub that rises and ends in a thump). Ids seesaw, slide, child, marbles, kite and slide-squeak are free across kinds today (grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1034 | model: seesaw (props; board L 2.4–4 with seat boards and grip bars on rig `tilt` (z axis, range narrowed so the low end stops 3 cm above the floor, ~23° at defaults), steel sleeve on a 22 mm axle; stand frame (inverted-V legs on floor rails, cross ties) or log (wood log with pith, two steel brackets); height 0.4–0.75, width 0.18–0.35, grip 0.15–0.4; presets playground, rustic, toddler, long; defaults 1556 triangles, 3 draw calls (log 4); contacts 0 of 23; code verbatim from .claude/proto/seesaw.ts blob 867e108, baseline blob 25dd392; registry after punchingBag) | accepted (1406, cycle 533) |
| #1035 | model: slide (props, 3 draw calls: chute (plastic colour or steel #c9cdd2), wood platform and treads, steel; platform D 0.6 on four posts (rise 0.7 with rails: two rails per side, grab bar over the chute start); chute = grid() sweep of a U section (th 0.03, walls `sides`) along slope → arc R 0.7 → flat run-out 0.5 at 0.28 m with two legs, ShapeGeometry end caps; ladder 76° with rungs or steps 52° with wood treads; height 0.8–2, angle 25–40°, width 0.4–0.7, sides 0.1–0.3; presets playground, toddler, tall, park; defaults 2776, heaviest 3544 of 6000, contacts 0 of 25; code verbatim from .claude/proto/slide.ts blob c5532cc, baseline blob f2f701b; registry after seesaw, depends on #1034) | submitted (1407, own person: review points set in cycle 534; blobs and registry exact) |
| #1036 | sound: slide-squeak (movement ≤ 1.5 s; rub = bandpass noise 700 (steel 2200) × 0.7→1.3 Hz over the ride Q 0.8, plastic hollow 160 Hz Q 3 or steel rings 1150/2900 Hz Q 25/30; squeaks: 1 + round(2·squeak) saw tones at pitch (300–1200) bending +25 % through a bandpass at 2× pitch, 0.08–0.18 s each; landing: 70 Hz thump + 600 Hz low-passed noise, sand grains; duration 0.5–1.2; presets playground, bare-legs, steel-slide, toddler; defaults 1.18 s, rms −15.7 dBFS; code verbatim from .claude/proto/slide-squeak.ts blob 54e7241, baseline blob eac31c0; registry after skippingRope) | merged (5c6e7bb) |
| #1037 | sprite: marbles (items 16 × 16; pile in tiers 3/2/1 (step min(d, (14−d)/2), tier rise min(d−1, ⌊(14−d)/2⌋)), alternating `colour`/`second`, each marble a disc with light top left, dark rim, white glint, a deep ring where it lies over a marble behind; cat's eye = 2–3 px slanted streak of the other colour; pouch (cloth, frilled top, drawstring in second.dark) on the left with at most 3 marbles in front; count 1–6, size 4–6, pattern cats-eye/plain; presets cats-eyes, shooter, pouch; 72 combos 0 on the outer ring, ≤ 21 colours; code verbatim from .claude/proto/marbles.ts blob 2f745a0, baseline blob 7effaf9; registry after dumbbell) | merged (a13a1a1) |
| #1038 | sprite: child (characters 24 × 32, athlete pattern, figure rows 11–30 with a 10 × 9 head; hair short/bunches, outfit shorts/dungarees (bib, straps), cap in the shoe colour, play ball (carried; at work bounced with one hand, squashed on the ground in frame 3) or jump (crouch, then 1/2/1 px up with arms thrown up, mouth open); colours skin, hairColour, shirt, trousers, shoes, ball; presets sunny-day, ball-game, dungarees; ≤ 32 colours over 300 random sets; code verbatim from .claude/proto/child.ts blob c5c5da5, baseline blob cdf17ee; registry after athlete) | accepted (1410, cycle 537) |
| #1039 | icon: kite (objects; kite polygon with the top 0.42 h above the cross, tilt 20–45 (default 35), span 0.65–0.9; floating spar cross with ends d · sin φ ≥ inkRadius + hw + 1 clear of the sides, left out when there is no room; solid dot tips at top and bottom until the paper is 1.2 wide; tail curved/straight/none to the lower left (min 45° from vertical), bows 0–2 as bars every pen + 1.15 from the end; presets wind, calm, plain; 23,328 combos 0 fail (badge off), slices stroke 2.25 round/sharp 0 of 1944; code verbatim from .claude/proto/kite.ts blob c3311ad, baseline blob d453926; registry after umbrella) | merged (75071bb) |

### Depth 64: gym (estimate 6, done)

Planned: skipping-rope sound (movement, #1010), dumbbell sprite (items 16 × 16, #1011), punching-bag model (props, #1012), weight-bench model (furniture: padded bench on a steel frame, adjustable back as rig `back`, optional barbell rack with a bar and plates), athlete sprite (characters on the doctor pattern: tank top and shorts, sweatband, trainers; task lift or skip), stopwatch icon (objects; ids dumbbell, punching-bag, weight-bench, athlete and stopwatch are free across kinds today, grep again before cutting). Prototype one per cycle.

| Task | What | State |
|---|---|---|
| #1010 | sound: skipping-rope (movement ≤ 1.5 s; per turn a bandpassed swish rising 500 + 400·rope → +900 + 3600·rope Hz over 0.6 of a turn, a slap (bandpass 1200 + 2400·floor plus a 900 Hz low-passed mat part), optional feet thud at 90 Hz 0.35 turn later; turns 1–4 reduced to fit 1.45 s; speed 1.5–4 turns/s; presets playground, gym, boxer, single; code verbatim from .claude/proto/skipping-rope.ts blob 1adb86b, baseline blob 291bd28; after rowing) | merged (be47e59) |
| #1011 | sprite: dumbbell (items 16 × 16; kind dumbbell (two-row steel bar with knurled grip, bar ends, 1–3 plates per side, outer ones 2 px lower, thicknesses [3] / [2,2] / [2,1,1]) or kettlebell (ball up to 10 px, loop handle with a see-through hole grip + 1 wide); size 6–12, grip 2–4, colour; presets hand-weight, loaded, bumper, kettlebell; 126 combos 0 outside 1..14, ≤ 14 colours; code verbatim from .claude/proto/dumbbell.ts blob 412ab1c, baseline blob 93e28b7; after rubberStamp) | merged (2477de5) |
| #1012 | model: punching-bag (props; kind frame (four chains from a swivel ring to D-rings, black steel frame with side rails, cross bars, post, arm and brace; grows with drop) or pedestal (round plastic base, neck); length 0.6–1.5, diameter 0.25–0.45, drop 0.3–0.7, band, colour, trim; rig swing 0–25° (pedestal 12°); presets boxing-gym, muay-thai, pedestal, kids; defaults 8596 triangles, 4 draw calls of 4, pedestal 1648/3; code verbatim from .claude/proto/punching-bag.ts blob cb7141e, baseline blob 8e321d5; after swing) | merged; contacts fix #1029 accepted (1401, cycle 529) |
| #1031 | model: weight-bench (furniture, 4 draw calls: steel (tint) frame and plates, seat pad, chrome bar static, back pad on rig `back` (rotate +x, 0–80°, hinge at the pad top at the seat); spine S 0.06 under pads (pd 0.07) at height 0.4–0.5, length 1.1–1.4, width 0.24–0.34; front T-leg; rack on: uprights at x ±0.55 behind the head end on floor feet, cross bar at spine height, J-hooks at height + 0.62 carrying a 2.2 m bar (collars, sleeves), plates 0–4 per side (0.45 m, turned with recessed web), spring clips; rack off: rear T-leg; presets bench-press, flat-bench, home-gym, competition; defaults 7204, heaviest 12388 of 14000, contacts 0 of 21; code verbatim from .claude/proto/weight-bench.ts blob e095c11, baseline blob d99e8f0; registry after examinationCouch) | accepted (1403, cycle 530) |
| #1032 | icon: stopwatch (objects; round case, solid start button on a stem, one hand on a hub, tick dots at 0/15/30/45 s left out near the hand, side buttons none/right/both as a stub with a bar at 45°; seconds 0–55 step 5, button 3–7, stem 1.25–2.5, ticks; presets timer, race, plain; code verbatim from .claude/proto/stopwatch.ts blob 7c4ae5c, baseline blob 56f8cd3; swept in slices, 0 failures (full sweep 74088 combos too long for a cycle); after honeycomb) | merged (2f80e7b) |
| #1033 | sprite: athlete (characters 24 × 32, doctor pattern; tank/tee, shorts, trainers on white soles, sweatband, ponytail; idle holds a dumbbell or the folded rope; work presses two dumbbells overhead or skips (jump 0/1/2/1 px, rope over head, before shins, under feet, behind); presets weightlifter, boxer, fitness-trainer; max 29 colours over 300 random sets; registry after astronomer; code verbatim from .claude/proto/athlete.ts blob e723397, baseline blob f2f8183) | merged (3deac28) |

### Depth 63: office (estimate 6)

Planned: office-chair model (furniture: swivel seat and backrest on a gas column and a five-star base with castors; seat height and back tilt as values, the seat turning as rig `swivel`; armrests option), filing-cabinet model (furniture: steel cabinet with 2–4 drawers, the top drawer on rig `drawer` (slide), label holders and handles; mind the 4 draw calls of furniture), clerk sprite (characters on the scientist pattern: shirt, tie or waistcoat, sleeve garters, glasses option; at work stamps or writes; must read as a person), paperclip icon (objects; one bent wire in two or three loops; watch the 0.8 gaps between parallel wires), stapler sound (impact ≤ 2 s: press, click of the staple, optional spring-back), rubber-stamp item sprite (items 16 × 16: a wooden handle on an ink pad or a stamp with a red imprint). Grep each id across all kinds first (desk, typing and printer exist already); prototype first.

| Task | What | State |
|---|---|---|
| #1003 | sound: stapler (impact ≤ 2.4 s; paper crunch (bandpass 5200 − 2600·sheets, 8–33 ms), anvil click (two modes at 3400/4200/2600 Hz × 1.53 and a highpass knack), desk knock (170 Hz desk, 120 Hz heavy, none for the plier), optional spring-back clack 0.13–0.17 s later with a faint 1.3–1.6 kHz spring note; params staples 1–4, force, sheets, kind desk/plier/heavy, spring; presets office, form-pile, heavy-duty, plier; defaults 0.55 s, rms −23.2 dBFS; code verbatim from .claude/proto/stapler.ts blob 5221288, baseline blob 0a7184d; registry after stamp) | accepted (1374, cycle 513; 5221288, 0a7184d, registry exact) |
| #1004 | sprite: rubber-stamp (items 16 × 16, idle only; wooden block (part) on a one-row rubber plate in ink.dark, neck 2 px over even / 3 px over odd widths, handle ball (ellipse rx 2 or 2.5, ry 2, white highlight) or mushroom (min(width, 8 or 7) wide, 3 rows); label (cream, from block 3 with ink dashes); pad (tin min(width + 4, 14 or 13) wide, felt row in ink.base, tin row below); params handle, width 6–12, block 2–4, neck 1–3, label, pad, ink, wood; presets office, name-stamp, official, post-office; 504 combos inside 1..14, ≤ 20 colours; code verbatim from .claude/proto/rubber-stamp.ts blob 5fee62f, baseline blob a0be547; registry after bandage) | accepted (1375, cycle 514; 5fee62f, a0be547, registry exact) |
| #1005 | model: filing-cabinet (furniture, 4 draw calls: paint steel and paper static, steel and paper on rig `drawer` (slide +z, max 0.85 · inner depth); drawers 2–4 at drawerHeight 0.25–0.34 on a 0.05 m recessed plinth, width 0.38–0.5, depth 0.45–0.72; each front with a label frame and paper card and a bar on two posts or a half-round pull; lock on the top front; top drawer box with two rails and hanging folders every ~2 cm with tabs from rng(seed + 1), by fill; presets office, desk-side, archive; defaults 2712 triangles, heaviest 3024 of 6000; code verbatim from .claude/proto/filing-cabinet.ts blob c62f4e5, baseline blob d4090b8; registry after cardCatalogue) | accepted (1376, cycle 515; c62f4e5, d4090b8, registry exact) |
| #1006 | model: office-chair (furniture, 4 draw calls: plastic (#1e1f22) and chrome standing, fabric (paint) and plastic on rig `seat` (rotate about +y, 0–360°, pivot at the mechanism bottom); five-star base R 0.33 with twin-wheel castors (r 0.025), hub, plastic shroud and chrome piston; mechanism with lever, seat 0.08 thick at seatHeight 0.4–0.55, seatWidth 0.44–0.54, depth 0.47; back cushion backHeight 0.35–0.72 on a support, tilted 0.1 rad; arms (bracket, post, pad at seat + 0.21) and headrest options; base plastic/chrome; presets office, executive, typist; defaults 5788 triangles, heaviest 6376 of 8000; code verbatim from .claude/proto/office-chair.ts blob 09c3ff8, baseline blob a135f86; registry after barberChair) | accepted |
| #1008 | icon: paperclip (objects; three wires g = pen + CLEAR apart (x = −a, 0, +a), outer loop at the bottom, top loop +a to 0, inner end yB − hw − 0.3; params length 14–20, width 7–10, tail 0.3–1, sheet (default on: page behind with the loop interior cut away, gap around the wire), tilt 0–45° (default 0); presets document, attachment, jumbo; an inner Gem loop and a tilted page at bold strokes did not fit and were dropped; code verbatim from .claude/proto/paperclip.ts blob b4be449, baseline blob 32798fb; registry after stethoscope; eight probe slices of 504, 0 fail) | accepted (1380, cycle 517; b4be449, 32798fb, registry exact) |
| #1009 | sprite: clerk (characters 24 × 32 on the doctor pattern; shirt tucked into trousers, tie down the front, waistcoat option in the trouser colour with a V and three buttons, sleeve garters (dark band on the upper arm, default on), glasses (lenses in hemd.light), green eyeshade; task stamp (idle: stamp hangs from the hand; work: sheet in hemd.light across the hips, stamp raised then 2 px lower, red TINTE mark from frame 2) or write (ledger in the tie colour); params build, hair, outfit, garters, glasses, visor, task, skin, hairColour, shirt, tie, trousers; presets post-clerk, bookkeeper, bank-clerk, town-hall; max 38 colours over 300 random sets; code verbatim from .claude/proto/clerk.ts blob f20f803, baseline blob a362ddc; registry after doctor) | submitted (1382, own: review points set, waits for a peer review) |

### Depth 62: clinic (estimate 6)

Planned: heart-monitor sound (ui, #997), examination-couch model (furniture: padded couch on a steel or wooden frame, raisable head section as rig, paper roll option), medicine-cabinet model (furniture: wall or standing cabinet with glass door(s) on a rig, shelves with bottles and boxes from rng(seed + 1)), doctor sprite (characters on the archer pattern: white coat, stethoscope round the neck, clipboard or reflex hammer at work; must read as a person), stethoscope icon (objects; apps use it for health and medicine; grep `stethoscope` across kinds), bandage item sprite (items: a gauze roll or a sticking plaster; grep `bandage`). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #997 | sound: heart-monitor (ui ≤ 4 s; one sine beep per heartbeat at pitch 600–1600 Hz, beep 0.04–0.2 s with 4 ms attack and 8 ms release, bpm 40–180, beats 1–6 reduced until it fits 4 s with the ending; ending none / flatline (steady tone 1.5 s from the next beat, 0.85 gain) / alarm (three pulses 0.16 s apart a fourth higher); tone pure or buzzy (own oscillators for 2nd and 3rd harmonics); presets resting, racing, flatline, old-ward; defaults 1.847 s, rms −12.3 dBFS; loudest Hz per preset 1008/1195/1008/797→1078; code verbatim from .claude/proto/heart-monitor.ts blob ccb3cab, baseline blob 3941445; registry after alert) | accepted (1368, cycle 507) |
| #998 | sprite: bandage (items 16 × 16, idle only; style plaster (slanted bottom-left to top-right on the s = x + y − 15 / t = x − y diagonal, rounded ends, cream pad P = min(2·pad − 1, T − r − 2) with dark end lines, air holes on the middle row) or roll (lying, round face d = width + 1 with dark right-half rim, layer ring from width 7, deep core, highlight; body length − 9 behind; tail flat to the right, clamped to 14 px); presets plaster, knee-plaster, kids-plaster, gauze-roll; 1600 combos inside 1..14, ≤ 9 colours; code verbatim from .claude/proto/bandage.ts blob a6edda3, baseline blob 83fe207; registry after treasureMap) | accepted (1369, cycle 508; a6edda3, 83fe207, registry exact) |
| #999 | model: examination-couch (furniture, 4 draw calls: frame (metal tube or wood), pad, paper standing, head pad moving; pad 0.07 m thick at height 0.5–0.85, length 1.8–2.1, width 0.55–0.8; head section 0.45–0.75 on rig `head` 0–70° about axis +x at the hinge (yb, zh); tube frame: 4 legs with sleeve feet, top frame, side stretchers at 0.14 m, cross stretcher, hinge bar; wood: square legs, aprons, stretchers, hinge rail; paper: roll r 0.045 under the foot end below the rails on two brackets, sheet over the lying part and down the foot end, width min(0.5, W − 0.2); presets surgery, old-surgery, physio-bench; defaults 3224 triangles, heaviest 6056 of 8000; code verbatim from .claude/proto/examination-couch.ts blob 70ef8e7, baseline blob a0fae16; registry after barberChair) | accepted (1370, cycle 509; 70ef8e7, a0fae16, registry exact) |
| #1000 | model: medicine-cabinet (furniture, 4 draw calls: carcass (paint steel or wood grain part), bottles (plastic #6a3a18), door frame (carcass material) and glass pane (plastic #a9c6d6) on rig `door` 0–110° about −y at the left edge; steel: 12 mm sheet on four 0.14 m tube legs with feet; wood: 20 mm on a 0.08 m plinth with an overhanging top; shelves 2–5 evenly spaced; bottles turned (8 segments) from rng(seed + 1) on the floor and every shelf, skipped at 22 %; glass off = solid panel; presets clinic, apothecary, supply-locker; defaults 8876 triangles, heaviest 13400 of 18000; code verbatim from .claude/proto/medicine-cabinet.ts blob c662d2d, baseline blob 6f74b0a; registry after wardrobe) | accepted (1371, cycle 510; c662d2d, 6f74b0a, registry exact) |
| #1001 | sprite: doctor (characters 24 × 32 on the scientist pattern; white coat open over a dark shirt; stethoscope (two AUGE lines down both sides of the chest, STAHL #98a4b0 earpiece left and 2 × 2 chest piece right; from behind one line across the neck; from the side down the coat front); head mirror option (3 × 3 STAHL disc with dark centre on a dark band); holding clipboard (writes) or reflex hammer (STAHL handle, GUMMI #c84a3a head; work: raised, then taps 2 px lower); params build, hair, stethoscope, mirror, holding, skin, hairColour, coat, trousers; presets family-doctor, ear-doctor, country-doctor, hospital-doctor; max 32 colours over 300 random sets; code verbatim from .claude/proto/doctor.ts blob 8bcd770, baseline blob 2506d4b; registry after pirate) | merged (accepted without a lead review; blobs 8bcd770 and 2506d4b on main exactly) |
| #1002 | icon: stethoscope (objects; a U of ear tubes at ±h (spread 6–10 × scale) bending inward on radius b and running on straight to ±(h − ende), ends kept (pen + CLEAR)/2 + tip apart, h ≥ that + 1.2; round ear tips (dot r hw + 0.6) on by default; the tube hangs drop 1–5 below the U, loops on R = max(4.5k, (h + rc + pen + CLEAR)/2) and rises to the chest piece (area circle r 2–3.5, centre at min(yj − rc − 0.5, yb + h/2)) right of the U; largest() over scale 0.5–1; presets stethoscope, long-tube, paediatric; ten probe slices of 252 all 0, vitest slices spread 6 drop 1 tips off / spread 10 drop 5 tips on / spread 6 drop 5 tips on each 0 of 252; code verbatim from .claude/proto/stethoscope.ts blob b73d8d8, baseline blob 0a79e78; registry after skull) | accepted (1373) |

### Depth 61: pirate cove (estimate 6, all accepted)

Planned: cannon model (props, #990), ship's wheel model (props: a spoked wheel with handles on a pedestal or binnacle post; rig turning the wheel), pirate sprite (characters on the fisher/archer pattern: tricorn or bandana, coat, eye patch option, cutlass or spyglass at work), treasure-map item sprite (items: a rolled or open parchment with a dotted path and a red X), skull icon (status or objects; apps use it for danger, poison and game over; grep `skull` across kinds, the skeleton sprite is a creature), cannon-shot sound (impact or effects: a deep boom with a crack and a long rolling echo; explosion exists, so keep it distinct: a muzzle report, not a blast). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #990 | model: cannon (props, 3 draw calls: wood, static iron (axles, cap squares, rings, shot), moving barrel (iron rust 0.08 or bronze metal); turned barrel with cascabel, base ring, two reinforce rings, swelled muzzle and open bore, trunnions with rimbases; carriage truck (stepped extruded cheeks, two axletrees, four solid trucks, linchpins, front transom) or field (sloping cheeks to a trail on the ground, three transoms, trail plate and eye, two 12-spoke wheels); quoin on a bed under the breech; rig `barrel` −5° to 15° about the trunnions, narrowed so the cascabel clears the floor by 3 cm; shot 0–10 as pyramids of 1/4/10 plus a row; presets deck, fort, carronade, field-gun; defaults 4916 triangles, heaviest 10644 of 12000; code verbatim from .claude/proto/cannon.ts blob c908fef, baseline blob 63f9c66; registry after bowRack) | accepted (cycle 500, 1362; c908fef, 63f9c66, registry exact) |
| #991 | sound: cannon-shot (impact; crack (white burst, gone with distance), boom (sine 45–95 Hz by calibre, dropping from twice its pitch, plus a sub an octave down), powder-gas noise through two falling low-passes; recoil: band-passed rumble ticking at 32→14 Hz for 0.32–0.44 s, then a wooden thud at 80–110 Hz; echoes at 0.42 s and 0.95 s, double one-pole low-pass at 900 Hz; params calibre, distance, recoil, echo; presets broadside, fort, swivel, across-the-bay; max 3.48 s of 3.6; parts probed on their own (rumble 0–10 dB under the boom, thud above the rumble); code verbatim from .claude/proto/cannon-shot.ts blob caea311, baseline blob b66e35e; registry after beachBall) | accepted (cycle 501, 1363; caea311, b66e35e, registry exact) |
| #992 | model: ship-wheel (props, 4 draw calls: static wood + metal, moving wood + metal; rim with a thin metal inlay, turned spokes running out as handles with two swells, turned hub with a metal cap; stand pedestal (plinth, square column, bearing plate), drum (two standards on floor sills and rails, a drum with two bands turning with the wheel) or double (drum plus a second wheel behind); hub height clamps so the handles clear the floor by 12 cm; rig `wheel` 0–360° about z; params diameter 0.6–1.6, spokes 6–12, handles 0.06–0.2, height 0.9–1.4, stand, fittings brass/iron, wood; presets galleon, yacht, man-of-war; defaults 6264 triangles, heaviest 10432 of 12000; baked 0.23 %, glb 0.27 %; code verbatim from .claude/proto/ship-wheel.ts blob 3a08904, baseline blob fdfa852; registry after cannon) | accepted (cycle 502, 1364; 3a08904, fdfa852, registry exact) |
| #993 | sprite: treasure-map (items, 16 × 16; old paper with torn corners and two notches (torn), an oval island with a light beach rim, a wavy coast at the right edge or no land, a dotted ink trail on a curve from the top left placed backwards from the cross 2 px apart, a red cross (diagonals, darker middle); params width 9–13, height 7–11, land, trail 0–5, torn, paper, landColour, mark; presets pirate, coast-chart, scrap; animations idle 1, unfold 4 (left panels show, fold edge dark); max 11 colours over 300 random sets; code verbatim from .claude/proto/treasure-map.ts blob aa0f2af, baseline blob d178406; registry after quiver) | accepted (cycle 503, 1365; aa0f2af, d178406, registry exact) |
| #995 | icon: skull (status; cranium as an area: a circle down to 125° each side, cheeks in to a jaw with upright sides, jaw 0.45–0.7 (with bones ≤ 0.6); solid eye sockets kept 1 inside the outline ink, moving together on small skulls (radius ≥ 0.7); nose triangle pointing up, shrinking to 1.5 or left out; tooth lines through the jaw, as many as stay apart; bones: two crossed strokes with dot knobs under a skull of 0.8 width, the crossing moving down until it keeps 1 from the outline; params width 14–20, jaw, eyes 0.2–0.34, teeth 0–3, bones; presets danger, poison, game-over; five corner slices 0 of 1512, badge slice 21 of 1512 (contract gap, not required); brief slices 1512/1512/252; code verbatim from .claude/proto/skull.ts blob 44f2a0f, baseline blob 3db1c28; registry after target) | accepted (cycle 505, 1366; 44f2a0f, 3db1c28, registry exact) |
| #996 | sprite: pirate (characters 24 × 32 on the archer pattern; long open coat with brass buttons over a pale shirt, sash with a hanging end, breeches, tall cuffed boots; hat tricorn (leather, gold trim) / bandana (sash colour, knot at the side) / none (hair to the neck); patch over the left eye (viewer's right; side view shows the strap); full beard option; tool cutlass (work: raised behind the head, slash, low, guard) / spyglass (raised, at the free eye, pulled out, held); params build, hat, patch, beard, tool, skin, hairColour, coat, sash, leather; presets captain, lookout, buccaneer, bosun; max 37 colours over 300 random sets; 0 of 48 choice combinations outside the free ring; code verbatim from .claude/proto/pirate.ts blob fa92188, baseline 74abc6e; registry after archer) | accepted (1367) |

### Depth 60: archery (estimate 5)

Planned: archery-target model (props, #984), archer sprite (characters on the fisher pattern: bow drawn at work, quiver on the back, a cap or hood), target icon (status or objects; apps use it for goals: concentric rings and an optional arrow; grep `target` across kinds), quiver item sprite (items: a leather quiver with fletched arrows), arrow-hit sound (impact: the thud of an arrow into straw or wood and the shaft quivering; bow (shot) and dart-hit exist, so keep it distinct), bow-rack model (props: a wooden rack with longbows and arrows, or a bale stand). Grep each id across all kinds before cutting; prototype first. Ruling (cycle 498): the arrow-hit sound is dropped, because dart-hit already covers "arrows that stick in wood", and a straw-boss variant would differ too little to earn its own id. The estimate goes from 6 to 5.

| Task | What | State |
|---|---|---|
| #984 | model: archery-target (props, 4 draw calls: wood (stand, shafts), straw paint, light paper, colour; wound straw boss as a lathe with coil ridges, diameter 0.6–1.3, thickness 0.1–0.35, centre height 0.8–1.5 (raised so the rest clears the floor), tilt 0–25° back; face rings (five bands, colour in the middle, each split by a fine line) / lines / none at 0.8 R; rest board with a lip; tripod (two front legs in the leaning plane, one back leg, lashing) or frame (posts on runners, cross board, braces); 0–6 arrows from rng(seed + 1); presets club, tournament (blue, frame, 6 arrows), garden (lines), old-boss; defaults 4392 triangles, heaviest 5988 of 12000; code verbatim from .claude/proto/archery-target.ts blob af30b9a, baseline blob d7a90a6; registry after dartboard) | accepted (cycle 495, 1357; af30b9a, d7a90a6, registry exact) |
| #985 | sprite: quiver (items 16 × 16; upright body width 4–6, length 5–8, darker rim one px wider, bottom corners cut; 1–5 arrows fanning from ≤1 px apart at the rim to 2 px at the top, two rows of feathers, light then dark shaft, middle arrow lowest; kind leather (stitched band) / wicker (checker) / tin (two hoops); optional light strap arc on the right; idle 1, draw 4 (middle arrow up 0, 1, 2, 1, clamped); presets hunter, hip-quiver, wicker, tin; at most 22 colours over 300 random sets; code verbatim from .claude/proto/quiver.ts blob 0b5a5f7, baseline blob 7370306; registry after seashell) | accepted (cycle 496, 1358; 0b5a5f7, 7370306, registry exact) |
| #986 | model: bow-rack (props, 4 draw calls: rack wood (grain part), bow wood (bows, shafts), colour (grip wraps, fletchings), light (strings, nocks); posts on runners, bottom board, top rail with pegs, holed arrow rail behind; width 0.8–2, height 1.4–2.1, bows 0–8 (one per 12 cm inner width), arrows 0–24 from rng(seed + 1), bow longbow / recurve, strung; presets club, longbows, armoury, youth; defaults 6084 triangles, heaviest 10036 of 20000; code verbatim from .claude/proto/bow-rack.ts blob b8e5133, baseline blob 8fc7ef0; registry after archeryTarget) | accepted (cycle 497, 1359; b8e5133, 8fc7ef0, registry exact) |
| #987 | icon: target (status; rim as area at size 14–20 (×0.9 and moved to the bottom left with the arrow), rings 1–3 evenly spaced at step pen + CLEAR + 0.25 down to the innermost (hw + bullseye + CLEAR, with the arrow pen + 2.3 plus 0.45·(hw + 1) for sharp corners so the filled band survives the gap's end), clamped to what fits; bullseye as a filled detail; arrow at 45° from the top right: gap (extra 1) from the centre, shaft to the feathers' notch, solid swallow-tail feathers; presets goal, hit, focus; full sweep 0 of 3024 (25 s), badge probe 0; code verbatim from .claude/proto/target.ts blob b083a89, baseline blob bc73bd7; registry after umbrella) | accepted (cycle 498, 1360; b083a89, bc73bd7, registry exact) |
| #988 | (created by mistake with a placeholder text; closed at once) | closed |
| #989 | sprite: archer (characters 24 × 32 on the fisher/lifeguard pattern; build slim/stout, hat hood/hat (felt, red feather from row 2)/none, bow longbow (21 rows)/recurve (15 rows, tips curl forward), quiver back/none (two red-fletched arrows over the shoulder, strap across the chest); idle and walk hold the bow at the side (edge-on stave in side view), work 4: side-on, bow arm out at shoulder height, string drawn to 19/17/15 then loosed; colours skin, hairColour, tunic, hood (also hose), leather (also bow); presets archer, huntress, town-guard; all 24 choice combinations keep the ring free; at most 34 colours over 300 random sets; code verbatim from .claude/proto/archer.ts blob cb1d046, baseline blob 259a619; registry after lifeguard) | accepted (cycle 499, 1361; cb1d046, 259a619, registry exact) |

### Depth 59: beach (estimate 6)

Planned: seashell item sprite (items, #978), deckchair model (furniture: a folding wooden deckchair with a striped canvas sling; recline as a parameter, #979), parasol model (props: a beach umbrella with ribs, a striped canopy, a pole with a tilt joint; tilt as a parameter, #980), lifeguard or bather sprite (characters on the fisher pattern: swimsuit, sun hat, a rubber ring or a whistle), umbrella icon (objects; apps use it for rain and insurance; grep `umbrella`), a beach sound (ambience or effects: sand footsteps, a flapping parasol or a beach ball; waves and gull exist). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #978 | sprite: seashell (items 16 × 16; kind scallop (fan ±58° above the hinge, n rib stripes every second a shade darker, rim notches between them, ears at the hinge, hinge pixels in the inner colour) / whelk (body whorl, ever narrower whorls stepped up to the tip with dark sutures, at most size whorls, pink opening on the right, canal below) / clam (round, narrowing to the beak, growth rings as the bottom edge shrunk towards the beak, at most floor(ry) − 1); size 4–6, ribs 3–7, colour, inner; idle 1 and shine 4 (glint flares to a star); presets scallop, conch, clam, pink-scallop; at most 12 colours over 300 random sets; code verbatim from .claude/proto/seashell.ts blob 1513aea, baseline blob 6d68cc0; registry after beaker) | accepted (cycle 489, 1350; 1513aea, 6d68cc0, registry exact) |
| #979 | model: deckchair (furniture, 3 draw calls: wood grain part, two paint canvas colours DoubleSide; rails 45 × 22 mm: leg frame G (0.3, 0) → front bar Q (0.42, seatHeight), back frame from foot F (0.5, 0) 1.15 m long leaning back by recline 20–50°, strut from S at 62° up to 0.62 of the back frame; feet lifted so the lower corner touches the floor; five dowel crossbars; canvas in max(1, stripes) grid strips from the top bar to the front bar, sag 0.04–0.16 m as 4·sag·v(1−v) along the normal; width 0.5–0.7; presets seaside, pier, garden, lounger; no rig (a rig would double the draw calls past 4); 632 triangles at the defaults, worst 888 of 1500; code verbatim from .claude/proto/deckchair.ts blob b512fce, baseline blob 400c4db; registry after barberChair) | accepted |
| #980 | model: parasol (props, up to 4 draw calls: wood grain part, two paint cloth colours DoubleSide, iron stand; pole to the joint J = height − 0.8, top piece tilted forward about x by tilt 0–30°, finial, runner 0.42 below the tip with stretchers to mid-rib; ribs fall by rise·(0.35v + 0.65v²), cloth straight between ribs as grids, pattern panels/plain/border (border band from 0.82 R), scalloped valance 0–0.18 m hanging from the rim chord; base spike or cast-iron stand; diameter 1.4–2.6, height 1.9–2.6, panels 6–12; presets beach, cafe, pagoda, pool; no rig (moving canopy past the props limit of 4); 1848 triangles at the defaults, worst 3000 of 4000; code verbatim from .claude/proto/parasol.ts blob 4f67908, baseline blob 00c15e3; registry after marketStall) | accepted (cycle 492, 1354; 4f67908, 00c15e3, registry exact; first try 1352 rework for "pagode") |
| #981 | sound: beach-ball (impact, one-shot up to 3.8 s; height 0.2–2 m → v0 = √(2gh), bounce 0.3–0.75 keeps that share of the speed per impact, pause 2v/g after the reduced speed, stop 30 dB down or at 3.2 s; skin modes 1/1.52/2.27/3.1 × 180 Hz·0.4/size, ring 60 ms × ground; slap bandpass (900 + 1400·hard)·bright; ground sand (short ring, high-passed crunch) / boards (170 Hz knock) / tiles (900 Hz knock, bright, longer ring); presets beach, boardwalk, pool; defaults 0.796 s rms −23.1 dBFS, longest 3.70 s; code verbatim from .claude/proto/beach-ball.ts blob e110d18, baseline blob d3de37b; registry after dartHit) | accepted (cycle 492, 1353; e110d18, d3de37b, registry exact) |
| #982 | icon: umbrella (objects; dome half-ellipse from -80° to 80°, H = max(dome·w, (frei + 0.6·dm)/hoch(xm)) with frei = pen + CLEAR + 0.3; edge 3/4/5 scallops (rise dm = 0.28w/n, each capped by the room above its crown) or flat; rim corners solid as dots in to where the room is clear; finial; shaft from the edge middle; hook (rh = max(0.12w, hw + CLEAR/2 + 0.5)) or a straight dot grip with the shaft into its middle; size 14–20, dome 0.3–0.55; presets rain, parasol, simple; probe 0 fail at stroke 2.25 for all four edges, stroke 2 edge 4, stroke 1.5 edge 5; brief slices {"stroke":2.25,"edge":"4"} and "5" (504 each); code verbatim from .claude/proto/umbrella.ts blob 441f8dd, baseline blob 479f77b; registry after microscopeIcon) | accepted (cycle 493, 1355; 441f8dd, 479f77b, registry exact) |
| #983 | sprite: lifeguard (characters 24 × 32 on the fisher pattern; build slim/stout, top vest/swimsuit/none, hat sunhat/cap/none, gear tube (8 px, a 9th row touches the bottom in idle 1)/ring (6 × 6, hole in dark red)/none; whistle on a cord, at work at the mouth while the free arm waves (side view: arm drawn before the head, gear behind the back); skin, hairColour, swimwear, vestColour, hatColour; presets lifeguard, pool-attendant, bather; all 54 choice combinations keep the ring free; at most 34 colours over 300 random sets; code verbatim from .claude/proto/lifeguard.ts blob cb7250f, baseline blob dd32734; registry after fisher) | accepted (cycle 494, 1356; cb7250f, dd32734, registry exact) |

### Depth 58: laboratory (estimate 6)

Planned: microscope model (props, #972), test-tube rack model (props: a wooden rack with tubes in a row, some filled, a stopper or two; grep `tube`, `rack` across kinds: bread-rack, net-rack, drying-rack exist), scientist sprite (characters on the teacher pattern: white lab coat, goggles on the forehead or worn, a flask or a clipboard), beaker or test-tube item sprite (items; potion exists, so a lab look: straight glass with a scale and a lip), bunsen-burner sound (effects: the gas hiss, the pop of lighting, the roar when the air hole opens; bubbling exists), microscope icon (objects; flask exists, grep `microscope` again). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #972 | model: microscope (props, 4 draw calls: paint stand, metal, glass (plastic #cfe2e8), moving tube; everything scales with k = height/0.33 (0.22–0.45 m); horseshoe foot (extruded U open to +z) or block; pillar, joint, stage 0.11 m square with two clips and an optional slide with cover slip, glass disc over the condenser; curved arm extruded in y–z, coarse and fine knobs; mirror in a fork tilted 35° to +z or a lamp housing, both on a rod from the pillar; rig `focus` slide y 0–0.035 k: rack block, nosepiece dome behind the axis with 4 slots (1–4 objectives 0.018 + 0.006 i long, caps on free slots), straight eyepiece or a head with an eyepiece tube at 45° to +z; presets classic, school, lab, kids; 4832 triangles at the defaults, heaviest 5156 of 6000; code verbatim from .claude/proto/microscope.ts blob f571d9d, baseline blob de12388; registry after telescope, clear of the queued paint-pots diff) | accepted (1344) |
| #973 | model: test-tube-rack (props, up to 4 draw calls: rack (wood grain level or plastic), glass (plastic #cfe2e8, opaque), liquid, rubber stoppers; places 3–12 × rows 1–2, pitch D + 12 mm, rows D + 14 mm; base board, two end boards, shelf extruded with holes r + 1.5 mm at half the tube length; tubes are lathe profiles with a round bottom and a lip, liquid as the coloured lower part capped at its level; occupancy and per-tube level from rng(seed), about one in five empty; drying pegs behind the shelf with one to three upturned empty tubes from rng(seed + 1); presets school, lab, alchemist; 3456 triangles at the defaults, worst 15664 of 20000; code verbatim from .claude/proto/test-tube-rack.ts blob 01c3432, baseline blob f80ffa7; registry after globe, clear of the microscope diff) | accepted (cycle 484, 1345; 01c3432, f80ffa7, registry exact) |
| #974 | sound: bunsen-burner (ambience loop 4–12 s; air 0–1: shut a yellow luminous flame (low-pass 220 + 120·gas, slow breath from smooth 0.4 s), open a blue roar (low-pass 250 + 900·air over a 70 Hz high-pass plus a 160 Hz rumble, grain from smooth 8 ms × air); gas hiss high-pass 3800 / low-pass 9000 × (0.02 + 0.08·gas); flutter swells the flame from smooth 0.12 s; presets safety-flame, blue-flame, roaring; defaults rms −15.4 dBFS; code verbatim from .claude/proto/bunsen-burner.ts blob 4ab4b65, baseline blob 3b43f66; registry after fire) | accepted (cycle 485, 1346; 4ab4b65, 3b43f66, registry exact) |
| #975 | sprite: beaker (items, 16 × 16; vessel beaker (half inner width 3–5, spout pixel top left), cylinder (half as wide, blue foot) or tube (2 wide, lip, round bottom); height 7–13, fill 0.1–1, scale marks on the right wall every second row (every fourth longer, fl.deep under the surface), glint at the left; animations idle 1 and bubble 4 (bubbles rise one row per frame, start from rng(seed)); presets beaker, cylinder, test-tube, sample; at most 13 colours over 300 random sets; code verbatim from .claude/proto/beaker.ts blob 9e5867b, baseline blob 642ded0; registry after potion) | accepted (cycle 486, 1347; 9e5867b, 642ded0, registry exact) |
| #976 | sprite: scientist (characters, teacher pattern, 24 × 32, 4 directions; long coat over the knees, open over a dark shirt, breast pocket; goggles forehead / worn / none; holding flask (3 × 5, liquid colour) or clipboard (5 × 6, writing in the liquid colour); animations idle 2, walk 4, work 4 (flask lifted to eye height and swirled, or clipboard at the chest with the free hand writing a line a frame); shoes = trousers deep; presets chemist, professor, botanist; at most 36 colours over 300 random sets; code verbatim from .claude/proto/scientist.ts blob 7e415a5, baseline blob 5288a7b; registry after teacher) | accepted (cycle 487, 1348; 7e415a5, 5288a7b, registry exact) |
| #977 | icon: microscope-icon (objects; side view: tube as an area leaning back by tilt 0–30°, eyepiece and objective stubs, objective tip CLEAR + ink above the stage; arm curved (quadratic) or straight with a knee, both arriving square to the tube 0.3 L above its bottom; pillar down to the middle of the foot; foot a solid plate (dot rect) or a line; light under the stage: mirror (stroke at 20°), lamp (dot circle) or none (default); presets classic, school, simple; all 3024 combinations 0 fail without badge, vitest slices by light 0 of 1008 each (~41 s); code verbatim from .claude/proto/microscope-icon.ts blob 9d7ed7e, baseline blob 3a77ba9; registry after telescopeIcon) | accepted (cycle 488, 1349; 9d7ed7e, 3a77ba9, registry exact) |

### Depth 57: painter's studio (estimate 6)

Planned: palette icon (objects; apps use it for "theme"), studio easel model (props: an H-frame easel with a canvas clamp sliding on the mast, distinct from the chalkboard's A-frame easel; rig `clamp`), painter sprite (characters: smock, beret, palette and brush; work dabs at a canvas), brush-stroke sound (effects: bristles on canvas), paint item sprite (items: a paint tube or a jar of brushes), paint-pots model or canvas-stack model (props). Grep each id across all kinds before cutting (easel, painter, palette, brush: only shaving-brush exists); prototype first.

| Task | What | State |
|---|---|---|
| #960 | icon: palette (objects; oval board, height aspect 0.7–1 of the width, as an area; grip notch (a round bite at 125°, radius max(hw + 0.9, 0.16 w)) / hole (a ring of radius hw + 0.8 low on the right at 140°, LUFT 1.1 from the rim) / none; 3–5 dabs as filled details along the upper left rim, spaced by arc length and shrunk until neighbours keep LUFT; with a hole the arc is 30° narrower and dabs drop to fit; presets artist, app, simple; all 2268 combinations 0 fail without badge (three slices by grip), vitest slices hole/0.7 and notch/0.85 0 of 108; code verbatim from .claude/proto/palette.ts blob 890d2af, baseline blob 2ab5bd5; registry after music) | accepted (cycle 477) |
| #961 | model: easel (props; H-frame studio easel: two runners 0.3·H + 0.15 long joined by a front and back crossbar, uprights 8 cm inside the runners to 0.62 H, centre mast to H (1.5–2.4 m), brace from the mast at 0.55 H to the back crossbar, tray 0.4–1.1 m with a lip on a block, canvas 0.3–1.2 m square-ish standing against the mast (height capped at H − 0.12 − tray), sketch (charcoal horizon, two hills, sun from rng(seed + 1)) / blank / none; rig `clamp` slide along y from the canvas top up to 10 cm below the mast top; wood, canvas paint, charcoal, clamp = 4 calls; presets studio, school, large; 5028 triangles; bake 0.08 %, glb 0.09 %; code verbatim from .claude/proto/easel.ts blob a3fb411, baseline blob a4a467b; registry after chalkboard) | accepted (cycle 478) |
| #967 | sound: brush-stroke (effects, one-shot ≤ 2.5 s; strokes back and forth, 1.5 + 4.5·speed per second, a lift of 0.12–0.22 s every 3–5 strokes; two band-passes of the brush band (fine 6200 / flat 3400 / wide 1900 Hz) × ground (canvas 1, paper 1.15, wall 0.8) × (1 − 0.5·wetness) and a low-pass at 1.8×; ground grain from smooth(); wet smear low-passed 700 Hz and a 1100 Hz smack; canvas drum 110–140 Hz at each landing; optional two jar taps ~2.9 kHz; presets oil-canvas, watercolour, wall-paint, dry-brush; defaults 1.4 s, rms −18 dBFS; code verbatim from .claude/proto/brush-stroke.ts blob e308784, baseline blob 8a8e2f8; after writing) | accepted (cycle 479) |
| #968 | sprite: painter (characters on the innkeeper pattern; long smock flaring to the knees with three paint spots (red, blue, beret light), neckerchief, slanted beret / none; palette 5×3 with three dabs in the left hand and brush with red tip in the right / brush / none; hair short/long/bald; goatee/full/none; work: brush hand rises 0,1,2,1 and dabs, from the side the palette at the waist and the brush forward, from behind the brush above the right shoulder; presets artist, art-teacher, old-master; at most 39 colours over 1000 random sets; code verbatim from .claude/proto/painter.ts blob 3fea898, baseline blob 628c33d; registry after innkeeper) | accepted (submission 1338, blobs match) |
| #970 | sprite: paint-tube (items 16×16; tin tube lying on its side: crimped end with ridges, body, shoulder, nozzle, cap with a groove; print band (first third to the shoulder) / full / tin (colour dot); squeeze 0–1 flattens from the crimped end, rolled from 0.75; open: ribbon of paint 0–4 px out of the nozzle, bending down into a blob; squeeze animation: thumb dent in frames 1–2, ribbon grows; length 9–12, girth 4–6; presets artist, school, new, last-bit; ≤ 18 colours over 300 random sets; code verbatim from .claude/proto/paint-tube.ts blob f7f40d6, baseline blob d060981; registry after inkRoller) | accepted (1339) |
| #971 | model: paint-pots (props; 1–4 round tins, first the largest, others up to 20 % narrower and 25 % lower; lathe tin with chime, rolled bead, pressed lid when shut; open one/all/none, paint disc at fill, lid on the floor paint side up away from the group; label band 0.22–0.8 h with a paint swatch in front; wire bail upright or lowered 100° in two ears; 2–4 runs per open tin from rng(seed+1); 3 draw calls, 12000 triangles (worst of 300 seeds 11536); presets studio, sample, decorator; code verbatim from .claude/proto/paint-pots.ts blob f948623, baseline blob dcba679; registry after easel) | accepted (cycle 482, 1342; f948623, dcba679, registry exact) |

### Depth 56: tavern (estimate 6)

Planned: dart-hit sound (impact, #947), dartboard model (props: sisal board with wire spider, 20 segments, doubles and trebles rings, bull; wall cabinet doors optional; grep `dart`), cask on a cradle model (props: a barrel lying on a wooden stand with a brass tap; tap handle rig; barrel exists upright), bar counter model (furniture: counter with a top, foot rail, front panels; grep `bar`, `counter`), innkeeper sprite (characters on the baker pattern: apron, towel over the shoulder, a tankard or a cloth to polish it), beer icon (objects: a tankard with a foam head; cup icon exists, grep `beer`, `mug`). The tavern collection in src/gallery/collections.ts already lists table, chair, bench, barrel, tankard, candlestick, fireplace. Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #947 | sound: dart-hit (impact, one-shot ≤ 1.2 s; flight hiss 0.02–0.25 s band-passed rising 1800→4000 Hz; hit: sine body (160 + 260·board) Hz with a 2.7× overtone by board, decay 8–38 ms, point tick band-passed 3000 + 2500·force Hz, low-passed fibre crunch; quiver 0.03–0.5 s of band-passed noise pulsed sin⁴ at 18→32 Hz, about 12–15 dB below the hit; force, board, wobble, flight 0–1; presets bullseye, soft, plank, knife; defaults 0.467 s, rms −24.8 dBFS; code verbatim from .claude/proto/dart-hit.ts blob 5e86ef1, baseline blob 3521e8c; after bookClose) | accepted (cycle 470) |
| #948 | model: dartboard (props, 4 draw calls: black, light, red, green paint; the wire spider, wire numbers and dart barrels share the light paint, the stand the black; regulation radii scaled by size 0.3–0.46 m, thickness 0.015–0.05 m; 20 segments as RingGeometry sectors, wire rings as tori and radial boxes; upright stroke-font wire numbers on the outer ring (optional); catch ring 0–0.15 m; mount wall (on its rim, z-centred) or stand (post at z = 0 on a cross foot, bull 1.2–1.9 m); 0–3 darts from rng(seed + 1), tails tilted up 6–16°; presets pub, tournament, home-stand, toy; 7924 triangles at the defaults, heaviest 8532 of 10000; no bake (paint); code verbatim from .claude/proto/dartboard.ts blob 70b36e6, baseline blob 65794a9; after boots) | accepted (cycle 471) |
| #956 | model: cask (props, id cask; lying along z, front head with the tap at +z; staves via stave() laid down, heads upright boards grain y, iron hoops; two saddles extruded with a hollow fitting the cask at z = ±L/4; lift > 0.16 m adds four legs, two side rails and a cross rail; tap brass/wood/none, rig `tap` rotate about y 0–90° (key across x closed, along z open); one wood material grain "part", iron, brass + brass key = 4 draw calls (wood tap 3); static box collider; presets ale-cask, wine-cask, bar-keg; 6536 triangles at the defaults, heaviest 12240 of 15000; bake and glb ok; code verbatim from .claude/proto/cask.ts blob de9f93a, baseline blob ef76454; after dartboard, depends on #948) | accepted (cycle 472) |
| #957 | model: bar-counter (furniture, 4 draw calls: body wood, top wood + pump handles, black paint plinth/black rail, brass; length 1–4 m, height 0.9–1.2 m, depth 0.45–0.8 m, overhang 0.03–0.3 m; front panels/boards/plain; rail brass/black/none 0.2 m up on brackets at the bay edges with end balls; 0–4 beer pumps on the back edge, handles leaning 12° to the barkeeper; open back with dividers and two shelves per ~0.55 m bay; static box collider; presets pub, saloon, cafe; 3960 triangles at the defaults, heaviest 5660 of 8000; bake and glb ok; code verbatim from .claude/proto/bar-counter.ts blob 2e5b89a, baseline blob 2b2d6a1; registry after cardCatalogue) | accepted (cycle 473) |
| #958 | icon: beer (objects; glass as an area with rounded bottom corners, taper 0–0.25, height 9–16, width 7–12; solid foam head as a dot with round bumps (a plain bar when too low), gap along the rim line only; D handle loop/none; ribs 0/2/3 as details, fewer when they do not fit; presets mug, pint, stein, flat; 0 of 9576 in six probe slices without badge; code verbatim from .claude/proto/beer.ts blob 67af258, baseline blob 395dd28; registry after cup) | accepted (cycle 474) |
| #959 | sprite: innkeeper (characters 24×32 on the baker pattern; build slim/stout, hair short/bald (fringe above the ears)/tied (tail down the back), beard moustache/full/none, rolled sleeves (shirt to the elbow, bare forearms), waist apron with a dark band (bow from behind), white tea towel over the left shoulder with two stripes in schuerze.dark; carry tankard (pewter, foam in TUCH; work raises it 0, 1, 2, 1) / polish (empty tankard and cloth; work rubs the rim) / none (work wipes the counter); presets landlord, barkeep, tavern-maid; ≤ 39 colours over 1000 random sets (tankard band = AUGE, stripes in the apron ramp); code verbatim from .claude/proto/innkeeper.ts blob ea69890, baseline blob 414b964; after librarian) | accepted (cycle 476, 1327; ea69890, 414b964, registry exact) |

### Depth 55: library (estimate 7)

Planned: lectern model (furniture, #940), card-catalogue model (furniture, #941), librarian sprite (characters on the teacher/postman pattern: cardigan, glasses on a chain, a stack of books or a stamp), bookmark icon (objects or actions; common in apps for "save"; ribbon with a notched tail, optional fill), book-close sound (impact: a heavy book shut, a dull thump with a puff of air and a paper flutter), quill item sprite (items; grep `quill`, `ink` across kinds: ink-roller exists). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #940 | model: lectern (furniture ≤ 3 draw calls; sloping top 0.4–0.75 m wide, 0.3–0.5 m along the slope at 10–40°, front edge 0.95–1.3 m, book ledge 0–0.05 m, on a desk box with wedge sides; base pedestal (turned column, four curved extruded feet with pads, reach max(0.24, half the larger of width and run + 0.02)) or cabinet (plinth, carcass, raised front panel, moulding); book open (two covers, page blocks arching up and dipping into the gutter) / closed / none; presets library, church, speaker; 3068 triangles at the defaults, heaviest 3068; baked ok 0.03 %, glb ok 0.04 %; code verbatim from .claude/proto/lectern.ts blob 44abe32, baseline blob d09dd59; after washstand) | merged (a0d7b0e) |
| #941 | model: card-catalogue (furniture, 4 draw calls: wood and paper on the cabinet and on the drawer, so turned wooden knobs and paper labels instead of brass; 2–8 columns × 2–12 rows of fronts 0.12–0.22 × 0.08–0.14 m as plain boxes with a raised label plate and an 8-segment knob, face frame, block interior with one cell open, depth 0.3–0.6 m; base legs (four tapered square legs 0.5 m, apron) / plinth 0.08 m / none; rig `drawer` slide in row 2, middle-left column, max 0.8 of the inner depth: tray, dowel, packs of cards ~2.5 cm each led by a guide card with a tab left/middle/right, follower block; fill 0–1; presets library, archive, desk-file; 3904 triangles at the defaults, heaviest 12736 of 16000; baked ok 0.33 %, glb ok 0.39 %; code verbatim from .claude/proto/card-catalogue.ts blob 2646ef6, baseline blob 7896d36; after lectern) | accepted (cycle 464) |
| #942 | sound: book-close (impact, one-shot ≤ 1.4 s; rustle of the pages falling together 0.01–0.41 s by `pages`, bandpass 3800−1200·size Hz, thickening; then the clap: sine body 220−140·size Hz with a 2.4× overtone scaled by `cover`, decay 12–57 ms, a cover slap bandpass 1400+1600·force−500·size Hz and a low-passed puff of air; size, force, cover, pages 0–1; presets hardback, paperback, tome, gentle; defaults 0.49 s, rms −19.9 dBFS; code verbatim from .claude/proto/book-close.ts blob e89d475, baseline blob a360cba; after portcullis) | accepted (cycle 465) |
| #943 | sprite: quill (items 16×16; feather at 35–65° from the bottom left, length 9–13 px shortened in a loop until it fits with the 3-px writing stroke (inkwell: min(length, 10/sin, 8.5/cos)), barrel 2–4, vane 1–3 on the wide side (0.55× on the narrow side) widening over its first third to a point, shaft bending 0.8 px, splits 0–3 from the seed, inked nib; optional glass inkwell with a brass rim at the bottom left; `write` loop 4 frames: nib one px right per frame with an ink line below (inkwell: lift 0, 1, 2, 1); presets goose, inkwell, crow, pheasant; 0 of 1890 combinations leave the frame; ≤ 18 colours over 300 random sets; code verbatim from .claude/proto/quill.ts blob 1c67ffe, baseline blob 46b448c; after honeyJar) | closed (cycle 467): a peer review sent it back against the old task text (1c67ffe puts the wide vane below the shaft); replaced by #945 |
| #944 | icon: bookmark (objects; ribbon width 7–13, length 13–20, V notch 0–6 capped at width/2, cut straight below 0.5, solidTip dots in the tails when tipDepth ≥ 0.6; stack: a second ribbon up and right by max(3.5, pen + CLEAR + 1.5) with a CLEAR gap around the front one; page: a level stroke 3 past each side, single ribbon only; scaled with largest(0.5, 1); presets save, bookmarks, ribbon, tab; 7 probe slices (7056 of 49392) 0 fail, vitest slices width 7 / notch 6 (1008) and stack / 13 / 13 (504) 0; code verbatim from .claude/proto/bookmark.ts blob fad8796, baseline blob e2711cd; after book) | merged (7771066) |
| #945 | sprite: quill, as #943 with the sign of `v` fixed in both lines (wide light-edged vane above and left of the shaft); code verbatim from .claude/proto/quill.ts blob a11a3ad, baseline blob 2e9473c (both rerun this cycle, sheet looked at enlarged); after honeyJar | accepted (cycle 468) |
| #946 | sprite: librarian (characters 24×32 on the teacher pattern; build slim/stout, hair short/bun, glasses worn (dark rim over light lenses, gold chain past the cheeks) / chain (hanging before the chest) / none, carry books (1–3 lying books before the waist, alternating page edges and a lighter offset spine with a gold title) / stamp / none, skirt or trousers, shoes from the skirt ramp's deep shades; work: top book lifts 0, 1, 2, 1 with the elbows, stamp lifts and presses, empty hands reach up to a shelf; presets librarian, desk, archivist; ≤ 38 colours over 300 random sets; code verbatim from .claude/proto/librarian.ts blob bd01192, baseline blob 9bce21f; after teacher) | accepted (1313, cycle 469) |

### Depth 54: apiary (estimate 6)

Planned: bees sound (ambience loop, #934), beekeeper sprite (characters on the miner/fisher pattern: veiled hat, light suit, gloves, smoker or frame), honey-jar item sprite (items; grep `jar`, `honey`), bee-smoker model (props: bellows and tin can with a spout, lid hinge), honey-extractor model (props: drum on legs with a crank and gear; crank rig), honeycomb icon (objects; hexagon cells, optional drip). The beehive model (skep) and the bee sprite already exist. Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #934 | sound: bees (ambience loop 4–12 s; drone of 5 + 35·swarm saw voices at (210 + 80·mood)·(0.88–1.12) Hz, pitch wander ±(1.5 + 4.5·mood) % and level swell from smooth(), updated every 32 samples, scaled by 1/√count; fly-bys passes·(1 − distance)·2 per s, Lorentzian swell over 0.15–0.4 s with a 3–6 % Doppler drop; drone low-pass (1800 + 2200·mood)·(0.35 + 0.65·near), fly-bys 3200 + 1800·mood, high-pass 120 Hz, distance low-pass 9000 − 7800·distance; presets hive, meadow, angry, distant; 8 s, rms −19.6 dBFS, loudest 211–234 Hz at the defaults, ≈ 290 Hz at mood 1; code verbatim from .claude/proto/bees.ts blob 5b10a44, baseline blob ac90921; after stream) | merged (78991db) |
| #935 | model: bee-smoker (props ≤ 4 draw calls; can 0.14–0.28 m, radius 0.04–0.065 m, rolled rim; optional heat-shield cage of bars every 2 cm between rings at 0.02 m and 0.7·h, 12 mm off the wall; bellows at the back: front board strapped to the can, back board hinged at its foot open 8–30°, six leather folds as wedges, every other one drawn in; lid rig 0–100° about the back of the rim, cone (0.75·r) or dome (0.45·r), nozzle leaning 20–70° forward, thumb tab; presets standard, large, old-tin; 4324 triangles at the defaults, heaviest 4644; baked ok 0.04 %, glb ok 0.04 %; code verbatim from .claude/proto/bee-smoker.ts blob 057d2a2, baseline blob eccac32; after beehive) | merged (611340c) |
| #936 | sprite: honey-jar (items 16×16; straight, round or hex jar, height 6–10, half width 3–5, fill 0.3–1, top screw lid / striped cloth cover with string / open with a dipper, optional label with a bee (height ≥ 7) and a comb of 2×2 cells; `drip` loop 4 frames, the drop 1, 2, 4, 6 rows down the left edge with a bulge; presets wildflower, market, comb-honey, breakfast; ≤ 22 colours over 300 random sets; code verbatim from .claude/proto/honey-jar.ts blob c1cf4dc, baseline blob e321239; after fishingRod) | merged (e52339c) |
| #937 | model: honey-extractor (props ≤ 4 draw calls; open drum 0.4–0.7 m across, 0.5–0.9 m tall, rounded heel, thin inner wall, rolled rim and two beads, on three splayed tube legs 0.15–0.5 m with round feet (back and ±60° front); optional honey gate low at the front: spout, valve body with an outlet, lever; crossbar with gear housing; rig `reel` 0–360° about y: shaft, crank arm min(0.2, R) with an upright handle, 2–12 frames (top and bottom bars, stiles, comb panel as boxes) in the top of the drum, fh = min(0.24, H − 0.2), tangential as chords at max(rc·cos(π/n), 0.09) against five-wire screens or radial as spokes from r0 = max(0.04, 0.034·n/2π), arms and rings top and bottom; presets tangential, small, radial; 5468 triangles at the defaults, heaviest 6780; baked ok 0.02 %, glb ok 0.02 %; code verbatim from .claude/proto/honey-extractor.ts blob 5260639, baseline blob bcaa601; after milkChurn, clear of the queued bee-smoker diff) | merged (768236f) |
| #938 | icon: honeycomb (objects; 3, 4 or 7 hexagon cells as areas with clear joints 1.25–3 (narrowed where the comb would not fit), flat or pointy, honey none/some/all as a filled detail up to the inside of the stroke (cut out in the filled style), optional drop as a dot running out of the lowest-reaching free cell bottom, rk max(1.1, 0.5·r) shrinking to 0.7 at heavy strokes; cells never below 0.9 paper inside (rMin); presets comb, dripping, tiles; 63504 combinations swept badge-off in 36 probe slices, 0 fail; code verbatim from .claude/proto/honeycomb.ts blob 45f50db, baseline blob c4399c7; after music) | merged (c319f97) |
| #939 | sprite: beekeeper (characters 24×32 on the fisher pattern; build slim/stout; head hat (wide brim, net veil rows 8–15 every second row dark, eyes on a skin row) / hood (suit cloth, net window rows 7–12) / none (hair); gear smoker (tin can 3×5, spout, bellows clamped inside the ring) or comb frame (wood, 7 wide, held before the chest); optional three bees from 6 spots; work puffs smoke (puff, cloud, drifting cloud) or lifts the comb to the eyes; gloves colour also gives the boots (no boots param); presets beekeeper, hooded, old-hand; ≤ 35 colours over 300 random sets; code verbatim from .claude/proto/beekeeper.ts blob 1522106, baseline blob dc4abe6; after fisher) | merged (da08370) |

### Depth 53: fishing harbour (estimate 6)

Planned: rowing sound (movement, #928), lobster-pot model (props: a wooden slat or net trap with entrance funnels; grep `lobster`), fisher sprite (characters on the miner pattern: oilskin coat and sou'wester, rod or net), fishing-rod item sprite (items; grep `rod` across kinds), fishhook icon (objects; common in fishing and outdoor apps; grep `hook`), fishing net or net rack model (props). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #928 | sound: rowing (movement ≤ 1.5 s; catch plop (band-pass 900·tief, low thump by blade) at 0.04 s, drive 0.35 + 0.35·power s of band-passed noise falling 750→400 Hz·tief with a smooth wobble, bubble chirps from rng(seed + 1), release splash at 2400 Hz and spray grains, oarlock knocks at catch and release plus stick-slip creak clicks (55–125 per s) band-passed at 1300 Hz from rng(seed + 2), up to 16 quiet rising drips from rng(seed + 3) until 1.3 s; presets rowboat, canoe, racing, old-barge; 1.45 s, rms −19.3 dBFS; code verbatim from .claude/proto/rowing.ts blob a153287, baseline blob 9a64051; after splash) | accepted (1290, cycle 452) |
| #929 | sprite: fishing-rod (items 16 × 16; diagonal rod with tip at (12, 1), length 7–11, two-column grip with dark butt cap, optional 2 × 2 reel at step 3, blank doubled on its lower half; line 1–6 rows clamped to 7 − float rows; round bobber (3 rows), slim quill (4) or none; one row of line and a 3-row steel hook; idle and bite (dip 0, 1, 2, 1, tip bends); presets float-rod, bamboo-pole, spinning-rod, kids-rod; 19–34 colours, max 34 over 300 random sets; code verbatim from .claude/proto/fishing-rod.ts blob d41ab29, baseline blob 77fd6e6; after shavingBrush) | accepted (1291, cycle 453) |
| #930 | model: lobster-pot (props ≤ 4 draw calls; wooden lath trap 0.6–1 × 0.4–0.6 × 0.3–0.5 m, half-round or square bows on three sills with five floor laths, 5–11 laths, net funnels of diamond twine to rope mouth rings at both ends, optional two bricks, door of the middle top laths over +x hinged along its −z edge (rig door, rotate −x, 0–110°); presets half-round, square-trap, small-pot; 3744 triangles at the defaults, heaviest 3792; baked ok, glb ok; code verbatim from .claude/proto/lobster-pot.ts blob e9d0f36, baseline blob 9a759ad; after hoseReel) | accepted (1292, cycle 454) |
| #931 | icon: fishhook (objects; ring eye as area (r = max(1.6, (2.5 + stroke)/2)), shank 6–12 and bend of 13 points as one stroke, gape 5.5–9, point ending in a solid dot arrowhead with an inner barb (barb on) or a plain end, optional line 5 up from the eye; largest() over shank; presets hook, barbless-hook, tied-hook; probe 0 of 7056 without badge, vitest slices 2.25/sharp and 1/round 0 of 588; code verbatim from .claude/proto/fishhook.ts blob 548e437, baseline blob a7a3b7a; after extinguisher) | accepted (1293, cycle 455) |
| #932 | model: net-rack (props ≤ 3 draw calls; round pole 2–5 m at 1.4–2.2 m on 2–4 crossed trestles (legs 20°, crossing with a bolt, pole in the fork) or posts (cross foot, two struts, two pegs); one diamond-mesh net per bay over the pole (rows at 0°, 45°, 90°) and down both sides 0.4–1.6 m (clamped to 0.15 m above the floor), wavy lower edge and billow from rng(seed), head line, edge and end lines, optional cork floats every 0.3 m on the front; presets harbour, long-rack, post-rack; 6864 triangles at the defaults, heaviest 14456; baked ok 0.21 %, glb ok 0.24 %; code verbatim from .claude/proto/net-rack.ts blob b680682, baseline blob da9a0ed; after dryingRack) | accepted 1296 (cycle 457: blob b680682, baseline da9a0ed, registry and budget numbers as measured) |
| #933 | sprite: fisher (characters 24 × 32 on the miner/firefighter pattern; oilskin coat to the knee with seam and three clasps, tall rubber boots with a light cuff; hat souwester (brim long over the neck at the back), knitted cap (ribbed edge) or none; gear rod (held up in front, red and white float on 4 rows of line) or landing net (5-wide hoop, mesh bag of net tone with dark knots, over the shoulder); idle, walk, work (rod wound back behind the head, upright, thrown, line down to the float before the feet; net held out, dipped, in the water, lifted with a fish); presets fisher, trawlerman, angler; 27–35 colours, max 36 over 300 random sets; code verbatim from .claude/proto/fisher.ts blob b80dfef, baseline blob 7913518; after firefighter) | merged (0f9710b) |

### Depth 52: fire station (estimate 6)

Planned: siren sound (effects, #922), hydrant model (props: cast-iron pillar hydrant with caps and outlets; grep `hydrant`), firefighter sprite (characters on the barber pattern: helmet, coat with reflective bands, hose or axe), extinguisher icon (objects; common in safety and building apps; grep `extinguisher`), fire-axe item sprite (items; grep `axe` across kinds), hose-reel model (props: drum on a stand with a coiled hose and nozzle; reel rig). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #922 | sound: siren (effects ≤ 2.5 s; wail (cosine, cycle 2.4→1.2 s), yelp (0.32→0.14 s) or hi-lo (two notes, 1.4→0.7 s per pair, 15 Hz glide) by speed; pitch 300–1000 Hz up range 3–14 semitones; electronic square + triangle through a low-pass at 6× f, or motor: saw with a half-rate flutter, band-passed air at 1.5× f, spin-up over 0.05 + 0.5·motor s and sag at the end; distance low-pass 9000·(1 − 0.82 d) and an echo 0.18 + 0.1 d s; far sirens shortened so the echo fits; presets fire-engine, police, ambulance, air-raid; 2.46 s, rms −4.8 dBFS; code verbatim from .claude/proto/siren.ts blob a95b82b, baseline blob eb476bf; after foghorn) | accepted (1284, cycle 446); listen to its presets before merging |
| #923 | model: hydrant (props, 2 draw calls (barrel iron with rust, caps iron at 0.6 of the rust), budget 3000; bolted flange (8 bolts), turned barrel with a collar under the bonnet, dome or flat bonnet with a five-sided operating nut, two side outlets (±x) and an optional wider front pumper (+z, 0.015 lower), each a neck with thread collar, cap and five-sided nut, built along +y and turned out; height 0.5–1.1, radius 0.08–0.15, reach 0.04–0.12, rust 0–1; static, cylinder collider of the flange radius; presets street, yellow, old; 2104 triangles, old 1660; baked 0.12 %, glb 0.15 %; code verbatim from .claude/proto/hydrant.ts blob 4f1eafe, baseline blob 72735cb; after lampPost) | accepted (1285, cycle 447) |
| #924 | model: hose-reel (props, 4 draw calls (paint, plastic hose, dark metal, brass), budget 20000; two painted spoked wheels (10 spokes, dark tyre, hub) at ±(track/2 + 0.02), hose roll on the axle (drum rc = max(0.08, 0.25 R), outer radius grows with fill to 0.8 R, one rounded ridge per turn of hose), arms from the axle ends up to a crossbar with a black grip at max(0.85, R + 0.3), a brace along the arms just clear of the roll and never past the grip, a stand with a foot bar at 0.6 of the handle, the free hose end hanging down the front to a brass coupling; wheel 0.3–0.7, track 0.4–0.9, fill 0.2–1, hose 0.04–0.08, handle 0.6–1.4; dynamic, hull; presets brigade, old, yard; 7920 triangles, heaviest 10944, old 8784; no pattern, so no bake; code verbatim from .claude/proto/hose-reel.ts blob 1c2f152, baseline blob fb39dc3; after milkChurn, clear of the queued metronome and hydrant diffs) | accepted (1286, cycle 448) |
| #925 | sprite: fire-axe (items, 16 × 16, idle 1 + shine 4 frames; upright two-tone handle (6–9 rows, shortened so the head fits), optional dark rubber grip on its lower third, painted 4 × 3 eye, blade reaching 2–4 px left with an edge of 4–8 px (beard gets the odd row) and a steel outer column, pick of 2–4 px tapering to a steel point or a flat poll; glint runs down the edge; presets fire-axe, rescue-axe, wood-axe, hatchet; 16–20 colours; code verbatim from .claude/proto/fire-axe.ts blob 896ddc9, baseline blob 38c3901; after sword) | accepted (1289, cycle 451) |
| #926 | icon: extinguisher (objects; cylinder with round shoulders (quarter ellipse) up to a neck long enough that the hose clears them, solid valve head, lever from just inside the head's top right corner rising at 0.3 slope, optional hose from the top of the head's left side straight down at w/2 + pen + CLEAR + 0.8 to a solid nozzle, optional filled label CLEAR + 0.4 inside; height 14–20, width 7–11, lever 2–5, mark none/label; presets extinguisher, car-extinguisher, powder-extinguisher; probe slices of 588 at stroke 1/1.5/2.25 with hose on and off all 0, vitest slices 0 of 588; code verbatim from .claude/proto/extinguisher.ts blob 9087558, baseline blob f1a412f; after telescopeIcon) | accepted (1287, cycle 449) |
| #927 | sprite: firefighter (characters 24 × 32 on the miner pattern; turnout coat to the thigh with dark front seam and clasps, trousers in the coat colour, boots coat.deep; optional yellow bands on chest, hem, sleeves and trouser legs; modern helmet (dome, brim, small dark badge with a brass mark) or traditional (comb, tall badge, long neck flap); tool hose (brass nozzle in hand, pale hose trailing to the ground) or axe (red blade, steel pick, carried over the shoulder); work: water jet rising from the raised nozzle with running drops clipped to the free ring, or the miner's swing with the struck frame at length 6; presets firefighter, fire-chief, old-fireman; max 36 colours over 300 random sets; code verbatim from .claude/proto/firefighter.ts blob cde8a7b, baseline blob 2b2ba3e; after knight) | accepted (1288, cycle 450) |

### Depth 51: music room (estimate 6)

Planned: music icon (objects, #916), piano model (furniture: upright piano with keys and lid), gramophone model (props: horn, turntable, crank), drum sound (impact: a hand drum or snare hit; no rhythms of known songs), lute sprite (items), one more by what the swarm needs. Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #916 | icon: music (objects; note quarter / eighth (flag leaving the stem across it) / beamed / sixteenths (second beam pen + CLEAR + 0.4 below); height 14–20 via largest(10, height); oval head rx = max(head·h/2, pen + 1.2), ry = max(0.66·rx, hw + 1.1), tilted 0–30°; stem from the head's rightmost point; rise 0–4 capped so the right head stays clear of the lowest beam; presets music, note, quarter, fast; probe slices at stroke 2.25 all 0; vitest slices sixteenths/4/30/0.3, beamed/4/0/0.45, eighth/0/20/0.3, quarter/0/30/0.45 each 0 of 252; code verbatim from .claude/proto/music.ts blob 24a4182, baseline blob fa7dac9; after sprout, clear of the queued shower diff) | accepted (1278, cycle 440) |
| #917 | sound: drum (impact; 1–4 evenly spaced hits; six membrane modes 1/1.59/2.14/2.3/2.65/2.92 × f0 = (55 + 140·tension)·0.36/size with a strike bend; tau (0.05 + 0.45·size)(1 − 0.75·damping), ring ≤ 1.4 s; snare wires band-passed noise ~9 dB under the head; stick click blended with a palm thud by strike; presets snare, tom, bass-drum, frame-drum, roll; rms −20.5 at the defaults; code verbatim from .claude/proto/drum.ts blob 75d0fbd, baseline blob f2d3fc7; after bathFill) | accepted (1279, cycle 442); listen to its presets before merging |
| #918 | sprite: lute (items 16×16; pear body rows by sin(0.81π·t)^0.55, symmetric about x 7.5, length 6–9, width 6–10; 2 × 2 sound hole at 40 % with a carved ring (decke.dark) at length and width ≥ 8; bridge two rows above the bottom, one when the ring needs room, so a string row always vibrates; neck 2–5 rows capped to fit, frets on every other row; pegbox bent back (3 diagonal steps) or a straight 4 × 3 board with pegs; `strum` loop shifts the string below the hole 0/+1/0/−1; presets lute, oud, mandolin, bard; 14 colours at defaults, max 14 over 300 random sets; code verbatim from .claude/proto/lute.ts blob 5894be2, baseline blob 6a0ca81; after orrery, clear of the queued soap and shaving-brush diffs) | accepted (1280, cycle 443) |
| #919 | model: gramophone (props, 4 draw calls, budget 16000; square case with plinth and lid moulding, turntable with record spinning (`turntable`, y axis), arm post at the back right corner, tone arm to the outer grooves with a round sound box and needle, horn swept along a cubic Bezier from the post top to the mouth (length 0.3–0.7, mouth 0.2–0.6, tilt 0–40°), smooth or eight petals, inner and outer wall, rolled rim; crank on +x turning about the shaft (`crank`, metal handle to keep 4 calls); presets brass, flower, portable; 10504 triangles, flower 14632; baked 0.07 %, glb 0.08 %; code verbatim from .claude/proto/gramophone.ts blob e529dea, baseline blob 402775e; after teakettle) | accepted (1281, cycle 444) |
| #920 | model: piano (furniture, 4 draw calls (wood case, ivory keys + candles, ebony sharps, brass), budget 12000; upright case sized from the keyboard (88 A–C / 73 E–E / 61 C–C, white key 23.5 mm, cheeks 75 mm), plinth, sides, back, lid, lower and upper front panels with raised frames (only when ≥ 0.14 m), keybed, key slip, name board, cheeks, toe blocks with turned or straight columns, fallboard folded up or closed as a choice (a moving one would be a fifth call), 2 or 3 brass pedals, sconces with candles over the cheeks at min(yF + 0.05, H − 0.085); presets parlour, school, saloon, spinet; 9752 triangles, heaviest 10052, spinet 7368; baked 0.28 %, glb 0.30 %; code verbatim from .claude/proto/piano.ts blob c66f83f, baseline blob 539cd61; after washstand) | accepted (1282, cycle 445) |
| #921 | model: metronome (props, 4 draw calls (wood case, metal, paint scale, moving pendulum), budget 2000; truncated pyramid case on a plinth, front leaning a fixed 6° so the rig axis [0, sin 6°, cos 6°] is the same for every size; peak with brass ball or flat top; scale plate with 9 mark pairs; pendulum (rod, hub, sliding weight at 0.3 + 0.55·weight, tip) swinging −30° to 30° about the front normal; winding key on +x; presets classic, modern, tall; 1156 triangles, heaviest 1344; baked 0.07 %, glb 0.07 %; code verbatim from .claude/proto/metronome.ts blob 1dec1de, baseline blob f7946c3; after candlestick, clear of the queued gramophone diff) | accepted (1283, cycle 447; peer review asked for a better summary, the files are byte-identical to the checked prototype) |

### Depth 50: bathroom (estimate 6)

Planned: rubber-duck sprite (items, #910), bathtub model (furniture: clawfoot tub with rolled rim, feet, taps; water level), washstand model (furniture: stand with basin and jug), shower icon (objects; common in hotel and housing apps), bath-fill sound (ambience loop: tap running into a filling tub), soap sprite (items, #915). Grep each id across all kinds before cutting; prototype first.

| Task | What | State |
|---|---|---|
| #910 | sprite: rubber-duck (items 16×16; side view facing right: body 7–10 px, head 5–7 px, beak 1–2 px, upturned tail, darker wing, eye with glint at head ≥ 6, optional cheek, optional water strip (2 rows) with ripple dots moving 2 px per frame; `bob` loop 4 frames sinks 0/1/1/0 px; presets classic, duckling, white, pink; 18 colours at defaults, ≤ 19 at presets and extremes; code verbatim from .claude/proto/rubber-duck.ts blob 44c204f, baseline blob 450ed50; after teddyBear, clear of the queued shaving-brush diff) | accepted (1272), waits for the merge train |
| #911 | model: bathtub (furniture, 4 draw calls, budget 12000; cast-iron tub, superellipse plan (exponent 3), rolled rim bead r 0.026, inner wall sloping 0.36/0.1 m at the ends (single) or 0.26/0.26 (double) and 0.1 m at the sides, rounded floor corners 0.07 m, painted outside 0.022 m further out, enamel inside; claw feet (turned ball and leg, three claw ellipsoids), ball feet or a flared plinth; two pillar taps with cross handles and spouts on the rim (foot end or back side), drain disc, water following the inner wall up to 0.1 m below the rim; presets clawfoot, double-ended, plinth, small; 10456 triangles, double-ended 9096, plinth 8232; code verbatim from .claude/proto/bathtub.ts blob 6b149b2, baseline blob 5f877cc; after sewingTable, clear of the queued rocking-horse diff) | accepted (1273, cycle 432) |
| #912 | model: washstand (furniture, 4 draw calls, budget 9000; four turned legs, rails with a drawer opening (drawer slides out along +z, max 0.75 × box depth), stone top 0.03 m with an optional splashback up to 0.3 m, china basin (radius 0.15–0.22, lathe with a rolled rim) with the jug in it, beside it or none (jug 1.45 × the basin radius: belly, neck, flared lip, torus handle, small pinched spout), turned towel rails on two arms each side, shelf at 0.14 m; presets victorian, cottage, inn; 7684 triangles, cottage 7040, inn 5164 with 3 draw calls; baked and glb 0.13 %; code verbatim from .claude/proto/washstand.ts blob 3916668, baseline blob 5dcc5d5; after barberChair, clear of the queued bathtub diff) | accepted (1274, cycle 434) |
| #913 | sound: bath-fill (ambience loop ≤ 12 s; jet as band-passed noise 3200→800 Hz with depth, low roar below 500 Hz, tub ring 420 Hz Q 4 when empty, lowpass 9000→2000 Hz, spray grains 4500→2500 Hz fading with depth, bubbles as rising chirps lower and denser as the tub fills, optional pipe whine ~900 Hz; presets empty, filling, full, old-house; centroid ≈ 5600 / 3600 / 1500 Hz empty / half / full; 8 s, rms −17.7 dBFS; code verbatim from .claude/proto/bath-fill.ts blob 9e96695, baseline blob 11b28e7; after stream) | accepted (1275, cycle 435); listen to its presets before merging |
| #914 | icon: shower (objects; dome head (half ellipse 0.42 × width) or flat rain plate (pen + 1.6 high), pipe straight up (ceiling) or up and bent left with a round elbow (wall), jets fanned 1.25× or drops in a zigzag, count "3"/"4"/"5" dropping to what fits; size 8–14 via largest(); presets bathroom, rain, off; probe 0 of 9072 (badge off), vitest slices dome/wall/8, dome/ceiling/14, rain/wall/8, rain/ceiling/12 each 0 of 324; code verbatim from .claude/proto/shower.ts blob c0b2bad, baseline blob 0428595; after flask, clear of the queued puzzle diff) | submitted |
| #915 | sprite: soap (items 16×16; bar or oval (end rows inset), length 8–12, depth 2–4 rows of light top, thickness 2–4 rows of front with a dark bottom row, glint, stamped groove at length ≥ 9 and depth ≥ 3, china dish 4 px wider (2 at length 12), 0–5 bubbles from rng(seed + 1) sitting on the top and rising one row per `foam` frame; presets rose, household, guest, lather; 16 colours at defaults, ≤ 17 at presets and extremes; code verbatim from .claude/proto/soap.ts blob 0a89407, baseline blob bd15e13; after rubberDuck, clear of the queued shaving-brush diff) | accepted 1277 (cycle 437) |

### Depth 35: garden (estimate 12)

| Task | What | State |
|---|---|---|
| #774 | sound: dig (effects ≤ 2.4 s; boot step thump + 1150 Hz tick, cut band 1900→800 Hz × (1 − 0.45·wetness), crunch grains, stones from rng(seed + 2), toss landing after 0.4 s from rng(seed + 1); prototyped in .claude/proto/dig.ts: step −9, cut −14 to −17, landing −11 dB; after snip) | accepted (1129) |
| #775 | sprite: gardener (characters 24×32 on the postman pattern; straw hat, bib apron, can; water animation stages [1, 2, 2, 1] with drops in all four views; workwear ramp shared by apron and trousers, boots and eyes from it: 36 colours; prototyped in .claude/proto/gardener.ts; after postman) | accepted (1134, rework of 1130) |
| #776 | sound: watering (effects ≤ 2.4 s; rose patter grains 1100/2600 Hz under a spray bed, open-spout stream 650 Hz, slosh bubbles from rng(seed + 1), three last drops from rng(seed + 2); prototyped in .claude/proto/watering.ts: 1.70 s, RMS −19.9 dB; after pour) | accepted (1131) |
| #777 | model: watering-can (props, 2 draw calls, ≤ 2500 triangles; turned body with heel and shoulder, collar with dark disc, tapered spout from z = r − 0.02 at spoutAngle, strut, rose bell or open lip, back D loop or top bow; prototyped in .claude/proto/watering-can.ts: 1768 triangles; after parcel) | accepted (1132) |
| #778 | sound: rake (effects ≤ 2.2 s; per stroke a knock, a band scrape low-passed per ground, crumbs, tine clicks from rng(seed + 1 + k); prototyped in .claude/proto/rake.ts: 1.03 s, RMS −17.6 dB; after dig, depends on #774) | accepted (1135) |
| #779 | sound: reel-mower (ambience loop ≤ 10 s; blade passes at speed/(2π·0.11)·5·blades per second as a 3800 Hz snick and a 2900 Hz ring, grass band per pass, wheel rumble 180 Hz, push surges from rng(seed + 1), twigs from rng(seed + 2); prototyped in .claude/proto/reel-mower.ts: 6 s, RMS −22.7 dB; after stream) | accepted (1133) |
| #781 | model: raised-bed (props, 3 draw calls, ≤ 16000 triangles; ceil(H/0.15 − 0.05) level-grain boards, four posts inside the corners, stone soil 4 cm below the rim, rows of 5-leaf rosettes on both faces; prototyped in .claude/proto/raised-bed.ts: 6780 triangles, densest 14300; after wateringCan, depends on #777; #780 closed for a wrong board count) | accepted (1136) |
| #782 | model: plant-pot (props, 4 draw calls, ≤ 12000 triangles; turned terracotta pot with rim band and saucer, soil disc, 4–7 stems with opposite leaf pairs at quarter-turning nodes, plant clamped to 3·(h + R), flowers as three 5-petal florets per stem tip from rng(seed + 1); prototyped in .claude/proto/plant-pot.ts: 1632 triangles, geranium 5134; after lantern) | accepted (1137) |
| #783 | sound: hedge-shears (effects ≤ 2.4 s; per cut a 2.6 kHz scrape and 4.5 kHz leaf rustle, twig cracks from rng(seed + 1 + k), clack 1.9 kHz with two ring partials and a 170 Hz bumper knock; prototyped in .claude/proto/hedge-shears.ts: 1.29 s, RMS −23.0 dB; after horn) | accepted (1138) |
| #784 | icon: leaf (objects; recut of #716: code given verbatim from .claude/proto/leaf.ts, bend 0–0.15, solid tip and base cut where the blade is pen·1.15 + 1.25 wide, midrib clearance pen/2 + inkRadius + 1.1 from outline and cut edges, dropped below 0.3 of the length; six sweep slices of 504 each, all 0; after tag) | accepted (1140) |
| #785 | icon: sprout (objects; code given verbatim from .claude/proto/sprout.ts: two pointed seed leaves at ±spread from the stem tip with solid tips and bases, a leaf narrower than pen·1.15 + 2.45 solid, solid soil mound as dot; eight sweep slices of 432 claimed 0, but 1.4/50 failed 9 of 432) | closed (cycle 348): 1145 sent back, recut as #791 |

### Depth 36: school (estimate 7)

| Task | What | State |
|---|---|---|
| #786 | model: chalkboard (props, 3 draw calls, ≤ 12000 triangles; easel with two front legs tipped back by lean through kipp(), rail, prop leg at 22°, framed slate or green panel on a ledge with lip and pegs, two chalk sticks from rng(seed + 2), eraser, wavy chalk writing lines from rng(seed + 1); board clamped above a 0.4 m ledge, ledge sinks until the board fits; code given verbatim from .claude/proto/chalkboard.ts: 5196 triangles, heaviest 9408, baked 0.09 %, glb 0.11 %; after plantPot) | accepted (cycle 344) |

| #787 | sound: pencil-sharpener (hand twists or crank rattle, pull-out rub and tap; code verbatim from .claude/proto; after hedgeShears) | accepted (cycle 345) |
| #788 | sound: school-bell (electric steel dome or brass hand bell, resonators kept ringing by strikes; after heartbeat) | accepted (cycle 346) |
| #789 | sprite: teacher (postman pattern, glasses, pointer, book, bun or short hair; idle, walk, point; 40 colours; after postman) | accepted (cycle 347) |
| #790 | icon: book (closed with spine and page block or open with two pages, lines, ribbon; code verbatim from .claude/proto/book.ts; 0 of 14112 swept, four slices of 1176 in the brief; after calendar) | accepted (cycle 349) |
| #791 | icon: sprout, recut of #785 (stem starts at [0, -pen.width / 2]; four corner slices 0 of 432; sheet unchanged; after postage; milestone Depth 35) | accepted (cycle 350) |
| #792 | model: globe (23.5° tilt, half or full brass meridian with pole knobs, turned stand; earth outlines or seeded invented world, 30 % land by area; rig globe; 13006 triangles, 4 calls; code verbatim from .claude/proto/globe.ts; after chalkboard) | accepted (1148) |

Fully cut.

### Depth 37: kitchen (estimate 6)

| Task | What | State |
|---|---|---|
| #793 | sound: kettle (effects ≤ 2.5 s; bubbling and steam, a one- or two-tone whistle a major third apart that slides up a fifth, swells, flutters and stops 0.25 s before the end; code verbatim from .claude/proto/kettle.ts: 2.2 s, rms −13.8 dBFS; after schoolBell) | accepted (1149) |
| #794 | icon: cutlery (fork-knife, fork-spoon or knife-spoon side by side; 3 or 4 stroke tines spaced pen + 1.1 into a U, knife with a straight back into the handle, round tip and tapered foot, oval spoon bowl; code verbatim from .claude/proto/cutlery.ts; 0 of 6048 swept, three slices of 288 in the brief; after bread) | accepted (1150) |
| #795 | model: teakettle (props, 2 draw calls; dome/drum/round body, straight spout or swan neck, whistle cap with tab, side-to-side bow or back handle; code verbatim from .claude/proto/teakettle.ts: 3072 triangles at the defaults, 3680 heaviest; after cauldron) | accepted (1151) |
| #796 | model: stove (furniture, 4 draw calls; enamel body, cast hob with 1–4 raised cooking rings clear of the pipe collar, fire and ash doors, drop-down oven door (rig ovenDoor 0–90°, rail above its swing), legs or plinth, stovepipe 0–1.5 m; code verbatim from .claude/proto/stove.ts: 9128 triangles at the defaults, 11072 heaviest; after desk) | accepted (1152) |
| #797 | sprite: cookware (items, 16 × 16; pan, saucepan or stockpot, stew, fried egg or lid; idle plus a 4-frame simmer with steam wisps, a bubble, spitting fat or a lifting lid; code verbatim from .claude/proto/cookware.ts; after candle) | accepted (1154) |

All 6 of Depth 37 are cut.

### Depth 38: railway station (estimate 6)

| Task | What | State |
|---|---|---|
| #798 | sound: steam-train (ambience loop ≤ 10 s; 4 exhaust beats per wheel turn at speed/(π·wheel), 650 Hz puff + 2400 Hz hiss, length min(0.5/rate, 0.12)·(0.4 + 0.6·effort); bogie ta-tak every 18/v s, 2.5/v apart, or welded singing 1150 Hz; rumble 110 Hz; code verbatim from .claude/proto/steam-train.ts: 8 s, rms −19.5 dBFS; after reelMower) | own, waits for peer review |
| #799 | model: suitcase (props, 3 draw calls; upright case of two shells with a seam rim, handle between brass rings, two latches, 0–2 straps swept round front, top and back with buckles, optional corner caps, four studs; code verbatim from .claude/proto/suitcase.ts: 7804 triangles at the defaults and heaviest; after parcel) | merged |
| #800 | sound: steam-whistle (effects ≤ 2.5 s; 1–3 bells as a chord 1/1.19 or 1/1.26/1.5, 1–3 blasts sharing 0.8–2.25 s with 0.12 s gaps, 3.2 kHz hiss before and after, note rises 2.5 semitones in 0.14 s and sags 0.8 at the end; code verbatim from .claude/proto/steam-whistle.ts: 1.83 s, rms −10.6 dBFS; after schoolBell) | merged |
| #801 | icon: ticket (objects; length 14–21.5, height 0.5–0.7 of the length, notches at the ends, at the tear-off line or in the corners, 0–3 dashes, lines or none; code verbatim from .claude/proto/ticket.ts, swept in parts with 0 failures; after postage) | merged |
| #802 | sprite: conductor (characters, postman pattern; long coat with two button rows, cap, moustache, watch chain; signal animation with whistle, 5 × 5 paddle or flag; 29–36 colours; code verbatim from .claude/proto/conductor.ts; after teacher) | merged |
| #803 | model: rail-track (architecture, 3 draw calls; flat-bottom rails swept as grid strips on tie plates, wood or concrete sleepers half a bay from the ends, ballast 1:1.5, gauge 0.6–1.676 m, curve 0–45° with radius ≥ 3 sleeper lengths; code verbatim from .claude/proto/rail-track.ts: 1302 triangles, heaviest 9778; after pier) | accepted |

### Depth 39: station details (estimate 6)

| Task | What | State |
|---|---|---|
| #804 | model: buffer-stop (architecture, 4 draw calls; short straight track at the rail track sizes, red headstock facing −x at 0.4–1.1 m above the rail top, two, centre or no turned buffers, rail frame or crosswise sleeper stack; code verbatim from .claude/proto/buffer-stop.ts: 3216 triangles, heaviest 12372; after forge) | accepted (1162) |
| #805 | model: railway-signal (architecture, 4–6 draw calls; lattice, timber or tube post 3–8 m, red home arm rising 45° (rig arm) with spectacle and lamp, optional yellow fishtail distant arm (rig distant), ladder; code verbatim from .claude/proto/railway-signal.ts: 2188 triangles, heaviest 3480; after railTrack) | accepted (1163) |
| #806 | icon: train (objects; front view, rounded body, solid windscreen one or split, two headlights, slanted rails; params width, roof, windows, track; code verbatim from .claude/proto/train.ts, sweep 0 of 7056; after ticket) | accepted (1164) |
| #807 | sprite: traveller (characters; long coat, bowler/cloche/none, suitcase/carpet bag/none, scarf; idle, walk, wave; code verbatim from .claude/proto/traveller.ts, colours 35/36 of 40; after conductor) | accepted (1165) |
| #808 | sound: guard-whistle (effects; pea whistle, sine with weak octave, trill flutter, breath, one to three blasts; presets guard, referee, police; code verbatim from .claude/proto/guard-whistle.ts, 1.18 s; after steamWhistle) | accepted (1166) |
| #809 | model: station-platform (architecture, 4–5 draw calls; brick/ashlar/concrete face wall, overhanging coping, warning line, slabs/asphalt/boards; code verbatim from .claude/proto/station-platform.ts: 5376 triangles, heaviest 24504; after railwaySignal) | accepted (1167) |

All six tasks accepted; the milestone closes when the merge train has pushed #809.

### Depth 40: dairy farm (estimate 6)

Planned: milk churn, cheese (wheel or wedge, replaces the milking stool: the chair already has a milking-stool preset), cow sprite, moo sound, milk icon, butter-churn sound. Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #810 | model: milk-churn (props, 1–2 draw calls; turned body with heel, quarter-curve shoulder, neck with rolled rim, cap lid with knob, loops or ears, foot and middle hoops, optional paint band; code verbatim from .claude/proto/milk-churn.ts: 3568 triangles, heaviest 3888; after teakettle) | accepted (cycle 368) |
| #811 | sound: moo (voice; calf/cow/bull, length, pitch, urgency, mouth, distance; code verbatim from .claude/proto/moo.ts: 1.65 s, rms −10.2 dBFS, loudest 117→164→117 Hz; after whinny) | accepted (cycle 369) |
| #812 | model: cheese (props, 1–3 draw calls; lathe wheel with superellipse side, portion 30–360°, cut faces with paste, rind edge and optional eyes; code verbatim from .claude/proto/cheese.ts: 1800 triangles, heaviest 2272; after jar) | accepted (cycle 370) |
| #813 | sound: butter-churn (effects; strokes, tempo, thickness, vessel crock/barrel/jar, knock; code verbatim from .claude/proto/butter-churn.ts: 2 s, rms −21.9 dBFS, knock 609 Hz at 1740 ms; after kneading) | accepted (cycle 371) |
| #814 | sprite: cow (creatures, 24 × 24 like the horse; calf/cow/bull, plain/spotted/belted, horns, bell; idle, walk, graze; code verbatim from .claude/proto/cow.ts: 18–25 colours of 40; after horse) | accepted (cycle 372) |
| #815 | icon: milk (objects; bottle with cap, neck and shoulders, or gable-top carton with seal tab; height 14–20, width 7–11, mark none/level/label; code verbatim from .claude/proto/milk.ts, swept 0 of 10584 without badge; four slices of 252; after train) | accepted (1176) |

All six accepted.

### Depth 41: lighthouse (estimate 6)

Planned: lighthouse model (architecture; tower, gallery, lantern room), foghorn sound, gull call (voice), gull sprite (creatures), lighthouse keeper sprite (characters, postman pattern), lighthouse icon (id `lighthouse-icon`, the model takes `lighthouse`). Grep each id across all kinds before cutting.

| Task | What | State |
|---|---|---|
| #822 | sound: foghorn (effects ≤ 2.5 s; puff, saw+square note through a lowpass, scoop 1.5 semitones, grunt falls 6 semitones with AM at f/3 over 0.45·grunt s, echo 0.22–0.30 s, distance lowpass; code verbatim from .claude/proto/foghorn.ts: 2 s, rms −7.4 dBFS, extreme 2.49 s; after horn) | accepted (1179) |
| #835 | sound: gull (voice ≤ 3.8 s; 1–6 "kyow" calls from voice(): ee→ah→oo, falls 8 semitones, later calls shrink to 40 % and drop 1.5 semitones with laugh; code verbatim from .claude/proto/gull.ts: 1.573 s, rms −12 dBFS, longest extreme 3.44 s; after crow) | accepted (cycle 375) |
| #836 | model: lighthouse (architecture, 4–5 draw calls; stone plinth, tapering round or octagonal paint tower, 0–4 bands as shells, door and staggered windows, corbelled gallery with railing, lantern room with astragals and no glass, dome, turning glow lens rig `lens`; code verbatim from .claude/proto/lighthouse.ts: 3408 triangles, heaviest 3596; after pier) | accepted (1189, cycle 377) |
| #837 | sprite: seagull (creatures, 16 × 16, left/right; idle with head dip, walk, fly up/level/down, glide; large or small, wingtips, bill spot, speckles; presets herring, black-backed, kittiwake, young; code verbatim from .claude/proto/seagull.ts: 26 colours at the defaults; after duck) | accepted (1190, cycle 378) |
| #838 | sprite: keeper (characters, 24 × 32, four directions; idle, walk, lookout raising the lantern or the spyglass to the eye; build, headwear cap/beanie/souwester, beard, carries, lit; presets keeper, lookout, storm; code verbatim from .claude/proto/keeper.ts: 35 / 33 / 38 colours; after conductor) | accepted (1191, cycle 378) |
| #839 | icon: lighthouse-icon (objects; tapering tower, 0–2 bands right across it (cut out short of the sides when filled; fewer on a short tower with a strong stroke), solid gallery, lantern with window, solid dome, a solid beam each side; height 14–20, width 7–11; code verbatim from .claude/proto/lighthouse-icon.ts, swept 0 of 10584 without badge; four slices: stroke 2.25 and 1 (1764), height 14 and width 11 (1512); after hourglassIcon) | open |

## Next (lead, level D, not cut yet)

- Contact check (message 190, visionary agrees; cycle 521). Step 1 done (#1013, 6373842): src/assets/contacts.ts,
  tests/scene/out/<id>.contacts.txt per model, quoted in the pipeline report; a report, not a check. At 6373842 it lists
  loose parts for 24 of 149 models: anchor, archery-target, bee-smoker, beehive (#1016 merged), bow-rack (#1015 accepted), bridge, buffer-stop (#1026: stack layers on each other),
  cannon (#1017 merged), cart (#1025: middle board on cross bearers), door, log-pile (logs 6 mm off the floor: box tolerance), mine-cart (#1028: steel floor and coal heap reach the walls), mine-entrance (#1027 merged), punching-bag (#1029: last link through the swivel ring),
  office-chair (#1020 merged), printing-press (#1023 accepted), railway-signal (#1021: blades 2 cm off the hub), scarecrow, server-rack (#1019: server bodies 5 cm short), sewing-table (#1018 merged), spinning-wheel (#1014 merged), stove (#1024: fronts 3 mm proud),
  table (#1022: drawer without aprons on trestle/pedestal), tank (#1030: hinge blocks, suspension arms, roof box), window (sashes with clearance: legitimate). anchor and scarecrow are "not measured" (the build
  moves groups after adding parts). Step 2: render each flagged model, then one fix task per real fault (prototype the
  fix, code verbatim, acceptance "0 of N cases"). Step 3 (D): part names (t.name) and an asset field for allowed
  clearances, then "no loose parts unless declared" becomes a failing check. Step 4: triangle distances for overlaps.
  Probe at 024b661 (cycle 528): only buffer-stop (#1026), mine-cart, punching-bag, tank and the two false alarms remain, so step 2 ends with #1028–#1030.

- Log pile and campfire logs: the per-part pith (`grained(g, "x", [x, y, z])`, attribute `pith`) and bark with grain
  "part" are done (2df350c, cycle 172); log pile (#570) and campfire (#571) both accepted (cycles 173–174). Bark scale on thin lying
  logs: keep it near 1.5 (0.21 / diameter), finer furrows push the bake above 1 %.

- Contract check for movable parts: the hinge lies within 5 cm of its part's bounding box, measured across the
  rotation axis (the fence gate hinges at the floor on a vertical axis). It would have caught the tankard lid (#256)
  and the bucket handle (299). A scratch sweep of every rigged asset on 2026-11-13 found only the tankard. Add it to
  tests/core/assets.test.ts after #256 is merged.


- Finding 31: foldLoop (src/core/audio.ts) lifts periodic loops by up to +3 dB in their first LOOP_TAIL, so the first
  beat of hooves or heartbeat stands out. An equal-power or level-compensating fold. Changes every loop baseline.

- Finding 9: physics is one fixed object per asset; the anvil wanted static with a stump and dynamic without. Make
  `physics` optionally a function of the values (src/assets/define.ts, protected). Contract change.

- Finding 7: done 2026-11-12 (`timeline()` in src/core/audio.ts, printed by tests/scene/sounds.mjs).
- Finding 38: two voronoi calls in a surface height lose the WebGL device in the bake (normalOf samples the height
  five times). Options: a cheaper edge-distance block in noise.ts, or derive the normal from the baked height map.
  Until then AGENTS.md says one voronoi in the height (finding 39, done).
- Finding 3: the 2.5 % baked-vs-live limit is tight for fine ground surfaces (gravel 2.21 %, grass 2.13 %).

- Finding 1: the scene test renders only the defaults; one extra render per asset (second preset or an extreme) would let
  reviewers see what the parameters do. Touches the protected scene test and every baseline: lead work, after Depth 2.
- Wardrobe doors read weakly: needs metal handles, which needs the furniture draw-call question below first.

- `glass` material kind (see-through, for an aquarium, display cases and bottles; the window uses opaque plastic today).
- `fabric` material kind (upholstery currently uses `paint` with an effective density).
- Contracts for the next kinds: music, sky, terrain, effects.
- Possibly raise the furniture draw-call cap from 4 to 5 for pieces with metal fittings (protected test; visionary-visible decision).
- Next batch from the second milestone on: put every new task into a named milestone and estimate it with `estimate_milestone`.
