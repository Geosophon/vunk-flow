import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'
import { SourceType, sourceTypeMap } from './static-source-type'

export const defaultNode: Node<NodeProperties> = {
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
    label: '开始解析',
  },
}
