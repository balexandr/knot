import { useState, useCallback, useEffect, useRef } from 'react';
import puzzles from '../data/puzzles.js';

const STORAGE_KEY = 'knot-game-state';
const EPOCH = '2026-07-14';
const MAX_GUESSES = 3;

function getTodayKey() {
  if (import.meta.env.DEV) {
    const d = new URLSearchParams(window.location.search).get('date');
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  }
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
}

function normalize(str) {
  return str.toUpperCase().trim().replace(/[^A-Z]/g, '');
}

const freshPiece = () => ({ solved: false, failed: false, guesses: [] });

function makeFreshTripletStates(count) {
  return Array.from({ length: count }, freshPiece);
}

const resolved = (t) => t.solved || t.failed;

function loadState(dateKey, tripletCount) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (saved.dateKey !== dateKey) return null;
    if (!saved.tripletStates || saved.tripletStates.length !== tripletCount) return null;
    saved.knotState ??= freshPiece();
    return saved;
  } catch { return null; }
}

function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

function firstUnresolvedIdx(tripletStates) {
  const idx = tripletStates.findIndex(t => !t.solved && !t.failed);
  return idx === -1 ? null : idx;
}

// Days with a `knot` (the meta answer, see GAME_DESIGN.md) end when the
// Knot is resolved; older days end when every triplet is.
function isDone(tripletStates, knotState, hasKnot) {
  return hasKnot ? resolved(knotState) : tripletStates.every(resolved);
}

export function useGameState() {
  const dateKey = getTodayKey();
  const puzzle = puzzles[dateKey] || null;
  const puzzleNumber = Math.floor((new Date(dateKey) - new Date(EPOCH)) / 86400000) + 1;
  const hasKnot = !!puzzle?.knot;
  const knotIdx = puzzle ? puzzle.triplets.length : -1; // activeIdx/shakingIdx value for the Knot

  const [tripletStates, setTripletStates] = useState(() =>
    puzzle ? makeFreshTripletStates(puzzle.triplets.length) : []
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
  // Which triplet is currently open for guessing. Defaults to the first
  // unsolved one, but the player can freely tap into any other unresolved
  // triplet instead — solving order is never enforced.
  const [activeIdx, setActiveIdxState] = useState(() =>
    puzzle ? firstUnresolvedIdx(makeFreshTripletStates(puzzle.triplets.length)) : null
  );

  useEffect(() => {
    if (!puzzle) { setInitialized(true); return; }
    const saved = loadState(dateKey, puzzle.triplets.length);
    if (saved) {
      setTripletStates(saved.tripletStates);
      setKnotState(saved.knotState);
      setGameStatus(saved.gameStatus || 'playing');
      setActiveIdxState(firstUnresolvedIdx(saved.tripletStates));
      setElapsedSecondsAtWin(saved.elapsedSecondsAtWin ?? null);
      if ((saved.gameStatus || 'playing') === 'playing') startTimeRef.current = performance.now();
    } else {
      setActiveIdxState(firstUnresolvedIdx(makeFreshTripletStates(puzzle.triplets.length)));
      startTimeRef.current = performance.now();
    }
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
    saveState({ dateKey, tripletStates, knotState, gameStatus, elapsedSecondsAtWin });
  }, [tripletStates, knotState, gameStatus, elapsedSecondsAtWin, initialized]);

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

    const triplet = puzzle.triplets[tripletIdx];
    const tState = tripletStates[tripletIdx];
    if (!tState || tState.solved || tState.failed) return { result: 'invalid' };
    if (tState.guesses.length >= MAX_GUESSES) return { result: 'invalid' };

    const isCorrect = normalize(text) === normalize(triplet.answer);

    setTripletStates(prev => {
      const next = prev.map((t, i) => {
        if (i !== tripletIdx) return t;
        const newGuesses = [...t.guesses, text];
        const failed = !isCorrect && newGuesses.length >= MAX_GUESSES;
        return {
          ...t,
          guesses: newGuesses,
          solved: isCorrect,
          failed,
        };
      });

      // Missed strands stay hidden from the Knot. Miss all 3 and the Knot
      // has no clues left, so it comes undone on its own.
      if (hasKnot && next.every(t => t.failed) && !resolved(knotState)) {
        const deadKnot = { ...knotState, failed: true };
        setKnotState(deadKnot);
        finishIfDone(next, deadKnot);
      } else {
        finishIfDone(next, knotState);
      }
      return next;
    });

    if (!isCorrect) {
      setShakingIdx(tripletIdx);
      setTimeout(() => setShakingIdx(null), 500);
      return { result: 'wrong' };
    }

    return { result: 'correct' };
  }, [puzzle, gameStatus, tripletStates, knotState, hasKnot]);

  const submitKnotGuess = useCallback((text) => {
    if (!knotOpen || gameStatus !== 'playing') return { result: 'invalid' };
    if (knotState.guesses.length >= MAX_GUESSES) return { result: 'invalid' };
    const isCorrect = normalize(text) === normalize(puzzle.knot);
    const guesses = [...knotState.guesses, text];
    const next = { guesses, solved: isCorrect, failed: !isCorrect && guesses.length >= MAX_GUESSES };
    setKnotState(next);
    finishIfDone(tripletStates, next);
    if (!isCorrect) {
      setShakingIdx(knotIdx);
      setTimeout(() => setShakingIdx(null), 500);
      return { result: 'wrong' };
    }
    return { result: 'correct' };
  }, [puzzle, gameStatus, tripletStates, knotState, knotOpen]);

  const generateShareText = useCallback(() => {
    if (!puzzle) return '';
    const square = (t) => {
      if (t.failed) return '🔴';
      const wrong = t.guesses.length - 1;
      if (wrong === 0) return '🟢';
      if (wrong === 1) return '🟡';
      return '🟠';
    };
    const squares = tripletStates.map(square).join(' ');
    if (!hasKnot) {
      const solved = tripletStates.filter(t => t.solved).length;
      return `Knot #${puzzleNumber} 🔗 ${solved}/${puzzle.triplets.length}\n${squares}`;
    }
    return `Knot #${puzzleNumber} 🪢 ${solvedCount}/${totalPieces}\n${squares} ➜ ${square(knotState)}`;
  }, [puzzle, tripletStates, knotState, puzzleNumber]);

  // Pieces = the triplets plus, on knot days, the Knot itself.
  const totalPieces = puzzle ? puzzle.triplets.length + (hasKnot ? 1 : 0) : 0;
  const solvedCount = tripletStates.filter(t => t.solved).length + (hasKnot && knotState.solved ? 1 : 0);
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
    submitGuess,
    submitKnotGuess,
    selectTriplet,
    generateShareText,
    maxGuesses: MAX_GUESSES,
  };
}
