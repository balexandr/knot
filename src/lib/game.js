// Pure game rules, no React. useGameState.js wires these into state;
// tests cover them directly. Days with a `knot` (the Meta Knot, see
// GAME_DESIGN.md) add a fourth piece; older days are 3 triplets only.

export const MAX_GUESSES = 3;
export const EPOCH = '2026-07-14'; // puzzle #1 (launch day)

const DAY_MS = 86400000;

export function easternDateKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(date);
}

// Milliseconds from `now` until the next midnight in New York, whatever the
// viewer's own time zone. ET midnight is 04:00 UTC (EDT) or 05:00 UTC (EST).
export function msUntilNextEtMidnight(now = new Date()) {
  const today = easternDateKey(now);
  const [y, m, d] = today.split('-').map(Number);
  for (const utcHour of [4, 5]) {
    const t = Date.UTC(y, m - 1, d + 1, utcHour);
    if (easternDateKey(new Date(t)) !== today && easternDateKey(new Date(t - 1)) === today) return t - now.getTime();
  }
  throw new Error(`No ET midnight found after ${today}`);
}

// Both sides parse as UTC midnight, so DST never shifts the count.
export function puzzleNumberFor(dateKey) {
  return Math.floor((new Date(dateKey) - new Date(EPOCH)) / DAY_MS) + 1;
}

export function normalize(str) {
  return str.toUpperCase().trim().replace(/[^A-Z]/g, '');
}

export const freshPiece = () => ({ solved: false, failed: false, guesses: [] });

export const freshPieces = (count) => Array.from({ length: count }, freshPiece);

export const resolved = (piece) => piece.solved || piece.failed;

export function firstUnresolvedIdx(pieces) {
  const idx = pieces.findIndex((p) => !resolved(p));
  return idx === -1 ? null : idx;
}

// Knot days end when the Knot is resolved; older days when every triplet is.
export function isDone(tripletStates, knotState, hasKnot) {
  return hasKnot ? resolved(knotState) : tripletStates.every(resolved);
}

// One guess against a piece. Caller checks the piece is still open.
export function applyGuess(piece, text, answer) {
  const solved = normalize(text) === normalize(answer);
  const guesses = [...piece.guesses, text];
  return { ...piece, guesses, solved, failed: !solved && guesses.length >= MAX_GUESSES };
}

// A guess on strand `idx`. Missed strands stay hidden from the Knot, so
// missing all 3 leaves it no clues and it comes undone on its own.
export function applyStrandGuess(tripletStates, knotState, idx, text, puzzle) {
  const piece = applyGuess(tripletStates[idx], text, puzzle.triplets[idx].answer);
  const nextTriplets = tripletStates.map((t, i) => (i === idx ? piece : t));
  const knotDies = !!puzzle.knot && nextTriplets.every((t) => t.failed) && !resolved(knotState);
  return { piece, tripletStates: nextTriplets, knotState: knotDies ? { ...knotState, failed: true } : knotState };
}

// 'first' | 'second' | 'third' | 'missed', for result squares and share text.
export function pieceResult(piece) {
  if (piece.failed) return 'missed';
  return ['first', 'second'][piece.guesses.length - 1] ?? 'third';
}

const SHARE_SQUARE = { first: '🟢', second: '🟡', third: '🟠', missed: '🔴' };
const shareSquare = (piece) => SHARE_SQUARE[pieceResult(piece)];

export function countSolved(tripletStates, knotState, hasKnot) {
  return tripletStates.filter((t) => t.solved).length + (hasKnot && knotState.solved ? 1 : 0);
}

export function buildShareText({ puzzleNumber, tripletStates, knotState, hasKnot }) {
  const squares = tripletStates.map(shareSquare).join(' ');
  const solved = countSolved(tripletStates, knotState, hasKnot);
  if (!hasKnot) return `Knot #${puzzleNumber} 🔗 ${solved}/${tripletStates.length}\n${squares}`;
  return `Knot #${puzzleNumber} 🪢 ${solved}/${tripletStates.length + 1}\n${squares} ➜ ${shareSquare(knotState)}`;
}

const isPiece = (p) =>
  !!p && typeof p.solved === 'boolean' && typeof p.failed === 'boolean'
  && Array.isArray(p.guesses) && p.guesses.length <= MAX_GUESSES
  && p.guesses.every((g) => typeof g === 'string');

// Saved game for `dateKey`, or null if missing, stale, corrupt or the wrong
// shape (the caller then starts a fresh game). Saves from before Meta Knot
// have no knotState; they get a fresh one.
export function parseSavedState(raw, dateKey, tripletCount) {
  let saved;
  try { saved = JSON.parse(raw); } catch { return null; }
  if (!saved || typeof saved !== 'object' || saved.dateKey !== dateKey) return null;
  const { tripletStates, knotState = freshPiece(), gameStatus = 'playing', elapsedSecondsAtWin = null } = saved;
  if (!Array.isArray(tripletStates) || tripletStates.length !== tripletCount || !tripletStates.every(isPiece)) return null;
  if (!isPiece(knotState) || !['playing', 'done'].includes(gameStatus)) return null;
  if (elapsedSecondsAtWin !== null && !Number.isFinite(elapsedSecondsAtWin)) return null;
  return { dateKey, tripletStates, knotState, gameStatus, elapsedSecondsAtWin, recorded: saved.recorded === true };
}
