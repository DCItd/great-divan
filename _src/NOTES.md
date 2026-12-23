# The Great Divan: project record

Live site: https://dcitd.github.io/great-divan/ (GitHub Pages, repo root). Source for every deployed build is in `_src/`.
The live build stamp is the first line of `sw.js` (`gd-YYYYMMDD-HHMMSS`).

## Work order of 2026-12-17 19:37 MST (P-0, he closed the laptop; only interaction allowed is a tap at the end)

His words, in short: build all 10 add-ons; Lichess is connected; 20 more mockups; a walk-through of the app (quick, concise, all features, best way to use it to win games) presented by chess masters as talking heads, with a song, pictures, animation, researched to look real; memory cartoons tied to each lesson NAME (his example: "purple pennies falling from heaven", a guillotine for a "slaughter by the queen"), far-fetched storyline, props; test and polish for laptop and phone (Apple and others), some lessons he clicked into got stuck mid run; at the end he wants only a tap on the iPhone to choose which new mockups to build.

Decisions made (do not re-ask):
- No photos of real people are downloaded or embedded. Masters are drawn portraits in the app's comic style; a credit line says their lines were written for the app.
- "Indian" defences use the elephant (the old Indian chess piece), never stereotype imagery.
- A Friend at the Table ships as play-by-link (each move makes a link to send), which needs no server. Live play needs a relay service and is offered as a new mockup instead.
- The cloud browser is not used (a call was declined on 17 Dec). Live build stamp is checked with WebFetch on sw.js.

Progress (update as each item ships):
- [x] A. stuck-mid-run audit and fix (GD-008, shipped)
- [x] B. memory cartoons: 198 pictures and sentences, read in all four voices (GD-009, shipped)
- [x] C. ten add-ons built and wired (GD-010, shipped): cool head, table mode, describe, champions, cards, blindfold, palace, leaks, regulars, friend by link
- [x] D. walk-through with five masters and the Divan song (GD-011, shipped), `#tour`
- [x] E. 20 new mockups on their own canvas (https://claude.ai/artifact/NwApaRpVU3wQyZkZ6D857D), four sets of five; tap question asked at the end
- [x] F. tests at 320, 360, 390, 820 and 1366 wide, Bigger text on, Chrome and the Safari engine; deployed; NOTES; memory

## Work order of 2026-12-17 21:29 MST: build all 20 new mockups (his tap: "All 20") — DONE

Built, tested and shipped (GD-012). Code: `src/04h-sharpen.js` (drill board, Woodpecker, Mate Gallery, Missed Shots, Three Looks, Loose Piece Radar), `src/04i-stick.js` (Draw Your Own, Comic Strip, Teach It Back, Pawn Skeletons, Night Watch), `src/04j-win.js` (Game Plan Card, After-the-game questions, Win the Won / Hold the Fort, Clock Coach, Scout the Rival, hooks into Play), `src/04k-keep.js` (Daily Ten, Sunday Letter, Scoresheet, Live Table), `src/04l-wire2.js` (Story-page "Twenty more" sets, Menu switches, More rows, links such as `#live=CODE.w`). Data: `content/more_src.py` → `content/more.json` (30 verified mates, 12 skeletons, 6 won + 6 hold positions checked by Stockfish, the letter sentence bank). Letter voices: `tts/letter.py` → `site/audio/letter/<master>/`.
Decisions: Live Table uses the free public relay ntfy.sh (only moves and a 6-letter code travel; the screen says anyone guessing the code could watch). Night Watch has no alarm: the card appears on the Story page after 9:30 pm. The Sunday Letter is built only from fixed recorded sentences so it can be read aloud in the master's own voice.
Test: `python3 test/more20.py` (all 20, mocked Lichess and relay) ALL PASS; `xvfb-run -a python3 test/wk.py` 20 of 20 open in the Safari engine.

## Story on the board (GD-013, 22 Dec 2026)
He picked "Mix of all three" from the canvas Great Divan: story on the board (mock/gen3.py). `src/04m-scene.js` (Scene) adds to every lesson's watch on the real board: glowing path, a flapping cape on the moving piece, captured pieces flung off, beams + "!" to what the move now attacks, the lesson's memory prop dropping on the key square with its sound word, a comic close-up (character + reason) on the first capture/mate and the last move, and curtains during the twist. Openings and endings via `told(...,{talk:true})`; middlegame plans via a `Board.ghost` hook. Off with the Story switch, calm mode or reduced motion.

## Story on the board, round 2 (GD-014, 22 Dec 2026 16:27)
His feedback: main pieces should turn into the story; no sound words; no close-up; help remember the moves — "preparing for battle". Now (src/04m-scene.js): the memory picture's first actor (mn.a) becomes its character on the board holding the story prop and keeps it as it moves; the second actor is the target, ringed red (a piece that never moves: the one nearest where the hero ends up). Every move leaves a numbered marker (battle map). Under the board, a battle-order strip: hero → target, then the line in phases Deploy / Strike / Finish (split at first and last capture/check). In practice your moves show as ? until played; the first time through, a faint map shows where your pieces go; after a lesson is done, from memory. Plans: numbered ghost steps + Step strip. POW/BAM/CRACK/WHAM capture words removed everywhere (CHECK!/MATE! stay). Removed: dropped props, sound words, comic close-up, cape.

## Middle freeze + story clean-up (GD-015, 23 Dec 2026)
He reported the Middle plans freezing. Cause found: the effects layer used class `.scn`, the same class as the story card's picture, so the card picture was forced over the board and the plan effects were written into it (blanked, nothing showed). Layer renamed `.sfx`. Plan demo is also faster (850 ms a step, 1.2 s a beat) and never holds the board: a Skip button, or a tap on the board, jumps straight to your move. Sound words removed from the story-card pictures too. Checked: all 50 Middle lessons tapped through to the end in Chrome (76 runs: Show the plan / My move / Find it), the Safari engine runs the Middle flow, stuck test 101 + 50 clean. A real iPhone is still unchecked.

## Start here next time

1. Everything he has asked for is live. No open decision.
2. Never confirmed on a real device: anything on a real iPhone; Lichess-based parts (My Leaks, Missed Shots, Scout, the Regulars' human moves) were tested with mocked answers only; Live Table was tested with a mocked relay, never two real phones; recording your own voice and the share sheet need a phone.
3. Live check without any browser: `gh api "repos/DCItd/great-divan/deployments?per_page=2"`, then `.../deployments/<id>/statuses`; `success` on the newest commit means it is live.

## How to build, test and ship

- `python3 build.py` builds `site/`. `./deploy.sh "message"` builds, copies to the Pages repo and pushes.
- Tests need the site on port 8765: `cd site && python3 -m http.server 8765 > /tmp/http.log 2>&1 &`
  - `test/lessons.py` plays all 101 openings and 50 middlegame lessons through the app logic
  - `test/flows.py` voice, review, puzzles, setup, play, hash links, drawers
  - `test/web.py` My web end to end, add-ons list, dashed weak arrows
  - `test/sw.py` offline cache across two builds (engine fetched once)
  - `test/soak.py opeg` every lesson through story, Watch and play at phone size; `AUDIO=dead|fail` and `ENGINE=dead|fail` inject failures; `LIMIT=n` shortens it
  - `xvfb-run -a python3 test/wk.py` is how the Safari-engine test must be started
  - `test/wk.py` Safari engine (WebKitGTK) smoke test, `test/vision.py` photo reading, `test/perf.py` timings
  - `test/addons.py` the ten add-ons, the walk-through and the Bigger text frame check (mocked Lichess, two phones for the friend link)
  - `test/sizes.sh WxH out.png [big]` ten key screens at one size, then `test/sheet.py out 10 5 378` pastes them in rows; `test/look.py` is the screenshot helper
- `mock/gen.py` regenerates the first ten mockup screens, `mock/gen2.py` the twenty new ones (`mock/kit.py` holds the shared parts); `PROJ=project2 python3 mock/preview.py` renders them locally and reports overflow (`FALLBACK=1` for a wider font).
- `python3 content/build_data.py` rebuilds lessons and memory pictures from `content/*_src.py`; `bash tts/run_voices.sh <seconds>` records any missing clips; `python3 tts/tour.py` records the walk-through.

## Register

| ID | Date (UTC) | Finding | Status and proof |
|---|---|---|---|
| GD-001 | 2026-12-17 | Engine (5.5 MB) and spoken-move sprite (785 KB) were fetched on the Story page, before any board was open | Fixed in b8eca36. Story page request list contains neither file |
| GD-002 | 2026-12-17 | Real-player odds called the retired `explorer.lichess.ovh` and wiped the saved token on any 401 | Fixed in b8eca36: `explorer.lichess.org` first, token cleared only if `lichess.org/api/account` rejects it, status sentence in Menu › Add-ons. Probe from the live origin with a dummy token got a readable 401 from both hosts. Open: confirm with a real token |
| GD-003 | 2026-12-17 | Weak-move arrows differed from good ones by colour only | Fixed in b8eca36: dashed. `test/web.py` asserts it |
| GD-004 | 2026-12-17 | Hub cards were counted as story usage | Fixed in b8eca36: only lesson stories count |
| GD-005 | 2026-12-17 | No place to keep your own lines | Shipped in b8eca36: My web (`src/04b-web.js`), save, reopen, update, rename, practise, share by link, two-tap delete. `test/web.py` passes |
| GD-006 | 2026-12-17 | No usage data existed, because the site sends nothing anywhere | Shipped in b8eca36: counters kept on the device (`gd-stats2`.use), shown at Menu › Add-ons |
| GD-007 | 2026-12-18 | Every new build threw away the whole offline cache, so the phone fetched the 5.5 MB engine and the voice sprite again after each deploy | Fixed: engine and recorded voices live in a separate cache (`gd-keep-1`) that survives builds; the sprite address carries a content hash; entries are carried over from the old cache. `test/sw.py`: engine fetched once across two builds |
| GD-015 | 2026-12-23 | Middle plans froze; effects layer clashed with the story card picture; demo skippable; card sound words removed | Shipped |
| GD-014 | 2026-12-22 | Round 2: pieces become the story, battle map, battle order, recall; no sound words, no close-up | Shipped; films checked (Fried Liver, Minority Attack, Queen mate) |
| GD-013 | 2026-12-22 | Story played on the old board, mix of wizard chess + enchanted board + stage | Shipped; films checked (Fried Liver, Minority Attack) |
| GD-012 | 2026-12-18 | Twenty more add-ons requested (all 20) | Shipped; `test/more20.py` all pass, WebKit 20 of 20 |
| GD-008 | 2026-12-18 | Lessons got stuck mid run on his phone. Cause found by `test/soak.py`: the Watch demo waited for the 785 KB spoken-word file with no time limit, so a slow or stalled download froze every opening lesson before its first move; endings and games waited for the engine the same way; start-up waited for three downloads with no limit | Fixed: speech never holds a lesson (silent with the same timing until the file arrives); engine has a watchdog, restarts itself, and gives a quick move when a lesson cannot go on without one; downloads time out and fall back to the copy already on the phone; a failed step shows a message. Proof: with the voice file hanging 4 of 4 lessons froze before, 0 after; with the engine unreachable endings and a game against the computer keep going |

## The fifteen add-ons: where they live and what they cost

Timings are sandbox desktop Chrome on two cores, not a phone.

| Add-on | Where | Cost |
|---|---|---|
| Real-player odds and traps | Openings › Free map › Branches | one request per position; needs Lichess connected |
| Daily report bars | Story page, "Today at the table" | 0.3 ms |
| Accuracy forecast | Story page, under the bars (after three days of play) | same 0.3 ms |
| Opening songs | any board › More › Play it as a song | no download, tones are generated |
| Touch feel | automatic on picking up a piece; switch in Menu | none |
| Speak a move | any board › More › Speak a move | uses the browser's speech recognition |
| Tilt the board | any board › More › Tilt | none |
| Learning profiles | Menu › Learning profile | none |
| Story chapters | every lesson and each library drawer | about 54 KB of audio per clip, streamed |
| Game review | Play › Review, or Menu | 33 ms per move (32 moves in 1.1 s) |
| Puzzles from your mistakes | Play › Puzzles, or Menu | filled by Game review |
| X-ray | any board › More › X-ray | none |
| Photo of a position | camera in the top bar, and Photo on the map | runs on the device, nothing uploaded |
| Teacher codes and homework | any board › More › Share this, or Menu | link only |
| Offline app | Menu › Install as an app | engine 5.5 MB once (see GD-007) |

Board timings: first arrows 1.2 s cold, 0.8 s for later positions, moves of one piece 79 ms, branches tree 0.4 s.

## Ten candidate add-ons (mockups made 2026-12-17, none built)

| No. | Name | What it does | Build |
|---|---|---|---|
| 1 | The Champions' Table | guess each move of famous games on the Simpson's board | small |
| 2 | My Leaks | finds where you lose in your own public Lichess games and drills it | medium |
| 3 | The Regulars | opponents who choose the moves real players choose at 1100, 1500, 1900 | medium |
| 4 | Table Mode | phone beside a real board, each move in huge type and by voice | small |
| 5 | Memory Palace | each chapter a room of the Divan, each opening an object in it | medium |
| 6 | Cool Head | a 30-second breathing pause after two slips in a row | small |
| 7 | Blindfold Ladder | eight steps that hide more of the board each time | medium |
| 8 | Describe the Board | reads the whole position aloud, answers spoken questions | small |
| 9 | A Friend at the Table | play a friend from one link, no accounts; needs a small relay service | large |
| 10 | Pocket Cards | prints due lines and My web lines as flash cards | small |

Evidence used: Maia (McIlroy-Young et al. 2020) for 3; method of loci training (Dresler et al., Neuron 2017) for 5; slow breathing before decisions (De Couck et al. 2019) for 6; serious study alone as the best predictor of chess skill (Charness et al. 2005) for 2; retrieval practice for 1 and 10.
