import type { NodeProperties } from './types'
import { FieldType, type Node } from '@vunk-flow/shared'

export const defaultNode: Node<NodeProperties> = {
  type: 'VkAppNodeImageUnderstanding',
  x: 250,
  y: 500,
  properties: {
    input: [],
    image: '',
    prompt: '',
    system: '',
    modelId: '',
    modelParams: {},
    output: [
      { prop: 'result', label: '图片理解结果', type: FieldType.String },
    ],
    collapsed: false,
    label: '图片理解',
  },
}
