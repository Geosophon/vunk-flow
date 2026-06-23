import { defineConfig } from 'vite'
import path from 'node:path'
import { distDir } from '@lib-env/path'

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'index.js'),
      cssFileName: 'lib',
      formats: ['es'],
      fileName: () => 'styles.js',
    },
    outDir: distDir,
    assetsDir: distDir,
  },
})
