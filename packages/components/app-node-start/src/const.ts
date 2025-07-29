import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'

export const defaultNode: Node<NodeProperties> = {
  type: 'VkAppNodeStart',
  x: 200,
  y: 200,
  properties: {
    input: [],
    output: [
      { label: '用户输入', prop: 'question', type: FieldType.String },
    ],
    global: [
      { label: '当前时间', prop: 'time', type: FieldType.String },
      { label: '历史聊天记录', prop: 'histories', type: FieldType.Array },
      { label: '对话 ID', prop: 'chatId', type: FieldType.String },
    ],
    collapsed: true,
    label: '开始',
  },
}
