import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { execFileSync } from 'child_process';
import puzzles from './puzzles.js';
import { puzzleNumberFor } from '../lib/game';

const META_KNOT_START = '2026-12-05';
const bank = JSON.parse(readFileSync(new URL('../../scripts/knot-bank.json', import.meta.url), 'utf8'));
const inBank = (clue, answer) => bank[answer]?.includes(clue) ?? false;
const dates = Object.keys(puzzles).sort();
const WORD = /^[A-Z]+$/;
const nextDay = (d) => new Date(Date.parse(`${d}T00:00:00Z`) + 86400000).toISOString().slice(0, 10);

describe('puzzle data', () => {
  it('covers every day with no gaps, through launch day and Meta Knot start', () => {
    expect(dates[0]).toBe('2026-06-30');
    for (let i = 1; i < dates.length; i++) expect(dates[i]).toBe(nextDay(dates[i - 1]));
    expect(dates).toContain('2026-07-14');
    expect(puzzleNumberFor('2026-07-14')).toBe(1);
    expect(dates).toContain(META_KNOT_START);
  });

  it('every day has 3 well-formed triplets', () => {
    for (const d of dates) {
      const { triplets } = puzzles[d];
      expect(triplets, d).toHaveLength(3);
      for (const t of triplets) {
        expect(t.clues, d).toHaveLength(3);
        expect(new Set(t.clues).size, d).toBe(3);
        for (const w of [...t.clues, t.answer]) expect(w, d).toMatch(WORD);
        expect(t.clues, d).not.toContain(t.answer);
      }
    }
  });

  it('only days from Meta Knot start on have a knot', () => {
    for (const d of dates) {
      if (d < META_KNOT_START) expect(puzzles[d].knot, d).toBeUndefined();
      else expect(puzzles[d].knot, d).toMatch(WORD);
    }
  });

  it('Meta Knot days use only bank pairs and 13 distinct words', () => {
    for (const d of dates.filter((x) => x >= META_KNOT_START)) {
      const { triplets, knot } = puzzles[d];
      const words = [...triplets.flatMap((t) => [...t.clues, t.answer]), knot];
      expect(new Set(words).size, d).toBe(13);
      for (const t of triplets) {
        for (const c of t.clues) expect(inBank(c, t.answer), `${d} ${c}+${t.answer}`).toBe(true);
        expect(inBank(t.answer, knot), `${d} ${t.answer}+${knot}`).toBe(true);
      }
    }
  });

  it('passes the generator validator (unambiguous answers, rests, no repeats)', () => {
    expect(() => execFileSync('node', ['scripts/validate.mjs', `--from=${META_KNOT_START}`], { stdio: 'pipe' })).not.toThrow();
  });
});
