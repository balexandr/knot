import { describe, it, expect, vi } from 'vitest';

vi.mock('../lib/supabase', () => ({ supabase: null, getDeviceId: () => 'me' }));

const { toLeaderboardScore } = await import('./leaderboardScore');
const { sortRows, wouldQualify, findMyRow, LEADERBOARD_SIZE } = await import('./leaderboard');

const piece = (n) => ({ guesses: Array(n).fill('X') });

describe('toLeaderboardScore', () => {
  it('sums guesses across every piece', () => {
    expect(toLeaderboardScore([piece(1), piece(2), piece(1), piece(3)], null))
      .toEqual({ score: 7, tiebreak: null, scoreDisplay: '7 guesses' });
  });

  it('adds solve time as tiebreak and mm:ss display', () => {
    expect(toLeaderboardScore([piece(1), piece(1), piece(1), piece(1)], 125))
      .toEqual({ score: 4, tiebreak: 125, scoreDisplay: '4 guesses · 02:05' });
  });
});

describe('leaderboard ranking', () => {
  const config = { sort_direction: 'asc', tiebreak_direction: 'asc' };
  const rows = [
    { device_id: 'a', score: 6, tiebreak: 30 },
    { device_id: 'me', score: 4, tiebreak: 90 },
    { device_id: 'b', score: 4, tiebreak: 45 },
  ];

  it('sorts by score then tiebreak', () => {
    expect(sortRows(rows, config).map((r) => r.device_id)).toEqual(['b', 'me', 'a']);
  });

  it('qualifies while the board has room or the score beats enough rows', () => {
    expect(LEADERBOARD_SIZE).toBe(3);
    expect(wouldQualify(12, rows.slice(0, 2), config)).toBe(true);
    expect(wouldQualify(5, rows, config)).toBe(true);
    expect(wouldQualify(7, rows, config)).toBe(false);
  });

  it('finds this device row', () => {
    expect(findMyRow('knot', rows)).toBe(rows[1]);
    expect(findMyRow('knot', rows.slice(0, 1))).toBeNull();
  });
});
