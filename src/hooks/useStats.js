import { useState, useCallback, useEffect } from 'react';
import { syncStats, mergeStats } from '../lib/statsSync';
import { parseStats, applyGameResult, expireStreak, winPercent } from '../lib/stats';

const STATS_KEY = 'knot-stats';

function loadStats() {
  try { return parseStats(localStorage.getItem(STATS_KEY)); } catch { return parseStats(null); }
}

function saveStats(stats) {
  try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch {}
}

// todayKey (ET date) lets a dead streak show as 0, on load and at midnight.
export function useStats(todayKey) {
  const [stats, setStats] = useState(loadStats);

  useEffect(() => {
    setStats((prev) => {
      const next = expireStreak(prev, todayKey);
      if (next !== prev) saveStats(next);
      return next;
    });
  }, [todayKey]);

  // Signed in: fold in this game's account history so streaks follow the
  // player across devices (hub STATS_SYNC_DESIGN.md).
  useEffect(() => {
    let live = true;
    syncStats('knot').then((server) => {
      if (!live || !server) return;
      setStats((prev) => {
        const next = mergeStats(prev, server);
        if (next !== prev) saveStats(next);
        return next;
      });
    });
    return () => { live = false; };
  }, []);

  const recordGame = useCallback((dateKey, solvedCount, won) => {
    setStats((prev) => {
      const next = applyGameResult(prev, dateKey, solvedCount, won);
      if (next !== prev) saveStats(next);
      return next;
    });
  }, []);

  return { stats, winPct: winPercent(stats), recordGame };
}
