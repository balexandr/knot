import { describe, it, expect } from 'vitest';
import {
  MAX_GUESSES, easternDateKey, msUntilNextEtMidnight, puzzleNumberFor, normalize, freshPiece, freshPieces,
  firstUnresolvedIdx, isDone, applyGuess, applyStrandGuess, pieceResult, countSolved,
  buildShareText, parseSavedState,
} from './game';

const piece = (guesses, solved = false) => ({
  guesses, solved, failed: !solved && guesses.length >= MAX_GUESSES,
});
const solvedIn = (n) => piece([...Array(n - 1).fill('X'), 'A'], true);
const missed = piece(['X', 'Y', 'Z']);

const legacy = {
  triplets: [
    { clues: ['TOOTH', 'HAIR', 'PAINT'], answer: 'BRUSH' },
    { clues: ['CAMP', 'BON', 'WILD'], answer: 'FIRE' },
    { clues: ['FOOT', 'BASKET', 'VOLLEY'], answer: 'BALL' },
  ],
};
const knotDay = { ...legacy, knot: 'POT' };

describe('dates and numbering', () => {
  it('numbers launch day #1 and counts whole days after', () => {
    expect(puzzleNumberFor('2026-07-14')).toBe(1);
    expect(puzzleNumberFor('2026-07-15')).toBe(2);
    expect(puzzleNumberFor('2026-12-05')).toBe(145);
    expect(puzzleNumberFor('2026-06-30')).toBe(-13);
  });

  it('is not shifted by DST changes', () => {
    expect(puzzleNumberFor('2026-11-02') - puzzleNumberFor('2026-11-01')).toBe(1);
    expect(puzzleNumberFor('2027-03-15') - puzzleNumberFor('2027-03-14')).toBe(1);
  });

  it('uses the Eastern calendar day', () => {
    // 03:00 UTC is still the previous evening in New York.
    expect(easternDateKey(new Date('2026-12-05T03:00:00Z'))).toBe('2026-12-04');
    expect(easternDateKey(new Date('2026-12-05T05:00:00Z'))).toBe('2026-12-05');
  });
});

describe('msUntilNextEtMidnight', () => {
  const at = (iso) => msUntilNextEtMidnight(new Date(iso)) / 3600000;

  it('counts to New York midnight in winter (05:00 UTC)', () => {
    expect(at('2026-12-04T22:00:00Z')).toBe(7);
    expect(at('2026-12-05T04:59:00Z')).toBeCloseTo(1 / 60);
  });

  it('counts to New York midnight in summer (04:00 UTC)', () => {
    expect(at('2027-07-01T16:00:00Z')).toBe(12);
  });

  it('handles the DST change days', () => {
    // 2027-03-14 springs forward at 2am, but midnight before it is still EST.
    expect(at('2027-03-13T12:00:00Z')).toBe(17);
    // 2027-11-07 falls back at 2am; the midnight before it is still EDT.
    expect(at('2027-11-06T16:00:00Z')).toBe(12);
    // The day after spring forward is 23h long, after fall back 25h.
    expect(at('2027-03-14T05:00:00Z')).toBe(23);
    expect(at('2027-11-07T04:00:00Z')).toBe(25);
  });

  it('ignores the viewer time zone (same instant, same answer)', () => {
    // A Tokyo viewer at 09:00 local on Dec 5 is 19:00 Dec 4 in New York.
    expect(at('2026-12-05T09:00:00+09:00')).toBe(5);
  });
});

describe('guessing', () => {
  it('normalizes case, spaces and punctuation', () => {
    expect(normalize('  brush ')).toBe('BRUSH');
    expect(normalize("b-r'ush1")).toBe('BRUSH');
  });

  it('solves on a matching guess', () => {
    expect(applyGuess(freshPiece(), 'brush', 'BRUSH')).toEqual({ solved: true, failed: false, guesses: ['brush'] });
  });

  it('fails only after the last wrong guess', () => {
    let p = freshPiece();
    for (let i = 1; i < MAX_GUESSES; i++) {
      p = applyGuess(p, 'NOPE', 'BRUSH');
      expect(p).toMatchObject({ solved: false, failed: false });
    }
    p = applyGuess(p, 'NOPE', 'BRUSH');
    expect(p).toMatchObject({ solved: false, failed: true, guesses: Array(MAX_GUESSES).fill('NOPE') });
  });

  it('does not mutate the input piece', () => {
    const p = freshPiece();
    applyGuess(p, 'X', 'Y');
    expect(p).toEqual(freshPiece());
  });

  it('finds the first open piece', () => {
    expect(firstUnresolvedIdx(freshPieces(3))).toBe(0);
    expect(firstUnresolvedIdx([solvedIn(1), missed, freshPiece()])).toBe(2);
    expect(firstUnresolvedIdx([solvedIn(1), missed, solvedIn(2)])).toBeNull();
  });
});

describe('strand guesses and the Knot', () => {
  it('updates only the guessed strand', () => {
    const next = applyStrandGuess(freshPieces(3), freshPiece(), 1, 'fire', knotDay);
    expect(next.piece.solved).toBe(true);
    expect(next.tripletStates.map((t) => t.solved)).toEqual([false, true, false]);
  });

  it('kills the Knot when all 3 strands are missed', () => {
    const states = [missed, missed, piece(['X', 'Y'])];
    const knot = freshPiece();
    const next = applyStrandGuess(states, knot, 2, 'Z', knotDay);
    expect(next.knotState).toEqual({ ...knot, failed: true });
  });

  it('leaves the Knot alone if any strand is solved, or on legacy days', () => {
    const knot = freshPiece();
    const withSolve = applyStrandGuess([missed, solvedIn(1), piece(['X', 'Y'])], knot, 2, 'Z', knotDay);
    expect(withSolve.knotState).toBe(knot);
    const legacyDay = applyStrandGuess([missed, missed, piece(['X', 'Y'])], knot, 2, 'Z', legacy);
    expect(legacyDay.knotState).toBe(knot);
  });
});

describe('end of game', () => {
  it('legacy days end when every triplet is resolved', () => {
    expect(isDone([solvedIn(1), missed, freshPiece()], freshPiece(), false)).toBe(false);
    expect(isDone([solvedIn(1), missed, solvedIn(3)], freshPiece(), false)).toBe(true);
  });

  it('knot days end only when the Knot is resolved', () => {
    const strands = [solvedIn(1), solvedIn(1), solvedIn(1)];
    expect(isDone(strands, freshPiece(), true)).toBe(false);
    expect(isDone(strands, solvedIn(2), true)).toBe(true);
    expect(isDone(strands, missed, true)).toBe(true);
  });

  it('counts the Knot as a piece only on knot days', () => {
    const strands = [solvedIn(1), missed, solvedIn(2)];
    expect(countSolved(strands, solvedIn(1), true)).toBe(3);
    expect(countSolved(strands, solvedIn(1), false)).toBe(2);
  });
});

describe('share text', () => {
  it('maps guesses to result squares', () => {
    expect(pieceResult(solvedIn(1))).toBe('first');
    expect(pieceResult(solvedIn(2))).toBe('second');
    expect(pieceResult(solvedIn(3))).toBe('third');
    expect(pieceResult(missed)).toBe('missed');
  });

  it('builds the legacy 3-triplet text', () => {
    const text = buildShareText({
      puzzleNumber: 144, tripletStates: [solvedIn(1), solvedIn(2), missed], knotState: freshPiece(), hasKnot: false,
    });
    expect(text).toBe('Knot #144 🔗 2/3\n🟢 🟡 🔴');
  });

  it('builds the Meta Knot text', () => {
    const text = buildShareText({
      puzzleNumber: 145, tripletStates: [solvedIn(1), solvedIn(3), solvedIn(1)], knotState: solvedIn(1), hasKnot: true,
    });
    expect(text).toBe('Knot #145 🪢 4/4\n🟢 🟠 🟢 ➜ 🟢');
  });

  it('shows a missed Knot', () => {
    const text = buildShareText({
      puzzleNumber: 150, tripletStates: [missed, solvedIn(2), solvedIn(1)], knotState: missed, hasKnot: true,
    });
    expect(text).toBe('Knot #150 🪢 2/4\n🔴 🟡 🟢 ➜ 🔴');
  });
});

describe('saved state', () => {
  const save = (s) => JSON.stringify({ dateKey: '2026-12-05', tripletStates: freshPieces(3), gameStatus: 'playing', ...s });

  it('rejects missing, corrupt, stale or mis-sized saves', () => {
    expect(parseSavedState(null, '2026-12-05', 3)).toBeNull();
    expect(parseSavedState('{not json', '2026-12-05', 3)).toBeNull();
    expect(parseSavedState(save(), '2026-12-06', 3)).toBeNull();
    expect(parseSavedState(save({ tripletStates: freshPieces(2) }), '2026-12-05', 3)).toBeNull();
    expect(parseSavedState(save({ tripletStates: undefined }), '2026-12-05', 3)).toBeNull();
  });

  it('rejects corrupt shapes instead of crashing', () => {
    const bad = [
      'null', '5', '"x"',
      save({ tripletStates: [{}, {}, {}] }),
      save({ tripletStates: [freshPiece(), freshPiece(), { solved: 'yes', failed: false, guesses: [] }] }),
      save({ tripletStates: [freshPiece(), freshPiece(), { solved: false, failed: false, guesses: 'X' }] }),
      save({ tripletStates: [freshPiece(), freshPiece(), { solved: false, failed: true, guesses: ['A', 'B', 'C', 'D'] }] }),
      save({ tripletStates: [freshPiece(), freshPiece(), null] }),
      save({ knotState: 'dead' }),
      save({ gameStatus: 'won' }),
      save({ elapsedSecondsAtWin: 'soon' }),
    ];
    for (const raw of bad) expect(parseSavedState(raw, '2026-12-05', 3), raw).toBeNull();
  });

  it('defaults missing optional fields', () => {
    const raw = JSON.stringify({ dateKey: '2026-12-05', tripletStates: freshPieces(3) });
    expect(parseSavedState(raw, '2026-12-05', 3)).toEqual({
      dateKey: '2026-12-05', tripletStates: freshPieces(3), knotState: freshPiece(),
      gameStatus: 'playing', elapsedSecondsAtWin: null, recorded: false,
    });
  });

  it('keeps the recorded flag', () => {
    expect(parseSavedState(save({ gameStatus: 'done', recorded: true }), '2026-12-05', 3).recorded).toBe(true);
  });

  it('fills in a fresh Knot for saves from before Meta Knot', () => {
    expect(parseSavedState(save(), '2026-12-05', 3).knotState).toEqual(freshPiece());
  });

  it('keeps a saved Knot', () => {
    const knotState = solvedIn(2);
    expect(parseSavedState(save({ knotState }), '2026-12-05', 3).knotState).toEqual(knotState);
  });
});
