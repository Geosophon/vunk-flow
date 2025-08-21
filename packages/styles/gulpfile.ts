import fs from 'node:fs'
import path from 'node:path'
import { distDir } from '@lib-env/path'
import { gulpTask } from '@vunk/shared/function'
import { parallel, series } from 'gulp'
import { build, defineConfig } from 'vite'

const config = defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'index.js'),
      cssFileName: 'lib',
      formats: ['es'],
      fileName: () => `styles.js`,
    },
    outDir: path.resolve(distDir),
    assetsDir: distDir,
  },
})

export default series(

  gulpTask('bundleStyles', async () => {
    await build(config)
  }),

  gulpTask('clear', async () => {
    const jspath = path.resolve(distDir, 'styles.js')
    // 移除 styles.js 文件
    fs.unlinkSync(jspath)
  }),

)
