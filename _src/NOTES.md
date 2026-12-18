# The Great Divan: project record

Live site: https://dcitd.github.io/great-divan/ (GitHub Pages, repo root). Source for every deployed build is in `_src/`.
The live build stamp is the first line of `sw.js` (`gd-YYYYMMDD-HHMMSS`).

## Start here next time

1. Travis is choosing which of the ten candidate add-ons to build (list at the bottom). None is built yet.
2. Real-player odds have never been confirmed with a real Lichess token. The token lives only on his device. The app reports its own state at Menu › Add-ons (last line) and `#connect-lichess` connects.
3. Nothing has been run on a real iPhone by the builder. All checks are sandbox Chrome, plus WebKitGTK for lessons, engine and arrows.

## How to build, test and ship

- `python3 build.py` builds `site/`. `./deploy.sh "message"` builds, copies to the Pages repo and pushes.
- Tests need the site on port 8765: `cd site && python3 -m http.server 8765 > /tmp/http.log 2>&1 &`
  - `test/lessons.py` plays all 101 openings and 50 middlegame lessons through the app logic
  - `test/flows.py` voice, review, puzzles, setup, play, hash links, drawers
  - `test/web.py` My web end to end, add-ons list, dashed weak arrows
  - `test/sw.py` offline cache across two builds (engine fetched once)
  - `test/wk.py` Safari engine (WebKitGTK) smoke test, `test/vision.py` photo reading, `test/perf.py` timings
- `mock/gen.py` regenerates the ten add-on mockup screens (Design canvas artboards); `mock/preview.py` renders them locally.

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
