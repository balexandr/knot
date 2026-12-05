// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useStats } from './useStats';

const STATS_KEY = 'knot-stats';
const saved = { gamesPlayed: 10, gamesWon: 8, currentStreak: 4, maxStreak: 6, lastCompletedDate: '2026-12-01' };

beforeEach(() => localStorage.clear());

describe('useStats', () => {
  it('shows and persists 0 for a stale streak, keeping maxStreak', () => {
    localStorage.setItem(STATS_KEY, JSON.stringify(saved));
    const { result } = renderHook(() => useStats('2026-12-04'));
    expect(result.current.stats).toMatchObject({ currentStreak: 0, maxStreak: 6 });
    expect(JSON.parse(localStorage.getItem(STATS_KEY))).toMatchObject({ currentStreak: 0, maxStreak: 6 });
  });

  it('keeps a live streak', () => {
    localStorage.setItem(STATS_KEY, JSON.stringify(saved));
    const { result } = renderHook(() => useStats('2026-12-02'));
    expect(result.current.stats.currentStreak).toBe(4);
  });

  it('survives a corrupt save', () => {
    localStorage.setItem(STATS_KEY, '{oops');
    const { result } = renderHook(() => useStats('2026-12-04'));
    expect(result.current.stats.gamesPlayed).toBe(0);
    expect(result.current.winPct).toBe(0);
  });
});
