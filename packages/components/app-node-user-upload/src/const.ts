import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'
import { createSourceTypeMap, SourceType } from './static-source-type'

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

export const defaultNode: Node<NodeProperties> = createDefaultNode()

export function createDefaultNode (tr: Translate = defaultTranslate): Node<NodeProperties> {
  const sourceTypeMap = createSourceTypeMap(tr)
  return {
    type: 'VkAppNodeUserUpload',
    x: 250,
    y: 500,
    properties: {
      input: [],

      output: [ // 文件上传结果
        ...sourceTypeMap[SourceType.Document].fields,
      ],
      source_type: SourceType.Document,
      allow_archive_upload: true,

      accept: [],
      collapsed: false,
      label: tr('vk.appNodeUserUpload.nodeName', '开始解析'),
    },
  }
}
