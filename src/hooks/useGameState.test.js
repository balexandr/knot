// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGameState } from './useGameState';
import puzzles from '../data/puzzles.js';

const STORAGE_KEY = 'knot-game-state';

// getTodayKey honors ?date= in dev, which vitest runs as.
function play(date) {
  window.history.replaceState(null, '', `/?date=${date}`);
  return renderHook(() => useGameState());
}

const guess = (result, idx, word) => act(() => { result.current.submitGuess(word, idx); });
const guessKnot = (result, word) => act(() => { result.current.submitKnotGuess(word); });

beforeEach(() => localStorage.clear());

describe('useGameState, legacy day (no knot)', () => {
  const date = '2026-12-04';
  const p = puzzles[date];

  it('ends after all 3 triplets and builds the old share text', () => {
    const { result } = play(date);
    expect(result.current.hasKnot).toBe(false);
    expect(result.current.puzzleNumber).toBe(144);
    guess(result, 0, p.triplets[0].answer.toLowerCase());
    guess(result, 1, 'NOPE');
    guess(result, 1, p.triplets[1].answer);
    for (const w of ['X', 'Y', 'Z']) guess(result, 2, w);
    expect(result.current.gameStatus).toBe('done');
    expect(result.current).toMatchObject({ solvedCount: 2, totalPieces: 3, won: false, perfect: false });
    expect(result.current.generateShareText()).toBe('Knot #144 🔗 2/3\n🟢 🟡 🔴');
  });

  it('persists progress and restores it for the same day', () => {
    const first = play(date);
    guess(first.result, 0, p.triplets[0].answer);
    first.unmount();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).dateKey).toBe(date);
    const { result } = play(date);
    expect(result.current.tripletStates[0].solved).toBe(true);
    expect(result.current.activeIdx).toBe(1);
  });

  it('ignores a save from another day', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ dateKey: '2026-12-03', tripletStates: [{}, {}, {}] }));
    const { result } = play(date);
    expect(result.current.tripletStates.every((t) => t.guesses.length === 0)).toBe(true);
  });
});

describe('useGameState, Meta Knot day', () => {
  const date = '2026-12-05';
  const p = puzzles[date];

  it('locks the Knot until strands resolve, then a perfect game wins', () => {
    const { result } = play(date);
    expect(result.current.hasKnot).toBe(true);
    expect(result.current.knotOpen).toBe(false);
    guessKnot(result, p.knot);
    expect(result.current.knotState.guesses).toHaveLength(0);

    p.triplets.forEach((t, i) => guess(result, i, t.answer));
    expect(result.current.knotOpen).toBe(true);
    expect(result.current.activeIdx).toBe(result.current.knotIdx);
    expect(result.current.gameStatus).toBe('playing');

    guessKnot(result, 'NOPE');
    guessKnot(result, p.knot);
    expect(result.current).toMatchObject({ gameStatus: 'done', solvedCount: 4, totalPieces: 4, won: true, perfect: true });
    expect(result.current.allPieceStates).toHaveLength(4);
    expect(result.current.generateShareText()).toBe('Knot #145 🪢 4/4\n🟢 🟢 🟢 ➜ 🟡');
  });

  it('missing all 3 strands undoes the Knot and ends the game', () => {
    const { result } = play(date);
    for (let i = 0; i < 3; i++) for (const w of ['X', 'Y', 'Z']) guess(result, i, w);
    expect(result.current.knotState.failed).toBe(true);
    expect(result.current).toMatchObject({ gameStatus: 'done', solvedCount: 0, won: false });
    expect(result.current.generateShareText()).toBe('Knot #145 🪢 0/4\n🔴 🔴 🔴 ➜ 🔴');
  });

  it('solving the Knot wins even with a missed strand, but is not perfect', () => {
    const { result } = play(date);
    guess(result, 0, p.triplets[0].answer);
    guess(result, 1, p.triplets[1].answer);
    for (const w of ['X', 'Y', 'Z']) guess(result, 2, w);
    guessKnot(result, p.knot);
    expect(result.current).toMatchObject({ gameStatus: 'done', solvedCount: 3, won: true, perfect: false });
  });
});

describe('useGameState, robustness', () => {
  it('starts fresh instead of crashing on a corrupt save', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ dateKey: '2026-12-05', tripletStates: [null, 1, 'x'] }));
    const { result } = play('2026-12-05');
    expect(result.current.tripletStates.every((t) => t.guesses.length === 0)).toBe(true);
    expect(result.current.gameStatus).toBe('playing');
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(play('2026-12-05').result.current.gameStatus).toBe('playing');
  });

  it('persists the recorded flag so end-of-game effects run once', () => {
    const date = '2026-12-04';
    const first = play(date);
    puzzles[date].triplets.forEach((t, i) => guess(first.result, i, t.answer));
    expect(first.result.current.recorded).toBe(false);
    act(() => first.result.current.markRecorded());
    first.unmount();
    const { result } = play(date);
    expect(result.current).toMatchObject({ gameStatus: 'done', recorded: true });
  });

  it('rolls over to a fresh board when the day changes with the tab open', () => {
    const { result } = play('2026-12-04');
    puzzles['2026-12-04'].triplets.forEach((t, i) => guess(result, i, t.answer));
    act(() => result.current.markRecorded());
    expect(result.current.gameStatus).toBe('done');

    window.history.replaceState(null, '', '/?date=2026-12-05');
    act(() => { document.dispatchEvent(new Event('visibilitychange')); });

    expect(result.current.dateKey).toBe('2026-12-05');
    expect(result.current.hasKnot).toBe(true);
    expect(result.current).toMatchObject({ gameStatus: 'playing', recorded: false, solvedCount: 0, activeIdx: 0, elapsedSecondsAtWin: null });
    expect(result.current.tripletStates.every((t) => t.guesses.length === 0)).toBe(true);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toMatchObject({ dateKey: '2026-12-05', gameStatus: 'playing' });
  });
});
