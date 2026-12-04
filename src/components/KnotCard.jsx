import { useState, useEffect, useRef } from 'react';
import { IconXSmall } from './Icons';
import styles from './KnotCard.module.css';

// The finale: the 3 strand answers are the clues. Three ropes (one per
// strand, in its slot color) run down into the card; each goes solid when
// its strand resolves, and they tie into a knot when the Knot is solved.
const ROPE_X = [16.7, 50, 83.3];

function Ropes({ tripletStates }) {
  return (
    <svg className={styles.ropes} viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      {ROPE_X.map((x, i) => {
        const t = tripletStates[i];
        const cls = t.solved ? styles.ropeSolved : t.failed ? styles.ropeMissed : styles.ropeLoose;
        return (
          <path
            key={i}
            className={`${styles.rope} ${styles[`rope${i}`]} ${cls}`}
            d={`M ${x} 0 C ${x} 20, 50 18, 50 40`}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

function KnotGlyph({ tied }) {
  return (
    <svg className={`${styles.glyph} ${tied ? styles.glyphTied : ''}`} viewBox="0 0 40 40" aria-hidden="true">
      <path className={styles.glyph0} d="M6 8 C 14 14, 26 30, 34 32" />
      <path className={styles.glyph1} d="M20 4 C 20 14, 10 22, 14 28 C 18 34, 28 26, 20 36" />
      <path className={styles.glyph2} d="M34 8 C 26 14, 14 30, 6 32" />
      <circle className={styles.glyphCore} cx="20" cy="20" r="5" />
    </svg>
  );
}

export default function KnotCard({
  knot,
  tripletStates,
  triplets,
  knotState,
  isActive,
  isShaking,
  isOpen,
  onSubmit,
  maxGuesses,
}) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);
  const resolved = knotState.solved || knotState.failed;
  const remaining = tripletStates.filter((t) => !t.solved && !t.failed).length;

  useEffect(() => {
    if (isActive) setTimeout(() => inputRef.current?.focus(), 50);
  }, [isActive]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSubmit(inputValue.trim());
    setInputValue('');
  };

  const status = knotState.solved ? styles.solved : knotState.failed ? styles.failed : isOpen ? styles.open : styles.locked;
  const wrongGuesses = knotState.guesses.filter((_, i) => !(knotState.solved && i === knotState.guesses.length - 1));

  return (
    <div className={styles.wrap}>
      <Ropes tripletStates={tripletStates} />
      <div className={`${styles.card} ${status} ${isShaking ? styles.shaking : ''}`}>
        <div className={styles.head}>
          <KnotGlyph tied={knotState.solved} />
          <div>
            <p className={styles.title}>The Knot</p>
            <p className={styles.sub}>
              {knotState.solved
                ? 'Tied!'
                : knotState.failed
                ? 'Came undone'
                : isOpen
                ? 'Find the word that follows all three answers'
                : `Solve ${remaining} more strand${remaining === 1 ? '' : 's'} to unlock`}
            </p>
          </div>
        </div>

        <div className={styles.clues}>
          {triplets.map((t, i) => {
            const ts = tripletStates[i];
            const shown = ts.solved || (ts.failed && resolved);
            return (
              <span
                key={i}
                className={`${styles.clue} ${styles[`slot${i}`]} ${shown ? '' : styles.clueHidden} ${ts.failed ? styles.clueMissed : ''}`}
              >
                {shown ? t.answer : '?'}
              </span>
            );
          })}
          <span className={styles.plus}>+</span>
          <span className={styles.blank}>{resolved ? knot : '?'}</span>
        </div>

        {resolved && (
          <div className={styles.compounds}>
            {triplets.map((t) => (
              <span key={t.answer} className={styles.compound}>{t.answer}{knot}</span>
            ))}
          </div>
        )}

        {isOpen && (
          <>
            {wrongGuesses.length > 0 && (
              <div className={styles.wrongGuesses}>
                {wrongGuesses.map((g, i) => (
                  <span key={i} className={styles.wrongGuess}><IconXSmall /> {g}</span>
                ))}
              </div>
            )}
            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                className={styles.input}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Tie the knot…"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck="false"
              />
              <button type="submit" className={styles.submitBtn} disabled={!inputValue.trim()}>
                Guess {knotState.guesses.length + 1}/{maxGuesses}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
