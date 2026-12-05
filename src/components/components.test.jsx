// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import HowToPlay from './HowToPlay';
import StatsScreen from './StatsScreen';
import { defaultStats } from '../lib/stats';

afterEach(cleanup);

describe('HowToPlay', () => {
  it('explains the Meta Knot on knot days', () => {
    render(<HowToPlay hasKnot onClose={() => {}} />);
    expect(screen.getByText(/Tie the Knot to win/)).toBeTruthy();
    expect(screen.getByText(/Your 3 answers become the Knot's clues/)).toBeTruthy();
  });

  it('explains classic rules, with no Knot, on classic days', () => {
    const { container } = render(<HowToPlay hasKnot={false} onClose={() => {}} />);
    expect(screen.getByText(/Solve all 3 to win/)).toBeTruthy();
    expect(screen.getByText(/One word fits all three/)).toBeTruthy();
    expect(container.textContent).not.toMatch(/Knot/);
  });
});

describe('StatsScreen', () => {
  it('labels distribution rows by pieces solved, not "n/4"', () => {
    const stats = { ...defaultStats(), gamesPlayed: 2, distribution: { 0: 0, 1: 0, 2: 0, 3: 2, 4: 0 } };
    const { container } = render(<StatsScreen stats={stats} winPct={0} onClose={() => {}} />);
    expect(container.textContent).not.toMatch(/\/4/);
    expect(screen.getByText('Pieces Solved')).toBeTruthy();
  });
});
