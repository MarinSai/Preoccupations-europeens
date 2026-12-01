import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { LANGUES } from './src/textes.js';
const langue = process.env.VITE_LANGUE || 'fr';
const langueHtml = () => ({
  name: 'langue-html',
  transformIndexHtml: (html) => html.replace('<html lang="fr">', `<html lang="${langue}">`).replace('<title></title>', `<title>${LANGUES[langue].titre}</title>`)
});
export default defineConfig({
  plugins: [svelte(), viteSingleFile(), langueHtml()],
  build: { outDir: 'dist-' + langue, target: 'es2019', cssCodeSplit: false, assetsInlineLimit: 100000000 }
});
