# Knot: Game Design

## Pitch

Three strands, one knot. Each day you solve 3 triplets (find the word that
follows all three clues). Then the 3 answers you found become the clues
for a final triplet: **the Knot**. Solve it to tie the knot.

## Example

| Strand | Clues | Answer |
|---|---|---|
| 1 | TOOTH, HAIR, PAINT | BRUSH |
| 2 | CAMP, BON, WILD | FIRE |
| 3 | GUN, BACK, OVER | ... |

Knot: BRUSH + ?, FIRE + ?, ... + ? -> the one word that follows all three.
Every compound reads the same direction (clue + answer), for strands and
for the Knot alike. One rule, used twice.

## Rules

- 3 strands, solve in any order, 3 guesses each.
- A missed strand stays hidden (`?`) on its card and in the Knot until the
  game ends. Miss one and you play the Knot with only 2 clues. Miss all 3
  and the Knot has no clues, so it fails on its own.
- The Knot stays locked until all 3 strands are resolved, then it gets
  3 guesses of its own.
- Game ends when the Knot is solved or out of guesses.

## Win / scoring

- **Win** (streak, win %) = the Knot is solved.
- **Leaderboard** = all 4 solved (3 strands + Knot). Score = total guesses
  (4 to 12, lower is better), solve time breaks ties. Same `knot` board,
  same `asc` sort.
- Stats distribution: pieces solved, 0 to 4.

## Share text

```
Knot #160 🪢 4/4
🟢 🟡 🟢 ➜ 🟢
```

Strand squares as before (🟢 1st try, 🟡 2nd, 🟠 3rd, 🔴 missed), then the
Knot's square after the arrow.

## Look

- Each strand card keeps its own slot color (amber, teal, raspberry).
- Below them, the Knot card: three rope strands in the slot colors run
  into it. A strand's rope goes solid when that strand resolves (dimmed
  if missed). Solving the Knot pulls the ropes into a tied knot.
- Knot card shows its 3 clue slots, filled live as strands resolve
  (blank `?` until then).

## Puzzle data

```js
'2026-12-05': {
  triplets: [ { clues: [...], answer: 'BRUSH' }, ... ],
  knot: 'POT',   // follows all 3 triplet answers
}
```

Days without `knot` (everything through 2026-12-04) play the old 3-triplet
game, so anyone mid-puzzle on launch day is unaffected.

## Generator rules (scripts/generate-puzzles.mjs)

- Knot X: every strand answer S must satisfy S + X in the bank.
- Knot unambiguous: no other bank answer follows all 3 strand answers.
- Each strand triplet unambiguous (existing rule).
- All 13 words in a day are distinct; no clue is X or a strand answer.
- Freshest first: knots, strand answers and clue+answer pairs are each
  tried longest-unused first. Rest targets: strand answer 120 days, Knot
  90, clue+answer pair 365, clue word 3. Targets shrink in 8 steps only
  when a day can't be built.
- Strand answers need 3+ clues in the bank (MIN_CLUES = 3).
- Strands ordered warm-up to trickiest by decoy count (existing rule).
- Variety through 2027-12-31 (2026-12-05 bank expansion): 400 different
  strand answers (most used 1-3x, max 8), 200 different Knots, no exact
  triplet ever repeats. Busiest words (BACK, WATER...) are limited by how
  many words work on both sides of a compound; more two-sided words in
  knot-hand.txt is the lever for more variety.
- `--from=YYYY-MM-DD` regenerates from that date on (future days only).
- Every pair used gets read by hand before shipping.

## Not doing (yet)

- Guessing the Knot early with only some strands known (bonus for
  fewer strands). Possible follow-up if the daily gets too easy.
