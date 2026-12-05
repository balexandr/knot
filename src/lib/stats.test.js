import { describe, it, expect } from 'vitest';
import { defaultStats, parseStats, expireStreak, isConsecutiveDay, applyGameResult, winPercent } from './stats';

describe('parseStats', () => {
  it('defaults when missing or corrupt', () => {
    expect(parseStats(null)).toEqual(defaultStats());
    expect(parseStats('{bad')).toEqual(defaultStats());
  });

  it('merges old saves over defaults, distribution included', () => {
    const old = { gamesPlayed: 5, gamesWon: 4, distribution: { 3: 4, 1: 1 } };
    const s = parseStats(JSON.stringify(old));
    expect(s.gamesPlayed).toBe(5);
    expect(s.maxStreak).toBe(0);
    expect(s.distribution).toEqual({ 0: 0, 1: 1, 2: 0, 3: 4, 4: 0 });
  });
});

describe('parseStats on corrupt data', () => {
  it('falls back per field instead of crashing', () => {
    expect(parseStats('null')).toEqual(defaultStats());
    expect(parseStats('42')).toEqual(defaultStats());
    const s = parseStats(JSON.stringify({
      gamesPlayed: 'x', gamesWon: 2, currentStreak: -1, maxStreak: null,
      distribution: { 2: 'lots', 3: 1, junk: 9 }, lastCompletedDate: 7,
    }));
    expect(s).toEqual({ ...defaultStats(), gamesWon: 2, distribution: { 0: 0, 1: 0, 2: 0, 3: 1, 4: 0 } });
  });
});

describe('expireStreak', () => {
  const s = { ...defaultStats(), currentStreak: 5, maxStreak: 9, lastCompletedDate: '2026-12-03' };

  it('keeps a streak whose last game was today or yesterday', () => {
    expect(expireStreak(s, '2026-12-03')).toBe(s);
    expect(expireStreak(s, '2026-12-04')).toBe(s);
  });

  it('zeroes a stale streak but never touches maxStreak', () => {
    expect(expireStreak(s, '2026-12-05')).toEqual({ ...s, currentStreak: 0, maxStreak: 9 });
  });

  it('is a no-op with no streak', () => {
    const none = defaultStats();
    expect(expireStreak(none, '2027-01-01')).toBe(none);
  });
});

describe('isConsecutiveDay', () => {
  it('is true only for adjacent days', () => {
    expect(isConsecutiveDay('2026-12-04', '2026-12-05')).toBe(true);
    expect(isConsecutiveDay('2026-12-31', '2027-01-01')).toBe(true);
    expect(isConsecutiveDay('2026-12-03', '2026-12-05')).toBe(false);
    expect(isConsecutiveDay('2026-12-05', '2026-12-05')).toBe(false);
    expect(isConsecutiveDay(null, '2026-12-05')).toBe(false);
  });
});

describe('applyGameResult', () => {
  it('records a first win', () => {
    const s = applyGameResult(defaultStats(), '2026-12-05', 4, true);
    expect(s).toMatchObject({ gamesPlayed: 1, gamesWon: 1, currentStreak: 1, maxStreak: 1, lastCompletedDate: '2026-12-05' });
    expect(s.distribution[4]).toBe(1);
  });

  it('ignores a second record for the same day', () => {
    const s = applyGameResult(defaultStats(), '2026-12-05', 4, true);
    expect(applyGameResult(s, '2026-12-05', 0, false)).toBe(s);
  });

  it('extends a streak on consecutive wins and resets after a gap', () => {
    let s = applyGameResult(defaultStats(), '2026-12-04', 3, true);
    s = applyGameResult(s, '2026-12-05', 4, true);
    expect(s).toMatchObject({ currentStreak: 2, maxStreak: 2 });
    s = applyGameResult(s, '2026-12-07', 4, true);
    expect(s).toMatchObject({ currentStreak: 1, maxStreak: 2 });
  });

  it('breaks the streak on a loss but counts the solved pieces', () => {
    let s = applyGameResult(defaultStats(), '2026-12-05', 4, true);
    s = applyGameResult(s, '2026-12-06', 3, false);
    expect(s).toMatchObject({ gamesPlayed: 2, gamesWon: 1, currentStreak: 0, maxStreak: 1 });
    expect(s.distribution[3]).toBe(1);
  });

  it('does not mutate the previous stats', () => {
    const prev = defaultStats();
    applyGameResult(prev, '2026-12-05', 4, true);
    expect(prev).toEqual(defaultStats());
  });
});

describe('winPercent', () => {
  it('rounds and handles zero games', () => {
    expect(winPercent(defaultStats())).toBe(0);
    expect(winPercent({ gamesPlayed: 3, gamesWon: 2 })).toBe(67);
  });
});
