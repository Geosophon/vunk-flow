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
        description: '111',
      },
      { label: '文件名称', type: FieldType.String, prop: 'file_name' },
      { label: '文件大小', type: FieldType.Number, prop: 'file_size' },
      { label: '文件地址', type: FieldType.String, prop: 'file_url' },
    ],
    accept: [],
    collapsed: false,
    label: '开始解析',
  },
}
