import fs from 'node:fs'
import path from 'node:path'
import { filePathIgnore } from '@lib-env/build-constants'
import { genTypes, rollupFiles, rollupRaw } from '@lib-env/build-utils'
import { distDir } from '@lib-env/path'
import { createTsPlugins, createVuePlugins } from '@vunk/shared/build/rollup/plugins'
import { gulpTask } from '@vunk/shared/function'
import { sync } from 'fast-glob'
import { parallel } from 'gulp'

const buildFile = '**/index.ts'
const baseDirname = __dirname.split(path.sep).pop() as string
const external = []

const filePaths = sync(buildFile, {
  cwd: path.resolve(__dirname, './'),
  onlyFiles: true,
  absolute: true,
  ignore: filePathIgnore,
})

export default parallel(
  gulpTask(`bundle ${baseDirname}`, async () => {
    await rollupFiles({
      input: filePaths,
      outputDir: path.resolve(distDir, baseDirname),
      external,
      plugins: [
        rollupRaw(),
        ...createTsPlugins(),
        ...createVuePlugins(),

        // 图片转 base64
        {
          name: 'image-to-base64',
          load (id) {
            if (/\.(?:png|jpg|jpeg|gif|svg)$/.test(id)) {
              const data = fs.readFileSync(id)
              const base64 = data.toString('base64')
              const ext = path.extname(id).slice(1)
              return `export default "data:image/${ext};base64,${base64}"`
            }
            return null
          },
        },

      ],
    })
  }),
  gulpTask(`gen ${baseDirname} types`, async () => {
    await genTypes({
      filesRoot: path.resolve(__dirname),
      outDir: baseDirname,
    })
  }),
)
