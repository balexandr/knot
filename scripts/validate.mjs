#!/usr/bin/env node
// Checks every puzzle from --from on (default 2026-12-05, the first Meta
// Knot day) against the generator's rules, and optionally that earlier days
// match a saved copy.
// Usage: node scripts/validate.mjs [--from=YYYY-MM-DD] [--before=path/to/old/puzzles.js]
import { readFileSync } from 'fs';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, join, resolve } from 'path';
import puzzles from '../src/data/puzzles.js';

const here = dirname(fileURLToPath(import.meta.url));
const bank = JSON.parse(readFileSync(join(here, 'knot-bank.json'), 'utf8'));
const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || '').split('=')[1] || d;
const FROM = arg('from', '2026-12-05');
const fits = new Map();
for (const [a, cs] of Object.entries(bank)) for (const c of cs) { if (!fits.has(c)) fits.set(c, new Set()); fits.get(c).add(a); }
const ok = (c, a) => fits.get(c)?.has(a);
const problems = [];
const keys = Object.keys(puzzles).sort();

const beforePath = arg('before');
if (beforePath) {
  const before = (await import(pathToFileURL(resolve(beforePath)).href)).default;
  for (const d of Object.keys(before)) if (d < FROM && JSON.stringify(before[d]) !== JSON.stringify(puzzles[d])) problems.push(`${d} changed`);
  if (Object.keys(before).some((d) => !(d in puzzles))) problems.push('an existing day is missing');
}

const dn = (d) => Math.floor(Date.parse(`${d}T00:00:00Z`) / 86400000);
const lastA = {}, lastP = {}, seenT = new Set();
const lastK = {}, knotCount = new Map();
let kGap = 1e9;
let aGap = 1e9, pGap = 1e9, decoyHist = {}, newDays = 0;
for (const d of keys) {
  const day = puzzles[d];
  const isNew = d >= FROM;
  if (isNew) {
    newDays++;
    const words = [...day.triplets.flatMap((t) => [...t.clues, t.answer]), ...(day.knot ? [day.knot] : [])];
    if (!day.knot) problems.push(`${d} has no knot`);
    else {
      const strands = day.triplets.map((t) => t.answer);
      for (const s of strands) if (!ok(s, day.knot)) problems.push(`${d} ${s}+${day.knot} not in bank`);
      const others = new Map();
      for (const s of strands) for (const b of fits.get(s) || []) if (b !== day.knot) others.set(b, (others.get(b) || 0) + 1);
      const amb = [...others].filter(([, n]) => n === 3).map(([b]) => b);
      if (amb.length) problems.push(`${d} knot ${strands.join('/')} also fits ${amb.join(',')}`);
      knotCount.set(day.knot, (knotCount.get(day.knot) || 0) + 1);
      if (lastK[day.knot] != null) kGap = Math.min(kGap, dn(d) - lastK[day.knot]);
      lastK[day.knot] = dn(d);
    }
    if (day.triplets.length !== 3) problems.push(`${d} has ${day.triplets.length} triplets`);
    if (new Set(words).size !== words.length) problems.push(`${d} repeats a word`);
    day.triplets.forEach((t, i) => {
      if (t.clues.length !== 3) problems.push(`${d} #${i + 1} clue count`);
      for (const c of t.clues) if (!ok(c, t.answer)) problems.push(`${d} ${c}+${t.answer} not in bank`);
      const others = new Map();
      for (const c of t.clues) for (const b of fits.get(c) || []) if (b !== t.answer) others.set(b, (others.get(b) || 0) + 1);
      const amb = [...others].filter(([, n]) => n === 3).map(([b]) => b);
      if (amb.length) problems.push(`${d} ${t.clues.join('/')} also fits ${amb.join(',')}`);
      const dec = [...others.values()].filter((n) => n === 2).length;
      decoyHist[`#${i + 1}`] ??= [];
      decoyHist[`#${i + 1}`].push(dec);
    });
  }
  for (const t of day.triplets) {
    const k = `${[...t.clues].sort()}>${t.answer}`;
    if (isNew) {
      if (seenT.has(k)) problems.push(`${d} repeats triplet ${k}`);
      if (lastA[t.answer] != null) aGap = Math.min(aGap, dn(d) - lastA[t.answer]);
      for (const c of t.clues) if (lastP[`${c}>${t.answer}`] != null) pGap = Math.min(pGap, dn(d) - lastP[`${c}>${t.answer}`]);
    }
    seenT.add(k); lastA[t.answer] = dn(d);
    for (const c of t.clues) lastP[`${c}>${t.answer}`] = dn(d);
  }
}
const avg = (a) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
const newTrips = keys.filter((d) => d >= FROM).flatMap((d) => puzzles[d].triplets);
console.log({
  newDays, first: keys.find((d) => d >= FROM), last: keys.at(-1), problems: problems.length,
  distinctAnswers: new Set(newTrips.map((t) => t.answer)).size,
  minDaysBeforeAnswerRepeats: aGap, minDaysBeforeClueAnswerRepeats: pGap,
  distinctKnots: knotCount.size, minDaysBeforeKnotRepeats: kGap,
  avgDecoysByPosition: Object.fromEntries(Object.entries(decoyHist).map(([k, v]) => [k, avg(v)])),
});
problems.slice(0, 20).forEach((p) => console.log('  ', p));
process.exitCode = problems.length ? 1 : 0;
