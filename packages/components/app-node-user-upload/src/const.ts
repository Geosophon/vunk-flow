import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'

export const defaultNode: Node<NodeProperties> = {
  type: 'VkAppNodeUserUpload',
  x: 250,
  y: 500,
  properties: {
    input: [],

    output: [ // 文件上传结果
      { label: '文件名称', type: FieldType.String, prop: 'fileName' },
      { label: '文件大小', type: FieldType.Number, prop: 'fileSize' },
      { label: '文件地址', type: FieldType.String, prop: 'fileUrl' },
    ],
    accept: [],
    collapsed: false,
    label: '用户上传文件',
  },
}
