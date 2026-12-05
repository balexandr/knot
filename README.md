# Knot: Daily Word Puzzle

A daily NoodleGames word puzzle at [knot.noodlegames.co](https://knot.noodlegames.co). Find the one word that follows three clue words to make compound words or common phrases (TOOTH + HAIR + PAINT → BRUSH).

## How to play

**Meta Knot (2026-12-05 on).** Solve 3 strands in any order, 3 guesses each. The 3 answers then become the clues for a final triplet, **the Knot** (BRUSH, FIRE, ... → the word that follows all three). A missed strand stays hidden from the Knot. Miss all 3 and the Knot comes undone. Tie the Knot to win. Solve all 4 pieces for the leaderboard (score = total guesses, solve time breaks ties).

**Classic (through 2026-12-04).** 3 triplets, 3 guesses each. Solve all 3 to win.

Result squares: 🟢 first try, 🟡 second, 🟠 third, 🔴 missed. New puzzle at midnight ET. Puzzle #1 is 2026-07-14 (launch day).

Full rules and design notes: [GAME_DESIGN.md](GAME_DESIGN.md).

## Sharing

The result screen shares a text grid (native share sheet on mobile, clipboard on desktop):

```
Knot #145 🪢 4/4
🟢 🟡 🟢 ➜ 🟢
```

Classic days use `🔗` and no Knot square. The footer's **Share all completed** button bundles today's results from every NoodleGame (via a `.noodlegames.co` cookie, `src/utils/shareAll.js`, shared across the suite).

## Development

```sh
npm install
npm run dev        # local server; add ?date=YYYY-MM-DD to play any day (dev only)
npm test           # Vitest: rules, stats, hooks, App side effects, components, CSS, puzzle data
npm run build      # production build to dist/
npm run deploy     # build + publish dist/ to gh-pages
```

Leaderboard and profile history need `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (see `.env.example`). Without them the game runs and those features are off.

## Puzzles

`src/data/puzzles.js` maps each date (2026-06-30 to 2028-03-31) to 3 triplets, plus `knot` from 2026-12-05 on. Never edit a date that may have been played.

| Script | Purpose |
|---|---|
| `node scripts/build-bank.mjs` | Rebuilds `scripts/knot-bank.json` (answer → clue words) from `vetted-pairs.json`, published triplets and `knot-hand.txt`, minus `knot-cut.txt` |
| `node scripts/generate-puzzles.mjs --to=YYYY-MM-DD [--from=YYYY-MM-DD]` | Appends days from the bank. `--from` rebuilds future days only |
| `node scripts/validate.mjs [--from=YYYY-MM-DD]` | Checks days from `--from` (default 2026-12-05) against the generator rules (unambiguous, in bank, rests, no repeats) |

## Project structure

```
src/
  App.jsx                 layout, header, footer, modals, result side effects
  hooks/useGameState.js   puzzle of the day, guesses, persistence (knot-game-state)
  hooks/useStats.js       stats persistence (knot-stats)
  lib/game.js             pure rules: dates, guessing, end of game, share text, save parsing
  lib/stats.js            pure stats/streak rules
  lib/supabase.js         Supabase client, cross-subdomain session cookie
  lib/history.js          signed-in play history
  utils/leaderboard*.js   daily leaderboard client and Knot's score
  utils/shareAll.js       suite-wide Share All (same file in every game)
  components/             cards, result/stats/how-to-play/leaderboard modals, icons
  data/puzzles.js         puzzle data
scripts/                  word bank, generator, validator
```

Stack: React 19, Vite, CSS Modules, localStorage, Supabase, GitHub Pages.
