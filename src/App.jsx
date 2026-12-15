import { useState, useEffect, useRef } from 'react';
import { useGameState } from './hooks/useGameState';
import { useStats } from './hooks/useStats';
import TripletCard from './components/TripletCard';
import KnotCard from './components/KnotCard';
import ResultScreen from './components/ResultScreen';
import HowToPlay from './components/HowToPlay';
import StatsScreen from './components/StatsScreen';
import LeaderboardPanel from './components/LeaderboardPanel';
import styles from './App.module.css';
import { NoodleLogoIcon } from './components/NoodleLogo';
import { GameLogo } from './components/GameLogo';
import { recordTodayShare, getCompletedTodayCount, buildShareAllText, copyToClipboard, TOTAL_GAMES } from './utils/shareAll';
import { toLeaderboardScore } from './utils/leaderboardScore';
import { fetchTodayBoard, findMyRow, wouldQualify } from './utils/leaderboard';
import { IconCheckmark, IconShare, IconLeaderboard } from './components/Icons';
import { recordHistory } from './lib/history';
import Presence from './components/Presence';
import { haptic } from './utils/haptics';
import BugReport from './components/BugReport';
import { withLink } from './utils/shareLink';
import { useShareAllCard } from './utils/useShareAllCard';

const HOW_TO_PLAY_KEY = 'knot-how-to-play-seen';

export default function App() {
  const {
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
    maxGuesses,
  } = useGameState();

  const { stats, winPct, recordGame } = useStats(dateKey);

  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [shareAllCount, setShareAllCount] = useState(0);
  const [shareAllCopied, setShareAllCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  // Buzz on a wrong guess (Android; iOS skips it while the input has focus).
  useEffect(() => { if (shakingIdx !== null) haptic('error'); }, [shakingIdx]);

  useEffect(() => {
    try {
      if (!localStorage.getItem(HOW_TO_PLAY_KEY)) setShowHowToPlay(true);
    } catch {}
  }, []);

  const dismissHowToPlay = () => {
    setShowHowToPlay(false);
    try { localStorage.setItem(HOW_TO_PLAY_KEY, '1'); } catch {}
  };

  useEffect(() => {
    if (gameStatus !== 'done') return;
    const t = setTimeout(() => setShowResult(true), 600);
    return () => clearTimeout(t);
  }, [gameStatus]);

  // One-time end-of-game side effects. `recorded` is persisted with the
  // game, so a reload of a finished day does not repeat them; the ref also
  // covers StrictMode's double effect run.
  const recordedFor = useRef(null);
  useEffect(() => {
    if (gameStatus !== 'done' || recorded || recordedFor.current === dateKey) return;
    recordedFor.current = dateKey;
    recordGame(dateKey, solvedCount, won);
    recordTodayShare('knot', dateKey, generateShareText());
    const summary = `${solvedCount}/${totalPieces} solved`;
    if (won) recordHistory('knot', 'won', perfect ? toLeaderboardScore(allPieceStates, elapsedSecondsAtWin).scoreDisplay : summary);
    else recordHistory('knot', 'lost', summary);
    haptic(won ? 'success' : 'error');
    markRecorded();
  }, [gameStatus, recorded]);

  // Auto-opens the leaderboard (initials prompt included) a beat after a
  // qualifying perfect clear (every piece solved, Knot included on knot
  // days), only right after finishing, not on a reload.
  useEffect(() => {
    if (gameStatus !== 'done' || !perfect || recordedFor.current !== dateKey) return;
    const t = setTimeout(() => {
      const pending = toLeaderboardScore(allPieceStates, elapsedSecondsAtWin);
      fetchTodayBoard('knot', dateKey).then((board) => {
        if (!board.config) return;
        if (findMyRow('knot', board.rows)) return;
        if (wouldQualify(pending.score, board.rows, board.config)) setShowLeaderboard(true);
      });
    }, 2000);
    return () => clearTimeout(t);
  }, [gameStatus]);

  // Day rolled over with the tab open: close the old day's panels.
  useEffect(() => {
    setShowResult(false);
    setShowLeaderboard(false);
  }, [dateKey]);

  useEffect(() => {
    setShareAllCount(getCompletedTodayCount(dateKey));
  }, [gameStatus, dateKey]);

  const shareAllCard = useShareAllCard(dateKey, shareAllCount);
  const handleShareAll = async () => {
    if (await shareAllCard.share()) return;
    const text = buildShareAllText(dateKey);
    if (!text) return;
    if (navigator.share) {
      try { await navigator.share({ text: withLink(text) }); return; } catch {}
    }
    await copyToClipboard(text);
    setShareAllCopied(true);
    setTimeout(() => setShareAllCopied(false), 2500);
  };

  const footer = (
    <footer className={styles.footer}>
      <a href="https://noodlegames.co" target="_blank" rel="noopener noreferrer" className={styles.footerLogo}>
        <NoodleLogoIcon size={18} /> NoodleGames
      </a>
      {shareAllCount > 0 && (
        <button
          className={`${styles.footerShareAll} ${shareAllCopied ? styles.copied : ''}`}
          onClick={handleShareAll}
        >
          {shareAllCopied
            ? <><IconCheckmark size={13} /> Copied</>
            : <><IconShare size={13} /> Share all completed ({shareAllCount}/{TOTAL_GAMES})</>}
        </button>
      )}
      <BugReport game="Knot" />
      <a href="https://noodlegames.co/privacy" target="_blank" rel="noopener noreferrer" className={styles.footerPrivacy}>Privacy Policy</a>
      <span className={styles.footerCopy}>© {currentYear} NoodleGames.co</span>
    </footer>
  );

  const logo = (
    <h1 className={styles.logo}>
      <GameLogo />
      <span className={styles.logoKnot}>Knot</span>
    </h1>
  );

  if (!initialized) return null;

  if (!puzzle) {
    return (
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>{logo}</div>
        </header>
        <div className={styles.noPuzzle}>
          <p>No puzzle for today yet.</p>
          <p className={styles.muted}>Check back tomorrow!</p>
        </div>
        {footer}
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          {logo}
          {puzzleNumber > 0 && <span className={styles.puzzleNumber}>#{puzzleNumber}</span>}
        </div>
        <div className={styles.headerRight}>
          <button className={styles.iconButton} onClick={() => setShowLeaderboard(true)} aria-label="Leaderboard">
            <IconLeaderboard size={20} />
          </button>
          <button className={styles.iconButton} onClick={() => setShowStats(true)} aria-label="Statistics">
            <svg className={styles.statsIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M4 20H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="6" y="11" width="2.8" height="7" rx="1" fill="currentColor" />
              <rect x="10.6" y="7" width="2.8" height="11" rx="1" fill="currentColor" opacity="0.9" />
              <rect x="15.2" y="4" width="2.8" height="14" rx="1" fill="currentColor" opacity="0.8" />
            </svg>
          </button>
          <button className={styles.iconButton} onClick={() => setShowHowToPlay(true)} aria-label="How to play">?</button>
        </div>
      </header>

      <main className={styles.main}>
        <p className={styles.prompt}>
          {hasKnot ? 'Solve 3 strands, then tie the knot' : 'Find the word that follows all three'}
        </p>

        <div className={styles.triplets}>
          {puzzle.triplets.map((triplet, i) => (
            <TripletCard
              key={i}
              triplet={triplet}
              tState={tripletStates[i]}
              isActive={activeIdx === i}
              isShaking={shakingIdx === i}
              onSubmit={(text) => submitGuess(text, i)}
              onSelect={() => selectTriplet(i)}
              maxGuesses={maxGuesses}
              slotIndex={i}
              hideMissed={hasKnot && gameStatus === 'playing'}
            />
          ))}
        </div>

        {hasKnot && (
          <KnotCard
            knot={puzzle.knot}
            triplets={puzzle.triplets}
            tripletStates={tripletStates}
            knotState={knotState}
            isActive={activeIdx === knotIdx}
            isShaking={shakingIdx === knotIdx}
            isOpen={knotOpen && gameStatus === 'playing'}
            onSubmit={submitKnotGuess}
            maxGuesses={maxGuesses}
          />
        )}

        {gameStatus === 'done' && !showResult && (
          <button className={styles.showResultBtn} onClick={() => setShowResult(true)}>
            See results
          </button>
        )}
      </main>

      <Presence show={showResult}>{() => (
        <ResultScreen
          puzzle={puzzle}
          tripletStates={tripletStates}
          knotState={knotState}
          hasKnot={hasKnot}
          puzzleNumber={puzzleNumber}
          solvedCount={solvedCount}
          totalPieces={totalPieces}
          won={won}
          perfect={perfect}
          generateShareText={generateShareText}
          stats={stats}
          winPct={winPct}
          onDismiss={() => setShowResult(false)}
          onViewLeaderboard={() => setShowLeaderboard(true)}
        />
      )}</Presence>

      <Presence show={showHowToPlay}>{() => <HowToPlay hasKnot={hasKnot} onClose={dismissHowToPlay} />}</Presence>
      <Presence show={showStats}>{() => <StatsScreen stats={stats} winPct={winPct} onClose={() => setShowStats(false)} />}</Presence>
      <Presence show={showLeaderboard}>{() => (
        <LeaderboardPanel
          dateKey={dateKey}
          pendingScore={
            gameStatus === 'done' && perfect
              ? toLeaderboardScore(allPieceStates, elapsedSecondsAtWin)
              : null
          }
          onClose={() => setShowLeaderboard(false)}
        />
      )}</Presence>

      {footer}
    </div>
  );
}
