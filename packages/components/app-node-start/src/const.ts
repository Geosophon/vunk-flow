import type { Node } from '@vunk-flow/shared'
import type { NodeProperties } from './types'

export const defaultNode: Node<NodeProperties> = {
  type: 'VkAppNodeStart',
  x: 0,
  y: 1000,
  properties: {
    input: [],
    output: [],
    global: [],
    collapsed: false,
    label: '开始',
  },
}
