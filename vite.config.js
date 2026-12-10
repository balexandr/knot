import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import answersPlugin from './scripts/answers-plugin.mjs';
import puzzles from './src/data/puzzles.js';

export default defineConfig({
  plugins: [react(), answersPlugin(puzzles, (p) => p.triplets.map((t) => t.answer).join(' · ') + (p.knot ? ` ➜ ${p.knot}` : ''))],
  base: '/',
});
