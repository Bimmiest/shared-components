import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

// The gallery (docs/development.md). The package ships its source, so this is
// also the proof that each component compiles for a browser.
export default defineConfig({
  root: 'gallery',
  base: './',
  plugins: [svelte()],
  build: { outDir: '../dist', emptyOutDir: true },
});
