# Knot: Daily Word Puzzle

A daily puzzle game where you find the single word that follows three clue words to form a compound word or common phrase (e.g. TOOTH + HAIR + PAINT → BRUSH).

Part of the [NoodleGames](https://noodlegames.co) family alongside **Squint** and **Zero In**.

---

## How to play

Each day gives you **3 triplets**, each with 3 clue words. Type the word that completes all three. You get **3 guesses per triplet**, and you can work them in any order.

- 🟢 First try · 🟡 Second try · 🟠 Third try · 🔴 Missed
- Resets daily at **midnight ET**.

---

## Sharing

After finishing all three triplets you can share a result grid: one colored square per triplet showing how many guesses it took, plus a copy-to-clipboard fallback on desktop. Once you've finished at least one NoodleGame today, a **Share all completed** button appears in the footer, letting you share every game you've solved today in one message.

---

## Stack

React + Vite · CSS Modules · localStorage · GitHub Pages

---

## Puzzles

Puzzles run from **June 30, 2026** onward (641 days, through March 2028), stored in `src/data/puzzles.js` keyed by date. Puzzle numbering starts at **#1 on July 14, 2026** (launch day) rather than the first authored date. Each entry has 3 triplets of clue words plus their shared answer.

## 2026-12-02: Word bank, generator, puzzles through 2028-03-31

**Report:** too many duplicates. Measured: the 185 hand-written days used only
135 answers and repeated whole clue sets (SUN/HEART/WIND -> BURN appeared 6
times); 378 clue+answer pairs recurred.

**Bank** (`scripts/build-bank.mjs` -> `scripts/knot-bank.json`): 3,987
clue+answer pairs over 1,254 answers (258 with 5+ clues). Sources: Chain
Link's and Tandem's hand-checked compounds (`vetted-pairs.json`), Knot's own
published triplets, and new hand-written entries (`knot-hand.txt`). Rule:
both halves are real words on their own and the split is not a coincidence;
no brands, names, slurs, or obscure terms. `knot-cut.txt` lists ~430 pairs
removed on review (e.g. UNDER+STAND, WAR+LOCK, BULL+EYE, SCAPE+GOAT).

**Generator** (`scripts/generate-puzzles.mjs --to=`), append-only:
- Unambiguous: no other bank answer fits all three clues.
- Creative ordering: each day goes from fewest "decoys" (answers fitting
  2 of 3 clues) to most, so the last triplet has a tempting wrong answer
  (avg decoys 0.1 / 0.5 / 1.6 by position).
- Fresh: answers rest 40 days, clue+answer pairs 150 days, no exact
  triplet ever repeats, least-used answers first; no word twice in a day.

**Validation** (`scripts/validate.mjs`): 0 problems across 2027-01-01 to
2028-03-31; the 185 existing days unchanged. Every clue+answer pair used in
the new days was read by hand (cut -> regenerate -> re-read until clean).
