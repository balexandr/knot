import { IconClose, IconResultSquare } from './Icons';
import styles from './HowToPlay.module.css';

// Rules for the puzzle being played: Meta Knot days (`knot` in the data)
// or classic 3-triplet days.
export default function HowToPlay({ hasKnot, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close"><IconClose /></button>
        <h2 className={styles.title}>How to Play</h2>

        <p className={styles.intro}>
          Each day you get 3 {hasKnot ? 'strands' : 'word triplets'}. Find the single word that follows
          all three clues to make a compound word or common phrase.
        </p>

        <div className={styles.example}>
          <div className={styles.exClues}>
            <span className={styles.exClue}>TOOTH</span>
            <span className={styles.exClue}>HAIR</span>
            <span className={styles.exClue}>PAINT</span>
          </div>
          <div className={styles.exArrow}>+</div>
          <div className={styles.exAnswer}>BRUSH</div>
          <div className={styles.exWords}>
            <span>TOOTHBRUSH</span>
            <span>HAIRBRUSH</span>
            <span>PAINTBRUSH</span>
          </div>
        </div>

        {hasKnot && (
          <p className={styles.intro}>
            Then your 3 answers become the clues for <strong>the Knot</strong>.
            Solved SNOW, FIRE and BASE? The Knot is <strong>BALL</strong>:
            SNOWBALL, FIREBALL, BASEBALL.
          </p>
        )}

        {hasKnot ? (
          <ul className={styles.rules}>
            <li>You have <strong>3 guesses</strong> per strand, and 3 for the Knot</li>
            <li>Miss a strand and its Knot clue stays hidden, so solve all 3 for the full Knot</li>
            <li>Tie the Knot to win. Solve all 4 for the leaderboard</li>
            <li>A new puzzle every day</li>
          </ul>
        ) : (
          <ul className={styles.rules}>
            <li>You have <strong>3 guesses</strong> per triplet, in any order</li>
            <li>Solve all 3 to win and make the leaderboard</li>
            <li>A new puzzle every day</li>
          </ul>
        )}

        <div className={styles.legend}>
          <span><IconResultSquare state="first" /> First try</span>
          <span><IconResultSquare state="second" /> Second try</span>
          <span><IconResultSquare state="third" /> Third try</span>
          <span><IconResultSquare state="missed" /> Missed</span>
        </div>

        <button className={styles.playBtn} onClick={onClose}>Got it, let's play</button>
      </div>
    </div>
  );
}
