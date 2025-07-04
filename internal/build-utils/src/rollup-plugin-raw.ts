import { readFileSync } from 'node:fs'
import { createFilter } from '@rollup/pluginutils'

export default function raw (options: {
  include?: string | string[]
  exclude?: string | string[]
} = {}) {
  const filter = createFilter(options.include || ['**/*?raw'], options.exclude)

  return {
    name: 'raw', // 插件名称
    load (id) {
      if (!filter(id))
        return null // 如果文件不匹配，直接返回 null

      if (id.includes('?raw')) {
        // 移除 ?raw 查询参数以获取实际文件路径
        const filePath = id.replace('?raw', '')
        try {
          // 读取文件内容
          const content = readFileSync(filePath, 'utf-8')
          // 将内容转换为字符串模块
          // 使用 JSON.stringify 确保内容被正确转义
          return `export default ${JSON.stringify(content)};`
        }
        catch (err) {
          this.error(`无法读取文件 ${filePath}: ${err.message}`)
          return null
        }
      }

      return null
    },
  }
}
