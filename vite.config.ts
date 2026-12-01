import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { fileURLToPath, URL } from 'node:url'
import { servicePagesPlugin } from './scripts/service-pages.ts'

// `npm run build`        -> normal code-split production build (deploy this)
// `npm run build:single` -> one self-contained HTML file (used for previews)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), servicePagesPlugin(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  resolve: {
    alias: [
      // the single-file preview embeds a decoder-free copy of the character
      {
        find: /^@character(\?.*)?$/,
        replacement:
          fileURLToPath(
            new URL(mode === 'single' ? './src/assets/models/character-preview.glb' : './src/assets/models/character.glb', import.meta.url),
          ) + '$1',
      },
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
    ],
  },
  define: { __PREVIEW__: JSON.stringify(mode === 'single') },
  build:
    mode === 'single'
      ? { outDir: 'dist-single', assetsInlineLimit: 100_000_000, chunkSizeWarningLimit: 5000 }
      : { outDir: 'dist', chunkSizeWarningLimit: 1500 },
}))
