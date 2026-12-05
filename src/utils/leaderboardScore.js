// Knot's leaderboard score: total guesses across every piece (3 strands,
// plus the Knot on knot days), lower is better ('asc' in leaderboard_games).
// App.jsx only offers this on a perfect clear (every piece solved, not just
// resolved). Few possible totals, so ties are common; solve time breaks
// them (also 'asc').
export function toLeaderboardScore(tripletStates, elapsedSeconds) {
  const totalGuesses = tripletStates.reduce((sum, t) => sum + t.guesses.length, 0)
  const guessLabel = `${totalGuesses} guesses`
  if (elapsedSeconds == null) return { score: totalGuesses, tiebreak: null, scoreDisplay: guessLabel }
  const mm = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0')
  const ss = String(elapsedSeconds % 60).padStart(2, '0')
  return { score: totalGuesses, tiebreak: elapsedSeconds, scoreDisplay: `${guessLabel} · ${mm}:${ss}` }
}
