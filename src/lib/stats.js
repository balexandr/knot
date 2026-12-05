// Pure stats rules, no React. useStats.js persists them.

export function defaultStats() {
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    distribution: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 },
    lastCompletedDate: null,
  };
}

const count = (v, d) => (Number.isFinite(v) && v >= 0 ? v : d);

// Saved stats merged over defaults. Any field with the wrong type falls back
// to its default, so a corrupt save never breaks the stats screen.
export function parseStats(raw) {
  let parsed;
  try { parsed = JSON.parse(raw); } catch { return defaultStats(); }
  const base = defaultStats();
  if (!parsed || typeof parsed !== 'object') return base;
  const dist = parsed.distribution && typeof parsed.distribution === 'object' ? parsed.distribution : {};
  const distribution = { ...base.distribution };
  for (const [k, v] of Object.entries(dist)) if (/^\d$/.test(k)) distribution[k] = count(v, 0);
  return {
    gamesPlayed: count(parsed.gamesPlayed, 0),
    gamesWon: count(parsed.gamesWon, 0),
    currentStreak: count(parsed.currentStreak, 0),
    maxStreak: count(parsed.maxStreak, 0),
    distribution,
    lastCompletedDate: typeof parsed.lastCompletedDate === 'string' ? parsed.lastCompletedDate : null,
  };
}

const dayNum = (d) => Math.round(Date.parse(`${d}T00:00:00Z`) / 86400000);

// A streak is still alive only if the last game was today or yesterday
// (ET date keys). Otherwise it shows as 0. maxStreak is never touched.
export function expireStreak(stats, todayKey) {
  if (!stats.currentStreak || !stats.lastCompletedDate) return stats;
  if (dayNum(todayKey) - dayNum(stats.lastCompletedDate) <= 1) return stats;
  return { ...stats, currentStreak: 0 };
}

export function isConsecutiveDay(dateA, dateB) {
  if (!dateA || !dateB) return false;
  const diff = Math.abs(new Date(dateB) - new Date(dateA));
  return diff >= 86400000 && diff < 172800000;
}

// solvedCount = pieces solved (strands + Knot). `won` is decided by the
// caller: tying the Knot on knot days, all 3 triplets on older days.
// Returns `prev` unchanged if this date is already recorded.
export function applyGameResult(prev, dateKey, solvedCount, won) {
  if (prev.lastCompletedDate === dateKey) return prev;
  const next = { ...prev, distribution: { ...prev.distribution } };
  next.gamesPlayed += 1;
  next.lastCompletedDate = dateKey;
  next.distribution[solvedCount] = (next.distribution[solvedCount] || 0) + 1;

  if (won) {
    next.gamesWon += 1;
    const continues = isConsecutiveDay(prev.lastCompletedDate, dateKey) || prev.gamesPlayed === 0;
    next.currentStreak = continues ? prev.currentStreak + 1 : 1;
    next.maxStreak = Math.max(next.maxStreak, next.currentStreak);
  } else {
    next.currentStreak = 0;
  }
  return next;
}

export const winPercent = (stats) =>
  stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;
