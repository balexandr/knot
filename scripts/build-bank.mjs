#!/usr/bin/env node
// Builds scripts/knot-bank.json: answer -> list of clue words, where
// CLUE + ANSWER is a real compound word or common phrase and both halves are
// real words on their own (no OOP, no suffix splits like FRIEND+SHIP).
// Sources: Chain Link's and Tandem's hand-checked compound banks
// (vetted-pairs.json), Knot's own published triplets, and hand-written
// entries (knot-hand.txt). knot-cut.txt lists pairs that failed review.
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import puzzles from '../src/data/puzzles.js';

const here = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(here, p), 'utf8');
const cut = new Set(read('knot-cut.txt').trim().split('|'));
const pairs = new Set();
const add = (a, b) => { if (a && b && a !== b && !cut.has(`${a} ${b}`)) pairs.add(`${a} ${b}`); };

for (const p of JSON.parse(read('vetted-pairs.json'))) add(...p.split(' '));
for (const day of Object.values(puzzles)) for (const t of day.triplets) for (const c of t.clues) add(c, t.answer);
for (const line of read('knot-hand.txt').trim().split('\n')) {
  const [answer, clues] = line.split(':');
  for (const c of clues.trim().split(/\s+/)) add(c, answer.trim());
}

const bank = {};
for (const p of pairs) { const [c, a] = p.split(' '); (bank[a] ??= []).push(c); }
for (const a of Object.keys(bank)) bank[a] = [...new Set(bank[a])].sort();
writeFileSync(join(here, 'knot-bank.json'), JSON.stringify(bank, null, 1) + '\n');
const usable = Object.values(bank).filter((c) => c.length >= 5).length;
console.log(`${pairs.size} pairs, ${Object.keys(bank).length} answers, ${usable} with 5+ clues`);
