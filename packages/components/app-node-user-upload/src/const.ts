import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'

export const defaultNode: Node<NodeProperties> = {
  type: 'VkAppNodeUserUpload',
  x: 250,
  y: 500,
  properties: {
    input: [],

    output: [ // 文件上传结果
      {
        label: '资源类型',
        type: FieldType.String,
        prop: 'source_type',
        description: 'document: 文档; webpage: 网页;',
      },
      { label: '资源地址', type: FieldType.String, prop: 'url' },
      { label: '资源名称', type: FieldType.String, prop: 'name' },
      { label: '文件大小', type: FieldType.Number, prop: 'file_size' },
      { label: '当前时间', prop: 'time', type: FieldType.String },
    ],
    accept: [],
    collapsed: false,
    label: '开始解析',
  },
}
