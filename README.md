# The Great Divan

A graphic-novel chess academy that runs in the browser: <https://dcitd.github.io/great-divan/>

- **One board, five tabs**: Story, Openings (*Cannon Fever*, 101 lines), Middlegame (*The Forge*, 50 plans and patterns), Endgame (*The King's Walk*, 47 positions) and Play.
- **Every lesson is a short story**: the table rumbles, the board turns, the pieces wake up and explain each move, then you play it yourself.
- **A real engine** (Stockfish 18, running on your own device) rates every move, defends the endgames and plays at eight levels.
- **Built for different learners**: four recorded voices, spoken moves, easier-reading and bigger-text switches, learning profiles, full keyboard control.
- **The board is the Simpson's board**: its squares, the brass "Simpson's Divan Tavern" sign and the champions' plaque are drawn from photographs taken at Simpson's-in-the-Strand, London, where the original board has been in use since 1826.
- **A picture for every name**: each of the 198 lessons opens with a far-fetched cartoon tied to its name (a knight belly-flopping into a frying pan for the Fried Liver, a jester's guillotine for Fool's Mate) and one vivid sentence, read aloud. The picture also sits beside the lesson's name in the library.
- **The walk-through**: five masters who played at Simpson's Divan (Staunton, Anderssen, Morphy, Steinitz and Lasker, drawn as cartoons) explain every room in three minutes and finish with a four-line song. Open it from the Story page or at `#tour`.
- **Twelve newer rooms**: the Champions' Table, My Leaks, the Regulars, Table Mode, the Memory Palace, Cool Head, the Blindfold Ladder, Describe the Board, a friend by link and Pocket Cards. They are listed on the Story page under "New at the Divan".
- **Story on the board**: in every lesson the hero piece turns into its story character holding the story prop, the target is ringed red, every move leaves a numbered marker, and a battle order under the board splits the line into Deploy, Strike and Finish. When you practise, your moves are hidden until you play them.
- **Twenty more rooms** (Story page › Twenty more): Woodpecker Loop, the Three Looks, the Mate Gallery (30 named mates), Loose Piece Radar, Missed Shots, Draw Your Own, Comic Strip, Teach It Back, Pawn Skeletons, Night Watch, Game Plan Card, Win the Won Game, Hold the Fort, Clock Coach, Scout the Rival, the Daily Ten, the Sunday Letter, Three Questions, Scoresheet and the Live Table (moves pass through the public relay ntfy.sh).
- **Photo to position**: the camera button turns a picture of a diagram or a board into a position on the map.
- **Private**: progress is stored on your device only. No accounts, adverts or tracking.

## How it is built

Plain HTML, CSS and JavaScript, no framework and no build step on the server. Everything here is static and served by GitHub Pages.

| Path | What it is |
|---|---|
| `index.html`, `css/app.css`, `js/app.js` | The whole app |
| `data/lessons.json` | The 198 lessons. Every line, plan and ending was checked with an engine before publishing |
| `data/names.json` | Opening names |
| `audio/` | Recorded narration and the spoken-move sound sprite, four voices |
| `sf/` | The Stockfish engine (WebAssembly) |
| `img/p/`, `img/wood-*.jpg` | The pieces and the wood of the board |
| `_src/` | The source: page parts, lesson and artwork generators, build and test scripts |
| `sw.js`, `manifest.webmanifest` | Offline support and "Add to Home Screen" |

## My 🕸️

On the map, **My web** saves the moves on the board under a name. Saved lines can be reopened, changed, practised, shared by link and deleted. They are stored on the device only. Menu › Add-ons lists every add-on with on-device usage counts.

## Credits and licences

- **Stockfish 18** — GPL v3 — <https://stockfishchess.org> (WebAssembly build from the `stockfish` npm package by Nathan Rugg).
- **chess.js** — BSD 2-Clause — Jeff Hlywa.
- **cburnett pieces** — by Colin M.L. Burnett — GPL v2+ / CC BY-SA 3.0.
- **Opening names** — the Lichess openings list — CC0. Real-player statistics come from the Lichess opening explorer when you connect a (free) Lichess account.
- **Voices** — recorded with Kokoro (Apache 2.0).
- **The masters** in the walk-through are cartoons drawn for this app from written descriptions of the men. No photographs are used, and every line they speak was written for the app.
- **Fonts** — Bangers, Source Sans 3 and Lexend — SIL Open Font License.

Because it includes Stockfish and the cburnett pieces, the site as a whole is offered under the GPL v3.

## Project record

Findings, fixes, test commands and the list of candidate add-ons are kept in [`_src/NOTES.md`](_src/NOTES.md).
