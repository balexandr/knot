// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, cleanup, act } from '@testing-library/react';
import puzzles from './data/puzzles.js';

const history = vi.hoisted(() => ({ recordHistory: vi.fn() }));
const board = vi.hoisted(() => ({ fetchTodayBoard: vi.fn(async () => ({ rows: [], config: null })) }));
vi.mock('./lib/history', () => history);
vi.mock('./utils/leaderboard', async (orig) => ({ ...(await orig()), ...board }));
vi.mock('./lib/supabase', () => ({ supabase: null, getDeviceId: () => 'me' }));

const { default: App } = await import('./App');

const DATE = '2026-12-04';
const solvedSave = (extra) => JSON.stringify({
  dateKey: DATE,
  tripletStates: puzzles[DATE].triplets.map((t) => ({ solved: true, failed: false, guesses: [t.answer] })),
  gameStatus: 'done',
  elapsedSecondsAtWin: 30,
  ...extra,
});

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  localStorage.setItem('knot-how-to-play-seen', '1');
  window.history.replaceState(null, '', `/?date=${DATE}`);
  history.recordHistory.mockClear();
  board.fetchTodayBoard.mockClear();
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

const mount = async () => {
  const r = render(<App />);
  await act(async () => { vi.advanceTimersByTime(2500); });
  return r;
};

describe('App end-of-game side effects', () => {
  it('run once for a finished game that has not recorded yet, then never on reload', async () => {
    localStorage.setItem('knot-game-state', solvedSave());
    (await mount()).unmount();
    expect(history.recordHistory).toHaveBeenCalledTimes(1);
    expect(board.fetchTodayBoard).toHaveBeenCalledTimes(1);
    expect(JSON.parse(localStorage.getItem('knot-game-state')).recorded).toBe(true);
    expect(JSON.parse(localStorage.getItem('knot-stats')).gamesPlayed).toBe(1);

    await mount();
    expect(history.recordHistory).toHaveBeenCalledTimes(1);
    expect(board.fetchTodayBoard).toHaveBeenCalledTimes(1);
  });

  it('skip a reload of an already-recorded game but still show the result', async () => {
    localStorage.setItem('knot-game-state', solvedSave({ recorded: true }));
    const { container } = await mount();
    expect(history.recordHistory).not.toHaveBeenCalled();
    expect(board.fetchTodayBoard).not.toHaveBeenCalled();
    expect(container.textContent).toMatch(/Share text/);
  });
});
