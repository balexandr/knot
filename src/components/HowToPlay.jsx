import { IconClose, IconCheckmark } from './Icons';
import Tutorial from './Tutorial';
import styles from './HowToPlay.module.css';

// One answer completes all three clues.
function OneWord() {
  return (
    <div className={styles.stack}>
      {['TOOTH', 'HAIR', 'PAINT'].map((clue, i) => (
        <div key={clue} className={styles.line}>
          <span className={styles.chip}>{clue}</span>
          <span className={styles.suffix} style={{ '--d': `${0.5 + i * 0.3}s` }}>BRUSH</span>
        </div>
      ))}
    </div>
  );
}

// The three strand answers pull together into the Knot.
function TieKnot() {
  return (
    <div className={styles.tie}>
      <div className={styles.answers}>
        {['SNOW', 'FIRE', 'BASE'].map((a, i) => (
          <span key={a} className={`${styles.chip} ${styles.solvedChip}`} style={{ '--i': i - 1 }}>{a}</span>
        ))}
      </div>
      <span className={styles.knot}>BALL</span>
    </div>
  );
}

// Miss, miss, hit.
function Guesses() {
  const rows = [
    { word: 'COMB', ok: false },
    { word: 'PAINT', ok: false },
    { word: 'BRUSH', ok: true },
  ];
  return (
    <div className={styles.stack}>
      {rows.map((g, i) => (
        <div key={g.word} className={`${styles.guess} ${g.ok ? styles.hit : styles.miss}`} style={{ '--d': `${0.3 + i * 0.7}s` }}>
          <span>{g.word}</span>
          <span className={styles.mark}>{g.ok ? <IconCheckmark size={14} /> : <IconClose size={12} />}</span>
        </div>
      ))}
    </div>
  );
}

// Rules for the puzzle being played: Meta Knot days (`knot` in the data)
// or classic 3-triplet days.
export default function HowToPlay({ hasKnot, onClose }) {
  const cards = [
    { demo: <OneWord />, title: 'One word fits all three', text: 'Find the word that follows every clue.' },
    hasKnot && { demo: <TieKnot />, title: 'Tie the Knot', text: "Your 3 answers become the Knot's clues." },
    {
      demo: <Guesses />,
      title: 'Three guesses each',
      text: hasKnot ? 'Tie the Knot to win. Solve all 4 for the leaderboard.' : 'Solve all 3 to win.',
    },
  ].filter(Boolean);
  return <Tutorial cards={cards} onClose={onClose} />;
}
