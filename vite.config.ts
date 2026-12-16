import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { readFileSync } from 'node:fs';

export default defineConfig({
  base: './',
  plugins: [viteSingleFile(), {
    name: 'embedded-font-licenses',
    transformIndexHtml: {
      order: 'post',
      handler: () => [{ tag: 'script', attrs: { type: 'text/plain', id: 'font-licenses' }, children:
        ['DM-Sans-OFL.txt','Space-Grotesk-OFL.txt'].map(f => readFileSync(new URL(`./licenses/${f}`, import.meta.url),'utf8')).join('\n\n'), injectTo: 'body' }],
    },
  }],
  build: { target: 'es2020', assetsInlineLimit: 1000000, modulePreload: false },
});
