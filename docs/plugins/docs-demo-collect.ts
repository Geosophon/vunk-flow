import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

const DEMOS_ID = 'virtual:vvc-demos'
const SOURCES_ID = 'virtual:vvc-demo-sources'
const RESOLVED_DEMOS = `\0${DEMOS_ID}`
const RESOLVED_SOURCES = `\0${SOURCES_ID}`

/**
 * 复刻 vike-vue-content 的 demos 自动收集，但**不依赖** `getVikeConfig()`。
 *
 * 原因：vike-vue-content@0.6.3 的 `demoAutoCollectPlugin` 在 `load()` 里读
 * `getVikeConfig().pages[*].config.docs.demosDir`，而冷缓存构建时这个虚拟模块
 * 会先被依赖扫描触发 —— 那一刻 Vike 的 page config 还没解析完，`docs` 是 undefined，
 * 于是 `demosByDir` 被生成成 `{}` 并被插件内部缓存（`loaded = true`），
 * 随后的正式 client 构建直接复用这份空表：文档站的 demo 全部渲染不出来。
 * 只有在 Vite 依赖缓存已存在的热构建里才会正常，所以本地不复现、CI 每次都挂。
 *
 * 这里改成直接扫 `docs/examples` 目录，与 Vike 配置无关，冷热构建结果一致。
 * 产出的模块形状与 vike-vue-content 完全一致（demosByDir / sourcesByDir），
 * 因此 docs-page 与 Demo 组件无需改动。
 */
export function docsDemoCollect(): Plugin {
  let root = ''
  let cache: { demos: string, sources: string } | undefined

  function walkVueFiles(dir: string): string[] {
    if (!fs.existsSync(dir)) return []
    const out: string[] = []
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) out.push(...walkVueFiles(full))
      else if (entry.isFile() && entry.name.endsWith('.vue')) out.push(full)
    }
    return out.sort()
  }

  function toPosix(p: string) {
    return p.split(path.sep).join('/')
  }

  function build() {
    if (cache) return cache
    const dir = path.resolve(root, 'examples')
    const files = walkVueFiles(dir)

    const demoEntries = files.map(file => {
      const name = toPosix(path.relative(dir, file))
      return `  ${JSON.stringify(name)}: () => import(${JSON.stringify(toPosix(file))})`
    })

    const sourceImports = files.map((file, i) => `import Source_${i} from ${JSON.stringify(`${toPosix(file)}?raw`)}`)
    const sourceEntries = files.map((file, i) => `  ${JSON.stringify(toPosix(path.relative(dir, file)))}: Source_${i}`)

    cache = {
      demos: `export const demosByDir = {\n${JSON.stringify('examples')}: {\n${demoEntries.join(',\n')}\n}\n}\n`,
      sources: `${sourceImports.join('\n')}\n\nexport const sourcesByDir = {\n${JSON.stringify('examples')}: {\n${sourceEntries.join(',\n')}\n}\n}\n`,
    }
    return cache
  }

  return {
    name: 'vunk-flow:docs-demo-collect',
    enforce: 'pre',
    configResolved(config) {
      root = config.root
      cache = undefined
    },
    resolveId(id) {
      if (id === DEMOS_ID) return RESOLVED_DEMOS
      if (id === SOURCES_ID) return RESOLVED_SOURCES
      return null
    },
    load(id) {
      const { demos, sources } = build()
      if (id === RESOLVED_DEMOS) return demos
      if (id === RESOLVED_SOURCES) return sources
      return null
    },
  }
}

export default docsDemoCollect
