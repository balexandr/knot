#!/usr/bin/env node
// Appends Knot puzzles to src/data/puzzles.js from scripts/knot-bank.json.
// Existing dates are kept exactly as they are (they may have been played).
//
// Each day gets 3 triplets (3 clues + the answer that follows all of them).
// Rules, all enforced here and re-checked by scripts/validate.mjs:
// - Unambiguous: no OTHER answer in the bank fits all three clues.
// - Tricky, not unfair: "decoys" = other answers that fit 2 of the 3 clues.
//   The day runs from fewest decoys (warm-up) to most (the one that fools
//   you), so the obvious guess is a trap without being wrong-by-design.
// - Fresh: an answer rests ANSWER_REST days, a clue+answer pair PAIR_REST
//   days, an exact triplet never repeats; least-used answers go first.
// - Clean day: no word appears twice across the day's 12 words.
// - The Knot (meta answer): every day also gets `knot`, a word that
//   follows all 3 triplet answers (answer + knot in the bank). Unambiguous,
//   rests KNOT_REST days, least-used first. See GAME_DESIGN.md.
// Usage: node scripts/generate-puzzles.mjs --to=YYYY-MM-DD [--from=YYYY-MM-DD]
//   --from drops and rebuilds every day on/after that date (future days only!).
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import puzzles from '../src/data/puzzles.js';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, '..', 'src', 'data', 'puzzles.js');
const bank = JSON.parse(readFileSync(join(here, 'knot-bank.json'), 'utf8'));
const ANSWER_REST = 120;
const PAIR_REST = 365;
const CLUE_REST = 3; // a clue word skips the next few days entirely
const MIN_CLUES = 3;
const KNOT_REST = 90;
const RELAX_STEPS = 8;

const toArg = process.argv.find((a) => a.startsWith('--to='));
if (!toArg) throw new Error('--to=YYYY-MM-DD is required');
const TO = toArg.slice(5);
const fromArg = process.argv.find((a) => a.startsWith('--from='));
const FROM = fromArg ? fromArg.slice(7) : null;
if (FROM) for (const d of Object.keys(puzzles)) if (d >= FROM) delete puzzles[d];

function mulberry32(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const seedOf = (s) => [...s].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 7);
const dayNum = (d) => Math.floor(Date.parse(`${d}T00:00:00Z`) / 86400000);

const fits = new Map(); // clue -> Set(answers)
for (const [a, clues] of Object.entries(bank)) for (const c of clues) {
  if (!fits.has(c)) fits.set(c, new Set());
  fits.get(c).add(a);
}
const answers = Object.keys(bank).filter((a) => bank[a].length >= MIN_CLUES);

function otherAnswers(clues, answer, need) {
  const counts = new Map();
  for (const c of clues) for (const b of fits.get(c) || []) if (b !== answer) counts.set(b, (counts.get(b) || 0) + 1);
  return [...counts.values()].filter((n) => n >= need).length;
}

// Memory from every existing day.
const lastKnot = new Map(), knotUses = new Map();
const lastAnswer = new Map(), lastPair = new Map(), lastClue = new Map(), uses = new Map(), seenTriplet = new Set();
const tripletKey = (clues, a) => `${[...clues].sort().join(',')}>${a}`;
function record(day, dn) {
  if (day.knot) {
    lastKnot.set(day.knot, dn);
    knotUses.set(day.knot, (knotUses.get(day.knot) || 0) + 1);
    for (const t of day.triplets) lastPair.set(`${t.answer}>${day.knot}`, dn);
  }
  for (const t of day.triplets) {
    lastAnswer.set(t.answer, dn);
    uses.set(t.answer, (uses.get(t.answer) || 0) + 1);
    seenTriplet.add(tripletKey(t.clues, t.answer));
    for (const c of t.clues) { lastPair.set(`${c}>${t.answer}`, dn); lastClue.set(c, dn); }
  }
}
for (const d of Object.keys(puzzles).sort()) record(puzzles[d], dayNum(d));

const answerSet = new Set(answers);

// One strand: the trickiest unambiguous clue set for answer `a`, or null.
function pickClues(a, dn, rng, used, pRest) {
  const pool = bank[a].filter((c) => !used.has(c) && c !== a
    && !(dn - (lastPair.get(`${c}>${a}`) ?? -1e9) < pRest)
    && !(dn - (lastClue.get(c) ?? -1e9) < CLUE_REST));
  if (pool.length < 3) return null;
  let best = null;
  // Freshest clue+answer pairs first; widen the pool only when needed.
  const fresh = pool.map((c) => [c, (lastPair.get(`${c}>${a}`) ?? -1e9) + rng() * 10])
    .sort((p, q) => p[1] - q[1]).map((p) => p[0]);
  for (let tries = 0; tries < 40; tries++) {
    const top = fresh.slice(0, Math.min(fresh.length, 3 + Math.floor(tries / 4)));
    const pick = [...top].sort(() => rng() - 0.5).slice(0, 3);
    if (new Set(pick).size < 3) continue;
    if (seenTriplet.has(tripletKey(pick, a))) continue;
    if (otherAnswers(pick, a, 3) > 0) continue; // ambiguous
    const decoys = otherAnswers(pick, a, 2);
    if (!best || decoys > best.decoys) best = { clues: pick, decoys };
  }
  return best;
}

function buildDay(dateKey) {
  const dn = dayNum(dateKey);
  const rng = mulberry32(seedOf(dateKey));
  // Rests are targets: each relax step shortens them until the day builds.
  // Within a step, the longest-unused knots and strands are tried first.
  for (let relax = 0; relax <= RELAX_STEPS; relax++) {
    const f = 1 - relax / RELAX_STEPS;
    const aRest = Math.floor(ANSWER_REST * f);
    const pRest = Math.floor(PAIR_REST * f);
    const kRest = Math.floor(KNOT_REST * f);
    const restedA = (a) => dn - (lastAnswer.get(a) ?? -1e9) < aRest;
    const restedP = (c, a) => dn - (lastPair.get(`${c}>${a}`) ?? -1e9) < pRest;
    // Knot candidates, least-used first, shuffled within ties.
    const knots = Object.keys(bank)
      .filter((x) => !(dn - (lastKnot.get(x) ?? -1e9) < kRest) && !restedA(x))
      .map((x) => ({ x, strands: bank[x].filter((s) => answerSet.has(s) && s !== x && !restedA(s) && !restedP(s, x)) }))
      .filter((k) => k.strands.length >= 3)
      .map((k) => ({ ...k, k: (lastKnot.get(k.x) ?? -1e9) + (knotUses.get(k.x) || 0) * 30 + rng() * 20 }))
      .sort((p, q) => p.k - q.k);
    const age = (a) => (lastAnswer.get(a) ?? -1e9) + rng() * 10;
    for (const { x, strands } of knots.slice(0, 40)) {
      const fresh = [...strands].map((a) => [a, age(a)]).sort((p, q) => p[1] - q[1]).map((p) => p[0]);
      for (let tries = 0; tries < 30; tries++) {
        const top = fresh.slice(0, Math.min(fresh.length, 3 + Math.floor(tries / 3)));
        const trio = [...top].sort(() => rng() - 0.5).slice(0, 3);
        if (otherAnswers(trio, x, 3) > 0) continue; // knot ambiguous
        const used = new Set([x, ...trio]);
        const picks = [];
        for (const a of trio) {
          const best = pickClues(a, dn, rng, used, pRest);
          if (!best) break;
          picks.push({ clues: best.clues, answer: a, decoys: best.decoys });
          best.clues.forEach((c) => used.add(c));
        }
        if (picks.length !== 3) continue;
        picks.sort((p, q) => p.decoys - q.decoys);
        return { triplets: picks.map(({ clues, answer }) => ({ clues, answer })), knot: x };
      }
    }
  }
  throw new Error(`Could not build ${dateKey}`);
}

const last = Object.keys(puzzles).sort().at(-1);
const out = { ...puzzles };
let added = 0;
for (let dn = dayNum(last) + 1; dn <= dayNum(TO); dn++) {
  const dateKey = new Date(dn * 86400000).toISOString().slice(0, 10);
  out[dateKey] = buildDay(dateKey);
  record(out[dateKey], dn);
  added++;
}

const header = readFileSync(OUT, 'utf8').split('const puzzles = {')[0];
const body = Object.keys(out).sort().map((d) => {
  const lines = out[d].triplets.map((t) =>
    `      { clues: [${t.clues.map((c) => `'${c}'`).join(', ')}], answer: '${t.answer}' },`);
  const knot = out[d].knot ? `\n    knot: '${out[d].knot}',` : '';
  return `  '${d}': {\n    triplets: [\n${lines.join('\n')}\n    ],${knot}\n  },`;
}).join('\n');
writeFileSync(OUT, `${header}const puzzles = {\n${body}\n};\n\nexport default puzzles;\n`);
console.log(`Added ${added} days (${new Date((dayNum(last) + 1) * 86400000).toISOString().slice(0, 10)} to ${TO})`);
