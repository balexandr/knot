import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'fs';

// CSS Modules rename keyframes per file, so a module can only animate with
// keyframes defined in that same file (global index.css ones never match).
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const modules = ['App.module.css', ...readdirSync(new URL('components', import.meta.url))
  .filter((f) => f.endsWith('.module.css')).map((f) => `components/${f}`)];

describe('CSS animations', () => {
  for (const file of [...modules, 'index.css']) {
    it(`${file} defines every keyframe it uses`, () => {
      const css = read(file);
      const used = [...css.matchAll(/animation(?:-name)?:\s*([A-Za-z][\w-]*)/g)].map((m) => m[1]).filter((n) => n !== 'none');
      const defined = new Set([...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]));
      for (const name of used) expect(defined.has(name), `${file}: ${name}`).toBe(true);
    });
  }
});
