import { useState, useCallback, useEffect, useRef } from 'react';
import puzzles from '../data/puzzles.js';
import {
  MAX_GUESSES, easternDateKey, msUntilNextEtMidnight, puzzleNumberFor, freshPiece, freshPieces, resolved,
  firstUnresolvedIdx, isDone, applyGuess, applyStrandGuess, countSolved, buildShareText, parseSavedState,
} from '../lib/game';

const STORAGE_KEY = 'knot-game-state';

function getTodayKey() {
  if (import.meta.env.DEV) {
    const d = new URLSearchParams(window.location.search).get('date');
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  }
  return easternDateKey();
}

function loadState(dateKey, tripletCount) {
  try { return parseSavedState(localStorage.getItem(STORAGE_KEY), dateKey, tripletCount); } catch { return null; }
}

function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

// Re-renders at ET midnight (and when the tab comes back into view) so a
// page left open rolls over to the new day's puzzle.
function useTodayKey() {
  const [dateKey, setDateKey] = useState(getTodayKey);
  useEffect(() => {
    const sync = () => setDateKey(getTodayKey());
    const timer = setTimeout(sync, msUntilNextEtMidnight() + 1000);
    document.addEventListener('visibilitychange', sync);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', sync); };
  }, [dateKey]);
  return dateKey;
}

export function useGameState() {
  const dateKey = useTodayKey();
  const puzzle = puzzles[dateKey] || null;
  const puzzleNumber = puzzleNumberFor(dateKey);
  const hasKnot = !!puzzle?.knot;
  const knotIdx = puzzle ? puzzle.triplets.length : -1; // activeIdx/shakingIdx value for the Knot

  const [tripletStates, setTripletStates] = useState(() =>
    puzzle ? freshPieces(puzzle.triplets.length) : []
  );
  const [knotState, setKnotState] = useState(freshPiece);
  const [gameStatus, setGameStatus] = useState('playing');
  const [initialized, setInitialized] = useState(false);
  const [shakingIdx, setShakingIdx] = useState(null);
  // Leaderboard tiebreak: solve time, read back only at the instant of a
  // perfect clear (see toLeaderboardScore's own comment on why this needs
  // a tiebreak at all). Restarts on a reload mid-puzzle, persisted once a
  // perfect clear happens so a later reload keeps the real time.
  const startTimeRef = useRef(null);
  const [elapsedSecondsAtWin, setElapsedSecondsAtWin] = useState(null);
  // True once App has run the one-time end-of-game side effects (stats,
  // history, Share All cookie, leaderboard auto-open), so a reload skips them.
  const [recorded, setRecorded] = useState(false);
  // Which triplet is currently open for guessing. Defaults to the first
  // unsolved one, but the player can freely tap into any other unresolved
  // triplet instead; solving order is never enforced.
  const [activeIdx, setActiveIdxState] = useState(puzzle ? 0 : null);

  useEffect(() => {
    if (!puzzle) { setInitialized(true); return; }
    // No save (first visit, or the day rolled over with the tab open)
    // means a fresh board for this puzzle.
    const saved = loadState(dateKey, puzzle.triplets.length) ?? {
      tripletStates: freshPieces(puzzle.triplets.length),
      knotState: freshPiece(),
      gameStatus: 'playing',
      elapsedSecondsAtWin: null,
      recorded: false,
    };
    setTripletStates(saved.tripletStates);
    setKnotState(saved.knotState);
    setGameStatus(saved.gameStatus);
    setActiveIdxState(firstUnresolvedIdx(saved.tripletStates));
    setElapsedSecondsAtWin(saved.elapsedSecondsAtWin);
    setRecorded(saved.recorded);
    startTimeRef.current = saved.gameStatus === 'playing' ? performance.now() : null;
    setInitialized(true);
  }, [dateKey]);

  const strandsDone = tripletStates.length > 0 && tripletStates.every(resolved);
  const knotOpen = hasKnot && strandsDone && !resolved(knotState);

  // If the triplet the player is currently on gets resolved, hand focus to
  // the next unresolved one as a convenience default (still overridable by
  // clicking any other open triplet). Once every strand is resolved, focus
  // moves to the Knot.
  useEffect(() => {
    if (activeIdx !== null && activeIdx !== knotIdx) {
      const t = tripletStates[activeIdx];
      if (!t || !resolved(t)) return;
    }
    const next = firstUnresolvedIdx(tripletStates);
    const want = next !== null ? next : knotOpen ? knotIdx : null;
    if (want !== activeIdx) setActiveIdxState(want);
  }, [tripletStates, activeIdx, knotOpen]);

  const selectTriplet = useCallback((idx) => {
    if (idx === knotIdx) { if (knotOpen) setActiveIdxState(idx); return; }
    const t = tripletStates[idx];
    if (!t || resolved(t)) return;
    setActiveIdxState(idx);
  }, [tripletStates, knotOpen]);

  useEffect(() => {
    if (!initialized || !puzzle) return;
    saveState({ dateKey, tripletStates, knotState, gameStatus, elapsedSecondsAtWin, recorded });
  }, [tripletStates, knotState, gameStatus, elapsedSecondsAtWin, recorded, initialized]);

  const markRecorded = useCallback(() => setRecorded(true), []);

  const guessResult = (piece, idx) => {
    if (piece.solved) return { result: 'correct' };
    setShakingIdx(idx);
    setTimeout(() => setShakingIdx(null), 500);
    return { result: 'wrong' };
  };

  const finishIfDone = (nextTriplets, nextKnot) => {
    if (!isDone(nextTriplets, nextKnot, hasKnot)) return;
    setGameStatus('done');
    const perfect = nextTriplets.every(t => t.solved) && (!hasKnot || nextKnot.solved);
    if (perfect) {
      setElapsedSecondsAtWin(
        startTimeRef.current ? Math.round((performance.now() - startTimeRef.current) / 1000) : null
      );
    }
  };

  const submitGuess = useCallback((text, tripletIdx) => {
    if (!puzzle || gameStatus !== 'playing') return { result: 'invalid' };
    const tState = tripletStates[tripletIdx];
    if (!tState || resolved(tState)) return { result: 'invalid' };

    const next = applyStrandGuess(tripletStates, knotState, tripletIdx, text, puzzle);
    setTripletStates(next.tripletStates);
    if (next.knotState !== knotState) setKnotState(next.knotState);
    finishIfDone(next.tripletStates, next.knotState);
    return guessResult(next.piece, tripletIdx);
  }, [puzzle, gameStatus, tripletStates, knotState]);

  const submitKnotGuess = useCallback((text) => {
    if (!knotOpen || gameStatus !== 'playing') return { result: 'invalid' };
    const next = applyGuess(knotState, text, puzzle.knot);
    setKnotState(next);
    finishIfDone(tripletStates, next);
    return guessResult(next, knotIdx);
  }, [puzzle, gameStatus, tripletStates, knotState, knotOpen]);

  const generateShareText = useCallback(() => (
    puzzle ? buildShareText({ puzzleNumber, tripletStates, knotState, hasKnot }) : ''
  ), [puzzle, tripletStates, knotState, puzzleNumber]);

  // Pieces = the triplets plus, on knot days, the Knot itself.
  const totalPieces = puzzle ? puzzle.triplets.length + (hasKnot ? 1 : 0) : 0;
  const solvedCount = countSolved(tripletStates, knotState, hasKnot);
  const perfect = solvedCount === totalPieces && totalPieces > 0;
  // Streak/win %: on knot days, tying the Knot is the win.
  const won = hasKnot ? knotState.solved : perfect;
  // Every guessed piece, for the leaderboard's total-guesses score.
  const allPieceStates = hasKnot ? [...tripletStates, knotState] : tripletStates;

  return {
    puzzle,
    puzzleNumber,
    dateKey,
    tripletStates,
    knotState,
    hasKnot,
    knotIdx,
    knotOpen,
    gameStatus,
    initialized,
    shakingIdx,
    activeIdx,
    solvedCount,
    totalPieces,
    perfect,
    won,
    allPieceStates,
    elapsedSecondsAtWin,
    recorded,
    markRecorded,
    submitGuess,
    submitKnotGuess,
    selectTriplet,
    generateShareText,
    maxGuesses: MAX_GUESSES,
  };
}
